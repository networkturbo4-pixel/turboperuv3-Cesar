import assert from "assert";
import fs from "fs";
import path from "path";
import {
  createPreorder,
  approvePreorder,
  startExecution,
  recordCableRun,
  updateMaterialConsumption,
  addFieldExpense,
  addLaborLog,
  addSitePhotoEvidence,
  liquidateOrder,
  getExpansionOrderById,
  getOperationsDashboardMetrics,
  resolveOperationsMediaFile,
} from "../modules/operations/operations.service";
import { createFiberSpool, listFiberSpools } from "../modules/inventory/inventory-advanced.service";

// 1x1 PNG mínimo válido en Base64 para pruebas de evidencia fotográfica
const TINY_PNG_DATA_URL =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII=";

const TEST_TENANT = `test_ops_exp_${Date.now()}`;

async function run() {
  console.log("🧪 Iniciando pruebas del Módulo de Operaciones (Expansión de Red con Evidencia)...");

  try {
    // 0. Crear una bobina real en inventario para validar descuento automático
    const spool = createFiberSpool(TEST_TENANT, {
      lotCode: "BOB-ADSS-TEST-01",
      cableType: "adss_12f",
      initialMeters: 2000,
      assignedCrew: "Cuadrilla Alfa",
    });
    assert.strictEqual(spool.remainingMeters, 2000);

    // 1. Crear Preorden de Expansión
    const pre = createPreorder(
      TEST_TENANT,
      {
        title: "Expansión Sector Sur - Troncal ADSS 12H",
        zone: "Urb. San Isidro Sur",
        cableType: "adss_12f",
        plannedCableMeters: 500,
        estimatedCableUnitCost: 1.5,
        plannedNapsCount: 4,
        plannedPolesCount: 10,
        plannedOtherBudget: 200,
        varianceThresholdPct: 15,
        routeWaypoints: [
          { lat: -12.096, lng: -77.036, label: "Mufa Troncal" },
          { lat: -12.100, lng: -77.036, label: "NAP-04" },
        ],
        materials: [
          { name: "Caja NAP 16P c/ Splitter 1x8", unit: "und", unitCost: 100, plannedQty: 4 },
          { name: "Herraje Retención ADSS", unit: "und", unitCost: 15, plannedQty: 10 },
        ],
      },
      "Ing. Planificación"
    );

    assert.strictEqual(pre.status, "preorder");
    assert.ok(pre.code.startsWith("EXP-"));
    assert.ok(pre.routeMapMeters > 400, "Debe calcular distancia de mapa con Haversine");
    // Presupuesto plan: 500*1.5 (750) + 4*100 (400) + 10*15 (150) + 200 = 1500
    assert.strictEqual(pre.audit.plannedTotalBudget, 1500);
    console.log("✅ 1. Preorden creada y presupuesto planificado calculado correctamente:", pre.code);

    // 2. Aprobar preorden e iniciar ejecución
    const approved = approvePreorder(
      TEST_TENANT,
      pre.id,
      { approvalNotes: "Aprobado por Gerencia Técnica", assignedCrew: "Cuadrilla Alfa" },
      "Gerente Operaciones"
    );
    assert.strictEqual(approved.status, "approved");

    const started = startExecution(
      TEST_TENANT,
      pre.id,
      { assignedCrew: "Cuadrilla Alfa", assignedLead: "Carlos Quispe", autoDispatchPlannedMaterials: true },
      "Despacho"
    );
    assert.strictEqual(started.status, "in_execution");
    assert.strictEqual(started.materials[0].dispatchedQty, 4);
    console.log("✅ 2. Aprobación y paso a ejecución con despacho inicial OK");

    // 3. Registrar Tramo 1 con fotos de chaqueta inicio/fin (1000m -> 1300m = 300m + 10m merma)
    const afterRun1 = recordCableRun(
      TEST_TENANT,
      pre.id,
      {
        spoolId: spool.id,
        spoolLotCode: "BOB-ADSS-TEST-01",
        segmentLabel: "Troncal P01 -> NAP-02",
        startMeterMark: 1000,
        endMeterMark: 1300,
        wasteMeters: 10,
        startPhotoDataUrl: TINY_PNG_DATA_URL,
        endPhotoDataUrl: TINY_PNG_DATA_URL,
        startGps: { lat: -12.096, lng: -77.036 },
        endGps: { lat: -12.098, lng: -77.036 },
      },
      "Carlos Quispe"
    );
    assert.strictEqual(afterRun1.cableRuns.length, 1);
    assert.strictEqual(afterRun1.cableRuns[0].calculatedMeters, 300);
    assert.strictEqual(afterRun1.cableRuns[0].hasContinuityAlert, false);
    assert.ok(afterRun1.cableRuns[0].startPhotoUrl.startsWith("/api/operations/media/"));
    const mediaFile = path.basename(afterRun1.cableRuns[0].startPhotoUrl);
    assert.ok(resolveOperationsMediaFile(mediaFile), "La foto externalizada debe existir en disco");

    // Verificar descuento automático en inventario de bobinas
    const updatedSpool = listFiberSpools(TEST_TENANT).find((s) => s.id === spool.id)!;
    assert.strictEqual(updatedSpool.consumedMeters, 300);
    assert.strictEqual(updatedSpool.wasteMeters, 10);
    assert.strictEqual(updatedSpool.remainingMeters, 1690);
    console.log("✅ 3. Tramo 1 registrado con fotos en disco y descuento automático de bobina (1690m restantes)");

    // 4. Registrar Tramo 2 con SALTO DE SECUENCIA (anterior terminó en 1300m, ahora inicia en 1350m -> brecha 50m)
    const afterRun2 = recordCableRun(
      TEST_TENANT,
      pre.id,
      {
        spoolId: spool.id,
        spoolLotCode: "BOB-ADSS-TEST-01",
        segmentLabel: "NAP-02 -> NAP-04",
        startMeterMark: 1350,
        endMeterMark: 1550,
        wasteMeters: 5,
        startPhotoDataUrl: TINY_PNG_DATA_URL,
        endPhotoDataUrl: TINY_PNG_DATA_URL,
      },
      "Carlos Quispe"
    );
    assert.strictEqual(afterRun2.cableRuns[0].hasContinuityAlert, true);
    assert.strictEqual(afterRun2.cableRuns[0].continuityGapMeters, 50);
    assert.strictEqual(afterRun2.status, "pending_audit");
    assert.ok(
      afterRun2.audit.alerts.some((a) => a.code === "SPOOL_CONTINUITY_GAP"),
      "Debe disparar alerta crítica de salto de continuidad en bobina"
    );
    console.log("✅ 4. Detección automática de salto de secuencia en bobina (50m) -> estado pending_audit OK");

    // 5. Devolución de sobrante de material, gasto con boleta, mano de obra y foto de NAP con OPM
    const matNap = afterRun2.materials[0];
    updateMaterialConsumption(
      TEST_TENANT,
      pre.id,
      { materialId: matNap.id, dispatchedQty: 4, returnedQty: 1, notes: "Se devolvió 1 NAP a almacén" },
      "Almacén"
    );
    addFieldExpense(
      TEST_TENANT,
      pre.id,
      {
        category: "ferreteria",
        description: "Cinta bandit y hebillas de acero",
        amount: 45.5,
        receiptNumber: "B001-004512",
        receiptPhotoDataUrl: TINY_PNG_DATA_URL,
      },
      "Carlos Quispe"
    );
    addLaborLog(
      TEST_TENANT,
      pre.id,
      { technicianName: "Cuadrilla Alfa", mode: "hourly", quantity: 6, rate: 30, notes: "Tendido y fusión" },
      "Supervisor"
    );
    addSitePhotoEvidence(
      TEST_TENANT,
      pre.id,
      {
        category: "power_meter",
        label: "Lectura OPM en NAP-04",
        photoDataUrl: TINY_PNG_DATA_URL,
        opticalPowerDbm: -17.8,
        lat: -12.100,
        lng: -77.036,
      },
      "Carlos Quispe"
    );

    const beforeLiq = getExpansionOrderById(TEST_TENANT, pre.id)!;
    // Cable real: (300+10 + 200+5) = 515m -> costo 515 * 1.5 = 772.5
    // Materiales: 3*100 (300) + 10*15 (150) = 450
    // Mano de obra: 6*30 = 180
    // Gastos: 45.5
    // Total real: 772.5 + 450 + 180 + 45.5 = 1448.0
    assert.strictEqual(beforeLiq.audit.totalCableDispatchedMeters, 515);
    assert.strictEqual(beforeLiq.audit.actualTotalCost, 1448);
    console.log("✅ 5. Conciliación financiera y de materiales exacta (Real S/ 1448.00 vs Plan S/ 1500.00)");

    // 6. Bloqueo de liquidación sin justificación de supervisor ante alerta crítica
    let blocked = false;
    try {
      liquidateOrder(TEST_TENANT, pre.id, { liquidationNotes: "Cierre normal" }, "Supervisor");
    } catch {
      blocked = true;
    }
    assert.strictEqual(blocked, true, "Debe bloquear liquidación si hay alerta crítica sin justificación");

    // Liquidar con justificación de supervisor
    const liquidated = liquidateOrder(
      TEST_TENANT,
      pre.id,
      {
        liquidationNotes: "Obra verificada en campo",
        supervisorOverrideReason: "Los 50m intermedios fueron usados en reparación de emergencia Ticket #402",
      },
      "Jefe Operaciones"
    );
    assert.strictEqual(liquidated.status, "liquidated");
    const metrics = getOperationsDashboardMetrics(TEST_TENANT);
    assert.strictEqual(metrics.byStatus.liquidated, 1);
    console.log("✅ 6. Candado de auditoría y liquidación final con justificación OK");

    console.log("🎉 Todas las pruebas del Módulo de Operaciones pasaron con éxito!");
  } finally {
    // Limpiar carpeta del tenant temporal de prueba y media de prueba
    const tenantDir = path.resolve(process.cwd(), "data", "tenants", TEST_TENANT);
    if (fs.existsSync(tenantDir)) {
      fs.rmSync(tenantDir, { recursive: true, force: true });
    }
    const opsMediaDir = path.resolve(process.cwd(), "data", "uploads", "operations");
    if (fs.existsSync(opsMediaDir)) {
      for (const f of fs.readdirSync(opsMediaDir)) {
        if (f.includes("0ef5a795")) {
          try { fs.unlinkSync(path.join(opsMediaDir, f)); } catch {}
        }
      }
    }
  }
}

run().catch((err) => {
  console.error("❌ Error en pruebas de operaciones:", err);
  process.exit(1);
});
