import { FastifyPluginAsync } from "fastify";
import { resolveTenantId } from "../tenants/tenants.service";
import { loadCustomersFromDisk, saveCustomersToDisk } from "../customers/customers.routes";
import { WhatsAppService } from "../messages/whatsapp.service";
import { omnichannelDb } from "../messages/omnichannel-db";
import {
  authorizeSmartOltOnu,
  fetchSmartOltGraphBuffer,
  getOltCardsAndPorts,
  getOnuAdvancedInfo,
  getSmartOltCatalogs,
  getSmartOltConfig,
  getSmartOltHealth,
  getSmartOltLastSync,
  getUnconfiguredOnus,
  listAllOnusSummary,
  lookupOnuDiagnostics,
  parseSignalNumeric,
  runSmartOltOnuAction,
  SmartOltOnuSummary,
  testSmartOltConnection,
  toggleOnuEthernetPort,
  updateOnuLocationDetails,
  updateOnuSpeedProfiles,
  updateSmartOltConfig,
} from "./smartolt.service";

function maskKey(k: string): string {
  if (!k) return "";
  if (k.length <= 8) return "••••••••";
  return `${k.slice(0, 4)}••••••••${k.slice(-4)}`;
}

function buildCustomerMatcher(customers: any[]) {
  const bySerial = new Map<string, any>();
  const byCode = new Map<string, any>();
  const byName = new Map<string, any>();

  for (const c of customers) {
    const sn = String(c.equipmentSerial || "").trim().toLowerCase();
    if (sn) bySerial.set(sn, c);
    const code = String(c.customerCode || "").trim().toLowerCase();
    if (code) byCode.set(code, c);
    const name = String(c.fullName || "").trim().toLowerCase();
    if (name && name.length >= 4) byName.set(name, c);
  }

  return (onu: SmartOltOnuSummary) => {
    const sn = String(onu.sn || "").trim().toLowerCase();
    const ext = String(onu.externalId || "").trim().toLowerCase();
    const oName = String(onu.name || "").trim().toLowerCase();

    if (sn && bySerial.has(sn)) return bySerial.get(sn);
    if (ext && bySerial.has(ext)) return bySerial.get(ext);
    if (ext && byCode.has(ext)) return byCode.get(ext);
    if (oName && byName.has(oName)) return byName.get(oName);

    // Match parcial por código en nombre o externalId
    if (oName) {
      for (const [code, cust] of byCode.entries()) {
        if (code.length >= 4 && (oName.includes(code) || ext.includes(code))) {
          return cust;
        }
      }
    }
    return null;
  };
}

function formatCustomerRef(c: any) {
  if (!c) return null;
  return {
    id: c.id,
    customerCode: c.customerCode || "",
    fullName: c.fullName || "",
    phone: c.phone || "",
    status: c.status || "",
    serviceName: c.serviceName || c.planName || "",
    equipmentSerial: c.equipmentSerial || "",
  };
}

export const smartOltRoutes: FastifyPluginAsync = async (fastify) => {
  // === Configuración & Test ===
  fastify.get("/smartolt/config", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const cfg = await getSmartOltConfig(tenantId);
      return reply.send({
        success: true,
        config: {
          enabled: cfg.enabled,
          subdomain: cfg.subdomain,
          hasApiKey: Boolean(cfg.apiKey),
          apiKeyMasked: maskKey(cfg.apiKey),
        },
      });
    } catch (err) {
      return reply.status(500).send({ error: (err as Error).message });
    }
  });

  fastify.put("/smartolt/config", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const b = (request.body as any) || {};
      const updated = await updateSmartOltConfig(tenantId, {
        enabled: b.enabled,
        subdomain: b.subdomain,
        apiKey: b.apiKey,
      });
      return reply.send({
        success: true,
        config: {
          enabled: updated.enabled,
          subdomain: updated.subdomain,
          hasApiKey: Boolean(updated.apiKey),
          apiKeyMasked: maskKey(updated.apiKey),
        },
      });
    } catch (err) {
      return reply.status(500).send({ error: (err as Error).message });
    }
  });

  fastify.post("/smartolt/test", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const b = (request.body as any) || {};
      const current = await getSmartOltConfig(tenantId);
      const subdomain = String(b.subdomain || current.subdomain || "").trim();
      const rawKey = String(b.apiKey || "").trim();
      const apiKey = rawKey && !rawKey.includes("••••") ? rawKey : current.apiKey;
      const result = await testSmartOltConnection(subdomain, apiKey);
      return reply.send({ success: true, count: result.olts.length, olts: result.olts });
    } catch (err) {
      return reply.status(400).send({ error: (err as Error).message });
    }
  });

  // === OLTs, Tarjetas, Puertos PON & Catálogos ===
  fastify.get("/smartolt/olts", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    try {
      const cfg = await getSmartOltConfig(tenantId);
      if (!cfg.enabled || !cfg.subdomain || !cfg.apiKey) {
        return reply.send({ success: true, enabled: false, olts: [] });
      }
      const force = String((request.query as any)?.force || "") === "1";
      const olts = await getSmartOltHealth(tenantId, force);
      return reply.send({ success: true, enabled: true, olts, lastSyncedAt: getSmartOltLastSync(tenantId) });
    } catch (err) {
      return reply.send({
        success: true,
        enabled: true,
        degraded: true,
        warning: (err as Error).message,
        olts: [],
        lastSyncedAt: getSmartOltLastSync(tenantId),
      });
    }
  });

  fastify.get("/smartolt/olts/:oltId/details", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const { oltId } = request.params as { oltId: string };
      const details = await getOltCardsAndPorts(tenantId, oltId);
      return reply.send({ success: true, ...details });
    } catch (err) {
      return reply.send({
        success: true,
        degraded: true,
        warning: (err as Error).message,
        cards: [],
        ponPorts: [],
        vlans: [],
      });
    }
  });

  fastify.get("/smartolt/catalogs", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const force = String((request.query as any)?.force || "") === "1";
      const catalogs = await getSmartOltCatalogs(tenantId, force);
      return reply.send({ success: true, catalogs });
    } catch (err) {
      return reply.send({
        success: true,
        degraded: true,
        warning: (err as Error).message,
        catalogs: { olts: [], zones: [], odbs: [], onuTypes: [], speedProfiles: [], tr069Profiles: [] },
      });
    }
  });

  // === Inventario Global de ONUs ===
  fastify.get("/smartolt/onus", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    try {
      const force = String((request.query as any)?.force || "") === "1";
      const { enabled, onus } = await listAllOnusSummary(tenantId, force);
      if (!enabled) {
        return reply.send({
          success: true,
          enabled: false,
          stats: { total: 0, online: 0, los: 0, powerFail: 0, offline: 0, disabled: 0, criticalSignal: 0, warningSignal: 0 },
          onus: [],
        });
      }

      const customers = loadCustomersFromDisk(tenantId) || [];
      const matchCustomer = buildCustomerMatcher(customers);

      let online = 0;
      let los = 0;
      let powerFail = 0;
      let offline = 0;
      let disabled = 0;
      let criticalSignal = 0;
      let warningSignal = 0;

      const enriched = onus.map((o) => {
        const st = String(o.status || "").toLowerCase();
        const isDis = String(o.adminStatus || "").toLowerCase() === "disabled";
        if (isDis) disabled++;
        if (st.includes("online")) online++;
        else if (st.includes("los")) los++;
        else if (st.includes("power")) powerFail++;
        else offline++;

        if (o.signalQuality === "critical") criticalSignal++;
        else if (o.signalQuality === "warning") warningSignal++;

        const cust = matchCustomer(o);
        return {
          ...o,
          customer: formatCustomerRef(cust),
        };
      });

      return reply.send({
        success: true,
        enabled: true,
        lastSyncedAt: getSmartOltLastSync(tenantId),
        stats: {
          total: enriched.length,
          online,
          los,
          powerFail,
          offline,
          disabled,
          criticalSignal,
          warningSignal,
        },
        onus: enriched,
      });
    } catch (err) {
      return reply.send({
        success: true,
        enabled: true,
        degraded: true,
        warning: (err as Error).message,
        lastSyncedAt: getSmartOltLastSync(tenantId),
        stats: { total: 0, online: 0, los: 0, powerFail: 0, offline: 0, disabled: 0, criticalSignal: 0, warningSignal: 0 },
        onus: [],
      });
    }
  });

  // === ONUs Sin Autorizar & Aprovisionamiento ===
  fastify.get("/smartolt/unconfigured", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const oltId = String((request.query as any)?.oltId || "").trim() || undefined;
      const force = String((request.query as any)?.force || "") === "1";
      const cfg = await getSmartOltConfig(tenantId);
      if (!cfg.enabled || !cfg.subdomain || !cfg.apiKey) {
        return reply.send({ success: true, enabled: false, onus: [] });
      }
      const onus = await getUnconfiguredOnus(tenantId, oltId, force);
      return reply.send({ success: true, enabled: true, count: onus.length, onus });
    } catch (err) {
      return reply.send({
        success: true,
        enabled: true,
        degraded: true,
        warning: (err as Error).message,
        count: 0,
        onus: [],
      });
    }
  });

  fastify.post("/smartolt/authorize", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const b = (request.body as any) || {};
      if (!b.olt_id || !b.board || !b.port || !b.sn || !b.onu_type || !b.vlan || !b.zone || !b.name) {
        return reply.status(400).send({
          error: "Faltan campos obligatorios (OLT, Board, Port, SN, Tipo ONU, VLAN, Zona y Nombre).",
        });
      }
      const result = await authorizeSmartOltOnu(tenantId, {
        olt_id: String(b.olt_id),
        pon_type: String(b.pon_type || "gpon"),
        board: String(b.board),
        port: String(b.port),
        sn: String(b.sn).trim(),
        onu_type: String(b.onu_type),
        onu_mode: b.onu_mode === "Bridging" ? "Bridging" : "Routing",
        vlan: String(b.vlan),
        zone: String(b.zone),
        odb: b.odb ? String(b.odb) : undefined,
        name: String(b.name).trim(),
        address_or_comment: b.address_or_comment ? String(b.address_or_comment) : undefined,
        onu_external_id: b.onu_external_id ? String(b.onu_external_id).trim() : String(b.sn).trim(),
        upload_speed_profile_name: b.upload_speed_profile_name ? String(b.upload_speed_profile_name) : undefined,
        download_speed_profile_name: b.download_speed_profile_name ? String(b.download_speed_profile_name) : undefined,
      });

      // Si se seleccionó un cliente CRM, vincular automáticamente el serial de la ONU
      if (b.customerId) {
        const custId = Number(b.customerId);
        const customers = loadCustomersFromDisk(tenantId) || [];
        const target = customers.find((c: any) => Number(c.id) === custId);
        if (target) {
          target.equipmentSerial = String(b.sn).trim();
          if (!Array.isArray(target.timeline)) target.timeline = [];
          target.timeline.unshift({
            date: new Date().toISOString(),
            type: "network",
            title: "ONU autorizada y vinculada en SmartOLT",
            detail: `SN ${b.sn} · OLT #${b.olt_id} ${b.board}/${b.port} · Zona ${b.zone}`,
            actor: (request as any).user?.name || "Operador",
          });
          saveCustomersToDisk(tenantId, customers);
        }
      }

      return reply.send(result);
    } catch (err) {
      return reply.status(400).send({ error: (err as Error).message });
    }
  });

  // === Monitor de Fallas, Cortes Masivos PON/ODB y Señal Crítica ===
  fastify.get("/smartolt/alerts", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const force = String((request.query as any)?.force || "") === "1";
      const { enabled, onus } = await listAllOnusSummary(tenantId, force);
      if (!enabled) {
        return reply.send({
          success: true,
          enabled: false,
          ponOutages: [],
          criticalSignals: [],
          warningSignals: [],
          summary: { outagesCount: 0, affectedOnus: 0, criticalCount: 0, warningCount: 0 },
        });
      }

      const customers = loadCustomersFromDisk(tenantId) || [];
      const matchCustomer = buildCustomerMatcher(customers);

      // Agrupar por OLT + Board + Port para detectar cortes masivos
      const ponGroups = new Map<
        string,
        {
          key: string;
          oltId: string;
          oltName: string;
          board: string;
          port: string;
          total: number;
          online: number;
          los: any[];
          powerFail: any[];
          offline: any[];
          odbs: Set<string>;
          zones: Set<string>;
        }
      >();

      const criticalSignals: any[] = [];
      const warningSignals: any[] = [];

      for (const o of onus) {
        const cust = formatCustomerRef(matchCustomer(o));
        const item = { ...o, customer: cust };

        const key = `${o.oltName || o.oltId}|${o.board}/${o.port}`;
        if (!ponGroups.has(key)) {
          ponGroups.set(key, {
            key,
            oltId: o.oltId,
            oltName: o.oltName || `OLT ${o.oltId}`,
            board: o.board,
            port: o.port,
            total: 0,
            online: 0,
            los: [],
            powerFail: [],
            offline: [],
            odbs: new Set(),
            zones: new Set(),
          });
        }
        const g = ponGroups.get(key)!;
        g.total++;
        if (o.odb && o.odb !== "—") g.odbs.add(o.odb);
        if (o.zone && o.zone !== "—") g.zones.add(o.zone);

        const st = String(o.status || "").toLowerCase();
        if (st.includes("online")) g.online++;
        else if (st.includes("los")) g.los.push(item);
        else if (st.includes("power")) g.powerFail.push(item);
        else g.offline.push(item);

        if (o.signalQuality === "critical") {
          criticalSignals.push({ ...item, rxNumeric: parseSignalNumeric(o.rxPower) ?? -99 });
        } else if (o.signalQuality === "warning") {
          warningSignals.push({ ...item, rxNumeric: parseSignalNumeric(o.rxPower) ?? -99 });
        }
      }

      const ponOutages = Array.from(ponGroups.values())
        .filter((g) => g.los.length >= 2 || g.powerFail.length >= 2)
        .map((g) => {
          const isFiberCut = g.los.length >= g.powerFail.length && g.los.length >= 2;
          const affected = [...g.los, ...g.powerFail];
          return {
            key: g.key,
            oltId: g.oltId,
            oltName: g.oltName,
            board: g.board,
            port: g.port,
            type: isFiberCut ? "fiber_cut" : "power_outage",
            label: isFiberCut ? "Posible Corte de Fibra (LOS Masivo)" : "Falla Eléctrica en Zona (Power Fail)",
            severity: g.los.length >= 5 || g.online === 0 ? "critical" : "warning",
            totalOnPort: g.total,
            onlineOnPort: g.online,
            losCount: g.los.length,
            powerFailCount: g.powerFail.length,
            zones: Array.from(g.zones),
            odbs: Array.from(g.odbs),
            affectedOnus: affected,
            notifiableCustomers: affected.filter((x) => x.customer?.phone).length,
          };
        })
        .sort((a, b) => b.losCount + b.powerFailCount - (a.losCount + a.powerFailCount));

      criticalSignals.sort((a, b) => a.rxNumeric - b.rxNumeric);
      warningSignals.sort((a, b) => a.rxNumeric - b.rxNumeric);

      const affectedOnus = ponOutages.reduce((acc, p) => acc + p.losCount + p.powerFailCount, 0);

      return reply.send({
        success: true,
        enabled: true,
        summary: {
          outagesCount: ponOutages.length,
          affectedOnus,
          criticalCount: criticalSignals.length,
          warningCount: warningSignals.length,
        },
        ponOutages,
        criticalSignals,
        warningSignals,
      });
    } catch (err) {
      return reply.send({
        success: true,
        enabled: true,
        degraded: true,
        warning: (err as Error).message,
        summary: { outagesCount: 0, affectedOnus: 0, criticalCount: 0, warningCount: 0 },
        ponOutages: [],
        criticalSignals: [],
        warningSignals: [],
      });
    }
  });

  // === Aviso Masivo por WhatsApp a Clientes Afectados (Puente OLT -> Mensajes) ===
  fastify.post("/smartolt/alerts/notify-outage", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const b = (request.body as any) || {};
      const customerIds: number[] = Array.isArray(b.customerIds)
        ? b.customerIds.map((x: any) => Number(x)).filter((n: number) => Number.isFinite(n))
        : [];
      const messageTemplate = String(b.message || "").trim();

      if (customerIds.length === 0 || !messageTemplate) {
        return reply.status(400).send({
          error: "Debes seleccionar al menos un cliente y escribir el mensaje de aviso.",
        });
      }

      const customers = loadCustomersFromDisk(tenantId) || [];
      const targetCustomers = customers.filter((c: any) => customerIds.includes(Number(c.id)));
      let sent = 0;
      let failed = 0;
      const results: Array<{ customerId: number; fullName: string; phone: string; ok: boolean; error?: string }> = [];

      for (const c of targetCustomers) {
        const phone = String(c.phone || "").trim();
        if (!phone) {
          failed++;
          results.push({ customerId: c.id, fullName: c.fullName, phone: "", ok: false, error: "Sin teléfono" });
          continue;
        }
        const personalized = messageTemplate
          .replace(/\{cliente\}/gi, String(c.fullName || "Cliente"))
          .replace(/\{codigo\}/gi, String(c.customerCode || ""))
          .replace(/\{plan\}/gi, String(c.serviceName || c.planName || ""));

        try {
          const r = await WhatsAppService.sendMessage(tenantId, {
            to: phone,
            text: personalized,
          });
          if (r.success) {
            sent++;
            results.push({ customerId: c.id, fullName: c.fullName, phone, ok: true });
            // Registrar también en omnichannelDb si existe conversación activa con ese teléfono
            try {
              const digits = phone.replace(/\D/g, "");
              const convRes = await omnichannelDb.query(
                `SELECT id FROM conversations WHERE tenant_id = $1 AND (contact_phone LIKE $2 OR contact_id LIKE $2) ORDER BY updated_at DESC LIMIT 1`,
                [tenantId, `%${digits.slice(-9)}`]
              );
              const convId = convRes?.rows?.[0]?.id;
              if (convId) {
                await omnichannelDb.query(
                  `INSERT INTO messages (conversation_id, sender_type, sender_name, content, message_type, status, created_at)
                   VALUES ($1, 'agent', 'Alerta Red OLT', $2, 'text', 'sent', CURRENT_TIMESTAMP)`,
                  [convId, personalized]
                );
              }
            } catch {
              // no bloquear envío si falla el log local
            }
          } else {
            failed++;
            results.push({ customerId: c.id, fullName: c.fullName, phone, ok: false, error: r.error || "Error WhatsApp" });
          }
        } catch (err) {
          failed++;
          results.push({ customerId: c.id, fullName: c.fullName, phone, ok: false, error: (err as Error).message });
        }
      }

      return reply.send({
        success: true,
        total: targetCustomers.length,
        sent,
        failed,
        results,
      });
    } catch (err) {
      return reply.status(500).send({ error: (err as Error).message });
    }
  });

  // === Vincular ONU a Cliente CRM ===
  fastify.post("/smartolt/customer/:customerId/link-onu", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const { customerId } = request.params as { customerId: string };
      const b = (request.body as any) || {};
      const serial = String(b.serial || b.externalId || "").trim();
      if (!serial) {
        return reply.status(400).send({ error: "Falta el serial (SN) de la ONU a vincular." });
      }
      const customers = loadCustomersFromDisk(tenantId) || [];
      const customer = customers.find((c: any) => Number(c.id) === Number(customerId));
      if (!customer) {
        return reply.status(404).send({ error: "Cliente no encontrado." });
      }
      customer.equipmentSerial = serial;
      if (!Array.isArray(customer.timeline)) customer.timeline = [];
      customer.timeline.unshift({
        date: new Date().toISOString(),
        type: "network",
        title: "ONU vinculada desde SmartOLT",
        detail: `Serial asignado: ${serial}`,
        actor: (request as any).user?.name || "Operador",
      });
      saveCustomersToDisk(tenantId, customers);
      return reply.send({ success: true, message: `ONU ${serial} vinculada a ${customer.fullName}.`, customer });
    } catch (err) {
      return reply.status(500).send({ error: (err as Error).message });
    }
  });

  // === Diagnóstico Individual & Avanzado de ONU ===
  fastify.get("/smartolt/onu/lookup", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const cfg = await getSmartOltConfig(tenantId);
      if (!cfg.enabled || !cfg.subdomain || !cfg.apiKey) {
        return reply.send({ success: true, enabled: false, onu: null });
      }
      const q = (request.query as Record<string, string>) || {};
      const onu = await lookupOnuDiagnostics(tenantId, {
        externalId: q.externalId,
        serial: q.serial,
        customerCode: q.customerCode,
        name: q.name,
        force: q.force === "1" || q.force === "true",
      });
      return reply.send({ success: true, enabled: true, onu });
    } catch (err) {
      return reply.status(500).send({ error: (err as Error).message });
    }
  });

  fastify.get("/smartolt/onu/:externalId/advanced", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const { externalId } = request.params as { externalId: string };
      const info = await getOnuAdvancedInfo(tenantId, externalId);
      return reply.send({ success: true, ...info });
    } catch (err) {
      return reply.status(500).send({ error: (err as Error).message });
    }
  });

  // === Acciones Remotas de ONU ===
  const simpleActions: Array<"reboot" | "enable" | "disable" | "resync" | "factory_reset" | "delete"> = [
    "reboot",
    "enable",
    "disable",
    "resync",
    "factory_reset",
    "delete",
  ];
  for (const act of simpleActions) {
    fastify.post(`/smartolt/onu/:externalId/${act}`, async (request, reply) => {
      try {
        const tenantId = resolveTenantId(request);
        const { externalId } = request.params as { externalId: string };
        const res = await runSmartOltOnuAction(tenantId, externalId, act);
        return reply.send(res);
      } catch (err) {
        return reply.status(400).send({ error: (err as Error).message });
      }
    });
  }

  fastify.post("/smartolt/onu/:externalId/catv", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const { externalId } = request.params as { externalId: string };
      const b = (request.body as any) || {};
      const act = b.enable ? "enable_catv" : "disable_catv";
      const res = await runSmartOltOnuAction(tenantId, externalId, act);
      return reply.send(res);
    } catch (err) {
      return reply.status(400).send({ error: (err as Error).message });
    }
  });

  fastify.post("/smartolt/onu/:externalId/speed-profiles", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const { externalId } = request.params as { externalId: string };
      const b = (request.body as any) || {};
      const uploadProfile = String(b.uploadProfile || "").trim();
      const downloadProfile = String(b.downloadProfile || "").trim();
      if (!uploadProfile || !downloadProfile) {
        return reply.status(400).send({ error: "Debes seleccionar perfil de descarga y subida." });
      }
      const res = await updateOnuSpeedProfiles(tenantId, externalId, uploadProfile, downloadProfile);
      return reply.send(res);
    } catch (err) {
      return reply.status(400).send({ error: (err as Error).message });
    }
  });

  fastify.post("/smartolt/onu/:externalId/ethernet-port", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const { externalId } = request.params as { externalId: string };
      const b = (request.body as any) || {};
      const port = String(b.port || "").trim();
      if (!port) return reply.status(400).send({ error: "Falta el nombre del puerto Ethernet." });
      const res = await toggleOnuEthernetPort(tenantId, externalId, port, Boolean(b.enable));
      return reply.send(res);
    } catch (err) {
      return reply.status(400).send({ error: (err as Error).message });
    }
  });

  fastify.post("/smartolt/onu/:externalId/location", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const { externalId } = request.params as { externalId: string };
      const b = (request.body as any) || {};
      const res = await updateOnuLocationDetails(tenantId, externalId, {
        name: b.name,
        address_or_comment: b.address_or_comment,
        zone: b.zone,
        odb: b.odb,
        odb_port: b.odb_port,
        contact: b.contact,
      });
      return reply.send(res);
    } catch (err) {
      return reply.status(400).send({ error: (err as Error).message });
    }
  });

  fastify.post("/smartolt/onus/bulk-action", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const b = (request.body as any) || {};
      const externalIds: string[] = Array.isArray(b.externalIds)
        ? b.externalIds.map((x: any) => String(x || "").trim()).filter(Boolean)
        : [];
      const action = String(b.action || "").trim() as "reboot" | "enable" | "disable" | "resync";
      if (!["reboot", "enable", "disable", "resync"].includes(action) || externalIds.length === 0) {
        return reply.status(400).send({ error: "Acción masiva inválida o sin ONUs seleccionadas." });
      }
      let ok = 0;
      let failed = 0;
      for (const extId of externalIds.slice(0, 50)) {
        try {
          await runSmartOltOnuAction(tenantId, extId, action);
          ok++;
        } catch {
          failed++;
        }
      }
      return reply.send({
        success: true,
        message: `Acción "${action}" ejecutada: ${ok} exitosas${failed ? `, ${failed} con error` : ""}.`,
        ok,
        failed,
      });
    } catch (err) {
      return reply.status(500).send({ error: (err as Error).message });
    }
  });

  // === Gráficos en vivo (Tráfico / Señal) ===
  fastify.get("/smartolt/onu/:externalId/graph/:kind", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const { externalId, kind } = request.params as { externalId: string; kind: string };
      const period = String((request.query as any)?.period || "hourly");
      const graphKind = kind === "signal" ? "signal" : "traffic";
      const img = await fetchSmartOltGraphBuffer(tenantId, externalId, graphKind, period);
      if (!img) return reply.status(404).send({ error: "Gráfico no disponible." });
      return reply
        .header("Content-Type", img.contentType)
        .header("Cache-Control", "private, max-age=60")
        .send(img.buffer);
    } catch (err) {
      return reply.status(500).send({ error: (err as Error).message });
    }
  });
};
