import { FastifyPluginAsync, FastifyReply, FastifyRequest } from "fastify";
import crypto from "crypto";
import fs from "fs";
import { resolveTenantId, getTenantFilePath } from "../tenants/tenants.service";
import { FACTURALO_V3_CATALOG, FACTURALO_TOTAL_ENDPOINTS } from "./facturalo.catalog";
import {
  callFacturaloApi,
  detectFacturaloEnvironment,
  extractFacturaloDocSummary,
  getFacturaloConfig,
  loadFacturaloDocuments,
  loadFacturaloWebhookLogs,
  processIncomingFacturaloWebhook,
  recordFacturaloDocument,
  FacturaloResponse,
} from "./facturalo.service";

function sendFacturaloReply(reply: FastifyReply, res: FacturaloResponse) {
  if (res.idempotentReplayed) {
    reply.header("X-Idempotent-Replayed", "true");
  }
  if (res.requestId) {
    reply.header("X-Facturalo-Request-Id", res.requestId);
  }
  if (res.binary) {
    reply.header("Content-Type", res.contentType || "application/octet-stream");
    if (res.contentDisposition) {
      reply.header("Content-Disposition", res.contentDisposition);
    }
    return reply.status(res.status || 200).send(res.binary);
  }
  if (!res.ok) {
    return reply.status(res.status || 400).send({
      success: false,
      status: res.status,
      message: res.error || "Error al comunicarse con Facturalo API v3",
      data: res.data,
    });
  }
  return reply.status(res.status || 200).send({
    success: true,
    status: res.status,
    idempotentReplayed: res.idempotentReplayed || false,
    requestId: res.requestId,
    data: res.data?.data !== undefined ? res.data.data : res.data,
    raw: res.data,
  });
}

function shouldUseAccountToken(apiPath: string): boolean {
  // Endpoints de gestión de cuenta (/empresas, /empresas/{uuid}...) usan user_sk_, excepto /empresas/documentos que usa token de empresa
  if (apiPath === "/empresas" || apiPath.startsWith("/empresas/")) {
    if (apiPath.startsWith("/empresas/documentos")) return false;
    return true;
  }
  return false;
}

export const facturaloRoutes: FastifyPluginAsync = async (fastify) => {
  // ========================================================
  // 1. ESTADO, CONFIGURACIÓN Y CATÁLOGO COMPLETO (113 ENDPOINTS)
  // ========================================================
  fastify.get("/facturalo/status", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const cfg = getFacturaloConfig(tenantId);
    const env = detectFacturaloEnvironment(cfg.token);
    const localDocs = loadFacturaloDocuments(tenantId);
    const webhookLogs = loadFacturaloWebhookLogs(tenantId);
    const host = request.headers.host || "localhost:3000";
    const proto = (request.headers["x-forwarded-proto"] as string) || "https";

    return reply.send({
      success: true,
      data: {
        enabled: cfg.enabled,
        hasToken: Boolean(cfg.token),
        hasAccountToken: Boolean(cfg.accountToken),
        hasWebhookSecret: Boolean(cfg.webhookSecret),
        environment: env,
        baseUrl: cfg.baseUrl,
        series: {
          factura: cfg.defaultFacturaSerie || "F001",
          boleta: cfg.defaultBoletaSerie || "B001",
          notaCredito: cfg.defaultNotaCreditoSerie || "FC01",
          notaDebito: cfg.defaultNotaDebitoSerie || "FD01",
          guia: cfg.defaultGuiaSerie || "T001",
        },
        autoFillVehicle: cfg.autoFillVehicle,
        autoFillIdentity: cfg.autoFillIdentity,
        autoEmitOnPayment: cfg.autoEmitOnPayment,
        webhookReceiverUrl: `${proto}://${host}/api/webhooks/facturalo/${encodeURIComponent(tenantId)}`,
        modulesCount: FACTURALO_V3_CATALOG.length,
        endpointsCount: FACTURALO_TOTAL_ENDPOINTS,
        localDocumentsCount: localDocs.length,
        webhookLogsCount: webhookLogs.length,
      },
    });
  });

  fastify.get("/facturalo/catalog", async (_request, reply) => {
    return reply.send({
      success: true,
      totalModules: FACTURALO_V3_CATALOG.length,
      totalEndpoints: FACTURALO_TOTAL_ENDPOINTS,
      modules: FACTURALO_V3_CATALOG,
    });
  });

  fastify.get("/facturalo/local-documents", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const docs = loadFacturaloDocuments(tenantId);
    return reply.send({ success: true, count: docs.length, data: docs });
  });

  fastify.get("/facturalo/webhooks/logs", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const logs = loadFacturaloWebhookLogs(tenantId);
    return reply.send({ success: true, count: logs.length, data: logs });
  });

  // ========================================================
  // 2. CONSULTAS EN VIVO (RENIEC, SUNAT, MTC, SBS)
  // ========================================================
  fastify.get("/facturalo/consulta/dni/:dni", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { dni } = request.params as { dni: string };
    const clean = (dni || "").replace(/\D/g, "");
    if (clean.length !== 8) {
      return reply.status(400).send({ success: false, message: "El DNI debe tener exactamente 8 dígitos." });
    }
    const res = await callFacturaloApi(tenantId, { method: "GET", path: `/consulta/dni/${clean}` });
    return sendFacturaloReply(reply, res);
  });

  fastify.get("/facturalo/consulta/ruc/:ruc", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { ruc } = request.params as { ruc: string };
    const clean = (ruc || "").replace(/\D/g, "");
    if (clean.length !== 11) {
      return reply.status(400).send({ success: false, message: "El RUC debe tener exactamente 11 dígitos." });
    }
    const res = await callFacturaloApi(tenantId, { method: "GET", path: `/consulta/ruc/${clean}` });
    return sendFacturaloReply(reply, res);
  });

  fastify.get("/facturalo/consulta/ruc/:ruc/anexos", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { ruc } = request.params as { ruc: string };
    const clean = (ruc || "").replace(/\D/g, "");
    const res = await callFacturaloApi(tenantId, { method: "GET", path: `/consulta/ruc/${clean}/anexos` });
    return sendFacturaloReply(reply, res);
  });

  fastify.get("/facturalo/consulta/ruc/:ruc/representantes", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { ruc } = request.params as { ruc: string };
    const clean = (ruc || "").replace(/\D/g, "");
    const res = await callFacturaloApi(tenantId, { method: "GET", path: `/consulta/ruc/${clean}/representantes` });
    return sendFacturaloReply(reply, res);
  });

  fastify.get("/facturalo/consulta/tipo-cambio", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const query = (request.query as Record<string, any>) || {};
    const res = await callFacturaloApi(tenantId, {
      method: "GET",
      path: "/consulta/tipo-cambio",
      query: query.fecha ? { fecha: query.fecha } : undefined,
    });
    return sendFacturaloReply(reply, res);
  });

  fastify.get("/facturalo/consulta/placa/:placa", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { placa } = request.params as { placa: string };
    const clean = (placa || "").replace(/[^A-Za-z0-9]/g, "").toUpperCase();
    const res = await callFacturaloApi(tenantId, { method: "GET", path: `/consulta/placa/${clean}` });
    return sendFacturaloReply(reply, res);
  });

  fastify.get("/facturalo/consulta/placa/:placa/soat", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { placa } = request.params as { placa: string };
    const clean = (placa || "").replace(/[^A-Za-z0-9]/g, "").toUpperCase();
    const res = await callFacturaloApi(tenantId, { method: "GET", path: `/consulta/placa/${clean}/soat` });
    return sendFacturaloReply(reply, res);
  });

  fastify.get("/facturalo/consulta/licencia/:dni", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { dni } = request.params as { dni: string };
    const clean = (dni || "").replace(/\D/g, "");
    const res = await callFacturaloApi(tenantId, { method: "GET", path: `/consulta/licencia/${clean}` });
    return sendFacturaloReply(reply, res);
  });

  // ========================================================
  // 3. DOCUMENTOS ELECTRÓNICOS SUNAT (FACTURA, BOLETA, NC, ND)
  // ========================================================
  fastify.post("/facturalo/documentos/enviar", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = (request.body as any) || {};
    const cfg = getFacturaloConfig(tenantId);
    const env = detectFacturaloEnvironment(cfg.token);
    const idempotencyKey =
      (request.headers["idempotency-key"] as string) ||
      body.idempotencyKey ||
      `tn-doc-${crypto.randomBytes(6).toString("hex")}`;

    const payload = body.documento ? body : { documento: body };
    const res = await callFacturaloApi(tenantId, {
      method: "POST",
      path: "/documentos/enviar",
      body: payload,
      idempotencyKey,
    });

    if (res.ok && res.data) {
      const docInput = payload.documento || {};
      const summary = extractFacturaloDocSummary(
        res.data,
        docInput.tipoDocumento || docInput.tipo || "03",
        env === "live" ? "live" : env === "demo" ? "demo" : "unknown"
      );
      recordFacturaloDocument(tenantId, {
        ...summary,
        invoiceId: body.invoiceId,
        clienteDocumento: docInput.cliente?.numeroDocumento || docInput.cliente?.documento,
        clienteNombre: docInput.cliente?.nombre || docInput.cliente?.razonSocial,
        moneda: docInput.moneda || "PEN",
        total: Number(docInput.total || res.data?.data?.total || 0) || undefined,
        idempotencyKey,
      });
    }

    return sendFacturaloReply(reply, res);
  });

  fastify.post("/facturalo/documentos/validar", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = (request.body as any) || {};
    const payload = body.documento ? body : { documento: body };
    const res = await callFacturaloApi(tenantId, {
      method: "POST",
      path: "/documentos/validar",
      body: payload,
    });
    return sendFacturaloReply(reply, res);
  });

  fastify.post("/facturalo/documentos/anular", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = (request.body as any) || {};
    const payload = body.documento ? body : { documento: body };
    const res = await callFacturaloApi(tenantId, {
      method: "POST",
      path: "/documentos/anular",
      body: payload,
    });
    return sendFacturaloReply(reply, res);
  });

  fastify.get("/facturalo/documentos", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const query = (request.query as Record<string, any>) || {};
    const res = await callFacturaloApi(tenantId, {
      method: "GET",
      path: "/empresas/documentos",
      query,
    });
    return sendFacturaloReply(reply, res);
  });

  fastify.get("/facturalo/documentos/:id", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const res = await callFacturaloApi(tenantId, { method: "GET", path: `/documentos/${encodeURIComponent(id)}` });
    return sendFacturaloReply(reply, res);
  });

  fastify.get("/facturalo/documentos/:id/eventos", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const res = await callFacturaloApi(tenantId, { method: "GET", path: `/documentos/${encodeURIComponent(id)}/eventos` });
    return sendFacturaloReply(reply, res);
  });

  // 3.1 Emisión 1-Click desde un Recibo/Factura de TurboNetwork hacia SUNAT (Facturalo API v3)
  fastify.post("/facturalo/invoices/:invoiceId/emit", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { invoiceId } = request.params as { invoiceId: string };
    const body = (request.body as any) || {};
    const cfg = getFacturaloConfig(tenantId);
    const env = detectFacturaloEnvironment(cfg.token);

    // Cargar recibo y cliente local del tenant
    const invoicesFile = getTenantFilePath(tenantId, "invoices.json");
    const customersFile = getTenantFilePath(tenantId, "customers.json");
    let invoices: any[] = [];
    let customers: any[] = [];
    try {
      if (fs.existsSync(invoicesFile)) invoices = JSON.parse(fs.readFileSync(invoicesFile, "utf-8"));
    } catch {}
    try {
      if (fs.existsSync(customersFile)) customers = JSON.parse(fs.readFileSync(customersFile, "utf-8"));
    } catch {}

    const inv = invoices.find((i: any) => String(i.id) === String(invoiceId));
    if (!inv) {
      return reply.status(404).send({ success: false, message: `Recibo #${invoiceId} no encontrado.` });
    }
    const cust = customers.find((c: any) => String(c.id) === String(inv.customerId));

    const rawDocNum = String(body.clienteDocumento || cust?.documentNumber || cust?.dni || cust?.ruc || "00000000").replace(/\D/g, "");
    const tipoComprobante =
      body.tipoDocumento ||
      (rawDocNum.length === 11 ? "01" : "03"); // 01 Factura (RUC), 03 Boleta (DNI)
    const tipoDocCliente = rawDocNum.length === 11 ? "6" : rawDocNum.length === 8 ? "1" : "0";
    const serie =
      body.serie ||
      (tipoComprobante === "01" ? cfg.defaultFacturaSerie || "F001" : cfg.defaultBoletaSerie || "B001");
    const totalNum = Number(inv.total || inv.amount || 0);

    const documentoPayload: any = {
      tipoDocumento: tipoComprobante,
      serie,
      fechaEmision: new Date().toISOString().slice(0, 10),
      moneda: body.moneda || "PEN",
      formaPago: body.formaPago || "Contado",
      cliente: {
        tipoDocumento: tipoDocCliente,
        numeroDocumento: rawDocNum || "00000000",
        nombre: body.clienteNombre || cust?.name || inv.customerName || "CLIENTES VARIOS",
        direccion: body.clienteDireccion || cust?.address || undefined,
        email: body.clienteEmail || cust?.email || undefined,
      },
      items: [
        {
          codigo: `SRV-${inv.id}`,
          descripcion: inv.concept || `Servicio de Internet - Periodo ${inv.period || ""}`.trim(),
          unidad: "ZZ",
          cantidad: 1,
          precioUnitario: totalNum > 0 ? totalNum : 1,
          afectacionIgv: body.afectacionIgv || "10",
        },
      ],
    };

    const idempotencyKey = `tn-inv-${tenantId}-${inv.id}-${tipoComprobante}`;
    const res = await callFacturaloApi(tenantId, {
      method: "POST",
      path: "/documentos/enviar",
      body: { documento: documentoPayload },
      idempotencyKey,
    });

    if (res.ok && res.data) {
      const summary = extractFacturaloDocSummary(
        res.data,
        tipoComprobante,
        env === "live" ? "live" : env === "demo" ? "demo" : "unknown"
      );
      const localDoc = recordFacturaloDocument(tenantId, {
        ...summary,
        invoiceId: inv.id,
        clienteDocumento: documentoPayload.cliente.numeroDocumento,
        clienteNombre: documentoPayload.cliente.nombre,
        moneda: documentoPayload.moneda,
        total: totalNum,
        idempotencyKey,
      });

      // Guardar referencia SUNAT en el recibo local
      try {
        inv.facturalo = {
          facturaloId: localDoc.facturaloId,
          tipoDocumento: localDoc.tipoDocumento,
          numeroCompleto: localDoc.numeroCompleto,
          estadoSunat: localDoc.estadoSunat,
          pdfUrl: localDoc.pdfUrl,
          xmlUrl: localDoc.xmlUrl,
          cdrUrl: localDoc.cdrUrl,
          emittedAt: localDoc.createdAt,
        };
        fs.writeFileSync(invoicesFile, JSON.stringify(invoices, null, 2), "utf-8");
      } catch {}
    }

    return sendFacturaloReply(reply, res);
  });

  // ========================================================
  // 4. GUÍAS DE REMISIÓN ELECTRÓNICA (GRE REMITENTE / TRANSPORTISTA)
  // ========================================================
  fastify.post("/facturalo/guias/enviar", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = (request.body as any) || {};
    const cfg = getFacturaloConfig(tenantId);
    const env = detectFacturaloEnvironment(cfg.token);
    const idempotencyKey =
      (request.headers["idempotency-key"] as string) ||
      body.idempotencyKey ||
      `tn-gre-${crypto.randomBytes(6).toString("hex")}`;
    const payload = body.guia ? body : { guia: body };

    const res = await callFacturaloApi(tenantId, {
      method: "POST",
      path: "/guias/enviar",
      body: payload,
      idempotencyKey,
    });

    if (res.ok && res.data) {
      const g = payload.guia || {};
      const summary = extractFacturaloDocSummary(
        res.data,
        g.tipoDocumento || "09",
        env === "live" ? "live" : env === "demo" ? "demo" : "unknown"
      );
      recordFacturaloDocument(tenantId, {
        ...summary,
        clienteDocumento: g.destinatario?.numeroDocumento,
        clienteNombre: g.destinatario?.nombre || g.destinatario?.razonSocial,
        idempotencyKey,
      });
    }

    return sendFacturaloReply(reply, res);
  });

  fastify.post("/facturalo/guias/validar", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = (request.body as any) || {};
    const res = await callFacturaloApi(tenantId, {
      method: "POST",
      path: "/guias/validar",
      body: body.guia ? body : { guia: body },
    });
    return sendFacturaloReply(reply, res);
  });

  fastify.post("/facturalo/guias/ticket", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const res = await callFacturaloApi(tenantId, {
      method: "POST",
      path: "/guias/ticket",
      body: request.body || {},
    });
    return sendFacturaloReply(reply, res);
  });

  fastify.get("/facturalo/guias/:id", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const res = await callFacturaloApi(tenantId, { method: "GET", path: `/guias/${encodeURIComponent(id)}` });
    return sendFacturaloReply(reply, res);
  });

  fastify.get("/facturalo/guias/:id/eventos", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const res = await callFacturaloApi(tenantId, { method: "GET", path: `/guias/${encodeURIComponent(id)}/eventos` });
    return sendFacturaloReply(reply, res);
  });

  // ========================================================
  // 5. GATEWAY UNIVERSAL FACTURALO API v3 (COBERTURA TOTAL 113 ENDPOINTS)
  // Soporta: /cajas, /catalogos, /cobranza, /compras, /consulta, /cotizaciones,
  // /cuentas-pago, /documentos, /empresa, /empresas, /guias, /inventario,
  // /notas-venta, /peticiones, /productos, /proveedores, /reportes, /sire, /webhooks
  // ========================================================
  const ALLOWED_V3_PREFIXES = [
    "/cajas",
    "/catalogos",
    "/cobranza",
    "/compras",
    "/consulta",
    "/cotizaciones",
    "/cuentas-pago",
    "/documentos",
    "/empresa",
    "/empresas",
    "/guias",
    "/inventario",
    "/notas-venta",
    "/peticiones",
    "/productos",
    "/proveedores",
    "/reportes",
    "/sire",
    "/webhooks",
  ];

  const handleUniversalV3Proxy = async (request: FastifyRequest, reply: FastifyReply) => {
    const tenantId = resolveTenantId(request);
    const wildcard = ((request.params as any)["*"] || "").replace(/^\/+/, "");
    const targetPath = `/${wildcard}`;

    const isAllowed = ALLOWED_V3_PREFIXES.some(
      (prefix) => targetPath === prefix || targetPath.startsWith(`${prefix}/`)
    );
    if (!isAllowed) {
      return reply.status(400).send({
        success: false,
        message: `Ruta Facturalo API v3 no reconocida: ${targetPath}`,
      });
    }

    const method = request.method.toUpperCase() as "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
    const query = (request.query as Record<string, any>) || {};
    const idempotencyKey = (request.headers["idempotency-key"] as string) || undefined;
    const useAccountToken =
      request.headers["x-facturalo-token-type"] === "account" || shouldUseAccountToken(targetPath);

    const expectBinary =
      targetPath.endsWith(".pdf") ||
      targetPath.endsWith("/reporte") ||
      targetPath.endsWith("/ple") ||
      targetPath.endsWith("/exportar") ||
      targetPath.endsWith("/descargar") ||
      targetPath.endsWith("/vista-previa");

    const res = await callFacturaloApi(tenantId, {
      method,
      path: targetPath,
      query,
      body: method !== "GET" && method !== "DELETE" ? request.body : undefined,
      useAccountToken,
      idempotencyKey,
      expectBinary,
    });

    return sendFacturaloReply(reply, res);
  };

  fastify.all("/facturalo/v3/*", handleUniversalV3Proxy);

  // ========================================================
  // 6. RECEPTOR PÚBLICO DE WEBHOOKS FACTURALO (HMAC-SHA256)
  // ========================================================
  const handleWebhookReceive = async (request: FastifyRequest, reply: FastifyReply) => {
    const params = (request.params as { tenantId?: string }) || {};
    const tenantId = params.tenantId || resolveTenantId(request);
    const rawBody = (request as any).rawBody || JSON.stringify(request.body || {});
    const signatureHeader =
      (request.headers["x-facturalo-signature"] as string) ||
      (request.headers["x-webhook-signature"] as string) ||
      (request.headers["x-signature-256"] as string) ||
      undefined;

    const result = processIncomingFacturaloWebhook(tenantId, request.body || {}, rawBody, signatureHeader);

    if (result.log.signatureValid === false) {
      return reply.status(401).send({
        success: false,
        message: "Firma HMAC-SHA256 de webhook Facturalo inválida.",
      });
    }

    return reply.status(200).send({
      success: true,
      received: true,
      logId: result.log.id,
      event: result.log.event,
      documentUpdated: Boolean(result.updatedDoc),
    });
  };

  fastify.post("/webhooks/facturalo", handleWebhookReceive);
  fastify.post("/webhooks/facturalo/:tenantId", handleWebhookReceive);
};
