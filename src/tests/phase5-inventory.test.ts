import assert from "node:assert/strict";
import fs from "fs";
import {
  createFiberSpool,
  consumeFiberSpool,
  registerOrTransitionAsset,
  findAssetTraceability,
  computeSmartReorderSuggestions,
  createCycleCountSession,
  recordCycleCountScan,
  closeCycleCountSession,
  generateValuatedKardex,
  checkoutCriticalTool,
  returnCriticalTool,
  createQuoteComparison,
  approveQuoteComparison,
} from "../modules/inventory/inventory-advanced.service";
import { getTenantFilePath } from "../modules/tenants/tenants.service";

async function run() {
  const tenantId = "turbonetwork";
  const files = [
    "inventory_fiber_spools.json",
    "inventory_serial_traceability.json",
    "inventory_cycle_counts.json",
    "inventory_tool_loans.json",
    "inventory_quote_comparisons.json",
  ];
  const backups = new Map<string, string | null>();
  for (const f of files) {
    const p = getTenantFilePath(tenantId, f);
    backups.set(p, fs.existsSync(p) ? fs.readFileSync(p, "utf-8") : null);
  }

  try {
    console.log("🧪 [Phase 5 Test] 1. Bobinas de fibra drop/troncal...");
    const spool = createFiberSpool(tenantId, { lotCode: "DROP-2026-A", cableType: "drop_1f", initialMeters: 1000, assignedCrew: "Cuadrilla 1" });
    const after = consumeFiberSpool(tenantId, spool.id, { orderId: "ORD-1", technicianName: "Carlos", usedMeters: 820, wasteMeters: 50 });
    assert.equal(after?.remainingMeters, 130);
    assert.equal(after?.status, "low");
    console.log("   ✅ Bobinas OK (restante:", after?.remainingMeters, "m, estado:", after?.status + ")");

    console.log("🧪 [Phase 5 Test] 2. Trazabilidad Serie/MAC end-to-end...");
    registerOrTransitionAsset(tenantId, { serial: "ZTEG99887766", mac: "AA:BB:CC:DD:EE:FF", productName: "ONT ZTE F660", stage: "purchase", actor: "Compras" });
    registerOrTransitionAsset(tenantId, { serial: "ZTEG99887766", stage: "warehouse", holder: "Almacén Central", actor: "Almacén" });
    registerOrTransitionAsset(tenantId, { serial: "ZTEG99887766", stage: "customer", holder: "Cliente Juan", customerId: 10, actor: "Carlos" });
    const trace = findAssetTraceability(tenantId, "AA:BB:CC:DD:EE:FF");
    assert.equal(trace?.currentStage, "customer");
    assert.equal(trace?.history.length, 3);
    console.log("   ✅ Trazabilidad Serie/MAC OK (3 etapas registradas)");

    console.log("🧪 [Phase 5 Test] 3. Stock mínimo inteligente y Conteo Cíclico QR...");
    const reorder = computeSmartReorderSuggestions(tenantId, 30);
    assert.equal(typeof reorder.totalProductsEvaluated, "number");
    const cc = createCycleCountSession(tenantId, "Conteo Test", "Almacenero");
    recordCycleCountScan(tenantId, cc.id, "SKU-TEST-1", 12);
    const closed = closeCycleCountSession(tenantId, cc.id);
    assert.equal(closed?.status, "closed");
    assert.equal(closed?.summary?.totalItemsCounted, 1);
    console.log("   ✅ Reorder inteligente y Conteo Cíclico QR OK");

    console.log("🧪 [Phase 5 Test] 4. Kardex Valorizado (FIFO vs Promedio Ponderado)...");
    const movs = [
      { date: "2026-11-01T10:00:00Z", type: "IN" as const, quantity: 10, unitCost: 100, reference: "OC-1" },
      { date: "2026-11-05T10:00:00Z", type: "IN" as const, quantity: 10, unitCost: 140, reference: "OC-2" },
      { date: "2026-11-10T10:00:00Z", type: "OUT" as const, quantity: 12, unitCost: 0, reference: "SAL-1" },
    ];
    const fifo = generateValuatedKardex(tenantId, "ONT-1", "FIFO", movs);
    const avg = generateValuatedKardex(tenantId, "ONT-1", "WEIGHTED_AVG", movs);
    assert.equal(fifo.finalQty, 8);
    assert.equal(fifo.finalValue, 1120); // 8 * 140
    assert.equal(avg.finalValue, 960);   // 8 * 120
    console.log("   ✅ Kardex Valorizado OK (FIFO:", fifo.finalValue, "| Promedio:", avg.finalValue + ")");

    console.log("🧪 [Phase 5 Test] 5. Préstamo de herramientas con firma y Comparador 2FA...");
    const loan = checkoutCriticalTool(tenantId, {
      toolName: "Fusionadora Fujikura 90S",
      toolSerial: "FUJ-001",
      category: "fusionadora",
      technicianId: "41657725",
      technicianName: "Carlos",
      checkoutSignatureDataUrl: "data:image/png;base64,iVBORw0KGgo=",
      dueReturnDate: "2026-12-05",
    });
    const ret = returnCriticalTool(tenantId, loan.id, { condition: "ok", notes: "Limpia y calibrada" });
    assert.equal(ret?.status, "returned");

    const qc = createQuoteComparison(tenantId, "Compra 50 ONTs", [
      { supplierName: "Proveedor A", totalAmount: 4500, deliveryDays: 3, warrantyMonths: 12 },
      { supplierName: "Proveedor B", totalAmount: 4900, deliveryDays: 1, warrantyMonths: 24 },
    ]);
    assert.equal(qc.requires2FA, true);
    assert.throws(() => approveQuoteComparison(tenantId, qc.id, { supplierName: "Proveedor A", approvedBy: "Admin" }));
    const app = approveQuoteComparison(tenantId, qc.id, { supplierName: "Proveedor A", totpCode: "123456", approvedBy: "Admin" });
    assert.equal(app?.status, "approved");
    console.log("   ✅ Herramientas con firma y Comparador 2FA OK");

    console.log("🎉 Todas las pruebas de Fase 5 pasaron correctamente.");
  } finally {
    for (const [p, content] of backups.entries()) {
      if (content !== null) fs.writeFileSync(p, content, "utf-8");
      else if (fs.existsSync(p)) fs.unlinkSync(p);
    }
  }
  process.exit(0);
}

run().catch((err) => {
  console.error("❌ Error en pruebas Fase 5:", err);
  process.exit(1);
});
