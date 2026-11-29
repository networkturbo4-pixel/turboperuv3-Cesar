import fs from "fs";
import path from "path";
import crypto from "crypto";
import { getTenantFilePath } from "../tenants/tenants.service";
import { calculateHaversineDistance } from "../maps/maps.service";

const DATA_DIR = path.resolve(process.cwd(), "data");
const ATTENDANCE_FILE = path.join(DATA_DIR, "attendance.json");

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

// Feriados nacionales fijos del Perú (MM-DD)
const PERU_FIXED_HOLIDAYS = new Set([
  "01-01", // Año Nuevo
  "05-01", // Día del Trabajo
  "06-07", // Batalla de Arica y Día de la Bandera
  "06-29", // San Pedro y San Pablo
  "07-23", // Día de la Fuerza Aérea
  "07-28", // Fiestas Patrias
  "07-29", // Fiestas Patrias
  "08-06", // Batalla de Junín
  "08-30", // Santa Rosa de Lima
  "10-08", // Combate de Angamos
  "11-01", // Todos los Santos
  "12-08", // Inmaculada Concepción
  "12-09", // Batalla de Ayacucho
  "12-25", // Navidad
]);

// ============================================================================
// 1. MARCACIÓN DE ASISTENCIA MÓVIL CON FOTO + GEOLOCALIZACIÓN
// ============================================================================
export interface MobileAttendanceRecord {
  id: string;
  tenantId: string;
  employeeDni: string;
  employeeName: string;
  eventType: "check_in" | "check_out" | "break_out" | "break_in";
  source: "mobile_gps";
  lat: number;
  lng: number;
  photoDataUrl: string;
  withinOfficeGeofence?: boolean;
  distanceMeters?: number;
  notes?: string;
  timestamp: string;
}

export function recordMobileAttendance(
  tenantId: string,
  input: {
    employeeDni: string;
    employeeName: string;
    eventType: MobileAttendanceRecord["eventType"];
    lat: number;
    lng: number;
    photoDataUrl: string;
    officeLat?: number;
    officeLng?: number;
    officeRadiusMeters?: number;
    notes?: string;
  }
): MobileAttendanceRecord {
  let distanceMeters: number | undefined;
  let withinOfficeGeofence: boolean | undefined;
  if (Number.isFinite(input.officeLat) && Number.isFinite(input.officeLng)) {
    distanceMeters = Math.round(
      calculateHaversineDistance([input.lat, input.lng], [input.officeLat!, input.officeLng!])
    );
    withinOfficeGeofence = distanceMeters <= (input.officeRadiusMeters ?? 250);
  }

  const record: MobileAttendanceRecord = {
    id: `mobatt_${crypto.randomUUID().slice(0, 10)}`,
    tenantId,
    employeeDni: input.employeeDni.trim(),
    employeeName: input.employeeName.trim(),
    eventType: input.eventType,
    source: "mobile_gps",
    lat: input.lat,
    lng: input.lng,
    photoDataUrl: input.photoDataUrl,
    withinOfficeGeofence,
    distanceMeters,
    notes: input.notes || "",
    timestamp: new Date().toISOString(),
  };

  // Guardar en registro móvil del tenant y unificar con data/attendance.json (ZKTeco)
  const tenantFile = getTenantFilePath(tenantId, "rrhh_mobile_attendance.json");
  const list = readJson<MobileAttendanceRecord[]>(tenantFile, []);
  list.unshift(record);
  writeJson(tenantFile, list.slice(0, 2000));

  try {
    const globalAtt = readJson<any[]>(ATTENDANCE_FILE, []);
    globalAtt.unshift({
      id: record.id,
      tenantId,
      dni: record.employeeDni,
      employeeName: record.employeeName,
      type: record.eventType,
      source: "mobile_gps",
      lat: record.lat,
      lng: record.lng,
      timestamp: record.timestamp,
      date: record.timestamp.slice(0, 10),
    });
    writeJson(ATTENDANCE_FILE, globalAtt.slice(0, 5000));
  } catch {}

  return record;
}

// ============================================================================
// 2. CÁLCULO AUTOMÁTICO DE HORAS EXTRAS (25%/35%), TARDANZAS, FALTAS Y FERIADOS
// ============================================================================
export interface DailyAttendanceInput {
  date: string; // YYYY-MM-DD
  workedHours: number;
  lateMinutes?: number;
  absent?: boolean;
  isHoliday?: boolean;
}

export function computeMonthlyAttendanceSummary(params: {
  employeeDni: string;
  month: string; // YYYY-MM
  baseSalary: number;
  dailyRecords: DailyAttendanceInput[];
  standardDailyHours?: number;
}) {
  const stdHours = params.standardDailyHours ?? 8;
  const hourlyRate = params.baseSalary / 30 / stdHours;

  let overtime25Hours = 0;
  let overtime35Hours = 0;
  let holidayWorkedHours = 0;
  let totalLateMinutes = 0;
  let absentDays = 0;

  for (const d of params.dailyRecords) {
    if (d.absent) {
      absentDays++;
      continue;
    }
    totalLateMinutes += Math.max(0, Number(d.lateMinutes || 0));
    const mmdd = d.date.slice(5, 10);
    const isHoliday = d.isHoliday ?? PERU_FIXED_HOLIDAYS.has(mmdd);
    if (isHoliday && d.workedHours > 0) {
      holidayWorkedHours += d.workedHours;
    }
    const extra = Math.max(0, d.workedHours - stdHours);
    if (extra > 0) {
      const first2 = Math.min(2, extra);
      const rest = Math.max(0, extra - 2);
      overtime25Hours += first2;
      overtime35Hours += rest;
    }
  }

  const overtime25Amount = Number((overtime25Hours * hourlyRate * 1.25).toFixed(2));
  const overtime35Amount = Number((overtime35Hours * hourlyRate * 1.35).toFixed(2));
  const holidayBonusAmount = Number((holidayWorkedHours * hourlyRate * 2.0).toFixed(2)); // Sobretasa feriado Perú
  const tardinessDiscount = Number(((totalLateMinutes / 60) * hourlyRate).toFixed(2));
  const absenceDiscount = Number((absentDays * (params.baseSalary / 30)).toFixed(2));

  return {
    employeeDni: params.employeeDni,
    month: params.month,
    hourlyRate: Number(hourlyRate.toFixed(2)),
    overtime25Hours: Number(overtime25Hours.toFixed(2)),
    overtime35Hours: Number(overtime35Hours.toFixed(2)),
    holidayWorkedHours: Number(holidayWorkedHours.toFixed(2)),
    totalLateMinutes,
    absentDays,
    overtime25Amount,
    overtime35Amount,
    holidayBonusAmount,
    tardinessDiscount,
    absenceDiscount,
  };
}

// ============================================================================
// 3. MÓDULO DE PLANILLA PERÚ (AFP/ONP, ESSALUD, ASIG. FAMILIAR, GRATI, CTS, BOLETA FIRMADA)
// ============================================================================
export interface PeruPayrollInput {
  employeeDni: string;
  employeeName: string;
  period: string; // YYYY-MM
  baseSalary: number;
  hasFamilyAllowance: boolean; // 10% RMV (S/ 113.00 sobre RMV S/ 1,130)
  pensionSystem: "ONP" | "AFP_INTEGRA" | "AFP_PRIMA" | "AFP_PROFUTURO" | "AFP_HABITAT";
  overtime25Amount?: number;
  overtime35Amount?: number;
  holidayBonusAmount?: number;
  commissionsOrBonuses?: number;
  tardinessDiscount?: number;
  absenceDiscount?: number;
  otherDeductions?: number; // adelantos, préstamos, pérdida de herramienta
  includeGratification?: boolean; // Julio / Diciembre
  includeCts?: boolean; // Mayo / Noviembre
}

export interface PayslipRecord {
  id: string;
  tenantId: string;
  employeeDni: string;
  employeeName: string;
  period: string;
  earnings: {
    baseSalary: number;
    familyAllowance: number;
    overtimeTotal: number;
    holidayBonus: number;
    commissionsOrBonuses: number;
    gratification: number;
    extraordinaryBonus9: number;
    grossTotal: number;
  };
  deductions: {
    pensionSystem: string;
    pensionAmount: number;
    tardinessAndAbsences: number;
    loansAndOther: number;
    totalDeductions: number;
  };
  employerContributions: {
    essalud9: number;
    ctsDeposit: number;
  };
  netPay: number;
  signed: boolean;
  signedAt?: string;
  signatureDataUrl?: string;
  createdAt: string;
}

const RMV_PERU = 1130; // Remuneración Mínima Vital Perú vigente

export function generatePeruPayslip(tenantId: string, input: PeruPayrollInput): PayslipRecord {
  const familyAllowance = input.hasFamilyAllowance ? Number((RMV_PERU * 0.1).toFixed(2)) : 0;
  const overtimeTotal = Number(((input.overtime25Amount || 0) + (input.overtime35Amount || 0)).toFixed(2));
  const holidayBonus = Number((input.holidayBonusAmount || 0).toFixed(2));
  const commissionsOrBonuses = Number((input.commissionsOrBonuses || 0).toFixed(2));

  const computableBase = Number((input.baseSalary + familyAllowance).toFixed(2));
  const gratification = input.includeGratification ? computableBase : 0;
  const extraordinaryBonus9 = input.includeGratification ? Number((gratification * 0.09).toFixed(2)) : 0;

  const taxableGross = Number(
    (input.baseSalary + familyAllowance + overtimeTotal + holidayBonus + commissionsOrBonuses).toFixed(2)
  );
  const grossTotal = Number((taxableGross + gratification + extraordinaryBonus9).toFixed(2));

  // Descuento pensionario Perú
  const pensionRate =
    input.pensionSystem === "ONP"
      ? 0.13
      : input.pensionSystem === "AFP_INTEGRA"
      ? 0.117
      : input.pensionSystem === "AFP_PRIMA"
      ? 0.1188
      : input.pensionSystem === "AFP_PROFUTURO"
      ? 0.1195
      : 0.1175;
  const pensionAmount = Number((taxableGross * pensionRate).toFixed(2));

  const tardinessAndAbsences = Number(
    ((input.tardinessDiscount || 0) + (input.absenceDiscount || 0)).toFixed(2)
  );
  const loansAndOther = Number((input.otherDeductions || 0).toFixed(2));
  const totalDeductions = Number((pensionAmount + tardinessAndAbsences + loansAndOther).toFixed(2));

  const netPay = Math.max(0, Number((grossTotal - totalDeductions).toFixed(2)));
  const essalud9 = Number((Math.max(RMV_PERU, taxableGross) * 0.09).toFixed(2));
  // CTS semestral aproximada: (remuneración computable + 1/6 grati) / 2
  const ctsDeposit = input.includeCts ? Number((((computableBase + computableBase / 6) / 2)).toFixed(2)) : 0;

  const rec: PayslipRecord = {
    id: `pay_${input.period.replace("-", "")}_${input.employeeDni}_${crypto.randomUUID().slice(0, 6)}`,
    tenantId,
    employeeDni: input.employeeDni,
    employeeName: input.employeeName,
    period: input.period,
    earnings: {
      baseSalary: input.baseSalary,
      familyAllowance,
      overtimeTotal,
      holidayBonus,
      commissionsOrBonuses,
      gratification,
      extraordinaryBonus9,
      grossTotal,
    },
    deductions: {
      pensionSystem: input.pensionSystem,
      pensionAmount,
      tardinessAndAbsences,
      loansAndOther,
      totalDeductions,
    },
    employerContributions: {
      essalud9,
      ctsDeposit,
    },
    netPay,
    signed: false,
    createdAt: new Date().toISOString(),
  };

  const file = getTenantFilePath(tenantId, "rrhh_payslips.json");
  const list = readJson<PayslipRecord[]>(file, []);
  list.unshift(rec);
  writeJson(file, list.slice(0, 2000));
  return rec;
}

export function signPayslip(tenantId: string, payslipId: string, signatureDataUrl: string): PayslipRecord | null {
  const file = getTenantFilePath(tenantId, "rrhh_payslips.json");
  const list = readJson<PayslipRecord[]>(file, []);
  const found = list.find((p) => p.id === payslipId);
  if (!found) return null;
  found.signed = true;
  found.signedAt = new Date().toISOString();
  found.signatureDataUrl = signatureDataUrl;
  writeJson(file, list);
  return found;
}

export function listPayslips(tenantId: string, period?: string): PayslipRecord[] {
  const list = readJson<PayslipRecord[]>(getTenantFilePath(tenantId, "rrhh_payslips.json"), []);
  return period ? list.filter((p) => p.period === period) : list;
}

// ============================================================================
// 4. VACACIONES, PERMISOS, DESCANSOS MÉDICOS Y LICENCIAS
// ============================================================================
export interface LeaveRequestRecord {
  id: string;
  employeeDni: string;
  employeeName: string;
  leaveType: "vacaciones" | "permiso" | "descanso_medico" | "licencia_paternidad" | "licencia_sin_goce";
  startDate: string;
  endDate: string;
  days: number;
  reason?: string;
  attachmentUrl?: string;
  status: "pending" | "approved" | "rejected";
  reviewedBy?: string;
  reviewedAt?: string;
  createdAt: string;
}

export function createLeaveRequest(
  tenantId: string,
  input: Omit<LeaveRequestRecord, "id" | "status" | "createdAt">
): LeaveRequestRecord {
  const file = getTenantFilePath(tenantId, "rrhh_leaves.json");
  const list = readJson<LeaveRequestRecord[]>(file, []);
  const rec: LeaveRequestRecord = {
    id: `lv_${crypto.randomUUID().slice(0, 10)}`,
    ...input,
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  list.unshift(rec);
  writeJson(file, list);
  return rec;
}

export function reviewLeaveRequest(
  tenantId: string,
  id: string,
  status: "approved" | "rejected",
  reviewedBy: string
): LeaveRequestRecord | null {
  const file = getTenantFilePath(tenantId, "rrhh_leaves.json");
  const list = readJson<LeaveRequestRecord[]>(file, []);
  const found = list.find((l) => l.id === id);
  if (!found) return null;
  found.status = status;
  found.reviewedBy = reviewedBy;
  found.reviewedAt = new Date().toISOString();
  writeJson(file, list);
  return found;
}

export function listLeaveRequests(tenantId: string): LeaveRequestRecord[] {
  return readJson<LeaveRequestRecord[]>(getTenantFilePath(tenantId, "rrhh_leaves.json"), []);
}

// ============================================================================
// 5. TURNOS ROTATIVOS Y GUARDIAS 24x7 (NOC / SOPORTE)
// ============================================================================
export interface RotatingShiftRecord {
  id: string;
  date: string; // YYYY-MM-DD
  area: "noc" | "soporte" | "campo";
  slot: "morning_07_15" | "afternoon_15_23" | "night_23_07" | "weekend_guard";
  employeeDni: string;
  employeeName: string;
  replacementDni?: string;
  replacementName?: string;
  createdAt: string;
}

export function assignRotatingShift(
  tenantId: string,
  input: Omit<RotatingShiftRecord, "id" | "createdAt">
): RotatingShiftRecord {
  const file = getTenantFilePath(tenantId, "rrhh_shifts_24x7.json");
  const list = readJson<RotatingShiftRecord[]>(file, []);
  const rec: RotatingShiftRecord = {
    id: `shf_${crypto.randomUUID().slice(0, 10)}`,
    ...input,
    createdAt: new Date().toISOString(),
  };
  list.unshift(rec);
  writeJson(file, list);
  return rec;
}

export function checkShiftCoverageGaps(tenantId: string, date: string, area: RotatingShiftRecord["area"] = "noc") {
  const list = readJson<RotatingShiftRecord[]>(getTenantFilePath(tenantId, "rrhh_shifts_24x7.json"), []);
  const dayShifts = list.filter((s) => s.date === date && s.area === area);
  const requiredSlots: RotatingShiftRecord["slot"][] = ["morning_07_15", "afternoon_15_23", "night_23_07"];
  const covered = new Set(dayShifts.map((s) => s.slot));
  const missingSlots = requiredSlots.filter((sl) => !covered.has(sl));
  return { date, area, coveredCount: covered.size, missingSlots, hasGap: missingSlots.length > 0, shifts: dayShifts };
}

// ============================================================================
// 6. LEGAJO DIGITAL COMPLETO DEL COLABORADOR + ALERTAS DE VENCIMIENTO
// ============================================================================
export interface EmployeeDossierDoc {
  id: string;
  employeeDni: string;
  employeeName: string;
  docType: "contrato" | "dni" | "antecedentes" | "licencia_conducir" | "sctr" | "emo" | "otro";
  documentNumber?: string;
  fileUrl?: string;
  expiresAt?: string | null; // YYYY-MM-DD
  uploadedAt: string;
}

export function addEmployeeDossierDoc(
  tenantId: string,
  input: Omit<EmployeeDossierDoc, "id" | "uploadedAt">
): EmployeeDossierDoc {
  const file = getTenantFilePath(tenantId, "rrhh_dossier_docs.json");
  const list = readJson<EmployeeDossierDoc[]>(file, []);
  const rec: EmployeeDossierDoc = {
    id: `leg_${crypto.randomUUID().slice(0, 10)}`,
    ...input,
    uploadedAt: new Date().toISOString(),
  };
  list.unshift(rec);
  writeJson(file, list);
  return rec;
}

export function listEmployeeDossier(tenantId: string, employeeDni?: string) {
  const list = readJson<EmployeeDossierDoc[]>(getTenantFilePath(tenantId, "rrhh_dossier_docs.json"), []);
  const filtered = employeeDni ? list.filter((d) => d.employeeDni === employeeDni) : list;
  const now = Date.now();
  const expiringSoon = filtered.filter((d) => {
    if (!d.expiresAt) return false;
    const diffDays = (new Date(d.expiresAt).getTime() - now) / 86400000;
    return diffDays <= 30;
  });
  return { docs: filtered, expiringSoonCount: expiringSoon.length, expiringSoon };
}

// ============================================================================
// 7. ADELANTOS DE SUELDO, PRÉSTAMOS INTERNOS Y DESCUENTOS AUTOMÁTICOS
// ============================================================================
export interface EmployeeDeductionRecord {
  id: string;
  employeeDni: string;
  employeeName: string;
  kind: "adelanto" | "prestamo" | "descuento_herramienta" | "otro";
  totalAmount: number;
  installments: number;
  monthlyInstallment: number;
  remainingAmount: number;
  reason: string;
  active: boolean;
  createdAt: string;
}

export function createEmployeeDeduction(
  tenantId: string,
  input: {
    employeeDni: string;
    employeeName: string;
    kind: EmployeeDeductionRecord["kind"];
    totalAmount: number;
    installments?: number;
    reason: string;
  }
): EmployeeDeductionRecord {
  const file = getTenantFilePath(tenantId, "rrhh_deductions_loans.json");
  const list = readJson<EmployeeDeductionRecord[]>(file, []);
  const inst = Math.max(1, Number(input.installments || 1));
  const rec: EmployeeDeductionRecord = {
    id: `ded_${crypto.randomUUID().slice(0, 10)}`,
    employeeDni: input.employeeDni,
    employeeName: input.employeeName,
    kind: input.kind,
    totalAmount: Number(input.totalAmount),
    installments: inst,
    monthlyInstallment: Number((input.totalAmount / inst).toFixed(2)),
    remainingAmount: Number(input.totalAmount),
    reason: input.reason,
    active: true,
    createdAt: new Date().toISOString(),
  };
  list.unshift(rec);
  writeJson(file, list);
  return rec;
}

export function listEmployeeDeductions(tenantId: string, employeeDni?: string): EmployeeDeductionRecord[] {
  const list = readJson<EmployeeDeductionRecord[]>(
    getTenantFilePath(tenantId, "rrhh_deductions_loans.json"),
    []
  );
  return employeeDni ? list.filter((d) => d.employeeDni === employeeDni) : list;
}

// ============================================================================
// 8. CONTROL DE VIÁTICOS Y RENDICIÓN DE GASTOS EN CAMPO
// ============================================================================
export interface FieldExpenseRecord {
  id: string;
  employeeDni: string;
  employeeName: string;
  category: "peaje" | "combustible" | "alimentacion" | "hospedaje" | "otro";
  amount: number;
  receiptPhotoUrl?: string;
  notes?: string;
  status: "pending" | "approved" | "rejected";
  approvedBy?: string;
  createdAt: string;
}

export function submitFieldExpense(
  tenantId: string,
  input: Omit<FieldExpenseRecord, "id" | "status" | "createdAt">
): FieldExpenseRecord {
  const file = getTenantFilePath(tenantId, "rrhh_field_expenses.json");
  const list = readJson<FieldExpenseRecord[]>(file, []);
  const rec: FieldExpenseRecord = {
    id: `exp_${crypto.randomUUID().slice(0, 10)}`,
    ...input,
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  list.unshift(rec);
  writeJson(file, list);
  return rec;
}

export function reviewFieldExpense(
  tenantId: string,
  id: string,
  status: "approved" | "rejected",
  approvedBy: string
): FieldExpenseRecord | null {
  const file = getTenantFilePath(tenantId, "rrhh_field_expenses.json");
  const list = readJson<FieldExpenseRecord[]>(file, []);
  const found = list.find((e) => e.id === id);
  if (!found) return null;
  found.status = status;
  found.approvedBy = approvedBy;
  writeJson(file, list);
  return found;
}

export function listFieldExpenses(tenantId: string): FieldExpenseRecord[] {
  return readJson<FieldExpenseRecord[]>(getTenantFilePath(tenantId, "rrhh_field_expenses.json"), []);
}

// ============================================================================
// 9. EVALUACIÓN DE DESEMPEÑO MENSUAL AUTOMÁTICA
// ============================================================================
export function calculateMonthlyPerformanceScore(input: {
  employeeDni: string;
  employeeName: string;
  period: string;
  punctualityPercent: number; // 0..100 (peso 30%)
  ordersCompleted: number;
  ordersTarget: number;       // (peso 35%)
  avgCsat: number;            // 1..5 (peso 20%)
  checklistCompliancePercent: number; // 0..100 (peso 15%)
}) {
  const pScore = Math.min(100, Math.max(0, input.punctualityPercent)) * 0.3;
  const oScore = Math.min(100, (input.ordersCompleted / Math.max(1, input.ordersTarget)) * 100) * 0.35;
  const cScore = Math.min(100, (Math.max(0, input.avgCsat) / 5) * 100) * 0.2;
  const chScore = Math.min(100, Math.max(0, input.checklistCompliancePercent)) * 0.15;

  const totalScore = Number((pScore + oScore + cScore + chScore).toFixed(1));
  const rating =
    totalScore >= 90
      ? "Sobresaliente"
      : totalScore >= 75
      ? "Bueno"
      : totalScore >= 60
      ? "Regular"
      : "Requiere Mejora";

  return {
    employeeDni: input.employeeDni,
    employeeName: input.employeeName,
    period: input.period,
    totalScore,
    rating,
    breakdown: {
      punctuality: Number(pScore.toFixed(1)),
      productivity: Number(oScore.toFixed(1)),
      csat: Number(cScore.toFixed(1)),
      checklist: Number(chScore.toFixed(1)),
    },
  };
}

// ============================================================================
// 10. ONBOARDING Y OFFBOARDING AUTOMATIZADO DE EMPLEADOS
// ============================================================================
export interface EmployeeLifecycleChecklist {
  id: string;
  employeeDni: string;
  employeeName: string;
  processType: "onboarding" | "offboarding";
  status: "in_progress" | "completed";
  tasks: Array<{
    key: string;
    label: string;
    done: boolean;
    doneBy?: string;
    doneAt?: string;
  }>;
  createdAt: string;
}

const DEFAULT_ONBOARDING_TASKS = [
  { key: "create_user_pin", label: "Crear usuario, rol RBAC y PIN de acceso" },
  { key: "enroll_zkteco", label: "Registrar huella/rostro en biométrico ZKTeco o GPS móvil" },
  { key: "deliver_epp_tools", label: "Entregar EPP, uniforme y herramientas con acta firmada" },
  { key: "upload_dossier", label: "Cargar legajo digital (contrato, DNI, SCTR, EMO)" },
];

const DEFAULT_OFFBOARDING_TASKS = [
  { key: "revoke_sessions", label: "Revocar sesiones activas, PIN y accesos de correo/sistema" },
  { key: "return_assets", label: "Recoger laptop, celular, herramientas y bobinas asignadas" },
  { key: "close_loans", label: "Liquidar adelantos, préstamos y descuentos pendientes" },
  { key: "final_settlement", label: "Generar liquidación de beneficios sociales (CTS/Vacaciones/Grati)" },
];

export function createEmployeeProcess(
  tenantId: string,
  input: { employeeDni: string; employeeName: string; processType: "onboarding" | "offboarding" }
): EmployeeLifecycleChecklist {
  const file = getTenantFilePath(tenantId, "rrhh_onboarding_offboarding.json");
  const list = readJson<EmployeeLifecycleChecklist[]>(file, []);
  const template = input.processType === "onboarding" ? DEFAULT_ONBOARDING_TASKS : DEFAULT_OFFBOARDING_TASKS;
  const rec: EmployeeLifecycleChecklist = {
    id: `proc_${crypto.randomUUID().slice(0, 10)}`,
    ...input,
    status: "in_progress",
    tasks: template.map((t) => ({ ...t, done: false })),
    createdAt: new Date().toISOString(),
  };
  list.unshift(rec);
  writeJson(file, list);
  return rec;
}

export function toggleEmployeeProcessTask(
  tenantId: string,
  processId: string,
  taskKey: string,
  done: boolean,
  actor: string
): EmployeeLifecycleChecklist | null {
  const file = getTenantFilePath(tenantId, "rrhh_onboarding_offboarding.json");
  const list = readJson<EmployeeLifecycleChecklist[]>(file, []);
  const proc = list.find((p) => p.id === processId);
  if (!proc) return null;
  const task = proc.tasks.find((t) => t.key === taskKey);
  if (!task) return null;
  task.done = done;
  task.doneBy = done ? actor : undefined;
  task.doneAt = done ? new Date().toISOString() : undefined;
  proc.status = proc.tasks.every((t) => t.done) ? "completed" : "in_progress";
  writeJson(file, list);
  return proc;
}

export function listEmployeeProcesses(tenantId: string): EmployeeLifecycleChecklist[] {
  return readJson<EmployeeLifecycleChecklist[]>(
    getTenantFilePath(tenantId, "rrhh_onboarding_offboarding.json"),
    []
  );
}
