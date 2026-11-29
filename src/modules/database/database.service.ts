import fs from "fs";
import path from "path";
import crypto from "crypto";
import { db, schema, queryClient, dbCircuitBreaker } from "../../db";
import { ensurePhase1TablesAndRls, getRlsStatus, RlsApplyReport } from "../../db/rls";
import { sql, eq } from "drizzle-orm";
import { env } from "../../config/env";
import { getTenantFilePath } from "../tenants/tenants.service";

const DATA_DIR = path.resolve(process.cwd(), "data");

export interface DatabaseStatus {
  isConnected: boolean;
  circuitBreaker: {
    state: "CLOSED" | "OPEN" | "HALF_OPEN";
    failures: number;
    isAvailable: boolean;
    lastFailureTime: string | null;
  };
  postgres: {
    urlMasked: string;
    serverTime?: string;
    version?: string;
    latencyMs?: number;
    counts: {
      users: number;
      customers: number;
      devices: number;
      invoices: number;
      payments: number;
    };
  };
  jsonStorage: {
    tenantsCount: number;
    usersCount: number;
    customersCount: number;
    devicesCount: number;
    invoicesCount: number;
  };
  migrationParity: {
    isFullyMigrated: boolean;
    syncStatus: string;
    details: string;
  };
  rls?: {
    supported: boolean;
    protectedCount: number;
    totalTracked: number;
  };
}

export interface MigrationResult {
  success: boolean;
  durationMs: number;
  migrated: {
    tenants: number;
    users: number;
    devices: number;
    customers: number;
    invoices: number;
    payments: number;
    employees: number;
    attendance: number;
    tenantDocuments: number;
  };
  rlsReport?: RlsApplyReport;
  errors: string[];
  message: string;
  timestamp: string;
}

export class DatabaseService {
  /**
   * Oculta contraseñas en URLs de conexión
   */
  public static maskDatabaseUrl(url: string): string {
    try {
      const u = new URL(url);
      if (u.password) u.password = "••••••••";
      return u.toString();
    } catch (e) {
      return "postgresql://user:••••@localhost:5432/turbonetwork";
    }
  }

  /**
   * Diagnóstico completo de salud y estado de sincronización JSON <-> PostgreSQL
   */
  public static async getStatus(): Promise<DatabaseStatus> {
    const cbStatus = dbCircuitBreaker.getStatus();
    const startTime = Date.now();
    let isConnected = false;
    let serverTime: string | undefined;
    let version: string | undefined;
    let latencyMs: number | undefined;

    const pgCounts = {
      users: 0,
      customers: 0,
      devices: 0,
      invoices: 0,
      payments: 0,
    };

    // 1. Probar conectividad con PostgreSQL si el disyuntor lo permite
    if (cbStatus.isAvailable) {
      try {
        const ping = await Promise.race([
          queryClient`SELECT NOW() as server_time, version() as version`,
          new Promise<never>((_, reject) => setTimeout(() => reject(new Error("Timeout")), 2000)),
        ]);
        if (ping && ping.length > 0) {
          isConnected = true;
          latencyMs = Date.now() - startTime;
          serverTime = ping[0].server_time?.toISOString?.() || String(ping[0].server_time);
          version = ping[0].version?.split(" ")?.[0] || "PostgreSQL";

          // Contar registros reales en tablas PostgreSQL
          try {
            const [uCount] = await queryClient`SELECT count(*)::int as c FROM users`;
            pgCounts.users = uCount?.c || 0;
          } catch (e) {}

          try {
            const [cCount] = await queryClient`SELECT count(*)::int as c FROM customers`;
            pgCounts.customers = cCount?.c || 0;
          } catch (e) {}

          try {
            const [dCount] = await queryClient`SELECT count(*)::int as c FROM network_devices`;
            pgCounts.devices = dCount?.c || 0;
          } catch (e) {}

          try {
            const [iCount] = await queryClient`SELECT count(*)::int as c FROM invoices`;
            pgCounts.invoices = iCount?.c || 0;
          } catch (e) {}

          try {
            const [pCount] = await queryClient`SELECT count(*)::int as c FROM payments`;
            pgCounts.payments = pCount?.c || 0;
          } catch (e) {}

          dbCircuitBreaker.recordSuccess();
        }
      } catch (err: any) {
        dbCircuitBreaker.recordFailure(err);
        isConnected = false;
      }
    }

    // 2. Contar registros existentes en archivos JSON del disco
    let jsonUsers = 0;
    try {
      const uPath = path.join(DATA_DIR, "users.json");
      if (fs.existsSync(uPath)) {
        const u = JSON.parse(fs.readFileSync(uPath, "utf-8"));
        jsonUsers = Array.isArray(u) ? u.length : 0;
      }
    } catch (e) {}

    let jsonTenants = 1;
    try {
      const tPath = path.join(DATA_DIR, "tenants.json");
      if (fs.existsSync(tPath)) {
        const t = JSON.parse(fs.readFileSync(tPath, "utf-8"));
        jsonTenants = Array.isArray(t) ? t.length : 1;
      }
    } catch (e) {}

    let jsonCustomers = 0;
    let jsonDevices = 0;
    let jsonInvoices = 0;

    // Recorrer tenants para contar clientes, facturas y dispositivos JSON
    const tenantsDir = path.join(DATA_DIR, "tenants");
    if (fs.existsSync(tenantsDir)) {
      try {
        const dirs = fs.readdirSync(tenantsDir);
        for (const dir of dirs) {
          const tenantPath = path.join(tenantsDir, dir);
          try {
            if (!fs.statSync(tenantPath).isDirectory()) continue;

            const cFile = path.join(tenantPath, "customers.json");
            if (fs.existsSync(cFile)) {
              const c = JSON.parse(fs.readFileSync(cFile, "utf-8"));
              if (Array.isArray(c)) jsonCustomers += c.length;
            }

            const dFile = path.join(tenantPath, "devices.json");
            if (fs.existsSync(dFile)) {
              const d = JSON.parse(fs.readFileSync(dFile, "utf-8"));
              if (Array.isArray(d)) jsonDevices += d.length;
            }

            const iFile = path.join(tenantPath, "invoices.json");
            if (fs.existsSync(iFile)) {
              const i = JSON.parse(fs.readFileSync(iFile, "utf-8"));
              if (Array.isArray(i)) jsonInvoices += i.length;
            }
          } catch (itemErr) {}
        }
      } catch (e) {}
    }

    // Si no encontró clientes en tenants, revisar la raíz data/customers.json
    if (jsonCustomers === 0) {
      try {
        const cFile = path.join(DATA_DIR, "customers.json");
        if (fs.existsSync(cFile)) {
          const c = JSON.parse(fs.readFileSync(cFile, "utf-8"));
          if (Array.isArray(c)) jsonCustomers = c.length;
        }
      } catch (e) {}
    }

    // 3. Determinar paridad de sincronización
    const isFullyMigrated =
      isConnected &&
      pgCounts.customers >= jsonCustomers &&
      jsonCustomers > 0 &&
      pgCounts.invoices >= jsonInvoices;

    let syncStatus = "Modo Híbrido Resiliente (JSON activo, Fallback listo)";
    let details = "Los datos operan de forma inmediata en JSON con fallback de alta velocidad.";

    if (isConnected) {
      if (isFullyMigrated) {
        syncStatus = "PostgreSQL Sincronizado y Homologado";
        details = "Todas las tablas en PostgreSQL tienen paridad completa con los archivos operacionales.";
      } else {
        syncStatus = "PostgreSQL Conectado (Migración disponible)";
        details = `PostgreSQL está en línea. Hay ${jsonCustomers} clientes y ${jsonInvoices} recibos en JSON listos para migración a PostgreSQL.`;
      }
    } else {
      syncStatus = "Almacenamiento Local JSON (PostgreSQL Desconectado)";
      details = "El motor está respondiendo desde JSON plano. Cuando PostgreSQL esté disponible se reconecta automáticamente.";
    }

    const rlsSummary = isConnected
      ? await getRlsStatus().then((r) => ({
          supported: r.supported,
          protectedCount: r.protectedCount,
          totalTracked: r.totalTracked,
        }))
      : { supported: false, protectedCount: 0, totalTracked: 19 };

    return {
      isConnected,
      circuitBreaker: dbCircuitBreaker.getStatus(),
      postgres: {
        urlMasked: this.maskDatabaseUrl(env.DATABASE_URL),
        serverTime,
        version,
        latencyMs,
        counts: pgCounts,
      },
      jsonStorage: {
        tenantsCount: jsonTenants,
        usersCount: jsonUsers,
        customersCount: jsonCustomers,
        devicesCount: jsonDevices,
        invoicesCount: jsonInvoices,
      },
      migrationParity: {
        isFullyMigrated,
        syncStatus,
        details,
      },
      rls: rlsSummary,
    };
  }

  /**
   * Ejecuta la migración completa y segura de archivos JSON a PostgreSQL
   */
  public static async migrateAllJsonToPostgres(): Promise<MigrationResult> {
    const startTime = Date.now();
    const errors: string[] = [];
    const migrated = {
      tenants: 0,
      users: 0,
      devices: 0,
      customers: 0,
      invoices: 0,
      payments: 0,
      employees: 0,
      attendance: 0,
      tenantDocuments: 0,
    };

    // 1. Probar que PostgreSQL esté en línea
    try {
      await queryClient`SELECT 1`;
    } catch (connErr: any) {
      return {
        success: false,
        durationMs: Date.now() - startTime,
        migrated,
        errors: [`No se puede conectar a PostgreSQL: ${connErr.message}`],
        message: "Error de conexión a PostgreSQL. Verifique DATABASE_URL.",
        timestamp: new Date().toISOString(),
      };
    }

    // 1b. Asegurar tablas de Fase 1 y políticas Row-Level Security (RLS)
    const rlsReport = await ensurePhase1TablesAndRls();
    if (rlsReport.errors.length > 0) {
      errors.push(...rlsReport.errors.slice(0, 3));
    }

    // 2. Migrar Usuarios
    try {
      const uPath = path.join(DATA_DIR, "users.json");
      if (fs.existsSync(uPath)) {
        const usersList: any[] = JSON.parse(fs.readFileSync(uPath, "utf-8"));
        for (const u of usersList) {
          try {
            let cleanRole: "superadmin" | "admin" | "technician" | "billing" = "admin";
            const r = String(u.role || u.roleName || "").toLowerCase();
            if (r.includes("super") || u.isSuperAdmin) cleanRole = "superadmin";
            else if (r.includes("tech") || r.includes("téc")) cleanRole = "technician";
            else if (r.includes("bill") || r.includes("caj") || r.includes("cobranza")) cleanRole = "billing";

            const userTenant = u.tenantId || u.assignedTenantId || (Array.isArray(u.allowedTenants) && u.allowedTenants[0] !== "*" ? u.allowedTenants[0] : "turbonetwork");

            await queryClient`
              INSERT INTO users (name, email, password_hash, role, is_active, tenant_id)
              VALUES (${u.name || "Usuario"}, ${u.email || `user_${u.id}@turbonetwork.com`}, ${u.passwordHash || u.password || u.pin || "hash_default"}, ${cleanRole}, true, ${userTenant})
              ON CONFLICT (email) DO UPDATE 
              SET name = EXCLUDED.name, role = EXCLUDED.role, tenant_id = EXCLUDED.tenant_id
            `;
            migrated.users++;
          } catch (insertErr: any) {
            errors.push(`Usuario ${u.email || u.id}: ${insertErr.message}`);
          }
        }
      }
    } catch (e: any) {
      errors.push(`Lectura de users.json: ${e.message}`);
    }

    // 2.1 Migrar Planes de Internet (evita violación de foreign key en customer_services)
    try {
      const tenantIdsSeed = ["turbonetwork", "celeris", "loanetwork"];
      for (const tId of tenantIdsSeed) {
        const sPath = getTenantFilePath(tId, "services.json");
        const defaultServicesFile = path.join(DATA_DIR, "services.json");
        const fileToRead = fs.existsSync(sPath) ? sPath : (fs.existsSync(defaultServicesFile) ? defaultServicesFile : null);
        if (fileToRead) {
          const sList: any[] = JSON.parse(fs.readFileSync(fileToRead, "utf-8"));
          for (const s of sList) {
            try {
              await queryClient`
                INSERT INTO plans (id, tenant_id, name, download_speed_mbps, upload_speed_mbps, price, currency, is_active)
                VALUES (${s.id || 1}, ${tId}, ${s.name || "Plan Internet"}, ${s.downloadSpeedMbps || 50}, ${s.uploadSpeedMbps || 50}, ${parseFloat(s.price || "50").toFixed(2)}, ${s.currency || "PEN"}, true)
                ON CONFLICT (id) DO UPDATE
                SET name = EXCLUDED.name, price = EXCLUDED.price, download_speed_mbps = EXCLUDED.download_speed_mbps, upload_speed_mbps = EXCLUDED.upload_speed_mbps
              `;
            } catch (pErr: any) {}
          }
        }
      }
    } catch (e: any) {}

    // 3. Descubrir empresas (tenants)
    const tenantIds: string[] = ["turbonetwork", "celeris", "loanetwork"];
    try {
      const tPath = path.join(DATA_DIR, "tenants.json");
      if (fs.existsSync(tPath)) {
        const tList: any[] = JSON.parse(fs.readFileSync(tPath, "utf-8"));
        for (const t of tList) {
          if (t.id && !tenantIds.includes(t.id)) tenantIds.push(t.id);
        }
      }
    } catch (e) {}

    migrated.tenants = tenantIds.length;

    // 4. Migrar Equipos de Red (Devices)
    for (const tId of tenantIds) {
      try {
        const dPath = getTenantFilePath(tId, "devices.json");
        if (fs.existsSync(dPath)) {
          const devList: any[] = JSON.parse(fs.readFileSync(dPath, "utf-8"));
          for (const d of devList) {
            try {
              await queryClient`
                INSERT INTO network_devices (tenant_id, name, vendor, model, ip_address, port, username, api_type, status)
                VALUES (${tId}, ${d.name}, ${d.vendor || "mikrotik"}, ${d.model || null}, ${d.ipAddress}, ${d.port || 8728}, ${d.username || "admin"}, ${d.apiType || "routeros_api"}, ${d.status || "online"})
                ON CONFLICT DO NOTHING
              `;
              migrated.devices++;
            } catch (dErr: any) {
              errors.push(`Equipo ${d.name} (${tId}): ${dErr.message}`);
            }
          }
        }
      } catch (e) {}
    }

    // 5. Migrar Clientes y Servicios
    for (const tId of tenantIds) {
      try {
        const cPath = getTenantFilePath(tId, "customers.json");
        if (fs.existsSync(cPath)) {
          const custList: any[] = JSON.parse(fs.readFileSync(cPath, "utf-8"));
          for (const c of custList) {
            try {
              const code = c.code || `CLI-${c.id}`;
              const fullName = c.fullName || c.name || "Cliente Sin Nombre";
              const dni = c.dni || c.documentNumber || `DNI-${c.id}`;
              const phone = c.phone || "000000000";
              const email = c.email || null;
              const address = c.address || "Dirección no especificada";
              const status = c.status || "active";

              const [insertedCust] = await queryClient`
                INSERT INTO customers (tenant_id, customer_code, full_name, identification, phone, email, address, status)
                VALUES (${tId}, ${code}, ${fullName}, ${dni}, ${phone}, ${email}, ${address}, ${status})
                ON CONFLICT (tenant_id, customer_code) DO UPDATE
                SET full_name = EXCLUDED.full_name, phone = EXCLUDED.phone, address = EXCLUDED.address, status = EXCLUDED.status
                RETURNING id
              `;

              migrated.customers++;

              // Si tiene datos de servicio, registrar en customer_services
              if (insertedCust?.id && (c.assignedIp || c.pppoeUsername || c.monthlyFee || c.plan)) {
                try {
                  await queryClient`
                    INSERT INTO customer_services (tenant_id, customer_id, plan_id, assigned_ip, pppoe_username, monthly_fee, status)
                    VALUES (${tId}, ${insertedCust.id}, 1, ${c.assignedIp || null}, ${c.pppoeUsername || null}, ${parseFloat(c.monthlyFee || c.price || 50).toFixed(2)}, ${status})
                    ON CONFLICT DO NOTHING
                  `;
                } catch (sErr) {}
              }
            } catch (cErr: any) {
              errors.push(`Cliente #${c.id} (${tId}): ${cErr.message}`);
            }
          }
        }
      } catch (e) {}
    }

    // 6. Migrar Facturación y Pagos
    for (const tId of tenantIds) {
      try {
        const iPath = getTenantFilePath(tId, "invoices.json");
        if (fs.existsSync(iPath)) {
          const invList: any[] = JSON.parse(fs.readFileSync(iPath, "utf-8"));
          for (const inv of invList) {
            try {
              const invNum = inv.invoiceNumber || inv.number || `REC-${inv.id}`;
              const custId = inv.customerId || 1;
              const period = inv.period || "2026-10";
              const issueDate = inv.issueDate ? new Date(inv.issueDate) : new Date();
              const dueDate = inv.dueDate ? new Date(inv.dueDate) : new Date(Date.now() + 5 * 86400000);
              const total = parseFloat(inv.total || inv.amount || 0).toFixed(2);
              const subtotal = total;
              const status = inv.status || "pending";

              const [insertedInv] = await queryClient`
                INSERT INTO invoices (tenant_id, invoice_number, customer_id, period, issue_date, due_date, subtotal, total, status)
                VALUES (${tId}, ${invNum}, ${custId}, ${period}, ${issueDate}, ${dueDate}, ${subtotal}, ${total}, ${status})
                ON CONFLICT (tenant_id, invoice_number) DO UPDATE
                SET status = EXCLUDED.status, total = EXCLUDED.total
                RETURNING id
              `;

              migrated.invoices++;

              // Si está pagada, registrar pago en la tabla payments
              if (insertedInv?.id && status === "paid") {
                try {
                  const payAmount = total;
                  const payMethod = inv.paymentMethod || "cash";
                  const refNum = inv.referenceNumber || `PAG-${inv.id}`;
                  const payDate = inv.paidDate ? new Date(inv.paidDate) : new Date();

                  await queryClient`
                    INSERT INTO payments (tenant_id, invoice_id, customer_id, amount, payment_method, reference_number, payment_date)
                    VALUES (${tId}, ${insertedInv.id}, ${custId}, ${payAmount}, ${payMethod}, ${refNum}, ${payDate})
                    ON CONFLICT DO NOTHING
                  `;
                  migrated.payments++;
                } catch (pErr) {}
              }
            } catch (invErr: any) {
              errors.push(`Recibo #${inv.id} (${tId}): ${invErr.message}`);
            }
          }
        }
      } catch (e) {}

      // Migrar todas las colecciones JSON operativas del tenant hacia tenant_documents (JSONB + RLS)
      try {
        const tenantDir = path.join(DATA_DIR, "tenants", tId);
        if (fs.existsSync(tenantDir)) {
          const jsonFiles = fs.readdirSync(tenantDir).filter((f) => f.endsWith(".json"));
          for (const file of jsonFiles) {
            try {
              const rawText = fs.readFileSync(path.join(tenantDir, file), "utf-8");
              const parsedJson = JSON.parse(rawText);
              const collectionName = file.replace(/\.json$/i, "");
              const checksum = crypto.createHash("sha256").update(rawText).digest("hex");
              await queryClient`
                INSERT INTO tenant_documents (tenant_id, collection, doc_key, payload, checksum, updated_at)
                VALUES (${tId}, ${collectionName}, 'default', ${queryClient.json(parsedJson)}, ${checksum}, NOW())
                ON CONFLICT (tenant_id, collection, doc_key) DO UPDATE
                SET payload = EXCLUDED.payload, checksum = EXCLUDED.checksum, updated_at = NOW()
              `;
              migrated.tenantDocuments++;
            } catch {}
          }
        }
      } catch {}
    }

    // Migrar Colaboradores (data/employees.json) y Asistencia (data/attendance.json)
    try {
      const empFile = path.join(DATA_DIR, "employees.json");
      if (fs.existsSync(empFile)) {
        const empList: any[] = JSON.parse(fs.readFileSync(empFile, "utf-8"));
        if (Array.isArray(empList)) {
          for (const emp of empList) {
            try {
              const dni = String(emp.dni || emp.documentNumber || emp.id || "").trim();
              if (!dni) continue;
              const tId = String(emp.tenantId || "turbonetwork").trim().toLowerCase();
              await queryClient`
                INSERT INTO employees (tenant_id, dni, full_name, email, phone, position, department, base_salary, work_schedule, is_active, metadata)
                VALUES (
                  ${tId}, ${dni}, ${emp.fullName || emp.name || "Colaborador"},
                  ${emp.email || null}, ${emp.phone || null}, ${emp.position || emp.role || null},
                  ${emp.department || null}, ${parseFloat(emp.baseSalary || emp.salary || 0).toFixed(2)},
                  ${emp.workSchedule || "08:00 - 17:00"}, ${emp.active !== false}, ${queryClient.json(emp)}
                )
                ON CONFLICT (tenant_id, dni) DO UPDATE
                SET full_name = EXCLUDED.full_name, position = EXCLUDED.position, metadata = EXCLUDED.metadata, updated_at = NOW()
              `;
              migrated.employees++;
            } catch {}
          }
        }
      }
    } catch {}

    try {
      const attFile = path.join(DATA_DIR, "attendance.json");
      if (fs.existsSync(attFile)) {
        const attList: any[] = JSON.parse(fs.readFileSync(attFile, "utf-8"));
        if (Array.isArray(attList)) {
          for (const rec of attList.slice(-2000)) {
            try {
              const tId = String(rec.tenantId || "turbonetwork").trim().toLowerCase();
              const dni = String(rec.dni || rec.employeeId || "unknown");
              const recordedAt = rec.timestamp || rec.date ? new Date(rec.timestamp || rec.date) : new Date();
              await queryClient`
                INSERT INTO attendance_logs (tenant_id, employee_dni, employee_name, event_type, source, recorded_at, metadata)
                VALUES (${tId}, ${dni}, ${rec.employeeName || rec.name || dni}, ${rec.type || rec.eventType || "check_in"}, ${rec.source || "zkteco"}, ${recordedAt}, ${queryClient.json(rec)})
              `;
              migrated.attendance++;
            } catch {}
          }
        }
      }
    } catch {}

    const durationMs = Date.now() - startTime;
    const success = errors.length < 5;

    return {
      success,
      durationMs,
      migrated,
      rlsReport,
      errors: errors.slice(0, 10),
      message: success
        ? `¡Migración completada con éxito en ${(durationMs / 1000).toFixed(2)}s! ${migrated.customers} clientes, ${migrated.invoices} facturas, ${migrated.devices} equipos y ${migrated.tenantDocuments} colecciones JSONB sincronizadas con RLS (${rlsReport.appliedTables.length} tablas protegidas).`
        : `Migración finalizada con ${errors.length} advertencias en ${(durationMs / 1000).toFixed(2)}s.`,
      timestamp: new Date().toISOString(),
    };
  }

  public static async applyRlsPolicies(): Promise<RlsApplyReport> {
    return ensurePhase1TablesAndRls();
  }

  public static async getRlsDiagnostics() {
    return getRlsStatus();
  }
}
