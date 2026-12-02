import fs from "fs";
import crypto from "crypto";
import { getTenantFilePath } from "../tenants/tenants.service";
import { calculateHaversineDistance } from "../maps/maps.service";
import {
  recordGt06Alert,
  sendGt06Command,
  getFleetRules,
} from "./gt06-tracker.service";
import { getTelemetryHistory } from "./telemetry.service";

function readJson<T>(filePath: string, fallback: T): T {
  try {
    if (fs.existsSync(filePath)) return JSON.parse(fs.readFileSync(filePath, "utf-8")) as T;
  } catch {}
  return fallback;
}

function writeJson(filePath: string, data: any): void {
  const tmp = `${filePath}.tmp.${process.pid}`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), "utf-8");
  fs.renameSync(tmp, filePath);
}

export interface TelemetryPoint {
  lat: number;
  lng: number;
  speedKmh: number;
  ignition: boolean;
  timestamp: string;
}

function loadVehicleDayPoints(tenantId: string, deviceKey: string, dateStr: string): TelemetryPoint[] {
  const raw: any[] = getTelemetryHistory(tenantId, { date: dateStr, limit: 5000 } as any) || [];
  const keyLower = String(deviceKey || "").trim().toLowerCase();

  return raw
    .filter((p) => {
      if (!p) return false;
      const lat = Number(p.lat ?? p.latitude);
      const lng = Number(p.lng ?? p.longitude);
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) return false;
      if (!keyLower || keyLower === "*") return true;
      const candidates = [p.imei, p.deviceId, p.plate, p.userId, p.technicianId]
        .filter((v) => v !== undefined && v !== null)
        .map((v) => String(v).toLowerCase());
      return candidates.some((c) => c === keyLower || c.includes(keyLower));
    })
    .map((p) => ({
      lat: Number(p.lat ?? p.latitude),
      lng: Number(p.lng ?? p.longitude),
      speedKmh: Number(p.speedKmh ?? p.speed ?? 0),
      ignition: Boolean(p.ignition ?? p.acc ?? (Number(p.speedKmh ?? p.speed ?? 0) > 2)),
      timestamp: p.timestamp || p.recordedAt || new Date().toISOString(),
    }))
    .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
}

// ============================================================================
// 1. REPRODUCCIÓN HISTÓRICA DE RUTAS (PLAYBACK) + EXPORTACIÓN GPX
// ============================================================================
export function buildRoutePlayback(
  tenantId: string,
  deviceKey: string,
  dateStr: string,
  overridePoints?: TelemetryPoint[]
) {
  const points = overridePoints || loadVehicleDayPoints(tenantId, deviceKey, dateStr);
  let totalDistanceKm = 0;
  let maxSpeedKmh = 0;
  let speedSum = 0;
  let movingSamples = 0;

  const stops: Array<{ lat: number; lng: number; startedAt: string; endedAt: string; durationMin: number }> = [];
  const ignitionEvents: Array<{ state: "ON" | "OFF"; lat: number; lng: number; timestamp: string }> = [];

  let stopStartIdx: number | null = null;

  for (let i = 0; i < points.length; i++) {
    const p = points[i];
    if (p.speedKmh > maxSpeedKmh) maxSpeedKmh = p.speedKmh;
    if (p.speedKmh >= 3) {
      speedSum += p.speedKmh;
      movingSamples++;
    }

    if (i > 0) {
      const prev = points[i - 1];
      const segM = calculateHaversineDistance([prev.lat, prev.lng], [p.lat, p.lng]);
      if (segM < 5000) totalDistanceKm += segM / 1000;

      if (prev.ignition !== p.ignition) {
        ignitionEvents.push({
          state: p.ignition ? "ON" : "OFF",
          lat: p.lat,
          lng: p.lng,
          timestamp: p.timestamp,
        });
      }
    }

    if (p.speedKmh < 3) {
      if (stopStartIdx === null) stopStartIdx = i;
    } else if (stopStartIdx !== null) {
      const startPt = points[stopStartIdx];
      const endPt = points[i - 1];
      const durMin = Math.round(
        (new Date(endPt.timestamp).getTime() - new Date(startPt.timestamp).getTime()) / 60000
      );
      if (durMin >= 5) {
        stops.push({
          lat: startPt.lat,
          lng: startPt.lng,
          startedAt: startPt.timestamp,
          endedAt: endPt.timestamp,
          durationMin: durMin,
        });
      }
      stopStartIdx = null;
    }
  }

  return {
    deviceKey,
    date: dateStr,
    pointCount: points.length,
    totalDistanceKm: Number(totalDistanceKm.toFixed(2)),
    maxSpeedKmh: Number(maxSpeedKmh.toFixed(1)),
    avgMovingSpeedKmh: movingSamples > 0 ? Number((speedSum / movingSamples).toFixed(1)) : 0,
    stops,
    ignitionEvents,
    points,
  };
}

export function exportPlaybackToGpx(playback: ReturnType<typeof buildRoutePlayback>): string {
  const esc = (s: string) =>
    String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

  const trkpts = playback.points
    .map(
      (p) =>
        `      <trkpt lat="${p.lat}" lon="${p.lng}"><time>${esc(p.timestamp)}</time><extensions><speed>${p.speedKmh}</speed></extensions></trkpt>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="TurboNetwork Fleet GPS" xmlns="http://www.topografix.com/GPX/1/1">
  <metadata>
    <name>Ruta ${esc(playback.deviceKey)} - ${esc(playback.date)}</name>
    <desc>Distancia: ${playback.totalDistanceKm} km | Vel. Max: ${playback.maxSpeedKmh} km/h</desc>
  </metadata>
  <trk>
    <name>${esc(playback.deviceKey)} (${esc(playback.date)})</name>
    <trkseg>
${trkpts}
    </trkseg>
  </trk>
</gpx>`;
}

// ============================================================================
// 2. REGISTRO DE COMBUSTIBLE Y RENDIMIENTO (KM/GALÓN) + ANOMALÍAS
// ============================================================================
export interface FuelLogRecord {
  id: string;
  vehicleKey: string;
  driverName: string;
  gallons: number;
  totalCost: number;
  odometerKm: number;
  distanceSinceLastKm?: number;
  kmPerGallon?: number;
  baselineKmPerGallon?: number;
  anomaly: boolean;
  anomalyReason?: string;
  station?: string;
  receiptPhotoUrl?: string;
  recordedAt: string;
}

export function recordFuelLog(
  tenantId: string,
  input: {
    vehicleKey: string;
    driverName: string;
    gallons: number;
    totalCost: number;
    odometerKm: number;
    station?: string;
    receiptPhotoUrl?: string;
  }
): FuelLogRecord {
  const file = getTenantFilePath(tenantId, "fleet_fuel_logs.json");
  const logs = readJson<FuelLogRecord[]>(file, []);
  const vehicleLogs = logs.filter((l) => l.vehicleKey === input.vehicleKey);
  const last = vehicleLogs[0];

  let distanceSinceLastKm: number | undefined;
  let kmPerGallon: number | undefined;
  let baselineKmPerGallon: number | undefined;
  let anomaly = false;
  let anomalyReason: string | undefined;

  if (last && input.odometerKm > last.odometerKm && input.gallons > 0) {
    distanceSinceLastKm = Number((input.odometerKm - last.odometerKm).toFixed(1));
    kmPerGallon = Number((distanceSinceLastKm / input.gallons).toFixed(2));

    const prevEfficiencies = vehicleLogs
      .map((l) => l.kmPerGallon)
      .filter((v): v is number => typeof v === "number" && v > 0);
    if (prevEfficiencies.length > 0) {
      baselineKmPerGallon = Number(
        (prevEfficiencies.reduce((a, b) => a + b, 0) / prevEfficiencies.length).toFixed(2)
      );
      if (kmPerGallon < baselineKmPerGallon * 0.75) {
        anomaly = true;
        anomalyReason = `Rendimiento bajo (${kmPerGallon} km/gal vs promedio ${baselineKmPerGallon} km/gal)`;
      }
    } else if (kmPerGallon < 12) {
      anomaly = true;
      anomalyReason = `Rendimiento sospechosamente bajo (${kmPerGallon} km/gal)`;
    }
  }

  const record: FuelLogRecord = {
    id: `fuel_${crypto.randomUUID().slice(0, 10)}`,
    vehicleKey: input.vehicleKey,
    driverName: input.driverName,
    gallons: Number(input.gallons),
    totalCost: Number(input.totalCost),
    odometerKm: Number(input.odometerKm),
    distanceSinceLastKm,
    kmPerGallon,
    baselineKmPerGallon,
    anomaly,
    anomalyReason,
    station: input.station || "",
    receiptPhotoUrl: input.receiptPhotoUrl || "",
    recordedAt: new Date().toISOString(),
  };

  logs.unshift(record);
  writeJson(file, logs.slice(0, 1000));
  return record;
}

export function listFuelLogs(tenantId: string, vehicleKey?: string): FuelLogRecord[] {
  const logs = readJson<FuelLogRecord[]>(getTenantFilePath(tenantId, "fleet_fuel_logs.json"), []);
  return vehicleKey ? logs.filter((l) => l.vehicleKey === vehicleKey) : logs;
}

// ============================================================================
// 3. PUNTAJE DE CONDUCCIÓN SEGURA (ECO-DRIVING 0–100)
// ============================================================================
export function calculateEcoDrivingScore(
  tenantId: string,
  deviceKey: string,
  dateStr: string,
  overridePoints?: TelemetryPoint[]
) {
  const rules: any = getFleetRules(tenantId) || {};
  const maxAllowedSpeed = Number(rules.maxSpeedKmh || 90);
  const points = overridePoints || loadVehicleDayPoints(tenantId, deviceKey, dateStr);

  let overspeedEvents = 0;
  let harshBrakingEvents = 0;
  let harshAccelEvents = 0;
  let idleMinutes = 0;

  for (let i = 0; i < points.length; i++) {
    const p = points[i];
    if (p.speedKmh > maxAllowedSpeed) overspeedEvents++;
    if (i > 0) {
      const prev = points[i - 1];
      const dtSec = Math.max(1, (new Date(p.timestamp).getTime() - new Date(prev.timestamp).getTime()) / 1000);
      const dv = p.speedKmh - prev.speedKmh;
      if (dtSec <= 15) {
        if (dv <= -22) harshBrakingEvents++;
        if (dv >= 25) harshAccelEvents++;
      }
      if (p.ignition && prev.ignition && p.speedKmh < 2 && prev.speedKmh < 2 && dtSec <= 600) {
        idleMinutes += dtSec / 60;
      }
    }
  }

  const idleRounded = Number(idleMinutes.toFixed(1));
  const penalty =
    overspeedEvents * 6 +
    harshBrakingEvents * 5 +
    harshAccelEvents * 4 +
    Math.floor(idleRounded / 10) * 3;

  const score = Math.max(0, Math.min(100, 100 - penalty));
  const grade: "A" | "B" | "C" | "D" = score >= 85 ? "A" : score >= 70 ? "B" : score >= 50 ? "C" : "D";

  return {
    deviceKey,
    date: dateStr,
    score,
    grade,
    maxAllowedSpeed,
    overspeedEvents,
    harshBrakingEvents,
    harshAccelEvents,
    idleMinutes: idleRounded,
    samplesEvaluated: points.length,
  };
}

// ============================================================================
// 4. HORAS DE MOTOR ENCENDIDO VS. VEHÍCULO DETENIDO (PRODUCTIVIDAD)
// ============================================================================
export function calculateEngineHoursReport(
  tenantId: string,
  deviceKey: string,
  dateStr: string,
  overridePoints?: TelemetryPoint[]
) {
  const points = overridePoints || loadVehicleDayPoints(tenantId, deviceKey, dateStr);
  let movingMin = 0;
  let idlingMin = 0;
  let offMin = 0;

  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const dtMin = Math.min(30, Math.max(0, (new Date(curr.timestamp).getTime() - new Date(prev.timestamp).getTime()) / 60000));
    if (!curr.ignition) offMin += dtMin;
    else if (curr.speedKmh >= 3) movingMin += dtMin;
    else idlingMin += dtMin;
  }

  const engineOnMin = movingMin + idlingMin;
  const productivityPercent =
    engineOnMin > 0 ? Number(((movingMin / engineOnMin) * 100).toFixed(1)) : 0;

  return {
    deviceKey,
    date: dateStr,
    engineOnHours: Number((engineOnMin / 60).toFixed(2)),
    movingHours: Number((movingMin / 60).toFixed(2)),
    idlingHours: Number((idlingMin / 60).toFixed(2)),
    engineOffHours: Number((offMin / 60).toFixed(2)),
    productivityPercent,
  };
}

// ============================================================================
// 5. ALERTAS DE USO FUERA DE HORARIO LABORAL O SALIDA DE ZONA OPERATIVA
// ============================================================================
export function evaluateAfterHoursAndOperationalZone(
  tenantId: string,
  params: {
    deviceKey: string;
    lat: number;
    lng: number;
    timestampIso?: string;
    workStartHour?: number; // ej 7
    workEndHour?: number;   // ej 19
    zoneCenterLat?: number;
    zoneCenterLng?: number;
    zoneRadiusKm?: number;
  }
) {
  const dt = params.timestampIso ? new Date(params.timestampIso) : new Date();
  const hour = dt.getHours();
  const startH = params.workStartHour ?? 7;
  const endH = params.workEndHour ?? 19;
  const afterHours = hour < startH || hour >= endH || dt.getDay() === 0;

  let outsideZone = false;
  let distanceFromCenterKm = 0;
  if (
    Number.isFinite(params.zoneCenterLat) &&
    Number.isFinite(params.zoneCenterLng) &&
    Number.isFinite(params.zoneRadiusKm)
  ) {
    distanceFromCenterKm = Number(
      (
        calculateHaversineDistance(
          [params.lat, params.lng],
          [params.zoneCenterLat!, params.zoneCenterLng!]
        ) / 1000
      ).toFixed(2)
    );
    outsideZone = distanceFromCenterKm > params.zoneRadiusKm!;
  }

  return {
    deviceKey: params.deviceKey,
    afterHours,
    outsideZone,
    distanceFromCenterKm,
    violation: afterHours || outsideZone,
  };
}

// ============================================================================
// 6. CRUCE AUTOMÁTICO GPS VS. ÓRDENES CERRADAS (AUDITORÍA ANTIFRAUDE)
// ============================================================================
export function auditClosedOrdersAgainstGps(
  tenantId: string,
  dateStr: string,
  maxAllowedMeters = 250,
  overrideOrders?: Array<{ id: string; customerName: string; lat: number; lng: number; vehicleKey?: string }>,
  overridePoints?: TelemetryPoint[]
) {
  const orders =
    overrideOrders ||
    readJson<any[]>(getTenantFilePath(tenantId, "apartados.json"), [])
      .filter(
        (o) =>
          ["completed", "completado", "cerrado"].includes(String(o.status || "").toLowerCase()) &&
          String(o.closedAt || o.updatedAt || "").startsWith(dateStr) &&
          Number.isFinite(Number(o.lat ?? o.latitude)) &&
          Number.isFinite(Number(o.lng ?? o.longitude))
      )
      .map((o) => ({
        id: String(o.id),
        customerName: o.customerName || o.title || "Cliente",
        lat: Number(o.lat ?? o.latitude),
        lng: Number(o.lng ?? o.longitude),
        vehicleKey: o.vehiclePlate || o.imei || "*",
      }));

  const results = orders.map((ord) => {
    const pts = overridePoints || loadVehicleDayPoints(tenantId, ord.vehicleKey || "*", dateStr);
    let minDist = Infinity;
    for (const p of pts) {
      const d = calculateHaversineDistance([p.lat, p.lng], [ord.lat, ord.lng]);
      if (d < minDist) minDist = d;
    }
    const verified = minDist <= maxAllowedMeters;
    return {
      orderId: ord.id,
      customerName: ord.customerName,
      closestDistanceMeters: Number.isFinite(minDist) ? Math.round(minDist) : null,
      verified,
      suspicious: !verified,
    };
  });

  return {
    date: dateStr,
    totalAudited: results.length,
    verifiedCount: results.filter((r) => r.verified).length,
    suspiciousCount: results.filter((r) => r.suspicious).length,
    results,
  };
}

// ============================================================================
// 7. CHECKLIST PRE-OPERATIVO DIARIO DEL VEHÍCULO
// ============================================================================
export interface VehiclePreOpChecklist {
  id: string;
  vehicleKey: string;
  driverName: string;
  checks: {
    lights: boolean;
    brakes: boolean;
    tires: boolean;
    ladder: boolean;
    splicingKit: boolean;
    firstAidAndCone: boolean;
  };
  fuelLevelPercent: number;
  odometerKm?: number;
  notes?: string;
  requiresMaintenance: boolean;
  failedItems: string[];
  createdAt: string;
}

export function submitVehiclePreOpChecklist(
  tenantId: string,
  input: Omit<VehiclePreOpChecklist, "id" | "requiresMaintenance" | "failedItems" | "createdAt">
): VehiclePreOpChecklist {
  const file = getTenantFilePath(tenantId, "fleet_preop_checklists.json");
  const list = readJson<VehiclePreOpChecklist[]>(file, []);
  const failedItems = Object.entries(input.checks)
    .filter(([, ok]) => !ok)
    .map(([k]) => k);

  const rec: VehiclePreOpChecklist = {
    id: `preop_${crypto.randomUUID().slice(0, 10)}`,
    ...input,
    failedItems,
    requiresMaintenance: failedItems.length > 0,
    createdAt: new Date().toISOString(),
  };

  list.unshift(rec);
  writeJson(file, list.slice(0, 500));
  return rec;
}

export function listVehiclePreOpChecklists(tenantId: string, vehicleKey?: string): VehiclePreOpChecklist[] {
  const list = readJson<VehiclePreOpChecklist[]>(
    getTenantFilePath(tenantId, "fleet_preop_checklists.json"),
    []
  );
  return vehicleKey ? list.filter((c) => c.vehicleKey === vehicleKey) : list;
}

// ============================================================================
// 8. ASOCIACIÓN RÁPIDA DE CONDUCTOR POR TURNO (RFID / iBUTTON / TECH APP)
// ============================================================================
export interface DriverShiftRecord {
  id: string;
  vehicleKey: string;
  driverId: string;
  driverName: string;
  rfidTag?: string;
  source: "rfid" | "ibutton" | "tech_app" | "manual";
  startedAt: string;
  endedAt?: string | null;
  active: boolean;
}

export function assignDriverShift(
  tenantId: string,
  input: {
    vehicleKey: string;
    driverId: string;
    driverName: string;
    rfidTag?: string;
    source: DriverShiftRecord["source"];
  }
): DriverShiftRecord {
  const file = getTenantFilePath(tenantId, "fleet_driver_shifts.json");
  const list = readJson<DriverShiftRecord[]>(file, []);
  const now = new Date().toISOString();

  // Cerrar turno activo anterior de ese vehículo
  for (const s of list) {
    if (s.vehicleKey === input.vehicleKey && s.active) {
      s.active = false;
      s.endedAt = now;
    }
  }

  const shift: DriverShiftRecord = {
    id: `drv_${crypto.randomUUID().slice(0, 10)}`,
    vehicleKey: input.vehicleKey,
    driverId: input.driverId,
    driverName: input.driverName,
    rfidTag: input.rfidTag,
    source: input.source,
    startedAt: now,
    endedAt: null,
    active: true,
  };
  list.unshift(shift);
  writeJson(file, list.slice(0, 500));
  return shift;
}

export function listDriverShifts(tenantId: string, vehicleKey?: string, onlyActive = false): DriverShiftRecord[] {
  const list = readJson<DriverShiftRecord[]>(getTenantFilePath(tenantId, "fleet_driver_shifts.json"), []);
  return list.filter(
    (s) => (!vehicleKey || s.vehicleKey === vehicleKey) && (!onlyActive || s.active)
  );
}

// ============================================================================
// 9. ALERTA DE DESCONEXIÓN DE BATERÍA / JAMMING + CORTE MOTOR PROTEGIDO 2FA
// ============================================================================
export function triggerTamperOrJammingEmergency(
  tenantId: string,
  params: {
    imei: string;
    eventType: "battery_disconnect" | "gps_jamming";
    lat?: number;
    lng?: number;
    details?: string;
  }
) {
  const title =
    params.eventType === "battery_disconnect"
      ? "DESCONEXIÓN DE BATERÍA PRINCIPAL"
      : "POSIBLE JAMMING / BLOQUEO DE SEÑAL GPS";

  return recordGt06Alert(tenantId, {
    imei: params.imei,
    type: params.eventType as any,
    severity: "critical",
    title,
    message: params.details || `${title} detectada en unidad ${params.imei}.`,
    lat: params.lat,
    lng: params.lng,
  } as any);
}

export function executeProtectedEngineCutoff(
  tenantId: string,
  params: {
    imei: string;
    action: "cut" | "restore";
    totpCode: string;
    expectedTotpVerifier?: (code: string) => boolean;
    actorName: string;
    reason: string;
  }
) {
  const cleanCode = String(params.totpCode || "").replace(/\D/g, "");
  if (cleanCode.length !== 6) {
    throw new Error("Se requiere código 2FA (TOTP) de 6 dígitos para autorizar el corte/restauración de motor.");
  }
  if (params.expectedTotpVerifier && !params.expectedTotpVerifier(cleanCode)) {
    throw new Error("Código 2FA inválido. Operación de corte de motor rechazada.");
  }

  const actionPreset = params.action === "cut" ? "relay_cut" : "relay_restore";
  const commandText = params.action === "cut" ? "RELAY,1#" : "RELAY,0#";
  const result = sendGt06Command(
    tenantId,
    params.imei,
    { action: actionPreset },
    params.actorName,
    true
  );

  return {
    authorized: true,
    action: params.action,
    commandText,
    imei: params.imei,
    result,
  };
}
