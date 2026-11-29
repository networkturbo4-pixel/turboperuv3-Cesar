import { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import { resolveTenantId } from "../tenants/tenants.service";
import {
  optimizeCrewRoute,
  createLiveTrackingLink,
  findTrackingLinkByToken,
  updateTrackingLinkPosition,
  verifyGeofenceArrival,
  saveFieldOrderEvidence,
  getFieldOrderEvidence,
  evaluateFieldSlaDashboard,
  triggerSlaEscalations,
  createFieldPanicAlert,
  listFieldPanicAlerts,
  resolveFieldPanicAlert,
} from "./field-ops.service";

const optimizeRouteSchema = z.object({
  startLat: z.coerce.number().min(-90).max(90),
  startLng: z.coerce.number().min(-180).max(180),
  avgSpeedKmh: z.coerce.number().min(5).max(120).optional(),
  startTimeIso: z.string().optional(),
  stops: z
    .array(
      z.object({
        orderId: z.string().min(1),
        customerName: z.string().min(1),
        address: z.string().optional(),
        lat: z.coerce.number().min(-90).max(90),
        lng: z.coerce.number().min(-180).max(180),
        priority: z.enum(["urgent", "normal", "low"]).optional(),
        windowStart: z.string().optional(),
        windowEnd: z.string().optional(),
        serviceDurationMin: z.coerce.number().min(5).max(240).optional(),
      })
    )
    .min(1),
});

const trackingLinkSchema = z.object({
  orderId: z.string().min(1),
  customerName: z.string().min(1),
  customerPhone: z.string().optional(),
  destLat: z.coerce.number().min(-90).max(90),
  destLng: z.coerce.number().min(-180).max(180),
  destAddress: z.string().optional(),
  technicianId: z.string().min(1),
  technicianName: z.string().min(1),
  technicianPhotoUrl: z.string().optional(),
  vehiclePlate: z.string().optional(),
  currentLat: z.coerce.number().optional(),
  currentLng: z.coerce.number().optional(),
  sendWhatsApp: z.boolean().optional().default(true),
});

const arriveSchema = z.object({
  techLat: z.coerce.number().min(-90).max(90),
  techLng: z.coerce.number().min(-180).max(180),
  destLat: z.coerce.number().min(-90).max(90),
  destLng: z.coerce.number().min(-180).max(180),
  maxRadiusMeters: z.coerce.number().min(20).max(1000).optional().default(150),
  supervisorOverrideReason: z.string().max(240).optional(),
});

const evidenceSchema = z.object({
  photos: z
    .array(
      z.object({
        itemKey: z.string().min(1),
        label: z.string().optional(),
        dataUrlOrPath: z.string().min(1),
        lat: z.coerce.number(),
        lng: z.coerce.number(),
        capturedAt: z.string().optional(),
      })
    )
    .optional(),
  opticalPowerDbm: z.coerce.number().min(-45).max(10).optional(),
  speedtest: z
    .object({
      downloadMbps: z.coerce.number().min(0),
      uploadMbps: z.coerce.number().min(0),
      pingMs: z.coerce.number().min(0),
      wifiRssiDbm: z.coerce.number().optional(),
      wifiBand: z.enum(["2.4GHz", "5GHz", "6GHz"]).optional(),
      measuredAt: z.string().optional(),
    })
    .optional(),
});

const panicSchema = z.object({
  lat: z.coerce.number().min(-90).max(90),
  lng: z.coerce.number().min(-180).max(180),
  incidentType: z.enum(["panic", "accident", "robbery", "electrical_hazard", "other"]).default("panic"),
  message: z.string().max(400).optional(),
  photoDataUrl: z.string().max(4_000_000).optional(),
  audioDataUrl: z.string().max(4_000_000).optional(),
});

export const fieldOpsRoutes: FastifyPluginAsync = async (fastify) => {
  // 1. Optimizar ruta diaria de una cuadrilla
  fastify.post("/field-ops/optimize-route", async (request, reply) => {
    const parsed = optimizeRouteSchema.safeParse(request.body || {});
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Paradas de ruta inválidas.", errors: parsed.error.flatten() });
    }
    const result = optimizeCrewRoute(parsed.data);
    return reply.send({ success: true, data: result });
  });

  // 2. Generar enlace "Técnico en camino" estilo Uber + envío WhatsApp
  fastify.post("/field-ops/tracking-link", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const parsed = trackingLinkSchema.safeParse(request.body || {});
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Datos de seguimiento inválidos.", errors: parsed.error.flatten() });
    }
    const baseUrl = `${request.protocol || "http"}://${request.headers.host || "localhost:3000"}`;
    const record = await createLiveTrackingLink(tenantId, {
      ...parsed.data,
      publicBaseUrl: baseUrl,
    });
    return reply.status(201).send({
      success: true,
      trackUrl: `${baseUrl}/track.html?token=${record.token}`,
      data: record,
    });
  });

  // 2b. Actualizar posición del técnico en un enlace activo
  fastify.patch("/field-ops/tracking-link/:token", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { token } = request.params as { token: string };
    const body = (request.body || {}) as { lat?: number; lng?: number; status?: any };
    if (!Number.isFinite(Number(body.lat)) || !Number.isFinite(Number(body.lng))) {
      return reply.status(400).send({ success: false, message: "Coordenadas lat/lng requeridas." });
    }
    const updated = updateTrackingLinkPosition(tenantId, token, {
      lat: Number(body.lat),
      lng: Number(body.lng),
      status: body.status,
    });
    if (!updated) return reply.status(404).send({ success: false, message: "Enlace de seguimiento no encontrado." });
    return reply.send({ success: true, data: updated });
  });

  // 2c. Consulta pública del cliente (/track.html) sin requerir login
  fastify.get("/public/track/:token", async (request, reply) => {
    const { token } = request.params as { token: string };
    const found = findTrackingLinkByToken(token);
    if (!found || Date.now() > new Date(found.expiresAt).getTime()) {
      return reply.status(404).send({ success: false, message: "Enlace de seguimiento expirado o no disponible." });
    }
    return reply.send({
      success: true,
      data: {
        orderId: found.orderId,
        customerName: found.customerName,
        destLat: found.destLat,
        destLng: found.destLng,
        destAddress: found.destAddress,
        technicianName: found.technicianName,
        technicianPhotoUrl: found.technicianPhotoUrl,
        vehiclePlate: found.vehiclePlate,
        currentLat: found.currentLat,
        currentLng: found.currentLng,
        status: found.status,
        etaMinutes: found.etaMinutes,
        distanceMeters: found.distanceMeters,
        updatedAt: found.updatedAt,
      },
    });
  });

  // 3. Verificación de llegada por geocerca (<150m)
  fastify.post("/field-ops/orders/:orderId/arrive", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { orderId } = request.params as { orderId: string };
    const parsed = arriveSchema.safeParse(request.body || {});
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Coordenadas inválidas." });
    }
    const result = verifyGeofenceArrival(tenantId, {
      orderId,
      ...parsed.data,
      technicianName: request.authUser?.name || "Técnico",
    });
    if (!result.allowed) {
      return reply.status(422).send({
        success: false,
        code: "OUTSIDE_GEOFENCE",
        message: `Estás a ${result.distanceMeters}m del domicilio (máximo permitido: ${result.radiusMeters}m). Acércate al sitio o registra una autorización de supervisor.`,
        data: result,
      });
    }
    return reply.send({ success: true, data: result });
  });

  // 4. Checklist obligatorio con evidencia fotográfica geolocalizada y Speedtest
  fastify.get("/field-ops/orders/:orderId/evidence", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { orderId } = request.params as { orderId: string };
    return reply.send({ success: true, data: getFieldOrderEvidence(tenantId, orderId) });
  });

  fastify.post("/field-ops/orders/:orderId/evidence", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { orderId } = request.params as { orderId: string };
    const parsed = evidenceSchema.safeParse(request.body || {});
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Evidencia inválida.", errors: parsed.error.flatten() });
    }
    const nowIso = new Date().toISOString();
    const saved = saveFieldOrderEvidence(tenantId, orderId, {
      technicianName: request.authUser?.name || "Técnico",
      photos: parsed.data.photos?.map((p) => ({ ...p, capturedAt: p.capturedAt || nowIso })),
      opticalPowerDbm: parsed.data.opticalPowerDbm,
      speedtest: parsed.data.speedtest
        ? { ...parsed.data.speedtest, measuredAt: parsed.data.speedtest.measuredAt || nowIso }
        : undefined,
    });
    return reply.send({ success: true, data: saved });
  });

  // 5. Control de SLA y escalamiento automático
  fastify.get("/field-ops/sla/dashboard", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    return reply.send({ success: true, data: evaluateFieldSlaDashboard(tenantId) });
  });

  fastify.post("/field-ops/sla/escalate", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = (request.body || {}) as { supervisorPhone?: string };
    const res = await triggerSlaEscalations(tenantId, body.supervisorPhone);
    return reply.send({ success: true, data: res });
  });

  // 6. Botón de pánico / incidente en campo
  fastify.post("/field-ops/panic", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const parsed = panicSchema.safeParse(request.body || {});
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Ubicación GPS requerida para alerta de pánico." });
    }
    const alert = await createFieldPanicAlert(tenantId, {
      technicianId: String(request.authUser?.sub || "tech"),
      technicianName: request.authUser?.name || "Técnico en Campo",
      ...parsed.data,
    });
    return reply.status(201).send({
      success: true,
      message: "Alerta de emergencia enviada al NOC con tu ubicación exacta.",
      data: alert,
    });
  });

  fastify.get("/field-ops/panic", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const q = (request.query || {}) as { active?: string };
    return reply.send({
      success: true,
      data: listFieldPanicAlerts(tenantId, q.active === "1" || q.active === "true"),
    });
  });

  fastify.post("/field-ops/panic/:id/resolve", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const resolved = resolveFieldPanicAlert(tenantId, id, request.authUser?.name || "NOC");
    if (!resolved) return reply.status(404).send({ success: false, message: "Alerta no encontrada." });
    return reply.send({ success: true, data: resolved });
  });
};
