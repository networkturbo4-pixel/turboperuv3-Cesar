import { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import { resolveTenantId } from "../tenants/tenants.service";
import {
  listSharedAssignments,
  assignSharedMailThread,
  acquireMailReplyLock,
  releaseMailReplyLock,
  createMailOpenTracker,
  recordMailOpenHit,
  listMailOpenTrackers,
  TRANSPARENT_1X1_GIF,
  listAttachableSystemDocuments,
  buildSystemDocumentAttachment,
  runMailAiAssistant,
  listCalendarEvents,
  createCalendarEvent,
  updateCalendarRsvp,
  parseIcsInvitation,
  exportCalendarToIcs,
} from "./mail-advanced.service";

const assignSchema = z.object({
  threadId: z.string().min(1),
  department: z.enum(["soporte", "ventas", "cobranzas", "gerencia", "general"]),
  assignedUserId: z.coerce.number().optional(),
  assignedUserName: z.string().optional(),
  status: z.enum(["open", "pending", "closed"]).optional(),
});

const aiSchema = z.object({
  mode: z.enum(["draft", "rewrite", "summarize"]),
  tone: z.enum(["formal", "friendly", "billing_firm", "technical"]).optional(),
  promptOrThread: z.string().min(3).max(20_000),
  context: z.string().max(2000).optional(),
});

const calendarEventSchema = z.object({
  title: z.string().min(2).max(160),
  description: z.string().max(1000).optional(),
  location: z.string().max(240).optional(),
  startIso: z.string().min(10),
  endIso: z.string().min(10),
  organizer: z.string().optional(),
  attendees: z.array(z.string()).default([]),
  source: z.enum(["local", "ics_import", "google_calendar", "caldav"]).default("local"),
});

export const mailAdvancedRoutes: FastifyPluginAsync = async (fastify) => {
  // 1. Bandejas compartidas por departamento y bloqueo anti-duplicado
  fastify.get("/mail/adv/shared", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const q = (request.query || {}) as { department?: string };
    return reply.send({ success: true, data: listSharedAssignments(tenantId, q.department) });
  });

  fastify.post("/mail/adv/shared/assign", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const parsed = assignSchema.safeParse(request.body || {});
    if (!parsed.success) return reply.status(400).send({ success: false, message: "Asignación inválida." });
    const rec = assignSharedMailThread(tenantId, {
      ...parsed.data,
      updatedBy: request.authUser?.name || "Agente",
    });
    return reply.send({ success: true, data: rec });
  });

  fastify.post("/mail/adv/shared/lock/:threadId", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { threadId } = request.params as { threadId: string };
    const res = acquireMailReplyLock(
      tenantId,
      threadId,
      request.authUser?.sub || 0,
      request.authUser?.name || "Agente"
    );
    return reply.status(res.acquired ? 200 : 409).send({ success: res.acquired, data: res });
  });

  fastify.delete("/mail/adv/shared/lock/:threadId", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { threadId } = request.params as { threadId: string };
    releaseMailReplyLock(tenantId, threadId, request.authUser?.sub || 0);
    return reply.send({ success: true });
  });

  // 2. Rastreo de apertura y lectura de correos
  fastify.get("/mail/adv/trackers", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    return reply.send({ success: true, data: listMailOpenTrackers(tenantId) });
  });

  fastify.post("/mail/adv/trackers", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = (request.body || {}) as { subject?: string; recipient?: string; category?: any };
    if (!body.subject || !body.recipient) {
      return reply.status(400).send({ success: false, message: "subject y recipient requeridos." });
    }
    const tracker = createMailOpenTracker(tenantId, {
      subject: body.subject,
      recipient: body.recipient,
      category: body.category,
    });
    const baseUrl = `${request.protocol || "http"}://${request.headers.host || "localhost:3000"}`;
    const pixelUrl = `${baseUrl}/api/public/mail/track/${tracker.token}.gif`;
    return reply.status(201).send({
      success: true,
      pixelUrl,
      pixelHtml: `<img src="${pixelUrl}" width="1" height="1" alt="" style="display:none;" />`,
      data: tracker,
    });
  });

  // Pixel público 1x1 GIF (sin login)
  fastify.get("/public/mail/track/:tokenFile", async (request, reply) => {
    const { tokenFile } = request.params as { tokenFile: string };
    const token = tokenFile.replace(/\.gif$/i, "");
    recordMailOpenHit(token, String(request.headers["user-agent"] || ""));
    return reply
      .header("Content-Type", "image/gif")
      .header("Cache-Control", "no-store, no-cache, must-revalidate, private")
      .send(TRANSPARENT_1X1_GIF);
  });

  // 3. Adjuntar documentos del sistema sin descargarlos
  fastify.get("/mail/adv/system-docs", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const q = (request.query || {}) as { search?: string };
    return reply.send({ success: true, data: listAttachableSystemDocuments(tenantId, q.search) });
  });

  fastify.get("/mail/adv/system-docs/:docType/:id/attachment", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { docType, id } = request.params as { docType: "invoice" | "acta" | "purchase_order"; id: string };
    if (!["invoice", "acta", "purchase_order"].includes(docType)) {
      return reply.status(400).send({ success: false, message: "Tipo de documento inválido." });
    }
    const att = buildSystemDocumentAttachment(tenantId, docType, id);
    if (!att) return reply.status(404).send({ success: false, message: "Documento no encontrado." });
    return reply.send({ success: true, data: att });
  });

  // 4. Asistente IA (redactar, corregir tono o resumir hilos)
  fastify.post("/mail/adv/ai-assist", async (request, reply) => {
    const parsed = aiSchema.safeParse(request.body || {});
    if (!parsed.success) return reply.status(400).send({ success: false, message: "Solicitud IA inválida." });
    const data = await runMailAiAssistant(parsed.data);
    return reply.send({ success: true, data });
  });

  // 5. Calendario CalDAV / Google Calendar / .ICS
  fastify.get("/mail/adv/calendar", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const q = (request.query || {}) as { format?: string };
    const events = listCalendarEvents(tenantId);
    if (q.format === "ics") {
      return reply
        .header("Content-Type", "text/calendar; charset=utf-8")
        .header("Content-Disposition", `attachment; filename="turbonetwork-${tenantId}.ics"`)
        .send(exportCalendarToIcs(events));
    }
    return reply.send({ success: true, data: events });
  });

  fastify.post("/mail/adv/calendar", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const parsed = calendarEventSchema.safeParse(request.body || {});
    if (!parsed.success) return reply.status(400).send({ success: false, message: "Evento de calendario inválido." });
    return reply.status(201).send({ success: true, data: createCalendarEvent(tenantId, parsed.data) });
  });

  fastify.post("/mail/adv/calendar/import-ics", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = (request.body || {}) as { icsText?: string };
    if (!body.icsText || !body.icsText.includes("BEGIN:VEVENT")) {
      return reply.status(400).send({ success: false, message: "Contenido .ics inválido." });
    }
    const parsed = parseIcsInvitation(body.icsText);
    const ev = createCalendarEvent(tenantId, {
      ...parsed,
      attendees: [],
      source: "ics_import",
      rsvpStatus: "needs_action",
    });
    return reply.status(201).send({ success: true, data: ev });
  });

  fastify.patch("/mail/adv/calendar/:uid/rsvp", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { uid } = request.params as { uid: string };
    const body = (request.body || {}) as { status?: any };
    if (!["accepted", "declined", "tentative"].includes(String(body.status))) {
      return reply.status(400).send({ success: false, message: "Estado RSVP inválido." });
    }
    const updated = updateCalendarRsvp(tenantId, uid, body.status);
    if (!updated) return reply.status(404).send({ success: false, message: "Evento no encontrado." });
    return reply.send({ success: true, data: updated });
  });
};
