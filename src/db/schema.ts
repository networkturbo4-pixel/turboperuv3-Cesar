import { pgTable, text, serial, timestamp, integer, numeric, boolean, pgEnum, index, uniqueIndex, jsonb } from "drizzle-orm/pg-core";

// Enums
export const userRoleEnum = pgEnum("user_role", ["superadmin", "admin", "technician", "billing"]);
export const deviceVendorEnum = pgEnum("device_vendor", ["mikrotik", "huawei_olt", "zte_olt", "vsol_olt", "ubiquiti", "generic"]);
export const deviceStatusEnum = pgEnum("device_status", ["online", "offline", "unknown"]);
export const customerStatusEnum = pgEnum("customer_status", ["active", "suspended", "canceled", "pending_installation"]);
export const serviceStatusEnum = pgEnum("service_status", ["active", "suspended", "retired"]);
export const invoiceStatusEnum = pgEnum("invoice_status", ["pending", "paid", "overdue", "canceled"]);
export const paymentMethodEnum = pgEnum("payment_method", ["cash", "bank_transfer", "pos", "other"]);

// 1. Usuarios del Sistema (Operadores, Administradores, Técnicos)
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  tenantId: text("tenant_id").notNull().default("turbonetwork"),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  role: userRoleEnum("role").default("admin").notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => ({
  tenantIdx: index("idx_users_tenant").on(table.tenantId),
}));

// 2. Zonas y Sectores de Cobertura
export const zones = pgTable("zones", {
  id: serial("id").primaryKey(),
  tenantId: text("tenant_id").notNull().default("turbonetwork"),
  name: text("name").notNull(),
  code: text("code").notNull().unique(),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  tenantIdx: index("idx_zones_tenant").on(table.tenantId),
}));

// 3. Nodos / Torres de Transmisión
export const networkNodes = pgTable("network_nodes", {
  id: serial("id").primaryKey(),
  tenantId: text("tenant_id").notNull().default("turbonetwork"),
  name: text("name").notNull(),
  zoneId: integer("zone_id").references(() => zones.id),
  address: text("address"),
  latitude: text("latitude"),
  longitude: text("longitude"),
  status: text("status").default("active").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  tenantIdx: index("idx_nodes_tenant").on(table.tenantId),
}));

// 4. Equipos de Red Multi-Vendor (MikroTik, OLTs, Switches)
export const networkDevices = pgTable("network_devices", {
  id: serial("id").primaryKey(),
  tenantId: text("tenant_id").notNull().default("turbonetwork"),
  name: text("name").notNull(),
  vendor: deviceVendorEnum("vendor").default("mikrotik").notNull(),
  model: text("model"),
  ipAddress: text("ip_address").notNull(),
  port: integer("port").default(8728),
  username: text("username").default("admin"),
  passwordEncrypted: text("password_encrypted"),
  apiType: text("api_type").default("routeros_api").notNull(),
  status: deviceStatusEnum("status").default("unknown").notNull(),
  lastPingAt: timestamp("last_ping_at"),
  zoneId: integer("zone_id").references(() => zones.id),
  nodeId: integer("node_id").references(() => networkNodes.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  tenantIdx: index("idx_devices_tenant").on(table.tenantId),
}));

// 5. Planes de Internet
export const plans = pgTable("plans", {
  id: serial("id").primaryKey(),
  tenantId: text("tenant_id").notNull().default("turbonetwork"),
  name: text("name").notNull(),
  downloadSpeedMbps: integer("download_speed_mbps").notNull(),
  uploadSpeedMbps: integer("upload_speed_mbps").notNull(),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  currency: text("currency").default("$").notNull(),
  burstLimit: text("burst_limit"),
  priority: integer("priority").default(8),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  tenantIdx: index("idx_plans_tenant").on(table.tenantId),
}));

// 6. Clientes
export const customers = pgTable("customers", {
  id: serial("id").primaryKey(),
  tenantId: text("tenant_id").notNull().default("turbonetwork"),
  customerCode: text("customer_code").notNull(),
  fullName: text("full_name").notNull(),
  identification: text("identification").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  address: text("address").notNull(),
  latitude: text("latitude"),
  longitude: text("longitude"),
  status: customerStatusEnum("status").default("active").notNull(),
  zoneId: integer("zone_id").references(() => zones.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => ({
  tenantIdx: index("idx_customers_tenant").on(table.tenantId),
  tenantCodeIdx: uniqueIndex("idx_customers_tenant_code").on(table.tenantId, table.customerCode),
}));

// 7. Servicios y Contratos de Clientes
export const customerServices = pgTable("customer_services", {
  id: serial("id").primaryKey(),
  tenantId: text("tenant_id").notNull().default("turbonetwork"),
  customerId: integer("customer_id").references(() => customers.id).notNull(),
  planId: integer("plan_id").references(() => plans.id).notNull(),
  deviceId: integer("device_id").references(() => networkDevices.id),
  assignedIp: text("assigned_ip"),
  macAddress: text("mac_address"),
  pppoeUsername: text("pppoe_username"),
  routerModel: text("router_model"),
  monthlyFee: numeric("monthly_fee", { precision: 10, scale: 2 }).notNull(),
  status: serviceStatusEnum("status").default("active").notNull(),
  installationDate: timestamp("installation_date").defaultNow(),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  tenantIdx: index("idx_services_tenant").on(table.tenantId),
}));

// 8. Facturación Interna (Recibos / Facturas)
export const invoices = pgTable("invoices", {
  id: serial("id").primaryKey(),
  tenantId: text("tenant_id").notNull().default("turbonetwork"),
  invoiceNumber: text("invoice_number").notNull(),
  customerId: integer("customer_id").references(() => customers.id).notNull(),
  serviceId: integer("service_id").references(() => customerServices.id),
  period: text("period").notNull(), // Ej: "2026-10"
  issueDate: timestamp("issue_date").defaultNow().notNull(),
  dueDate: timestamp("due_date").notNull(),
  subtotal: numeric("subtotal", { precision: 10, scale: 2 }).notNull(),
  discount: numeric("discount", { precision: 10, scale: 2 }).default("0.00"),
  total: numeric("total", { precision: 10, scale: 2 }).notNull(),
  status: invoiceStatusEnum("status").default("pending").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  tenantIdx: index("idx_invoices_tenant").on(table.tenantId),
  tenantInvoiceNumberIdx: uniqueIndex("idx_invoices_tenant_num").on(table.tenantId, table.invoiceNumber),
}));

// 9. Registro de Pagos (Efectivo, Transferencia, etc.)
export const payments = pgTable("payments", {
  id: serial("id").primaryKey(),
  tenantId: text("tenant_id").notNull().default("turbonetwork"),
  invoiceId: integer("invoice_id").references(() => invoices.id).notNull(),
  customerId: integer("customer_id").references(() => customers.id).notNull(),
  amount: numeric("amount", { precision: 10, scale: 2 }).notNull(),
  paymentMethod: paymentMethodEnum("payment_method").default("cash").notNull(),
  referenceNumber: text("reference_number"),
  notes: text("notes"),
  registeredByUserId: integer("registered_by_user_id").references(() => users.id),
  paymentDate: timestamp("payment_date").defaultNow().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  tenantIdx: index("idx_payments_tenant").on(table.tenantId),
}));

// 10. Sedes / Empresas Multi-Tenant
export const tenants = pgTable("tenants", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  ruc: text("ruc"),
  phone: text("phone"),
  email: text("email"),
  address: text("address"),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// 11. Inventario: Categorías de Productos
export const inventoryCategories = pgTable("inventory_categories", {
  id: serial("id").primaryKey(),
  tenantId: text("tenant_id").notNull().default("turbonetwork"),
  name: text("name").notNull(),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  tenantIdx: index("idx_inv_cat_tenant").on(table.tenantId),
}));

// 12. Inventario: Productos / Materiales / Equipos
export const inventoryProducts = pgTable("inventory_products", {
  id: serial("id").primaryKey(),
  tenantId: text("tenant_id").notNull().default("turbonetwork"),
  categoryId: integer("category_id").references(() => inventoryCategories.id),
  sku: text("sku").notNull(),
  name: text("name").notNull(),
  unit: text("unit").default("UND").notNull(),
  stock: numeric("stock", { precision: 12, scale: 2 }).default("0.00").notNull(),
  minStock: numeric("min_stock", { precision: 12, scale: 2 }).default("0.00").notNull(),
  costPrice: numeric("cost_price", { precision: 10, scale: 2 }).default("0.00").notNull(),
  salePrice: numeric("sale_price", { precision: 10, scale: 2 }).default("0.00").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  tenantIdx: index("idx_inv_prod_tenant").on(table.tenantId),
  tenantSkuIdx: uniqueIndex("idx_inv_prod_tenant_sku").on(table.tenantId, table.sku),
}));

// 13. Inventario: Movimientos / Kárdex (Entradas, Salidas, Ajustes)
export const inventoryMovements = pgTable("inventory_movements", {
  id: serial("id").primaryKey(),
  tenantId: text("tenant_id").notNull().default("turbonetwork"),
  productId: integer("product_id").references(() => inventoryProducts.id).notNull(),
  type: text("type").notNull(), // IN, OUT, ADJUST, DISPATCH
  quantity: numeric("quantity", { precision: 12, scale: 2 }).notNull(),
  previousStock: numeric("previous_stock", { precision: 12, scale: 2 }).notNull(),
  newStock: numeric("new_stock", { precision: 12, scale: 2 }).notNull(),
  reference: text("reference"),
  notes: text("notes"),
  registeredByUserId: integer("registered_by_user_id").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  tenantIdx: index("idx_inv_mov_tenant").on(table.tenantId),
}));

// 14. Logs de Auditoría del Sistema
export const auditLogs = pgTable("audit_logs", {
  id: serial("id").primaryKey(),
  tenantId: text("tenant_id").notNull().default("turbonetwork"),
  actorUserId: integer("actor_user_id").references(() => users.id),
  actorName: text("actor_name"),
  ip: text("ip"),
  action: text("action").notNull(),
  entity: text("entity").notNull(),
  details: text("details"), // JSON serializado
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  tenantIdx: index("idx_audit_logs_tenant").on(table.tenantId),
  actionIdx: index("idx_audit_logs_action").on(table.action),
}));

// 15. Sesiones Activas y Gestión de Dispositivos
export const userSessions = pgTable("user_sessions", {
  jti: text("jti").primaryKey(),
  tenantId: text("tenant_id").notNull().default("turbonetwork"),
  userId: integer("user_id").notNull(),
  ip: text("ip").notNull(),
  countryCode: text("country_code"),
  userAgent: text("user_agent").default("").notNull(),
  deviceLabel: text("device_label").default("Navegador Web").notNull(),
  deviceType: text("device_type").default("desktop").notNull(), // desktop | mobile | tablet | unknown
  browser: text("browser").default("Desconocido").notNull(),
  os: text("os").default("Desconocido").notNull(),
  lastPath: text("last_path"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  lastActivityAt: timestamp("last_activity_at").defaultNow().notNull(),
  maxExpiresAt: timestamp("max_expires_at").notNull(),
  revoked: boolean("revoked").default(false).notNull(),
}, (table) => ({
  tenantIdx: index("idx_user_sessions_tenant").on(table.tenantId),
  userIdx: index("idx_user_sessions_user").on(table.userId),
}));

// 16. Reglas de Bloqueo / Acceso por IP, CIDR o País
export const ipAccessRules = pgTable("ip_access_rules", {
  id: text("id").primaryKey(),
  tenantId: text("tenant_id").notNull().default("*"), // "*" = global, o tenant específico
  ruleType: text("rule_type").notNull(), // "block" | "allow"
  matchType: text("match_type").notNull(), // "ip" | "cidr" | "country"
  value: text("value").notNull(), // Ej: "190.232.10.5", "190.232.0.0/16", "CN"
  reason: text("reason").default("").notNull(),
  active: boolean("active").default(true).notNull(),
  createdBy: text("created_by"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  expiresAt: timestamp("expires_at"),
}, (table) => ({
  tenantIdx: index("idx_ip_rules_tenant").on(table.tenantId),
  matchIdx: index("idx_ip_rules_match").on(table.matchType, table.value),
}));

// 17. Historial y Fallback Persistente de Colas de Trabajos (BullMQ / PG)
export const backgroundJobs = pgTable("background_jobs", {
  id: text("id").primaryKey(),
  tenantId: text("tenant_id").notNull().default("turbonetwork"),
  queueName: text("queue_name").notNull(), // whatsapp-bulk | mail-sync | ocr-processing | backups | webhooks
  jobName: text("job_name").notNull(),
  status: text("status").default("waiting").notNull(), // waiting | active | completed | failed | delayed
  payload: jsonb("payload").default({}).notNull(),
  result: jsonb("result"),
  errorMessage: text("error_message"),
  attempts: integer("attempts").default(0).notNull(),
  maxAttempts: integer("max_attempts").default(3).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  startedAt: timestamp("started_at"),
  finishedAt: timestamp("finished_at"),
}, (table) => ({
  tenantIdx: index("idx_bg_jobs_tenant").on(table.tenantId),
  queueStatusIdx: index("idx_bg_jobs_queue_status").on(table.queueName, table.status),
}));

// 18. Colaboradores (RRHH) y Asistencia
export const employees = pgTable("employees", {
  id: serial("id").primaryKey(),
  tenantId: text("tenant_id").notNull().default("turbonetwork"),
  dni: text("dni").notNull(),
  fullName: text("full_name").notNull(),
  email: text("email"),
  phone: text("phone"),
  position: text("position"),
  department: text("department"),
  baseSalary: numeric("base_salary", { precision: 10, scale: 2 }).default("0.00"),
  workSchedule: text("work_schedule").default("08:00 - 17:00"),
  isActive: boolean("is_active").default(true).notNull(),
  metadata: jsonb("metadata").default({}).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => ({
  tenantIdx: index("idx_employees_tenant").on(table.tenantId),
  tenantDniIdx: uniqueIndex("idx_employees_tenant_dni").on(table.tenantId, table.dni),
}));

export const attendanceLogs = pgTable("attendance_logs", {
  id: serial("id").primaryKey(),
  tenantId: text("tenant_id").notNull().default("turbonetwork"),
  employeeDni: text("employee_dni").notNull(),
  employeeName: text("employee_name").notNull(),
  eventType: text("event_type").notNull(), // check_in | check_out | break_out | break_in
  source: text("source").default("zkteco").notNull(), // zkteco | mobile_gps | manual
  latitude: text("latitude"),
  longitude: text("longitude"),
  photoUrl: text("photo_url"),
  recordedAt: timestamp("recorded_at").defaultNow().notNull(),
  metadata: jsonb("metadata").default({}).notNull(),
}, (table) => ({
  tenantIdx: index("idx_attendance_tenant").on(table.tenantId),
  dniTimeIdx: index("idx_attendance_dni_time").on(table.employeeDni, table.recordedAt),
}));

// 19. Almacén Documental JSONB por Tenant (paridad 100% con colecciones JSON operativas + RLS)
export const tenantDocuments = pgTable("tenant_documents", {
  id: serial("id").primaryKey(),
  tenantId: text("tenant_id").notNull().default("turbonetwork"),
  collection: text("collection").notNull(), // ej: apartados, actas, maps, branding, mobile_devices, purchase_orders
  docKey: text("doc_key").default("default").notNull(),
  payload: jsonb("payload").default({}).notNull(),
  checksum: text("checksum"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => ({
  tenantIdx: index("idx_tenant_docs_tenant").on(table.tenantId),
  tenantColKeyIdx: uniqueIndex("idx_tenant_docs_unique").on(table.tenantId, table.collection, table.docKey),
}));
