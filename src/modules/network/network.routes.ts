import { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import fs from "fs";
import path from "path";
import { DeviceAdapterFactory, DeviceConnectionConfig } from "./adapters/device.adapter";
import { MikroTikService } from "./mikrotik.service";
import { resolveTenantId, getTenantFilePath } from "../tenants/tenants.service";
import { loadCustomersFromDisk, saveCustomersToDisk } from "../customers/customers.routes";

const createDeviceSchema = z.object({
  name: z.string().min(2),
  vendor: z.enum(["mikrotik", "huawei_olt", "zte_olt", "vsol_olt", "ubiquiti", "generic"]),
  model: z.string().optional(),
  ipAddress: z.string().min(3), // Acepta IP pública/privada o dominio DDNS (ej. xxx.sn.mynetname.net)
  port: z.number().int().optional(),
  username: z.string().optional(),
  password: z.string().optional(),
  apiType: z.string().default("routeros_api"),
  location: z.string().optional(),
});

export interface DeviceItem extends DeviceConnectionConfig {
  type?: string;
  status?: "online" | "offline";
  location?: string;
}

const defaultTurboDevices: DeviceItem[] = [
  {
    id: 1,
    name: "Router Core MikroTik CCR1036",
    vendor: "mikrotik",
    type: "RouterOS",
    status: "online",
    location: "DataCenter Central",
    model: "CCR1036-8G-2S+",
    ipAddress: "192.168.88.1",
    port: 8728,
    username: "admin_turbo",
    apiType: "routeros_api",
  },
  {
    id: 2,
    name: "OLT Principal Fibra Huawei SmartAX",
    vendor: "huawei_olt",
    type: "GPON OLT",
    status: "online",
    location: "POP Nodo Norte",
    model: "MA5608T",
    ipAddress: "192.168.90.10",
    port: 23,
    username: "root",
    apiType: "snmp",
  },
  {
    id: 3,
    name: "OLT Distribución VSOL GPON",
    vendor: "vsol_olt",
    type: "EPON/GPON",
    status: "online",
    location: "Torre Central",
    model: "V1600G1",
    ipAddress: "192.168.90.20",
    port: 80,
    username: "admin",
    apiType: "web_api",
  },
  {
    id: 4,
    name: "Switch Core Capa 3 Edge-1",
    vendor: "generic",
    type: "Switch L3",
    status: "online",
    location: "DataCenter Central",
    model: "Cisco Catalyst 3850",
    ipAddress: "192.168.88.2",
    port: 22,
    username: "admin",
    apiType: "ssh",
  },
];

const defaultLoaDevices: DeviceItem[] = [
  {
    id: 1,
    name: "Router Core Loa MikroTik CCR2004",
    vendor: "mikrotik",
    type: "RouterOS",
    status: "online",
    location: "POP Arequipa Centro",
    model: "CCR2004-16G-2S+",
    ipAddress: "10.20.10.1",
    port: 8728,
    username: "admin_loa",
    apiType: "routeros_api",
  },
  {
    id: 2,
    name: "OLT ZTE C320 Loa Sur",
    vendor: "zte_olt",
    type: "GPON OLT",
    status: "online",
    location: "POP Yanahuara",
    model: "ZTE C320 16-PON",
    ipAddress: "10.20.10.2",
    port: 23,
    username: "zte_admin",
    apiType: "snmp",
  },
];

const defaultCelerisDevices: DeviceItem[] = [
  {
    id: 1,
    name: "Gateway BGP Celeris CCR2116",
    vendor: "mikrotik",
    type: "RouterOS",
    status: "online",
    location: "DataCenter Trujillo",
    model: "CCR2116-12G-4S+",
    ipAddress: "172.16.50.1",
    port: 8728,
    username: "noc_celeris",
    apiType: "routeros_api",
  },
  {
    id: 2,
    name: "OLT Huawei Celeris MA5800-X7",
    vendor: "huawei_olt",
    type: "XG-PON / GPON",
    status: "online",
    location: "Nodo Principal Norte",
    model: "MA5800-X7",
    ipAddress: "172.16.50.2",
    port: 23,
    username: "huawei_root",
    apiType: "snmp",
  },
];

function loadDevicesFromDisk(tenantId = "turbonetwork"): DeviceItem[] {
  try {
    const file = getTenantFilePath(tenantId, "devices.json");
    if (fs.existsSync(file)) {
      const raw = fs.readFileSync(file, "utf-8");
      const list = JSON.parse(raw);
      if (Array.isArray(list)) return list;
    }

    let defaults = defaultTurboDevices;
    if (tenantId === "loanetwork") defaults = defaultLoaDevices;
    if (tenantId === "celeris") defaults = defaultCelerisDevices;

    const dir = path.dirname(file);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(file, JSON.stringify(defaults, null, 2), "utf-8");
    return defaults;
  } catch (err) {
    console.warn(`Aviso: No se pudo leer devices.json para ${tenantId}:`, err);
    return defaultTurboDevices;
  }
}

function saveDevicesToDisk(tenantId = "turbonetwork", list: DeviceItem[]) {
  try {
    const file = getTenantFilePath(tenantId, "devices.json");
    const dir = path.dirname(file);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(file, JSON.stringify(list, null, 2), "utf-8");
  } catch (err) {
    console.error(`Error al guardar devices.json para ${tenantId}:`, err);
  }
}

export const networkRoutes: FastifyPluginAsync = async (fastify) => {
  const listHandler = async (request: any, reply: any) => {
    const tenantId = resolveTenantId(request);
    const devices = loadDevicesFromDisk(tenantId);
    return reply.send({ success: true, tenantId, count: devices.length, data: devices });
  };

  const testHandler = async (request: any, reply: any) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const deviceId = parseInt(id, 10);
    const devices = loadDevicesFromDisk(tenantId);
    const device = devices.find((d) => d.id === deviceId);

    if (!device) {
      return reply.status(404).send({ success: false, message: "Equipo no encontrado" });
    }

    const adapter = DeviceAdapterFactory.getAdapter(device.vendor);
    const result = await adapter.testConnection(device);
    const metrics = await adapter.getMetrics(device);

    return reply.send({
      success: true,
      tenantId,
      data: {
        latencyMs: result.latencyMs ?? 12,
        status: result.status ?? "online",
        message: result.message,
        device: { id: device.id, name: device.name, vendor: device.vendor, ipAddress: device.ipAddress },
        testResult: result,
        metrics,
      },
    });
  };

  const createHandler = async (request: any, reply: any) => {
    const tenantId = resolveTenantId(request);
    const parseResult = createDeviceSchema.safeParse(request.body);
    if (!parseResult.success) {
      return reply.status(400).send({ success: false, errors: parseResult.error.format() });
    }

    const devices = loadDevicesFromDisk(tenantId);
    const newDevice: DeviceItem = {
      id: devices.length + 1,
      type: parseResult.data.vendor,
      status: "online",
      location: "DataCenter Central",
      ...parseResult.data,
    };
    devices.push(newDevice);
    saveDevicesToDisk(tenantId, devices);

    return reply.status(201).send({ success: true, tenantId, data: newDevice });
  };

  // 1. Corte manual / prueba de suspensión en MikroTik
  const suspendCustomerHandler = async (request: any, reply: any) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const deviceId = parseInt(id, 10);
    const devices = loadDevicesFromDisk(tenantId);
    const device = devices.find((d) => d.id === deviceId);

    if (!device) {
      return reply.status(404).send({ success: false, message: "Equipo no encontrado" });
    }

    const body = request.body || {};
    const customer = {
      id: body.customerId || 1,
      name: body.name || "Cliente Prueba",
      ip: body.ip || "192.168.88.50",
      pppoeUsername: body.pppoeUsername || undefined,
    };

    const result = await MikroTikService.suspendCustomerService(device, customer);
    return reply.send({ success: true, tenantId, data: result });
  };

  // 2. Reactivación manual / prueba en MikroTik
  const reactivateCustomerHandler = async (request: any, reply: any) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const deviceId = parseInt(id, 10);
    const devices = loadDevicesFromDisk(tenantId);
    const device = devices.find((d) => d.id === deviceId);

    if (!device) {
      return reply.status(404).send({ success: false, message: "Equipo no encontrado" });
    }

    const body = request.body || {};
    const customer = {
      id: body.customerId || 1,
      name: body.name || "Cliente Prueba",
      ip: body.ip || "192.168.88.50",
      pppoeUsername: body.pppoeUsername || undefined,
    };

    const result = await MikroTikService.reactivateCustomerService(device, customer);
    return reply.send({ success: true, tenantId, data: result });
  };

  // 3. Ejecución directa de comandos en RouterOS API (/system/resource/print, etc.)
  const runCommandHandler = async (request: any, reply: any) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const deviceId = parseInt(id, 10);
    const devices = loadDevicesFromDisk(tenantId);
    const device = devices.find((d) => d.id === deviceId);

    if (!device) {
      return reply.status(404).send({ success: false, message: "Equipo no encontrado" });
    }

    const { words } = (request.body || {}) as { words?: string[] };
    if (!words || !Array.isArray(words) || words.length === 0) {
      return reply.status(400).send({ success: false, message: "Debe proveer un array de 'words', ej: ['/system/resource/print']" });
    }

    const result = await MikroTikService.executeCommands(device, [words], 3000);
    return reply.send({
      success: result.success,
      tenantId,
      device: { id: device.id, name: device.name, ipAddress: device.ipAddress },
      result,
    });
  };

  // 4. Sincronización masiva de cortes y reactivaciones en todos los MikroTik del negocio
  const syncCutsHandler = async (request: any, reply: any) => {
    const tenantId = resolveTenantId(request);
    const devices = loadDevicesFromDisk(tenantId);
    const mikrotiks = devices.filter((d) => d.vendor === "mikrotik");

    if (mikrotiks.length === 0) {
      return reply.status(400).send({ success: false, message: "No hay routers MikroTik configurados para esta empresa." });
    }

    // Leer clientes del tenant
    let customersList: any[] = [];
    try {
      const custFile = getTenantFilePath(tenantId, "customers.json");
      if (fs.existsSync(custFile)) {
        customersList = JSON.parse(fs.readFileSync(custFile, "utf-8"));
      }
    } catch (e) {}

    const suspendedList: Array<{ id: number; name: string; ip?: string; pppoeUsername?: string }> = [];
    const activeList: Array<{ id: number; name: string; ip?: string; pppoeUsername?: string }> = [];

    for (const c of customersList) {
      const item = {
        id: c.id,
        name: c.fullName || c.name || `Cliente #${c.id}`,
        ip: c.assignedIp || c.ip || undefined,
        pppoeUsername: c.pppoeUsername || undefined,
      };
      if (c.status === "suspended") {
        suspendedList.push(item);
      } else if (c.status === "active") {
        activeList.push(item);
      }
    }

    const syncReports: any[] = [];
    for (const mkt of mikrotiks) {
      const report = await MikroTikService.batchSync(mkt, suspendedList, activeList);
      syncReports.push({
        deviceId: mkt.id,
        deviceName: mkt.name,
        ipAddress: mkt.ipAddress,
        ...report,
      });
    }

    return reply.send({
      success: true,
      tenantId,
      message: `Sincronización masiva de cortes ejecutada en ${mikrotiks.length} routers MikroTik.`,
      suspendedCount: suspendedList.length,
      activeCount: activeList.length,
      devicesSynced: syncReports,
    });
  };

  // Rutas bajo /network/devices y alias bajo /devices para compatibilidad total
  fastify.get("/network/devices", listHandler);
  fastify.get("/devices", listHandler);

  fastify.post("/network/devices/:id/test-connection", testHandler);
  fastify.post("/network/devices/:id/test", testHandler);
  fastify.post("/devices/:id/test-connection", testHandler);
  fastify.post("/devices/:id/test", testHandler);

  fastify.post("/network/devices/:id/suspend-customer", suspendCustomerHandler);
  fastify.post("/devices/:id/suspend-customer", suspendCustomerHandler);

  fastify.post("/network/devices/:id/reactivate-customer", reactivateCustomerHandler);
  fastify.post("/devices/:id/reactivate-customer", reactivateCustomerHandler);

  fastify.post("/network/devices/:id/command", runCommandHandler);
  fastify.post("/devices/:id/command", runCommandHandler);

  fastify.post("/network/sync-cuts", syncCutsHandler);
  fastify.post("/network/sync", syncCutsHandler);

  fastify.post("/network/devices", createHandler);
  fastify.post("/devices", createHandler);

  // =========================================================================
  // MÓDULO DEDICADO MIKROTIK / WINBOX WEB (RouterOS API v6/v7)
  // =========================================================================
  function sanitizeRouter(d: DeviceItem) {
    const { password, ...rest } = d;
    return {
      ...rest,
      hasPassword: Boolean(password),
    };
  }

  function findMikroTik(tenantId: string, idStr: string): { devices: DeviceItem[]; router?: DeviceItem } {
    const devices = loadDevicesFromDisk(tenantId);
    const id = parseInt(idStr, 10);
    const router = devices.find((d) => d.id === id && d.vendor === "mikrotik");
    return { devices, router };
  }

  fastify.get("/network/mikrotik/routers", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const devices = loadDevicesFromDisk(tenantId);
    const routers = devices.filter((d) => d.vendor === "mikrotik").map(sanitizeRouter);
    return reply.send({ success: true, routers });
  });

  fastify.post("/network/mikrotik/routers", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const b = (request.body || {}) as any;
    const name = String(b.name || "").trim();
    const ipAddress = String(b.ipAddress || "").trim();
    if (!name || !ipAddress) {
      return reply.status(400).send({ error: "Debes ingresar nombre e IP o dominio DDNS del MikroTik." });
    }
    const devices = loadDevicesFromDisk(tenantId);
    const nextId = devices.reduce((max, d) => Math.max(max, Number(d.id) || 0), 0) + 1;
    const port = Number(b.port) || 8728;
    const newRouter: DeviceItem = {
      id: nextId,
      name,
      vendor: "mikrotik",
      type: "RouterOS",
      status: "online",
      location: String(b.location || "Nodo Principal").trim(),
      model: String(b.model || "MikroTik RouterOS").trim(),
      ipAddress,
      port,
      username: String(b.username || "admin").trim(),
      password: String(b.password || ""),
      apiType: port === 8729 ? "routeros_api_ssl" : "routeros_api",
    };
    devices.push(newRouter);
    saveDevicesToDisk(tenantId, devices);
    return reply.status(201).send({ success: true, router: sanitizeRouter(newRouter) });
  });

  fastify.put("/network/mikrotik/routers/:id", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const b = (request.body || {}) as any;
    const { devices, router } = findMikroTik(tenantId, id);
    if (!router) return reply.status(404).send({ error: "Router MikroTik no encontrado." });

    if (b.name) router.name = String(b.name).trim();
    if (b.ipAddress) router.ipAddress = String(b.ipAddress).trim();
    if (b.port) {
      router.port = Number(b.port) || 8728;
      router.apiType = router.port === 8729 ? "routeros_api_ssl" : "routeros_api";
    }
    if (b.username !== undefined) router.username = String(b.username).trim();
    if (b.password !== undefined && String(b.password) !== "" && !String(b.password).includes("••••")) {
      router.password = String(b.password);
    }
    if (b.location !== undefined) router.location = String(b.location).trim();
    if (b.model !== undefined) router.model = String(b.model).trim();

    saveDevicesToDisk(tenantId, devices);
    return reply.send({ success: true, router: sanitizeRouter(router) });
  });

  fastify.delete("/network/mikrotik/routers/:id", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const devices = loadDevicesFromDisk(tenantId);
    const next = devices.filter((d) => !(d.id === parseInt(id, 10) && d.vendor === "mikrotik"));
    if (next.length === devices.length) {
      return reply.status(404).send({ error: "Router MikroTik no encontrado." });
    }
    saveDevicesToDisk(tenantId, next);
    return reply.send({ success: true, message: "Router MikroTik eliminado." });
  });

  fastify.post("/network/mikrotik/routers/:id/test", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const { router } = findMikroTik(tenantId, id);
    if (!router) return reply.status(404).send({ error: "Router MikroTik no encontrado." });
    const result = await MikroTikService.testDevice(router);
    return reply.send({ success: result.success, result });
  });

  fastify.get("/network/mikrotik/routers/:id/overview", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const { router } = findMikroTik(tenantId, id);
    if (!router) return reply.status(404).send({ error: "Router MikroTik no encontrado." });

    const overview = await MikroTikService.getRouterOverview(router);
    const customers = loadCustomersFromDisk(tenantId) || [];
    const byPppoe = new Map<string, any>();
    const byIp = new Map<string, any>();
    for (const c of customers) {
      const u = String(c.pppoeUsername || "").trim().toLowerCase();
      if (u) byPppoe.set(u, c);
      const ip = String(c.assignedIp || "").trim();
      if (ip) byIp.set(ip, c);
    }

    const activeByName = new Map<string, any>();
    const enrichedActive = overview.pppActive.map((a) => {
      const uname = String(a.name || "").trim().toLowerCase();
      activeByName.set(uname, a);
      const cust = byPppoe.get(uname) || byIp.get(String(a.address || "").trim()) || null;
      return {
        ...a,
        customer: cust ? { id: cust.id, fullName: cust.fullName, customerCode: cust.customerCode, status: cust.status } : null,
      };
    });

    const enrichedSecrets = overview.pppSecrets.map((s) => {
      const uname = String(s.name || "").trim().toLowerCase();
      const act = activeByName.get(uname) || null;
      const cust = byPppoe.get(uname) || byIp.get(String(s["remote-address"] || "").trim()) || null;
      return {
        ...s,
        isOnline: Boolean(act),
        activeAddress: act?.address || "",
        activeUptime: act?.uptime || "",
        activeCallerId: act?.["caller-id"] || "",
        customer: cust ? { id: cust.id, fullName: cust.fullName, customerCode: cust.customerCode, status: cust.status } : null,
      };
    });

    return reply.send({
      success: true,
      router: sanitizeRouter(router),
      ...overview,
      pppActive: enrichedActive,
      pppSecrets: enrichedSecrets,
    });
  });

  fastify.get("/network/mikrotik/routers/:id/logs", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const { router } = findMikroTik(tenantId, id);
    if (!router) return reply.status(404).send({ error: "Router MikroTik no encontrado." });
    const res = await MikroTikService.queryRows(router, ["/log/print"], 8000);
    return reply.send({
      success: res.success,
      error: res.error,
      logs: res.rows.slice(-100).reverse(),
    });
  });

  fastify.post("/network/mikrotik/routers/:id/ppp/active/disconnect", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const { router } = findMikroTik(tenantId, id);
    if (!router) return reply.status(404).send({ error: "Router MikroTik no encontrado." });
    const b = (request.body || {}) as any;
    const target = String(b.activeId || b.name || "").trim();
    if (!target) return reply.status(400).send({ error: "Falta ID o usuario PPPoE activo." });
    const res = await MikroTikService.disconnectPppActive(router, target);
    if (!res.success) return reply.status(400).send({ error: res.error });
    return reply.send(res);
  });

  fastify.post("/network/mikrotik/routers/:id/ppp/secrets", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const { router } = findMikroTik(tenantId, id);
    if (!router) return reply.status(404).send({ error: "Router MikroTik no encontrado." });
    const b = (request.body || {}) as any;
    if (!b.name || !b.password) {
      return reply.status(400).send({ error: "Debes ingresar usuario y contraseña PPPoE." });
    }
    const res = await MikroTikService.createPppSecret(router, {
      name: String(b.name),
      password: String(b.password),
      profile: b.profile ? String(b.profile) : undefined,
      service: b.service ? String(b.service) : "pppoe",
      remoteAddress: b.remoteAddress ? String(b.remoteAddress) : undefined,
      comment: b.comment ? String(b.comment) : undefined,
    });
    if (!res.success) return reply.status(400).send({ error: res.error });

    if (b.customerId) {
      const customers = loadCustomersFromDisk(tenantId) || [];
      const cust = customers.find((c: any) => Number(c.id) === Number(b.customerId));
      if (cust) {
        cust.pppoeUsername = String(b.name).trim();
        if (b.remoteAddress) cust.assignedIp = String(b.remoteAddress).trim();
        saveCustomersToDisk(tenantId, customers);
      }
    }
    return reply.send(res);
  });

  fastify.patch("/network/mikrotik/routers/:id/ppp/secrets/:secretId", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id, secretId } = request.params as { id: string; secretId: string };
    const { router } = findMikroTik(tenantId, id);
    if (!router) return reply.status(404).send({ error: "Router MikroTik no encontrado." });
    const b = (request.body || {}) as any;
    const res = await MikroTikService.updatePppSecret(router, decodeURIComponent(secretId), {
      profile: b.profile,
      password: b.password,
      disabled: b.disabled,
      remoteAddress: b.remoteAddress,
      comment: b.comment,
    });
    if (!res.success) return reply.status(400).send({ error: res.error });
    return reply.send(res);
  });

  fastify.delete("/network/mikrotik/routers/:id/ppp/secrets/:secretId", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id, secretId } = request.params as { id: string; secretId: string };
    const { router } = findMikroTik(tenantId, id);
    if (!router) return reply.status(404).send({ error: "Router MikroTik no encontrado." });
    const res = await MikroTikService.removePppSecret(router, decodeURIComponent(secretId));
    if (!res.success) return reply.status(400).send({ error: res.error });
    return reply.send(res);
  });

  fastify.post("/network/mikrotik/routers/:id/address-list", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const { router } = findMikroTik(tenantId, id);
    if (!router) return reply.status(404).send({ error: "Router MikroTik no encontrado." });
    const b = (request.body || {}) as any;
    if (!b.address) return reply.status(400).send({ error: "Falta la dirección IP." });
    const res = await MikroTikService.addAddressListEntry(
      router,
      String(b.list || "CORTE_MOROSOS"),
      String(b.address),
      String(b.comment || "")
    );
    if (!res.success) return reply.status(400).send({ error: res.error });
    return reply.send(res);
  });

  fastify.delete("/network/mikrotik/routers/:id/address-list/:entryId", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id, entryId } = request.params as { id: string; entryId: string };
    const { router } = findMikroTik(tenantId, id);
    if (!router) return reply.status(404).send({ error: "Router MikroTik no encontrado." });
    const res = await MikroTikService.removeAddressListEntry(router, { id: decodeURIComponent(entryId) });
    if (!res.success) return reply.status(400).send({ error: res.error });
    return reply.send(res);
  });

  fastify.post("/network/mikrotik/routers/:id/terminal", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const { router } = findMikroTik(tenantId, id);
    if (!router) return reply.status(404).send({ error: "Router MikroTik no encontrado." });
    const b = (request.body || {}) as any;
    const rawCmd = String(b.command || "").trim();
    if (!rawCmd.startsWith("/")) {
      return reply.status(400).send({ error: "El comando RouterOS API debe iniciar con '/', ej: /system/resource/print" });
    }
    const words = rawCmd.split(/\s+/).filter(Boolean);
    const res = await MikroTikService.queryRows(router, words, 9000);
    return reply.send({ success: res.success, error: res.error, rows: res.rows });
  });

  // Lookup en vivo de un cliente en los MikroTik del tenant (para Clientes 360°)
  fastify.get("/network/mikrotik/customer-lookup", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const q = (request.query || {}) as Record<string, string>;
    const pppoe = String(q.pppoeUsername || "").trim();
    const ip = String(q.ip || "").trim();
    const routers = loadDevicesFromDisk(tenantId).filter((d) => d.vendor === "mikrotik");

    if (!routers.length) {
      return reply.send({ success: true, hasRouters: false, found: false });
    }
    if (!pppoe && !ip) {
      return reply.send({ success: true, hasRouters: true, found: false, routers: routers.map(sanitizeRouter) });
    }

    for (const router of routers.slice(0, 5)) {
      const [secretRes, activeRes, cutRes, profRes] = await Promise.all([
        pppoe ? MikroTikService.queryRows(router, ["/ppp/secret/print", `?name=${pppoe}`], 5000) : Promise.resolve({ success: true, rows: [] }),
        pppoe
          ? MikroTikService.queryRows(router, ["/ppp/active/print", `?name=${pppoe}`], 5000)
          : ip
          ? MikroTikService.queryRows(router, ["/ppp/active/print", `?address=${ip}`], 5000)
          : Promise.resolve({ success: true, rows: [] }),
        ip && ip !== "Dinámica"
          ? MikroTikService.queryRows(router, ["/ip/firewall/address-list/print", "?list=CORTE_MOROSOS", `?address=${ip}`], 5000)
          : Promise.resolve({ success: true, rows: [] }),
        MikroTikService.queryRows(router, ["/ppp/profile/print"], 5000),
      ]);

      if (!secretRes.success && !activeRes.success) continue;

      const secret = secretRes.rows[0] || null;
      const active = activeRes.rows[0] || null;
      const cutEntry = cutRes.rows[0] || null;

      if (secret || active || cutEntry) {
        return reply.send({
          success: true,
          hasRouters: true,
          found: true,
          router: sanitizeRouter(router),
          secret,
          active,
          isInCutList: Boolean(cutEntry),
          cutEntry,
          profiles: (profRes.rows || []).map((p) => p.name).filter(Boolean),
        });
      }
    }

    return reply.send({
      success: true,
      hasRouters: true,
      found: false,
      routers: routers.map(sanitizeRouter),
    });
  });

  fastify.post("/network/mikrotik/customer/:customerId/link-pppoe", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { customerId } = request.params as { customerId: string };
    const b = (request.body || {}) as any;
    const pppoeUsername = String(b.pppoeUsername || "").trim();
    if (!pppoeUsername) return reply.status(400).send({ error: "Falta el usuario PPPoE." });
    const customers = loadCustomersFromDisk(tenantId) || [];
    const cust = customers.find((c: any) => Number(c.id) === Number(customerId));
    if (!cust) return reply.status(404).send({ error: "Cliente no encontrado." });
    cust.pppoeUsername = pppoeUsername;
    if (b.assignedIp) cust.assignedIp = String(b.assignedIp).trim();
    saveCustomersToDisk(tenantId, customers);
    return reply.send({ success: true, message: `Usuario PPPoE '${pppoeUsername}' vinculado a ${cust.fullName}.` });
  });
};
