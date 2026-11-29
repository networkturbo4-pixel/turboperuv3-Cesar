import { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import { resolveTenantId } from "../tenants/tenants.service";
import {
  recordMobileAttendance,
  computeMonthlyAttendanceSummary,
  generatePeruPayslip,
  signPayslip,
  listPayslips,
  createLeaveRequest,
  reviewLeaveRequest,
  listLeaveRequests,
  assignRotatingShift,
  checkShiftCoverageGaps,
  addEmployeeDossierDoc,
  listEmployeeDossier,
  createEmployeeDeduction,
  listEmployeeDeductions,
  submitFieldExpense,
  reviewFieldExpense,
  listFieldExpenses,
  calculateMonthlyPerformanceScore,
  createEmployeeProcess,
  toggleEmployeeProcessTask,
  listEmployeeProcesses,
} from "./rrhh-advanced.service";

const mobileAttSchema = z.object({
  employeeDni: z.string().min(6),
  employeeName: z.string().min(2),
  eventType: z.enum(["check_in", "check_out", "break_out", "break_in"]),
  lat: z.coerce.number().min(-90).max(90),
  lng: z.coerce.number().min(-180).max(180),
  photoDataUrl: z.string().min(10),
  officeLat: z.coerce.number().optional(),
  officeLng: z.coerce.number().optional(),
  officeRadiusMeters: z.coerce.number().optional(),
  notes: z.string().optional(),
});

const payrollSchema = z.object({
  employeeDni: z.string().min(6),
  employeeName: z.string().min(2),
  period: z.string().regex(/^\d{4}-\d{2}$/),
  baseSalary: z.coerce.number().positive(),
  hasFamilyAllowance: z.boolean().default(false),
  pensionSystem: z.enum(["ONP", "AFP_INTEGRA", "AFP_PRIMA", "AFP_PROFUTURO", "AFP_HABITAT"]).default("ONP"),
  overtime25Amount: z.coerce.number().min(0).optional(),
  overtime35Amount: z.coerce.number().min(0).optional(),
  holidayBonusAmount: z.coerce.number().min(0).optional(),
  commissionsOrBonuses: z.coerce.number().min(0).optional(),
  tardinessDiscount: z.coerce.number().min(0).optional(),
  absenceDiscount: z.coerce.number().min(0).optional(),
  otherDeductions: z.coerce.number().min(0).optional(),
  includeGratification: z.boolean().optional(),
  includeCts: z.boolean().optional(),
});

export const rrhhAdvancedRoutes: FastifyPluginAsync = async (fastify) => {
  // 1. Asistencia móvil con foto + geolocalización
  fastify.post("/rrhh/adv/mobile-attendance", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const parsed = mobileAttSchema.safeParse(request.body || {});
    if (!parsed.success) return reply.status(400).send({ success: false, message: "Foto y ubicación GPS requeridas." });
    return reply.status(201).send({ success: true, data: recordMobileAttendance(tenantId, parsed.data) });
  });

  // 2. Cálculo de horas extras (25%/35%), tardanzas, faltas y feriados
  fastify.post("/rrhh/adv/attendance-summary", async (request, reply) => {
    const body = (request.body || {}) as any;
    if (!body.employeeDni || !body.month || !Number.isFinite(Number(body.baseSalary))) {
      return reply.status(400).send({ success: false, message: "employeeDni, month y baseSalary son requeridos." });
    }
    const data = computeMonthlyAttendanceSummary({
      employeeDni: String(body.employeeDni),
      month: String(body.month),
      baseSalary: Number(body.baseSalary),
      dailyRecords: Array.isArray(body.dailyRecords) ? body.dailyRecords : [],
      standardDailyHours: body.standardDailyHours,
    });
    return reply.send({ success: true, data });
  });

  // 3. Planilla Perú y boletas firmadas
  fastify.get("/rrhh/adv/payslips", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const q = (request.query || {}) as { period?: string };
    return reply.send({ success: true, data: listPayslips(tenantId, q.period) });
  });

  fastify.post("/rrhh/adv/payslips", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const parsed = payrollSchema.safeParse(request.body || {});
    if (!parsed.success) return reply.status(400).send({ success: false, message: "Datos de planilla Perú inválidos.", errors: parsed.error.flatten() });
    return reply.status(201).send({ success: true, data: generatePeruPayslip(tenantId, parsed.data) });
  });

  fastify.post("/rrhh/adv/payslips/:id/sign", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const body = (request.body || {}) as { signatureDataUrl?: string };
    if (!body.signatureDataUrl) return reply.status(400).send({ success: false, message: "Firma digital requerida." });
    const signed = signPayslip(tenantId, id, body.signatureDataUrl);
    if (!signed) return reply.status(404).send({ success: false, message: "Boleta no encontrada." });
    return reply.send({ success: true, data: signed });
  });

  // 4. Vacaciones, permisos, descansos médicos y licencias
  fastify.get("/rrhh/adv/leaves", async (request, reply) => {
    return reply.send({ success: true, data: listLeaveRequests(resolveTenantId(request)) });
  });

  fastify.post("/rrhh/adv/leaves", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = (request.body || {}) as any;
    if (!body.employeeDni || !body.leaveType || !body.startDate || !body.endDate) {
      return reply.status(400).send({ success: false, message: "Datos de solicitud incompletos." });
    }
    return reply.status(201).send({
      success: true,
      data: createLeaveRequest(tenantId, {
        employeeDni: String(body.employeeDni),
        employeeName: String(body.employeeName || body.employeeDni),
        leaveType: body.leaveType,
        startDate: String(body.startDate),
        endDate: String(body.endDate),
        days: Number(body.days || 1),
        reason: body.reason,
        attachmentUrl: body.attachmentUrl,
      }),
    });
  });

  fastify.patch("/rrhh/adv/leaves/:id", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const body = (request.body || {}) as { status?: "approved" | "rejected" };
    if (body.status !== "approved" && body.status !== "rejected") {
      return reply.status(400).send({ success: false, message: "status debe ser approved o rejected." });
    }
    const updated = reviewLeaveRequest(tenantId, id, body.status, request.authUser?.name || "Jefatura");
    if (!updated) return reply.status(404).send({ success: false, message: "Solicitud no encontrada." });
    return reply.send({ success: true, data: updated });
  });

  // 5. Turnos rotativos y guardias 24x7
  fastify.post("/rrhh/adv/shifts", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = (request.body || {}) as any;
    if (!body.date || !body.slot || !body.employeeDni) {
      return reply.status(400).send({ success: false, message: "date, slot y employeeDni requeridos." });
    }
    return reply.status(201).send({
      success: true,
      data: assignRotatingShift(tenantId, {
        date: String(body.date),
        area: body.area || "noc",
        slot: body.slot,
        employeeDni: String(body.employeeDni),
        employeeName: String(body.employeeName || body.employeeDni),
        replacementDni: body.replacementDni,
        replacementName: body.replacementName,
      }),
    });
  });

  fastify.get("/rrhh/adv/shifts/coverage", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const q = (request.query || {}) as { date?: string; area?: any };
    const date = q.date || new Date().toISOString().slice(0, 10);
    return reply.send({ success: true, data: checkShiftCoverageGaps(tenantId, date, q.area || "noc") });
  });

  // 6. Legajo digital del colaborador
  fastify.get("/rrhh/adv/dossier", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const q = (request.query || {}) as { dni?: string };
    return reply.send({ success: true, data: listEmployeeDossier(tenantId, q.dni) });
  });

  fastify.post("/rrhh/adv/dossier", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = (request.body || {}) as any;
    if (!body.employeeDni || !body.docType) {
      return reply.status(400).send({ success: false, message: "employeeDni y docType requeridos." });
    }
    return reply.status(201).send({
      success: true,
      data: addEmployeeDossierDoc(tenantId, {
        employeeDni: String(body.employeeDni),
        employeeName: String(body.employeeName || body.employeeDni),
        docType: body.docType,
        documentNumber: body.documentNumber,
        fileUrl: body.fileUrl,
        expiresAt: body.expiresAt || null,
      }),
    });
  });

  // 7. Adelantos, préstamos y descuentos automáticos
  fastify.get("/rrhh/adv/deductions", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const q = (request.query || {}) as { dni?: string };
    return reply.send({ success: true, data: listEmployeeDeductions(tenantId, q.dni) });
  });

  fastify.post("/rrhh/adv/deductions", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = (request.body || {}) as any;
    if (!body.employeeDni || !Number.isFinite(Number(body.totalAmount)) || !body.reason) {
      return reply.status(400).send({ success: false, message: "employeeDni, totalAmount y reason requeridos." });
    }
    return reply.status(201).send({
      success: true,
      data: createEmployeeDeduction(tenantId, {
        employeeDni: String(body.employeeDni),
        employeeName: String(body.employeeName || body.employeeDni),
        kind: body.kind || "adelanto",
        totalAmount: Number(body.totalAmount),
        installments: body.installments,
        reason: String(body.reason),
      }),
    });
  });

  // 8. Viáticos y rendición de gastos en campo
  fastify.get("/rrhh/adv/expenses", async (request, reply) => {
    return reply.send({ success: true, data: listFieldExpenses(resolveTenantId(request)) });
  });

  fastify.post("/rrhh/adv/expenses", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = (request.body || {}) as any;
    if (!body.employeeDni || !Number.isFinite(Number(body.amount))) {
      return reply.status(400).send({ success: false, message: "employeeDni y amount requeridos." });
    }
    return reply.status(201).send({
      success: true,
      data: submitFieldExpense(tenantId, {
        employeeDni: String(body.employeeDni),
        employeeName: String(body.employeeName || body.employeeDni),
        category: body.category || "otro",
        amount: Number(body.amount),
        receiptPhotoUrl: body.receiptPhotoUrl,
        notes: body.notes,
      }),
    });
  });

  fastify.patch("/rrhh/adv/expenses/:id", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const body = (request.body || {}) as { status?: "approved" | "rejected" };
    if (body.status !== "approved" && body.status !== "rejected") {
      return reply.status(400).send({ success: false, message: "status inválido." });
    }
    const updated = reviewFieldExpense(tenantId, id, body.status, request.authUser?.name || "Contabilidad");
    if (!updated) return reply.status(404).send({ success: false, message: "Viático no encontrado." });
    return reply.send({ success: true, data: updated });
  });

  // 9. Evaluación de desempeño mensual automática
  fastify.post("/rrhh/adv/performance", async (request, reply) => {
    const body = (request.body || {}) as any;
    if (!body.employeeDni || !body.period) {
      return reply.status(400).send({ success: false, message: "employeeDni y period requeridos." });
    }
    const score = calculateMonthlyPerformanceScore({
      employeeDni: String(body.employeeDni),
      employeeName: String(body.employeeName || body.employeeDni),
      period: String(body.period),
      punctualityPercent: Number(body.punctualityPercent ?? 100),
      ordersCompleted: Number(body.ordersCompleted ?? 0),
      ordersTarget: Number(body.ordersTarget ?? 1),
      avgCsat: Number(body.avgCsat ?? 5),
      checklistCompliancePercent: Number(body.checklistCompliancePercent ?? 100),
    });
    return reply.send({ success: true, data: score });
  });

  // 10. Onboarding y Offboarding automatizado
  fastify.get("/rrhh/adv/processes", async (request, reply) => {
    return reply.send({ success: true, data: listEmployeeProcesses(resolveTenantId(request)) });
  });

  fastify.post("/rrhh/adv/processes", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = (request.body || {}) as any;
    if (!body.employeeDni || !["onboarding", "offboarding"].includes(String(body.processType))) {
      return reply.status(400).send({ success: false, message: "employeeDni y processType (onboarding | offboarding) requeridos." });
    }
    return reply.status(201).send({
      success: true,
      data: createEmployeeProcess(tenantId, {
        employeeDni: String(body.employeeDni),
        employeeName: String(body.employeeName || body.employeeDni),
        processType: body.processType,
      }),
    });
  });

  fastify.patch("/rrhh/adv/processes/:id/tasks/:taskKey", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id, taskKey } = request.params as { id: string; taskKey: string };
    const body = (request.body || {}) as { done?: boolean };
    const updated = toggleEmployeeProcessTask(
      tenantId,
      id,
      taskKey,
      Boolean(body.done),
      request.authUser?.name || "RRHH"
    );
    if (!updated) return reply.status(404).send({ success: false, message: "Proceso o tarea no encontrada." });
    return reply.send({ success: true, data: updated });
  });
};
