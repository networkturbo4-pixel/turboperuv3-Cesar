import assert from "node:assert/strict";
import fs from "fs";
import path from "path";
import {
  lookupPeruvianDocument,
  checkCoverageAtLocation,
  createNoCoverageProspect,
  getProspectsHeatmapData,
  calculateCustomerChurnScore,
  scheduleCsatSurvey,
  submitCsatResponseByToken,
  getCsatStats,
} from "../modules/customers/customer-lifecycle.service";
import { getTenantFilePath } from "../modules/tenants/tenants.service";

async function run() {
  const testTenant = "turbonetwork";

  console.log("🧪 [Phase 2 Test] 1. Consulta DNI / RUC...");
  const dniRes = await lookupPeruvianDocument("12345678", testTenant);
  assert.equal(dniRes.documentType, "DNI");
  assert.equal(dniRes.documentNumber, "12345678");
  const rucRes = await lookupPeruvianDocument("20601234567", testTenant);
  assert.equal(rucRes.documentType, "RUC");
  console.log("   ✅ Validación DNI/RUC OK");

  console.log("🧪 [Phase 2 Test] 2. Validación de cobertura NAP...");
  const cov = checkCoverageAtLocation(testTenant, -12.0464, -77.0428, 300);
  assert.equal(typeof cov.covered, "boolean");
  assert.ok(Array.isArray(cov.nearestNaps));
  assert.ok(cov.nearestNaps.length <= 3);
  console.log("   ✅ Cobertura NAP OK (NAPs evaluadas:", cov.totalNapsEvaluated + ")");

  console.log("🧪 [Phase 2 Test] 3. Prospectos sin cobertura y Mapa de Calor...");
  const prospFile = getTenantFilePath(testTenant, "coverage_prospects.json");
  const prevProsp = fs.existsSync(prospFile) ? fs.readFileSync(prospFile, "utf-8") : null;
  try {
    const p = createNoCoverageProspect(testTenant, {
      fullName: "Prospecto Prueba",
      phone: "999888777",
      address: "Av. Prueba 123",
      district: "San Miguel",
      lat: -12.077,
      lng: -77.091,
      desiredPlan: "200 Mbps",
    });
    assert.ok(p.id.startsWith("prosp_"));
    const heat = getProspectsHeatmapData(testTenant);
    assert.ok(heat.totalWaiting >= 1);
    assert.ok(heat.points.length >= 1);
    console.log("   ✅ Prospectos y Heatmap OK");
  } finally {
    if (prevProsp !== null) fs.writeFileSync(prospFile, prevProsp, "utf-8");
    else if (fs.existsSync(prospFile)) fs.unlinkSync(prospFile);
  }

  console.log("🧪 [Phase 2 Test] 4. Churn Score ponderado...");
  const churn = calculateCustomerChurnScore(
    testTenant,
    { id: 99999, status: "suspended" },
    [{ status: "overdue" }, { status: "overdue" }],
    [{ createdAt: new Date().toISOString() }, { createdAt: new Date().toISOString() }],
    []
  );
  assert.equal(churn.level, "high");
  assert.ok(churn.score >= 60);
  console.log("   ✅ Churn Score OK (score:", churn.score, "level:", churn.level + ")");

  console.log("🧪 [Phase 2 Test] 5. Encuesta CSAT / NPS y estadísticas...");
  const custFile = getTenantFilePath(testTenant, "customers.json");
  const customers: any[] = fs.existsSync(custFile) ? JSON.parse(fs.readFileSync(custFile, "utf-8")) : [];
  if (customers.length > 0) {
    const survFile = getTenantFilePath(testTenant, "customer_surveys.json");
    const evtFile = getTenantFilePath(testTenant, "customer_lifecycle_events.json");
    const prevSurv = fs.existsSync(survFile) ? fs.readFileSync(survFile, "utf-8") : null;
    const prevEvt = fs.existsSync(evtFile) ? fs.readFileSync(evtFile, "utf-8") : null;
    try {
      const survey = await scheduleCsatSurvey(testTenant, {
        customerId: Number(customers[0].id),
        triggerType: "installation",
        delayMinutes: 0,
      });
      assert.ok(survey && survey.token);
      const completed = submitCsatResponseByToken(survey.token, {
        csatScore: 5,
        npsScore: 10,
        comment: "Excelente instalación rápida",
      });
      assert.equal(completed?.status, "completed");
      assert.equal(completed?.csatScore, 5);
      const stats = getCsatStats(testTenant);
      assert.ok(stats.completedCount >= 1);
      console.log("   ✅ CSAT / NPS OK (avg:", stats.avgCsat, "NPS:", stats.nps + ")");
    } finally {
      if (prevSurv !== null) fs.writeFileSync(survFile, prevSurv, "utf-8");
      else if (fs.existsSync(survFile)) fs.unlinkSync(survFile);
      if (prevEvt !== null) fs.writeFileSync(evtFile, prevEvt, "utf-8");
      else if (fs.existsSync(evtFile)) fs.unlinkSync(evtFile);
    }
  } else {
    console.log("   ℹ️ Sin clientes sembrados en customers.json; prueba CSAT omitida.");
  }

  console.log("🎉 Todas las pruebas de Fase 2 pasaron correctamente.");
  process.exit(0);
}

run().catch((err) => {
  console.error("❌ Error en pruebas Fase 2:", err);
  process.exit(1);
});
