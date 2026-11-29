import { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import fs from "fs";
import { resolveTenantId, getTenantFilePath } from "../tenants/tenants.service";
import {
  lookupPeruvianDocument,
  checkCoverageAtLocation,
  listNoCoverageProspects,
  createNoCoverageProspect,
  updateNoCoverageProspectStatus,
  getProspectsHeatmapData,
  getCustomerTimeline360,
  calculateCustomerChurnScore,
  processRetentionFlow,
  getRetentionStats,
  processCustomerTransfer,
  scheduleTemporaryPause,
  scheduleCsatSurvey,
  submitCsatResponseByToken,
  getCsatStats,
} from "./customer-lifecycle.service";

const checkCoverageSchema = z.object({
  lat: z.coerce.number().min(-90).max(90),
  lng: z.coerce.number().min(-180).max(180),
  maxDropMeters: z.coerce.number().min(20).max(2000).optional().default(250),
});

const createProspectSchema = z.object({
  fullName: z.string().min(2).max(160),
  phone: z.string().min(6).max(32),
  address: z.string().min(3).max(260),
  district: z.string().max(120).optional(),
  lat: z.coerce.number().min(-90).max(90),
  lng: z.coerce.number().min(-180).max(180),
  desiredPlan: z.string().max(120).optional(),
  notes: z.string().max(400).optional(),
});

const retentionSchema = z.object({
  reason: z.string().min(2).max(200),
  offerCode: z
    .enum(["discount_20_3m", "temp_pause", "plan_downgrade", "free_upgrade_1m", "none"])
    .default("none"),
  offerDescription: z.string().max(300).optional(),
  outcome: z.enum(["retained", "canceled"]),
  notes: z.string().max(500).optional(),
});

const transferSchema = z.object({
  transferType: z.enum(["address", "ownership"]),
  newAddress: z.string().max(260).optional(),
  newLatitude: z.string().max(40).optional(),
  newLongitude: z.string().max(40).optional(),
  newNapCode: z.string().max(60).optional(),
  newFullName: z.string().max(160).optional(),
  newIdentification: z.string().max(30).optional(),
  newPhone: z.string().max(32).optional(),
  newEmail: z.string().max(160).optional(),
  equipmentSerial: z.string().max(100).optional(),
  notes: z.string().max(500).optional(),
});

const pauseSchema = z.object({
  startDate: z.string().min(8),
  resumeDate: z.string().min(8),
  maintenanceFee: z.coerce.number().min(0).default(10),
  reason: z.string().max(240).optional(),
});

const csatSubmitSchema = z.object({
  csatScore: z.coerce.number().int().min(1).max(5),
  npsScore: z.coerce.number().int().min(0).max(10).optional(),
  comment: z.string().max(500).optional(),
});

export const customerLifecycleRoutes: FastifyPluginAsync = async (fastify) => {
  // 1. Consulta automática DNI / RUC (RENIEC / SUNAT)
  fastify.get("/customers/lookup-document/:doc", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { doc } = request.params as { doc: string };
    try {
      const data = await lookupPeruvianDocument(doc, tenantId);
      return reply.send({ success: true, data });
    } catch (err: any) {
      return reply.status(400).send({ success: false, message: err?.message || "Documento inválido." });
    }
  });

  // 2. Validación de cobertura automática (3 NAPs más cercanas + metraje drop)
  fastify.post("/customers/check-coverage", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const parsed = checkCoverageSchema.safeParse(request.body || {});
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Coordenadas inválidas.", errors: parsed.error.flatten() });
    }
    const data = checkCoverageAtLocation(tenantId, parsed.data.lat, parsed.data.lng, parsed.data.maxDropMeters);
    return reply.send({ success: true, tenantId, data });
  });

  // 3. Prospectos sin cobertura y mapa de calor
  fastify.get("/customers/prospects", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    return reply.send({ success: true, data: listNoCoverageProspects(tenantId) });
  });

  fastify.post("/customers/prospects", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const parsed = createProspectSchema.safeParse(request.body || {});
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Datos de prospecto inválidos.", errors: parsed.error.flatten() });
    }
    const item = createNoCoverageProspect(tenantId, parsed.data);
    return reply.status(201).send({ success: true, data: item });
  });

  fastify.patch("/customers/prospects/:id", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const body = (request.body || {}) as { status?: any };
    if (!["waiting_expansion", "contacted", "converted", "discarded"].includes(String(body.status))) {
      return reply.status(400).send({ success: false, message: "Estado de prospecto inválido." });
    }
    const updated = updateNoCoverageProspectStatus(tenantId, id, body.status);
    if (!updated) return reply.status(404).send({ success: false, message: "Prospecto no encontrado." });
    return reply.send({ success: true, data: updated });
  });

  fastify.get("/customers/prospects/heatmap", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    return reply.send({ success: true, data: getProspectsHeatmapData(tenantId) });
  });

  // 4. Resumen de Churn Score del tenant
  fastify.get("/customers/churn-summary", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const custFile = getTenantFilePath(tenantId, "customers.json");
    const customers: any[] = fs.existsSync(custFile) ? JSON.parse(fs.readFileSync(custFile, "utf-8")) : [];
    const scored = customers
      .filter((c) => (c.status || c.serviceStatus) !== "canceled")
      .map((c) => {
        const churn = calculateCustomerChurnScore(tenantId, c);
        return {
          customerId: c.id,
          fullName: c.fullName || c.name,
          phone: c.phone,
          status: c.status || c.serviceStatus,
          ...churn,
        };
      })
      .sort((a, b) => b.score - a.score);

    return reply.send({
      success: true,
      data: {
        highRiskCount: scored.filter((s) => s.level === "high").length,
        mediumRiskCount: scored.filter((s) => s.level === "medium").length,
        lowRiskCount: scored.filter((s) => s.level === "low").length,
        topAtRisk: scored.slice(0, 25),
      },
    });
  });

  // 5. Estadísticas de retención y CSAT/NPS
  fastify.get("/customers/retention-stats", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    return reply.send({ success: true, data: getRetentionStats(tenantId) });
  });

  fastify.get("/customers/csat/stats", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    return reply.send({ success: true, data: getCsatStats(tenantId) });
  });

  // 6. Historial Unificado 360° de un cliente
  fastify.get("/customers/:id/timeline-360", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const data = getCustomerTimeline360(tenantId, Number(id));
    if (!data) return reply.status(404).send({ success: false, message: "Cliente no encontrado." });
    return reply.send({ success: true, data });
  });

  // 7. Churn Score individual
  fastify.get("/customers/:id/churn-score", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const custFile = getTenantFilePath(tenantId, "customers.json");
    const customers: any[] = fs.existsSync(custFile) ? JSON.parse(fs.readFileSync(custFile, "utf-8")) : [];
    const customer = customers.find((c) => Number(c.id) === Number(id));
    if (!customer) return reply.status(404).send({ success: false, message: "Cliente no encontrado." });
    return reply.send({ success: true, data: calculateCustomerChurnScore(tenantId, customer) });
  });

  // 8. Flujo formal de bajas y retención
  fastify.post("/customers/:id/retention-flow", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const parsed = retentionSchema.safeParse(request.body || {});
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Datos inválidos.", errors: parsed.error.flatten() });
    }
    const result = processRetentionFlow(tenantId, Number(id), {
      ...parsed.data,
      actor: request.authUser?.name || "Operador",
    });
    if (!result) return reply.status(404).send({ success: false, message: "Cliente no encontrado." });
    return reply.send({ success: true, data: result });
  });

  // 9. Traslado de domicilio o cambio de titularidad
  fastify.post("/customers/:id/transfer", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const parsed = transferSchema.safeParse(request.body || {});
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Datos de traslado inválidos.", errors: parsed.error.flatten() });
    }
    const result = processCustomerTransfer(tenantId, Number(id), {
      ...parsed.data,
      actor: request.authUser?.name || "Operador",
    });
    if (!result) return reply.status(404).send({ success: false, message: "Cliente no encontrado." });
    return reply.send({ success: true, data: result });
  });

  // 10. Suspensión temporal programada
  fastify.post("/customers/:id/schedule-pause", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const parsed = pauseSchema.safeParse(request.body || {});
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Fechas o tarifa inválidas.", errors: parsed.error.flatten() });
    }
    const result = scheduleTemporaryPause(tenantId, Number(id), {
      ...parsed.data,
      actor: request.authUser?.name || "Operador",
    });
    if (!result) return reply.status(404).send({ success: false, message: "Cliente no encontrado." });
    return reply.send({ success: true, data: result });
  });

  // 11. Programar encuesta CSAT / NPS automática (2h tras cierre)
  fastify.post("/customers/:id/csat/schedule", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const body = (request.body || {}) as { triggerType?: "installation" | "support" | "manual"; referenceId?: string; delayMinutes?: number };
    const rec = await scheduleCsatSurvey(tenantId, {
      customerId: Number(id),
      triggerType: body.triggerType || "installation",
      referenceId: body.referenceId,
      delayMinutes: body.delayMinutes ?? 120,
    });
    if (!rec) return reply.status(404).send({ success: false, message: "Cliente no encontrado." });
    return reply.status(201).send({ success: true, data: rec });
  });

  // 12. Endpoint público para que el cliente responda su encuesta CSAT/NPS
  fastify.post("/public/csat/:token", async (request, reply) => {
    const { token } = request.params as { token: string };
    const parsed = csatSubmitSchema.safeParse(request.body || {});
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Puntaje inválido (CSAT 1-5, NPS 0-10)." });
    }
    const updated = submitCsatResponseByToken(token, parsed.data);
    if (!updated) {
      return reply.status(404).send({ success: false, message: "Encuesta no encontrada o expirada." });
    }
    return reply.send({ success: true, message: "¡Gracias por tu calificación!", data: updated });
  });
};
