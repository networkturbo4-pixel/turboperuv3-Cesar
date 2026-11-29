import fs from "fs";
import path from "path";
import crypto from "crypto";
import { getTenantFilePath } from "../tenants/tenants.service";
import { calculateHaversineDistance } from "../maps/maps.service";
import { queueService } from "../queues/queue.service";

const DATA_DIR = path.resolve(process.cwd(), "data");

function readJson<T>(filePath: string, fallback: T): T {
  try {
    if (fs.existsSync(filePath)) return JSON.parse(fs.readFileSync(filePath, "utf-8")) as T;
  } catch {}
  return fallback;
}

function writeJson(filePath: string, data: any): void {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  const tmp = `${filePath}.tmp.${process.pid}`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), "utf-8");
  fs.renameSync(tmp, filePath);
}

// ============================================================================
// 1. OPTIMIZACIÓN AUTOMÁTICA DE RUTAS DIARIAS POR CUADRILLA (TSP + VENTANAS)
// ============================================================================
export interface RouteStopInput {
  orderId: string;
  customerName: string;
  address?: string;
  lat: number;
  lng: number;
  priority?: "urgent" | "normal" | "low";
  windowStart?: string; // "09:00"
  windowEnd?: string;   // "12:00"
  serviceDurationMin?: number;
}

function parseTimeToMinutes(hhmm?: string): number {
  if (!hhmm || !/^\d{1,2}:\d{2}$/.test(hhmm)) return 9999;
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

export function optimizeCrewRoute(params: {
  startLat: number;
  startLng: number;
  avgSpeedKmh?: number;
  startTimeIso?: string;
  stops: RouteStopInput[];
}) {
  const avgSpeed = Math.max(10, params.avgSpeedKmh || 28); // velocidad urbana promedio km/h
  const remaining = [...params.stops];
  const ordered: Array<
    RouteStopInput & {
      sequence: number;
      legDistanceKm: number;
      legTravelMin: number;
      etaIso: string;
    }
  > = [];

  let curLat = params.startLat;
  let curLng = params.startLng;
  let curTimeMs = params.startTimeIso ? new Date(params.startTimeIso).getTime() : Date.now();
  let totalDistanceKm = 0;
  let totalTravelMin = 0;

  while (remaining.length > 0) {
    let bestIdx = 0;
    let bestScore = Infinity;

    for (let i = 0; i < remaining.length; i++) {
      const s = remaining[i];
      const distKm = calculateHaversineDistance([curLat, curLng], [s.lat, s.lng]) / 1000;
      const priorityWeight = s.priority === "urgent" ? 0.45 : s.priority === "low" ? 1.35 : 1.0;
      const windowMin = parseTimeToMinutes(s.windowStart);
      const windowBonus = windowMin < 9999 ? windowMin * 0.002 : 0;
      const score = distKm * priorityWeight + windowBonus;
      if (score < bestScore) {
        bestScore = score;
        bestIdx = i;
      }
    }

    const next = remaining.splice(bestIdx, 1)[0];
    const legDistanceKm = Number(
      (calculateHaversineDistance([curLat, curLng], [next.lat, next.lng]) / 1000).toFixed(2)
    );
    const legTravelMin = Math.max(2, Math.round((legDistanceKm / avgSpeed) * 60));
    curTimeMs += legTravelMin * 60 * 1000;

    ordered.push({
      ...next,
      sequence: ordered.length + 1,
      legDistanceKm,
      legTravelMin,
      etaIso: new Date(curTimeMs).toISOString(),
    });

    totalDistanceKm += legDistanceKm;
    totalTravelMin += legTravelMin;
    curTimeMs += (next.serviceDurationMin ?? 35) * 60 * 1000;
    curLat = next.lat;
    curLng = next.lng;
  }

  return {
    totalStops: ordered.length,
    totalDistanceKm: Number(totalDistanceKm.toFixed(2)),
    totalTravelMin,
    orderedStops: ordered,
  };
}

// ============================================================================
// 2. ENLACE DE SEGUIMIENTO EN VIVO "TÉCNICO EN CAMINO" (ESTILO UBER)
// ============================================================================
export interface LiveTrackingLink {
  token: string;
  tenantId: string;
  orderId: string;
  customerName: string;
  customerPhone?: string;
  destLat: number;
  destLng: number;
  destAddress?: string;
  technicianId: string;
  technicianName: string;
  technicianPhotoUrl?: string;
  vehiclePlate?: string;
  currentLat?: number;
  currentLng?: number;
  status: "en_route" | "arrived" | "completed" | "canceled";
  etaMinutes?: number;
  distanceMeters?: number;
  createdAt: string;
  expiresAt: string;
  updatedAt: string;
}

export async function createLiveTrackingLink(
  tenantId: string,
  input: {
    orderId: string;
    customerName: string;
    customerPhone?: string;
    destLat: number;
    destLng: number;
    destAddress?: string;
    technicianId: string;
    technicianName: string;
    technicianPhotoUrl?: string;
    vehiclePlate?: string;
    currentLat?: number;
    currentLng?: number;
    sendWhatsApp?: boolean;
    publicBaseUrl?: string;
  }
): Promise<LiveTrackingLink> {
  const file = getTenantFilePath(tenantId, "field_tracking_links.json");
  const list = readJson<LiveTrackingLink[]>(file, []);
  const token = crypto.randomBytes(14).toString("hex");
  const now = Date.now();

  let distanceMeters: number | undefined;
  let etaMinutes: number | undefined;
  if (Number.isFinite(input.currentLat) && Number.isFinite(input.currentLng)) {
    distanceMeters = Math.round(
      calculateHaversineDistance([input.currentLat!, input.currentLng!], [input.destLat, input.destLng])
    );
    etaMinutes = Math.max(1, Math.round((distanceMeters / 1000 / 28) * 60));
  }

  const record: LiveTrackingLink = {
    token,
    tenantId,
    orderId: input.orderId,
    customerName: input.customerName,
    customerPhone: input.customerPhone,
    destLat: input.destLat,
    destLng: input.destLng,
    destAddress: input.destAddress || "",
    technicianId: input.technicianId,
    technicianName: input.technicianName,
    technicianPhotoUrl: input.technicianPhotoUrl || "",
    vehiclePlate: input.vehiclePlate || "",
    currentLat: input.currentLat,
    currentLng: input.currentLng,
    status: "en_route",
    etaMinutes,
    distanceMeters,
    createdAt: new Date(now).toISOString(),
    expiresAt: new Date(now + 6 * 3600 * 1000).toISOString(),
    updatedAt: new Date(now).toISOString(),
  };

  list.unshift(record);
  writeJson(file, list.slice(0, 300));

  if (input.sendWhatsApp && input.customerPhone) {
    const trackUrl = `${input.publicBaseUrl || ""}/track.html?token=${token}`;
    await queueService.enqueue("whatsapp-bulk", {
      tenantId,
      jobName: "tech-en-route-link",
      data: {
        recipients: [input.customerPhone],
        orderId: input.orderId,
        message: `Hola ${input.customerName}, tu técnico *${input.technicianName}* está en camino.${etaMinutes ? ` Llegada estimada: *${etaMinutes} min*.` : ""} Sigue su ubicación en vivo aquí: ${trackUrl}`,
      },
    });
  }

  return record;
}

export function findTrackingLinkByToken(token: string): LiveTrackingLink | null {
  const tenantsDir = path.join(DATA_DIR, "tenants");
  if (!fs.existsSync(tenantsDir)) return null;
  for (const dir of fs.readdirSync(tenantsDir)) {
    const file = path.join(tenantsDir, dir, "field_tracking_links.json");
    if (!fs.existsSync(file)) continue;
    const list = readJson<LiveTrackingLink[]>(file, []);
    const found = list.find((item) => item.token === token);
    if (found) {
      // Intentar enriquecer con telemetría más reciente si existe
      const telemetry = readJson<any>(path.join(tenantsDir, dir, "mobile_telemetry.json"), {});
      const entries: any[] = Array.isArray(telemetry) ? telemetry : Object.values(telemetry || {});
      const live = entries.find(
        (t) =>
          t &&
          (String(t.technicianId || t.userId || t.deviceId || "") === String(found.technicianId) ||
            (found.vehiclePlate && String(t.plate || "").toUpperCase() === found.vehiclePlate.toUpperCase()))
      );
      if (live && Number.isFinite(Number(live.lat ?? live.latitude))) {
        const lat = Number(live.lat ?? live.latitude);
        const lng = Number(live.lng ?? live.longitude);
        const dist = Math.round(calculateHaversineDistance([lat, lng], [found.destLat, found.destLng]));
        return {
          ...found,
          currentLat: lat,
          currentLng: lng,
          distanceMeters: dist,
          etaMinutes: Math.max(1, Math.round((dist / 1000 / 28) * 60)),
          updatedAt: live.updatedAt || found.updatedAt,
        };
      }
      return found;
    }
  }
  return null;
}

export function updateTrackingLinkPosition(
  tenantId: string,
  token: string,
  params: { lat: number; lng: number; status?: LiveTrackingLink["status"] }
): LiveTrackingLink | null {
  const file = getTenantFilePath(tenantId, "field_tracking_links.json");
  const list = readJson<LiveTrackingLink[]>(file, []);
  const found = list.find((item) => item.token === token);
  if (!found) return null;
  found.currentLat = params.lat;
  found.currentLng = params.lng;
  const dist = Math.round(calculateHaversineDistance([params.lat, params.lng], [found.destLat, found.destLng]));
  found.distanceMeters = dist;
  found.etaMinutes = Math.max(1, Math.round((dist / 1000 / 28) * 60));
  if (params.status) found.status = params.status;
  found.updatedAt = new Date().toISOString();
  writeJson(file, list);
  return found;
}

// ============================================================================
// 3. VERIFICACIÓN DE LLEGADA AL SITIO POR GEOCERCA (< 150 m)
// ============================================================================
export function verifyGeofenceArrival(
  tenantId: string,
  params: {
    orderId: string;
    techLat: number;
    techLng: number;
    destLat: number;
    destLng: number;
    maxRadiusMeters?: number;
    technicianName?: string;
    supervisorOverrideReason?: string;
  }
) {
  const radius = params.maxRadiusMeters ?? 150;
  const distanceMeters = Math.round(
    calculateHaversineDistance([params.techLat, params.techLng], [params.destLat, params.destLng])
  );
  const insideGeofence = distanceMeters <= radius;
  const allowed = insideGeofence || Boolean(params.supervisorOverrideReason?.trim());

  const file = getTenantFilePath(tenantId, "field_arrivals.json");
  const list = readJson<any[]>(file, []);
  const entry = {
    id: `arr_${crypto.randomUUID().slice(0, 10)}`,
    orderId: params.orderId,
    technicianName: params.technicianName || "Técnico",
    techLat: params.techLat,
    techLng: params.techLng,
    destLat: params.destLat,
    destLng: params.destLng,
    distanceMeters,
    radiusMeters: radius,
    insideGeofence,
    overridden: !insideGeofence && allowed,
    supervisorOverrideReason: params.supervisorOverrideReason || null,
    allowed,
    recordedAt: new Date().toISOString(),
  };

  if (allowed) {
    list.unshift(entry);
    writeJson(file, list.slice(0, 500));
  }

  return entry;
}

// ============================================================================
// 4. CHECKLIST OBLIGATORIO CON EVIDENCIA FOTOGRÁFICA GEOLOCALIZADA + SPEEDTEST
// ============================================================================
export const REQUIRED_CHECKLIST_ITEMS = [
  "nap_photo",
  "optical_power_photo",
  "router_photo",
  "facade_photo",
  "speedtest_photo",
] as const;

export interface FieldEvidenceRecord {
  orderId: string;
  technicianName: string;
  photos: Array<{
    itemKey: string;
    label?: string;
    dataUrlOrPath: string;
    lat: number;
    lng: number;
    capturedAt: string;
  }>;
  opticalPowerDbm?: number;
  speedtest?: {
    downloadMbps: number;
    uploadMbps: number;
    pingMs: number;
    wifiRssiDbm?: number;
    wifiBand?: "2.4GHz" | "5GHz" | "6GHz";
    measuredAt: string;
  };
  missingRequired: string[];
  isComplete: boolean;
  updatedAt: string;
}

export function saveFieldOrderEvidence(
  tenantId: string,
  orderId: string,
  payload: {
    technicianName: string;
    photos?: FieldEvidenceRecord["photos"];
    opticalPowerDbm?: number;
    speedtest?: FieldEvidenceRecord["speedtest"];
  }
): FieldEvidenceRecord {
  const file = getTenantFilePath(tenantId, "field_evidences.json");
  const map = readJson<Record<string, FieldEvidenceRecord>>(file, {});
  const prev = map[orderId];

  const photos = payload.photos ?? prev?.photos ?? [];
  const presentKeys = new Set(photos.map((p) => p.itemKey));
  const missingRequired = REQUIRED_CHECKLIST_ITEMS.filter((k) => !presentKeys.has(k));

  const record: FieldEvidenceRecord = {
    orderId,
    technicianName: payload.technicianName || prev?.technicianName || "Técnico",
    photos,
    opticalPowerDbm: payload.opticalPowerDbm ?? prev?.opticalPowerDbm,
    speedtest: payload.speedtest ?? prev?.speedtest,
    missingRequired,
    isComplete: missingRequired.length === 0,
    updatedAt: new Date().toISOString(),
  };

  map[orderId] = record;
  writeJson(file, map);
  return record;
}

export function getFieldOrderEvidence(tenantId: string, orderId: string): FieldEvidenceRecord | null {
  const map = readJson<Record<string, FieldEvidenceRecord>>(
    getTenantFilePath(tenantId, "field_evidences.json"),
    {}
  );
  return map[orderId] || null;
}

// ============================================================================
// 5. CONTROL DE SLA DE INSTALACIONES Y AVERÍAS + ESCALAMIENTO AUTOMÁTICO
// ============================================================================
export function evaluateFieldSlaDashboard(tenantId: string, slaHoursByType?: { installation?: number; outage?: number }) {
  const instHours = slaHoursByType?.installation ?? 24;
  const outageHours = slaHoursByType?.outage ?? 4;

  const apartados = readJson<any[]>(getTenantFilePath(tenantId, "apartados.json"), []);
  const installations = readJson<any[]>(getTenantFilePath(tenantId, "apartado_installations.json"), []);
  const all = [...installations, ...apartados].filter(
    (o) => !["completed", "completado", "cerrado", "cancelado", "canceled"].includes(String(o.status || "").toLowerCase())
  );

  const now = Date.now();
  const items = all.map((o) => {
    const isOutage = String(o.type || o.category || "").toLowerCase().includes("aver") || String(o.priority || "").toLowerCase() === "urgent";
    const targetHours = isOutage ? outageHours : instHours;
    const createdMs = new Date(o.createdAt || o.scheduledAt || now).getTime();
    const elapsedHours = Math.max(0, (now - createdMs) / 3600000);
    const pct = (elapsedHours / targetHours) * 100;
    const trafficLight: "green" | "amber" | "red" = pct >= 100 ? "red" : pct >= 70 ? "amber" : "green";
    return {
      orderId: String(o.id || o.code || "ORD"),
      customerName: o.customerName || o.title || o.name || "Orden",
      type: isOutage ? "outage" : "installation",
      assignedTo: o.crewName || o.technicianName || "Sin asignar",
      elapsedHours: Number(elapsedHours.toFixed(1)),
      targetHours,
      slaPercent: Number(pct.toFixed(1)),
      trafficLight,
    };
  });

  items.sort((a, b) => b.slaPercent - a.slaPercent);

  return {
    totalOpen: items.length,
    greenCount: items.filter((i) => i.trafficLight === "green").length,
    amberCount: items.filter((i) => i.trafficLight === "amber").length,
    redCount: items.filter((i) => i.trafficLight === "red").length,
    items,
  };
}

export async function triggerSlaEscalations(tenantId: string, supervisorPhone?: string) {
  const dash = evaluateFieldSlaDashboard(tenantId);
  const breached = dash.items.filter((i) => i.trafficLight === "red");
  if (breached.length > 0 && supervisorPhone) {
    await queueService.enqueue("whatsapp-bulk", {
      tenantId,
      jobName: "sla-breach-escalation",
      data: {
        recipients: [supervisorPhone],
        breachedCount: breached.length,
        message: `⚠️ [SLA VENCIDO] Hay ${breached.length} orden(es) fuera de SLA en ${tenantId}: ${breached
          .slice(0, 5)
          .map((b) => `#${b.orderId} (${b.customerName}, ${b.elapsedHours}h)`)
          .join(", ")}`,
      },
    });
  }
  return { escalatedCount: breached.length, breached };
}

// ============================================================================
// 6. BOTÓN DE PÁNICO / INCIDENTE EN CAMPO (ALERTA INMEDIATA AL NOC)
// ============================================================================
export interface FieldPanicAlert {
  id: string;
  tenantId: string;
  technicianId: string;
  technicianName: string;
  lat: number;
  lng: number;
  incidentType: "panic" | "accident" | "robbery" | "electrical_hazard" | "other";
  message?: string;
  photoDataUrl?: string;
  audioDataUrl?: string;
  status: "active" | "acknowledged" | "resolved";
  createdAt: string;
  resolvedAt?: string;
  resolvedBy?: string;
}

export async function createFieldPanicAlert(
  tenantId: string,
  input: Omit<FieldPanicAlert, "id" | "tenantId" | "status" | "createdAt">
): Promise<FieldPanicAlert> {
  const file = getTenantFilePath(tenantId, "field_panic_alerts.json");
  const list = readJson<FieldPanicAlert[]>(file, []);
  const alert: FieldPanicAlert = {
    id: `PANIC-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
    tenantId,
    ...input,
    status: "active",
    createdAt: new Date().toISOString(),
  };
  list.unshift(alert);
  writeJson(file, list.slice(0, 200));

  await queueService.enqueue("webhooks", {
    tenantId,
    jobName: "noc-panic-alert",
    data: { alertId: alert.id, technicianName: alert.technicianName, lat: alert.lat, lng: alert.lng },
  });

  return alert;
}

export function listFieldPanicAlerts(tenantId: string, onlyActive = false): FieldPanicAlert[] {
  const list = readJson<FieldPanicAlert[]>(getTenantFilePath(tenantId, "field_panic_alerts.json"), []);
  return onlyActive ? list.filter((a) => a.status !== "resolved") : list;
}

export function resolveFieldPanicAlert(tenantId: string, id: string, resolvedBy: string): FieldPanicAlert | null {
  const file = getTenantFilePath(tenantId, "field_panic_alerts.json");
  const list = readJson<FieldPanicAlert[]>(file, []);
  const found = list.find((a) => a.id === id);
  if (!found) return null;
  found.status = "resolved";
  found.resolvedAt = new Date().toISOString();
  found.resolvedBy = resolvedBy;
  writeJson(file, list);
  return found;
}
