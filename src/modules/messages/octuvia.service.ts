import fs from "fs";
import path from "path";
import crypto from "crypto";
import { omnichannelDb as db } from "./omnichannel-db";
import { OctuviaClient, OCTUVIA_DEFAULT_BASE_URL } from "./octuvia.client";
import {
  OctuviaAccount,
  OctuviaConversation,
  OctuviaInteractivePayload,
  OctuviaLocationPayload,
  OctuviaContactCardPayload,
  OctuviaMessage,
  OctuviaMessageType,
  OctuviaTemplateSendPayload,
  OctuviaWebhookEvent,
  SendConversationMessagePayload,
  SendDirectMessagePayload,
} from "./octuvia.types";
import { normalizeChannelHandle } from "./handle-utils";
import { applyReaction } from "./message-utils";
import { emitInboxEvent } from "./whatsapp-qr-service";
import { MobilePushService } from "../mobile/push.service";
import { processInboundConversation } from "../bot/bot.engine";
import {
  buildSignedVpsMediaUrl,
  compressMediaFileInPlace,
  downloadRemoteMediaToVps,
  getMediaStorageSettings,
  MediaCategory,
  OMNICHANNEL_MEDIA_DIR,
} from "./vps-media.service";

export interface OctuviaTenantConfig {
  enabled: boolean;
  apiKey: string;
  baseUrl: string;
  webhookSecret: string;
  whatsappAccountId: string;
  facebookAccountId: string;
  instagramAccountId: string;
  accounts: OctuviaAccount[];
}

export async function getOctuviaConfig(tenantId = "turbonetwork"): Promise<OctuviaTenantConfig> {
  const row = (await db.getOrCreateChannelConnection(tenantId)) || {};
  const apiKey = String(row.octuvia_api_key || process.env.OCTUVIA_API_KEY || "").trim();
  const baseUrl = String(
    row.octuvia_base_url || process.env.OCTUVIA_BASE_URL || OCTUVIA_DEFAULT_BASE_URL
  ).trim();
  const webhookSecret = String(
    row.octuvia_webhook_secret || process.env.OCTUVIA_WEBHOOK_SECRET || ""
  ).trim();

  let accounts: OctuviaAccount[] = [];
  try {
    if (Array.isArray(row.octuvia_accounts_json)) {
      accounts = row.octuvia_accounts_json;
    } else if (typeof row.octuvia_accounts_json === "string" && row.octuvia_accounts_json) {
      accounts = JSON.parse(row.octuvia_accounts_json);
    }
  } catch {
    accounts = [];
  }

  return {
    enabled: Boolean(row.octuvia_enabled) && Boolean(apiKey),
    apiKey,
    baseUrl: baseUrl || OCTUVIA_DEFAULT_BASE_URL,
    webhookSecret,
    whatsappAccountId: String(row.octuvia_whatsapp_account_id || "").trim(),
    facebookAccountId: String(row.octuvia_facebook_account_id || "").trim(),
    instagramAccountId: String(row.octuvia_instagram_account_id || "").trim(),
    accounts,
  };
}

export async function getOctuviaClient(tenantId = "turbonetwork"): Promise<OctuviaClient> {
  const cfg = await getOctuviaConfig(tenantId);
  if (!cfg.apiKey) {
    throw new Error(
      "Octuvia API Key no configurada. Configúrala en Conexiones → Octuvia Omnicanal o mediante OCTUVIA_API_KEY."
    );
  }
  return new OctuviaClient({ apiKey: cfg.apiKey, baseUrl: cfg.baseUrl });
}

export function resolveOctuviaAccountIdForChannel(
  cfg: OctuviaTenantConfig,
  channel: string
): string {
  const ch = String(channel || "").toLowerCase();
  if (ch === "whatsapp") {
    return (
      cfg.whatsappAccountId ||
      cfg.accounts.find((a) => a.platform === "whatsapp" && a.status === "active")?.id ||
      cfg.accounts.find((a) => a.platform === "whatsapp")?.id ||
      ""
    );
  }
  if (ch === "facebook" || ch === "messenger") {
    return (
      cfg.facebookAccountId ||
      cfg.accounts.find((a) => a.platform === "facebook" && a.status === "active")?.id ||
      cfg.accounts.find((a) => a.platform === "facebook")?.id ||
      ""
    );
  }
  if (ch === "instagram") {
    return (
      cfg.instagramAccountId ||
      cfg.accounts.find((a) => a.platform === "instagram" && a.status === "active")?.id ||
      cfg.accounts.find((a) => a.platform === "instagram")?.id ||
      ""
    );
  }
  return cfg.accounts.find((a) => a.platform === ch)?.id || "";
}

export function mapOctuviaPlatformToChannel(platform?: string): "whatsapp" | "facebook" | "instagram" | "tiktok" {
  const p = String(platform || "").toLowerCase();
  if (p === "facebook" || p === "messenger") return "facebook";
  if (p === "instagram" || p === "instagram_dm") return "instagram";
  if (p === "tiktok") return "tiktok";
  return "whatsapp";
}

function formatTimeLabel(isoDate?: string | null): string {
  const d = isoDate ? new Date(isoDate) : new Date();
  if (Number.isNaN(d.getTime())) return new Date().toTimeString().slice(0, 5);
  try {
    return d.toLocaleTimeString("es-PE", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: process.env.TIMEZONE || process.env.TZ || "America/Lima",
    });
  } catch {
    return d.toTimeString().slice(0, 5);
  }
}

function pickAvatarColor(seed: string): string {
  const palette = ["#4f46e5", "#0ea5e9", "#10b981", "#f59e0b", "#ec4899", "#8b5cf6", "#14b8a6"];
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return palette[hash % palette.length];
}

/**
 * Extrae texto, media y metadatos de un objeto Message de Octuvia (entrante o saliente)
 * compatible con WhatsApp, Messenger e Instagram DM.
 */
export function extractOctuviaMessageFields(msg: OctuviaMessage): {
  body: string;
  messageType: string;
  mediaType: "none" | "image" | "video" | "audio" | "document" | "sticker";
  mediaUrl: string;
  mediaFilename: string;
  mediaMimetype: string;
  interactiveJson: any;
  metadataJson: Record<string, any>;
} {
  const type = String(msg.type || "text").toLowerCase();
  const content = (msg.content || {}) as Record<string, any>;
  let body = "";
  let mediaType: "none" | "image" | "video" | "audio" | "document" | "sticker" = "none";
  let mediaUrl = "";
  let mediaFilename = "";
  let mediaMimetype = "";
  let interactiveJson: any = null;
  const metadataJson: Record<string, any> = {
    ...(msg.metadata || {}),
    octuvia_type: type,
    platform_message_id: msg.platform_message_id || null,
    source: msg.source || null,
  };

  if (type === "text") {
    body = String(content.text?.body ?? content.body ?? "");
  } else if (type === "image" || type === "video" || type === "audio" || type === "document" || type === "sticker") {
    mediaType = type;
    const mediaObj = content[type] || content.media || {};
    mediaUrl = String(mediaObj.url || mediaObj.link || "");
    mediaFilename = String(mediaObj.filename || "");
    mediaMimetype = String(mediaObj.mime_type || mediaObj.mimetype || "");
    if (mediaObj.id || mediaObj.media_id) {
      metadataJson.octuvia_media_id = mediaObj.id || mediaObj.media_id;
    }
    body = String(mediaObj.caption || "");
    if (!body) {
      if (type === "image") body = "[Foto]";
      else if (type === "video") body = "[Video]";
      else if (type === "document") body = `[Documento: ${mediaFilename || "Archivo"}]`;
      else if (type === "audio") body = "";
      else if (type === "sticker") body = "";
    }
  } else if (type === "template") {
    const tpl = content.template || {};
    body = String(tpl.rendered_body || tpl.body || `[Plantilla: ${tpl.name || tpl.id || "WhatsApp"}]`);
    metadataJson.template = tpl;
  } else if (type === "location") {
    const loc = content.location || {};
    const label = [loc.name, loc.address].filter(Boolean).join(" — ");
    body = label
      ? `📍 ${label} (${loc.latitude}, ${loc.longitude})`
      : `📍 Ubicación: ${loc.latitude}, ${loc.longitude}`;
    metadataJson.location = loc;
  } else if (type === "contacts") {
    const contacts = Array.isArray(content.contacts) ? content.contacts : [];
    const names = contacts
      .map((c: any) => c?.name?.formatted_name || c?.name?.first_name || "Contacto")
      .join(", ");
    body = `👤 Contacto compartido: ${names || "vCard"}`;
    metadataJson.contacts = contacts;
  } else if (type === "interactive") {
    interactiveJson = content.interactive || content;
    const rawBody =
      typeof interactiveJson?.body === "string"
        ? interactiveJson.body
        : interactiveJson?.body?.text || "";
    body = rawBody || `[Mensaje interactivo: ${interactiveJson?.type || "botones"}]`;
  } else if (type === "interactive_reply") {
    const reply = content.interactive_reply || content;
    interactiveJson = reply;
    body = String(reply.title || reply.text || reply.id || "[Respuesta interactiva]");
    metadataJson.interactive_reply = reply;
  } else if (type === "story_mention") {
    const sm = content.story_mention || {};
    body = sm.url ? `📸 Te mencionó en una historia: ${sm.url}` : "📸 Te mencionó en su historia";
    if (sm.url) {
      mediaType = "image";
      mediaUrl = sm.url;
    }
    metadataJson.story_mention = sm;
  } else if (type === "story_reply") {
    const sr = content.story_reply || {};
    const txt = content.text?.body || sr.text || "";
    body = txt ? `↩️ [Respuesta a historia] ${txt}` : "↩️ Respondió a tu historia";
    metadataJson.story_reply = sr;
  } else {
    const shareUrl = content.share?.url || content.unsupported?.url || "";
    body =
      String(content.text?.body || "") ||
      (shareUrl ? `🔗 Contenido compartido: ${shareUrl}` : `[Mensaje ${type}]`);
    metadataJson.raw_content = content;
  }

  return {
    body,
    messageType: type,
    mediaType,
    mediaUrl,
    mediaFilename,
    mediaMimetype,
    interactiveJson,
    metadataJson,
  };
}

/**
 * Descarga un archivo entrante de Octuvia a nuestro VPS (data/media/) y lo comprime sin pérdida visible
 * para que nunca expire (Octuvia expira URLs en 1h) y no consuma cuota del proveedor.
 */
async function mirrorIncomingMediaToVps(
  tenantId: string,
  extracted: ReturnType<typeof extractOctuviaMessageFields>,
  existingClient?: OctuviaClient
): Promise<ReturnType<typeof extractOctuviaMessageFields>> {
  if (!extracted || extracted.mediaType === "none") return extracted;
  if (extracted.mediaUrl && extracted.mediaUrl.startsWith("/media/")) return extracted;

  try {
    const storageCfg = await getMediaStorageSettings(tenantId);
    if (!storageCfg.vpsStorageEnabled) return extracted;

    let remoteUrl = extracted.mediaUrl || "";
    const octMediaId = String(extracted.metadataJson?.octuvia_media_id || "").trim();
    if (!remoteUrl && octMediaId) {
      try {
        const client = existingClient || (await getOctuviaClient(tenantId));
        const mediaInfo = await client.getMedia(octMediaId);
        if (mediaInfo?.url) remoteUrl = mediaInfo.url;
      } catch {
        // continuar sin descargar si Octuvia no devuelve URL
      }
    }

    if (!remoteUrl || !/^https?:\/\//i.test(remoteUrl)) return extracted;

    const saved = await downloadRemoteMediaToVps({
      remoteUrl,
      category: extracted.mediaType as MediaCategory,
      mimeType: extracted.mediaMimetype,
      filename: extracted.mediaFilename,
      compress: storageCfg.compressEnabled,
    });

    if (saved) {
      return {
        ...extracted,
        mediaUrl: saved.localUrl,
        mediaFilename: extracted.mediaFilename || saved.filename,
        mediaMimetype: extracted.mediaMimetype || saved.mimeType,
        metadataJson: {
          ...extracted.metadataJson,
          vps_cached: true,
          vps_bytes: saved.bytes,
        },
      };
    }
  } catch (err) {
    console.warn("[OCTUVIA-VPS-MEDIA] Error guardando media entrante en VPS:", (err as Error).message);
  }
  return extracted;
}

/**
 * Resuelve un archivo local (/media/...) o dataURL para enviarlo por Octuvia:
 * - Si el almacenamiento VPS está activo y hay dominio HTTPS público, comprime el archivo en el VPS
 *   y entrega una URL firmada temporal (HMAC-SHA256) sin consumir cuota POST /media de Octuvia.
 * - Si no hay dominio HTTPS (ej. localhost), hace fallback automático a POST /media de Octuvia.
 */
async function uploadLocalMediaToOctuvia(
  client: OctuviaClient,
  mediaUrl: string,
  mediaFilename?: string,
  mediaMimetype?: string,
  tenantId = "turbonetwork",
  category?: MediaCategory
): Promise<{ media_id?: string; url?: string; link?: string }> {
  if (!mediaUrl) return {};

  // Si ya es un media_id de Octuvia (med_...)
  if (mediaUrl.startsWith("med_")) {
    return { media_id: mediaUrl };
  }

  // Si es una URL pública http(s)
  if (/^https?:\/\//i.test(mediaUrl)) {
    return { url: mediaUrl, link: mediaUrl };
  }

  const storageCfg = await getMediaStorageSettings(tenantId).catch(() => ({
    vpsStorageEnabled: true,
    compressEnabled: true,
    publicBaseUrl: "",
    autoCleanupEnabled: false,
    autoCleanupDays: 30,
    autoCleanupTypes: ["image", "video", "audio", "document", "sticker"] as MediaCategory[],
  }));
  const canUseVpsSignedUrl =
    storageCfg.vpsStorageEnabled && /^https:\/\//i.test(String(storageCfg.publicBaseUrl || "").trim());

  // Si es un data URL base64
  if (mediaUrl.startsWith("data:") && mediaUrl.includes(";base64,")) {
    const meta = mediaUrl.slice(5, mediaUrl.indexOf(";base64,"));
    const mime = mediaMimetype || meta.split(";")[0] || "application/octet-stream";
    const buf = Buffer.from(mediaUrl.slice(mediaUrl.indexOf(";base64,") + 8), "base64");
    const filename = mediaFilename || `upload_${Date.now()}.bin`;

    if (canUseVpsSignedUrl) {
      if (!fs.existsSync(OMNICHANNEL_MEDIA_DIR)) fs.mkdirSync(OMNICHANNEL_MEDIA_DIR, { recursive: true });
      const ext = filename.includes(".") ? filename.split(".").pop()!.replace(/[^a-z0-9]/gi, "").slice(0, 8) : "bin";
      const savedName = `vps_${category || "file"}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}.${ext}`;
      let finalPath = path.join(OMNICHANNEL_MEDIA_DIR, savedName);
      fs.writeFileSync(finalPath, buf);
      if (storageCfg.compressEnabled && category) {
        const comp = await compressMediaFileInPlace(finalPath, category);
        finalPath = comp.finalPath;
      }
      const signed = buildSignedVpsMediaUrl(storageCfg.publicBaseUrl, path.basename(finalPath), 900);
      return { url: signed, link: signed };
    }

    const uploaded = await client.uploadMedia(buf, filename, mime);
    return { media_id: uploaded.id };
  }

  // Si es un archivo local guardado en /media/...
  if (mediaUrl.startsWith("/media/")) {
    const safeName = path.basename(mediaUrl);
    let fullPath = path.join(OMNICHANNEL_MEDIA_DIR, safeName);
    if (fs.existsSync(fullPath)) {
      if (storageCfg.compressEnabled && category) {
        const comp = await compressMediaFileInPlace(fullPath, category);
        fullPath = comp.finalPath;
      }
      if (canUseVpsSignedUrl) {
        const signed = buildSignedVpsMediaUrl(storageCfg.publicBaseUrl, path.basename(fullPath), 900);
        return { url: signed, link: signed };
      }
      const buf = fs.readFileSync(fullPath);
      const uploaded = await client.uploadMedia(
        buf,
        mediaFilename || path.basename(fullPath),
        mediaMimetype || "application/octet-stream"
      );
      return { media_id: uploaded.id };
    }
  }

  return {};
}

export interface DispatchOctuviaMessageOptions {
  type?: OctuviaMessageType;
  body?: string;
  previewUrl?: boolean;
  mediaType?: "none" | "image" | "video" | "audio" | "document" | "sticker";
  mediaUrl?: string;
  mediaId?: string;
  mediaFilename?: string;
  mediaMimetype?: string;
  template?: OctuviaTemplateSendPayload;
  interactive?: OctuviaInteractivePayload;
  location?: OctuviaLocationPayload;
  contacts?: OctuviaContactCardPayload[];
  replyToOctuviaMessageId?: string;
  tag?: "human_agent";
  metadata?: Record<string, string>;
  idempotencyKey?: string;
}

export interface DispatchOctuviaResult {
  success: boolean;
  octuviaMessageId?: string;
  octuviaConversationId?: string;
  status?: string;
  error?: string;
  raw?: OctuviaMessage;
}

/**
 * Envía un mensaje a través de Octuvia para cualquier canal (WhatsApp, Messenger, Instagram DM).
 * Respeta automáticamente las reglas de cada canal:
 * - Usa POST /conversations/{id}/messages si existe octuvia_conversation_id, o POST /messages en caso contrario.
 * - Sube archivos locales automáticamente vía POST /media.
 * - En Facebook/Instagram, envía el caption como segundo mensaje si se adjuntó media + texto.
 * - Aplica tag: "human_agent" en Facebook/Instagram cuando la ventana de 24h cerró pero la ventana de 7d sigue abierta.
 */
export async function dispatchOctuviaMessageForConversation(
  tenantId: string,
  conv: {
    id: number;
    channel: string;
    contact_handle: string;
    octuvia_conversation_id?: string | null;
    octuvia_account_id?: string | null;
    window_expires_at?: string | Date | null;
    human_agent_window_expires_at?: string | Date | null;
  },
  options: DispatchOctuviaMessageOptions
): Promise<DispatchOctuviaResult> {
  try {
    const cfg = await getOctuviaConfig(tenantId);
    if (!cfg.enabled || !cfg.apiKey) {
      return { success: false, error: "Octuvia no está habilitado o falta la API key." };
    }

    const client = new OctuviaClient({ apiKey: cfg.apiKey, baseUrl: cfg.baseUrl });
    const channel = mapOctuviaPlatformToChannel(conv.channel);
    const accountId =
      String(conv.octuvia_account_id || "").trim() ||
      resolveOctuviaAccountIdForChannel(cfg, channel);

    if (!accountId && !conv.octuvia_conversation_id) {
      return {
        success: false,
        error: `No hay una cuenta de Octuvia configurada para el canal ${channel}.`,
      };
    }

    // Determinar tipo de mensaje
    let msgType: OctuviaMessageType = options.type || "text";
    if (!options.type) {
      if (options.template) msgType = "template";
      else if (options.interactive) msgType = "interactive";
      else if (options.location) msgType = "location";
      else if (options.contacts && options.contacts.length > 0) msgType = "contacts";
      else if (options.mediaType && options.mediaType !== "none") msgType = options.mediaType;
      else msgType = "text";
    }

    // Ventana de 24h / human_agent para Facebook e Instagram
    let resolvedTag: "human_agent" | undefined = options.tag;
    if (!resolvedTag && (channel === "facebook" || channel === "instagram")) {
      const now = Date.now();
      const win24 = conv.window_expires_at ? new Date(conv.window_expires_at).getTime() : null;
      const win7d = conv.human_agent_window_expires_at
        ? new Date(conv.human_agent_window_expires_at).getTime()
        : null;
      if (win24 && now > win24 && (!win7d || now < win7d)) {
        resolvedTag = "human_agent";
      }
    }

    const basePayload: SendConversationMessagePayload = {
      type: msgType,
    };

    if (options.replyToOctuviaMessageId) {
      basePayload.reply_to = options.replyToOctuviaMessageId;
    }
    if (resolvedTag && (channel === "facebook" || channel === "instagram")) {
      basePayload.tag = resolvedTag;
    }
    if (options.metadata && Object.keys(options.metadata).length > 0) {
      basePayload.metadata = options.metadata;
    }

    let followUpCaptionForFbIg = "";

    if (msgType === "text") {
      basePayload.text = {
        body: String(options.body || ""),
        ...(options.previewUrl !== undefined ? { preview_url: options.previewUrl } : {}),
      };
    } else if (msgType === "template" && options.template) {
      basePayload.template = options.template;
    } else if (msgType === "interactive" && options.interactive) {
      basePayload.interactive = options.interactive;
    } else if (msgType === "location" && options.location) {
      basePayload.location = options.location;
    } else if (msgType === "contacts" && options.contacts) {
      basePayload.contacts = options.contacts;
    } else if (["image", "video", "audio", "document", "sticker"].includes(msgType)) {
      const ref = options.mediaId
        ? { media_id: options.mediaId }
        : await uploadLocalMediaToOctuvia(
            client,
            options.mediaUrl || "",
            options.mediaFilename,
            options.mediaMimetype,
            tenantId,
            msgType as MediaCategory
          );

      const mediaPayload: Record<string, any> = {};
      if (ref.media_id) mediaPayload.media_id = ref.media_id;
      else if (ref.url) {
        if (channel === "facebook" || channel === "instagram") {
          mediaPayload.link = ref.url;
        } else {
          mediaPayload.url = ref.url;
        }
      }

      if (msgType === "document" && options.mediaFilename) {
        mediaPayload.filename = options.mediaFilename;
      }

      const captionText = String(options.body || "").trim();
      if (captionText && !captionText.startsWith("[")) {
        if (channel === "whatsapp" && (msgType === "image" || msgType === "video" || msgType === "document")) {
          mediaPayload.caption = captionText;
        } else if (channel === "facebook" || channel === "instagram") {
          followUpCaptionForFbIg = captionText;
        }
      }

      (basePayload as any)[msgType] = mediaPayload;
    }

    const idemKey = options.idempotencyKey || `tn_${conv.id}_${crypto.randomUUID()}`;
    let res: OctuviaMessage;

    if (conv.octuvia_conversation_id) {
      res = await client.sendConversationMessage(conv.octuvia_conversation_id, basePayload, idemKey);
    } else {
      const to =
        channel === "whatsapp"
          ? normalizeChannelHandle("whatsapp", conv.contact_handle)
          : String(conv.contact_handle || "").trim();
      const directPayload: SendDirectMessagePayload = {
        account_id: accountId,
        to,
        ...basePayload,
      };
      res = await client.sendMessage(directPayload, idemKey);
    }

    // Guardar octuvia_conversation_id si la conversación se creó al vuelo en Octuvia
    const returnedConvId = res.conversation_id || conv.octuvia_conversation_id || "";
    if (returnedConvId && returnedConvId !== conv.octuvia_conversation_id) {
      await db
        .query(
          `UPDATE omnichannel_conversations
           SET octuvia_conversation_id = $1,
               octuvia_account_id = COALESCE(NULLIF($2, ''), octuvia_account_id)
           WHERE id = $3`,
          [returnedConvId, accountId, conv.id]
        )
        .catch(() => {});
    }

    // En Facebook/Instagram no existe caption en archivos: enviar el texto como segundo mensaje
    if (followUpCaptionForFbIg) {
      const captionPayload: SendConversationMessagePayload = {
        type: "text",
        text: { body: followUpCaptionForFbIg },
        ...(resolvedTag ? { tag: resolvedTag } : {}),
      };
      if (returnedConvId) {
        await client
          .sendConversationMessage(returnedConvId, captionPayload, `${idemKey}_cap`)
          .catch(() => {});
      } else if (accountId) {
        await client
          .sendMessage(
            {
              account_id: accountId,
              to: String(conv.contact_handle || "").trim(),
              ...captionPayload,
            },
            `${idemKey}_cap`
          )
          .catch(() => {});
      }
    }

    return {
      success: true,
      octuviaMessageId: res.id || "",
      octuviaConversationId: returnedConvId,
      status: res.status || "queued",
      raw: res,
    };
  } catch (err: any) {
    return {
      success: false,
      error: err?.message || "Error enviando mensaje por Octuvia",
    };
  }
}

/**
 * Sincroniza las cuentas conectadas en Octuvia (WhatsApp, Messenger, Instagram) y actualiza channel_connections.
 */
export async function syncOctuviaAccounts(tenantId = "turbonetwork"): Promise<{
  accounts: OctuviaAccount[];
  whatsappAccountId: string;
  facebookAccountId: string;
  instagramAccountId: string;
}> {
  const client = await getOctuviaClient(tenantId);
  const cfg = await getOctuviaConfig(tenantId);
  const res = await client.listAccounts({ limit: 100 });
  const accounts = Array.isArray(res.data) ? res.data : [];

  const waId =
    cfg.whatsappAccountId ||
    accounts.find((a) => a.platform === "whatsapp" && a.status === "active")?.id ||
    accounts.find((a) => a.platform === "whatsapp")?.id ||
    "";
  const fbId =
    cfg.facebookAccountId ||
    accounts.find((a) => a.platform === "facebook" && a.status === "active")?.id ||
    accounts.find((a) => a.platform === "facebook")?.id ||
    "";
  const igId =
    cfg.instagramAccountId ||
    accounts.find((a) => a.platform === "instagram" && a.status === "active")?.id ||
    accounts.find((a) => a.platform === "instagram")?.id ||
    "";

  await db.query(
    `UPDATE channel_connections
     SET octuvia_accounts_json = $1::jsonb,
         octuvia_whatsapp_account_id = COALESCE(NULLIF($2, ''), octuvia_whatsapp_account_id),
         octuvia_facebook_account_id = COALESCE(NULLIF($3, ''), octuvia_facebook_account_id),
         octuvia_instagram_account_id = COALESCE(NULLIF($4, ''), octuvia_instagram_account_id),
         updated_at = CURRENT_TIMESTAMP
     WHERE tenant_id = $5`,
    [JSON.stringify(accounts), waId, fbId, igId, tenantId]
  );

  return {
    accounts,
    whatsappAccountId: waId,
    facebookAccountId: fbId,
    instagramAccountId: igId,
  };
}

/**
 * Upserta una conversación de Octuvia dentro de omnichannel_conversations.
 */
export async function upsertOctuviaConversation(
  tenantId: string,
  octConv: Partial<OctuviaConversation> & {
    id?: string;
    platform?: string;
    account_id?: string;
  },
  fallbackContact?: { id?: string; name?: string | null }
): Promise<any> {
  const channel = mapOctuviaPlatformToChannel(octConv.platform);
  const rawContactId =
    octConv.contact?.id ||
    octConv.contact?.whatsapp?.user_id ||
    octConv.contact?.whatsapp?.wa_id ||
    octConv.contact?.facebook?.psid ||
    octConv.contact?.instagram?.igsid ||
    fallbackContact?.id ||
    "";

  const canonicalHandle =
    channel === "whatsapp"
      ? normalizeChannelHandle("whatsapp", rawContactId)
      : String(rawContactId || octConv.id || "").trim();

  const waUsername = (octConv.contact?.whatsapp as any)?.username;
  const contactName =
    String(
      octConv.contact?.name ||
        octConv.contact?.username ||
        (waUsername ? (String(waUsername).startsWith("@") ? waUsername : `@${waUsername}`) : "") ||
        fallbackContact?.name ||
        canonicalHandle ||
        "Contacto"
    ).trim();

  // 1. Buscar por octuvia_conversation_id primero
  if (octConv.id) {
    const byOct = await db.query(
      `SELECT * FROM omnichannel_conversations WHERE tenant_id = $1 AND octuvia_conversation_id = $2 LIMIT 1`,
      [tenantId, octConv.id]
    );
    if (byOct.rows[0]) {
      const updated = await db.query(
        `UPDATE omnichannel_conversations
         SET contact_name = CASE WHEN $1 <> '' AND $1 NOT LIKE '+%' THEN $1 ELSE contact_name END,
             octuvia_account_id = COALESCE(NULLIF($2, ''), octuvia_account_id),
             conversation_status = COALESCE(NULLIF($3, ''), conversation_status),
             window_expires_at = COALESCE($4::timestamptz, window_expires_at),
             human_agent_window_expires_at = COALESCE($5::timestamptz, human_agent_window_expires_at)
         WHERE id = $6
         RETURNING *`,
        [
          contactName,
          octConv.account_id || "",
          octConv.status || "",
          octConv.window_expires_at || null,
          octConv.human_agent_window_expires_at || null,
          byOct.rows[0].id,
        ]
      );
      return updated.rows[0];
    }
  }

  // 2. Buscar por (tenant_id, channel, octuvia_account_id, contact_handle) para soportar Multi-WhatsApp
  const targetAccId = String(octConv.account_id || "").trim();
  const existing = targetAccId
    ? await db.query(
        `SELECT * FROM omnichannel_conversations
         WHERE tenant_id = $1 AND channel = $2 AND contact_handle = $3
           AND (octuvia_account_id = $4 OR octuvia_account_id = '')
         ORDER BY CASE WHEN octuvia_account_id = $4 THEN 0 ELSE 1 END
         LIMIT 1`,
        [tenantId, channel, canonicalHandle, targetAccId]
      )
    : await db.query(
        `SELECT * FROM omnichannel_conversations
         WHERE tenant_id = $1 AND channel = $2 AND contact_handle = $3
         LIMIT 1`,
        [tenantId, channel, canonicalHandle]
      );

  if (existing.rows[0]) {
    const updated = await db.query(
      `UPDATE omnichannel_conversations
       SET octuvia_conversation_id = COALESCE(NULLIF($1, ''), octuvia_conversation_id),
           octuvia_account_id = COALESCE(NULLIF($2, ''), octuvia_account_id),
           contact_name = CASE WHEN $3 <> '' AND $3 NOT LIKE '+%' THEN $3 ELSE contact_name END,
           conversation_status = COALESCE(NULLIF($4, ''), conversation_status),
           window_expires_at = COALESCE($5::timestamptz, window_expires_at),
           human_agent_window_expires_at = COALESCE($6::timestamptz, human_agent_window_expires_at)
       WHERE id = $7
       RETURNING *`,
      [
        octConv.id || "",
        octConv.account_id || "",
        contactName,
        octConv.status || "",
        octConv.window_expires_at || null,
        octConv.human_agent_window_expires_at || null,
        existing.rows[0].id,
      ]
    );
    return updated.rows[0];
  }

  // 3. Crear conversación nueva
  const ins = await db.query(
    `INSERT INTO omnichannel_conversations
     (tenant_id, channel, contact_name, contact_handle, avatar_color, unread_count, tag, last_message_text, last_message_time, octuvia_conversation_id, octuvia_account_id, conversation_status, window_expires_at, human_agent_window_expires_at)
     VALUES ($1, $2, $3, $4, $5, $6, 'Lead Activo', '', $7, $8, $9, $10, $11::timestamptz, $12::timestamptz)
     RETURNING *`,
    [
      tenantId,
      channel,
      contactName,
      canonicalHandle,
      pickAvatarColor(canonicalHandle || contactName),
      Number(octConv.unread_count || 0),
      formatTimeLabel(octConv.last_message_at || octConv.updated_at),
      octConv.id || "",
      octConv.account_id || "",
      octConv.status || "open",
      octConv.window_expires_at || null,
      octConv.human_agent_window_expires_at || null,
    ]
  );
  return ins.rows[0];
}

/**
 * Sincroniza conversaciones (y sus últimos mensajes) desde Octuvia hacia la bandeja local.
 */
export async function syncOctuviaConversations(
  tenantId = "turbonetwork",
  opts: { accountId?: string; limit?: number; includeMessages?: boolean } = {}
): Promise<{ syncedConversations: number; syncedMessages: number }> {
  const client = await getOctuviaClient(tenantId);
  const cfg = await getOctuviaConfig(tenantId);

  const accountIds = opts.accountId
    ? [opts.accountId]
    : Array.from(
        new Set(
          [
            cfg.whatsappAccountId,
            cfg.facebookAccountId,
            cfg.instagramAccountId,
            ...cfg.accounts.map((a) => a.id),
          ].filter(Boolean)
        )
      );

  let syncedConversations = 0;
  let syncedMessages = 0;

  const listParamsList =
    accountIds.length > 0
      ? accountIds.map((account_id) => ({ account_id, limit: opts.limit || 25 }))
      : [{ limit: opts.limit || 25 }];

  for (const params of listParamsList) {
    const res = await client.listConversations(params).catch(() => ({ data: [] as OctuviaConversation[] }));
    for (const octConv of res.data || []) {
      const localConv = await upsertOctuviaConversation(tenantId, octConv);
      syncedConversations++;

      if (opts.includeMessages !== false && octConv.id) {
        const msgRes = await client
          .listConversationMessages(octConv.id, { limit: 20 })
          .catch(() => ({ data: [] as OctuviaMessage[] }));

        const msgs = (msgRes.data || []).slice().reverse();
        for (const m of msgs) {
          if (!m.id) continue;
          const dup = await db.query(
            `SELECT id FROM omnichannel_messages WHERE octuvia_message_id = $1 LIMIT 1`,
            [m.id]
          );
          if ((dup.rowCount ?? 0) > 0) continue;

          const extracted = await mirrorIncomingMediaToVps(
            tenantId,
            extractOctuviaMessageFields(m),
            client
          );
          const isInbound = m.direction === "inbound";
          const timeLabel = formatTimeLabel(m.created_at);
          await db.query(
            `INSERT INTO omnichannel_messages
             (conversation_id, sender_type, sender_name, body, delivery_via, time_label, media_type, media_url, media_filename, media_mimetype, wa_message_id, octuvia_message_id, delivery_status, message_type, interactive_json, metadata_json)
             VALUES ($1, $2, $3, $4, 'octuvia', $5, $6, $7, $8, $9, $10, $11, $12, $13, $14::jsonb, $15::jsonb)`,
            [
              localConv.id,
              isInbound ? "contact" : "agent",
              isInbound ? localConv.contact_name : "Agente",
              extracted.body,
              timeLabel,
              extracted.mediaType,
              extracted.mediaUrl,
              extracted.mediaFilename,
              extracted.mediaMimetype,
              m.platform_message_id || "",
              m.id,
              m.status || (isInbound ? "delivered" : "sent"),
              extracted.messageType,
              extracted.interactiveJson ? JSON.stringify(extracted.interactiveJson) : null,
              JSON.stringify(extracted.metadataJson),
            ]
          );
          syncedMessages++;

          await db.query(
            `UPDATE omnichannel_conversations
             SET last_message_text = $1, last_message_time = $2, updated_at = CURRENT_TIMESTAMP
             WHERE id = $3`,
            [extracted.body, timeLabel, localConv.id]
          );
        }
      }
    }
  }

  emitInboxEvent({ type: "new_message", tenantId });
  return { syncedConversations, syncedMessages };
}

/**
 * Procesa cualquier evento webhook entrante de Octuvia de forma idempotente.
 * Soporta todo el catálogo de eventos de https://docs.octuvia.com/webhooks:
 * - message.received, message.sent, message.delivered, message.read, message.failed,
 *   message.revoked, message.edited, message.reaction
 * - conversation.created, conversation.attribution_added
 * - conversion.sent, conversion.failed
 * - account.connected, account.updated, account.reauthorization_required, account.disconnected
 * - comment.*, mention.*, tag.received, lead.*, template.*, whatsapp.*, webhook.test
 */
export async function processOctuviaWebhookEvent(
  tenantId: string,
  event: OctuviaWebhookEvent
): Promise<{ duplicate: boolean; handled: boolean; eventType: string; conversationId?: number; messageId?: number }> {
  const eventId = String(event?.id || "").trim();
  const eventType = String(event?.type || "unknown").trim();
  const platform = String(event?.platform || event?.data?.object?.platform || "").trim();
  const accountId = String(event?.account_id || event?.data?.object?.account_id || "").trim();

  // 1. Deduplicación idempotente por event_id
  if (eventId) {
    const insEvt = await db.query(
      `INSERT INTO octuvia_webhook_events (tenant_id, event_id, event_type, platform, account_id, payload_json)
       VALUES ($1, $2, $3, $4, $5, $6::jsonb)
       ON CONFLICT (event_id) DO NOTHING
       RETURNING id`,
      [tenantId, eventId, eventType, platform, accountId, JSON.stringify(event)]
    );
    if ((insEvt.rowCount ?? 0) === 0) {
      return { duplicate: true, handled: false, eventType };
    }
  }

  const obj = event?.data?.object || {};

  // 2. Mensajes entrantes (message.received)
  if (eventType === "message.received") {
    const msg = obj as OctuviaMessage;
    const conv = await upsertOctuviaConversation(
      tenantId,
      {
        id: msg.conversation_id,
        account_id: msg.account_id || accountId,
        platform: msg.platform || platform,
        contact: msg.contact,
        status: "open",
        window_expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        human_agent_window_expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      },
      { id: msg.from, name: msg.contact?.name || msg.from }
    );

    // Evitar insertar mensaje duplicado si ya existe por octuvia_message_id
    if (msg.id) {
      const dupMsg = await db.query(
        `SELECT id FROM omnichannel_messages WHERE octuvia_message_id = $1 LIMIT 1`,
        [msg.id]
      );
      if ((dupMsg.rowCount ?? 0) > 0) {
        return { duplicate: false, handled: true, eventType, conversationId: conv.id, messageId: dupMsg.rows[0].id };
      }
    }

    const extracted = await mirrorIncomingMediaToVps(
      tenantId,
      extractOctuviaMessageFields(msg)
    );
    const timeLabel = formatTimeLabel(msg.created_at);

    // Resolver mensaje citado si reply_to viene poblado
    let replyToId: number | null = null;
    let replyToSender = "";
    let replyToBody = "";
    let replyToMediaUrl = "";
    let replyToMediaType = "none";
    const replyRefId =
      typeof msg.reply_to === "string"
        ? msg.reply_to
        : msg.reply_to?.id || msg.reply_to?.message_id || "";
    if (replyRefId) {
      const orig = await db.query(
        `SELECT id, sender_name, body, media_url, media_type
         FROM omnichannel_messages
         WHERE octuvia_message_id = $1 OR wa_message_id = $1
         LIMIT 1`,
        [replyRefId]
      );
      if (orig.rows[0]) {
        replyToId = orig.rows[0].id;
        replyToSender = orig.rows[0].sender_name || "";
        replyToBody = orig.rows[0].body || "";
        replyToMediaUrl = orig.rows[0].media_url || "";
        replyToMediaType = orig.rows[0].media_type || "none";
      }
    }

    const inserted = await db.query(
      `INSERT INTO omnichannel_messages
       (conversation_id, sender_type, sender_name, body, delivery_via, time_label, media_type, media_url, media_filename, media_mimetype, wa_message_id, octuvia_message_id, delivery_status, reply_to_id, reply_to_sender, reply_to_body, reply_to_media_url, reply_to_media_type, message_type, interactive_json, metadata_json)
       VALUES ($1, 'contact', $2, $3, 'octuvia', $4, $5, $6, $7, $8, $9, $10, 'delivered', $11, $12, $13, $14, $15, $16, $17::jsonb, $18::jsonb)
       RETURNING id`,
      [
        conv.id,
        conv.contact_name,
        extracted.body,
        timeLabel,
        extracted.mediaType,
        extracted.mediaUrl,
        extracted.mediaFilename,
        extracted.mediaMimetype,
        msg.platform_message_id || "",
        msg.id || "",
        replyToId,
        replyToSender,
        replyToBody,
        replyToMediaUrl,
        replyToMediaType,
        extracted.messageType,
        extracted.interactiveJson ? JSON.stringify(extracted.interactiveJson) : null,
        JSON.stringify(extracted.metadataJson),
      ]
    );

    const newMsgId = inserted.rows[0]?.id;

    await db.query(
      `UPDATE omnichannel_conversations
       SET last_message_text = $1,
           last_message_time = $2,
           unread_count = unread_count + 1,
           conversation_status = 'open',
           window_expires_at = $3::timestamptz,
           human_agent_window_expires_at = $4::timestamptz,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $5`,
      [
        extracted.body,
        timeLabel,
        new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        conv.id,
      ]
    );

    emitInboxEvent({ type: "new_message", tenantId, conversationId: conv.id });

    // Notificar vía Push FCM al técnico / agente asignado a esta conversación
    try {
      const assignedRes = await db.query(
        `SELECT assigned_to_user_id, contact_name FROM omnichannel_conversations WHERE id = $1 LIMIT 1`,
        [conv.id]
      );
      const assignedUid = Number(assignedRes.rows[0]?.assigned_to_user_id || 0);
      if (assignedUid > 0) {
        const senderLabel = assignedRes.rows[0]?.contact_name || conv.contact_name || "Cliente";
        const preview = String(extracted.body || "Nuevo mensaje recibido").slice(0, 140);
        MobilePushService.sendToUser(tenantId, assignedUid, {
          title: `Nuevo mensaje • ${senderLabel}`,
          body: preview,
          channelId: "turbo_chat",
          url: `/tech?open=tech_messages&conv=${conv.id}`,
          tag: `chat-msg-${conv.id}`,
          data: {
            kind: "chat_message",
            conversationId: String(conv.id),
          },
        }).catch(() => {});
      }
    } catch {
      // ignore push errors
    }

    // Disparar motor de Bot IA si corresponde
    if (newMsgId) {
      processInboundConversation(Number(conv.id)).catch((botErr) => {
        console.warn("[OCTUVIA-WEBHOOK] Error al invocar bot engine:", (botErr as Error).message);
      });
    }

    return { duplicate: false, handled: true, eventType, conversationId: conv.id, messageId: newMsgId };
  }

  // 3. Mensajes salientes (message.sent — incluye coexistencia native_app / octuvia_inbox)
  if (eventType === "message.sent") {
    const msg = obj as OctuviaMessage;
    const existing = msg.id
      ? await db.query(
          `SELECT id, conversation_id FROM omnichannel_messages WHERE octuvia_message_id = $1 LIMIT 1`,
          [msg.id]
        )
      : { rows: [] as any[], rowCount: 0 };

    if (existing.rows[0]) {
      await db.query(
        `UPDATE omnichannel_messages
         SET delivery_status = 'sent',
             wa_message_id = COALESCE(NULLIF($1, ''), wa_message_id)
         WHERE id = $2`,
        [msg.platform_message_id || "", existing.rows[0].id]
      );
      emitInboxEvent({ type: "new_message", tenantId, conversationId: existing.rows[0].conversation_id });
      return {
        duplicate: false,
        handled: true,
        eventType,
        conversationId: existing.rows[0].conversation_id,
        messageId: existing.rows[0].id,
      };
    }

    // Si fue enviado por nuestra propia API (source === 'api'), evitar duplicado por condición de carrera
    if (msg.source === "api") {
      return {
        duplicate: true,
        handled: true,
        eventType,
      };
    }

    // Mensaje enviado desde app nativa (WhatsApp Business App / Meta Business Suite / Instagram App)
    const conv = await upsertOctuviaConversation(
      tenantId,
      {
        id: msg.conversation_id,
        account_id: msg.account_id || accountId,
        platform: msg.platform || platform,
        contact: msg.contact,
      },
      { id: msg.to, name: msg.contact?.name || msg.to }
    );
    const extracted = await mirrorIncomingMediaToVps(
      tenantId,
      extractOctuviaMessageFields(msg)
    );
    const timeLabel = formatTimeLabel(msg.created_at);
    const ins = await db.query(
      `INSERT INTO omnichannel_messages
       (conversation_id, sender_type, sender_name, body, delivery_via, time_label, media_type, media_url, media_filename, media_mimetype, wa_message_id, octuvia_message_id, delivery_status, message_type, interactive_json, metadata_json)
       VALUES ($1, 'agent', $2, $3, 'octuvia', $4, $5, $6, $7, $8, $9, $10, 'sent', $11, $12::jsonb, $13::jsonb)
       RETURNING id`,
      [
        conv.id,
        msg.source === "native_app" ? "App Nativa" : "Agente",
        extracted.body,
        timeLabel,
        extracted.mediaType,
        extracted.mediaUrl,
        extracted.mediaFilename,
        extracted.mediaMimetype,
        msg.platform_message_id || "",
        msg.id || "",
        extracted.messageType,
        extracted.interactiveJson ? JSON.stringify(extracted.interactiveJson) : null,
        JSON.stringify(extracted.metadataJson),
      ]
    );
    await db.query(
      `UPDATE omnichannel_conversations SET last_message_text = $1, last_message_time = $2, updated_at = CURRENT_TIMESTAMP WHERE id = $3`,
      [extracted.body, timeLabel, conv.id]
    );
    emitInboxEvent({ type: "new_message", tenantId, conversationId: conv.id });
    return { duplicate: false, handled: true, eventType, conversationId: conv.id, messageId: ins.rows[0]?.id };
  }

  // 4. Estados de entrega: delivered / read / failed
  if (eventType === "message.delivered" || eventType === "message.read" || eventType === "message.failed") {
    const msg = obj as OctuviaMessage;
    const nextStatus =
      eventType === "message.delivered"
        ? "delivered"
        : eventType === "message.read"
        ? "read"
        : "failed";
    const errText =
      eventType === "message.failed"
        ? [msg.error?.code, msg.error?.message, msg.error?.platform_error?.message]
            .filter(Boolean)
            .join(" — ")
        : "";

    const updated = await db.query(
      `UPDATE omnichannel_messages
       SET delivery_status = $1,
           error_detail = CASE WHEN $2 <> '' THEN $2 ELSE error_detail END
       WHERE octuvia_message_id = $3 OR (wa_message_id <> '' AND wa_message_id = $4)
       RETURNING id, conversation_id`,
      [nextStatus, errText, msg.id || "", msg.platform_message_id || ""]
    );
    if (updated.rows[0]) {
      emitInboxEvent({ type: "new_message", tenantId, conversationId: updated.rows[0].conversation_id });
    }
    return {
      duplicate: false,
      handled: true,
      eventType,
      conversationId: updated.rows[0]?.conversation_id,
      messageId: updated.rows[0]?.id,
    };
  }

  // 5. Mensaje borrado para todos (message.revoked)
  if (eventType === "message.revoked") {
    const msg = obj as OctuviaMessage;
    const updated = await db.query(
      `UPDATE omnichannel_messages
       SET is_deleted = TRUE, body = 'Este mensaje fue eliminado'
       WHERE octuvia_message_id = $1 OR (wa_message_id <> '' AND wa_message_id = $2)
       RETURNING id, conversation_id`,
      [msg.id || "", msg.platform_message_id || ""]
    );
    if (updated.rows[0]) {
      emitInboxEvent({ type: "new_message", tenantId, conversationId: updated.rows[0].conversation_id });
    }
    return { duplicate: false, handled: true, eventType, conversationId: updated.rows[0]?.conversation_id };
  }

  // 6. Mensaje editado (message.edited)
  if (eventType === "message.edited") {
    const msg = obj as OctuviaMessage;
    const newBody = String(msg.content?.text?.body || "");
    if (newBody) {
      const updated = await db.query(
        `UPDATE omnichannel_messages
         SET body = $1, is_edited = TRUE
         WHERE octuvia_message_id = $2 OR (wa_message_id <> '' AND wa_message_id = $3)
         RETURNING id, conversation_id`,
        [newBody, msg.id || "", msg.platform_message_id || ""]
      );
      if (updated.rows[0]) {
        emitInboxEvent({ type: "new_message", tenantId, conversationId: updated.rows[0].conversation_id });
      }
      return { duplicate: false, handled: true, eventType, conversationId: updated.rows[0]?.conversation_id };
    }
  }

  // 7. Reacciones (message.reaction)
  if (eventType === "message.reaction") {
    const targetMsgId = String(obj.message_id || "");
    const action = String(obj.action || "added");
    const emoji = action === "removed" ? "" : String(obj.emoji || "");
    if (targetMsgId) {
      const found = await db.query(
        `SELECT id, conversation_id, reactions_json
         FROM omnichannel_messages
         WHERE octuvia_message_id = $1 OR wa_message_id = $1
         LIMIT 1`,
        [targetMsgId]
      );
      if (found.rows[0]) {
        const nextReactions = applyReaction(found.rows[0].reactions_json, "contact", emoji);
        await db.query(`UPDATE omnichannel_messages SET reactions_json = $1::jsonb WHERE id = $2`, [
          JSON.stringify(nextReactions),
          found.rows[0].id,
        ]);
        emitInboxEvent({ type: "new_message", tenantId, conversationId: found.rows[0].conversation_id });
        return {
          duplicate: false,
          handled: true,
          eventType,
          conversationId: found.rows[0].conversation_id,
          messageId: found.rows[0].id,
        };
      }
    }
  }

  // 8. Conversación creada / Atribución de anuncio
  if (eventType === "conversation.created") {
    const conv = await upsertOctuviaConversation(tenantId, obj);
    emitInboxEvent({ type: "new_message", tenantId, conversationId: conv.id });
    return { duplicate: false, handled: true, eventType, conversationId: conv.id };
  }

  // 9. Cambios de cuenta -> refrescar caché de cuentas
  if (eventType.startsWith("account.")) {
    syncOctuviaAccounts(tenantId).catch(() => {});
  }

  // 10. Notificar en tiempo real al frontend cualquier otro evento (comments, mentions, leads, templates, conversions, whatsapp.*, webhook.test)
  emitInboxEvent({
    type: "new_message",
    tenantId,
    status: eventType,
  });

  return { duplicate: false, handled: true, eventType };
}
