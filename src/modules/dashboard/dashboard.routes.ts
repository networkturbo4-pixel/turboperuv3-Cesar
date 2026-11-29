import { FastifyPluginAsync } from "fastify";
import fs from "fs";
import { resolveTenantId, getTenantFilePath, loadTenantsFromDisk } from "../tenants/tenants.service";
import { queueService } from "../queues/queue.service";
import { DatabaseService } from "../database/database.service";
import { SecurityService } from "../security/security.service";

function readJsonSafe<T>(filePath: string, fallback: T): T {
  try {
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, "utf-8")) as T;
    }
  } catch {}
  return fallback;
}

export const dashboardRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get("/dashboard/stats", async (request, reply) => {
    const tenantId = resolveTenantId(request);

    // 1. Clientes del tenant activo
    let customers: any[] = [];
    try {
      const custFile = getTenantFilePath(tenantId, "customers.json");
      if (fs.existsSync(custFile)) {
        customers = JSON.parse(fs.readFileSync(custFile, "utf-8"));
      }
    } catch {}

    const totalCust = customers.length;
    const activeCust = customers.filter(c => c.serviceStatus === "active" || c.status === "active").length;
    const suspendedCust = customers.filter(c => c.serviceStatus === "suspended" || c.status === "suspended").length;
    const pendingCust = customers.filter(c => c.serviceStatus === "pending_installation" || c.status === "pending_installation").length;

    // 2. Dispositivos de red del tenant activo
    let devices: any[] = [];
    try {
      const devFile = getTenantFilePath(tenantId, "devices.json");
      if (fs.existsSync(devFile)) {
        devices = JSON.parse(fs.readFileSync(devFile, "utf-8"));
      }
    } catch {}

    const totalDev = devices.length;
    const onlineDev = devices.filter(d => d.status === "online").length;

    // 3. Facturación del tenant activo
    let invoices: any[] = [];
    try {
      const invFile = getTenantFilePath(tenantId, "invoices.json");
      if (fs.existsSync(invFile)) {
        invoices = JSON.parse(fs.readFileSync(invFile, "utf-8"));
      }
    } catch {}

    const totalBilled = invoices.reduce((acc, i) => acc + parseFloat(i.total || 0), 0);
    const collected = invoices.filter(i => i.status === "paid").reduce((acc, i) => acc + parseFloat(i.total || 0), 0);
    const pending = invoices.filter(i => i.status === "pending" || i.status === "overdue").reduce((acc, i) => acc + parseFloat(i.total || 0), 0);
    const collectionPercent = totalBilled > 0 ? parseFloat(((collected / totalBilled) * 100).toFixed(1)) : 0;

    return reply.send({
      success: true,
      tenantId,
      data: {
        customers: {
          total: totalCust,
          active: activeCust,
          suspended: suspendedCust,
          pendingInstallation: pendingCust,
          growthRate: "+5.2% este mes",
        },
        financials: {
          monthlyTarget: totalBilled.toFixed(2),
          collected: collected.toFixed(2),
          pending: pending.toFixed(2),
          collectionPercent,
          currency: "$",
        },
        network: {
          totalDevices: totalDev,
          onlineDevices: onlineDev,
          activeBandwidthGbps: "2.4 Gbps",
          peakUsageTime: "20:00 - 22:30",
          status: "healthy",
        },
        recentActivity: invoices.slice(0, 4).map(inv => ({
          type: "payment",
          description: `Recibo #${inv.invoiceNumber} - ${inv.customerName} ($${inv.total})`,
          time: inv.paidDate ? new Date(inv.paidDate).toLocaleTimeString() : "Reciente"
        })),
      },
    });
  });

  /**
   * Endpoint consolidado de alta velocidad para Modo TV / Wallboard NOC a pantalla completa.
   */
  fastify.get("/dashboard/wallboard", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const tenantInfo = loadTenantsFromDisk().find((t) => t.id === tenantId);
    const currency = tenantInfo?.globalCurrency === "USD" ? "$" : "S/";

    const customers = readJsonSafe<any[]>(getTenantFilePath(tenantId, "customers.json"), []);
    const devices = readJsonSafe<any[]>(getTenantFilePath(tenantId, "devices.json"), []);
    const invoices = readJsonSafe<any[]>(getTenantFilePath(tenantId, "invoices.json"), []);
    const apartados = readJsonSafe<any[]>(getTenantFilePath(tenantId, "apartados.json"), []);
    const installations = readJsonSafe<any[]>(getTenantFilePath(tenantId, "apartado_installations.json"), []);
    const telemetryRaw = readJsonSafe<any>(getTenantFilePath(tenantId, "mobile_telemetry.json"), {});
    const mobileDevices = readJsonSafe<any[]>(getTenantFilePath(tenantId, "mobile_devices.json"), []);

    const todayStr = new Date().toISOString().slice(0, 10);

    // Clientes
    const activeCustomers = customers.filter((c) => (c.serviceStatus || c.status) === "active").length;
    const suspendedCustomers = customers.filter((c) => (c.serviceStatus || c.status) === "suspended").length;
    const pendingInstallations = customers.filter((c) => (c.serviceStatus || c.status) === "pending_installation").length;

    // Red y alertas / caídas
    const offlineDevices = devices.filter((d) => String(d.status || "").toLowerCase() === "offline");
    const onlineDevices = devices.filter((d) => String(d.status || "").toLowerCase() === "online");

    // Cobros del día y mes
    const paidInvoices = invoices.filter((i) => i.status === "paid");
    const todayPaid = paidInvoices.filter((i) => String(i.paidDate || i.updatedAt || "").startsWith(todayStr));
    const todayCollected = todayPaid.reduce((acc, i) => acc + parseFloat(i.total || i.amount || 0), 0);
    const monthCollected = paidInvoices.reduce((acc, i) => acc + parseFloat(i.total || i.amount || 0), 0);
    const monthBilled = invoices.reduce((acc, i) => acc + parseFloat(i.total || i.amount || 0), 0);
    const overdueCount = invoices.filter((i) => i.status === "overdue").length;

    // Cola de instalaciones / órdenes operativas
    const allOrders = [...installations, ...apartados];
    const openQueue = allOrders
      .filter((o) => !["completed", "completado", "cerrado", "cancelado", "canceled"].includes(String(o.status || "").toLowerCase()))
      .slice(0, 12)
      .map((o) => ({
        id: o.id || o.code || "ORD",
        title: o.customerName || o.title || o.name || "Instalación / Orden",
        zone: o.zone || o.district || o.address || "Zona operativa",
        status: o.status || "pending",
        assignedTo: o.crewName || o.technicianName || o.assignedTo || "Sin asignar",
        createdAt: o.createdAt || o.scheduledAt || null,
      }));

    // Unidades GPS / Técnicos en vivo para el mapa del Wallboard
    const telemetryEntries: any[] = Array.isArray(telemetryRaw)
      ? telemetryRaw
      : Object.values(telemetryRaw || {});
    const liveUnits = telemetryEntries
      .filter((t) => t && Number.isFinite(Number(t.lat ?? t.latitude)) && Number.isFinite(Number(t.lng ?? t.longitude)))
      .slice(0, 40)
      .map((t) => ({
        id: t.deviceId || t.imei || t.id || "GPS",
        label: t.label || t.driverName || t.plate || t.name || t.imei || "Unidad",
        lat: Number(t.lat ?? t.latitude),
        lng: Number(t.lng ?? t.longitude),
        speedKmh: Number(t.speedKmh ?? t.speed ?? 0),
        ignition: Boolean(t.ignition ?? t.acc),
        updatedAt: t.updatedAt || t.timestamp || null,
      }));

    const [queueStatus, dbStatus] = await Promise.all([
      queueService.getStatus(),
      DatabaseService.getStatus(),
    ]);

    const activeSessionsCount = SecurityService.listAllActiveSessions(tenantId).length;

    return reply.send({
      success: true,
      tenantId,
      tenantName: tenantInfo?.name || tenantId.toUpperCase(),
      serverTime: new Date().toISOString(),
      data: {
        currency,
        customers: {
          total: customers.length,
          active: activeCustomers,
          suspended: suspendedCustomers,
          pendingInstallations,
        },
        financials: {
          todayCollected: Number(todayCollected.toFixed(2)),
          todayPaymentsCount: todayPaid.length,
          monthCollected: Number(monthCollected.toFixed(2)),
          monthBilled: Number(monthBilled.toFixed(2)),
          collectionPercent: monthBilled > 0 ? Number(((monthCollected / monthBilled) * 100).toFixed(1)) : 0,
          overdueCount,
        },
        network: {
          totalDevices: devices.length,
          onlineDevices: onlineDevices.length,
          offlineDevices: offlineDevices.length,
          uptimePercent: devices.length > 0 ? Number(((onlineDevices.length / devices.length) * 100).toFixed(1)) : 100,
          alerts: offlineDevices.slice(0, 8).map((d) => ({
            id: d.id,
            name: d.name || d.ipAddress || "Equipo",
            ip: d.ipAddress || "—",
            vendor: d.vendor || "network",
            severity: "critical",
            message: `Equipo sin respuesta (${d.ipAddress || "sin IP"})`,
          })),
        },
        fieldOps: {
          openQueueCount: openQueue.length,
          openQueue,
          liveUnitsCount: liveUnits.length,
          registeredTrackers: mobileDevices.length,
          liveUnits,
        },
        infra: {
          postgresConnected: dbStatus.isConnected,
          postgresLatencyMs: dbStatus.postgres.latencyMs ?? null,
          rlsProtectedTables: dbStatus.rls?.protectedCount ?? 0,
          queueMode: queueStatus.mode,
          redisAvailable: queueStatus.redisAvailable,
          activeSessionsCount,
        },
      },
    });
  });
};
