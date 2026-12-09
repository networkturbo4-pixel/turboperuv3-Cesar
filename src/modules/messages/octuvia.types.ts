/**
 * Tipos completos para la API pública de Octuvia (https://docs.octuvia.com — v1)
 * Cubre WhatsApp, Messenger (Facebook), Instagram DM, Plantillas, Flows, Webhooks,
 * Conversiones, Comentarios, Menciones, Leads y Diagnóstico.
 */

export type OctuviaPlatform = "whatsapp" | "facebook" | "instagram" | string;

export type OctuviaMessageType =
  | "text"
  | "template"
  | "image"
  | "video"
  | "audio"
  | "document"
  | "sticker"
  | "location"
  | "contacts"
  | "interactive";

export type OctuviaInboundMessageType =
  | OctuviaMessageType
  | "interactive_reply"
  | "story_mention"
  | "story_reply"
  | "reaction"
  | "unsupported";

export interface OctuviaListResponse<T> {
  object?: "list";
  data: T[];
  has_more?: boolean;
  next_cursor?: string | null;
  cursor?: string | null;
  total?: number;
}

export interface OctuviaApiErrorBody {
  error?: {
    type?: string;
    code?: string;
    message?: string;
    param?: string | null;
    request_id?: string | null;
    doc_url?: string | null;
    details?: any[];
  };
}

export class OctuviaApiError extends Error {
  public readonly statusCode: number;
  public readonly type: string;
  public readonly code: string;
  public readonly param: string | null;
  public readonly requestId: string | null;
  public readonly docUrl: string | null;
  public readonly details: any[];

  constructor(statusCode: number, body: OctuviaApiErrorBody | null, fallbackMessage?: string) {
    const err = body?.error;
    super(err?.message || fallbackMessage || `Octuvia API HTTP ${statusCode}`);
    this.name = "OctuviaApiError";
    this.statusCode = statusCode;
    this.type = err?.type || "api_error";
    this.code = err?.code || `HTTP_${statusCode}`;
    this.param = err?.param ?? null;
    this.requestId = err?.request_id ?? null;
    this.docUrl = err?.doc_url ?? null;
    this.details = Array.isArray(err?.details) ? err.details : [];
  }
}

// ============================================================================
// PLATAFORMAS, CUENTAS Y CONEXIÓN
// ============================================================================

export interface OctuviaPlatformInfo {
  object?: "platform";
  slug: OctuviaPlatform;
  name?: string;
  status?: string;
  capabilities?: Record<string, any>;
  [key: string]: any;
}

export interface OctuviaAccount {
  object?: "account";
  id: string;
  platform: OctuviaPlatform;
  status: string;
  name?: string | null;
  display_name?: string | null;
  phone_number?: string | null;
  username?: string | null;
  external_id?: string | null;
  profile_id?: string | null;
  reference?: string | null;
  quality_rating?: string | null;
  metadata?: Record<string, any>;
  created_at?: string;
  updated_at?: string;
  [key: string]: any;
}

export interface CreateConnectLinkPayload {
  platform: OctuviaPlatform;
  return_url?: string;
  onboarding?: "cloud_api" | "business_app" | string;
  reference?: string;
  account_id?: string;
  locale?: string;
}

export interface OctuviaConnectLink {
  object?: "connect_link";
  id: string;
  platform: OctuviaPlatform;
  url?: string;
  status?: string;
  reference?: string | null;
  account_id?: string | null;
  expires_at?: string;
  created_at?: string;
  [key: string]: any;
}

export interface ConnectWhatsAppCredentialsPayload {
  waba_id: string;
  phone_number_id: string;
  access_token: string;
  app_secret: string;
  pin?: string;
  name?: string;
  reference?: string;
}

export interface UpdateWhatsAppProfilePayload {
  about?: string;
  description?: string;
  email?: string;
  vertical?: string;
  websites?: string[];
  address?: string;
}

// ============================================================================
// PLANTILLAS Y FLOWS (WHATSAPP)
// ============================================================================

export interface CreateWhatsAppTemplatePayload {
  name: string;
  language: string;
  category: "MARKETING" | "UTILITY" | "AUTHENTICATION" | string;
  components: Array<Record<string, any>>;
}

export interface OctuviaTemplate {
  object?: "template";
  id: string;
  account_id?: string;
  name: string;
  language: string;
  category: string;
  status?: string;
  components?: Array<Record<string, any>>;
  created_at?: string;
  updated_at?: string;
  [key: string]: any;
}

// ============================================================================
// CONVERSACIONES Y MENSAJES (TODOS LOS CANALES)
// ============================================================================

export interface OctuviaContact {
  id: string;
  name?: string | null;
  username?: string | null;
  profile_picture_url?: string | null;
  whatsapp?: { wa_id?: string; user_id?: string };
  facebook?: { psid?: string };
  instagram?: { igsid?: string; username?: string };
  [key: string]: any;
}

export interface OctuviaConversation {
  object?: "conversation";
  id: string;
  account_id: string;
  profile_id?: string;
  platform: OctuviaPlatform;
  status: "open" | "closed" | string;
  contact?: OctuviaContact;
  last_message_at?: string | null;
  window_expires_at?: string | null;
  human_agent_window_expires_at?: string | null;
  unread_count?: number;
  metadata?: Record<string, string | null>;
  created_at?: string;
  updated_at?: string;
  [key: string]: any;
}

export interface OctuviaTemplateSendPayload {
  id?: string;
  name?: string;
  language?: string;
  body_parameters?: any[];
  header_parameters?: any[];
  button_parameters?: any[];
  components?: any[];
}

export interface OctuviaMediaRef {
  url?: string;
  link?: string;
  media_id?: string;
  id?: string;
  caption?: string;
  filename?: string;
  voice?: boolean;
}

export interface OctuviaLocationPayload {
  latitude: number;
  longitude: number;
  name?: string;
  address?: string;
}

export interface OctuviaContactCardPayload {
  name: {
    formatted_name: string;
    first_name?: string;
    last_name?: string;
  };
  phones?: Array<{ phone: string; type?: string; wa_id?: string }>;
  emails?: Array<{ email: string; type?: string }>;
  org?: { company?: string; department?: string; title?: string };
  urls?: Array<{ url: string; type?: string }>;
}

export interface OctuviaInteractivePayload {
  type:
    | "buttons"
    | "list"
    | "cta_url"
    | "flow"
    | "quick_replies"
    | "button_template"
    | "generic_template"
    | string;
  header?: Record<string, any> | string;
  body?: string | { text: string };
  footer?: string | { text: string };
  buttons?: Array<Record<string, any>>;
  quick_replies?: Array<{
    title?: string;
    payload?: string;
    content_type?: "text" | "user_phone_number" | "user_email";
    image_url?: string;
  }>;
  sections?: Array<{
    title?: string;
    rows: Array<{ id: string; title: string; description?: string }>;
  }>;
  button_text?: string;
  cards?: Array<{
    title: string;
    subtitle?: string;
    image_url?: string;
    default_url?: string;
    buttons?: Array<Record<string, any>>;
  }>;
  image_aspect_ratio?: "horizontal" | "square";
  url?: string;
  display_text?: string;
  flow_id?: string;
  flow_cta?: string;
  flow_token?: string;
  flow_action?: string;
  flow_action_payload?: Record<string, any>;
  [key: string]: any;
}

export interface SendMessageBasePayload {
  type: OctuviaMessageType;
  text?: { body: string; preview_url?: boolean };
  template?: OctuviaTemplateSendPayload;
  image?: OctuviaMediaRef;
  video?: OctuviaMediaRef;
  audio?: OctuviaMediaRef;
  document?: OctuviaMediaRef;
  sticker?: OctuviaMediaRef;
  location?: OctuviaLocationPayload;
  contacts?: OctuviaContactCardPayload[];
  interactive?: OctuviaInteractivePayload;
  reply_to?: string;
  tag?: "human_agent";
  metadata?: Record<string, string>;
}

export interface SendDirectMessagePayload extends SendMessageBasePayload {
  account_id: string;
  to: string;
}

export interface SendConversationMessagePayload extends SendMessageBasePayload {}

export interface OctuviaMessage {
  object?: "message";
  id: string;
  account_id?: string;
  conversation_id?: string;
  profile_id?: string;
  platform?: OctuviaPlatform;
  platform_message_id?: string | null;
  direction?: "inbound" | "outbound" | string;
  source?: "api" | "native_app" | "octuvia_inbox" | null | string;
  from?: string;
  to?: string;
  contact?: OctuviaContact;
  type?: OctuviaInboundMessageType | string;
  content?: Record<string, any>;
  reply_to?: string | { id?: string; message_id?: string; platform_message_id?: string } | null;
  status?: "queued" | "accepted" | "sent" | "delivered" | "read" | "failed" | string;
  error?: {
    code?: string;
    message?: string;
    platform_error?: Record<string, any>;
  } | null;
  metadata?: Record<string, any>;
  request_id?: string | null;
  created_at?: string;
  sent_at?: string | null;
  delivered_at?: string | null;
  read_at?: string | null;
  failed_at?: string | null;
  [key: string]: any;
}

export interface OctuviaMediaObject {
  object?: "media";
  id: string;
  url?: string;
  mime_type?: string;
  filename?: string;
  size_bytes?: number;
  expires_at?: string;
  [key: string]: any;
}

// ============================================================================
// WEBHOOKS Y EVENTOS
// ============================================================================

export interface CreateWebhookEndpointPayload {
  url: string;
  events?: string[];
  description?: string;
  platforms?: OctuviaPlatform[];
  profile_ids?: string[];
  account_ids?: string[];
}

export interface UpdateWebhookEndpointPayload {
  url?: string;
  events?: string[];
  description?: string;
  status?: "active" | "disabled" | string;
  account_ids?: string[];
}

export interface OctuviaWebhookEvent<T = any> {
  object: "event";
  id: string;
  type: string;
  api_version?: string;
  created_at?: string;
  livemode?: boolean;
  profile_id?: string;
  account_id?: string;
  platform?: OctuviaPlatform;
  data: {
    object: T;
    previous_attributes?: Record<string, any>;
  };
  request?: { id?: string } | null;
}

// ============================================================================
// CONVERSIONES (CAPI)
// ============================================================================

export interface SendConversionPayload {
  conversation_id?: string;
  account_id?: string;
  contact_phone?: string;
  event_name: string;
  event_id: string;
  event_time?: number | string;
  value?: number;
  custom_data?: Record<string, any>;
  test_event_code?: string;
  metadata?: Record<string, any>;
}

// ============================================================================
// COMENTARIOS, MENCIONES, LEADS Y DIAGNÓSTICO
// ============================================================================

export interface ListCursorParams {
  limit?: number;
  cursor?: string;
}

export interface ListAccountsParams extends ListCursorParams {
  platform?: OctuviaPlatform;
  status?: string;
}

export interface ListConversationsParams extends ListCursorParams {
  account_id?: string;
  status?: "open" | "closed" | string;
  contact_id?: string;
  updated_after?: string;
}

export interface ListConversionsParams extends ListCursorParams {
  account_id?: string;
  conversation_id?: string;
  event_name?: string;
  status?: string;
}

export interface ListCommentsParams extends ListCursorParams {
  account_id?: string;
  post_id?: string;
  status?: string;
  from_business?: boolean;
  created_after?: string;
}

export interface ListMentionsParams extends ListCursorParams {
  account_id?: string;
  type?: string;
  platform?: OctuviaPlatform;
  created_after?: string;
}

export interface ListLeadsParams extends ListCursorParams {
  account_id?: string;
  form_id?: string;
  created_after?: string;
}

export interface ListDiagnosticRequestsParams extends ListCursorParams {
  correlation_id?: string;
  status_class?: string;
  error_code?: string;
  created_after?: string;
}
