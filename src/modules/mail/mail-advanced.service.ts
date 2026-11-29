import fs from "fs";
import path from "path";
import crypto from "crypto";
import { GoogleGenAI } from "@google/genai";
import { env } from "../../config/env";
import { getTenantFilePath } from "../tenants/tenants.service";

const DATA_DIR = path.resolve(process.cwd(), "data");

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

// ============================================================================
// 1. BANDEJAS COMPARTIDAS POR DEPARTAMENTO + BLOQUEO ANTI-RESPUESTA DUPLICADA
// ============================================================================
export interface SharedMailboxAssignment {
  threadId: string;
  department: "soporte" | "ventas" | "cobranzas" | "gerencia" | "general";
  assignedUserId?: number;
  assignedUserName?: string;
  status: "open" | "pending" | "closed";
  updatedAt: string;
  updatedBy: string;
}

interface DraftLock {
  threadId: string;
  userId: number;
  userName: string;
  expiresAt: number;
}

const draftLocks = new Map<string, DraftLock>();

export function listSharedAssignments(tenantId: string, department?: string): SharedMailboxAssignment[] {
  const list = readJson<SharedMailboxAssignment[]>(
    getTenantFilePath(tenantId, "mail_shared_assignments.json"),
    []
  );
  return department ? list.filter((a) => a.department === department) : list;
}

export function assignSharedMailThread(
  tenantId: string,
  input: {
    threadId: string;
    department: SharedMailboxAssignment["department"];
    assignedUserId?: number;
    assignedUserName?: string;
    status?: SharedMailboxAssignment["status"];
    updatedBy: string;
  }
): SharedMailboxAssignment {
  const file = getTenantFilePath(tenantId, "mail_shared_assignments.json");
  const list = readJson<SharedMailboxAssignment[]>(file, []);
  const now = new Date().toISOString();
  let found = list.find((a) => a.threadId === input.threadId);
  if (found) {
    found.department = input.department;
    if (input.assignedUserId !== undefined) found.assignedUserId = input.assignedUserId;
    if (input.assignedUserName !== undefined) found.assignedUserName = input.assignedUserName;
    if (input.status) found.status = input.status;
    found.updatedAt = now;
    found.updatedBy = input.updatedBy;
  } else {
    found = {
      threadId: input.threadId,
      department: input.department,
      assignedUserId: input.assignedUserId,
      assignedUserName: input.assignedUserName,
      status: input.status || "open",
      updatedAt: now,
      updatedBy: input.updatedBy,
    };
    list.unshift(found);
  }
  writeJson(file, list.slice(0, 1000));
  return found;
}

export function acquireMailReplyLock(
  tenantId: string,
  threadId: string,
  userId: number,
  userName: string,
  ttlMs = 120_000
): { acquired: boolean; lockedBy?: string; expiresAt: number } {
  const key = `${tenantId}:${threadId}`;
  const now = Date.now();
  const current = draftLocks.get(key);
  if (current && current.expiresAt > now && current.userId !== userId) {
    return { acquired: false, lockedBy: current.userName, expiresAt: current.expiresAt };
  }
  const expiresAt = now + ttlMs;
  draftLocks.set(key, { threadId, userId, userName, expiresAt });
  return { acquired: true, lockedBy: userName, expiresAt };
}

export function releaseMailReplyLock(tenantId: string, threadId: string, userId: number): boolean {
  const key = `${tenantId}:${threadId}`;
  const current = draftLocks.get(key);
  if (!current || current.userId !== userId) return false;
  draftLocks.delete(key);
  return true;
}

// ============================================================================
// 2. RASTREO DE APERTURA Y LECTURA DE CORREOS (PIXEL 1x1 GIF)
// ============================================================================
export interface MailOpenTracker {
  token: string;
  tenantId: string;
  subject: string;
  recipient: string;
  category?: "quote" | "billing_notice" | "general";
  openCount: number;
  firstOpenedAt?: string;
  lastOpenedAt?: string;
  lastUserAgent?: string;
  createdAt: string;
}

// Pixel GIF transparente 1x1 en bytes
export const TRANSPARENT_1X1_GIF = Buffer.from(
  "R0lGODlhAQABAPAAAAAAAAAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==",
  "base64"
);

export function createMailOpenTracker(
  tenantId: string,
  input: { subject: string; recipient: string; category?: MailOpenTracker["category"] }
): MailOpenTracker {
  const file = getTenantFilePath(tenantId, "mail_open_trackers.json");
  const list = readJson<MailOpenTracker[]>(file, []);
  const rec: MailOpenTracker = {
    token: crypto.randomBytes(14).toString("hex"),
    tenantId,
    subject: input.subject,
    recipient: input.recipient,
    category: input.category || "general",
    openCount: 0,
    createdAt: new Date().toISOString(),
  };
  list.unshift(rec);
  writeJson(file, list.slice(0, 1000));
  return rec;
}

export function recordMailOpenHit(token: string, userAgent?: string): MailOpenTracker | null {
  const tenantsDir = path.join(DATA_DIR, "tenants");
  if (!fs.existsSync(tenantsDir)) return null;
  for (const dir of fs.readdirSync(tenantsDir)) {
    const file = path.join(tenantsDir, dir, "mail_open_trackers.json");
    if (!fs.existsSync(file)) continue;
    const list = readJson<MailOpenTracker[]>(file, []);
    const found = list.find((t) => t.token === token);
    if (found) {
      const now = new Date().toISOString();
      found.openCount += 1;
      if (!found.firstOpenedAt) found.firstOpenedAt = now;
      found.lastOpenedAt = now;
      found.lastUserAgent = (userAgent || "").slice(0, 160);
      writeJson(file, list);
      return found;
    }
  }
  return null;
}

export function listMailOpenTrackers(tenantId: string): MailOpenTracker[] {
  return readJson<MailOpenTracker[]>(getTenantFilePath(tenantId, "mail_open_trackers.json"), []);
}

// ============================================================================
// 3. ADJUNTAR DIRECTAMENTE DOCUMENTOS DEL SISTEMA SIN DESCARGARLOS
// ============================================================================
export interface SystemAttachableDoc {
  docType: "invoice" | "acta" | "purchase_order";
  id: string;
  label: string;
  subtitle: string;
  createdAt: string;
}

export function listAttachableSystemDocuments(tenantId: string, query?: string): SystemAttachableDoc[] {
  const q = String(query || "").trim().toLowerCase();
  const docs: SystemAttachableDoc[] = [];

  const invoices = readJson<any[]>(getTenantFilePath(tenantId, "invoices.json"), []);
  for (const inv of invoices.slice(0, 60)) {
    docs.push({
      docType: "invoice",
      id: String(inv.id),
      label: `Recibo #${inv.invoiceNumber || inv.id}`,
      subtitle: `${inv.customerName || "Cliente"} · ${inv.period || ""} · ${inv.total || inv.amount || "0.00"}`,
      createdAt: inv.issueDate || inv.createdAt || new Date().toISOString(),
    });
  }

  const actas = readJson<any[]>(getTenantFilePath(tenantId, "actas.json"), []);
  for (const a of actas.slice(0, 60)) {
    docs.push({
      docType: "acta",
      id: String(a.id),
      label: `Acta ${a.code || a.id}`,
      subtitle: `${a.customerName || "Abonado"} · ${a.type || "Instalación"}`,
      createdAt: a.createdAt || new Date().toISOString(),
    });
  }

  const pos = readJson<any[]>(getTenantFilePath(tenantId, "purchase_orders.json"), []);
  for (const po of pos.slice(0, 60)) {
    docs.push({
      docType: "purchase_order",
      id: String(po.id),
      label: `OC ${po.code || po.number || po.id}`,
      subtitle: `${po.supplierName || "Proveedor"} · Total ${po.total || "0.00"}`,
      createdAt: po.createdAt || new Date().toISOString(),
    });
  }

  return docs
    .filter((d) => !q || d.label.toLowerCase().includes(q) || d.subtitle.toLowerCase().includes(q))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 50);
}

export function buildSystemDocumentAttachment(
  tenantId: string,
  docType: SystemAttachableDoc["docType"],
  id: string
): { filename: string; contentType: string; contentBase64: string } | null {
  const fileMap = {
    invoice: "invoices.json",
    acta: "actas.json",
    purchase_order: "purchase_orders.json",
  };
  const list = readJson<any[]>(getTenantFilePath(tenantId, fileMap[docType]), []);
  const item = list.find((x) => String(x.id) === String(id));
  if (!item) return null;

  const html = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>${docType.toUpperCase()} #${id}</title></head><body style="font-family:Inter,Arial,sans-serif;padding:24px;color:#0f172a;"><h2>Documento del Sistema (${docType.toUpperCase()} #${id})</h2><pre style="background:#f8fafc;padding:16px;border-radius:8px;border:1px solid #e2e8f0;white-space:pre-wrap;">${JSON.stringify(item, null, 2)}</pre></body></html>`;
  return {
    filename: `${docType}-${id}.html`,
    contentType: "text/html; charset=utf-8",
    contentBase64: Buffer.from(html, "utf-8").toString("base64"),
  };
}

// ============================================================================
// 4. ASISTENTE IA (GEMINI) PARA REDACTAR, CORREGIR TONO O RESUMIR HILOS
// ============================================================================
export async function runMailAiAssistant(params: {
  mode: "draft" | "rewrite" | "summarize";
  tone?: "formal" | "friendly" | "billing_firm" | "technical";
  promptOrThread: string;
  context?: string;
}): Promise<{ output: string; provider: "gemini" | "fallback"; model: string }> {
  const toneLabels: Record<string, string> = {
    formal: "profesional y formal",
    friendly: "cercano, cordial y amable",
    billing_firm: "firme pero respetuoso de cobranza corporativa",
    technical: "técnico claro y preciso de soporte NOC/ISP",
  };

  const systemInstruction =
    params.mode === "summarize"
      ? "Resume el siguiente hilo de correos corporativos en español en máximo 5 viñetas claras, indicando estado actual y próxima acción recomendada."
      : params.mode === "rewrite"
      ? `Reescribe y mejora el siguiente correo en español con un tono ${toneLabels[params.tone || "formal"]}. Devuelve solo el cuerpo mejorado listo para enviar.`
      : `Redacta un correo corporativo claro en español con tono ${toneLabels[params.tone || "formal"]} según la instrucción del usuario. Devuelve asunto sugerido y cuerpo.`;

  if (env.GEMINI_API_KEY?.trim()) {
    try {
      const ai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY.trim() });
      const model = env.BOT_MODEL || "gemini-3.8-flash";
      const response = await ai.models.generateContent({
        model,
        contents: `${systemInstruction}\n\n${params.context ? `Contexto: ${params.context}\n\n` : ""}Contenido:\n${params.promptOrThread}`,
      });
      const text = response.text?.trim();
      if (text) {
        return { output: text, provider: "gemini", model };
      }
    } catch {
      // Continuar con fallback determinista si falla la API o cuota
    }
  }

  // Fallback limpio cuando no hay GEMINI_API_KEY configurada
  const snippet = params.promptOrThread.trim().slice(0, 260);
  if (params.mode === "summarize") {
    return {
      output: `Resumen automático (modo offline):\n• Hilo analizado (${params.promptOrThread.length} caracteres).\n• Extracto principal: "${snippet}${params.promptOrThread.length > 260 ? "..." : ""}"\n• Acción sugerida: Revisar y responder al remitente (configura GEMINI_API_KEY para resúmenes IA completos).`,
      provider: "fallback",
      model: "offline-template",
    };
  }
  return {
    output: `Estimado(a),\n\nEn atención a su mensaje:\n${snippet}\n\nQuedamos atentos a su confirmación.\n\nSaludos cordiales,\nEquipo Corporativo`,
    provider: "fallback",
    model: "offline-template",
  };
}

// ============================================================================
// 5. SINCRONIZACIÓN DE CALENDARIO (CalDAV / Google Calendar / .ICS)
// ============================================================================
export interface MailCalendarEvent {
  uid: string;
  title: string;
  description?: string;
  location?: string;
  startIso: string;
  endIso: string;
  organizer?: string;
  attendees: string[];
  rsvpStatus: "accepted" | "declined" | "tentative" | "needs_action";
  source: "local" | "ics_import" | "google_calendar" | "caldav";
  createdAt: string;
}

export function listCalendarEvents(tenantId: string): MailCalendarEvent[] {
  return readJson<MailCalendarEvent[]>(getTenantFilePath(tenantId, "mail_calendar_events.json"), []);
}

export function createCalendarEvent(
  tenantId: string,
  input: Omit<MailCalendarEvent, "uid" | "rsvpStatus" | "createdAt"> & { rsvpStatus?: MailCalendarEvent["rsvpStatus"] }
): MailCalendarEvent {
  const file = getTenantFilePath(tenantId, "mail_calendar_events.json");
  const list = readJson<MailCalendarEvent[]>(file, []);
  const ev: MailCalendarEvent = {
    uid: `evt-${crypto.randomUUID()}@turbonetwork.local`,
    ...input,
    rsvpStatus: input.rsvpStatus || "accepted",
    createdAt: new Date().toISOString(),
  };
  list.unshift(ev);
  writeJson(file, list.slice(0, 500));
  return ev;
}

export function updateCalendarRsvp(
  tenantId: string,
  uid: string,
  rsvpStatus: MailCalendarEvent["rsvpStatus"]
): MailCalendarEvent | null {
  const file = getTenantFilePath(tenantId, "mail_calendar_events.json");
  const list = readJson<MailCalendarEvent[]>(file, []);
  const found = list.find((e) => e.uid === uid);
  if (!found) return null;
  found.rsvpStatus = rsvpStatus;
  writeJson(file, list);
  return found;
}

export function parseIcsInvitation(icsText: string): {
  uid: string;
  title: string;
  description: string;
  location: string;
  startIso: string;
  endIso: string;
  organizer: string;
} {
  const getField = (key: string): string => {
    const match = icsText.match(new RegExp(`^${key}(?:;[^:]*)?:(.*)$`, "mi"));
    return match ? match[1].trim() : "";
  };
  const parseIcsDate = (raw: string): string => {
    const m = raw.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z?$/);
    if (!m) return new Date().toISOString();
    return `${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}Z`;
  };
  return {
    uid: getField("UID") || `ics-${crypto.randomUUID()}@turbonetwork.local`,
    title: getField("SUMMARY") || "Reunión",
    description: getField("DESCRIPTION").replace(/\\n/g, "\n"),
    location: getField("LOCATION"),
    startIso: parseIcsDate(getField("DTSTART")),
    endIso: parseIcsDate(getField("DTEND")),
    organizer: getField("ORGANIZER").replace(/^mailto:/i, ""),
  };
}

export function exportCalendarToIcs(events: MailCalendarEvent[], calendarName = "TurboNetwork Calendar"): string {
  const fmtDate = (iso: string) =>
    new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  const body = events
    .map(
      (e) => `BEGIN:VEVENT
UID:${e.uid}
DTSTAMP:${fmtDate(e.createdAt)}
DTSTART:${fmtDate(e.startIso)}
DTEND:${fmtDate(e.endIso)}
SUMMARY:${e.title.replace(/\r?\n/g, " ")}
DESCRIPTION:${(e.description || "").replace(/\r?\n/g, "\\n")}
LOCATION:${e.location || ""}
END:VEVENT`
    )
    .join("\r\n");

  return `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//TurboNetwork//Mail Calendar//ES\r\nX-WR-CALNAME:${calendarName}\r\n${body}\r\nEND:VCALENDAR\r\n`;
}
