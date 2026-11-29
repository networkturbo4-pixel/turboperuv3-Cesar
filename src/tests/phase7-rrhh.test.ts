import assert from "node:assert/strict";
import fs from "fs";
import path from "path";
import {
  recordMobileAttendance,
  computeMonthlyAttendanceSummary,
  generatePeruPayslip,
  signPayslip,
  createLeaveRequest,
  reviewLeaveRequest,
  assignRotatingShift,
  checkShiftCoverageGaps,
  addEmployeeDossierDoc,
  listEmployeeDossier,
  createEmployeeDeduction,
  submitFieldExpense,
  reviewFieldExpense,
  calculateMonthlyPerformanceScore,
  createEmployeeProcess,
  toggleEmployeeProcessTask,
} from "../modules/rrhh/rrhh-advanced.service";
import { getTenantFilePath } from "../modules/tenants/tenants.service";

async function run() {
  const tenantId = "turbonetwork";
  const files = [
    getTenantFilePath(tenantId, "rrhh_mobile_attendance.json"),
    getTenantFilePath(tenantId, "rrhh_payslips.json"),
    getTenantFilePath(tenantId, "rrhh_leaves.json"),
    getTenantFilePath(tenantId, "rrhh_shifts_24x7.json"),
    getTenantFilePath(tenantId, "rrhh_dossier_docs.json"),
    getTenantFilePath(tenantId, "rrhh_deductions_loans.json"),
    getTenantFilePath(tenantId, "rrhh_field_expenses.json"),
    getTenantFilePath(tenantId, "rrhh_onboarding_offboarding.json"),
    path.resolve(process.cwd(), "data", "attendance.json"),
  ];
  const backups = new Map<string, string | null>();
  for (const p of files) {
    backups.set(p, fs.existsSync(p) ? fs.readFileSync(p, "utf-8") : null);
  }

  try {
    console.log("🧪 [Phase 7 Test] 1. Asistencia móvil con foto + GPS...");
    const mob = recordMobileAttendance(tenantId, {
      employeeDni: "41657725",
      employeeName: "Cesar Técnico",
      eventType: "check_in",
      lat: -12.0464,
      lng: -77.0428,
      photoDataUrl: "data:image/jpeg;base64,abc123",
      officeLat: -12.0465,
      officeLng: -77.0429,
    });
    assert.equal(mob.withinOfficeGeofence, true);
    console.log("   ✅ Asistencia móvil GPS OK (distancia:", mob.distanceMeters, "m)");

    console.log("🧪 [Phase 7 Test] 2. Horas extras 25%/35%, tardanzas, faltas y feriados Perú...");
    const attSum = computeMonthlyAttendanceSummary({
      employeeDni: "41657725",
      month: "2026-07",
      baseSalary: 2400,
      dailyRecords: [
        { date: "2026-07-02", workedHours: 11, lateMinutes: 15 }, // 2h @25%, 1h @35%
        { date: "2026-07-28", workedHours: 8 }, // Feriado Fiestas Patrias
        { date: "2026-07-10", workedHours: 0, absent: true },
      ],
    });
    assert.equal(attSum.overtime25Hours, 2);
    assert.equal(attSum.overtime35Hours, 1);
    assert.equal(attSum.holidayWorkedHours, 8);
    assert.equal(attSum.absentDays, 1);
    console.log("   ✅ Horas extras y feriados Perú OK (HE25:", attSum.overtime25Amount, "| HE35:", attSum.overtime35Amount + ")");

    console.log("🧪 [Phase 7 Test] 3. Planilla Perú (AFP/ONP, EsSalud, Asig. Familiar, Grati, CTS, Firma)...");
    const slip = generatePeruPayslip(tenantId, {
      employeeDni: "41657725",
      employeeName: "Cesar Técnico",
      period: "2026-07",
      baseSalary: 2400,
      hasFamilyAllowance: true,
      pensionSystem: "ONP",
      overtime25Amount: attSum.overtime25Amount,
      overtime35Amount: attSum.overtime35Amount,
      includeGratification: true,
      includeCts: true,
    });
    assert.equal(slip.earnings.familyAllowance, 113);
    assert.ok(slip.earnings.gratification > 2400);
    assert.ok(slip.employerContributions.essalud9 > 200);
    assert.ok(slip.employerContributions.ctsDeposit > 1000);
    const signed = signPayslip(tenantId, slip.id, "data:image/png;base64,sig");
    assert.equal(signed?.signed, true);
    console.log("   ✅ Planilla Perú y boleta firmada OK (neto:", slip.netPay, "| EsSalud:", slip.employerContributions.essalud9 + ")");

    console.log("🧪 [Phase 7 Test] 4. Vacaciones, Turnos 24x7, Legajo, Préstamos y Viáticos...");
    const lv = createLeaveRequest(tenantId, { employeeDni: "41657725", employeeName: "Cesar", leaveType: "vacaciones", startDate: "2026-12-10", endDate: "2026-12-17", days: 7 });
    assert.equal(reviewLeaveRequest(tenantId, lv.id, "approved", "Gerente")?.status, "approved");

    assignRotatingShift(tenantId, { date: "2026-12-01", area: "noc", slot: "morning_07_15", employeeDni: "41657725", employeeName: "Cesar" });
    const cov = checkShiftCoverageGaps(tenantId, "2026-12-01", "noc");
    assert.equal(cov.hasGap, true);
    assert.equal(cov.missingSlots.length, 2);

    const soonDate = new Date(Date.now() + 10 * 86400000).toISOString().slice(0, 10);
    addEmployeeDossierDoc(tenantId, { employeeDni: "41657725", employeeName: "Cesar", docType: "sctr", expiresAt: soonDate });
    assert.equal(listEmployeeDossier(tenantId, "41657725").expiringSoonCount, 1);

    const ded = createEmployeeDeduction(tenantId, { employeeDni: "41657725", employeeName: "Cesar", kind: "prestamo", totalAmount: 600, installments: 3, reason: "Préstamo interno" });
    assert.equal(ded.monthlyInstallment, 200);

    const exp = submitFieldExpense(tenantId, { employeeDni: "41657725", employeeName: "Cesar", category: "peaje", amount: 18.5, notes: "Peaje Evitamiento" });
    assert.equal(reviewFieldExpense(tenantId, exp.id, "approved", "Contabilidad")?.status, "approved");
    console.log("   ✅ Vacaciones, Turnos 24x7, Legajo, Préstamos y Viáticos OK");

    console.log("🧪 [Phase 7 Test] 5. Desempeño Mensual y Onboarding/Offboarding...");
    const perf = calculateMonthlyPerformanceScore({
      employeeDni: "41657725",
      employeeName: "Cesar",
      period: "2026-11",
      punctualityPercent: 96,
      ordersCompleted: 42,
      ordersTarget: 40,
      avgCsat: 4.8,
      checklistCompliancePercent: 95,
    });
    assert.equal(perf.rating, "Sobresaliente");

    const proc = createEmployeeProcess(tenantId, { employeeDni: "41657725", employeeName: "Cesar", processType: "onboarding" });
    let lastProc = proc;
    for (const t of proc.tasks) {
      lastProc = toggleEmployeeProcessTask(tenantId, proc.id, t.key, true, "RRHH")!;
    }
    assert.equal(lastProc.status, "completed");
    console.log("   ✅ Desempeño (", perf.totalScore, perf.rating, ") y Onboarding/Offboarding OK");

    console.log("🎉 Todas las pruebas de Fase 7 pasaron correctamente.");
  } finally {
    for (const [p, content] of backups.entries()) {
      try {
        if (content !== null) fs.writeFileSync(p, content, "utf-8");
        else if (fs.existsSync(p)) fs.unlinkSync(p);
      } catch {}
    }
  }
  process.exit(0);
}

run().catch((err) => {
  console.error("❌ Error en pruebas Fase 7:", err);
  process.exit(1);
});
