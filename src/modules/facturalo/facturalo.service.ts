import fs from "fs";
import crypto from "crypto";
import { getTenantFilePath } from "../tenants/tenants.service";
import { loadConnectionsConfig, FacturaloSettings } from "../settings/connections.service";

export interface FacturaloLocalDocument {
  id: string;
  facturaloId?: string;
  tenantId: string;
  invoiceId?: number | string;
  tipoDocumento: string; // "01" Factura, "03" Boleta, "07" NC, "08" ND, "09" GRE Remitente, "31" GRE Transportista
  serie?: string;
  correlativo?: string | number;
  numeroCompleto?: string;
  clienteDocumento?: string;
  clienteNombre?: string;
  moneda?: string;
  total?: number;
  estadoSunat?: string;
  environment: "demo" | "live" | "unknown";
  pdfUrl?: string;
  xmlUrl?: string;
  cdrUrl?: string;
  idempotencyKey?: string;
  createdAt: string;
  updatedAt: string;
  raw?: any;
}

export interface FacturaloWebhookLog {
  id: string;
  tenantId: string;
  event: string;
  receivedAt: string;
  signatureValid: boolean | null;
  documentId?: string;
  payload: any;
}

export interface FacturaloRequestOptions {
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  path: string;
  query?: Record<string, any>;
  body?: any;
  tokenOverride?: string;
  useAccountToken?: boolean;
  idempotencyKey?: string;
  expectBinary?: boolean;
}

export interface FacturaloResponse {
  ok: boolean;
  status: number;
  data?: any;
  binary?: Buffer;
  contentType?: string;
  contentDisposition?: string;
  idempotentReplayed?: boolean;
  requestId?: string;
  error?: string;
}

export function detectFacturaloEnvironment(token?: string): "live" | "demo" | "account" | "none" {
  const clean = (token || "").replace(/^Bearer\s+/i, "").trim();
  if (!clean) return "none";
  if (clean.startsWith("sk_live_")) return "live";
  if (clean.startsWith("sk_test_")) return "demo";
  if (clean.startsWith("user_sk_")) return "account";
  return "demo";
}

export function getFacturaloConfig(tenantId: string): FacturaloSettings {
  const cfg = loadConnectionsConfig(tenantId);
  return {
    enabled: Boolean(cfg.facturalo?.enabled),
    token: (cfg.facturalo?.token || "").trim(),
    accountToken: (cfg.facturalo?.accountToken || "").trim(),
    webhookSecret: (cfg.facturalo?.webhookSecret || "").trim(),
    baseUrl: (cfg.facturalo?.baseUrl || "https://api.facturalo.pe/api/v3").replace(/\/+$/, ""),
    autoFillVehicle: cfg.facturalo?.autoFillVehicle !== false,
    autoFillIdentity: cfg.facturalo?.autoFillIdentity !== false,
    autoEmitOnPayment: Boolean(cfg.facturalo?.autoEmitOnPayment),
    defaultFacturaSerie: cfg.facturalo?.defaultFacturaSerie || "F001",
    defaultBoletaSerie: cfg.facturalo?.defaultBoletaSerie || "B001",
    defaultNotaCreditoSerie: cfg.facturalo?.defaultNotaCreditoSerie || "FC01",
    defaultNotaDebitoSerie: cfg.facturalo?.defaultNotaDebitoSerie || "FD01",
    defaultGuiaSerie: cfg.facturalo?.defaultGuiaSerie || "T001",
  };
}

/**
 * Ejecuta cualquier petición contra Facturalo API v3 (https://api.facturalo.pe/api/v3)
 * Autenticación directa por header `Authorization: <token>` (sin prefijo Bearer, según docs.facturalo.pe).
 */
export async function callFacturaloApi(
  tenantId: string,
  opts: FacturaloRequestOptions
): Promise<FacturaloResponse> {
  const cfg = getFacturaloConfig(tenantId);
  const rawToken =
    opts.tokenOverride ||
    (opts.useAccountToken && cfg.accountToken ? cfg.accountToken : cfg.token) ||
    cfg.accountToken;

  const cleanToken = (rawToken || "").replace(/^Bearer\s+/i, "").trim();
  if (!cleanToken) {
    return {
      ok: false,
      status: 400,
      error: "No se ha configurado el Token de Facturalo API en Configuración > Conexiones.",
    };
  }

  const normalizedPath = opts.path.startsWith("/") ? opts.path : `/${opts.path}`;
  const url = new URL(`${cfg.baseUrl}${normalizedPath}`);

  if (opts.query && typeof opts.query === "object") {
    for (const [k, v] of Object.entries(opts.query)) {
      if (v !== undefined && v !== null && String(v) !== "") {
        url.searchParams.set(k, String(v));
      }
    }
  }

  const headers: Record<string, string> = {
    Authorization: cleanToken,
    Accept: opts.expectBinary ? "*/*" : "application/json",
  };

  if (opts.idempotencyKey) {
    headers["Idempotency-Key"] = opts.idempotencyKey;
  }

  let fetchBody: string | undefined;
  if (opts.body !== undefined && opts.method !== "GET" && opts.method !== "DELETE") {
    headers["Content-Type"] = "application/json";
    fetchBody = typeof opts.body === "string" ? opts.body : JSON.stringify(opts.body);
  }

  try {
    const res = await fetch(url.toString(), {
      method: opts.method,
      headers,
      body: fetchBody,
    });

    const contentType = res.headers.get("content-type") || "";
    const contentDisposition = res.headers.get("content-disposition") || undefined;
    const idempotentReplayed = res.headers.get("x-idempotent-replayed") === "true";
    const requestId = res.headers.get("x-request-id") || undefined;

    const isBinaryResponse =
      opts.expectBinary ||
      contentType.includes("application/pdf") ||
      contentType.includes("application/zip") ||
      contentType.includes("application/octet-stream") ||
      contentType.includes("text/plain") ||
      normalizedPath.endsWith(".pdf");

    if (isBinaryResponse && res.ok) {
      const arrBuf = await res.arrayBuffer();
      return {
        ok: true,
        status: res.status,
        binary: Buffer.from(arrBuf),
        contentType: contentType || "application/octet-stream",
        contentDisposition,
        idempotentReplayed,
        requestId,
      };
    }

    const text = await res.text();
    let parsed: any = null;
    try {
      parsed = text ? JSON.parse(text) : null;
    } catch {
      parsed = { rawText: text };
    }

    if (!res.ok) {
      return {
        ok: false,
        status: res.status,
        data: parsed,
        idempotentReplayed,
        requestId,
        error:
          parsed?.message ||
          parsed?.error?.message ||
          parsed?.error ||
          `Facturalo API respondió HTTP ${res.status}`,
      };
    }

    return {
      ok: true,
      status: res.status,
      data: parsed,
      contentType,
      idempotentReplayed,
      requestId,
    };
  } catch (err: any) {
    return {
      ok: false,
      status: 502,
      error: `Error de conexión con Facturalo API (${cfg.baseUrl}): ${err?.message || String(err)}`,
    };
  }
}

// ========================================================
// REGISTRO LOCAL DE COMPROBANTES EMITIDOS Y WEBHOOKS
// ========================================================

export function loadFacturaloDocuments(tenantId: string): FacturaloLocalDocument[] {
  const filePath = getTenantFilePath(tenantId, "facturalo_documents.json");
  if (!fs.existsSync(filePath)) return [];
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf-8")) || [];
  } catch {
    return [];
  }
}

export function saveFacturaloDocuments(tenantId: string, docs: FacturaloLocalDocument[]): void {
  const filePath = getTenantFilePath(tenantId, "facturalo_documents.json");
  fs.writeFileSync(filePath, JSON.stringify(docs.slice(0, 1000), null, 2), "utf-8");
}

export function recordFacturaloDocument(
  tenantId: string,
  entry: Omit<FacturaloLocalDocument, "id" | "tenantId" | "createdAt" | "updatedAt">
): FacturaloLocalDocument {
  const docs = loadFacturaloDocuments(tenantId);
  const now = new Date().toISOString();
  const existingIdx = entry.facturaloId
    ? docs.findIndex((d) => d.facturaloId === entry.facturaloId)
    : -1;

  if (existingIdx !== -1) {
    docs[existingIdx] = {
      ...docs[existingIdx],
      ...entry,
      updatedAt: now,
    };
    saveFacturaloDocuments(tenantId, docs);
    return docs[existingIdx];
  }

  const created: FacturaloLocalDocument = {
    id: "fdoc-" + crypto.randomBytes(4).toString("hex"),
    tenantId,
    createdAt: now,
    updatedAt: now,
    ...entry,
  };
  docs.unshift(created);
  saveFacturaloDocuments(tenantId, docs);
  return created;
}

export function loadFacturaloWebhookLogs(tenantId: string): FacturaloWebhookLog[] {
  const filePath = getTenantFilePath(tenantId, "facturalo_webhooks.json");
  if (!fs.existsSync(filePath)) return [];
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf-8")) || [];
  } catch {
    return [];
  }
}

export function saveFacturaloWebhookLogs(tenantId: string, logs: FacturaloWebhookLog[]): void {
  const filePath = getTenantFilePath(tenantId, "facturalo_webhooks.json");
  fs.writeFileSync(filePath, JSON.stringify(logs.slice(0, 300), null, 2), "utf-8");
}

/**
 * Verifica firma HMAC-SHA256 de webhooks de Facturalo API
 */
export function verifyFacturaloWebhookSignature(
  rawBody: string,
  signatureHeader: string | undefined,
  secret: string | undefined
): boolean | null {
  if (!secret) return null;
  if (!signatureHeader) return false;
  try {
    const cleanSig = signatureHeader.replace(/^sha256=/i, "").trim();
    const expected = crypto.createHmac("sha256", secret).update(rawBody || "", "utf8").digest("hex");
    const a = Buffer.from(cleanSig, "utf8");
    const b = Buffer.from(expected, "utf8");
    if (a.length !== b.length) return false;
    return crypto.timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

export function processIncomingFacturaloWebhook(
  tenantId: string,
  payload: any,
  rawBody: string,
  signatureHeader?: string
): { log: FacturaloWebhookLog; updatedDoc?: FacturaloLocalDocument } {
  const cfg = getFacturaloConfig(tenantId);
  const signatureValid = verifyFacturaloWebhookSignature(rawBody, signatureHeader, cfg.webhookSecret);

  const eventName =
    payload?.event ||
    payload?.evento ||
    payload?.type ||
    "facturalo.webhook";

  const docData = payload?.data || payload?.documento || payload?.guia || payload;
  const facturaloDocId = docData?.id || docData?.documentoId || docData?.guiaId || undefined;

  const log: FacturaloWebhookLog = {
    id: "fwh-" + crypto.randomBytes(4).toString("hex"),
    tenantId,
    event: String(eventName),
    receivedAt: new Date().toISOString(),
    signatureValid,
    documentId: facturaloDocId ? String(facturaloDocId) : undefined,
    payload,
  };

  const logs = loadFacturaloWebhookLogs(tenantId);
  logs.unshift(log);
  saveFacturaloWebhookLogs(tenantId, logs);

  // Actualizar estado del documento local si existe
  let updatedDoc: FacturaloLocalDocument | undefined;
  if (facturaloDocId) {
    const docs = loadFacturaloDocuments(tenantId);
    const idx = docs.findIndex((d) => String(d.facturaloId) === String(facturaloDocId));
    if (idx !== -1) {
      const nextStatus =
        eventName === "documento.anulado"
          ? "ANULADA"
          : docData?.estadoSunat || docData?.estado || docData?.status || docs[idx].estadoSunat;

      docs[idx] = {
        ...docs[idx],
        estadoSunat: nextStatus,
        pdfUrl: docData?.enlaces?.pdf || docData?.pdf || docData?.pdfUrl || docs[idx].pdfUrl,
        xmlUrl: docData?.enlaces?.xml || docData?.xml || docData?.xmlUrl || docs[idx].xmlUrl,
        cdrUrl: docData?.enlaces?.cdr || docData?.cdr || docData?.cdrUrl || docs[idx].cdrUrl,
        updatedAt: new Date().toISOString(),
      };
      saveFacturaloDocuments(tenantId, docs);
      updatedDoc = docs[idx];
    }
  }

  return { log, updatedDoc };
}

/**
 * Extrae metadatos estándar de la respuesta de /documentos/enviar o /guias/enviar
 */
export function extractFacturaloDocSummary(
  responseData: any,
  fallbackTipo = "03",
  env: "demo" | "live" | "unknown" = "unknown"
) {
  const d = responseData?.data || responseData || {};
  const enlaces = d.enlaces || d.links || {};
  const serie = d.serie || d.documento?.serie || undefined;
  const correlativo = d.correlativo || d.numero || d.documento?.correlativo || undefined;
  const numeroCompleto =
    d.numeroCompleto ||
    d.numero_completo ||
    (serie && correlativo ? `${serie}-${correlativo}` : undefined);

  return {
    facturaloId: d.id ? String(d.id) : undefined,
    tipoDocumento: String(d.tipoDocumento || d.tipo || fallbackTipo),
    serie,
    correlativo,
    numeroCompleto,
    estadoSunat: d.estadoSunat || d.estado || d.sunat?.estado || "ENVIADO",
    pdfUrl: enlaces.pdf || d.pdf || d.pdfUrl || undefined,
    xmlUrl: enlaces.xml || d.xml || d.xmlUrl || undefined,
    cdrUrl: enlaces.cdr || d.cdr || d.cdrUrl || undefined,
    environment: env,
    raw: d,
  };
}
