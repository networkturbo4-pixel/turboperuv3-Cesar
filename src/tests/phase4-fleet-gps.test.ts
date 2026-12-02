import assert from "node:assert/strict";
import fs from "fs";
import {
  buildRoutePlayback,
  exportPlaybackToGpx,
  recordFuelLog,
  calculateEcoDrivingScore,
  calculateEngineHoursReport,
  evaluateAfterHoursAndOperationalZone,
  auditClosedOrdersAgainstGps,
  submitVehiclePreOpChecklist,
  assignDriverShift,
  listDriverShifts,
  executeProtectedEngineCutoff,
  TelemetryPoint,
} from "../modules/mobile/fleet-gps.service";
import { getTenantFilePath } from "../modules/tenants/tenants.service";

async function run() {
  const tenantId = "turbonetwork";
  const today = new Date().toISOString().slice(0, 10);

  const samplePoints: TelemetryPoint[] = [
    { lat: -12.0464, lng: -77.0428, speedKmh: 0, ignition: true, timestamp: `${today}T08:00:00Z` },
    { lat: -12.0464, lng: -77.0428, speedKmh: 0, ignition: true, timestamp: `${today}T08:12:00Z` },
    { lat: -12.0500, lng: -77.0440, speedKmh: 45, ignition: true, timestamp: `${today}T08:15:00Z` },
    { lat: -12.0550, lng: -77.0460, speedKmh: 105, ignition: true, timestamp: `${today}T08:16:00Z` },
    { lat: -12.0555, lng: -77.0462, speedKmh: 60, ignition: true, timestamp: `${today}T08:16:10Z` },
    { lat: -12.0560, lng: -77.0465, speedKmh: 0, ignition: false, timestamp: `${today}T08:25:00Z` },
  ];

  console.log("🧪 [Phase 4 Test] 1. Playback histórico y exportación GPX...");
  const pb = buildRoutePlayback(tenantId, "ABC-123", today, samplePoints);
  assert.ok(pb.totalDistanceKm > 0);
  assert.equal(pb.stops.length, 1);
  assert.equal(pb.ignitionEvents.length, 1);
  const gpx = exportPlaybackToGpx(pb);
  assert.ok(gpx.includes("<gpx") && gpx.includes("<trkpt"));
  console.log("   ✅ Playback & GPX OK (dist:", pb.totalDistanceKm, "km, paradas:", pb.stops.length + ")");

  console.log("🧪 [Phase 4 Test] 2. Combustible (km/galón) y anomalías...");
  const fuelFile = getTenantFilePath(tenantId, "fleet_fuel_logs.json");
  const prevFuel = fs.existsSync(fuelFile) ? fs.readFileSync(fuelFile, "utf-8") : null;
  try {
    recordFuelLog(tenantId, { vehicleKey: "TEST-V1", driverName: "Luis", gallons: 10, totalCost: 160, odometerKm: 10000 });
    const f2 = recordFuelLog(tenantId, { vehicleKey: "TEST-V1", driverName: "Luis", gallons: 10, totalCost: 165, odometerKm: 10350 });
    assert.equal(f2.kmPerGallon, 35);
    assert.equal(f2.anomaly, false);
    const f3 = recordFuelLog(tenantId, { vehicleKey: "TEST-V1", driverName: "Luis", gallons: 15, totalCost: 240, odometerKm: 10500 });
    assert.equal(f3.anomaly, true);
    console.log("   ✅ Combustible OK (normal:", f2.kmPerGallon, "km/gal, anómalo:", f3.kmPerGallon, "km/gal)");
  } finally {
    if (prevFuel !== null) fs.writeFileSync(fuelFile, prevFuel, "utf-8");
    else if (fs.existsSync(fuelFile)) fs.unlinkSync(fuelFile);
  }

  console.log("🧪 [Phase 4 Test] 3. Eco-Driving y Horas de Motor...");
  const eco = calculateEcoDrivingScore(tenantId, "ABC-123", today, samplePoints);
  assert.equal(eco.overspeedEvents, 1);
  assert.equal(eco.harshBrakingEvents, 1);
  const eng = calculateEngineHoursReport(tenantId, "ABC-123", today, samplePoints);
  assert.ok(eng.engineOnHours > 0);
  console.log("   ✅ Eco-Driving OK (score:", eco.score, "grade:", eco.grade, "| motor ON:", eng.engineOnHours + "h)");

  console.log("🧪 [Phase 4 Test] 4. Política horario/zona y Cruce GPS vs Órdenes...");
  const pol = evaluateAfterHoursAndOperationalZone(tenantId, {
    deviceKey: "ABC-123",
    lat: -12.3,
    lng: -77.3,
    timestampIso: `${today}T23:30:00`,
    zoneCenterLat: -12.0464,
    zoneCenterLng: -77.0428,
    zoneRadiusKm: 15,
  });
  assert.equal(pol.afterHours, true);
  assert.equal(pol.outsideZone, true);

  const audit = auditClosedOrdersAgainstGps(
    tenantId,
    today,
    250,
    [
      { id: "ORD-OK", customerName: "Cliente Real", lat: -12.0501, lng: -77.0441 },
      { id: "ORD-FAKE", customerName: "Cliente Fantasma", lat: -12.2, lng: -77.2 },
    ],
    samplePoints
  );
  assert.equal(audit.verifiedCount, 1);
  assert.equal(audit.suspiciousCount, 1);
  console.log("   ✅ Auditoría GPS vs Órdenes OK (verificadas: 1, sospechosas: 1)");

  console.log("🧪 [Phase 4 Test] 5. Checklist Pre-Op, Turnos RFID y Corte 2FA...");
  const preOpFile = getTenantFilePath(tenantId, "fleet_preop_checklists.json");
  const shiftFile = getTenantFilePath(tenantId, "fleet_driver_shifts.json");
  const cmdLogFile = getTenantFilePath(tenantId, "gt06_command_logs.json");
  const prevPre = fs.existsSync(preOpFile) ? fs.readFileSync(preOpFile, "utf-8") : null;
  const prevSh = fs.existsSync(shiftFile) ? fs.readFileSync(shiftFile, "utf-8") : null;
  const prevCmdLog = fs.existsSync(cmdLogFile) ? fs.readFileSync(cmdLogFile, "utf-8") : null;
  try {
    const pre = submitVehiclePreOpChecklist(tenantId, {
      vehicleKey: "ABC-123",
      driverName: "Luis",
      checks: { lights: true, brakes: false, tires: true, ladder: true, splicingKit: true, firstAidAndCone: true },
      fuelLevelPercent: 75,
    });
    assert.equal(pre.requiresMaintenance, true);
    assert.deepEqual(pre.failedItems, ["brakes"]);

    assignDriverShift(tenantId, { vehicleKey: "ABC-123", driverId: "41657725", driverName: "Luis", rfidTag: "RF-991", source: "rfid" });
    assert.equal(listDriverShifts(tenantId, "ABC-123", true).length, 1);

    assert.throws(() =>
      executeProtectedEngineCutoff(tenantId, {
        imei: "865432109876543",
        action: "cut",
        totpCode: "123",
        actorName: "NOC",
        reason: "Robo",
      })
    );

    const cutOk = executeProtectedEngineCutoff(tenantId, {
      imei: "865432109876543",
      action: "cut",
      totpCode: "123456",
      actorName: "NOC",
      reason: "Prueba corte 2FA",
    });
    assert.equal(cutOk.authorized, true);
    assert.equal(cutOk.commandText, "RELAY,1#");
    assert.equal(cutOk.result.action, "relay_cut");

    const restoreOk = executeProtectedEngineCutoff(tenantId, {
      imei: "865432109876543",
      action: "restore",
      totpCode: "123456",
      actorName: "NOC",
      reason: "Prueba restablecer 2FA",
    });
    assert.equal(restoreOk.authorized, true);
    assert.equal(restoreOk.commandText, "RELAY,0#");
    assert.equal(restoreOk.result.action, "relay_restore");
    console.log("   ✅ Pre-Op, Turnos RFID y protección 2FA en corte de motor OK");
  } finally {
    if (prevPre !== null) fs.writeFileSync(preOpFile, prevPre, "utf-8");
    else if (fs.existsSync(preOpFile)) fs.unlinkSync(preOpFile);
    if (prevSh !== null) fs.writeFileSync(shiftFile, prevSh, "utf-8");
    else if (fs.existsSync(shiftFile)) fs.unlinkSync(shiftFile);
    if (prevCmdLog !== null) fs.writeFileSync(cmdLogFile, prevCmdLog, "utf-8");
    else if (fs.existsSync(cmdLogFile)) fs.unlinkSync(cmdLogFile);
  }

  console.log("🎉 Todas las pruebas de Fase 4 pasaron correctamente.");
  process.exit(0);
}

run().catch((err) => {
  console.error("❌ Error en pruebas Fase 4:", err);
  process.exit(1);
});
