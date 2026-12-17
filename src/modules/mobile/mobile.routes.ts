import { FastifyInstance } from "fastify";
import { z } from "zod";
import { resolveTenantId } from "../tenants/tenants.service";
import { MobilePushService } from "./push.service";
import {
  acknowledgeAllGt06Alerts,
  acknowledgeGt06Alert,
  clearQueuedGt06Commands,
  createGt06Geofence,
  deleteGt06Geofence,
  getFleetRules,
  getGt06DailySummaries,
  getGt06ServerStatus,
  listGt06Alerts,
  listGt06Commands,
  listGt06Geofences,
  saveFleetRules,
  sendGt06Command,
  updateVehicleMetrics,
} from "./gt06-tracker.service";
import {
  loadJsonArray,
  saveJsonArray,
  registerOrTouchDevice,
  listMobileDevices,
  updateDeviceStatus,
  recordTechnicianLocation,
  getLiveLocations,
  getTelemetryHistory,
  subscribeTelemetryStream,
} from "./telemetry.service";

export interface NearbyCheckinRecord {
  id: string;
  userId: number;
  userName: string;
  beaconId: string;
  beaconName: string;
  zoneType: "warehouse" | "vehicle" | "office" | "nap" | "other";
  rssi?: number;
  latitude?: number;
  longitude?: number;
  detectedAt: string;
}

function resolveClientIp(request: any): string {
  const fwd = request.headers?.["x-forwarded-for"];
  if (typeof fwd === "string" && fwd.trim()) {
    return fwd.split(",")[0].trim();
  }
  return String(request.ip || "");
}

export async function mobileRoutes(fastify: FastifyInstance) {
  // 1. Registrar token FCM del dispositivo móvil
  fastify.post("/push/register", async (request, reply) => {
    const schema = z.object({
      fcmToken: z.string().min(10),
      platform: z.enum(["android", "ios", "web"]).default("android"),
      deviceName: z.string().optional(),
      appVersion: z.string().optional(),
    });
    const parsed = schema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Token FCM inválido" });
    }

    const tenantId = resolveTenantId(request);
    const user = request.authUser;
    if (!user) {
      return reply.status(401).send({ success: false, message: "Sesión requerida" });
    }

    const device = MobilePushService.registerDevice(tenantId, {
      userId: user.sub,
      userName: user.name,
      platform: parsed.data.platform,
      fcmToken: parsed.data.fcmToken,
      deviceName: parsed.data.deviceName,
      appVersion: parsed.data.appVersion,
    });

    return { success: true, data: device };
  });

  // 2. Eliminar registro de token FCM (logout)
  fastify.delete("/push/register", async (request, reply) => {
    const schema = z.object({ fcmToken: z.string().min(10) });
    const parsed = schema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Token FCM requerido" });
    }
    const tenantId = resolveTenantId(request);
    const removed = MobilePushService.unregisterDevice(tenantId, parsed.data.fcmToken);
    return { success: true, removed };
  });

  // 3. Enviar notificación push de prueba al usuario actual
  fastify.post("/push/test", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const user = request.authUser;
    if (!user) {
      return reply.status(401).send({ success: false, message: "Sesión requerida" });
    }

    const result = await MobilePushService.sendToUser(tenantId, user.sub, {
      title: "TurboNetwork • Prueba Nativa",
      body: "Las notificaciones en tiempo real están activas en tu dispositivo.",
      channelId: "turbo_general",
      url: "/tech",
    });

    return { success: true, data: result };
  });

  // 3b. Registrar/vincular dispositivo del técnico (Device Binding Fase 1)
  fastify.post("/devices/register", async (request, reply) => {
    const schema = z.object({
      deviceId: z.string().min(6).max(120),
      platform: z.enum(["android", "ios", "web"]).default("android"),
      deviceModel: z.string().max(120).optional(),
      appVersion: z.string().max(40).optional(),
    });
    const parsed = schema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "deviceId inválido" });
    }

    const tenantId = resolveTenantId(request);
    const user = request.authUser;
    if (!user) {
      return reply.status(401).send({ success: false, message: "Sesión requerida" });
    }

    const result = registerOrTouchDevice(tenantId, {
      deviceId: parsed.data.deviceId,
      userId: user.sub,
      userName: user.name,
      roleName: user.roleName,
      platform: parsed.data.platform,
      deviceModel: parsed.data.deviceModel,
      appVersion: parsed.data.appVersion,
      lastIp: resolveClientIp(request),
    });

    return {
      success: true,
      data: result.device,
      isNew: result.isNew,
      requiresApproval: result.requiresApproval,
    };
  });

  // 3c. Listar dispositivos vinculados del tenant (para Operaciones / Supervisores)
  fastify.get("/devices", async (request, reply) => {
    const user = request.authUser;
    if (!user) {
      return reply.status(401).send({ success: false, message: "Sesión requerida" });
    }
    const tenantId = resolveTenantId(request);
    return { success: true, data: listMobileDevices(tenantId) };
  });

  // 3d. Aprobar o revocar dispositivo de un técnico
  fastify.patch<{ Params: { deviceId: string } }>("/devices/:deviceId", async (request, reply) => {
    const user = request.authUser;
    if (!user) {
      return reply.status(401).send({ success: false, message: "Sesión requerida" });
    }
    const perms = new Set(user.permissions || []);
    const canManage =
      user.isSuperAdmin ||
      user.roleId === 1 ||
      perms.has("ops:crews_manage") ||
      perms.has("users:manage") ||
      perms.has("system:config");
    if (!canManage) {
      return reply.status(403).send({ success: false, message: "No tienes permiso para autorizar o revocar dispositivos." });
    }

    const schema = z.object({
      status: z.enum(["authorized", "pending", "revoked"]),
      revokeOthersForUser: z.boolean().optional(),
    });
    const parsed = schema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Estado de dispositivo inválido" });
    }

    const tenantId = resolveTenantId(request);
    const updated = updateDeviceStatus(
      tenantId,
      request.params.deviceId,
      parsed.data.status,
      user.name,
      Boolean(parsed.data.revokeOthersForUser)
    );
    if (!updated) {
      return reply.status(404).send({ success: false, message: "Dispositivo no encontrado" });
    }
    return { success: true, data: updated };
  });

  // 4. Recibir coordenadas GPS en tiempo real (APK Foreground Service o Fallback PWA)
  fastify.post("/telemetry/location", async (request, reply) => {
    const schema = z.object({
      latitude: z.number().min(-90).max(90),
      longitude: z.number().min(-180).max(180),
      accuracy: z.number().optional(),
      speed: z.number().optional(),
      heading: z.number().optional(),
      batteryLevel: z.number().min(0).max(100).optional(),
      isMoving: z.boolean().optional(),
      deviceId: z.string().min(6).max(120).optional(),
      platform: z.enum(["android", "ios", "web"]).optional(),
      deviceModel: z.string().max(120).optional(),
      source: z.enum(["background_gps", "foreground_gps", "pwa_gps", "teltonika", "gt06_vl103m"]).default("background_gps"),
    });

    const parsed = schema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Coordenadas GPS inválidas" });
    }

    const tenantId = resolveTenantId(request);
    const user = request.authUser;
    if (!user) {
      return reply.status(401).send({ success: false, message: "Sesión requerida" });
    }

    const result = recordTechnicianLocation(tenantId, {
      userId: user.sub,
      userName: user.name,
      roleName: user.roleName,
      ...parsed.data,
      lastIp: resolveClientIp(request),
    });

    if (result.blocked) {
      return reply.status(403).send({
        success: false,
        code: "DEVICE_NOT_AUTHORIZED",
        deviceStatus: result.deviceStatus,
        message:
          result.deviceStatus === "pending"
            ? "Este segundo celular requiere aprobación del administrador en Operaciones."
            : "Este dispositivo fue revocado por el administrador.",
      });
    }

    return { success: true, data: result.record, deviceStatus: result.deviceStatus };
  });

  // 5. Consultar última ubicación en vivo de técnicos/cuadrillas (para operaciones.html)
  fastify.get("/telemetry/locations", async (request) => {
    const tenantId = resolveTenantId(request);
    const locations = getLiveLocations(tenantId);
    return { success: true, data: locations };
  });

  // 5b. Consultar recorrido del día (breadcrumbs) por técnico o cuadrilla
  fastify.get("/telemetry/history", async (request) => {
    const tenantId = resolveTenantId(request);
    const query = (request.query || {}) as { userId?: string; crewId?: string; date?: string };
    const points = getTelemetryHistory(tenantId, {
      userId: query.userId ? Number(query.userId) : undefined,
      crewId: query.crewId || undefined,
      date: query.date || undefined,
    });
    return { success: true, data: points };
  });

  // 5c. Stream SSE en tiempo real para mapa tipo Uber/inDrive
  fastify.get("/telemetry/stream", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const user = request.authUser;
    if (!user) {
      return reply.status(401).send({ success: false, message: "Sesión requerida" });
    }

    reply.hijack();
    const raw = reply.raw;
    raw.writeHead(200, {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    });

    const writeEvent = (event: string, data: unknown) => {
      try {
        raw.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
      } catch {
        // ignore closed socket
      }
    };

    // Snapshot inicial
    writeEvent("snapshot", {
      locations: getLiveLocations(tenantId),
      devices: listMobileDevices(tenantId),
      alerts: listGt06Alerts(tenantId, { limit: 60 }),
      ts: new Date().toISOString(),
    });

    const unsubscribe = subscribeTelemetryStream(tenantId, (event, data) => {
      writeEvent(event, data);
    });

    const heartbeat = setInterval(() => {
      try {
        raw.write(`: ping ${Date.now()}\n\n`);
      } catch {
        clearInterval(heartbeat);
      }
    }, 25000);

    request.raw.on("close", () => {
      clearInterval(heartbeat);
      unsubscribe();
      try {
        raw.end();
      } catch {
        // ignore
      }
    });
  });

  // 5d. Estado del servidor TCP GT06 / Jimi VL103M y trackers conectados (filtrado por tenant)
  fastify.get("/trackers/status", async (request, reply) => {
    const user = request.authUser;
    if (!user) {
      return reply.status(401).send({ success: false, message: "Sesión requerida" });
    }
    const tenantId = resolveTenantId(request);
    return {
      success: true,
      data: getGt06ServerStatus(tenantId),
    };
  });

  // 5e. Enviar comando remoto GT06 (0x80) a una unidad VL103M
  fastify.post<{ Params: { imei: string } }>("/trackers/:imei/command", async (request, reply) => {
    const user = request.authUser;
    if (!user) {
      return reply.status(401).send({ success: false, message: "Sesión requerida" });
    }
    const perms = new Set(user.permissions || []);
    const canControl =
      user.isSuperAdmin ||
      user.roleId === 1 ||
      perms.has("ops:crews_manage") ||
      perms.has("ops:dispatch") ||
      perms.has("system:config");
    if (!canControl) {
      return reply.status(403).send({
        success: false,
        message: "No tienes permiso para enviar comandos GPS vehiculares.",
      });
    }

    const schema = z.object({
      action: z.string().min(2).max(40),
      customCommand: z.string().max(180).optional(),
      phoneNumbers: z.array(z.string().max(24)).max(3).optional(),
      speedLimitKmh: z.number().min(20).max(200).optional(),
      reportMovingSec: z.number().min(5).max(3600).optional(),
      reportStaticSec: z.number().min(30).max(7200).optional(),
      recordDurationSec: z.number().min(10).max(300).optional(),
      fatigueHours: z.number().min(1).max(12).optional(),
      vibrationLevel: z.number().min(1).max(3).optional(),
      queueIfOffline: z.boolean().default(true),
    });

    const parsed = schema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({
        success: false,
        message: "Parámetros de comando GPS inválidos.",
      });
    }

    const tenantId = resolveTenantId(request);
    try {
      const record = sendGt06Command(
        tenantId,
        request.params.imei,
        parsed.data,
        user.name || "Operador",
        parsed.data.queueIfOffline
      );
      return { success: true, data: record };
    } catch (err: any) {
      return reply.status(400).send({
        success: false,
        message: err?.message || "No se pudo enviar el comando GPS.",
      });
    }
  });

  // 5f. Historial de comandos GT06 y respuestas (0x21)
  fastify.get("/trackers/commands", async (request, reply) => {
    const user = request.authUser;
    if (!user) {
      return reply.status(401).send({ success: false, message: "Sesión requerida" });
    }
    const tenantId = resolveTenantId(request);
    const query = (request.query || {}) as { imei?: string; limit?: string };
    const limit = query.limit ? Number(query.limit) : 100;
    return {
      success: true,
      data: listGt06Commands(tenantId, query.imei, Number.isFinite(limit) ? limit : 100),
    };
  });

  // 5f-bis. Limpiar comandos pendientes en cola (queued_offline) de una unidad VL103M
  fastify.delete<{ Params: { imei: string } }>("/trackers/:imei/commands/queued", async (request, reply) => {
    const user = request.authUser;
    if (!user) {
      return reply.status(401).send({ success: false, message: "Sesión requerida" });
    }
    const perms = new Set(user.permissions || []);
    const canControl =
      user.isSuperAdmin ||
      user.roleId === 1 ||
      perms.has("ops:crews_manage") ||
      perms.has("ops:dispatch") ||
      perms.has("system:config");
    if (!canControl) {
      return reply.status(403).send({
        success: false,
        message: "No tienes permiso para limpiar la cola de comandos GPS.",
      });
    }
    const tenantId = resolveTenantId(request);
    const result = clearQueuedGt06Commands(tenantId, request.params.imei);
    return {
      success: true,
      data: result,
    };
  });

  // 5g. Alertas y alarmas GPS (0x16/0x26, geocercas, ralentí, velocidad, mantenimiento)
  fastify.get("/trackers/alerts", async (request, reply) => {
    const user = request.authUser;
    if (!user) {
      return reply.status(401).send({ success: false, message: "Sesión requerida" });
    }
    const tenantId = resolveTenantId(request);
    const query = (request.query || {}) as {
      imei?: string;
      severity?: string;
      unacknowledgedOnly?: string;
      limit?: string;
    };
    return {
      success: true,
      data: listGt06Alerts(tenantId, {
        imei: query.imei,
        severity: query.severity,
        unacknowledgedOnly: query.unacknowledgedOnly === "true",
        limit: query.limit ? Number(query.limit) : 150,
      }),
    };
  });

  // 5h. Confirmar / atender una alerta GPS
  fastify.post<{ Params: { id: string } }>("/trackers/alerts/:id/ack", async (request, reply) => {
    const user = request.authUser;
    if (!user) {
      return reply.status(401).send({ success: false, message: "Sesión requerida" });
    }
    const tenantId = resolveTenantId(request);
    const updated = acknowledgeGt06Alert(tenantId, request.params.id, user.name || "Operador");
    if (!updated) {
      return reply.status(404).send({ success: false, message: "Alerta no encontrada" });
    }
    return { success: true, data: updated };
  });

  // 5i. Confirmar todas las alertas GPS pendientes
  fastify.post("/trackers/alerts/ack-all", async (request, reply) => {
    const user = request.authUser;
    if (!user) {
      return reply.status(401).send({ success: false, message: "Sesión requerida" });
    }
    const tenantId = resolveTenantId(request);
    const count = acknowledgeAllGt06Alerts(tenantId, user.name || "Operador");
    return { success: true, acknowledgedCount: count };
  });

  // 5j. Geocercas de flota (CRUD)
  fastify.get("/trackers/geofences", async (request, reply) => {
    const user = request.authUser;
    if (!user) {
      return reply.status(401).send({ success: false, message: "Sesión requerida" });
    }
    const tenantId = resolveTenantId(request);
    return { success: true, data: listGt06Geofences(tenantId) };
  });

  fastify.post("/trackers/geofences", async (request, reply) => {
    const user = request.authUser;
    if (!user) {
      return reply.status(401).send({ success: false, message: "Sesión requerida" });
    }
    const schema = z.object({
      name: z.string().min(2).max(80),
      type: z.enum(["base", "almacen", "cobertura", "cliente", "restringida"]).default("base"),
      latitude: z.number().min(-90).max(90),
      longitude: z.number().min(-180).max(180),
      radiusMeters: z.number().min(30).max(50000),
      alertOnEnter: z.boolean().default(true),
      alertOnExit: z.boolean().default(true),
      active: z.boolean().default(true),
    });
    const parsed = schema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Datos de geocerca inválidos." });
    }
    const tenantId = resolveTenantId(request);
    const created = createGt06Geofence(tenantId, {
      ...parsed.data,
      createdBy: user.name || "Operador",
    });
    return { success: true, data: created };
  });

  fastify.delete<{ Params: { id: string } }>("/trackers/geofences/:id", async (request, reply) => {
    const user = request.authUser;
    if (!user) {
      return reply.status(401).send({ success: false, message: "Sesión requerida" });
    }
    const tenantId = resolveTenantId(request);
    const removed = deleteGt06Geofence(tenantId, request.params.id);
    if (!removed) {
      return reply.status(404).send({ success: false, message: "Geocerca no encontrada" });
    }
    return { success: true, removed: true };
  });

  // 5k. Reglas automáticas de flota (velocidad, ralentí, horario laboral, voltaje, mantenimiento)
  fastify.get("/trackers/rules", async (request, reply) => {
    const user = request.authUser;
    if (!user) {
      return reply.status(401).send({ success: false, message: "Sesión requerida" });
    }
    const tenantId = resolveTenantId(request);
    return { success: true, data: getFleetRules(tenantId) };
  });

  fastify.put("/trackers/rules", async (request, reply) => {
    const user = request.authUser;
    if (!user) {
      return reply.status(401).send({ success: false, message: "Sesión requerida" });
    }
    const schema = z.object({
      maxSpeedKmh: z.number().min(20).max(200).optional(),
      maxIdleMinutes: z.number().min(1).max(240).optional(),
      workHoursEnabled: z.boolean().optional(),
      workHoursStart: z.string().regex(/^\d{2}:\d{2}$/).optional(),
      workHoursEnd: z.string().regex(/^\d{2}:\d{2}$/).optional(),
      lowVoltageThresholdV: z.number().min(5).max(80).optional(),
      maintenanceIntervalKm: z.number().min(500).max(50000).optional(),
      enableSoundAlerts: z.boolean().optional(),
    });
    const parsed = schema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Reglas de flota inválidas." });
    }
    const tenantId = resolveTenantId(request);
    const saved = saveFleetRules(tenantId, parsed.data, user.name || "Operador");
    return { success: true, data: saved };
  });

  // 5l. Calibrar odómetro y próximo mantenimiento preventivo de un vehículo
  fastify.post<{ Params: { imei: string } }>("/trackers/:imei/odometer", async (request, reply) => {
    const user = request.authUser;
    if (!user) {
      return reply.status(401).send({ success: false, message: "Sesión requerida" });
    }
    const schema = z.object({
      odometerKm: z.number().min(0).max(2000000),
      nextMaintenanceKm: z.number().min(0).max(2000000).optional(),
    });
    const parsed = schema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Valores de odómetro inválidos." });
    }
    const tenantId = resolveTenantId(request);
    const rules = getFleetRules(tenantId);
    const nextMaint =
      parsed.data.nextMaintenanceKm ??
      Math.round(parsed.data.odometerKm + (rules.maintenanceIntervalKm || 5000));
    const updated = updateVehicleMetrics(tenantId, request.params.imei, {
      odometerKm: parsed.data.odometerKm,
      lastMaintenanceKm: parsed.data.odometerKm,
      nextMaintenanceKm: nextMaint,
    });
    return { success: true, data: updated };
  });

  // 5m. Resumen diario de conducción y recorridos por unidad
  fastify.get("/trackers/summary", async (request, reply) => {
    const user = request.authUser;
    if (!user) {
      return reply.status(401).send({ success: false, message: "Sesión requerida" });
    }
    const tenantId = resolveTenantId(request);
    const query = (request.query || {}) as { date?: string; imei?: string };
    return {
      success: true,
      data: getGt06DailySummaries(tenantId, query.date, query.imei),
    };
  });

  // 5n. Guardar número SIM del GPS y número autorizado de escucha remota (SOS/Monitor)
  fastify.post<{ Params: { imei: string } }>("/trackers/:imei/voice-config", async (request, reply) => {
    const user = request.authUser;
    if (!user) {
      return reply.status(401).send({ success: false, message: "Sesión requerida" });
    }
    const schema = z.object({
      simPhone: z.string().max(24).optional(),
      monitorPhone: z.string().max(24).optional(),
      authorizeOnTracker: z.boolean().default(false),
    });
    const parsed = schema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Números telefónicos inválidos." });
    }

    const tenantId = resolveTenantId(request);
    const cleanSim = parsed.data.simPhone
      ? parsed.data.simPhone.replace(/[^\d+]/g, "").trim()
      : undefined;
    const cleanMonitor = parsed.data.monitorPhone
      ? parsed.data.monitorPhone.replace(/[^\d+]/g, "").trim()
      : undefined;

    const updated = updateVehicleMetrics(tenantId, request.params.imei, {
      ...(cleanSim !== undefined ? { simPhone: cleanSim } : {}),
      ...(cleanMonitor !== undefined ? { monitorPhone: cleanMonitor } : {}),
    });

    let authCommand: unknown = null;
    if (parsed.data.authorizeOnTracker && cleanMonitor) {
      try {
        authCommand = sendGt06Command(
          tenantId,
          request.params.imei,
          { action: "set_sos", phoneNumbers: [cleanMonitor] },
          user.name || "Operador",
          true
        );
      } catch {
        // ignore if command fails, config is still saved
      }
    }

    return { success: true, data: updated, authCommand };
  });

  // 6. Registrar detección de dispositivo cercano / Beacon BLE (almacén, vehículo, oficina)
  fastify.post("/nearby/checkin", async (request, reply) => {
    const schema = z.object({
      beaconId: z.string().min(1),
      beaconName: z.string().min(1),
      zoneType: z.enum(["warehouse", "vehicle", "office", "nap", "other"]).default("other"),
      rssi: z.number().optional(),
      latitude: z.number().optional(),
      longitude: z.number().optional(),
    });

    const parsed = schema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Datos de beacon inválidos" });
    }

    const tenantId = resolveTenantId(request);
    const user = request.authUser;
    if (!user) {
      return reply.status(401).send({ success: false, message: "Sesión requerida" });
    }

    const checkins = loadJsonArray<NearbyCheckinRecord>(tenantId, "mobile_nearby_checkins.json");
    const entry: NearbyCheckinRecord = {
      id: "nb-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      userId: user.sub,
      userName: user.name,
      ...parsed.data,
      detectedAt: new Date().toISOString(),
    };
    checkins.unshift(entry);
    saveJsonArray(tenantId, "mobile_nearby_checkins.json", checkins.slice(0, 500));

    return { success: true, data: entry };
  });

  // 7. Versión actual de APK para auto-actualización in-app
  fastify.get("/version", async () => {
    return {
      success: true,
      data: {
        version: "1.1.0",
        versionCode: 2,
        minSupportedVersion: "1.0.0",
        apkUrl: "/downloads/turbonetwork-latest.apk",
        releaseNotes: "Rastreo GPS en tiempo real (Fase 1), Device Binding y Push FCM.",
      },
    };
  });
}
