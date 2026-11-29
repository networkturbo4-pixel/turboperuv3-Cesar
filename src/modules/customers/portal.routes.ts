import { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import crypto from "crypto";
import fs from "fs";
import path from "path";
import { env } from "../../config/env";
import { resolveTenantId, getTenantFilePath, loadTenantsFromDisk } from "../tenants/tenants.service";
import { appendLifecycleEvent, scheduleTemporaryPause } from "./customer-lifecycle.service";
import { queueService } from "../queues/queue.service";

interface PortalOtpRecord {
  code: string;
  customerId: number;
  tenantId: string;
  expiresAt: number;
  attempts: number;
}

interface PortalTokenPayload {
  scope: "subscriber_portal";
  customerId: number;
  tenantId: string;
  identification: string;
}

const otpStore = new Map<string, PortalOtpRecord>();

function readJson<T>(filePath: string, fallback: T): T {
  try {
    if (fs.existsSync(filePath)) return JSON.parse(fs.readFileSync(filePath, "utf-8")) as T;
  } catch {}
  return fallback;
}

function writeJson(filePath: string, data: any): void {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}

function findCustomerByIdentifier(tenantId: string, identifier: string) {
  const clean = String(identifier || "").replace(/\D/g, "");
  if (clean.length < 6) return null;
  const customers = readJson<any[]>(getTenantFilePath(tenantId, "customers.json"), []);
  return (
    customers.find((c) => {
      const doc = String(c.identification || c.dni || "").replace(/\D/g, "");
      const phone = String(c.phone || "").replace(/\D/g, "");
      return (doc && doc === clean) || (phone && (phone === clean || phone.endsWith(clean)));
    }) || null
  );
}

const requestOtpSchema = z.object({
  identifier: z.string().min(6).max(32),
  tenantId: z.string().optional(),
});

const verifyOtpSchema = z.object({
  identifier: z.string().min(6).max(32),
  code: z.string().length(6),
  tenantId: z.string().optional(),
});

const ticketSchema = z.object({
  category: z.enum(["sin_internet", "lentitud", "wifi", "facturacion", "otro"]).default("sin_internet"),
  subject: z.string().min(3).max(120),
  description: z.string().min(5).max(800),
});

const paymentReportSchema = z.object({
  invoiceId: z.coerce.number().optional(),
  amount: z.coerce.number().positive(),
  method: z.enum(["yape", "plin", "bcp", "interbank", "bbva", "otro"]).default("yape"),
  operationNumber: z.string().min(3).max(60),
  voucherDataUrl: z.string().max(4_000_000).optional(),
});

export const portalRoutes: FastifyPluginAsync = async (fastify) => {
  function verifyPortalAuth(request: any): PortalTokenPayload | null {
    const auth = String(request.headers?.authorization || "");
    if (!auth.startsWith("Bearer ")) return null;
    try {
      const payload = fastify.jwt.verify<PortalTokenPayload>(auth.slice(7).trim());
      if (payload && payload.scope === "subscriber_portal" && payload.customerId) {
        return payload;
      }
    } catch {}
    return null;
  }

  // 1. Solicitar código OTP de 6 dígitos por DNI o Teléfono
  fastify.post("/portal/auth/request-otp", async (request, reply) => {
    const parsed = requestOtpSchema.safeParse(request.body || {});
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Ingresa tu DNI/RUC o teléfono registrado." });
    }
    const tenantId = parsed.data.tenantId || resolveTenantId(request);
    const customer = findCustomerByIdentifier(tenantId, parsed.data.identifier);
    if (!customer) {
      return reply.status(404).send({
        success: false,
        message: "No encontramos un servicio asociado a ese DNI o teléfono.",
      });
    }

    const code = String(crypto.randomInt(100000, 999999));
    const key = `${tenantId}:${customer.id}`;
    otpStore.set(key, {
      code,
      customerId: Number(customer.id),
      tenantId,
      expiresAt: Date.now() + 10 * 60 * 1000,
      attempts: 0,
    });

    // Encolar envío del OTP por WhatsApp vía BullMQ
    await queueService.enqueue("whatsapp-bulk", {
      tenantId,
      jobName: "portal-otp-dispatch",
      data: {
        recipients: [customer.phone],
        customerId: customer.id,
        message: `Tu código de acceso al Portal de Clientes es: *${code}* (válido por 10 minutos).`,
      },
    });

    const maskedPhone = customer.phone
      ? String(customer.phone).replace(/.(?=.{4})/g, "•")
      : "registrado";

    return reply.send({
      success: true,
      message: `Código OTP enviado a tu WhatsApp (${maskedPhone}).`,
      maskedPhone,
      expiresInSeconds: 600,
      // Solo en desarrollo/test para pruebas rápidas sin WhatsApp conectado
      ...(env.NODE_ENV !== "production" ? { devOtp: code } : {}),
    });
  });

  // 2. Verificar OTP y emitir JWT de Portal del Abonado
  fastify.post("/portal/auth/verify-otp", async (request, reply) => {
    const parsed = verifyOtpSchema.safeParse(request.body || {});
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Código OTP de 6 dígitos requerido." });
    }
    const tenantId = parsed.data.tenantId || resolveTenantId(request);
    const customer = findCustomerByIdentifier(tenantId, parsed.data.identifier);
    if (!customer) {
      return reply.status(404).send({ success: false, message: "Cliente no encontrado." });
    }

    const key = `${tenantId}:${customer.id}`;
    const record = otpStore.get(key);
    if (!record || Date.now() > record.expiresAt) {
      otpStore.delete(key);
      return reply.status(401).send({ success: false, message: "El código OTP expiró. Solicita uno nuevo." });
    }

    record.attempts += 1;
    if (record.attempts > 5) {
      otpStore.delete(key);
      return reply.status(429).send({ success: false, message: "Demasiados intentos. Solicita un nuevo código." });
    }

    if (record.code !== parsed.data.code) {
      return reply.status(401).send({ success: false, message: "Código OTP incorrecto." });
    }

    otpStore.delete(key);
    const token = fastify.jwt.sign(
      {
        scope: "subscriber_portal",
        customerId: Number(customer.id),
        tenantId,
        identification: String(customer.identification || ""),
      } as PortalTokenPayload,
      { expiresIn: "12h" }
    );

    return reply.send({
      success: true,
      token,
      customer: {
        id: customer.id,
        fullName: customer.fullName || customer.name,
        identification: customer.identification,
        phone: customer.phone,
        status: customer.status || customer.serviceStatus || "active",
      },
    });
  });

  // 3. Perfil, estado de servicio, recibos y tickets del abonado autenticado
  fastify.get("/portal/me", async (request, reply) => {
    const auth = verifyPortalAuth(request);
    if (!auth) {
      return reply.status(401).send({ success: false, message: "Sesión del portal expirada o inválida." });
    }

    const tenant = loadTenantsFromDisk().find((t) => t.id === auth.tenantId);
    const currency = tenant?.globalCurrency === "USD" ? "$" : "S/";
    const customers = readJson<any[]>(getTenantFilePath(auth.tenantId, "customers.json"), []);
    const customer = customers.find((c) => Number(c.id) === auth.customerId);
    if (!customer) {
      return reply.status(404).send({ success: false, message: "Cliente no encontrado." });
    }

    const invoices = readJson<any[]>(getTenantFilePath(auth.tenantId, "invoices.json"), [])
      .filter((i) => Number(i.customerId) === auth.customerId)
      .sort((a, b) => new Date(b.issueDate || b.createdAt || 0).getTime() - new Date(a.issueDate || a.createdAt || 0).getTime());

    const pendingTotal = invoices
      .filter((i) => i.status === "pending" || i.status === "overdue")
      .reduce((acc, i) => acc + parseFloat(i.total || i.amount || 0), 0);

    const tickets = readJson<any[]>(getTenantFilePath(auth.tenantId, "portal_tickets.json"), []).filter(
      (t) => Number(t.customerId) === auth.customerId
    );

    return reply.send({
      success: true,
      data: {
        companyName: tenant?.name || "TurboNetwork",
        currency,
        customer: {
          id: customer.id,
          code: customer.customerCode || `CLI-${customer.id}`,
          fullName: customer.fullName || customer.name,
          identification: customer.identification,
          phone: customer.phone,
          email: customer.email || "",
          address: customer.address || "",
          serviceName: customer.serviceName || customer.planName || "Plan Fibra",
          serviceSpeed: customer.serviceSpeed || "",
          status: customer.status || customer.serviceStatus || "active",
          scheduledPause: customer.scheduledPause || null,
        },
        balance: Number(pendingTotal.toFixed(2)),
        invoices: invoices.slice(0, 24).map((i) => ({
          id: i.id,
          invoiceNumber: i.invoiceNumber || `REC-${i.id}`,
          period: i.period || "—",
          issueDate: i.issueDate || i.createdAt,
          dueDate: i.dueDate,
          total: Number(parseFloat(i.total || i.amount || 0).toFixed(2)),
          status: i.status || "pending",
          paidDate: i.paidDate || null,
        })),
        tickets: tickets.slice(0, 15),
      },
    });
  });

  // 4. Crear ticket de soporte desde el Portal PWA
  fastify.post("/portal/tickets", async (request, reply) => {
    const auth = verifyPortalAuth(request);
    if (!auth) return reply.status(401).send({ success: false, message: "No autenticado." });

    const parsed = ticketSchema.safeParse(request.body || {});
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Completa asunto y descripción del ticket." });
    }

    const file = getTenantFilePath(auth.tenantId, "portal_tickets.json");
    const tickets = readJson<any[]>(file, []);
    const ticket = {
      id: `TKT-${Date.now().toString().slice(-6)}`,
      customerId: auth.customerId,
      ...parsed.data,
      status: "open",
      createdAt: new Date().toISOString(),
    };
    tickets.unshift(ticket);
    writeJson(file, tickets);

    appendLifecycleEvent(auth.tenantId, {
      customerId: auth.customerId,
      type: "portal_ticket",
      title: `Ticket Portal ${ticket.id}: ${ticket.subject}`,
      description: ticket.description,
      metadata: { category: ticket.category, ticketId: ticket.id },
      actor: "Portal del Abonado",
    });

    return reply.status(201).send({ success: true, data: ticket });
  });

  // 5. Reportar pago Yape/Plin/Transferencia desde el Portal PWA
  fastify.post("/portal/payment-report", async (request, reply) => {
    const auth = verifyPortalAuth(request);
    if (!auth) return reply.status(401).send({ success: false, message: "No autenticado." });

    const parsed = paymentReportSchema.safeParse(request.body || {});
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Datos de comprobante inválidos." });
    }

    const file = getTenantFilePath(auth.tenantId, "portal_payment_reports.json");
    const reports = readJson<any[]>(file, []);
    const report = {
      id: `PAYR-${Date.now().toString().slice(-6)}`,
      customerId: auth.customerId,
      ...parsed.data,
      status: "pending_review",
      createdAt: new Date().toISOString(),
    };
    reports.unshift(report);
    writeJson(file, reports);

    appendLifecycleEvent(auth.tenantId, {
      customerId: auth.customerId,
      type: "portal_payment_report",
      title: `Comprobante ${parsed.data.method.toUpperCase()} #${parsed.data.operationNumber}`,
      description: `Monto reportado: ${parsed.data.amount.toFixed(2)} (en revisión)`,
      metadata: { reportId: report.id, invoiceId: parsed.data.invoiceId },
      actor: "Portal del Abonado",
    });

    return reply.status(201).send({
      success: true,
      message: "Comprobante enviado. Validaremos tu pago en breve.",
      data: report,
    });
  });

  // 6. Solicitar pausa temporal desde el Portal PWA
  fastify.post("/portal/request-pause", async (request, reply) => {
    const auth = verifyPortalAuth(request);
    if (!auth) return reply.status(401).send({ success: false, message: "No autenticado." });
    const body = (request.body || {}) as { startDate?: string; resumeDate?: string; reason?: string };
    if (!body.startDate || !body.resumeDate) {
      return reply.status(400).send({ success: false, message: "Indica fecha de inicio y reactivación." });
    }
    const res = scheduleTemporaryPause(auth.tenantId, auth.customerId, {
      startDate: body.startDate,
      resumeDate: body.resumeDate,
      maintenanceFee: 10,
      reason: body.reason || "Solicitud desde Portal del Abonado",
      actor: "Portal del Abonado",
    });
    if (!res) return reply.status(404).send({ success: false, message: "Cliente no encontrado." });
    return reply.send({ success: true, message: "Suspensión temporal programada.", data: res.event });
  });
};
