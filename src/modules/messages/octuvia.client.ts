import crypto from "crypto";
import {
  OctuviaApiError,
  OctuviaListResponse,
  OctuviaPlatform,
  OctuviaPlatformInfo,
  OctuviaAccount,
  CreateConnectLinkPayload,
  OctuviaConnectLink,
  ConnectWhatsAppCredentialsPayload,
  UpdateWhatsAppProfilePayload,
  CreateWhatsAppTemplatePayload,
  OctuviaTemplate,
  OctuviaConversation,
  OctuviaMessage,
  OctuviaMediaObject,
  SendDirectMessagePayload,
  SendConversationMessagePayload,
  CreateWebhookEndpointPayload,
  UpdateWebhookEndpointPayload,
  SendConversionPayload,
  ListCursorParams,
  ListAccountsParams,
  ListConversationsParams,
  ListConversionsParams,
  ListCommentsParams,
  ListMentionsParams,
  ListLeadsParams,
  ListDiagnosticRequestsParams,
} from "./octuvia.types";

export const OCTUVIA_DEFAULT_BASE_URL = "https://api.octuvia.com/v1";

export interface OctuviaClientOptions {
  apiKey: string;
  baseUrl?: string;
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
}

export interface OctuviaRequestOptions {
  method?: "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
  query?: Record<string, string | number | boolean | undefined | null>;
  body?: unknown;
  formData?: FormData;
  idempotencyKey?: string;
}

/**
 * Verifica la firma HMAC-SHA256 de un webhook entrante de Octuvia.
 * Spec: https://docs.octuvia.com/webhooks
 * - X-Octuvia-Timestamp: epoch en segundos (rechaza si |now - ts| > 300 s)
 * - X-Octuvia-Signature: v1=hex(HMAC_SHA256(secret, "<ts>." + rawBody))
 *   Soporta rotación de secreto: "v1=nuevo,v1=anterior"
 */
export interface OctuviaSignatureCheckResult {
  valid: boolean;
  reason?:
    | "missing_secret"
    | "missing_headers"
    | "invalid_timestamp"
    | "timestamp_expired"
    | "signature_mismatch";
  deltaSeconds?: number;
}

export function verifyOctuviaWebhookSignatureDetailed(
  rawBody: string | Buffer,
  headers: Record<string, string | string[] | undefined>,
  signingSecret: string,
  maxAgeSeconds = 300
): OctuviaSignatureCheckResult {
  if (!signingSecret) return { valid: false, reason: "missing_secret" };
  const getHeader = (name: string): string => {
    const val = headers[name] ?? headers[name.toLowerCase()];
    if (Array.isArray(val)) return val[0] || "";
    return typeof val === "string" ? val : "";
  };

  const tsRaw = getHeader("x-octuvia-timestamp");
  const sigHeader = getHeader("x-octuvia-signature");
  if (!tsRaw || !sigHeader) return { valid: false, reason: "missing_headers" };

  const tsNum = Number(tsRaw);
  if (!Number.isFinite(tsNum)) return { valid: false, reason: "invalid_timestamp" };

  const deltaSeconds = Math.round(Math.abs(Date.now() / 1000 - tsNum));
  if (deltaSeconds > maxAgeSeconds) {
    return { valid: false, reason: "timestamp_expired", deltaSeconds };
  }

  const bodyStr = Buffer.isBuffer(rawBody) ? rawBody.toString("utf8") : rawBody;
  const expected =
    "v1=" +
    crypto
      .createHmac("sha256", signingSecret.trim())
      .update(`${tsRaw}.${bodyStr}`)
      .digest("hex");

  const expectedBuf = Buffer.from(expected, "utf8");
  const matched = sigHeader.split(",").some((part) => {
    const trimmed = part.trim();
    if (!trimmed) return false;
    const candidateBuf = Buffer.from(trimmed, "utf8");
    if (candidateBuf.length !== expectedBuf.length) return false;
    try {
      return crypto.timingSafeEqual(candidateBuf, expectedBuf);
    } catch {
      return false;
    }
  });

  return matched
    ? { valid: true, deltaSeconds }
    : { valid: false, reason: "signature_mismatch", deltaSeconds };
}

export function verifyOctuviaWebhookSignature(
  rawBody: string | Buffer,
  headers: Record<string, string | string[] | undefined>,
  signingSecret: string,
  maxAgeSeconds = 300
): boolean {
  return verifyOctuviaWebhookSignatureDetailed(rawBody, headers, signingSecret, maxAgeSeconds).valid;
}

/**
 * Cliente oficial completo para Octuvia API v1 (https://docs.octuvia.com).
 * Implementa todos los 58 endpoints públicos para WhatsApp, Messenger e Instagram DM.
 */
export class OctuviaClient {
  private readonly apiKey: string;
  private readonly baseUrl: string;
  private readonly timeoutMs: number;
  private readonly fetchFn: typeof fetch;

  constructor(options: OctuviaClientOptions) {
    if (!options.apiKey || !options.apiKey.trim()) {
      throw new Error("Se requiere una API key de Octuvia (octuvia_live_… o octuvia_test_…).");
    }
    this.apiKey = options.apiKey.trim();
    this.baseUrl = (options.baseUrl || OCTUVIA_DEFAULT_BASE_URL).replace(/\/+$/, "");
    this.timeoutMs = options.timeoutMs ?? 25000;
    this.fetchFn = options.fetchImpl ?? globalThis.fetch.bind(globalThis);
  }

  private buildUrl(
    pathname: string,
    query?: Record<string, string | number | boolean | undefined | null>
  ): string {
    const cleanPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
    const url = new URL(`${this.baseUrl}${cleanPath}`);
    if (query) {
      for (const [k, v] of Object.entries(query)) {
        if (v !== undefined && v !== null && v !== "") {
          url.searchParams.set(k, String(v));
        }
      }
    }
    return url.toString();
  }

  public async request<T = any>(
    pathname: string,
    opts: OctuviaRequestOptions = {}
  ): Promise<T> {
    const method = opts.method || "GET";
    const url = this.buildUrl(pathname, opts.query);
    const headers: Record<string, string> = {
      Authorization: `Bearer ${this.apiKey}`,
      Accept: "application/json",
    };

    if (opts.idempotencyKey) {
      headers["Idempotency-Key"] = opts.idempotencyKey;
    }

    let body: string | FormData | undefined;
    if (opts.formData) {
      body = opts.formData;
    } else if (opts.body !== undefined) {
      headers["Content-Type"] = "application/json";
      body = JSON.stringify(opts.body);
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs);

    try {
      const res = await this.fetchFn(url, {
        method,
        headers,
        body,
        signal: controller.signal,
      });

      const text = await res.text();
      let parsed: any = null;
      if (text) {
        try {
          parsed = JSON.parse(text);
        } catch {
          parsed = { raw: text };
        }
      }

      if (!res.ok) {
        throw new OctuviaApiError(res.status, parsed, `Octuvia API error ${res.status} en ${method} ${pathname}`);
      }

      return parsed as T;
    } catch (err: any) {
      if (err instanceof OctuviaApiError) throw err;
      if (err?.name === "AbortError") {
        throw new OctuviaApiError(504, null, `Timeout (${this.timeoutMs}ms) conectando con Octuvia en ${method} ${pathname}`);
      }
      throw new OctuviaApiError(502, null, err?.message || "Error de red al conectar con Octuvia");
    } finally {
      clearTimeout(timer);
    }
  }

  // ==========================================================================
  // 1. PLATAFORMAS Y CONNECT LINKS
  // ==========================================================================

  public listPlatforms(): Promise<OctuviaListResponse<OctuviaPlatformInfo>> {
    return this.request("/platforms");
  }

  public getPlatform(slug: OctuviaPlatform): Promise<OctuviaPlatformInfo> {
    return this.request(`/platforms/${encodeURIComponent(slug)}`);
  }

  public createConnectLink(
    payload: CreateConnectLinkPayload,
    idempotencyKey?: string
  ): Promise<OctuviaConnectLink> {
    return this.request("/connect-links", {
      method: "POST",
      body: payload,
      idempotencyKey,
    });
  }

  public getConnectLink(connectLinkId: string): Promise<OctuviaConnectLink> {
    return this.request(`/connect-links/${encodeURIComponent(connectLinkId)}`);
  }

  // ==========================================================================
  // 2. CUENTAS (WHATSAPP, MESSENGER, INSTAGRAM) Y CONFIGURACIÓN WHATSAPP
  // ==========================================================================

  public listAccounts(params?: ListAccountsParams): Promise<OctuviaListResponse<OctuviaAccount>> {
    return this.request("/accounts", { query: params as any });
  }

  public getAccount(accountId: string): Promise<OctuviaAccount> {
    return this.request(`/accounts/${encodeURIComponent(accountId)}`);
  }

  public connectWhatsAppCredentials(
    payload: ConnectWhatsAppCredentialsPayload,
    idempotencyKey?: string
  ): Promise<OctuviaAccount> {
    return this.request("/accounts/whatsapp/credentials", {
      method: "POST",
      body: payload,
      idempotencyKey,
    });
  }

  public reconnectAccount(accountId: string): Promise<any> {
    return this.request(`/accounts/${encodeURIComponent(accountId)}/reconnect`, {
      method: "POST",
      body: { account_id: accountId },
    });
  }

  public getWhatsAppSettings(accountId: string): Promise<any> {
    return this.request(`/accounts/${encodeURIComponent(accountId)}/whatsapp/settings`);
  }

  public updateWhatsAppProfile(
    accountId: string,
    payload: UpdateWhatsAppProfilePayload
  ): Promise<any> {
    return this.request(`/accounts/${encodeURIComponent(accountId)}/whatsapp/profile`, {
      method: "POST",
      body: { account_id: accountId, ...payload },
    });
  }

  public updateWhatsAppProfilePicture(
    accountId: string,
    fileBuffer: Buffer,
    filename: string,
    mimeType = "image/jpeg"
  ): Promise<any> {
    const fd = new FormData();
    fd.append("account_id", accountId);
    fd.append("file", new Blob([new Uint8Array(fileBuffer)], { type: mimeType }), filename);
    return this.request(`/accounts/${encodeURIComponent(accountId)}/whatsapp/profile-picture`, {
      method: "POST",
      formData: fd,
    });
  }

  public updateWhatsAppTimezone(accountId: string, timezoneId: string): Promise<any> {
    return this.request(`/accounts/${encodeURIComponent(accountId)}/whatsapp/timezone`, {
      method: "POST",
      body: { account_id: accountId, timezone_id: timezoneId },
    });
  }

  // ==========================================================================
  // 3. PLANTILLAS Y FLOWS (WHATSAPP)
  // ==========================================================================

  public listTemplates(accountId: string): Promise<OctuviaListResponse<OctuviaTemplate>> {
    return this.request(`/accounts/${encodeURIComponent(accountId)}/templates`);
  }

  public getTemplate(accountId: string, templateId: string): Promise<OctuviaTemplate> {
    return this.request(
      `/accounts/${encodeURIComponent(accountId)}/templates/${encodeURIComponent(templateId)}`
    );
  }

  public createTemplate(
    accountId: string,
    payload: CreateWhatsAppTemplatePayload,
    idempotencyKey?: string
  ): Promise<OctuviaTemplate> {
    return this.request(`/accounts/${encodeURIComponent(accountId)}/templates`, {
      method: "POST",
      body: { account_id: accountId, ...payload },
      idempotencyKey,
    });
  }

  public deleteTemplate(accountId: string, templateId: string): Promise<any> {
    return this.request(
      `/accounts/${encodeURIComponent(accountId)}/templates/${encodeURIComponent(templateId)}`,
      { method: "DELETE" }
    );
  }

  public listFlows(accountId: string): Promise<OctuviaListResponse<any>> {
    return this.request(`/accounts/${encodeURIComponent(accountId)}/flows`);
  }

  // ==========================================================================
  // 4. CONVERSACIONES (TODOS LOS CANALES)
  // ==========================================================================

  public listConversations(
    params?: ListConversationsParams
  ): Promise<OctuviaListResponse<OctuviaConversation>> {
    return this.request("/conversations", { query: params as any });
  }

  public getConversation(conversationId: string): Promise<OctuviaConversation> {
    return this.request(`/conversations/${encodeURIComponent(conversationId)}`);
  }

  public updateConversation(
    conversationId: string,
    payload: { status?: "open" | "closed"; metadata?: Record<string, string | null> }
  ): Promise<OctuviaConversation> {
    return this.request(`/conversations/${encodeURIComponent(conversationId)}`, {
      method: "PATCH",
      body: { conversation_id: conversationId, ...payload },
    });
  }

  public listConversationMessages(
    conversationId: string,
    params?: ListCursorParams
  ): Promise<OctuviaListResponse<OctuviaMessage>> {
    return this.request(`/conversations/${encodeURIComponent(conversationId)}/messages`, {
      query: params as any,
    });
  }

  public sendConversationMessage(
    conversationId: string,
    payload: SendConversationMessagePayload,
    idempotencyKey?: string
  ): Promise<OctuviaMessage> {
    return this.request(`/conversations/${encodeURIComponent(conversationId)}/messages`, {
      method: "POST",
      body: { conversation_id: conversationId, ...payload },
      idempotencyKey,
    });
  }

  public sendConversationMediaMultipart(
    conversationId: string,
    params: {
      type: "image" | "video" | "audio" | "document" | "sticker";
      fileBuffer: Buffer;
      filename: string;
      mimeType: string;
      caption?: string;
      replyTo?: string;
      tag?: "human_agent";
    },
    idempotencyKey?: string
  ): Promise<OctuviaMessage> {
    const fd = new FormData();
    fd.append("type", params.type);
    fd.append(
      "file",
      new Blob([new Uint8Array(params.fileBuffer)], { type: params.mimeType }),
      params.filename
    );
    if (params.caption) fd.append("caption", params.caption);
    if (params.replyTo) fd.append("reply_to", params.replyTo);
    if (params.tag) fd.append("tag", params.tag);
    return this.request(`/conversations/${encodeURIComponent(conversationId)}/messages`, {
      method: "POST",
      formData: fd,
      idempotencyKey,
    });
  }

  public markConversationRead(
    conversationId: string,
    upToMessageId?: string
  ): Promise<any> {
    const body: Record<string, any> = { conversation_id: conversationId };
    if (upToMessageId) body.up_to_message_id = upToMessageId;
    return this.request(`/conversations/${encodeURIComponent(conversationId)}/read`, {
      method: "POST",
      body,
    });
  }

  public sendConversationTyping(
    conversationId: string,
    action: "typing_on" | "typing_off" = "typing_on"
  ): Promise<any> {
    return this.request(`/conversations/${encodeURIComponent(conversationId)}/typing`, {
      method: "POST",
      body: { conversation_id: conversationId, action },
    });
  }

  public getConversationAttributions(
    conversationId: string,
    params?: ListCursorParams
  ): Promise<OctuviaListResponse<any>> {
    return this.request(`/conversations/${encodeURIComponent(conversationId)}/attributions`, {
      query: params as any,
    });
  }

  // ==========================================================================
  // 5. MENSAJES DIRECTOS, REACCIONES Y MEDIA (TODOS LOS CANALES)
  // ==========================================================================

  public sendMessage(
    payload: SendDirectMessagePayload,
    idempotencyKey?: string
  ): Promise<OctuviaMessage> {
    return this.request("/messages", {
      method: "POST",
      body: payload,
      idempotencyKey,
    });
  }

  public sendMediaMessageMultipart(
    params: {
      account_id: string;
      to: string;
      type: "image" | "video" | "audio" | "document" | "sticker";
      fileBuffer: Buffer;
      filename: string;
      mimeType: string;
      caption?: string;
      replyTo?: string;
      tag?: "human_agent";
    },
    idempotencyKey?: string
  ): Promise<OctuviaMessage> {
    const fd = new FormData();
    fd.append("account_id", params.account_id);
    fd.append("to", params.to);
    fd.append("type", params.type);
    fd.append(
      "file",
      new Blob([new Uint8Array(params.fileBuffer)], { type: params.mimeType }),
      params.filename
    );
    if (params.caption) fd.append("caption", params.caption);
    if (params.replyTo) fd.append("reply_to", params.replyTo);
    if (params.tag) fd.append("tag", params.tag);
    return this.request("/messages", {
      method: "POST",
      formData: fd,
      idempotencyKey,
    });
  }

  public reactToMessage(messageId: string, emoji: string): Promise<any> {
    return this.request(`/messages/${encodeURIComponent(messageId)}/reactions`, {
      method: "POST",
      body: { message_id: messageId, emoji },
    });
  }

  public removeMessageReaction(messageId: string): Promise<any> {
    return this.request(`/messages/${encodeURIComponent(messageId)}/reactions`, {
      method: "DELETE",
    });
  }

  public uploadMedia(
    fileBuffer: Buffer,
    filename: string,
    mimeType = "application/octet-stream",
    profileId?: string
  ): Promise<OctuviaMediaObject> {
    const fd = new FormData();
    fd.append("file", new Blob([new Uint8Array(fileBuffer)], { type: mimeType }), filename);
    if (profileId) fd.append("profile_id", profileId);
    return this.request("/media", {
      method: "POST",
      formData: fd,
    });
  }

  public getMedia(mediaId: string): Promise<OctuviaMediaObject> {
    return this.request(`/media/${encodeURIComponent(mediaId)}`);
  }

  // ==========================================================================
  // 6. WEBHOOKS, EVENTOS Y ENTREGAS
  // ==========================================================================

  public listWebhookEndpoints(): Promise<OctuviaListResponse<any>> {
    return this.request("/webhook-endpoints");
  }

  public getWebhookEndpoint(webhookEndpointId: string): Promise<any> {
    return this.request(`/webhook-endpoints/${encodeURIComponent(webhookEndpointId)}`);
  }

  public createWebhookEndpoint(payload: CreateWebhookEndpointPayload): Promise<any> {
    return this.request("/webhook-endpoints", {
      method: "POST",
      body: payload,
    });
  }

  public updateWebhookEndpoint(
    webhookEndpointId: string,
    payload: UpdateWebhookEndpointPayload
  ): Promise<any> {
    return this.request(`/webhook-endpoints/${encodeURIComponent(webhookEndpointId)}`, {
      method: "PATCH",
      body: { webhook_endpoint_id: webhookEndpointId, ...payload },
    });
  }

  public deleteWebhookEndpoint(webhookEndpointId: string): Promise<any> {
    return this.request(`/webhook-endpoints/${encodeURIComponent(webhookEndpointId)}`, {
      method: "DELETE",
    });
  }

  public rotateWebhookSecret(
    webhookEndpointId: string,
    expirePreviousInSeconds?: number
  ): Promise<any> {
    const body: Record<string, any> = { webhook_endpoint_id: webhookEndpointId };
    if (expirePreviousInSeconds !== undefined) {
      body.expire_previous_in_seconds = expirePreviousInSeconds;
    }
    return this.request(
      `/webhook-endpoints/${encodeURIComponent(webhookEndpointId)}/rotate-secret`,
      { method: "POST", body }
    );
  }

  public testWebhookEndpoint(webhookEndpointId: string, type?: string): Promise<any> {
    const body: Record<string, any> = { webhook_endpoint_id: webhookEndpointId };
    if (type) body.type = type;
    return this.request(`/webhook-endpoints/${encodeURIComponent(webhookEndpointId)}/test`, {
      method: "POST",
      body,
    });
  }

  public listEvents(params?: ListCursorParams & { type?: string }): Promise<OctuviaListResponse<any>> {
    return this.request("/events", { query: params as any });
  }

  public getEvent(eventId: string): Promise<any> {
    return this.request(`/events/${encodeURIComponent(eventId)}`);
  }

  public listEventDeliveries(eventId: string): Promise<OctuviaListResponse<any>> {
    return this.request(`/events/${encodeURIComponent(eventId)}/deliveries`);
  }

  public getWebhookDelivery(deliveryId: string): Promise<any> {
    return this.request(`/webhook-deliveries/${encodeURIComponent(deliveryId)}`);
  }

  public retryWebhookDelivery(deliveryId: string): Promise<any> {
    return this.request(`/webhook-deliveries/${encodeURIComponent(deliveryId)}/retry`, {
      method: "POST",
      body: { delivery_id: deliveryId },
    });
  }

  // ==========================================================================
  // 7. CONVERSIONES (WHATSAPP CAPI)
  // ==========================================================================

  public sendConversion(
    payload: SendConversionPayload,
    idempotencyKey?: string
  ): Promise<any> {
    return this.request("/conversions", {
      method: "POST",
      body: payload,
      idempotencyKey,
    });
  }

  public listConversions(params?: ListConversionsParams): Promise<OctuviaListResponse<any>> {
    return this.request("/conversions", { query: params as any });
  }

  public getConversion(conversionId: string): Promise<any> {
    return this.request(`/conversions/${encodeURIComponent(conversionId)}`);
  }

  // ==========================================================================
  // 8. COMENTARIOS (FACEBOOK E INSTAGRAM)
  // ==========================================================================

  public listComments(params?: ListCommentsParams): Promise<OctuviaListResponse<any>> {
    return this.request("/comments", { query: params as any });
  }

  public getComment(commentId: string): Promise<any> {
    return this.request(`/comments/${encodeURIComponent(commentId)}`);
  }

  public listCommentPosts(params?: Omit<ListCommentsParams, "post_id" | "created_after">): Promise<OctuviaListResponse<any>> {
    return this.request("/comments/posts", { query: params as any });
  }

  public getCommentPost(postId: string): Promise<any> {
    return this.request(`/comments/posts/${encodeURIComponent(postId)}`);
  }

  public listPostComments(
    postId: string,
    params?: Pick<ListCommentsParams, "status" | "from_business" | "cursor" | "limit">
  ): Promise<OctuviaListResponse<any>> {
    return this.request(`/comments/posts/${encodeURIComponent(postId)}/comments`, {
      query: params as any,
    });
  }

  public listCommentReplies(
    commentId: string,
    params?: Pick<ListCommentsParams, "status" | "cursor" | "limit">
  ): Promise<OctuviaListResponse<any>> {
    return this.request(`/comments/${encodeURIComponent(commentId)}/replies`, {
      query: params as any,
    });
  }

  public replyToComment(commentId: string, text: string): Promise<any> {
    return this.request(`/comments/${encodeURIComponent(commentId)}/replies`, {
      method: "POST",
      body: { text },
    });
  }

  public privateReplyToComment(commentId: string, text: string): Promise<any> {
    return this.request(`/comments/${encodeURIComponent(commentId)}/private-reply`, {
      method: "POST",
      body: { text },
    });
  }

  public hideComment(commentId: string): Promise<any> {
    return this.request(`/comments/${encodeURIComponent(commentId)}/hide`, { method: "POST" });
  }

  public unhideComment(commentId: string): Promise<any> {
    return this.request(`/comments/${encodeURIComponent(commentId)}/unhide`, { method: "POST" });
  }

  public likeComment(commentId: string): Promise<any> {
    return this.request(`/comments/${encodeURIComponent(commentId)}/like`, { method: "POST" });
  }

  public unlikeComment(commentId: string): Promise<any> {
    return this.request(`/comments/${encodeURIComponent(commentId)}/unlike`, { method: "POST" });
  }

  public deleteComment(commentId: string): Promise<any> {
    return this.request(`/comments/${encodeURIComponent(commentId)}`, { method: "DELETE" });
  }

  // ==========================================================================
  // 9. MENCIONES Y ETIQUETAS (INSTAGRAM / FACEBOOK)
  // ==========================================================================

  public listMentions(params?: ListMentionsParams): Promise<OctuviaListResponse<any>> {
    return this.request("/mentions", { query: params as any });
  }

  public getMention(mentionId: string): Promise<any> {
    return this.request(`/mentions/${encodeURIComponent(mentionId)}`);
  }

  public replyToMention(mentionId: string, text: string): Promise<any> {
    return this.request(`/mentions/${encodeURIComponent(mentionId)}/replies`, {
      method: "POST",
      body: { text },
    });
  }

  // ==========================================================================
  // 10. LEADS Y FORMULARIOS (LEAD ADS)
  // ==========================================================================

  public listLeads(params?: ListLeadsParams): Promise<OctuviaListResponse<any>> {
    return this.request("/leads", { query: params as any });
  }

  public getLead(leadId: string): Promise<any> {
    return this.request(`/leads/${encodeURIComponent(leadId)}`);
  }

  public listLeadForms(
    params?: Pick<ListLeadsParams, "account_id" | "cursor" | "limit">
  ): Promise<OctuviaListResponse<any>> {
    return this.request("/leads/forms", { query: params as any });
  }

  public getLeadForm(formId: string): Promise<any> {
    return this.request(`/leads/forms/${encodeURIComponent(formId)}`);
  }

  public listLeadFormLeads(
    formId: string,
    params?: ListCursorParams
  ): Promise<OctuviaListResponse<any>> {
    return this.request(`/leads/forms/${encodeURIComponent(formId)}/leads`, {
      query: params as any,
    });
  }

  // ==========================================================================
  // 11. DIAGNÓSTICO
  // ==========================================================================

  public listDiagnosticRequests(
    params?: ListDiagnosticRequestsParams
  ): Promise<OctuviaListResponse<any>> {
    return this.request("/diagnostics/requests", { query: params as any });
  }

  public getDiagnosticRequest(requestId: string): Promise<any> {
    return this.request(`/diagnostics/requests/${encodeURIComponent(requestId)}`);
  }

  public getMessageTrace(messageId: string): Promise<any> {
    return this.request(`/diagnostics/messages/${encodeURIComponent(messageId)}/trace`);
  }
}
