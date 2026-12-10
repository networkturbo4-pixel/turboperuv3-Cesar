import { FastifyPluginAsync } from "fastify";
import { resolveTenantId } from "../tenants/tenants.service";
import {
  fetchSmartOltGraphBuffer,
  getSmartOltConfig,
  getSmartOltHealth,
  lookupOnuDiagnostics,
  runSmartOltOnuAction,
  testSmartOltConnection,
  updateSmartOltConfig,
} from "./smartolt.service";

function maskKey(k: string): string {
  if (!k) return "";
  if (k.length <= 8) return "••••••••";
  return `${k.slice(0, 4)}••••••••${k.slice(-4)}`;
}

export const smartOltRoutes: FastifyPluginAsync = async (fastify) => {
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

  fastify.get("/smartolt/olts", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const olts = await getSmartOltHealth(tenantId);
      return reply.send({ success: true, olts });
    } catch (err) {
      return reply.status(500).send({ error: (err as Error).message });
    }
  });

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

  fastify.post("/smartolt/onu/:externalId/reboot", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const { externalId } = request.params as { externalId: string };
      const res = await runSmartOltOnuAction(tenantId, externalId, "reboot");
      return reply.send(res);
    } catch (err) {
      return reply.status(400).send({ error: (err as Error).message });
    }
  });

  fastify.post("/smartolt/onu/:externalId/enable", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const { externalId } = request.params as { externalId: string };
      const res = await runSmartOltOnuAction(tenantId, externalId, "enable");
      return reply.send(res);
    } catch (err) {
      return reply.status(400).send({ error: (err as Error).message });
    }
  });

  fastify.post("/smartolt/onu/:externalId/disable", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const { externalId } = request.params as { externalId: string };
      const res = await runSmartOltOnuAction(tenantId, externalId, "disable");
      return reply.send(res);
    } catch (err) {
      return reply.status(400).send({ error: (err as Error).message });
    }
  });

  fastify.post("/smartolt/onu/:externalId/resync", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const { externalId } = request.params as { externalId: string };
      const res = await runSmartOltOnuAction(tenantId, externalId, "resync");
      return reply.send(res);
    } catch (err) {
      return reply.status(400).send({ error: (err as Error).message });
    }
  });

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
