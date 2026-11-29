import assert from "node:assert/strict";
import fs from "fs";
import {
  optimizeCrewRoute,
  createLiveTrackingLink,
  findTrackingLinkByToken,
  updateTrackingLinkPosition,
  verifyGeofenceArrival,
  saveFieldOrderEvidence,
  evaluateFieldSlaDashboard,
  createFieldPanicAlert,
  listFieldPanicAlerts,
  resolveFieldPanicAlert,
} from "../modules/apartados/field-ops.service";
import { getTenantFilePath } from "../modules/tenants/tenants.service";

async function run() {
  const tenantId = "turbonetwork";

  console.log("🧪 [Phase 3 Test] 1. Optimización de rutas por cuadrilla...");
  const route = optimizeCrewRoute({
    startLat: -12.0464,
    startLng: -77.0428,
    stops: [
      { orderId: "ORD-FAR", customerName: "Cliente Lejos", lat: -12.12, lng: -77.03, priority: "normal" },
      { orderId: "ORD-NEAR", customerName: "Cliente Cerca", lat: -12.05, lng: -77.045, priority: "normal" },
      { orderId: "ORD-URG", customerName: "Avería Urgente", lat: -12.06, lng: -77.05, priority: "urgent" },
    ],
  });
  assert.equal(route.totalStops, 3);
  assert.ok(route.totalDistanceKm > 0);
  console.log("   ✅ Ruta optimizada OK (", route.orderedStops.map((s) => s.orderId).join(" -> "), ")");

  console.log("🧪 [Phase 3 Test] 2. Enlace seguimiento en vivo estilo Uber...");
  const trackFile = getTenantFilePath(tenantId, "field_tracking_links.json");
  const prevTrack = fs.existsSync(trackFile) ? fs.readFileSync(trackFile, "utf-8") : null;
  try {
    const link = await createLiveTrackingLink(tenantId, {
      orderId: "ORD-TEST-1",
      customerName: "Juan Pérez",
      destLat: -12.055,
      destLng: -77.048,
      technicianId: "tech-1",
      technicianName: "Carlos Técnico",
      currentLat: -12.046,
      currentLng: -77.043,
      sendWhatsApp: false,
    });
    assert.ok(link.token);
    const updated = updateTrackingLinkPosition(tenantId, link.token, { lat: -12.054, lng: -77.048, status: "en_route" });
    assert.ok(updated && (updated.distanceMeters || 0) < 200);
    const pub = findTrackingLinkByToken(link.token);
    assert.equal(pub?.orderId, "ORD-TEST-1");
    console.log("   ✅ Seguimiento Uber OK (distancia:", updated?.distanceMeters, "m, ETA:", updated?.etaMinutes, "min)");
  } finally {
    if (prevTrack !== null) fs.writeFileSync(trackFile, prevTrack, "utf-8");
    else if (fs.existsSync(trackFile)) fs.unlinkSync(trackFile);
  }

  console.log("🧪 [Phase 3 Test] 3. Geocerca de llegada (<150m)...");
  const arrFile = getTenantFilePath(tenantId, "field_arrivals.json");
  const prevArr = fs.existsSync(arrFile) ? fs.readFileSync(arrFile, "utf-8") : null;
  try {
    const far = verifyGeofenceArrival(tenantId, {
      orderId: "ORD-GEO-1",
      techLat: -12.04,
      techLng: -77.04,
      destLat: -12.05,
      destLng: -77.04,
    });
    assert.equal(far.allowed, false);
    assert.equal(far.insideGeofence, false);

    const near = verifyGeofenceArrival(tenantId, {
      orderId: "ORD-GEO-1",
      techLat: -12.0503,
      techLng: -77.0402,
      destLat: -12.05,
      destLng: -77.04,
    });
    assert.equal(near.allowed, true);
    assert.equal(near.insideGeofence, true);
    console.log("   ✅ Geocerca 150m OK (bloquea a", far.distanceMeters, "m, permite a", near.distanceMeters, "m)");
  } finally {
    if (prevArr !== null) fs.writeFileSync(arrFile, prevArr, "utf-8");
    else if (fs.existsSync(arrFile)) fs.unlinkSync(arrFile);
  }

  console.log("🧪 [Phase 3 Test] 4. Checklist foto geolocalizada + Speedtest...");
  const evFile = getTenantFilePath(tenantId, "field_evidences.json");
  const prevEv = fs.existsSync(evFile) ? fs.readFileSync(evFile, "utf-8") : null;
  try {
    const partial = saveFieldOrderEvidence(tenantId, "ORD-EV-1", {
      technicianName: "Carlos Técnico",
      photos: [{ itemKey: "nap_photo", dataUrlOrPath: "data:image/jpeg;base64,abc", lat: -12.05, lng: -77.04, capturedAt: new Date().toISOString() }],
      opticalPowerDbm: -19.4,
      speedtest: { downloadMbps: 295.4, uploadMbps: 180.2, pingMs: 4, wifiBand: "5GHz", wifiRssiDbm: -52, measuredAt: new Date().toISOString() },
    });
    assert.equal(partial.isComplete, false);
    assert.equal(partial.missingRequired.length, 4);
    console.log("   ✅ Checklist & Speedtest OK (faltan", partial.missingRequired.length, "fotos obligatorias)");
  } finally {
    if (prevEv !== null) fs.writeFileSync(evFile, prevEv, "utf-8");
    else if (fs.existsSync(evFile)) fs.unlinkSync(evFile);
  }

  console.log("🧪 [Phase 3 Test] 5. SLA y Botón de Pánico NOC...");
  const sla = evaluateFieldSlaDashboard(tenantId);
  assert.equal(typeof sla.totalOpen, "number");

  const panicFile = getTenantFilePath(tenantId, "field_panic_alerts.json");
  const prevPanic = fs.existsSync(panicFile) ? fs.readFileSync(panicFile, "utf-8") : null;
  try {
    const alert = await createFieldPanicAlert(tenantId, {
      technicianId: "tech-1",
      technicianName: "Carlos Técnico",
      lat: -12.05,
      lng: -77.04,
      incidentType: "panic",
      message: "Prueba pánico",
    });
    assert.equal(alert.status, "active");
    assert.ok(listFieldPanicAlerts(tenantId, true).some((a) => a.id === alert.id));
    const resolved = resolveFieldPanicAlert(tenantId, alert.id, "NOC Admin");
    assert.equal(resolved?.status, "resolved");
    console.log("   ✅ SLA y Botón de Pánico NOC OK");
  } finally {
    if (prevPanic !== null) fs.writeFileSync(panicFile, prevPanic, "utf-8");
    else if (fs.existsSync(panicFile)) fs.unlinkSync(panicFile);
  }

  console.log("🎉 Todas las pruebas de Fase 3 pasaron correctamente.");
  process.exit(0);
}

run().catch((err) => {
  console.error("❌ Error en pruebas Fase 3:", err);
  process.exit(1);
});
