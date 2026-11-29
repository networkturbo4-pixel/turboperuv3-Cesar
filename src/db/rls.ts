import { queryClient } from "./index";

/**
 * Tablas con aislamiento multi-tenant obligatorio mediante PostgreSQL Row-Level Security (RLS).
 */
export const RLS_TENANT_TABLES = [
  "users",
  "zones",
  "network_nodes",
  "network_devices",
  "plans",
  "customers",
  "customer_services",
  "invoices",
  "payments",
  "inventory_categories",
  "inventory_products",
  "inventory_movements",
  "audit_logs",
  "user_sessions",
  "ip_access_rules",
  "background_jobs",
  "employees",
  "attendance_logs",
  "tenant_documents",
] as const;

export interface RlsApplyReport {
  success: boolean;
  appliedTables: string[];
  skippedTables: string[];
  errors: string[];
  timestamp: string;
}

export interface RlsTableStatus {
  table: string;
  exists: boolean;
  rlsEnabled: boolean;
  rlsForced: boolean;
  policyCount: number;
}

/**
 * Asegura la existencia de las tablas nuevas de Fase 1 en PostgreSQL (idempotente)
 * y aplica políticas de Row-Level Security (RLS) en todas las tablas con `tenant_id`.
 */
export async function ensurePhase1TablesAndRls(): Promise<RlsApplyReport> {
  const appliedTables: string[] = [];
  const skippedTables: string[] = [];
  const errors: string[] = [];

  try {
    // 1. Crear tablas nuevas de Fase 1 si aún no se ejecutó drizzle-kit push
    await queryClient.unsafe(`
      CREATE TABLE IF NOT EXISTS user_sessions (
        jti TEXT PRIMARY KEY,
        tenant_id TEXT NOT NULL DEFAULT 'turbonetwork',
        user_id INTEGER NOT NULL,
        ip TEXT NOT NULL,
        country_code TEXT,
        user_agent TEXT NOT NULL DEFAULT '',
        device_label TEXT NOT NULL DEFAULT 'Navegador Web',
        device_type TEXT NOT NULL DEFAULT 'desktop',
        browser TEXT NOT NULL DEFAULT 'Desconocido',
        os TEXT NOT NULL DEFAULT 'Desconocido',
        last_path TEXT,
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        last_activity_at TIMESTAMP NOT NULL DEFAULT NOW(),
        max_expires_at TIMESTAMP NOT NULL,
        revoked BOOLEAN NOT NULL DEFAULT FALSE
      );
      CREATE INDEX IF NOT EXISTS idx_user_sessions_tenant ON user_sessions(tenant_id);
      CREATE INDEX IF NOT EXISTS idx_user_sessions_user ON user_sessions(user_id);

      CREATE TABLE IF NOT EXISTS ip_access_rules (
        id TEXT PRIMARY KEY,
        tenant_id TEXT NOT NULL DEFAULT '*',
        rule_type TEXT NOT NULL,
        match_type TEXT NOT NULL,
        value TEXT NOT NULL,
        reason TEXT NOT NULL DEFAULT '',
        active BOOLEAN NOT NULL DEFAULT TRUE,
        created_by TEXT,
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        expires_at TIMESTAMP
      );
      CREATE INDEX IF NOT EXISTS idx_ip_rules_tenant ON ip_access_rules(tenant_id);

      CREATE TABLE IF NOT EXISTS background_jobs (
        id TEXT PRIMARY KEY,
        tenant_id TEXT NOT NULL DEFAULT 'turbonetwork',
        queue_name TEXT NOT NULL,
        job_name TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'waiting',
        payload JSONB NOT NULL DEFAULT '{}'::jsonb,
        result JSONB,
        error_message TEXT,
        attempts INTEGER NOT NULL DEFAULT 0,
        max_attempts INTEGER NOT NULL DEFAULT 3,
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        started_at TIMESTAMP,
        finished_at TIMESTAMP
      );
      CREATE INDEX IF NOT EXISTS idx_bg_jobs_tenant ON background_jobs(tenant_id);
      CREATE INDEX IF NOT EXISTS idx_bg_jobs_queue_status ON background_jobs(queue_name, status);

      CREATE TABLE IF NOT EXISTS employees (
        id SERIAL PRIMARY KEY,
        tenant_id TEXT NOT NULL DEFAULT 'turbonetwork',
        dni TEXT NOT NULL,
        full_name TEXT NOT NULL,
        email TEXT,
        phone TEXT,
        position TEXT,
        department TEXT,
        base_salary NUMERIC(10, 2) DEFAULT 0.00,
        work_schedule TEXT DEFAULT '08:00 - 17:00',
        is_active BOOLEAN NOT NULL DEFAULT TRUE,
        metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      );
      CREATE UNIQUE INDEX IF NOT EXISTS idx_employees_tenant_dni ON employees(tenant_id, dni);

      CREATE TABLE IF NOT EXISTS attendance_logs (
        id SERIAL PRIMARY KEY,
        tenant_id TEXT NOT NULL DEFAULT 'turbonetwork',
        employee_dni TEXT NOT NULL,
        employee_name TEXT NOT NULL,
        event_type TEXT NOT NULL,
        source TEXT NOT NULL DEFAULT 'zkteco',
        latitude TEXT,
        longitude TEXT,
        photo_url TEXT,
        recorded_at TIMESTAMP NOT NULL DEFAULT NOW(),
        metadata JSONB NOT NULL DEFAULT '{}'::jsonb
      );
      CREATE INDEX IF NOT EXISTS idx_attendance_tenant ON attendance_logs(tenant_id);

      CREATE TABLE IF NOT EXISTS tenant_documents (
        id SERIAL PRIMARY KEY,
        tenant_id TEXT NOT NULL DEFAULT 'turbonetwork',
        collection TEXT NOT NULL,
        doc_key TEXT NOT NULL DEFAULT 'default',
        payload JSONB NOT NULL DEFAULT '{}'::jsonb,
        checksum TEXT,
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      );
      CREATE UNIQUE INDEX IF NOT EXISTS idx_tenant_docs_unique ON tenant_documents(tenant_id, collection, doc_key);
    `);

    // 2. Aplicar políticas RLS en cada tabla que exista en el esquema público
    const existingRows = await queryClient<{ tablename: string }[]>`
      SELECT tablename FROM pg_tables WHERE schemaname = 'public'
    `;
    const existingSet = new Set(existingRows.map((r) => r.tablename));

    for (const table of RLS_TENANT_TABLES) {
      if (!existingSet.has(table)) {
        skippedTables.push(table);
        continue;
      }

      try {
        const policyName = `rls_tenant_isolation_${table}`;
        // Regla: permite acceso si bypass_rls = 'on' O si tenant_id coincide con app.tenant_id
        // (y para ip_access_rules también permite reglas globales tenant_id = '*')
        const extraGlobal = table === "ip_access_rules" ? `OR tenant_id = '*'` : "";
        const condition = `(
          current_setting('app.bypass_rls', true) = 'on'
          OR NULLIF(current_setting('app.tenant_id', true), '') IS NULL
          OR tenant_id = current_setting('app.tenant_id', true)
          ${extraGlobal}
        )`;

        await queryClient.unsafe(`
          ALTER TABLE "${table}" ENABLE ROW LEVEL SECURITY;
          DROP POLICY IF EXISTS "${policyName}" ON "${table}";
          CREATE POLICY "${policyName}" ON "${table}"
            USING ${condition}
            WITH CHECK ${condition};
        `);
        appliedTables.push(table);
      } catch (err: any) {
        errors.push(`Error aplicando RLS en ${table}: ${err?.message || String(err)}`);
      }
    }

    return {
      success: errors.length === 0,
      appliedTables,
      skippedTables,
      errors,
      timestamp: new Date().toISOString(),
    };
  } catch (err: any) {
    return {
      success: false,
      appliedTables,
      skippedTables,
      errors: [err?.message || String(err)],
      timestamp: new Date().toISOString(),
    };
  }
}

/**
 * Consulta el estado real de RLS en PostgreSQL para el panel de diagnóstico.
 */
export async function getRlsStatus(): Promise<{
  supported: boolean;
  protectedCount: number;
  totalTracked: number;
  tables: RlsTableStatus[];
}> {
  try {
    const rows = await queryClient<
      {
        relname: string;
        relrowsecurity: boolean;
        relforcerowsecurity: boolean;
        policy_count: number;
      }[]
    >`
      SELECT
        c.relname,
        c.relrowsecurity,
        c.relforcerowsecurity,
        (SELECT count(*)::int FROM pg_policies p WHERE p.schemaname = 'public' AND p.tablename = c.relname) AS policy_count
      FROM pg_class c
      JOIN pg_namespace n ON n.oid = c.relnamespace
      WHERE n.nspname = 'public' AND c.relkind = 'r'
    `;

    const byName = new Map(rows.map((r) => [r.relname, r]));
    const tables: RlsTableStatus[] = RLS_TENANT_TABLES.map((t) => {
      const found = byName.get(t);
      return {
        table: t,
        exists: Boolean(found),
        rlsEnabled: Boolean(found?.relrowsecurity),
        rlsForced: Boolean(found?.relforcerowsecurity),
        policyCount: found?.policy_count || 0,
      };
    });

    return {
      supported: true,
      protectedCount: tables.filter((t) => t.rlsEnabled && t.policyCount > 0).length,
      totalTracked: RLS_TENANT_TABLES.length,
      tables,
    };
  } catch {
    return {
      supported: false,
      protectedCount: 0,
      totalTracked: RLS_TENANT_TABLES.length,
      tables: RLS_TENANT_TABLES.map((t) => ({
        table: t,
        exists: false,
        rlsEnabled: false,
        rlsForced: false,
        policyCount: 0,
      })),
    };
  }
}
