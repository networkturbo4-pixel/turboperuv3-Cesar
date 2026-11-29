import { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import { resolveTenantId } from "../tenants/tenants.service";
import {
  buildRoutePlayback,
  exportPlaybackToGpx,
  recordFuelLog,
  listFuelLogs,
  calculateEcoDrivingScore,
  calculateEngineHoursReport,
  evaluateAfterHoursAndOperationalZone,
  auditClosedOrdersAgainstGps,
  submitVehiclePreOpChecklist,
  listVehiclePreOpChecklists,
  assignDriverShift,
  listDriverShifts,
  triggerTamperOrJammingEmergency,
  executeProtectedEngineCutoff,
} from "./fleet-gps.service";

const fuelSchema = z.object({
  vehicleKey: z.string().min(2),
  driverName: z.string().min(2),
  gallons: z.coerce.number().positive(),
  totalCost: z.coerce.number().positive(),
  odometerKm: z.coerce.number().min(0),
  station: z.string().optional(),
  receiptPhotoUrl: z.string().optional(),
});

const preOpSchema = z.object({
  vehicleKey: z.string().min(2),
  driverName: z.string().min(2),
  checks: z.object({
    lights: z.boolean(),
    brakes: z.boolean(),
    tires: z.boolean(),
    ladder: z.boolean(),
    splicingKit: z.boolean(),
    firstAidAndCone: z.boolean(),
  }),
  fuelLevelPercent: z.coerce.number().min(0).max(100),
  odometerKm: z.coerce.number().min(0).optional(),
  notes: z.string().max(400).optional(),
});

const driverShiftSchema = z.object({
  vehicleKey: z.string().min(2),
  driverId: z.string().min(1),
  driverName: z.string().min(2),
  rfidTag: z.string().optional(),
  source: z.enum(["rfid", "ibutton", "tech_app", "manual"]).default("tech_app"),
});

const cutoffSchema = z.object({
  imei: z.string().min(8),
  action: z.enum(["cut", "restore"]),
  totpCode: z.string().length(6),
  reason: z.string().min(3).max(240),
});

export const fleetGpsRoutes: FastifyPluginAsync = async (fastify) => {
  // 1. Playback histórico de rutas y exportación GPX
  fastify.get("/fleet/playback/:deviceKey", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { deviceKey } = request.params as { deviceKey: string };
    const q = (request.query || {}) as { date?: string; format?: string };
    const dateStr = q.date || new Date().toISOString().slice(0, 10);
    const playback = buildRoutePlayback(tenantId, deviceKey, dateStr);

    if (q.format === "gpx") {
      const gpx = exportPlaybackToGpx(playback);
      return reply
        .header("Content-Type", "application/gpx+xml; charset=utf-8")
        .header("Content-Disposition", `attachment; filename="ruta-${deviceKey}-${dateStr}.gpx"`)
        .send(gpx);
    }

    return reply.send({ success: true, data: playback });
  });

  // 2. Combustible y rendimiento km/galón
  fastify.get("/fleet/fuel", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const q = (request.query || {}) as { vehicleKey?: string };
    return reply.send({ success: true, data: listFuelLogs(tenantId, q.vehicleKey) });
  });

  fastify.post("/fleet/fuel", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const parsed = fuelSchema.safeParse(request.body || {});
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Datos de combustible inválidos.", errors: parsed.error.flatten() });
    }
    const rec = recordFuelLog(tenantId, parsed.data);
    return reply.status(201).send({ success: true, data: rec });
  });

  // 3. Eco-Driving score
  fastify.get("/fleet/eco-driving/:deviceKey", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { deviceKey } = request.params as { deviceKey: string };
    const q = (request.query || {}) as { date?: string };
    const dateStr = q.date || new Date().toISOString().slice(0, 10);
    return reply.send({ success: true, data: calculateEcoDrivingScore(tenantId, deviceKey, dateStr) });
  });

  // 4. Reporte de horas de motor encendido vs. detenido
  fastify.get("/fleet/engine-hours/:deviceKey", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { deviceKey } = request.params as { deviceKey: string };
    const q = (request.query || {}) as { date?: string };
    const dateStr = q.date || new Date().toISOString().slice(0, 10);
    return reply.send({ success: true, data: calculateEngineHoursReport(tenantId, deviceKey, dateStr) });
  });

  // 5. Evaluación fuera de horario / zona operativa
  fastify.post("/fleet/check-policy", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = (request.body || {}) as any;
    if (!body.deviceKey || !Number.isFinite(Number(body.lat)) || !Number.isFinite(Number(body.lng))) {
      return reply.status(400).send({ success: false, message: "deviceKey, lat y lng son requeridos." });
    }
    const res = evaluateAfterHoursAndOperationalZone(tenantId, {
      deviceKey: String(body.deviceKey),
      lat: Number(body.lat),
      lng: Number(body.lng),
      timestampIso: body.timestampIso,
      workStartHour: body.workStartHour,
      workEndHour: body.workEndHour,
      zoneCenterLat: body.zoneCenterLat,
      zoneCenterLng: body.zoneCenterLng,
      zoneRadiusKm: body.zoneRadiusKm,
    });
    return reply.send({ success: true, data: res });
  });

  // 6. Cruce automático GPS vs. Órdenes cerradas
  fastify.get("/fleet/audit-orders", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const q = (request.query || {}) as { date?: string; radiusMeters?: string };
    const dateStr = q.date || new Date().toISOString().slice(0, 10);
    const radius = Math.min(1000, Math.max(50, Number(q.radiusMeters || 250)));
    return reply.send({ success: true, data: auditClosedOrdersAgainstGps(tenantId, dateStr, radius) });
  });

  // 7. Checklist pre-operativo diario del vehículo
  fastify.get("/fleet/preop", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const q = (request.query || {}) as { vehicleKey?: string };
    return reply.send({ success: true, data: listVehiclePreOpChecklists(tenantId, q.vehicleKey) });
  });

  fastify.post("/fleet/preop", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const parsed = preOpSchema.safeParse(request.body || {});
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Checklist pre-operativo inválido.", errors: parsed.error.flatten() });
    }
    const rec = submitVehiclePreOpChecklist(tenantId, parsed.data);
    return reply.status(201).send({ success: true, data: rec });
  });

  // 8. Asociación de conductor por turno (RFID / iButton / tech.html)
  fastify.get("/fleet/driver-shifts", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const q = (request.query || {}) as { vehicleKey?: string; active?: string };
    return reply.send({
      success: true,
      data: listDriverShifts(tenantId, q.vehicleKey, q.active === "1" || q.active === "true"),
    });
  });

  fastify.post("/fleet/driver-shifts", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const parsed = driverShiftSchema.safeParse(request.body || {});
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Datos de turno de conductor inválidos." });
    }
    const shift = assignDriverShift(tenantId, parsed.data);
    return reply.status(201).send({ success: true, data: shift });
  });

  // 9. Alerta de desconexión de batería / jamming y corte de motor con 2FA
  fastify.post("/fleet/emergency/tamper", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = (request.body || {}) as any;
    if (!body.imei || !["battery_disconnect", "gps_jamming"].includes(body.eventType)) {
      return reply.status(400).send({ success: false, message: "imei y eventType (battery_disconnect | gps_jamming) requeridos." });
    }
    const alert = triggerTamperOrJammingEmergency(tenantId, body);
    return reply.status(201).send({ success: true, data: alert });
  });

  fastify.post("/fleet/emergency/engine-cutoff", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const parsed = cutoffSchema.safeParse(request.body || {});
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "IMEI, acción, código 2FA de 6 dígitos y motivo son obligatorios." });
    }
    try {
      const res = executeProtectedEngineCutoff(tenantId, {
        ...parsed.data,
        actorName: request.authUser?.name || "Operador NOC",
      });
      return reply.send({ success: true, data: res });
    } catch (err: any) {
      return reply.status(403).send({ success: false, message: err?.message || "Corte rechazado." });
    }
  });
};
