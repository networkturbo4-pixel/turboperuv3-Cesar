import { FastifyPluginAsync, FastifyReply } from "fastify";
import { resolveTenantId } from "../tenants/tenants.service";
import { omnichannelDb as db } from "./omnichannel-db";
import {
  OctuviaClient,
  OCTUVIA_DEFAULT_BASE_URL,
  verifyOctuviaWebhookSignatureDetailed,
} from "./octuvia.client";
import { OctuviaApiError, OctuviaWebhookEvent } from "./octuvia.types";
import {
  getOctuviaClient,
  getOctuviaConfig,
  processOctuviaWebhookEvent,
  syncOctuviaAccounts,
  syncOctuviaConversations,
} from "./octuvia.service";
import {
  cleanupVpsMediaFiles,
  getMediaStorageSettings,
  getVpsMediaStorageStats,
  updateMediaStorageSettings,
} from "./vps-media.service";

function handleOctuviaError(reply: FastifyReply, err: unknown) {
  if (err instanceof OctuviaApiError) {
    return reply.status(err.statusCode >= 400 && err.statusCode < 600 ? err.statusCode : 502).send({
      success: false,
      error: err.message,
      code: err.code,
      type: err.type,
      param: err.param,
      request_id: err.requestId,
      doc_url: err.docUrl,
      details: err.details,
    });
  }
  const msg = (err as Error)?.message || "Error inesperado en Octuvia";
  return reply.status(400).send({ success: false, error: msg });
}

function decodeBase64File(input: string, fallbackMime = "application/octet-stream"): {
  buffer: Buffer;
  mimeType: string;
} {
  if (input.startsWith("data:") && input.includes(";base64,")) {
    const meta = input.slice(5, input.indexOf(";base64,"));
    const mimeType = meta.split(";")[0] || fallbackMime;
    const buffer = Buffer.from(input.slice(input.indexOf(";base64,") + 8), "base64");
    return { buffer, mimeType };
  }
  return { buffer: Buffer.from(input, "base64"), mimeType: fallbackMime };
}

/**
 * Resuelve el tenantId dueño de un account_id de Octuvia buscando en channel_connections.
 */
async function resolveTenantForOctuviaAccount(
  accountId: string | undefined,
  fallbackTenant: string
): Promise<string> {
  const acc = String(accountId || "").trim();
  if (!acc) return fallbackTenant;
  try {
    const res = await db.query<{ tenant_id: string }>(
      `SELECT tenant_id FROM channel_connections
       WHERE octuvia_whatsapp_account_id = $1
          OR octuvia_facebook_account_id = $1
          OR octuvia_instagram_account_id = $1
          OR octuvia_accounts_json::text LIKE $2
       LIMIT 1`,
      [acc, `%${acc}%`]
    );
    if (res.rows[0]?.tenant_id) return res.rows[0].tenant_id;
  } catch {
    // fallback
  }
  return fallbackTenant;
}

/**
 * Receptor público de Webhooks de Octuvia (montado en /webhooks/octuvia y /api/webhooks/octuvia).
 * Verifica firma HMAC-SHA256 sobre el cuerpo crudo, resuelve el tenant automáticamente por account_id,
 * responde 200 rápido y procesa el evento.
 */
export const octuviaWebhookRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get("/webhooks/octuvia", async (_request, reply) => {
    return reply.send({ ok: true, service: "octuvia-webhook-receiver" });
  });

  fastify.post("/webhooks/octuvia", async (request, reply) => {
    const rawBody: string =
      typeof (request as any).rawBody === "string"
        ? (request as any).rawBody
        : typeof request.body === "string"
        ? request.body
        : JSON.stringify(request.body ?? {});

    let event: OctuviaWebhookEvent;
    try {
      event = (
        typeof request.body === "object" && request.body !== null
          ? request.body
          : JSON.parse(rawBody || "{}")
      ) as OctuviaWebhookEvent;
    } catch {
      return reply.status(400).send({ success: false, error: "JSON inválido en webhook Octuvia." });
    }

    const q = (request.query as Record<string, any>) || {};
    const fallbackTenant = String(q.tenantId || resolveTenantId(request) || "turbonetwork");
    const eventAccountId = event?.account_id || event?.data?.object?.account_id;
    const tenantId = q.tenantId
      ? String(q.tenantId)
      : await resolveTenantForOctuviaAccount(eventAccountId, fallbackTenant);

    const cfg = await getOctuviaConfig(tenantId);

    // Si hay signing secret configurado, verificar la firma HMAC-SHA256 obligatoriamente
    if (cfg.webhookSecret) {
      const check = verifyOctuviaWebhookSignatureDetailed(
        rawBody,
        request.headers as Record<string, string | string[] | undefined>,
        cfg.webhookSecret
      );
      if (!check.valid) {
        console.warn(
          `[OCTUVIA-WEBHOOK] Firma rechazada (${check.reason}, delta=${check.deltaSeconds ?? "?"}s) para tenant='${tenantId}' type='${event?.type}' account='${eventAccountId || ""}'.`
        );
        return reply.status(400).send({
          success: false,
          reason: check.reason,
          deltaSeconds: check.deltaSeconds,
          tenantId,
          error:
            check.reason === "timestamp_expired"
              ? `Timestamp expirado (diferencia de reloj: ${check.deltaSeconds}s). Sincroniza la hora del servidor (NTP).`
              : check.reason === "missing_headers"
              ? "Faltan cabeceras X-Octuvia-Timestamp o X-Octuvia-Signature."
              : "Firma X-Octuvia-Signature no coincide con el Webhook Signing Secret (whsec_…) guardado en TurboNetwork. Copia el secret de este endpoint o usa 'Registrar Webhook Automático'.",
        });
      }
    }

    try {
      const result = await processOctuviaWebhookEvent(tenantId, event);
      console.log(
        `[OCTUVIA-WEBHOOK] Procesado type='${event?.type}' tenant='${tenantId}' conv=${result.conversationId ?? "-"} dup=${result.duplicate}`
      );
      return reply.status(200).send({
        success: true,
        received: true,
        tenantId,
        ...result,
      });
    } catch (err: any) {
      console.error("[OCTUVIA-WEBHOOK] Error procesando evento:", err?.message || err);
      return reply.status(500).send({ success: false, error: err?.message || "Error interno" });
    }
  });
};

/**
 * Rutas autenticadas /api/octuvia/* que exponen todas las funciones de https://docs.octuvia.com/
 * para todos los canales (WhatsApp, Messenger, Instagram DM).
 */
export const octuviaRoutes: FastifyPluginAsync = async (fastify) => {
  // ==========================================================================
  // 0. CONFIGURACIÓN, PRUEBA DE CONEXIÓN Y SINCRONIZACIÓN
  // ==========================================================================
  fastify.get("/octuvia/config", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const cfg = await getOctuviaConfig(tenantId);
      return reply.send({
        success: true,
        config: {
          enabled: cfg.enabled,
          hasApiKey: Boolean(cfg.apiKey),
          apiKeyPreview: cfg.apiKey
            ? `${cfg.apiKey.slice(0, 14)}••••${cfg.apiKey.slice(-4)}`
            : "",
          baseUrl: cfg.baseUrl,
          hasWebhookSecret: Boolean(cfg.webhookSecret),
          whatsappAccountId: cfg.whatsappAccountId,
          facebookAccountId: cfg.facebookAccountId,
          instagramAccountId: cfg.instagramAccountId,
          accounts: cfg.accounts,
        },
      });
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.put("/octuvia/config", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const b = (request.body as Record<string, any>) || {};
      await db.getOrCreateChannelConnection(tenantId);

      const apiKeyClean =
        typeof b.apiKey === "string" && !b.apiKey.includes("••••") ? b.apiKey.trim() : undefined;
      const secretClean =
        typeof b.webhookSecret === "string" && !b.webhookSecret.includes("••••")
          ? b.webhookSecret.trim()
          : undefined;

      await db.query(
        `UPDATE channel_connections SET
          octuvia_enabled = COALESCE($1, octuvia_enabled),
          octuvia_api_key = COALESCE($2, octuvia_api_key),
          octuvia_base_url = COALESCE(NULLIF($3, ''), octuvia_base_url),
          octuvia_webhook_secret = COALESCE($4, octuvia_webhook_secret),
          octuvia_whatsapp_account_id = COALESCE($5, octuvia_whatsapp_account_id),
          octuvia_facebook_account_id = COALESCE($6, octuvia_facebook_account_id),
          octuvia_instagram_account_id = COALESCE($7, octuvia_instagram_account_id),
          updated_at = CURRENT_TIMESTAMP
         WHERE tenant_id = $8`,
        [
          b.enabled !== undefined ? Boolean(b.enabled) : null,
          apiKeyClean !== undefined ? apiKeyClean : null,
          typeof b.baseUrl === "string" ? b.baseUrl.trim() : "",
          secretClean !== undefined ? secretClean : null,
          b.whatsappAccountId !== undefined ? String(b.whatsappAccountId).trim() : null,
          b.facebookAccountId !== undefined ? String(b.facebookAccountId).trim() : null,
          b.instagramAccountId !== undefined ? String(b.instagramAccountId).trim() : null,
          tenantId,
        ]
      );

      let syncedAccounts: any[] | null = null;
      if (b.autoSyncAccounts !== false) {
        const cfg = await getOctuviaConfig(tenantId);
        if (cfg.apiKey) {
          const synced = await syncOctuviaAccounts(tenantId).catch(() => null);
          if (synced) syncedAccounts = synced.accounts;
        }
      }

      const finalCfg = await getOctuviaConfig(tenantId);
      return reply.send({
        success: true,
        config: {
          enabled: finalCfg.enabled,
          hasApiKey: Boolean(finalCfg.apiKey),
          baseUrl: finalCfg.baseUrl,
          hasWebhookSecret: Boolean(finalCfg.webhookSecret),
          whatsappAccountId: finalCfg.whatsappAccountId,
          facebookAccountId: finalCfg.facebookAccountId,
          instagramAccountId: finalCfg.instagramAccountId,
          accounts: syncedAccounts ?? finalCfg.accounts,
        },
      });
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.post("/octuvia/test-connection", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const b = (request.body as Record<string, any>) || {};
      const cfg = await getOctuviaConfig(tenantId);
      const apiKey =
        typeof b.apiKey === "string" && b.apiKey.trim() && !b.apiKey.includes("••••")
          ? b.apiKey.trim()
          : cfg.apiKey;
      const baseUrl =
        typeof b.baseUrl === "string" && b.baseUrl.trim()
          ? b.baseUrl.trim()
          : cfg.baseUrl || OCTUVIA_DEFAULT_BASE_URL;

      const client = new OctuviaClient({ apiKey, baseUrl });
      const accounts = await client.listAccounts({ limit: 50 });
      return reply.send({
        success: true,
        accounts: accounts.data || [],
        count: (accounts.data || []).length,
      });
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.post("/octuvia/sync", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const b = (request.body as Record<string, any>) || {};
      const accountsRes = await syncOctuviaAccounts(tenantId);
      const convsRes = await syncOctuviaConversations(tenantId, {
        accountId: b.accountId,
        limit: b.limit ? Number(b.limit) : 25,
        includeMessages: b.includeMessages !== false,
      });
      return reply.send({
        success: true,
        ...accountsRes,
        ...convsRes,
      });
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  // ==========================================================================
  // 1. PLATAFORMAS Y CONNECT LINKS
  // ==========================================================================
  fastify.get("/octuvia/platforms", async (request, reply) => {
    try {
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.listPlatforms());
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.get("/octuvia/platforms/:slug", async (request, reply) => {
    try {
      const { slug } = request.params as { slug: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.getPlatform(slug));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.post("/octuvia/connect-links", async (request, reply) => {
    try {
      const client = await getOctuviaClient(resolveTenantId(request));
      const b = (request.body as any) || {};
      const idemKey = request.headers["idempotency-key"] as string | undefined;
      return reply.status(201).send(await client.createConnectLink(b, idemKey));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.get("/octuvia/connect-links/:id", async (request, reply) => {
    try {
      const { id } = request.params as { id: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.getConnectLink(id));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  // ==========================================================================
  // 2. CUENTAS Y CONFIGURACIÓN WHATSAPP
  // ==========================================================================
  fastify.get("/octuvia/accounts", async (request, reply) => {
    try {
      const q = (request.query as any) || {};
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(
        await client.listAccounts({
          platform: q.platform,
          status: q.status,
          cursor: q.cursor,
          limit: q.limit ? Number(q.limit) : undefined,
        })
      );
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.get("/octuvia/accounts/:accountId", async (request, reply) => {
    try {
      const { accountId } = request.params as { accountId: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.getAccount(accountId));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.post("/octuvia/accounts/whatsapp/credentials", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const client = await getOctuviaClient(tenantId);
      const idemKey = request.headers["idempotency-key"] as string | undefined;
      const res = await client.connectWhatsAppCredentials(request.body as any, idemKey);
      syncOctuviaAccounts(tenantId).catch(() => {});
      return reply.status(201).send(res);
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.post("/octuvia/accounts/:accountId/reconnect", async (request, reply) => {
    try {
      const { accountId } = request.params as { accountId: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.reconnectAccount(accountId));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.get("/octuvia/accounts/:accountId/whatsapp/settings", async (request, reply) => {
    try {
      const { accountId } = request.params as { accountId: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.getWhatsAppSettings(accountId));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.post("/octuvia/accounts/:accountId/whatsapp/profile", async (request, reply) => {
    try {
      const { accountId } = request.params as { accountId: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.updateWhatsAppProfile(accountId, (request.body as any) || {}));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.post("/octuvia/accounts/:accountId/whatsapp/profile-picture", async (request, reply) => {
    try {
      const { accountId } = request.params as { accountId: string };
      const b = (request.body as any) || {};
      if (!b.fileBase64) {
        return reply.status(400).send({ success: false, error: "Se requiere fileBase64 (data URL o base64)." });
      }
      const { buffer, mimeType } = decodeBase64File(String(b.fileBase64), b.mimeType || "image/jpeg");
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(
        await client.updateWhatsAppProfilePicture(accountId, buffer, b.filename || "profile.jpg", mimeType)
      );
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.post("/octuvia/accounts/:accountId/whatsapp/timezone", async (request, reply) => {
    try {
      const { accountId } = request.params as { accountId: string };
      const b = (request.body as any) || {};
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.updateWhatsAppTimezone(accountId, String(b.timezone_id || "")));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  // ==========================================================================
  // 3. PLANTILLAS Y FLOWS (WHATSAPP)
  // ==========================================================================
  fastify.get("/octuvia/accounts/:accountId/templates", async (request, reply) => {
    try {
      const { accountId } = request.params as { accountId: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.listTemplates(accountId));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.get("/octuvia/accounts/:accountId/templates/:templateId", async (request, reply) => {
    try {
      const { accountId, templateId } = request.params as { accountId: string; templateId: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.getTemplate(accountId, templateId));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.post("/octuvia/accounts/:accountId/templates", async (request, reply) => {
    try {
      const { accountId } = request.params as { accountId: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      const idemKey = request.headers["idempotency-key"] as string | undefined;
      return reply.status(201).send(await client.createTemplate(accountId, request.body as any, idemKey));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.delete("/octuvia/accounts/:accountId/templates/:templateId", async (request, reply) => {
    try {
      const { accountId, templateId } = request.params as { accountId: string; templateId: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.deleteTemplate(accountId, templateId));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.get("/octuvia/accounts/:accountId/flows", async (request, reply) => {
    try {
      const { accountId } = request.params as { accountId: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.listFlows(accountId));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  // ==========================================================================
  // 4. CONVERSACIONES (TODOS LOS CANALES)
  // ==========================================================================
  fastify.get("/octuvia/conversations", async (request, reply) => {
    try {
      const q = (request.query as any) || {};
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(
        await client.listConversations({
          account_id: q.account_id,
          status: q.status,
          contact_id: q.contact_id,
          updated_after: q.updated_after,
          cursor: q.cursor,
          limit: q.limit ? Number(q.limit) : undefined,
        })
      );
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.get("/octuvia/conversations/:conversationId", async (request, reply) => {
    try {
      const { conversationId } = request.params as { conversationId: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.getConversation(conversationId));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.patch("/octuvia/conversations/:conversationId", async (request, reply) => {
    try {
      const { conversationId } = request.params as { conversationId: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.updateConversation(conversationId, (request.body as any) || {}));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.get("/octuvia/conversations/:conversationId/messages", async (request, reply) => {
    try {
      const { conversationId } = request.params as { conversationId: string };
      const q = (request.query as any) || {};
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(
        await client.listConversationMessages(conversationId, {
          cursor: q.cursor,
          limit: q.limit ? Number(q.limit) : undefined,
        })
      );
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.post("/octuvia/conversations/:conversationId/messages", async (request, reply) => {
    try {
      const { conversationId } = request.params as { conversationId: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      const idemKey = request.headers["idempotency-key"] as string | undefined;
      return reply
        .status(202)
        .send(await client.sendConversationMessage(conversationId, request.body as any, idemKey));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.post("/octuvia/conversations/:conversationId/read", async (request, reply) => {
    try {
      const { conversationId } = request.params as { conversationId: string };
      const b = (request.body as any) || {};
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.markConversationRead(conversationId, b.up_to_message_id));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.post("/octuvia/conversations/:conversationId/typing", async (request, reply) => {
    try {
      const { conversationId } = request.params as { conversationId: string };
      const b = (request.body as any) || {};
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.sendConversationTyping(conversationId, b.action || "typing_on"));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.get("/octuvia/conversations/:conversationId/attributions", async (request, reply) => {
    try {
      const { conversationId } = request.params as { conversationId: string };
      const q = (request.query as any) || {};
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(
        await client.getConversationAttributions(conversationId, {
          cursor: q.cursor,
          limit: q.limit ? Number(q.limit) : undefined,
        })
      );
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  // ==========================================================================
  // 5. MENSAJES DIRECTOS, REACCIONES Y MEDIA (TODOS LOS CANALES)
  // ==========================================================================
  fastify.post("/octuvia/messages", async (request, reply) => {
    try {
      const client = await getOctuviaClient(resolveTenantId(request));
      const idemKey = request.headers["idempotency-key"] as string | undefined;
      return reply.status(202).send(await client.sendMessage(request.body as any, idemKey));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.post("/octuvia/messages/:messageId/reactions", async (request, reply) => {
    try {
      const { messageId } = request.params as { messageId: string };
      const b = (request.body as any) || {};
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.reactToMessage(messageId, String(b.emoji || "")));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.delete("/octuvia/messages/:messageId/reactions", async (request, reply) => {
    try {
      const { messageId } = request.params as { messageId: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.removeMessageReaction(messageId));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.post("/octuvia/media", async (request, reply) => {
    try {
      const b = (request.body as any) || {};
      if (!b.fileBase64) {
        return reply.status(400).send({ success: false, error: "Se requiere fileBase64." });
      }
      const { buffer, mimeType } = decodeBase64File(
        String(b.fileBase64),
        b.mimeType || "application/octet-stream"
      );
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply
        .status(201)
        .send(await client.uploadMedia(buffer, b.filename || "archivo.bin", mimeType, b.profile_id));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.get("/octuvia/media/:mediaId", async (request, reply) => {
    try {
      const { mediaId } = request.params as { mediaId: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.getMedia(mediaId));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  // ==========================================================================
  // 6. WEBHOOKS, EVENTOS Y ENTREGAS
  // ==========================================================================
  fastify.get("/octuvia/webhook-endpoints", async (request, reply) => {
    try {
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.listWebhookEndpoints());
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.get("/octuvia/webhook-endpoints/:id", async (request, reply) => {
    try {
      const { id } = request.params as { id: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.getWebhookEndpoint(id));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.post("/octuvia/webhook-endpoints", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const client = await getOctuviaClient(tenantId);
      const created = await client.createWebhookEndpoint(request.body as any);
      // Si Octuvia devolvió signing_secret, guardarlo automáticamente en channel_connections
      if (created?.signing_secret) {
        await db
          .query(
            `UPDATE channel_connections SET octuvia_webhook_secret = $1, updated_at = CURRENT_TIMESTAMP WHERE tenant_id = $2`,
            [String(created.signing_secret), tenantId]
          )
          .catch(() => {});
      }
      return reply.status(201).send(created);
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.patch("/octuvia/webhook-endpoints/:id", async (request, reply) => {
    try {
      const { id } = request.params as { id: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.updateWebhookEndpoint(id, (request.body as any) || {}));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.delete("/octuvia/webhook-endpoints/:id", async (request, reply) => {
    try {
      const { id } = request.params as { id: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.deleteWebhookEndpoint(id));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.post("/octuvia/webhook-endpoints/:id/rotate-secret", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const { id } = request.params as { id: string };
      const b = (request.body as any) || {};
      const client = await getOctuviaClient(tenantId);
      const rotated = await client.rotateWebhookSecret(
        id,
        b.expire_previous_in_seconds !== undefined ? Number(b.expire_previous_in_seconds) : undefined
      );
      if (rotated?.signing_secret) {
        await db
          .query(
            `UPDATE channel_connections SET octuvia_webhook_secret = $1, updated_at = CURRENT_TIMESTAMP WHERE tenant_id = $2`,
            [String(rotated.signing_secret), tenantId]
          )
          .catch(() => {});
      }
      return reply.send(rotated);
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.post("/octuvia/webhook-endpoints/:id/test", async (request, reply) => {
    try {
      const { id } = request.params as { id: string };
      const b = (request.body as any) || {};
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.testWebhookEndpoint(id, b.type));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.get("/octuvia/events", async (request, reply) => {
    try {
      const q = (request.query as any) || {};
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(
        await client.listEvents({
          cursor: q.cursor,
          limit: q.limit ? Number(q.limit) : undefined,
          type: q.type,
        })
      );
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.get("/octuvia/events/:id", async (request, reply) => {
    try {
      const { id } = request.params as { id: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.getEvent(id));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.get("/octuvia/events/:id/deliveries", async (request, reply) => {
    try {
      const { id } = request.params as { id: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.listEventDeliveries(id));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.get("/octuvia/webhook-deliveries/:id", async (request, reply) => {
    try {
      const { id } = request.params as { id: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.getWebhookDelivery(id));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.post("/octuvia/webhook-deliveries/:id/retry", async (request, reply) => {
    try {
      const { id } = request.params as { id: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.retryWebhookDelivery(id));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.get("/octuvia/local-events", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const q = (request.query as any) || {};
      const limit = Math.min(Math.max(Number(q.limit || 50), 1), 200);
      const res = await db.query(
        `SELECT id, event_id, event_type, platform, account_id, payload_json, processed, error_text, created_at
         FROM octuvia_webhook_events
         WHERE tenant_id = $1
         ORDER BY id DESC
         LIMIT $2`,
        [tenantId, limit]
      );
      return reply.send({ success: true, data: res.rows });
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  // ==========================================================================
  // 7. CONVERSIONES (CAPI)
  // ==========================================================================
  fastify.get("/octuvia/conversions", async (request, reply) => {
    try {
      const q = (request.query as any) || {};
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(
        await client.listConversions({
          account_id: q.account_id,
          conversation_id: q.conversation_id,
          event_name: q.event_name,
          status: q.status,
          cursor: q.cursor,
          limit: q.limit ? Number(q.limit) : undefined,
        })
      );
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.post("/octuvia/conversions", async (request, reply) => {
    try {
      const client = await getOctuviaClient(resolveTenantId(request));
      const idemKey = request.headers["idempotency-key"] as string | undefined;
      return reply.status(201).send(await client.sendConversion(request.body as any, idemKey));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.get("/octuvia/conversions/:id", async (request, reply) => {
    try {
      const { id } = request.params as { id: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.getConversion(id));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  // ==========================================================================
  // 8. COMENTARIOS (FACEBOOK E INSTAGRAM)
  // ==========================================================================
  fastify.get("/octuvia/comments", async (request, reply) => {
    try {
      const q = (request.query as any) || {};
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(
        await client.listComments({
          account_id: q.account_id,
          post_id: q.post_id,
          status: q.status,
          from_business: q.from_business !== undefined ? q.from_business === "true" : undefined,
          created_after: q.created_after,
          cursor: q.cursor,
          limit: q.limit ? Number(q.limit) : undefined,
        })
      );
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.get("/octuvia/comments/posts", async (request, reply) => {
    try {
      const q = (request.query as any) || {};
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(
        await client.listCommentPosts({
          account_id: q.account_id,
          status: q.status,
          from_business: q.from_business !== undefined ? q.from_business === "true" : undefined,
          cursor: q.cursor,
          limit: q.limit ? Number(q.limit) : undefined,
        })
      );
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.get("/octuvia/comments/posts/:postId", async (request, reply) => {
    try {
      const { postId } = request.params as { postId: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.getCommentPost(postId));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.get("/octuvia/comments/posts/:postId/comments", async (request, reply) => {
    try {
      const { postId } = request.params as { postId: string };
      const q = (request.query as any) || {};
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(
        await client.listPostComments(postId, {
          status: q.status,
          from_business: q.from_business !== undefined ? q.from_business === "true" : undefined,
          cursor: q.cursor,
          limit: q.limit ? Number(q.limit) : undefined,
        })
      );
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.get("/octuvia/comments/:id", async (request, reply) => {
    try {
      const { id } = request.params as { id: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.getComment(id));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.get("/octuvia/comments/:id/replies", async (request, reply) => {
    try {
      const { id } = request.params as { id: string };
      const q = (request.query as any) || {};
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(
        await client.listCommentReplies(id, {
          status: q.status,
          cursor: q.cursor,
          limit: q.limit ? Number(q.limit) : undefined,
        })
      );
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.post("/octuvia/comments/:id/replies", async (request, reply) => {
    try {
      const { id } = request.params as { id: string };
      const b = (request.body as any) || {};
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.status(201).send(await client.replyToComment(id, String(b.text || "")));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.post("/octuvia/comments/:id/private-reply", async (request, reply) => {
    try {
      const { id } = request.params as { id: string };
      const b = (request.body as any) || {};
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.status(201).send(await client.privateReplyToComment(id, String(b.text || "")));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.post("/octuvia/comments/:id/hide", async (request, reply) => {
    try {
      const { id } = request.params as { id: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.hideComment(id));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.post("/octuvia/comments/:id/unhide", async (request, reply) => {
    try {
      const { id } = request.params as { id: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.unhideComment(id));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.post("/octuvia/comments/:id/like", async (request, reply) => {
    try {
      const { id } = request.params as { id: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.likeComment(id));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.post("/octuvia/comments/:id/unlike", async (request, reply) => {
    try {
      const { id } = request.params as { id: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.unlikeComment(id));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.delete("/octuvia/comments/:id", async (request, reply) => {
    try {
      const { id } = request.params as { id: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.deleteComment(id));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  // ==========================================================================
  // 9. MENCIONES Y ETIQUETAS
  // ==========================================================================
  fastify.get("/octuvia/mentions", async (request, reply) => {
    try {
      const q = (request.query as any) || {};
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(
        await client.listMentions({
          account_id: q.account_id,
          type: q.type,
          platform: q.platform,
          created_after: q.created_after,
          cursor: q.cursor,
          limit: q.limit ? Number(q.limit) : undefined,
        })
      );
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.get("/octuvia/mentions/:id", async (request, reply) => {
    try {
      const { id } = request.params as { id: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.getMention(id));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.post("/octuvia/mentions/:id/replies", async (request, reply) => {
    try {
      const { id } = request.params as { id: string };
      const b = (request.body as any) || {};
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.status(201).send(await client.replyToMention(id, String(b.text || "")));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  // ==========================================================================
  // 10. LEADS Y FORMULARIOS
  // ==========================================================================
  fastify.get("/octuvia/leads", async (request, reply) => {
    try {
      const q = (request.query as any) || {};
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(
        await client.listLeads({
          account_id: q.account_id,
          form_id: q.form_id,
          created_after: q.created_after,
          cursor: q.cursor,
          limit: q.limit ? Number(q.limit) : undefined,
        })
      );
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.get("/octuvia/leads/forms", async (request, reply) => {
    try {
      const q = (request.query as any) || {};
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(
        await client.listLeadForms({
          account_id: q.account_id,
          cursor: q.cursor,
          limit: q.limit ? Number(q.limit) : undefined,
        })
      );
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.get("/octuvia/leads/forms/:id", async (request, reply) => {
    try {
      const { id } = request.params as { id: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.getLeadForm(id));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.get("/octuvia/leads/forms/:id/leads", async (request, reply) => {
    try {
      const { id } = request.params as { id: string };
      const q = (request.query as any) || {};
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(
        await client.listLeadFormLeads(id, {
          cursor: q.cursor,
          limit: q.limit ? Number(q.limit) : undefined,
        })
      );
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.get("/octuvia/leads/:id", async (request, reply) => {
    try {
      const { id } = request.params as { id: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.getLead(id));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  // ==========================================================================
  // 11. DIAGNÓSTICO
  // ==========================================================================
  fastify.get("/octuvia/diagnostics/requests", async (request, reply) => {
    try {
      const q = (request.query as any) || {};
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(
        await client.listDiagnosticRequests({
          correlation_id: q.correlation_id,
          status_class: q.status_class,
          error_code: q.error_code,
          created_after: q.created_after,
          cursor: q.cursor,
          limit: q.limit ? Number(q.limit) : undefined,
        })
      );
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.get("/octuvia/diagnostics/requests/:id", async (request, reply) => {
    try {
      const { id } = request.params as { id: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.getDiagnosticRequest(id));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.get("/octuvia/diagnostics/messages/:messageId/trace", async (request, reply) => {
    try {
      const { messageId } = request.params as { messageId: string };
      const client = await getOctuviaClient(resolveTenantId(request));
      return reply.send(await client.getMessageTrace(messageId));
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  // ==========================================================================
  // 12. ALMACENAMIENTO VPS, COMPRESIÓN Y LIMPIEZA AUTOMÁTICA / MANUAL
  // ==========================================================================
  fastify.get("/media/storage/stats", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const [settings, stats] = await Promise.all([
        getMediaStorageSettings(tenantId),
        Promise.resolve(getVpsMediaStorageStats()),
      ]);
      return reply.send({ success: true, settings, stats });
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.put("/media/storage/settings", async (request, reply) => {
    try {
      const tenantId = resolveTenantId(request);
      const b = (request.body as any) || {};
      const updated = await updateMediaStorageSettings(tenantId, {
        vpsStorageEnabled: b.vpsStorageEnabled,
        compressEnabled: b.compressEnabled,
        publicBaseUrl: b.publicBaseUrl,
        autoCleanupEnabled: b.autoCleanupEnabled,
        autoCleanupDays: b.autoCleanupDays,
        autoCleanupTypes: b.autoCleanupTypes,
      });
      return reply.send({ success: true, settings: updated });
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });

  fastify.post("/media/storage/cleanup", async (request, reply) => {
    try {
      const b = (request.body as any) || {};
      const olderThanDays = b.olderThanDays !== undefined ? Number(b.olderThanDays) : 30;
      const types = Array.isArray(b.types) ? b.types : undefined;
      const result = await cleanupVpsMediaFiles({ olderThanDays, types });
      const stats = getVpsMediaStorageStats();
      return reply.send({ success: true, ...result, stats });
    } catch (err) {
      return handleOctuviaError(reply, err);
    }
  });
};
