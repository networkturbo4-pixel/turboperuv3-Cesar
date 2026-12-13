import { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import fs from "fs";
import path from "path";
import { resolveTenantId, getTenantFilePath } from "../tenants/tenants.service";
import { WhatsAppService } from "./whatsapp.service";
import {
  getOctuviaClient,
  getOctuviaConfig,
  resolveOctuviaAccountIdForChannel,
} from "./octuvia.service";
import { normalizeChannelHandle } from "./handle-utils";

export interface TaskChecklistItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface TaskItem {
  id: string;
  title: string;
  description?: string;
  assignedTo?: {
    id: string | number;
    name: string;
    avatar?: string;
    role?: string;
  };
  priority: "low" | "medium" | "high" | "urgent";
  status: "pending" | "in_progress" | "completed" | "cancelled";
  dueDate?: string;
  checklist?: TaskChecklistItem[];
  createdBy?: {
    id: string | number;
    name: string;
    avatar?: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface MessageItem {
  id: string;
  sender: "client" | "agent" | "system";
  senderId?: number | string;
  senderName: string;
  senderAvatar?: string;
  text: string;
  timestamp: string;
  timeFormatted: string;
  status?: "sent" | "delivered" | "read";
  replyTo?: {
    id: string;
    senderName: string;
    text: string;
  };
  reactions?: Record<string, string[]>;
  isPinned?: boolean;
  isStarred?: boolean;
  isDeletedForEveryone?: boolean;
  deletedFor?: string[];
  forwarded?: boolean;
  attachment?: {
    type: "image" | "file" | "audio" | "location" | "video" | "task";
    url?: string;
    name?: string;
    size?: string;
    mimeType?: string;
    duration?: string;
    lat?: number;
    lng?: number;
    address?: string;
    isLive?: boolean;
    expiresAt?: string;
    thumbnailUrl?: string;
    width?: number;
    height?: number;
    task?: TaskItem;
  };
}

export interface CommunityGroup {
  id: string;
  communityId: string;
  name: string;
  description?: string;
  type: "announcements" | "support" | "billing" | "general";
  isReadOnly: boolean;
  permission?: "everyone" | "admin_only";
  avatarUrl?: string;
  icon?: string;
  unreadCount?: number;
  lastMessage?: string;
  lastMessageTime?: string;
  messages: MessageItem[];
  createdAt: string;
  updatedAt: string;
}

export interface CommunityMember {
  id: string | number;
  userId?: string | number;
  name: string;
  email?: string;
  phone?: string;
  avatar?: string;
  roleName?: string;
  type?: "system_user" | "customer";
  communityRole?: "admin" | "member";
  addedAt?: string;
}

export interface Community {
  id: string;
  tenantId: string;
  name: string;
  description: string;
  avatarUrl?: string;
  coverImage?: string;
  type: "zone" | "building" | "custom";
  privacy?: "public" | "private";
  isPublic?: boolean;
  linkedNaps?: string[];
  linkedZones?: string[];
  memberCount: number;
  members?: CommunityMember[];
  removedMemberIds?: (string | number)[];
  groups: CommunityGroup[];
  createdAt: string;
  updatedAt: string;
}

export interface Conversation {
  id: string;
  type: "cliente" | "personal";
  contactId?: number | string;
  name: string;
  phone: string;
  email?: string;
  avatar: string;
  status: "online" | "offline" | "busy" | "away";
  tags: string[]; // e.g. ["clientes", "corte"], ["personal"], ["clientes", "pendiente"]
  isArchived?: boolean;
  isPinned?: boolean;
  pinnedAt?: string;
  pinnedMessageId?: string;
  planOrRole?: string;
  serviceStatus?: "active" | "suspended" | "pending";
  debtAmount?: number;
  unreadCount: number;
  unreadCounts?: Record<string, number>;
  lastMessage: string;
  lastMessageTime: string;
  lastMessageDate: string;
  lastMessageAt?: string;
  messages: MessageItem[];
  createdAt: string;
  updatedAt: string;
  contractStartDate?: string;
  rating?: number;
  ratingLabel?: string;
  address?: string;
  backpackItems?: string[];
  creatorId?: number | string;
  creatorName?: string;
  creatorRole?: string;
  creatorAvatar?: string;
  creatorPhone?: string;
  creatorEmail?: string;
  participants?: (number | string)[];
}

export function getFormattedTime(date: Date = new Date()): string {
  const tz = process.env.TIMEZONE || process.env.TZ || "America/Lima";
  try {
    return date.toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit", timeZone: tz });
  } catch {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }
}

export function enrichConversationAvatars(tenantId: string, conversations: Conversation[]): Conversation[] {
  let users: any[] = [];
  try {
    const usersPath = path.resolve(process.cwd(), "data", "users.json");
    if (fs.existsSync(usersPath)) {
      users = JSON.parse(fs.readFileSync(usersPath, "utf-8"));
    }
  } catch {}

  let customers: any[] = [];
  try {
    const custPath = getTenantFilePath(tenantId, "customers.json");
    if (fs.existsSync(custPath)) {
      customers = JSON.parse(fs.readFileSync(custPath, "utf-8"));
    }
  } catch {}

  return conversations.map(c => {
    // 1. Staff / Cuadrilla user
    if (c.type === "personal" || (c.tags && c.tags.includes("personal")) || c.contactId) {
      const matchedUser = users.find(u =>
        (c.contactId && String(u.id) === String(c.contactId)) ||
        (u.email && c.phone && (u.email === c.phone || c.email === u.email)) ||
        (u.name && c.name && u.name.trim().toLowerCase() === c.name.trim().toLowerCase())
      );
      if (matchedUser && matchedUser.avatar) {
        return { ...c, avatar: matchedUser.avatar };
      }
    }
    // 2. Cliente
    if (c.type === "cliente" || (c.tags && c.tags.includes("clientes"))) {
      const matchedCust = customers.find(cust =>
        (c.contactId && String(cust.id) === String(c.contactId)) ||
        (cust.phone && c.phone && (cust.phone === c.phone || cust.phone.endsWith(c.phone) || c.phone.endsWith(cust.phone))) ||
        (cust.fullName && c.name && cust.fullName.trim().toLowerCase() === c.name.trim().toLowerCase())
      );
      if (matchedCust && (matchedCust.avatar || matchedCust.photo)) {
        return { ...c, avatar: matchedCust.avatar || matchedCust.photo };
      }
    }
    return c;
  });
}

export interface MessageFilter {
  id: string;
  name: string;
  color: string;
  isSystem?: boolean;
}

const DEFAULT_FILTERS: MessageFilter[] = [
  { id: "all", name: "Todos", color: "blue", isSystem: true },
  { id: "personal", name: "Personal / Cuadrilla", color: "emerald", isSystem: true },
  { id: "clientes", name: "Clientes", color: "indigo", isSystem: true },
  { id: "corte", name: "Corte de Servicio", color: "rose", isSystem: true },
  { id: "pendiente", name: "Pendiente de Pago", color: "amber", isSystem: true },
  { id: "archived", name: "Archivados", color: "purple", isSystem: true },
];

function loadFiltersFromDisk(tenantId: string): MessageFilter[] {
  const filePath = getTenantFilePath(tenantId, "message_filters.json");
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, "utf-8");
      const data = JSON.parse(raw);
      if (Array.isArray(data)) return data;
    }
  } catch (err) {}
  saveFiltersToDisk(tenantId, DEFAULT_FILTERS);
  return DEFAULT_FILTERS;
}

function saveFiltersToDisk(tenantId: string, filters: MessageFilter[]) {
  const filePath = getTenantFilePath(tenantId, "message_filters.json");
  try {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(filters, null, 2), "utf-8");
  } catch (err) {}
}

export interface QuickReplyAttachment {
  type: "image" | "video" | "file";
  url: string;
  name: string;
  size?: string;
  mimeType?: string;
  thumbnailUrl?: string;
  duration?: string;
  width?: number;
  height?: number;
}

export interface QuickReply {
  id: string;
  tenantId: string;
  shortcut: string;
  title: string;
  text: string;
  category?: string;
  attachment?: QuickReplyAttachment;
  createdAt: string;
  updatedAt: string;
}

const DEFAULT_QUICK_REPLIES: Omit<QuickReply, "tenantId">[] = [
  {
    id: "qr_saludo",
    shortcut: "saludo",
    title: "Saludo de Bienvenida",
    text: "¡Hola! Gracias por comunicarte con nuestro servicio de atención al cliente. ¿En qué podemos ayudarte el día de hoy?",
    category: "general",
    createdAt: "2026-10-01T08:00:00.000Z",
    updatedAt: "2026-10-01T08:00:00.000Z",
  },
  {
    id: "qr_banco",
    shortcut: "banco",
    title: "Cuentas Bancarias & Pagos",
    text: "Estimado cliente, compartimos nuestras cuentas bancarias autorizadas para el abono de su servicio mensual:\n• BCP Soles: 191-98765432-0-12 (CCI: 002-191-0098765432012-55)\n• BBVA Soles: 0011-0123-0200456789 (CCI: 011-123-000200456789-14)\n• Yape / Plin: 987-654-321\nPor favor envíenos la foto o captura del comprobante por este medio para validar su pago de inmediato.",
    category: "billing",
    createdAt: "2026-10-01T08:00:00.000Z",
    updatedAt: "2026-10-01T08:00:00.000Z",
  },
  {
    id: "qr_mantenimiento",
    shortcut: "mantenimiento",
    title: "Mantenimiento Preventivo",
    text: "Nuestro equipo técnico se encuentra realizando trabajos de mantenimiento preventivo y optimización de fibra óptica en su zona. Estimamos el restablecimiento completo en breve. Agradecemos su comprensión.",
    category: "support",
    createdAt: "2026-10-01T08:00:00.000Z",
    updatedAt: "2026-10-01T08:00:00.000Z",
  },
  {
    id: "qr_corte",
    shortcut: "corte",
    title: "Aviso de Suspensión Preventiva",
    text: "Estimado cliente, le informamos que su servicio presenta saldo vencido pendiente. Para evitar la suspensión preventiva automática del servicio de Internet, le solicitamos regularizar su pago o compartirnos su voucher de abono.",
    category: "billing",
    createdAt: "2026-10-01T08:00:00.000Z",
    updatedAt: "2026-10-01T08:00:00.000Z",
  },
  {
    id: "qr_wifi",
    shortcut: "wifi",
    title: "Guía de Wi-Fi y Reinicio ONT",
    text: "Estimado cliente, para optimizar la velocidad de su red Wi-Fi, le recomendamos no obstruir su router y realizar un reinicio desconectándolo de la corriente durante 30 segundos. Si el problema persiste, indíquenos qué luces observa encendidas en el módem.",
    category: "support",
    createdAt: "2026-10-01T08:00:00.000Z",
    updatedAt: "2026-10-01T08:00:00.000Z",
  }
];

function loadQuickRepliesFromDisk(tenantId: string): QuickReply[] {
  const filePath = getTenantFilePath(tenantId, "quick_replies.json");
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, "utf-8");
      const data = JSON.parse(raw);
      if (Array.isArray(data)) return data;
    }
  } catch (err) {}

  const initialList: QuickReply[] = DEFAULT_QUICK_REPLIES.map(qr => ({
    ...qr,
    tenantId,
  }));
  saveQuickRepliesToDisk(tenantId, initialList);
  return initialList;
}

function saveQuickRepliesToDisk(tenantId: string, items: QuickReply[]) {
  const filePath = getTenantFilePath(tenantId, "quick_replies.json");
  try {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(items, null, 2), "utf-8");
  } catch (err) {}
}

function generateInitialConversations(_tenantId: string): Conversation[] {
  return [];
}

function loadConversationsFromDisk(tenantId: string): Conversation[] {
  const filePath = getTenantFilePath(tenantId, "messages.json");
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, "utf-8");
      const data = JSON.parse(raw);
      if (Array.isArray(data)) return data;
    }
  } catch (err) {}

  saveConversationsToDisk(tenantId, []);
  return [];
}

function saveConversationsToDisk(tenantId: string, conversations: Conversation[]) {
  const filePath = getTenantFilePath(tenantId, "messages.json");
  try {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(conversations, null, 2), "utf-8");
  } catch (err) {}
}

function generateInitialCommunities(tenantId: string): Community[] {
  const now = new Date();
  const timeFormatted = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return [
    {
      id: "comm-1",
      tenantId,
      name: "Condominio Los Jazmines (Sector Norte)",
      description: "Comunidad residencial conectada a la Troncal GPON Norte (Cajas NAP 01 a 06).",
      avatarUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=150&auto=format&fit=crop&q=80",
      coverImage: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&auto=format&fit=crop&q=80",
      type: "building",
      linkedNaps: ["NAP-01", "NAP-02", "NAP-03"],
      linkedZones: ["Sector Norte"],
      memberCount: 42,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
      groups: [
        {
          id: "grp-1-1",
          communityId: "comm-1",
          name: "📢 Avisos Oficiales & Red",
          description: "Canal exclusivo del ISP para alertas de mantenimiento y comunicados de corte preventivo.",
          type: "announcements",
          isReadOnly: true,
          unreadCount: 0,
          lastMessage: "Mantenimiento preventivo completado con éxito.",
          lastMessageTime: timeFormatted,
          messages: [
            {
              id: "gm-1",
              sender: "system",
              senderName: "NOC TurboNetwork",
              text: "Bienvenido al canal oficial de avisos de Condominio Los Jazmines. Aquí recibirás novedades de red y mejoras de servicio.",
              timestamp: now.toISOString(),
              timeFormatted,
              status: "read",
            },
            {
              id: "gm-2",
              sender: "agent",
              senderName: "Ing. Carlos Mendoza (NOC)",
              text: "Mantenimiento preventivo de fibra óptica completado. Todos los enlaces operando con potencia -18.4 dBm dentro de rango óptimo.",
              timestamp: now.toISOString(),
              timeFormatted,
              status: "read",
              reactions: { "👍": ["client1", "client2", "agent"], "👏": ["client3"] }
            }
          ],
          createdAt: now.toISOString(),
          updatedAt: now.toISOString(),
        },
        {
          id: "grp-1-2",
          communityId: "comm-1",
          name: "🛠️ Soporte Técnico & Fibra",
          description: "Canal abierto para consultas técnicas y reportes de vecinos del condominio.",
          type: "support",
          isReadOnly: false,
          unreadCount: 0,
          lastMessage: "Técnico en ruta para revisión de router en Dpto 402.",
          lastMessageTime: timeFormatted,
          messages: [
            {
              id: "gm-3",
              sender: "client",
              senderName: "Juan Pérez (Dpto 402)",
              text: "Buenas tardes, ¿hay alguna lentitud en el bloque B?",
              timestamp: now.toISOString(),
              timeFormatted,
              status: "read",
            },
            {
              id: "gm-4",
              sender: "agent",
              senderName: "Soporte Técnico TurboNetwork",
              text: "Hola Juan, verificamos la potencia de tu ONU y está en orden. Vamos a reiniciar la sesión PPPoE desde la central.",
              timestamp: now.toISOString(),
              timeFormatted,
              status: "read",
            }
          ],
          createdAt: now.toISOString(),
          updatedAt: now.toISOString(),
        },
        {
          id: "grp-1-3",
          communityId: "comm-1",
          name: "💳 Pagos & Facturación",
          description: "Fechas de corte, métodos de pago y comprobantes para vecinos.",
          type: "billing",
          isReadOnly: false,
          unreadCount: 0,
          lastMessage: "Recordatorio: La fecha de vencimiento es el 15 de cada mes.",
          lastMessageTime: timeFormatted,
          messages: [
            {
              id: "gm-5",
              sender: "agent",
              senderName: "Facturación TurboNetwork",
              text: "Estimados vecinos, pueden realizar sus pagos mediante Yape, Plin o Transferencia bancaria indicando su código de cliente.",
              timestamp: now.toISOString(),
              timeFormatted,
              status: "read",
            }
          ],
          createdAt: now.toISOString(),
          updatedAt: now.toISOString(),
        }
      ]
    },
    {
      id: "comm-2",
      tenantId,
      name: "Urbanización El Sol (Troncal Este)",
      description: "Sector Este con conexión GPON fibra directa hasta el hogar (Cajas NAP 10 a 16).",
      avatarUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=150&auto=format&fit=crop&q=80",
      coverImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop&q=80",
      type: "zone",
      linkedNaps: ["NAP-10", "NAP-11", "NAP-12"],
      linkedZones: ["Sector Este"],
      memberCount: 58,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
      groups: [
        {
          id: "grp-2-1",
          communityId: "comm-2",
          name: "📢 Comunicados Generales",
          description: "Avisos oficiales y estados de red para Urbanización El Sol.",
          type: "announcements",
          isReadOnly: true,
          unreadCount: 0,
          lastMessage: "Nuevas velocidades disponibles con tecnología Wi-Fi 6.",
          lastMessageTime: timeFormatted,
          messages: [
            {
              id: "gm-6",
              sender: "agent",
              senderName: "Administración TurboNetwork",
              text: "Aviso importante: Hemos habilitado planes de hasta 600 Mbps simétricos para la Urbanización El Sol.",
              timestamp: now.toISOString(),
              timeFormatted,
              status: "read",
              reactions: { "🎉": ["client1", "client2"] }
            }
          ],
          createdAt: now.toISOString(),
          updatedAt: now.toISOString(),
        },
        {
          id: "grp-2-2",
          communityId: "comm-2",
          name: "🛠️ Atención al Cliente",
          description: "Canal abierto para dudas de instalación y servicio.",
          type: "support",
          isReadOnly: false,
          unreadCount: 0,
          lastMessage: "Servicio restablecido en la manzana D.",
          lastMessageTime: timeFormatted,
          messages: [],
          createdAt: now.toISOString(),
          updatedAt: now.toISOString(),
        }
      ]
    }
  ];
}

function loadCommunitiesFromDisk(tenantId: string): Community[] {
  const filePath = getTenantFilePath(tenantId, "communities.json");
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, "utf-8");
      const data = JSON.parse(raw);
      if (Array.isArray(data)) return data;
    }
  } catch (err) {}

  const initial = generateInitialCommunities(tenantId);
  saveCommunitiesToDisk(tenantId, initial);
  return initial;
}

function saveCommunitiesToDisk(tenantId: string, communities: Community[]) {
  const filePath = getTenantFilePath(tenantId, "communities.json");
  try {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(communities, null, 2), "utf-8");
  } catch (err) {}
}

const createFilterSchema = z.object({
  name: z.string().min(2, "El nombre del filtro debe tener al menos 2 caracteres"),
  color: z.string().min(1).default("blue"),
});

const updateFilterSchema = z.object({
  name: z.string().min(2).optional(),
  color: z.string().min(1).optional(),
});

const quickReplyAttachmentSchema = z.object({
  type: z.enum(["image", "video", "file"]),
  url: z.string().min(1, "La URL o archivo multimedia es requerido"),
  name: z.string().min(1, "El nombre del archivo es requerido"),
  size: z.string().optional(),
  mimeType: z.string().optional(),
  thumbnailUrl: z.string().optional(),
  duration: z.string().optional(),
  width: z.number().optional(),
  height: z.number().optional(),
});

const createQuickReplySchema = z.object({
  shortcut: z.string().min(1, "El atajo es requerido").max(30),
  title: z.string().min(1, "El título es requerido").max(100),
  text: z.string().min(1, "El texto del mensaje es requerido"),
  category: z.string().optional().default("general"),
  attachment: quickReplyAttachmentSchema.optional(),
});

const updateQuickReplySchema = z.object({
  shortcut: z.string().min(1).max(30).optional(),
  title: z.string().min(1).max(100).optional(),
  text: z.string().min(1).optional(),
  category: z.string().optional(),
  attachment: quickReplyAttachmentSchema.nullable().optional(),
});

const sendMessageSchema = z.object({
  text: z.string().optional().default(""),
  sender: z.enum(["agent", "client", "system"]).optional().default("agent"),
  senderId: z.union([z.string(), z.number()]).optional(),
  senderName: z.string().optional(),
  senderAvatar: z.string().optional(),
  replyTo: z.object({
    id: z.string(),
    senderName: z.string(),
    text: z.string(),
  }).optional(),
  attachment: z.object({
    type: z.enum(["image", "file", "audio", "location", "video", "task"]),
    url: z.string().optional(),
    name: z.string().optional(),
    size: z.string().optional(),
    mimeType: z.string().optional(),
    duration: z.string().optional(),
    lat: z.number().optional(),
    lng: z.number().optional(),
    address: z.string().optional(),
    isLive: z.boolean().optional(),
    expiresAt: z.string().optional(),
    thumbnailUrl: z.string().optional(),
    width: z.number().optional(),
    height: z.number().optional(),
  }).passthrough().optional(),
});

export interface ChatBranding {
  appName: string;
  logoUrl?: string;
  accentColor?: string;
  statusText?: string;
}

export function loadChatBranding(tenantId: string): ChatBranding {
  const filePath = getTenantFilePath(tenantId, "chat_branding.json");
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, "utf-8");
      return JSON.parse(raw);
    }
  } catch (err) {}
  return {
    appName: "TurboChat",
    logoUrl: "",
    accentColor: "#2563eb",
    statusText: "En Línea"
  };
}

export function saveChatBranding(tenantId: string, branding: ChatBranding) {
  const filePath = getTenantFilePath(tenantId, "chat_branding.json");
  try {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(branding, null, 2), "utf-8");
  } catch (err) {}
}

interface ActiveMessageClient {
  tenantId: string;
  userId?: string;
  send: (data: any) => void;
}
const messageClients = new Set<ActiveMessageClient>();

export function broadcastMessageEvent(event: {
  type:
    | "new_message"
    | "community_message"
    | "conversation_read"
    | "reaction"
    | "task_updated"
    | "conversation_pinned"
    | "community_updated"
    | "community_deleted"
    | "community_members_updated"
    | "community_group_created"
    | "community_group_updated"
    | "community_group_deleted"
    | string;
  tenantId: string;
  conversationId?: string;
  communityId?: string;
  groupId?: string;
  messageId?: string;
  senderId?: string | number;
  message?: MessageItem;
  task?: TaskItem;
  unreadCount?: number;
  lastMessage?: string;
  lastMessageTime?: string;
  isRealtime?: boolean;
  targetUserIds?: (string | number)[];
  recipientId?: string | number;
  isPersonal?: boolean;
  [key: string]: any;
}) {
  const payload = { ...event, isRealtime: true };
  const targetStrs = event.targetUserIds && event.targetUserIds.length > 0
    ? event.targetUserIds.map(String)
    : null;

  if (event.type === "call_signal") {
    const clientsSummary = Array.from(messageClients).map(c => `[id:${c.userId || 'none'}, t:${c.tenantId}]`).join(', ');
    console.log(`📡 [CALL_SIGNAL] Action: ${event.action}, CallId: ${event.callId}, From: ${event.callerId}, Targets: ${JSON.stringify(targetStrs)}, Connected SSE Clients (${messageClients.size}): ${clientsSummary}`);
  }

  // Registrar evento en buffer circular en memoria para fallback de polling (proxies que cortan SSE)
  realtimeEventSeq += 1;
  recentRealtimeEvents.push({
    seq: realtimeEventSeq,
    ts: Date.now(),
    tenantId: event.tenantId ? String(event.tenantId) : undefined,
    targetStrs: targetStrs || undefined,
    payload,
  });
  if (recentRealtimeEvents.length > 250) {
    recentRealtimeEvents.splice(0, recentRealtimeEvents.length - 200);
  }

  for (const client of Array.from(messageClients)) {
    try {
      if (client.tenantId && event.tenantId && client.tenantId !== event.tenantId) {
        // En llamadas 1-a-1 de personal, si el targetUserId coincide exactamente con el cliente conectado,
        // no descartar por discrepancia menor de tenant default/turbonetwork
        if (event.type === "call_signal" && targetStrs && client.userId && targetStrs.includes(String(client.userId))) {
          // Permitir paso de señalización P2P
        } else {
          continue;
        }
      }
      // Si el evento tiene destinatarios específicos (chat 1-a-1 de personal)
      if (targetStrs) {
        // Si el cliente no tiene userId identificado o no está en la lista de destinatarios, no enviar
        if (!client.userId || !targetStrs.includes(String(client.userId))) {
          continue;
        }
      }
      client.send(payload);
    } catch (err) {
      messageClients.delete(client);
    }
  }
}

export interface BufferedRealtimeEvent {
  seq: number;
  ts: number;
  tenantId?: string;
  targetStrs?: string[];
  payload: any;
}

let realtimeEventSeq = 0;
const recentRealtimeEvents: BufferedRealtimeEvent[] = [];

export interface SupportCallRoom {
  roomId: string;
  tenantId: string;
  conversationId?: string;
  customerName: string;
  customerPhone?: string;
  agentId?: string | number;
  agentName?: string;
  status: "waiting" | "active" | "ended";
  createdAt: string;
  expiresAt: string;
}

export const activeSupportRooms = new Map<string, SupportCallRoom>();

export interface SupportRoomClient {
  roomId: string;
  participantId: string;
  role: "agent" | "customer";
  send: (data: any) => void;
}

export const supportRoomClients = new Set<SupportRoomClient>();

export function broadcastSupportRoomEvent(roomId: string, data: any, excludeParticipantId?: string) {
  for (const client of Array.from(supportRoomClients)) {
    if (client.roomId === roomId && (!excludeParticipantId || client.participantId !== excludeParticipantId)) {
      try {
        client.send(data);
      } catch (err) {
        supportRoomClients.delete(client);
      }
    }
  }
}

export const messagesRoutes: FastifyPluginAsync = async (fastify) => {
  // 0. Event Stream en Tiempo Real (Server-Sent Events)
  fastify.get("/messages/events", (request, reply) => {
    reply.hijack();

    const tenantId = resolveTenantId(request);
    const query = request.query as { userId?: string; currentUserId?: string } | undefined;
    const currentUserId = query?.userId || query?.currentUserId || (request.headers["x-user-id"] as string);

    // Desactivar timeout de socket en Node y habilitar TCP keep-alive para evitar cortes abruptos
    try {
      request.socket?.setTimeout(0);
      request.socket?.setKeepAlive(true, 15000);
      request.socket?.setNoDelay(true);
    } catch (_) {}

    // Cabeceras HTTP estándar para Server-Sent Events compatibles con HTTP/1.1, HTTP/2 y proxies inversos (Nginx/Apache/LiteSpeed/Cloudflare/Passenger)
    const headers: Record<string, string> = {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      "Pragma": "no-cache",
      "Access-Control-Allow-Origin": "*",
      "X-Accel-Buffering": "no", // Desactiva el buffering de proxy en Nginx/LiteSpeed
    };

    // La cabecera "Connection: keep-alive" está estrictamente PROHIBIDA en HTTP/2 (RFC 7540 §8.1.2.2).
    // Solo se debe enviar si el cliente se conecta explícitamente vía HTTP/1.x:
    const httpVersion = request.raw.httpVersion || "1.1";
    if (httpVersion.startsWith("1.")) {
      headers["Connection"] = "keep-alive";
    }

    try {
      reply.raw.writeHead(200, headers);
      reply.raw.flushHeaders?.();
    } catch (e) {
      return;
    }

    let cleanedUp = false;
    let heartbeatTimer: NodeJS.Timeout | undefined;
    let maxLifeTimer: NodeJS.Timeout | undefined;
    const cleanup = () => {
      if (cleanedUp) return;
      cleanedUp = true;
      if (heartbeatTimer) clearInterval(heartbeatTimer);
      if (maxLifeTimer) clearTimeout(maxLifeTimer);
      messageClients.delete(client);
      try {
        if (!reply.raw.writableEnded && !reply.raw.destroyed) {
          reply.raw.end();
        }
      } catch (_) {}
      if (currentUserId) {
        console.log(`🔌 [SSE DISCONNECT] Usuario ${currentUserId} desconectado (Restantes: ${messageClients.size})`);
      }
    };

    const client: ActiveMessageClient = {
      tenantId,
      userId: currentUserId ? String(currentUserId) : undefined,
      send: (data: any) => {
        try {
          if (!reply.raw.writableEnded && !reply.raw.destroyed) {
            reply.raw.write(`data: ${JSON.stringify(data)}\n\n`);
          } else {
            cleanup();
          }
        } catch (err) {
          cleanup();
        }
      }
    };

    messageClients.add(client);
    if (currentUserId) {
      console.log(`🔌 [SSE CONNECT] Usuario ${currentUserId} conectado al bus de mensajería (Tenant: ${tenantId}, Total: ${messageClients.size})`);
    }

    // Padding inicial + retry + evento de confirmación para flush inmediato en proxies
    try {
      if (!reply.raw.writableEnded && !reply.raw.destroyed) {
        reply.raw.write(`retry: 3000\ndata: ${JSON.stringify({ type: "connected", tenantId, userId: currentUserId, seq: realtimeEventSeq, time: new Date().toISOString() })}\n\n`);
      }
    } catch (_) {
      cleanup();
      return;
    }

    // Latido / Heartbeat cada 10 segundos para mantener viva la conexión sin exceder idle timeouts de proxy
    heartbeatTimer = setInterval(() => {
      try {
        if (!reply.raw.writableEnded && !reply.raw.destroyed) {
          reply.raw.write(`: hb ${Date.now()}\n\n`);
        } else {
          cleanup();
        }
      } catch (e) {
        cleanup();
      }
    }, 10000);

    // Rotación ordenada a los 24s (siempre ANTES de timeouts de 30s/60s de cPanel/Passenger/Apache/LiteSpeed/Cloudflare)
    // Así se cierra el chunked stream enviando el chunk terminal 0\r\n\r\n y se evita net::ERR_INCOMPLETE_CHUNKED_ENCODING
    maxLifeTimer = setTimeout(() => {
      try {
        if (!reply.raw.writableEnded && !reply.raw.destroyed) {
          reply.raw.write(`event: reconnect\ndata: {"reason":"cycle"}\n\n`);
        }
      } catch (_) {}
      cleanup();
    }, 24000);

    request.raw.on("close", cleanup);
    request.raw.on("error", cleanup);
    reply.raw.on("close", cleanup);
    reply.raw.on("error", cleanup);
    reply.raw.on("finish", cleanup);
  });

  // 0.0.1 Polling ligero de respaldo (JSON con Content-Length fijo, inmune a cortes de proxies chunked/SSE)
  fastify.get("/messages/poll", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const query = request.query as { userId?: string; currentUserId?: string; since?: string } | undefined;
    const currentUserId = query?.userId || query?.currentUserId || (request.headers["x-user-id"] as string);
    const sinceSeq = parseInt(String(query?.since || "0"), 10) || 0;
    const cutoff = Date.now() - 120000; // últimos 2 minutos

    const events = recentRealtimeEvents
      .filter((ev) => {
        if (ev.seq <= sinceSeq || ev.ts < cutoff) return false;
        if (ev.tenantId && tenantId && ev.tenantId !== tenantId) {
          if (ev.payload?.type === "call_signal" && ev.targetStrs && currentUserId && ev.targetStrs.includes(String(currentUserId))) {
            // Permitir señalización de llamada
          } else {
            return false;
          }
        }
        if (ev.targetStrs) {
          if (!currentUserId || !ev.targetStrs.includes(String(currentUserId))) return false;
        }
        return true;
      })
      .map((ev) => ev.payload);

    return reply.send({
      success: true,
      seq: realtimeEventSeq,
      events,
    });
  });

  // 0.1 Obtener configuración de marca / branding exclusiva para TurboChat
  fastify.get("/messages/branding", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const branding = loadChatBranding(tenantId);
    return reply.send({ success: true, branding });
  });

  // 0.2 Actualizar imagen de la app, nombre y colores exclusivos de TurboChat
  fastify.post("/messages/branding", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = (request.body || {}) as Partial<ChatBranding>;
    const current = loadChatBranding(tenantId);
    const updated: ChatBranding = {
      appName: body.appName || current.appName || "TurboChat",
      logoUrl: body.logoUrl !== undefined ? body.logoUrl : current.logoUrl,
      accentColor: body.accentColor || current.accentColor || "#2563eb",
      statusText: body.statusText || current.statusText || "En Línea"
    };
    saveChatBranding(tenantId, updated);
    return reply.send({ success: true, message: "Ajustes de TurboChat guardados con éxito", branding: updated });
  });

  // 1. Obtener lista de filtros de mensajes
  fastify.get("/messages/filters", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const filters = loadFiltersFromDisk(tenantId);
    return reply.send({ success: true, tenantId, data: filters });
  });

  // 2. Crear nuevo filtro personalizado
  fastify.post("/messages/filters", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const parse = createFilterSchema.safeParse(request.body);
    if (!parse.success) {
      return reply.status(400).send({ success: false, errors: parse.error.format() });
    }

    const filters = loadFiltersFromDisk(tenantId);
    const id = parse.data.name.toLowerCase().replace(/[^a-z0-9]/g, "_").slice(0, 20) + "_" + Date.now().toString().slice(-4);
    const newFilter: MessageFilter = {
      id,
      name: parse.data.name,
      color: parse.data.color,
      isSystem: false,
    };
    filters.push(newFilter);
    saveFiltersToDisk(tenantId, filters);

    return reply.status(201).send({ success: true, message: "Filtro creado exitosamente", data: newFilter });
  });

  // 3. Editar filtro existente
  fastify.put("/messages/filters/:id", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const parse = updateFilterSchema.safeParse(request.body);
    if (!parse.success) {
      return reply.status(400).send({ success: false, errors: parse.error.format() });
    }

    const filters = loadFiltersFromDisk(tenantId);
    const filter = filters.find(f => f.id === id);
    if (!filter) {
      return reply.status(404).send({ success: false, message: "Filtro no encontrado" });
    }

    if (parse.data.name) filter.name = parse.data.name;
    if (parse.data.color) filter.color = parse.data.color;

    saveFiltersToDisk(tenantId, filters);
    return reply.send({ success: true, message: "Filtro actualizado", data: filter });
  });

  // 4. Eliminar filtro
  fastify.delete("/messages/filters/:id", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };

    const filters = loadFiltersFromDisk(tenantId);
    const index = filters.findIndex(f => f.id === id);
    if (index === -1) {
      return reply.status(404).send({ success: false, message: "Filtro no encontrado" });
    }

    if (filters[index].isSystem) {
      return reply.status(403).send({ success: false, message: "No es posible eliminar filtros base del sistema" });
    }

    const deleted = filters.splice(index, 1)[0];
    saveFiltersToDisk(tenantId, filters);
    return reply.send({ success: true, message: "Filtro eliminado", data: deleted });
  });

  // 4.1 Obtener lista de respuestas rápidas del tenant
  fastify.get("/messages/quick-replies", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const list = loadQuickRepliesFromDisk(tenantId);
    return reply.send({ success: true, tenantId, count: list.length, data: list });
  });

  // 4.2 Crear nueva respuesta rápida (con soporte de foto, video o documento)
  fastify.post("/messages/quick-replies", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const parse = createQuickReplySchema.safeParse(request.body);
    if (!parse.success) {
      return reply.status(400).send({ success: false, errors: parse.error.format() });
    }

    const list = loadQuickRepliesFromDisk(tenantId);
    // Normalizar atajo: minúsculas, sin espacios ni caracteres especiales
    const normalizedShortcut = parse.data.shortcut.toLowerCase().replace(/[^a-z0-9_-]/g, "");
    if (!normalizedShortcut) {
      return reply.status(400).send({ success: false, message: "El atajo debe contener caracteres alfanuméricos válidos (ej: saludo, banco)" });
    }

    // Verificar si ya existe el atajo en este tenant
    const exists = list.some(q => q.shortcut.toLowerCase() === normalizedShortcut);
    if (exists) {
      return reply.status(400).send({ success: false, message: `Ya existe una respuesta rápida con el atajo /${normalizedShortcut}` });
    }

    const now = new Date().toISOString();
    const newQuickReply: QuickReply = {
      id: "qr_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 7),
      tenantId,
      shortcut: normalizedShortcut,
      title: parse.data.title.trim(),
      text: parse.data.text.trim(),
      category: parse.data.category || "general",
      attachment: parse.data.attachment ? { ...parse.data.attachment } : undefined,
      createdAt: now,
      updatedAt: now,
    };

    list.unshift(newQuickReply);
    saveQuickRepliesToDisk(tenantId, list);

    return reply.status(201).send({
      success: true,
      message: `Respuesta rápida /${normalizedShortcut} creada con éxito`,
      data: newQuickReply
    });
  });

  // 4.3 Actualizar respuesta rápida existente
  fastify.put("/messages/quick-replies/:id", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const parse = updateQuickReplySchema.safeParse(request.body);
    if (!parse.success) {
      return reply.status(400).send({ success: false, errors: parse.error.format() });
    }

    const list = loadQuickRepliesFromDisk(tenantId);
    const qr = list.find(q => q.id === id);
    if (!qr) {
      return reply.status(404).send({ success: false, message: "Respuesta rápida no encontrada" });
    }

    if (parse.data.shortcut !== undefined) {
      const normalized = parse.data.shortcut.toLowerCase().replace(/[^a-z0-9_-]/g, "");
      if (!normalized) {
        return reply.status(400).send({ success: false, message: "El atajo debe contener caracteres alfanuméricos válidos" });
      }
      // Verificar colisión con otro registro
      const collision = list.some(q => q.id !== id && q.shortcut.toLowerCase() === normalized);
      if (collision) {
        return reply.status(400).send({ success: false, message: `Ya existe otra respuesta rápida con el atajo /${normalized}` });
      }
      qr.shortcut = normalized;
    }

    if (parse.data.title !== undefined) qr.title = parse.data.title.trim();
    if (parse.data.text !== undefined) qr.text = parse.data.text.trim();
    if (parse.data.category !== undefined) qr.category = parse.data.category;
    if (parse.data.attachment !== undefined) {
      qr.attachment = parse.data.attachment ? { ...parse.data.attachment } : undefined;
    }
    qr.updatedAt = new Date().toISOString();

    saveQuickRepliesToDisk(tenantId, list);
    return reply.send({ success: true, message: "Respuesta rápida actualizada con éxito", data: qr });
  });

  // 4.4 Eliminar respuesta rápida
  fastify.delete("/messages/quick-replies/:id", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };

    const list = loadQuickRepliesFromDisk(tenantId);
    const index = list.findIndex(q => q.id === id);
    if (index === -1) {
      return reply.status(404).send({ success: false, message: "Respuesta rápida no encontrada" });
    }

    const deleted = list.splice(index, 1)[0];
    saveQuickRepliesToDisk(tenantId, list);
    return reply.send({ success: true, message: `Respuesta rápida /${deleted.shortcut} eliminada`, data: deleted });
  });

  // 5. Listar conversaciones
  fastify.get("/messages/conversations", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const query = request.query as { category?: string; q?: string; includeArchived?: string; userId?: string; currentUserId?: string } | undefined;
    const currentUserId = query?.userId || query?.currentUserId || (request.headers["x-user-id"] as string);
    let list = loadConversationsFromDisk(tenantId);

    // Enriquecer avatares con fotos de perfil actualizadas del sistema (usuarios y clientes)
    list = enrichConversationAvatars(tenantId, list);

    const uId = currentUserId ? String(currentUserId).trim() : "";
    let systemUsers: any[] = [];
    try {
      const uPath = path.resolve(process.cwd(), "data", "users.json");
      if (fs.existsSync(uPath)) systemUsers = JSON.parse(fs.readFileSync(uPath, "utf-8"));
    } catch {}

    // FILTRO DE PRIVACIDAD CRÍTICO:
    // Los chats de 'personal' (1-a-1 entre colaboradores) SOLO deben ser visibles para sus participantes (creador y contacto destinatario).
    // Si otro usuario no es participante, no debe ver la conversación en su lista bajo ningún concepto.
    list = list.filter(c => {
      const isPersonal = c.type === "personal" || (c.tags && c.tags.includes("personal"));
      if (!isPersonal) return true; // Chats con clientes son visibles para los operadores del sistema

      // Si no hay usuario logueado en la petición, no exponer conversaciones privadas de personal
      if (!uId) return false;

      const cContact = c.contactId !== undefined && c.contactId !== null ? String(c.contactId).trim() : "";
      const cCreator = c.creatorId !== undefined && c.creatorId !== null ? String(c.creatorId).trim() : "";
      const participants = Array.isArray(c.participants) ? c.participants.map(p => String(p).trim()) : [];

      // No mostrar chat consigo mismo
      if (cContact === uId && (!cCreator || cCreator === uId)) {
        return false;
      }

      // Debe ser el creador, el contacto destinatario, o estar en la lista explícita de participantes
      const isParticipant =
        cContact === uId ||
        cCreator === uId ||
        participants.includes(uId);

      return isParticipant;
    });

    // Adaptar perspectiva de conversaciones de personal según el usuario logueado
    if (uId) {
      list = list.map(c => {
        const isPersonal = c.type === "personal" || (c.tags && c.tags.includes("personal"));
        if (isPersonal) {
          const cContact = c.contactId !== undefined && c.contactId !== null ? String(c.contactId).trim() : "";
          const cCreator = c.creatorId !== undefined && c.creatorId !== null ? String(c.creatorId).trim() : "";
          const userUnread = (c.unreadCounts && c.unreadCounts[uId] !== undefined)
            ? c.unreadCounts[uId]
            : (c.unreadCount || 0);

          // Si yo soy el contactId de este chat de personal, la contraparte que veo es el creador
          if (cContact === uId && cCreator && cCreator !== uId) {
            const partner = systemUsers.find(u => String(u.id) === cCreator);
            return {
              ...c,
              name: partner ? partner.name : (c.creatorName || "Colaborador"),
              avatar: partner ? (partner.avatar || partner.avatarUrl) : (c.creatorAvatar || c.avatar),
              planOrRole: partner ? (partner.roleName || partner.role) : (c.creatorRole || "Personal"),
              phone: partner ? (partner.phone || partner.email) : (c.creatorPhone || c.creatorEmail || c.phone),
              email: partner ? partner.email : (c.creatorEmail || c.email),
              contactId: cCreator,
              unreadCount: userUnread
            };
          }
          // Si yo soy el creador, la contraparte que veo es el contactId
          if (cCreator === uId && cContact && cContact !== uId) {
            const partner = systemUsers.find(u => String(u.id) === cContact);
            if (partner) {
              return {
                ...c,
                name: partner.name || c.name,
                avatar: partner.avatar || partner.avatarUrl || c.avatar,
                planOrRole: partner.roleName || partner.role || c.planOrRole || "Personal",
                phone: partner.phone || partner.email || c.phone,
                email: partner.email || c.email,
                unreadCount: userUnread
              };
            }
          }
          return {
            ...c,
            unreadCount: userUnread
          };
        }
        return c;
      });
    }

    // Filtro por archivados o categoría/tipo
    const targetFilter = (query?.category || (query as any)?.type || "").trim().toLowerCase();
    const isArchivedFilter = targetFilter === "archived";
    if (isArchivedFilter) {
      list = list.filter(c => c.isArchived === true);
    } else {
      // Por defecto no mostrar archivados a menos que se especifique
      if (query?.includeArchived !== "true") {
        list = list.filter(c => !c.isArchived);
      }

      if (targetFilter && targetFilter !== "all") {
        list = list.filter(c => 
          (c.tags && c.tags.some(t => t.toLowerCase() === targetFilter)) ||
          (c.type && c.type.toLowerCase() === targetFilter)
        );
      }
    }

    // Búsqueda por texto (nombre, teléfono, mensaje)
    if (query?.q && query.q.trim()) {
      const term = query.q.toLowerCase().trim();
      list = list.filter(c => 
        c.name.toLowerCase().includes(term) ||
        c.phone.toLowerCase().includes(term) ||
        (c.lastMessage && c.lastMessage.toLowerCase().includes(term)) ||
        (c.planOrRole && c.planOrRole.toLowerCase().includes(term))
      );
    }

    // Ordenar: primero los fijados (isPinned: true) por pinnedAt o actividad, luego los demás por última actividad (updatedAt / lastMessageAt)
    list.sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      const timeA = new Date(a.lastMessageAt || a.updatedAt || a.createdAt || 0).getTime();
      const timeB = new Date(b.lastMessageAt || b.updatedAt || b.createdAt || 0).getTime();
      return timeB - timeA;
    });

    // Devolver lista ligera sin los mensajes internos completos para máxima velocidad en móviles
    const lightList = list.map(c => ({
      ...c,
      messages: [],
      messageCount: Array.isArray(c.messages) ? c.messages.length : 0,
    }));

    return reply.send({ success: true, tenantId, count: lightList.length, data: lightList });
  });

  // 6. Obtener una conversación específica con historial paginado
  fastify.get("/messages/conversations/:id", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const query = (request.query as { limit?: string; before?: string; all?: string; userId?: string; currentUserId?: string }) || {};

    const list = loadConversationsFromDisk(tenantId);
    let conv = list.find(c => c.id === id);
    if (!conv) {
      return reply.status(404).send({ success: false, message: "Conversación no encontrada" });
    }

    // Enriquecer avatar si el usuario o cliente actualizó su foto de perfil
    const enrichedList = enrichConversationAvatars(tenantId, [conv]);
    conv = enrichedList[0] || conv;

    const currentUserId = query.userId || query.currentUserId || (request.headers["x-user-id"] as string);
    const uId = currentUserId ? String(currentUserId).trim() : "";
    const isPersonal = conv.type === "personal" || (conv.tags && conv.tags.includes("personal"));

    if (isPersonal) {
      const cContact = conv.contactId !== undefined && conv.contactId !== null ? String(conv.contactId).trim() : "";
      const cCreator = conv.creatorId !== undefined && conv.creatorId !== null ? String(conv.creatorId).trim() : "";
      const participants = Array.isArray(conv.participants) ? conv.participants.map(p => String(p).trim()) : [];

      if (uId && cContact !== uId && cCreator !== uId && !participants.includes(uId)) {
        return reply.status(403).send({ success: false, message: "No tienes permiso para ver esta conversación privada" });
      }

      if (uId && cContact === uId && cCreator && cCreator !== uId) {
        let systemUsers: any[] = [];
        try {
          const uPath = path.resolve(process.cwd(), "data", "users.json");
          if (fs.existsSync(uPath)) systemUsers = JSON.parse(fs.readFileSync(uPath, "utf-8"));
        } catch {}
        const partner = systemUsers.find(u => String(u.id) === cCreator);
        conv = {
          ...conv,
          name: partner ? partner.name : (conv.creatorName || "Colaborador"),
          avatar: partner ? (partner.avatar || partner.avatarUrl) : (conv.creatorAvatar || conv.avatar),
          planOrRole: partner ? (partner.roleName || partner.role) : (conv.creatorRole || "Personal"),
          phone: partner ? (partner.phone || partner.email) : (conv.creatorPhone || conv.creatorEmail || conv.phone),
          email: partner ? partner.email : (conv.creatorEmail || conv.email),
          contactId: cCreator
        };
      }
    }

    // Marcar como leída para este usuario
    if (isPersonal && uId) {
      if (!conv.unreadCounts) conv.unreadCounts = {};
      conv.unreadCounts[uId] = 0;
      conv.unreadCount = Object.values(conv.unreadCounts).reduce((a, b) => a + b, 0);
    } else {
      conv.unreadCount = 0;
      if (conv.unreadCounts) conv.unreadCounts = {};
    }
    saveConversationsToDisk(tenantId, list);

    const totalMessages = conv.messages.length;
    // Si no se pide all=true, por defecto paginamos a 35 mensajes para máxima fluidez
    const limitNum = query.limit ? parseInt(query.limit, 10) : (query.all === "true" ? 0 : 35);

    let messagesToReturn = conv.messages;
    let hasMore = false;

    if (limitNum > 0 && totalMessages > limitNum) {
      if (query.before) {
        const idx = conv.messages.findIndex(m => m.id === query.before);
        if (idx > 0) {
          const startIdx = Math.max(0, idx - limitNum);
          messagesToReturn = conv.messages.slice(startIdx, idx);
          hasMore = startIdx > 0;
        } else {
          messagesToReturn = [];
          hasMore = false;
        }
      } else {
        const startIdx = Math.max(0, totalMessages - limitNum);
        messagesToReturn = conv.messages.slice(startIdx);
        hasMore = startIdx > 0;
      }
    }

    return reply.send({
      success: true,
      data: {
        ...conv,
        messages: messagesToReturn,
        totalMessages,
        hasMore
      }
    });
  });

  // 6.1 Obtener exclusivamente la lista de mensajes de una conversación (sync / polling / paginación)
  fastify.get("/messages/conversations/:id/messages", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const query = (request.query as { limit?: string; before?: string; all?: string; userId?: string; currentUserId?: string }) || {};

    const list = loadConversationsFromDisk(tenantId);
    let conv = list.find(c => c.id === id);
    if (!conv) {
      return reply.send({ success: false, data: [], totalMessages: 0, hasMore: false, message: "Conversación no encontrada" });
    }

    const currentUserId = query.userId || query.currentUserId || (request.headers["x-user-id"] as string);
    const uId = currentUserId ? String(currentUserId).trim() : "";
    const isPersonal = conv.type === "personal" || (conv.tags && conv.tags.includes("personal"));
    if (isPersonal && uId) {
      const cContact = conv.contactId !== undefined && conv.contactId !== null ? String(conv.contactId).trim() : "";
      const cCreator = conv.creatorId !== undefined && conv.creatorId !== null ? String(conv.creatorId).trim() : "";
      const participants = Array.isArray(conv.participants) ? conv.participants.map(p => String(p).trim()) : [];
      if (cContact !== uId && cCreator !== uId && !participants.includes(uId)) {
        return reply.status(403).send({ success: false, data: [], message: "No tienes permiso para ver estos mensajes" });
      }
    }

    const totalMessages = conv.messages.length;
    const limitNum = query.limit ? parseInt(query.limit, 10) : (query.all === "true" ? 0 : 50);

    let messagesToReturn = conv.messages;
    let hasMore = false;

    if (limitNum > 0 && totalMessages > limitNum) {
      if (query.before) {
        const idx = conv.messages.findIndex(m => m.id === query.before);
        if (idx > 0) {
          const startIdx = Math.max(0, idx - limitNum);
          messagesToReturn = conv.messages.slice(startIdx, idx);
          hasMore = startIdx > 0;
        } else {
          messagesToReturn = [];
          hasMore = false;
        }
      } else {
        const startIdx = Math.max(0, totalMessages - limitNum);
        messagesToReturn = conv.messages.slice(startIdx);
        hasMore = startIdx > 0;
      }
    }

    return reply.send({
      success: true,
      data: messagesToReturn,
      totalMessages,
      hasMore
    });
  });

  // 7. Enviar mensaje a una conversación
  fastify.post("/messages/conversations/:id/messages", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const parse = sendMessageSchema.safeParse(request.body);
    if (!parse.success) {
      return reply.status(400).send({ success: false, errors: parse.error.format() });
    }

    const list = loadConversationsFromDisk(tenantId);
    const conv = list.find(c => c.id === id);
    if (!conv) {
      return reply.status(404).send({ success: false, message: "Conversación no encontrada" });
    }

    const now = new Date();
    const timeFormatted = getFormattedTime(now);

    const attachment = parse.data.attachment;
    let fallbackText = parse.data.text || "";
    if (!fallbackText && attachment) {
      if (attachment.type === 'audio') fallbackText = `Nota de voz (${attachment.duration || '0:05'})`;
      else if (attachment.type === 'image') fallbackText = 'Foto enviada';
      else if (attachment.type === 'video') fallbackText = `Video enviado (${attachment.duration || 'Video'})`;
      else if (attachment.type === 'location') fallbackText = attachment.isLive ? 'Ubicación en tiempo real' : 'Ubicación enviada';
      else fallbackText = attachment.name || 'Archivo adjunto';
    }

    const sender = parse.data.sender || "agent";
    const senderName = parse.data.senderName || (sender === "client" ? (conv.name || "Cliente") : "Operador TurboNetwork");

    const newMsg: MessageItem = {
      id: "m-" + Date.now(),
      sender,
      senderId: parse.data.senderId,
      senderName,
      senderAvatar: parse.data.senderAvatar,
      text: fallbackText,
      timestamp: now.toISOString(),
      timeFormatted,
      status: sender === "client" ? "delivered" : "read",
      replyTo: parse.data.replyTo,
      attachment,
    };

    conv.messages.push(newMsg);
    const isPersonalChat = conv.type === "personal" || (conv.tags && conv.tags.includes("personal"));
    const senderIdStr = parse.data.senderId ? String(parse.data.senderId).trim() : "";
    const creatorIdStr = conv.creatorId !== undefined && conv.creatorId !== null ? String(conv.creatorId).trim() : "";
    const contactIdStr = conv.contactId !== undefined && conv.contactId !== null ? String(conv.contactId).trim() : "";

    const recipientId = isPersonalChat
      ? (senderIdStr && senderIdStr === creatorIdStr ? conv.contactId : (senderIdStr && senderIdStr === contactIdStr ? conv.creatorId : (conv.contactId || conv.creatorId)))
      : conv.contactId;
    const recKey = recipientId !== undefined && recipientId !== null ? String(recipientId).trim() : "";

    if (isPersonalChat) {
      if (!conv.unreadCounts) conv.unreadCounts = {};
      if (recKey) {
        conv.unreadCounts[recKey] = (conv.unreadCounts[recKey] || 0) + 1;
      }
      if (senderIdStr) {
        conv.unreadCounts[senderIdStr] = 0;
      }
      conv.unreadCount = recKey ? (conv.unreadCounts[recKey] || 1) : (conv.unreadCount || 0) + 1;
    } else if (sender === "client") {
      conv.unreadCount = (conv.unreadCount || 0) + 1;
    }
    conv.lastMessage = fallbackText;
    conv.lastMessageTime = timeFormatted;
    conv.lastMessageDate = now.toISOString().split("T")[0];
    conv.lastMessageAt = now.toISOString();
    conv.updatedAt = now.toISOString();

    // Mover la conversación al inicio respetando chats fijados
    list.sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      const timeA = new Date(a.lastMessageAt || a.updatedAt || a.createdAt || 0).getTime();
      const timeB = new Date(b.lastMessageAt || b.updatedAt || b.createdAt || 0).getTime();
      return timeB - timeA;
    });

    saveConversationsToDisk(tenantId, list);

    const participants = isPersonalChat
      ? Array.from(new Set([String(conv.creatorId || ''), String(conv.contactId || ''), ...(conv.participants ? conv.participants.map(String) : [])].filter(Boolean)))
      : undefined;

    broadcastMessageEvent({
      type: "new_message",
      tenantId,
      conversationId: id,
      message: newMsg,
      senderId: newMsg.senderId,
      senderName: newMsg.senderName,
      recipientId,
      isPersonal: isPersonalChat,
      targetUserIds: participants,
      unreadCount: isPersonalChat && recKey ? conv.unreadCounts?.[recKey] : conv.unreadCount,
      unreadCounts: conv.unreadCounts,
      lastMessage: conv.lastMessage,
      lastMessageTime: conv.lastMessageTime
    });

    // Si el remitente es un operador y el chat tiene teléfono/handle real, despachar por Octuvia (todos los canales) o WhatsApp
    const rawBody = (request.body as any) || {};
    if (sender === "agent" && conv.phone && !conv.phone.includes("(Interno)")) {
      const octChannel = String(rawBody.channel || "whatsapp").toLowerCase();
      const octCfg = await getOctuviaConfig(tenantId).catch(() => null);
      const octAccId = octCfg ? resolveOctuviaAccountIdForChannel(octCfg, octChannel) : "";

      if (octCfg?.enabled && octAccId && (rawBody.template || rawBody.interactive || rawBody.location || rawBody.contacts || octChannel !== "whatsapp")) {
        const octClient = await getOctuviaClient(tenantId);
        const toTarget = octChannel === "whatsapp" ? normalizeChannelHandle("whatsapp", conv.phone) : conv.phone;
        const msgType = rawBody.template
          ? "template"
          : rawBody.interactive
          ? "interactive"
          : rawBody.location
          ? "location"
          : Array.isArray(rawBody.contacts) && rawBody.contacts.length > 0
          ? "contacts"
          : "text";
        const payload: any = {
          account_id: octAccId,
          to: toTarget,
          type: msgType,
          ...(rawBody.tag === "human_agent" ? { tag: "human_agent" } : {}),
        };
        if (msgType === "template") payload.template = rawBody.template;
        else if (msgType === "interactive") payload.interactive = rawBody.interactive;
        else if (msgType === "location") payload.location = rawBody.location;
        else if (msgType === "contacts") payload.contacts = rawBody.contacts;
        else payload.text = { body: fallbackText };

        octClient.sendMessage(payload).catch((octErr: any) => {
          console.warn("[/messages -> Octuvia] Aviso despachando mensaje:", octErr?.message);
        });
      } else {
        WhatsAppService.sendMessage(tenantId, {
          to: conv.phone,
          text: fallbackText,
          attachmentUrl: attachment?.url,
          attachmentType: attachment?.type as any,
        }).catch((waErr) => {
          console.warn("Aviso al reenviar mensaje de operador a WhatsApp:", waErr?.message);
        });
      }
    }

    return reply.status(201).send({ success: true, message: "Mensaje enviado", data: newMsg });
  });

  // 7.00 Envío directo multicanal Octuvia (/api/message y /api/messages/send)
  const handleDirectOctuviaSend = async (request: any, reply: any) => {
    try {
      const tenantId = resolveTenantId(request);
      const b = (request.body as any) || {};
      const channel = String(b.channel || b.platform || "whatsapp").toLowerCase();
      const cfg = await getOctuviaConfig(tenantId);
      const accountId = String(b.account_id || "").trim() || resolveOctuviaAccountIdForChannel(cfg, channel);

      if (!cfg.apiKey) {
        return reply.status(400).send({
          success: false,
          message: "Octuvia API Key no configurada. Configúrala en Conexiones → Octuvia Omnicanal.",
        });
      }
      if (!accountId && !b.conversation_id) {
        return reply.status(400).send({
          success: false,
          message: `No hay cuenta de Octuvia configurada para el canal ${channel}.`,
        });
      }

      const client = await getOctuviaClient(tenantId);
      const idemKey = (request.headers["idempotency-key"] as string | undefined) || undefined;
      const msgType =
        b.type ||
        (b.template
          ? "template"
          : b.interactive
          ? "interactive"
          : b.location
          ? "location"
          : Array.isArray(b.contacts) && b.contacts.length > 0
          ? "contacts"
          : "text");

      const basePayload: any = {
        type: msgType,
        ...(b.reply_to ? { reply_to: b.reply_to } : {}),
        ...(b.tag === "human_agent" ? { tag: "human_agent" } : {}),
        ...(b.metadata ? { metadata: b.metadata } : {}),
      };

      if (msgType === "text") {
        basePayload.text = typeof b.text === "object" ? b.text : { body: String(b.text || b.body || "") };
      } else if (msgType === "template") {
        basePayload.template = b.template;
      } else if (msgType === "interactive") {
        basePayload.interactive = b.interactive;
      } else if (msgType === "location") {
        basePayload.location = b.location;
      } else if (msgType === "contacts") {
        basePayload.contacts = b.contacts;
      } else if (["image", "video", "audio", "document", "sticker"].includes(msgType)) {
        basePayload[msgType] = b[msgType] || { url: b.url || b.media_url, caption: b.caption };
      }

      const res = b.conversation_id
        ? await client.sendConversationMessage(String(b.conversation_id), basePayload, idemKey)
        : await client.sendMessage(
            {
              account_id: accountId,
              to: channel === "whatsapp" ? normalizeChannelHandle("whatsapp", String(b.to || "")) : String(b.to || ""),
              ...basePayload,
            },
            idemKey
          );

      return reply.status(202).send({ success: true, data: res });
    } catch (err: any) {
      return reply.status(err?.statusCode || 400).send({
        success: false,
        message: err?.message || "Error enviando mensaje por Octuvia",
        code: err?.code,
      });
    }
  };

  fastify.post("/message", handleDirectOctuviaSend);
  fastify.post("/messages/send", handleDirectOctuviaSend);

  // 7.01 Marcar conversación como leída
  fastify.post("/messages/conversations/:id/read", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const query = request.query as { userId?: string; currentUserId?: string } | undefined;
    const body = (request.body || {}) as { userId?: string; currentUserId?: string };
    const readerId = body.userId || body.currentUserId || query?.userId || query?.currentUserId || (request.headers["x-user-id"] as string);
    const readerIdStr = readerId ? String(readerId).trim() : "";

    const list = loadConversationsFromDisk(tenantId);
    const conv = list.find(c => c.id === id);
    if (!conv) {
      return reply.status(404).send({ success: false, message: "Conversación no encontrada" });
    }

    const isPersonal = conv.type === "personal" || (conv.tags && conv.tags.includes("personal"));
    if (isPersonal && readerIdStr) {
      if (!conv.unreadCounts) conv.unreadCounts = {};
      conv.unreadCounts[readerIdStr] = 0;
      conv.unreadCount = Object.values(conv.unreadCounts).reduce((a, b) => a + b, 0);
    } else {
      conv.unreadCount = 0;
      if (conv.unreadCounts) conv.unreadCounts = {};
    }
    saveConversationsToDisk(tenantId, list);

    broadcastMessageEvent({
      type: "conversation_read",
      tenantId,
      conversationId: id,
      userId: readerIdStr || undefined,
      unreadCount: 0
    });

    return reply.send({ success: true, message: "Conversación marcada como leída" });
  });

  // 7.02 Simular mensaje entrante de cliente / técnico (Webhook / Demo / Prueba)
  fastify.post("/messages/conversations/:id/incoming", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const body = (request.body || {}) as { text?: string; senderName?: string; senderId?: string | number; senderAvatar?: string; attachment?: any };

    const list = loadConversationsFromDisk(tenantId);
    const conv = list.find(c => c.id === id);
    if (!conv) {
      return reply.status(404).send({ success: false, message: "Conversación no encontrada" });
    }

    const now = new Date();
    const timeFormatted = getFormattedTime(now);
    const text = body.text || "Hola, quisiera consultar sobre el estado de mi conexión y velocidad.";
    const senderName = body.senderName || conv.name || "Cliente";

    const newMsg: MessageItem = {
      id: "m-" + Date.now(),
      sender: "client",
      senderId: body.senderId,
      senderName,
      senderAvatar: body.senderAvatar,
      text,
      timestamp: now.toISOString(),
      timeFormatted,
      status: "delivered",
      attachment: body.attachment,
    };

    conv.messages.push(newMsg);
    const isPersonalChat = conv.type === "personal" || (conv.tags && conv.tags.includes("personal"));
    const senderIdStr = body.senderId ? String(body.senderId).trim() : "";
    const creatorIdStr = conv.creatorId !== undefined && conv.creatorId !== null ? String(conv.creatorId).trim() : "";
    const contactIdStr = conv.contactId !== undefined && conv.contactId !== null ? String(conv.contactId).trim() : "";

    const recipientId = isPersonalChat
      ? (senderIdStr && senderIdStr === creatorIdStr ? conv.contactId : (senderIdStr && senderIdStr === contactIdStr ? conv.creatorId : (conv.contactId || conv.creatorId)))
      : conv.contactId;
    const recKey = recipientId !== undefined && recipientId !== null ? String(recipientId).trim() : "";

    if (isPersonalChat) {
      if (!conv.unreadCounts) conv.unreadCounts = {};
      if (recKey) {
        conv.unreadCounts[recKey] = (conv.unreadCounts[recKey] || 0) + 1;
      }
      conv.unreadCount = recKey ? (conv.unreadCounts[recKey] || 1) : (conv.unreadCount || 0) + 1;
    } else {
      conv.unreadCount = (conv.unreadCount || 0) + 1;
    }
    conv.lastMessage = text;
    conv.lastMessageTime = timeFormatted;
    conv.lastMessageDate = now.toISOString().split("T")[0];
    conv.lastMessageAt = now.toISOString();
    conv.updatedAt = now.toISOString();

    list.sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      const timeA = new Date(a.lastMessageAt || a.updatedAt || a.createdAt || 0).getTime();
      const timeB = new Date(b.lastMessageAt || b.updatedAt || b.createdAt || 0).getTime();
      return timeB - timeA;
    });

    saveConversationsToDisk(tenantId, list);

    const participants = isPersonalChat
      ? Array.from(new Set([String(conv.creatorId || ''), String(conv.contactId || ''), ...(conv.participants ? conv.participants.map(String) : [])].filter(Boolean)))
      : undefined;

    broadcastMessageEvent({
      type: "new_message",
      tenantId,
      conversationId: id,
      message: newMsg,
      senderId: newMsg.senderId,
      senderName: newMsg.senderName,
      recipientId,
      isPersonal: isPersonalChat,
      targetUserIds: participants,
      unreadCount: isPersonalChat && recKey ? conv.unreadCounts?.[recKey] : conv.unreadCount,
      unreadCounts: conv.unreadCounts,
      lastMessage: conv.lastMessage,
      lastMessageTime: conv.lastMessageTime
    });

    return reply.status(201).send({ success: true, message: "Mensaje entrante simulado", data: newMsg });
  });

  // 7.03 Fijar / Desfijar Conversación (hasta 25 chats fijados)
  fastify.post("/messages/conversations/:id/pin", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const body = (request.body as { pinned?: boolean }) || {};

    const list = loadConversationsFromDisk(tenantId);
    const conv = list.find(c => c.id === id);
    if (!conv) {
      return reply.status(404).send({ success: false, message: "Conversación no encontrada" });
    }

    const targetPinned = typeof body.pinned === "boolean" ? body.pinned : !conv.isPinned;

    if (targetPinned) {
      const currentPinnedCount = list.filter(c => c.isPinned && c.id !== id).length;
      if (currentPinnedCount >= 25) {
        return reply.status(400).send({
          success: false,
          message: "Límite alcanzado: solo puedes fijar hasta 25 chats principales",
          pinnedCount: currentPinnedCount
        });
      }
      conv.isPinned = true;
      conv.pinnedAt = new Date().toISOString();
    } else {
      conv.isPinned = false;
      delete conv.pinnedAt;
    }

    conv.updatedAt = new Date().toISOString();

    list.sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      const timeA = new Date(a.lastMessageAt || a.updatedAt || a.createdAt || 0).getTime();
      const timeB = new Date(b.lastMessageAt || b.updatedAt || b.createdAt || 0).getTime();
      return timeB - timeA;
    });

    saveConversationsToDisk(tenantId, list);

    broadcastMessageEvent({
      type: "conversation_pinned",
      tenantId,
      conversationId: id,
      isPinned: conv.isPinned,
      pinnedAt: conv.pinnedAt
    });

    return reply.send({
      success: true,
      message: conv.isPinned ? "Chat fijado al inicio (máximo 25)" : "Chat desfijado",
      isPinned: conv.isPinned,
      data: conv
    });
  });

  // 7.1. Reaccionar a un mensaje
  fastify.post("/messages/conversations/:id/messages/:msgId/reaction", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id, msgId } = request.params as { id: string; msgId: string };
    const { emoji } = (request.body as { emoji: string }) || {};
    if (!emoji) {
      return reply.status(400).send({ success: false, message: "Emoji requerido" });
    }

    const list = loadConversationsFromDisk(tenantId);
    const conv = list.find(c => c.id === id);
    if (!conv) {
      return reply.status(404).send({ success: false, message: "Conversación no encontrada" });
    }

    const msg = conv.messages.find(m => m.id === msgId);
    if (!msg) {
      return reply.status(404).send({ success: false, message: "Mensaje no encontrado" });
    }

    if (!msg.reactions) msg.reactions = {};
    const userKey = "agent";
    const currentList = msg.reactions[emoji] || [];

    if (currentList.includes(userKey)) {
      msg.reactions[emoji] = currentList.filter(u => u !== userKey);
      if (msg.reactions[emoji].length === 0) {
        delete msg.reactions[emoji];
      }
    } else {
      msg.reactions[emoji] = [...currentList, userKey];
    }

    conv.updatedAt = new Date().toISOString();
    saveConversationsToDisk(tenantId, list);

    return reply.send({ success: true, reactions: msg.reactions, message: "Reacción guardada" });
  });

  // 7.2. Fijar / Desfijar mensaje
  fastify.post("/messages/conversations/:id/messages/:msgId/pin", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id, msgId } = request.params as { id: string; msgId: string };
    const body = (request.body as { pinned?: boolean }) || {};

    const list = loadConversationsFromDisk(tenantId);
    const conv = list.find(c => c.id === id);
    if (!conv) {
      return reply.status(404).send({ success: false, message: "Conversación no encontrada" });
    }

    const msg = conv.messages.find(m => m.id === msgId);
    if (!msg) {
      return reply.status(404).send({ success: false, message: "Mensaje no encontrado" });
    }

    const isPinned = typeof body.pinned === "boolean" ? body.pinned : !msg.isPinned;
    if (isPinned) {
      conv.messages.forEach(m => (m.isPinned = false));
      msg.isPinned = true;
      conv.pinnedMessageId = msg.id;
    } else {
      msg.isPinned = false;
      if (conv.pinnedMessageId === msgId) {
        delete conv.pinnedMessageId;
      }
    }

    conv.updatedAt = new Date().toISOString();
    saveConversationsToDisk(tenantId, list);

    return reply.send({ success: true, isPinned, pinnedMessageId: conv.pinnedMessageId, message: isPinned ? "Mensaje fijado" : "Mensaje desfijado" });
  });

  // 7.3. Destacar / Quitar destacado a un mensaje
  fastify.post("/messages/conversations/:id/messages/:msgId/star", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id, msgId } = request.params as { id: string; msgId: string };
    const body = (request.body as { starred?: boolean }) || {};

    const list = loadConversationsFromDisk(tenantId);
    const conv = list.find(c => c.id === id);
    if (!conv) {
      return reply.status(404).send({ success: false, message: "Conversación no encontrada" });
    }

    const msg = conv.messages.find(m => m.id === msgId);
    if (!msg) {
      return reply.status(404).send({ success: false, message: "Mensaje no encontrado" });
    }

    const isStarred = typeof body.starred === "boolean" ? body.starred : !msg.isStarred;
    msg.isStarred = isStarred;

    conv.updatedAt = new Date().toISOString();
    saveConversationsToDisk(tenantId, list);

    return reply.send({ success: true, isStarred, message: isStarred ? "Mensaje destacado" : "Destacado eliminado" });
  });

  // 7.3.1. Actualizar o editar una tarea dentro de una conversación
  fastify.put("/messages/conversations/:id/messages/:msgId/task", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id, msgId } = request.params as { id: string; msgId: string };
    const taskUpdates = (request.body as Partial<TaskItem>) || {};

    const list = loadConversationsFromDisk(tenantId);
    const conv = list.find(c => c.id === id);
    if (!conv) {
      return reply.status(404).send({ success: false, message: "Conversación no encontrada" });
    }

    const msg = conv.messages.find(m => m.id === msgId);
    if (!msg) {
      return reply.status(404).send({ success: false, message: "Mensaje no encontrado" });
    }

    if (!msg.attachment || msg.attachment.type !== "task") {
      msg.attachment = { type: "task" };
    }

    const existingTask: TaskItem = msg.attachment.task || {
      id: "task-" + Date.now(),
      title: "Tarea",
      priority: "medium",
      status: "pending",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const updatedTask: TaskItem = {
      ...existingTask,
      ...taskUpdates,
      updatedAt: new Date().toISOString()
    };

    msg.attachment.task = updatedTask;
    conv.updatedAt = new Date().toISOString();
    saveConversationsToDisk(tenantId, list);

    broadcastMessageEvent({
      type: "task_updated",
      tenantId,
      conversationId: id,
      messageId: msgId,
      task: updatedTask
    });

    return reply.send({ success: true, task: updatedTask, message: "Tarea actualizada correctamente" });
  });

  // 7.4. Eliminar mensaje (Para todos o Para mí)
  fastify.delete("/messages/conversations/:id/messages/:msgId", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id, msgId } = request.params as { id: string; msgId: string };
    const query = request.query as { mode?: "everyone" | "me" };
    const mode = query?.mode || "everyone";

    const list = loadConversationsFromDisk(tenantId);
    const conv = list.find(c => c.id === id);
    if (!conv) {
      return reply.status(404).send({ success: false, message: "Conversación no encontrada" });
    }

    const msgIndex = conv.messages.findIndex(m => m.id === msgId);
    if (msgIndex === -1) {
      return reply.status(404).send({ success: false, message: "Mensaje no encontrado" });
    }

    if (mode === "everyone") {
      conv.messages[msgIndex].isDeletedForEveryone = true;
      conv.messages[msgIndex].text = "Este mensaje fue eliminado";
      delete conv.messages[msgIndex].attachment;
      delete conv.messages[msgIndex].reactions;
      conv.messages[msgIndex].isPinned = false;
      if (conv.pinnedMessageId === msgId) delete conv.pinnedMessageId;
    } else {
      conv.messages.splice(msgIndex, 1);
      if (conv.pinnedMessageId === msgId) delete conv.pinnedMessageId;
    }

    if (conv.messages.length > 0) {
      const last = conv.messages[conv.messages.length - 1];
      conv.lastMessage = last.text;
      conv.lastMessageTime = last.timeFormatted;
    } else {
      conv.lastMessage = "Sin mensajes";
    }

    conv.updatedAt = new Date().toISOString();
    saveConversationsToDisk(tenantId, list);

    return reply.send({ success: true, message: mode === "everyone" ? "Mensaje eliminado para todos" : "Mensaje eliminado para ti", mode });
  });

  // 7.5. Acciones por lote sobre mensajes seleccionados
  fastify.post("/messages/conversations/:id/messages/batch-action", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const { action, messageIds, mode } = (request.body as { action: "delete" | "star" | "unstar"; messageIds: string[]; mode?: "everyone" | "me" }) || {};

    if (!Array.isArray(messageIds) || messageIds.length === 0) {
      return reply.status(400).send({ success: false, message: "No se seleccionaron mensajes" });
    }

    const list = loadConversationsFromDisk(tenantId);
    const conv = list.find(c => c.id === id);
    if (!conv) {
      return reply.status(404).send({ success: false, message: "Conversación no encontrada" });
    }

    const idSet = new Set(messageIds);

    if (action === "star" || action === "unstar") {
      const starVal = action === "star";
      conv.messages.forEach(m => {
        if (idSet.has(m.id)) m.isStarred = starVal;
      });
    } else if (action === "delete") {
      const deleteMode = mode || "everyone";
      if (deleteMode === "everyone") {
        conv.messages.forEach(m => {
          if (idSet.has(m.id)) {
            m.isDeletedForEveryone = true;
            m.text = "Este mensaje fue eliminado";
            delete m.attachment;
            delete m.reactions;
            m.isPinned = false;
            if (conv.pinnedMessageId === m.id) delete conv.pinnedMessageId;
          }
        });
      } else {
        conv.messages = conv.messages.filter(m => !idSet.has(m.id));
        if (conv.pinnedMessageId && idSet.has(conv.pinnedMessageId)) {
          delete conv.pinnedMessageId;
        }
      }
    }

    if (conv.messages.length > 0) {
      const last = conv.messages[conv.messages.length - 1];
      conv.lastMessage = last.text;
      conv.lastMessageTime = last.timeFormatted;
    } else {
      conv.lastMessage = "Sin mensajes";
    }

    conv.updatedAt = new Date().toISOString();
    saveConversationsToDisk(tenantId, list);

    return reply.send({ success: true, message: `Acción '${action}' aplicada a ${messageIds.length} mensajes` });
  });

  // 7.6. Reenviar mensajes seleccionados a otras conversaciones
  fastify.post("/messages/conversations/forward", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body =
      (request.body as {
        targetConversationIds: string[];
        messages?: any[];
        messageIds?: string[];
        senderId?: string | number;
        senderName?: string;
        senderAvatar?: string;
      }) || {};
    const { targetConversationIds } = body;

    const list = loadConversationsFromDisk(tenantId);
    let forwardItems = Array.isArray(body.messages) ? [...body.messages] : [];

    if (forwardItems.length === 0 && Array.isArray(body.messageIds)) {
      const idSet = new Set(body.messageIds);
      for (const conv of list) {
        for (const m of conv.messages) {
          if (idSet.has(m.id)) {
            forwardItems.push(m);
          }
        }
      }
    }

    if (!Array.isArray(targetConversationIds) || targetConversationIds.length === 0) {
      return reply.status(400).send({ success: false, message: "Selecciona al menos un chat de destino" });
    }
    if (forwardItems.length === 0) {
      return reply.status(400).send({ success: false, message: "No hay mensajes para reenviar" });
    }

    const now = new Date();
    const timeFormatted = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    let sentCount = 0;
    for (const targetId of targetConversationIds) {
      const conv = list.find((c) => c.id === targetId);
      if (!conv) continue;

      for (const m of forwardItems) {
        const cleanTxt = m.text || "";
        const fwdMsg: MessageItem = {
          id: "m-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
          sender: "agent",
          senderId: body.senderId != null ? String(body.senderId) : undefined,
          senderName: body.senderName || "Operador TurboNetwork",
          senderAvatar: body.senderAvatar || undefined,
          text: cleanTxt,
          timestamp: now.toISOString(),
          timeFormatted,
          status: "read",
          forwarded: true,
          attachment: m.attachment ? JSON.parse(JSON.stringify(m.attachment)) : undefined,
        };
        conv.messages.push(fwdMsg);
        conv.lastMessage = cleanTxt || (fwdMsg.attachment ? "Archivo reenviado" : "Mensaje reenviado");
        conv.lastMessageTime = timeFormatted;
        conv.updatedAt = now.toISOString();
        sentCount++;
      }
    }

    saveConversationsToDisk(tenantId, list);
    return reply.send({ success: true, message: `Reenviado con éxito a ${targetConversationIds.length} chat(s)`, count: sentCount });
  });

  // 8. Crear nueva conversación
  fastify.post("/messages/conversations", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = request.body as any;
    const name = body.name || body.contactName;
    const type = body.type || body.contactType || "cliente";
    let phone = body.phone || body.contactPhone;
    if (!phone && type === "personal") {
      phone = body.email || `INT-${body.contactId || body.userId || Date.now().toString().slice(-4)}`;
    }

    if (!name) {
      return reply.status(400).send({ success: false, message: "Nombre del contacto es obligatorio" });
    }
    if (!phone && type !== "personal") {
      return reply.status(400).send({ success: false, message: "Teléfono del contacto es obligatorio" });
    }
    if (!phone) phone = "+51 (Interno)";

    const list = loadConversationsFromDisk(tenantId);
    const contactId = body.contactId || body.userId;
    const creatorId = body.creatorId || (request.headers["x-user-id"] as string);

    // Si es un chat de personal, verificar si ya existe un chat directo entre estos dos usuarios específicos
    if ((type === "personal" || (body.tags && body.tags.includes("personal"))) && contactId) {
      const targetId = String(contactId);
      const myId = creatorId ? String(creatorId) : "";
      const existing = list.find(c => {
        if (c.type !== "personal" && !(c.tags && c.tags.includes("personal"))) return false;
        const cContact = String(c.contactId || "");
        const cCreator = String(c.creatorId || "");
        if (myId && ((cContact === targetId && cCreator === myId) || (cContact === myId && cCreator === targetId))) {
          return true;
        }
        if (Array.isArray(c.participants) && myId && c.participants.map(String).includes(targetId) && c.participants.map(String).includes(myId)) {
          return true;
        }
        return false;
      });

      if (existing) {
        if (!existing.participants || existing.participants.length < 2) {
          existing.participants = [creatorId || 1, contactId].filter(Boolean);
        }
        if (!existing.creatorId && creatorId) existing.creatorId = creatorId;
        saveConversationsToDisk(tenantId, list);
        return reply.send({ success: true, message: "Chat existente recuperado", data: existing });
      }
    }

    const now = new Date();
    const newConv: Conversation = {
      id: "conv-" + Date.now(),
      type: type as ("cliente" | "personal"),
      contactId: contactId,
      name,
      phone,
      email: body.email,
      avatar: body.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(name)}`,
      status: "online",
      tags: body.tags || (body.tag ? [body.tag] : (type === "personal" ? ["personal"] : ["clientes"])),
      isArchived: false,
      planOrRole: body.planOrRole || body.contactDetail || (type === "personal" ? "Colaborador de Empresa" : "Cliente Activo"),
      serviceStatus: "active",
      unreadCount: 0,
      lastMessage: "Conversación iniciada",
      lastMessageTime: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      lastMessageDate: now.toISOString().split("T")[0],
      messages: [
        {
          id: "m-" + Date.now(),
          sender: "system",
          senderName: "Sistema",
          text: `Canal de mensajería iniciado con ${name}.`,
          timestamp: now.toISOString(),
          timeFormatted: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          status: "read",
        }
      ],
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
      contractStartDate: body.contractStartDate,
      rating: body.rating,
      ratingLabel: body.ratingLabel,
      address: body.address,
      backpackItems: body.backpackItems,
      creatorId: creatorId || undefined,
      creatorName: body.creatorName || undefined,
      creatorRole: body.creatorRole || undefined,
      creatorAvatar: body.creatorAvatar || undefined,
      creatorEmail: body.creatorEmail || undefined,
      creatorPhone: body.creatorPhone || undefined,
      participants: [creatorId, contactId].filter(Boolean),
    };

    list.unshift(newConv);
    saveConversationsToDisk(tenantId, list);

    return reply.status(201).send({ success: true, message: "Chat creado exitosamente", data: newConv });
  });

  // 9. Actualizar conversación (tags, archivar/desarchivar)
  fastify.patch("/messages/conversations/:id", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const body = request.body as { tags?: string[]; isArchived?: boolean };

    const list = loadConversationsFromDisk(tenantId);
    const conv = list.find(c => c.id === id);
    if (!conv) {
      return reply.status(404).send({ success: false, message: "Conversación no encontrada" });
    }

    if (Array.isArray(body.tags)) conv.tags = body.tags;
    if (typeof body.isArchived === "boolean") conv.isArchived = body.isArchived;
    conv.updatedAt = new Date().toISOString();

    saveConversationsToDisk(tenantId, list);
    return reply.send({ success: true, message: "Conversación actualizada", data: conv });
  });

  // 10. Eliminar conversación
  fastify.delete("/messages/conversations/:id", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };

    const list = loadConversationsFromDisk(tenantId);
    const index = list.findIndex(c => c.id === id);
    if (index === -1) {
      return reply.status(404).send({ success: false, message: "Conversación no encontrada" });
    }

    const deleted = list.splice(index, 1)[0];
    saveConversationsToDisk(tenantId, list);
    return reply.send({ success: true, message: "Conversación eliminada", data: deleted });
  });

  // ==========================================
  // 11. GESTIÓN Y LIMPIEZA DE ALMACENAMIENTO
  // ==========================================

  // 11.1 Estadísticas de uso de almacenamiento de mensajes y multimedia
  fastify.get("/messages/storage/stats", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const convs = loadConversationsFromDisk(tenantId);
    const comms = loadCommunitiesFromDisk(tenantId);

    let directMessagesCount = 0;
    let communityMessagesCount = 0;
    let imagesCount = 0;
    let videosCount = 0;
    let audiosCount = 0;
    let filesCount = 0;
    let locationsCount = 0;
    let totalBytesEstimated = 0;

    const countAttachment = (m: MessageItem) => {
      if (m.text) totalBytesEstimated += m.text.length * 2;
      if (m.attachment) {
        if (m.attachment.url && m.attachment.url.startsWith("data:")) {
          totalBytesEstimated += m.attachment.url.length;
        } else if (m.attachment.size) {
          totalBytesEstimated += 200000;
        }
        if (m.attachment.thumbnailUrl && m.attachment.thumbnailUrl.startsWith("data:")) {
          totalBytesEstimated += m.attachment.thumbnailUrl.length;
        }
        if (m.attachment.type === "image") imagesCount++;
        else if (m.attachment.type === "video") videosCount++;
        else if (m.attachment.type === "audio") audiosCount++;
        else if (m.attachment.type === "location") locationsCount++;
        else filesCount++;
      }
    };

    for (const c of convs) {
      directMessagesCount += c.messages.length;
      for (const m of c.messages) {
        countAttachment(m);
      }
    }

    for (const comm of comms) {
      for (const g of comm.groups) {
        communityMessagesCount += g.messages.length;
        for (const m of g.messages) {
          countAttachment(m);
        }
      }
    }

    const totalMessages = directMessagesCount + communityMessagesCount;
    const formattedSize = totalBytesEstimated > 1024 * 1024
      ? (totalBytesEstimated / (1024 * 1024)).toFixed(2) + " MB"
      : (totalBytesEstimated / 1024).toFixed(1) + " KB";

    return reply.send({
      success: true,
      tenantId,
      stats: {
        totalConversations: convs.length,
        totalCommunities: comms.length,
        directMessagesCount,
        communityMessagesCount,
        totalMessages,
        attachments: {
          images: imagesCount,
          videos: videosCount,
          audios: audiosCount,
          files: filesCount,
          locations: locationsCount,
          total: imagesCount + videosCount + audiosCount + filesCount + locationsCount,
        },
        storageBytes: totalBytesEstimated,
        formattedSize,
      }
    });
  });

  // 11.2 Limpieza / Depuración de almacenamiento
  fastify.post("/messages/storage/cleanup", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = (request.body as {
      action: "prune_older_than" | "prune_media_only" | "prune_deleted" | "reset_all";
      days?: number;
    }) || { action: "prune_deleted" };

    const days = typeof body.days === "number" ? body.days : 30;
    const cutoffDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
    const convs = loadConversationsFromDisk(tenantId);
    const comms = loadCommunitiesFromDisk(tenantId);

    let affectedMessages = 0;
    let freedMediaCount = 0;

    if (body.action === "prune_older_than") {
      // Elimina mensajes anteriores a la fecha de corte
      for (const c of convs) {
        const prevLen = c.messages.length;
        c.messages = c.messages.filter(m => m.timestamp >= cutoffDate);
        affectedMessages += prevLen - c.messages.length;
        if (c.messages.length > 0) {
          c.lastMessage = c.messages[c.messages.length - 1].text;
        }
      }
      for (const comm of comms) {
        for (const g of comm.groups) {
          const prevLen = g.messages.length;
          g.messages = g.messages.filter(m => m.timestamp >= cutoffDate);
          affectedMessages += prevLen - g.messages.length;
          if (g.messages.length > 0) {
            g.lastMessage = g.messages[g.messages.length - 1].text;
          }
        }
      }
    } else if (body.action === "prune_media_only") {
      // Mantiene el texto pero libera el peso de multimedia antigua
      for (const c of convs) {
        for (const m of c.messages) {
          if (m.timestamp < cutoffDate && m.attachment && (m.attachment.url || m.attachment.thumbnailUrl)) {
            delete m.attachment.url;
            delete m.attachment.thumbnailUrl;
            m.text = m.text ? `${m.text} [Multimedia purgada]` : `[Archivo purgado (${m.attachment.name || m.attachment.type})]`;
            freedMediaCount++;
          }
        }
      }
      for (const comm of comms) {
        for (const g of comm.groups) {
          for (const m of g.messages) {
            if (m.timestamp < cutoffDate && m.attachment && (m.attachment.url || m.attachment.thumbnailUrl)) {
              delete m.attachment.url;
              delete m.attachment.thumbnailUrl;
              m.text = m.text ? `${m.text} [Multimedia purgada]` : `[Archivo purgado (${m.attachment.name || m.attachment.type})]`;
              freedMediaCount++;
            }
          }
        }
      }
    } else if (body.action === "prune_deleted") {
      // Purga mensajes marcados como eliminados
      for (const c of convs) {
        const prevLen = c.messages.length;
        c.messages = c.messages.filter(m => !m.isDeletedForEveryone);
        affectedMessages += prevLen - c.messages.length;
      }
      for (const comm of comms) {
        for (const g of comm.groups) {
          const prevLen = g.messages.length;
          g.messages = g.messages.filter(m => !m.isDeletedForEveryone);
          affectedMessages += prevLen - g.messages.length;
        }
      }
    } else if (body.action === "reset_all") {
      for (const c of convs) {
        affectedMessages += c.messages.length;
        c.messages = [];
        c.lastMessage = "Historial reiniciado";
      }
      for (const comm of comms) {
        for (const g of comm.groups) {
          affectedMessages += g.messages.length;
          g.messages = [];
          g.lastMessage = "Historial reiniciado";
        }
      }
    }

    saveConversationsToDisk(tenantId, convs);
    saveCommunitiesToDisk(tenantId, comms);

    return reply.send({
      success: true,
      message: `Limpieza ejecutada exitosamente (${affectedMessages || freedMediaCount} elementos procesados).`,
      affectedMessages,
      freedMediaCount,
    });
  });

  // ==========================================
  // 12. COMUNIDADES Y GRUPOS (CHANNELS)
  // ==========================================

  // 12.1 Listar todas las comunidades con resumen de grupos
  // 12.1 Listar todas las comunidades con resumen de grupos y filtrado de privacidad
  fastify.get("/messages/communities", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const communities = loadCommunitiesFromDisk(tenantId);
    const query = (request.query as Record<string, any>) || {};
    const currentUserId = query.userId || query.currentUserId || (request.headers["x-user-id"] as string);

    // Filtrar comunidades según privacidad y usuarios eliminados
    const visibleCommunities = communities.filter(c => {
      if (!currentUserId) return true;
      const uId = String(currentUserId);

      // Si el usuario fue explícitamente eliminado de la comunidad, NO le aparece
      if (Array.isArray(c.removedMemberIds) && c.removedMemberIds.some(rmId => String(rmId) === uId)) {
        return false;
      }

      // Si la comunidad es privada (isPublic === false o privacy === "private"), solo se muestra si es miembro asignado
      const isPrivate = c.privacy === "private" || c.isPublic === false;
      if (isPrivate) {
        const isMember = Array.isArray(c.members) && c.members.some(m => String(m.id) === uId || String(m.userId) === uId);
        if (!isMember) {
          return false;
        }
      }

      return true;
    });

    // Mapeo ligero sin arrays de mensajes pesados para listar al instante
    const lightList = visibleCommunities.map(c => {
      const isPrivate = c.privacy === "private" || c.isPublic === false;
      return {
        id: c.id,
        name: c.name,
        description: c.description,
        avatarUrl: c.avatarUrl,
        coverImage: c.coverImage,
        type: c.type,
        privacy: isPrivate ? "private" : "public",
        isPublic: !isPrivate,
        linkedNaps: c.linkedNaps || [],
        linkedZones: c.linkedZones || [],
        memberCount: Array.isArray(c.members) ? c.members.length : (c.memberCount || 0),
        members: c.members || [],
        createdAt: c.createdAt,
        groups: c.groups.map(g => ({
          id: g.id,
          communityId: g.communityId,
          name: g.name,
          description: g.description,
          type: g.type,
          isReadOnly: g.isReadOnly,
          permission: g.permission || (g.isReadOnly ? "admin_only" : "everyone"),
          icon: g.icon,
          unreadCount: g.unreadCount || 0,
          lastMessage: g.lastMessage || "Sin mensajes",
          lastMessageTime: g.lastMessageTime || "",
          messageCount: g.messages.length,
        })),
      };
    });

    return reply.send({ success: true, tenantId, count: lightList.length, data: lightList });
  });

  // 12.2 Crear nueva comunidad
  fastify.post("/messages/communities", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = (request.body as {
      name: string;
      description?: string;
      avatarUrl?: string;
      coverImage?: string;
      type?: "zone" | "building" | "custom";
      linkedNaps?: string[];
      linkedZones?: string[];
      memberCount?: number;
      members?: any[];
      groups?: Array<{
        name: string;
        avatarUrl?: string;
        description?: string;
        isReadOnly?: boolean;
        permission?: "everyone" | "admin_only";
        type?: "announcements" | "support" | "billing" | "general";
      }>;
    }) || {};

    if (!body.name || !body.name.trim()) {
      return reply.status(400).send({ success: false, message: "El nombre de la comunidad es obligatorio" });
    }

    const communities = loadCommunitiesFromDisk(tenantId);
    const commId = "comm-" + Date.now();
    const now = new Date();
    const timeFormatted = getFormattedTime(now);

    let initialGroups: CommunityGroup[] = [];
    if (Array.isArray(body.groups) && body.groups.length > 0) {
      initialGroups = body.groups.map((g, idx) => {
        const permission: "everyone" | "admin_only" = g.permission === "admin_only" || g.isReadOnly === true ? "admin_only" : "everyone";
        const isReadOnly = permission === "admin_only";
        const grpType = g.type || (isReadOnly ? "announcements" : "general");
        return {
          id: `grp-${commId}-${idx + 1}`,
          communityId: commId,
          name: g.name.trim(),
          description: g.description?.trim() || "",
          type: grpType,
          isReadOnly,
          permission,
          avatarUrl: g.avatarUrl || "",
          unreadCount: 0,
          lastMessage: `Canal ${g.name.trim()} activado`,
          lastMessageTime: timeFormatted,
          messages: [
            {
              id: "gm-" + Date.now() + "-" + idx,
              sender: "system",
              senderName: "Sistema TurboNetwork",
              text: `Canal ${g.name.trim()} activado en la comunidad ${body.name.trim()}.`,
              timestamp: now.toISOString(),
              timeFormatted,
              status: "read",
            }
          ],
          createdAt: now.toISOString(),
          updatedAt: now.toISOString(),
        };
      });
    } else {
      initialGroups = [
        {
          id: `grp-${commId}-1`,
          communityId: commId,
          name: "📢 Avisos Oficiales",
          description: "Canal de difusión exclusiva del ISP para avisos y mantenimiento.",
          type: "announcements",
          isReadOnly: true,
          permission: "admin_only",
          avatarUrl: "",
          unreadCount: 0,
          lastMessage: "Canal de avisos inaugurado",
          lastMessageTime: timeFormatted,
          messages: [
            {
              id: "gm-" + Date.now(),
              sender: "system",
              senderName: "Sistema TurboNetwork",
              text: `Canal oficial de avisos de ${body.name.trim()} activado.`,
              timestamp: now.toISOString(),
              timeFormatted,
              status: "read",
            }
          ],
          createdAt: now.toISOString(),
          updatedAt: now.toISOString(),
        },
        {
          id: `grp-${commId}-2`,
          communityId: commId,
          name: "🛠️ Soporte Técnico",
          description: "Canal bidireccional para reportes y ayuda de servicio.",
          type: "support",
          isReadOnly: false,
          permission: "everyone",
          avatarUrl: "",
          unreadCount: 0,
          lastMessage: "Canal de soporte disponible",
          lastMessageTime: timeFormatted,
          messages: [],
          createdAt: now.toISOString(),
          updatedAt: now.toISOString(),
        },
        {
          id: `grp-${commId}-3`,
          communityId: commId,
          name: "💬 Comunidad General",
          description: "Espacio de conversación para los miembros del sector.",
          type: "general",
          isReadOnly: false,
          permission: "everyone",
          avatarUrl: "",
          unreadCount: 0,
          lastMessage: "Bienvenidos a la comunidad",
          lastMessageTime: timeFormatted,
          messages: [],
          createdAt: now.toISOString(),
          updatedAt: now.toISOString(),
        }
      ];
    }

    let initialMembers: CommunityMember[] = [];
    if (Array.isArray(body.members) && body.members.length > 0) {
      initialMembers = body.members.map((m: any, idx: number) => ({
        id: m.id || m.userId || `usr-${Date.now()}-${idx}`,
        userId: m.userId || m.id,
        name: (m.name || "Usuario").trim(),
        email: m.email || "",
        phone: m.phone || "",
        avatar: m.avatar || m.avatarUrl || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(m.name || idx)}`,
        roleName: m.roleName || (m.type === "customer" ? "Cliente" : "Operador"),
        type: m.type || "system_user",
        communityRole: m.communityRole || "member",
        addedAt: m.addedAt || now.toISOString(),
      }));
    }

    const isPrivate = (body as any).privacy === "private" || (body as any).isPublic === false;
    const newCommunity: Community = {
      id: commId,
      tenantId,
      name: body.name.trim(),
      description: body.description?.trim() || "Comunidad de telecomunicaciones TurboNetwork",
      avatarUrl: body.avatarUrl || `https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=150&auto=format&fit=crop&q=80`,
      coverImage: body.coverImage || `https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&auto=format&fit=crop&q=80`,
      type: body.type || "zone",
      privacy: isPrivate ? "private" : "public",
      isPublic: !isPrivate,
      linkedNaps: body.linkedNaps || [],
      linkedZones: body.linkedZones || [],
      memberCount: initialMembers.length || body.memberCount || 1,
      members: initialMembers,
      removedMemberIds: [],
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
      groups: initialGroups
    };

    communities.unshift(newCommunity);
    saveCommunitiesToDisk(tenantId, communities);

    return reply.status(201).send({ success: true, message: "Comunidad creada exitosamente", data: newCommunity });
  });

  // 12.3 Actualizar comunidad
  fastify.put("/messages/communities/:id", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const body = request.body as Partial<Community>;

    const communities = loadCommunitiesFromDisk(tenantId);
    const comm = communities.find(c => c.id === id);
    if (!comm) {
      return reply.status(404).send({ success: false, message: "Comunidad no encontrada" });
    }

    if (body.name) comm.name = body.name.trim();
    if (body.description !== undefined) comm.description = body.description.trim();
    if (body.avatarUrl) comm.avatarUrl = body.avatarUrl;
    if (body.coverImage) comm.coverImage = body.coverImage;
    if (body.type) comm.type = body.type;
    if (body.privacy !== undefined) {
      comm.privacy = body.privacy;
      comm.isPublic = body.privacy === "public";
    } else if (body.isPublic !== undefined) {
      comm.isPublic = body.isPublic;
      comm.privacy = body.isPublic ? "public" : "private";
    }
    if (Array.isArray(body.linkedNaps)) comm.linkedNaps = body.linkedNaps;
    if (Array.isArray(body.linkedZones)) comm.linkedZones = body.linkedZones;

    if (Array.isArray(body.members)) {
      comm.members = body.members.map((m: any, idx: number) => ({
        id: m.id || m.userId || `usr-${Date.now()}-${idx}`,
        userId: m.userId || m.id,
        name: (m.name || "Usuario").trim(),
        email: m.email || "",
        phone: m.phone || "",
        avatar: m.avatar || m.avatarUrl || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(m.name || idx)}`,
        roleName: m.roleName || (m.type === "customer" ? "Cliente" : "Operador"),
        type: m.type || "system_user",
        communityRole: m.communityRole || "member",
        addedAt: m.addedAt || new Date().toISOString(),
      }));
      comm.memberCount = comm.members.length;
    }

    if (Array.isArray(body.groups)) {
      const existingGroupsMap = new Map((comm.groups || []).map(g => [g.id, g]));
      const now = new Date();
      const timeFormatted = getFormattedTime(now);

      comm.groups = body.groups.map((g: any, idx: number) => {
        const existing = g.id ? existingGroupsMap.get(g.id) : null;
        const permission: "everyone" | "admin_only" = g.permission === "admin_only" || g.isReadOnly === true ? "admin_only" : "everyone";
        const isReadOnly = permission === "admin_only";
        const grpType = g.type || (isReadOnly ? "announcements" : "general");

        if (existing) {
          return {
            ...existing,
            name: (g.name || existing.name).trim(),
            description: g.description !== undefined ? g.description.trim() : existing.description,
            permission,
            isReadOnly,
            type: grpType,
            avatarUrl: g.avatarUrl !== undefined ? g.avatarUrl : existing.avatarUrl,
            updatedAt: now.toISOString()
          };
        } else {
          const newGrpId = g.id || `grp-${comm.id}-${Date.now().toString().slice(-4)}-${idx}`;
          return {
            id: newGrpId,
            communityId: comm.id,
            name: (g.name || `Canal ${idx + 1}`).trim(),
            description: g.description?.trim() || "",
            type: grpType,
            isReadOnly,
            permission,
            avatarUrl: g.avatarUrl || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(g.name || newGrpId)}`,
            unreadCount: 0,
            lastMessage: `Canal ${(g.name || '').trim()} activado`,
            lastMessageTime: timeFormatted,
            messages: [
              {
                id: "gm-" + Date.now() + "-" + idx,
                sender: "system",
                senderName: "Sistema TurboNetwork",
                text: `Canal ${(g.name || '').trim()} activado en la comunidad ${comm.name}.`,
                timestamp: now.toISOString(),
                timeFormatted,
                status: "read",
              }
            ],
            createdAt: now.toISOString(),
            updatedAt: now.toISOString()
          };
        }
      });
    }

    comm.updatedAt = new Date().toISOString();

    saveCommunitiesToDisk(tenantId, communities);

    broadcastMessageEvent({
      type: "community_updated",
      tenantId,
      community: comm
    });

    return reply.send({ success: true, message: "Comunidad actualizada con éxito", data: comm });
  });

  // 12.35 Reordenar canales/grupos de una comunidad (arrastrar y soltar)
  fastify.put("/messages/communities/:id/reorder-groups", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const { groupIds } = (request.body as { groupIds?: string[] }) || {};

    const communities = loadCommunitiesFromDisk(tenantId);
    const comm = communities.find(c => c.id === id);
    if (!comm) {
      return reply.status(404).send({ success: false, message: "Comunidad no encontrada" });
    }

    if (Array.isArray(groupIds) && comm.groups) {
      const groupMap = new Map(comm.groups.map(g => [g.id, g]));
      const reordered: CommunityGroup[] = [];
      for (const gid of groupIds) {
        const found = groupMap.get(gid);
        if (found) {
          reordered.push(found);
          groupMap.delete(gid);
        }
      }
      for (const remaining of groupMap.values()) {
        reordered.push(remaining);
      }
      comm.groups = reordered;
      comm.updatedAt = new Date().toISOString();
      saveCommunitiesToDisk(tenantId, communities);

      broadcastMessageEvent({
        type: "community_updated",
        tenantId,
        community: comm
      });
    }

    return reply.send({ success: true, message: "Posiciones de canales actualizadas", data: comm });
  });

  // 12.4 Eliminar comunidad
  fastify.delete("/messages/communities/:id", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };

    const communities = loadCommunitiesFromDisk(tenantId);
    const idx = communities.findIndex(c => c.id === id);
    if (idx === -1) {
      return reply.status(404).send({ success: false, message: "Comunidad no encontrada" });
    }

    const deleted = communities.splice(idx, 1)[0];
    saveCommunitiesToDisk(tenantId, communities);

    broadcastMessageEvent({
      type: "community_deleted",
      tenantId,
      communityId: id
    });

    return reply.send({ success: true, message: "Comunidad eliminada con éxito", data: deleted });
  });

  // 12.41 Obtener usuarios y clientes candidatos del sistema para añadir a comunidades
  fastify.get("/messages/communities-candidate-users", async (request, reply) => {
    const tenantId = resolveTenantId(request);

    // 1. Usuarios del sistema / Operadores (data/users.json)
    const usersFile = path.resolve(process.cwd(), "data", "users.json");
    let systemUsers: any[] = [];
    try {
      if (fs.existsSync(usersFile)) {
        const raw = fs.readFileSync(usersFile, "utf-8");
        const list = JSON.parse(raw);
        if (Array.isArray(list)) {
          systemUsers = list.map(u => ({
            id: u.id,
            name: u.name || "Usuario",
            email: u.email || "",
            roleName: u.roleName || (u.isSuperAdmin ? "Superadministrador" : "Operador"),
            roleId: u.roleId,
            avatar: u.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(u.name || u.id)}`,
            type: "system_user",
            isActive: u.isActive !== false
          }));
        }
      }
    } catch (err) {}

    // 2. Clientes registrados en el sistema (data/tenants/{tenantId}/customers.json)
    const custFile = getTenantFilePath(tenantId, "customers.json");
    let customers: any[] = [];
    try {
      if (fs.existsSync(custFile)) {
        const raw = fs.readFileSync(custFile, "utf-8");
        const list = JSON.parse(raw);
        if (Array.isArray(list)) {
          customers = list.map(c => ({
            id: c.id,
            name: c.fullName || c.name || "Cliente",
            email: c.email || "",
            phone: c.phone || "",
            roleName: c.planName ? `Cliente • ${c.planName}` : "Cliente Conectado",
            address: c.address || "",
            avatar: c.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(c.fullName || c.name || c.id)}`,
            type: "customer",
            status: c.status || "active"
          }));
        }
      }
    } catch (err) {}

    return reply.send({
      success: true,
      users: systemUsers,
      customers: customers,
      total: systemUsers.length + customers.length
    });
  });

  // 12.42 Añadir miembros a una comunidad existente
  fastify.post("/messages/communities/:id/members", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const { members: newMembers, member } = (request.body as { members?: any[]; member?: any }) || {};

    const communities = loadCommunitiesFromDisk(tenantId);
    const comm = communities.find(c => c.id === id);
    if (!comm) {
      return reply.status(404).send({ success: false, message: "Comunidad no encontrada" });
    }

    if (!Array.isArray(comm.members)) {
      comm.members = [];
    }

    const toAdd = Array.isArray(newMembers) ? newMembers : (member ? [member] : []);
    const now = new Date();

    for (let i = 0; i < toAdd.length; i++) {
      const m = toAdd[i];
      if (!m || (!m.id && !m.userId)) continue;
      const memId = m.id || m.userId;
      const existingIdx = comm.members.findIndex(existing => String(existing.id) === String(memId) || String(existing.userId) === String(memId));
      const entry: CommunityMember = {
        id: memId,
        userId: m.userId || memId,
        name: (m.name || "Usuario").trim(),
        email: m.email || "",
        phone: m.phone || "",
        avatar: m.avatar || m.avatarUrl || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(m.name || memId)}`,
        roleName: m.roleName || (m.type === "customer" ? "Cliente" : "Operador"),
        type: m.type || "system_user",
        communityRole: m.communityRole || "member",
        addedAt: m.addedAt || now.toISOString()
      };
      if (existingIdx !== -1) {
        comm.members[existingIdx] = entry;
      } else {
        comm.members.push(entry);
      }

      // Si había sido eliminado anteriormente, limpiarlo de la lista de expulsados
      if (Array.isArray(comm.removedMemberIds)) {
        comm.removedMemberIds = comm.removedMemberIds.filter(rmId => String(rmId) !== String(memId));
      }
    }

    comm.memberCount = comm.members.length;
    comm.updatedAt = now.toISOString();
    saveCommunitiesToDisk(tenantId, communities);

    broadcastMessageEvent({
      type: "community_members_updated",
      tenantId,
      communityId: id,
      members: comm.members,
      memberCount: comm.memberCount
    });

    return reply.send({
      success: true,
      message: `${toAdd.length} usuario(s) añadido(s) a la comunidad`,
      data: comm.members,
      memberCount: comm.memberCount
    });
  });

  // 12.43 Eliminar miembro de la comunidad
  fastify.delete("/messages/communities/:id/members/:memberId", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id, memberId } = request.params as { id: string; memberId: string };

    const communities = loadCommunitiesFromDisk(tenantId);
    const comm = communities.find(c => c.id === id);
    if (!comm) {
      return reply.status(404).send({ success: false, message: "Comunidad no encontrada" });
    }

    if (!Array.isArray(comm.members)) {
      comm.members = [];
    }

    // Registrar como expulsado/removido para que no vuelva a ver la comunidad
    if (!Array.isArray(comm.removedMemberIds)) {
      comm.removedMemberIds = [];
    }
    const memStr = String(memberId);
    if (!comm.removedMemberIds.includes(memStr)) {
      comm.removedMemberIds.push(memStr);
    }

    comm.members = comm.members.filter(m => String(m.id) !== memStr && String(m.userId) !== memStr);
    comm.memberCount = comm.members.length;
    comm.updatedAt = new Date().toISOString();
    saveCommunitiesToDisk(tenantId, communities);

    broadcastMessageEvent({
      type: "community_members_updated",
      tenantId,
      communityId: id,
      removedMemberId: memberId,
      members: comm.members,
      memberCount: comm.memberCount
    });

    return reply.send({
      success: true,
      message: "Miembro eliminado de la comunidad",
      data: comm.members,
      memberCount: comm.memberCount
    });
  });

  // 12.5 Agregar nuevo canal/grupo a una comunidad
  fastify.post("/messages/communities/:id/groups", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const body = (request.body as {
      name: string;
      description?: string;
      avatarUrl?: string;
      icon?: string;
      permission?: "everyone" | "admin_only";
      type?: "announcements" | "support" | "billing" | "general";
      isReadOnly?: boolean;
    }) || {};

    if (!body.name || !body.name.trim()) {
      return reply.status(400).send({ success: false, message: "El nombre del canal es obligatorio" });
    }

    const communities = loadCommunitiesFromDisk(tenantId);
    const comm = communities.find(c => c.id === id);
    if (!comm) {
      return reply.status(404).send({ success: false, message: "Comunidad no encontrada" });
    }

    const now = new Date();
    const permission: "everyone" | "admin_only" = body.permission === "admin_only" || body.isReadOnly === true ? "admin_only" : "everyone";
    const isReadOnly = permission === "admin_only";
    const type = body.type || (isReadOnly ? "announcements" : "general");

    const newGroup: CommunityGroup = {
      id: `grp-${id}-${Date.now().toString().slice(-4)}`,
      communityId: id,
      name: body.name.trim(),
      description: body.description?.trim() || "",
      type,
      isReadOnly,
      permission,
      avatarUrl: body.avatarUrl || "",
      icon: body.icon || "",
      unreadCount: 0,
      lastMessage: "Canal creado",
      lastMessageTime: getFormattedTime(now),
      messages: [],
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    };

    comm.groups.push(newGroup);
    comm.updatedAt = now.toISOString();
    saveCommunitiesToDisk(tenantId, communities);

    broadcastMessageEvent({
      type: "community_group_created",
      tenantId,
      communityId: id,
      group: newGroup
    });

    return reply.status(201).send({ success: true, message: "Canal creado exitosamente", data: newGroup });
  });

  // 12.55 Editar/Actualizar canal/grupo de una comunidad
  fastify.put("/messages/communities/:id/groups/:groupId", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id, groupId } = request.params as { id: string; groupId: string };
    const body = (request.body as {
      name?: string;
      description?: string;
      avatarUrl?: string;
      icon?: string;
      type?: "announcements" | "support" | "billing" | "general";
      isReadOnly?: boolean;
      permission?: "everyone" | "admin_only";
    }) || {};

    const communities = loadCommunitiesFromDisk(tenantId);
    const comm = communities.find(c => c.id === id);
    if (!comm) {
      return reply.status(404).send({ success: false, message: "Comunidad no encontrada" });
    }

    const group = comm.groups.find(g => g.id === groupId);
    if (!group) {
      return reply.status(404).send({ success: false, message: "Canal no encontrado" });
    }

    if (body.name !== undefined) group.name = body.name.trim();
    if (body.description !== undefined) group.description = body.description.trim();
    if (body.avatarUrl !== undefined) group.avatarUrl = body.avatarUrl;
    if (body.icon !== undefined) group.icon = body.icon;
    if (body.type !== undefined) group.type = body.type;
    if (body.permission !== undefined) {
      group.permission = body.permission;
      group.isReadOnly = body.permission === "admin_only";
    } else if (body.isReadOnly !== undefined) {
      group.isReadOnly = body.isReadOnly;
      group.permission = body.isReadOnly ? "admin_only" : "everyone";
    }

    group.updatedAt = new Date().toISOString();
    comm.updatedAt = new Date().toISOString();
    saveCommunitiesToDisk(tenantId, communities);

    broadcastMessageEvent({
      type: "community_group_updated",
      tenantId,
      communityId: id,
      group
    });

    return reply.send({ success: true, message: "Canal actualizado con éxito", data: group });
  });

  // 12.6 Eliminar canal/grupo de una comunidad
  fastify.delete("/messages/communities/:id/groups/:groupId", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id, groupId } = request.params as { id: string; groupId: string };

    const communities = loadCommunitiesFromDisk(tenantId);
    const comm = communities.find(c => c.id === id);
    if (!comm) {
      return reply.status(404).send({ success: false, message: "Comunidad no encontrada" });
    }

    const grpIdx = comm.groups.findIndex(g => g.id === groupId);
    if (grpIdx === -1) {
      return reply.status(404).send({ success: false, message: "Canal no encontrado" });
    }

    const deleted = comm.groups.splice(grpIdx, 1)[0];
    comm.updatedAt = new Date().toISOString();
    saveCommunitiesToDisk(tenantId, communities);

    broadcastMessageEvent({
      type: "community_group_deleted",
      tenantId,
      communityId: id,
      groupId
    });

    return reply.send({ success: true, message: "Canal eliminado con éxito", data: deleted });
  });

  // 12.7 Obtener historial paginado de un canal/grupo
  fastify.get("/messages/communities/:id/groups/:groupId", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id, groupId } = request.params as { id: string; groupId: string };
    const query = (request.query as { limit?: string; before?: string; all?: string }) || {};

    const communities = loadCommunitiesFromDisk(tenantId);
    const comm = communities.find(c => c.id === id);
    if (!comm) {
      return reply.status(404).send({ success: false, message: "Comunidad no encontrada" });
    }

    const group = comm.groups.find(g => g.id === groupId);
    if (!group) {
      return reply.status(404).send({ success: false, message: "Canal no encontrado" });
    }

    group.unreadCount = 0;
    saveCommunitiesToDisk(tenantId, communities);

    const totalMessages = group.messages.length;
    const limitNum = query.limit ? parseInt(query.limit, 10) : (query.all === "true" ? 0 : 35);

    let messagesToReturn = group.messages;
    let hasMore = false;

    if (limitNum > 0 && totalMessages > limitNum) {
      if (query.before) {
        const idx = group.messages.findIndex(m => m.id === query.before);
        if (idx > 0) {
          const startIdx = Math.max(0, idx - limitNum);
          messagesToReturn = group.messages.slice(startIdx, idx);
          hasMore = startIdx > 0;
        } else {
          messagesToReturn = [];
          hasMore = false;
        }
      } else {
        const startIdx = Math.max(0, totalMessages - limitNum);
        messagesToReturn = group.messages.slice(startIdx);
        hasMore = startIdx > 0;
      }
    }

    return reply.send({
      success: true,
      data: {
        communityId: comm.id,
        communityName: comm.name,
        communityAvatar: comm.avatarUrl,
        memberCount: Array.isArray(comm.members) ? comm.members.length : (comm.memberCount || 0),
        members: comm.members || [],
        group: {
          ...group,
          messages: messagesToReturn,
          totalMessages,
          hasMore,
        }
      }
    });
  });

  // 12.7.1 Obtener exclusivamente los mensajes de un canal de comunidad (sync / polling / paginación)
  fastify.get("/messages/communities/:id/groups/:groupId/messages", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id, groupId } = request.params as { id: string; groupId: string };
    const query = (request.query as { limit?: string; before?: string; all?: string }) || {};

    const communities = loadCommunitiesFromDisk(tenantId);
    const comm = communities.find(c => c.id === id);
    if (!comm) {
      return reply.send({ success: false, data: [], totalMessages: 0, hasMore: false, message: "Comunidad no encontrada" });
    }

    const group = comm.groups.find(g => g.id === groupId);
    if (!group) {
      return reply.send({ success: false, data: [], totalMessages: 0, hasMore: false, message: "Canal no encontrado" });
    }

    const totalMessages = group.messages.length;
    const limitNum = query.limit ? parseInt(query.limit, 10) : (query.all === "true" ? 0 : 50);

    let messagesToReturn = group.messages;
    let hasMore = false;

    if (limitNum > 0 && totalMessages > limitNum) {
      if (query.before) {
        const idx = group.messages.findIndex(m => m.id === query.before);
        if (idx > 0) {
          const startIdx = Math.max(0, idx - limitNum);
          messagesToReturn = group.messages.slice(startIdx, idx);
          hasMore = startIdx > 0;
        } else {
          messagesToReturn = [];
          hasMore = false;
        }
      } else {
        const startIdx = Math.max(0, totalMessages - limitNum);
        messagesToReturn = group.messages.slice(startIdx);
        hasMore = startIdx > 0;
      }
    }

    return reply.send({
      success: true,
      data: messagesToReturn,
      totalMessages,
      hasMore
    });
  });

  // 12.8 Enviar mensaje a un canal/grupo
  fastify.post("/messages/communities/:id/groups/:groupId/messages", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id, groupId } = request.params as { id: string; groupId: string };
    const parse = sendMessageSchema.safeParse(request.body);
    if (!parse.success) {
      return reply.status(400).send({ success: false, errors: parse.error.format() });
    }

    const communities = loadCommunitiesFromDisk(tenantId);
    const comm = communities.find(c => c.id === id);
    if (!comm) {
      return reply.status(404).send({ success: false, message: "Comunidad no encontrada" });
    }

    const group = comm.groups.find(g => g.id === groupId);
    if (!group) {
      return reply.status(404).send({ success: false, message: "Canal no encontrado" });
    }

    const now = new Date();
    const timeFormatted = getFormattedTime(now);

    const attachment = parse.data.attachment;
    let fallbackText = parse.data.text || "";
    if (!fallbackText && attachment) {
      if (attachment.type === 'audio') fallbackText = `Nota de voz (${attachment.duration || '0:05'})`;
      else if (attachment.type === 'image') fallbackText = 'Foto enviada';
      else if (attachment.type === 'video') fallbackText = `Video enviado (${attachment.duration || 'Video'})`;
      else if (attachment.type === 'location') fallbackText = attachment.isLive ? 'Ubicación en tiempo real' : 'Ubicación enviada';
      else fallbackText = attachment.name || 'Archivo adjunto';
    }

    const sender = parse.data.sender || "agent";
    const senderName = parse.data.senderName || (group.type === "announcements" ? "NOC TurboNetwork Oficial" : "Operador TurboNetwork");

    const newMsg: MessageItem = {
      id: "gm-" + Date.now(),
      sender,
      senderId: parse.data.senderId,
      senderName,
      senderAvatar: parse.data.senderAvatar,
      text: fallbackText,
      timestamp: now.toISOString(),
      timeFormatted,
      status: "read",
      replyTo: parse.data.replyTo,
      attachment,
    };

    group.messages.push(newMsg);
    if (sender === "client") {
      group.unreadCount = (group.unreadCount || 0) + 1;
    }
    group.lastMessage = fallbackText;
    group.lastMessageTime = timeFormatted;
    group.updatedAt = now.toISOString();
    comm.updatedAt = now.toISOString();

    saveCommunitiesToDisk(tenantId, communities);

    broadcastMessageEvent({
      type: "community_message",
      tenantId,
      communityId: id,
      groupId,
      message: newMsg,
      lastMessage: fallbackText,
      lastMessageTime: timeFormatted
    });

    return reply.status(201).send({ success: true, message: "Mensaje publicado en canal", data: newMsg });
  });

  // 12.9 Reaccionar a un mensaje de canal/grupo
  fastify.post("/messages/communities/:id/groups/:groupId/messages/:msgId/reaction", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id, groupId, msgId } = request.params as { id: string; groupId: string; msgId: string };
    const { emoji } = (request.body as { emoji: string }) || {};
    if (!emoji) {
      return reply.status(400).send({ success: false, message: "Emoji requerido" });
    }

    const communities = loadCommunitiesFromDisk(tenantId);
    const comm = communities.find(c => c.id === id);
    if (!comm) return reply.status(404).send({ success: false, message: "Comunidad no encontrada" });

    const group = comm.groups.find(g => g.id === groupId);
    if (!group) return reply.status(404).send({ success: false, message: "Canal no encontrado" });

    const msg = group.messages.find(m => m.id === msgId);
    if (!msg) return reply.status(404).send({ success: false, message: "Mensaje no encontrado" });

    if (!msg.reactions) msg.reactions = {};
    const userKey = "agent";
    const currentList = msg.reactions[emoji] || [];

    if (currentList.includes(userKey)) {
      msg.reactions[emoji] = currentList.filter(u => u !== userKey);
      if (msg.reactions[emoji].length === 0) {
        delete msg.reactions[emoji];
      }
    } else {
      msg.reactions[emoji] = [...currentList, userKey];
    }

    group.updatedAt = new Date().toISOString();
    saveCommunitiesToDisk(tenantId, communities);

    return reply.send({ success: true, reactions: msg.reactions, message: "Reacción guardada" });
  });

  // 12.10 Actualizar o editar una tarea dentro de un canal de comunidad
  fastify.put("/messages/communities/:id/groups/:groupId/messages/:msgId/task", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id, groupId, msgId } = request.params as { id: string; groupId: string; msgId: string };
    const taskUpdates = (request.body as Partial<TaskItem>) || {};

    const communities = loadCommunitiesFromDisk(tenantId);
    const comm = communities.find(c => c.id === id);
    if (!comm) return reply.status(404).send({ success: false, message: "Comunidad no encontrada" });

    const group = comm.groups.find(g => g.id === groupId);
    if (!group) return reply.status(404).send({ success: false, message: "Canal no encontrado" });

    const msg = group.messages.find(m => m.id === msgId);
    if (!msg) return reply.status(404).send({ success: false, message: "Mensaje no encontrado" });

    if (!msg.attachment || msg.attachment.type !== "task") {
      msg.attachment = { type: "task" };
    }

    const existingTask: TaskItem = msg.attachment.task || {
      id: "task-" + Date.now(),
      title: "Tarea",
      priority: "medium",
      status: "pending",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const updatedTask: TaskItem = {
      ...existingTask,
      ...taskUpdates,
      updatedAt: new Date().toISOString()
    };

    msg.attachment.task = updatedTask;
    group.updatedAt = new Date().toISOString();
    comm.updatedAt = new Date().toISOString();
    saveCommunitiesToDisk(tenantId, communities);

    broadcastMessageEvent({
      type: "task_updated",
      tenantId,
      communityId: id,
      groupId,
      messageId: msgId,
      task: updatedTask
    });

    return reply.send({ success: true, task: updatedTask, message: "Tarea de comunidad actualizada" });
  });

  // ==========================================
  // 13. SISTEMA DE LLAMADAS Y SEÑALIZACIÓN WEBRTC
  // ==========================================

  // 13.1 Señalización de Llamadas Internas (Personal / Cuadrillas / Staff)
  fastify.post("/messages/calls/signal", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = (request.body || {}) as {
      action: "call_request" | "call_accepted" | "call_rejected" | "call_ended" | "webrtc_offer" | "webrtc_answer" | "webrtc_candidate";
      callId: string;
      callType?: "audio" | "video";
      targetUserId: string | number;
      callerId?: string | number;
      callerName?: string;
      callerAvatar?: string;
      sdp?: any;
      candidate?: any;
      reason?: string;
    };

    if (!body.action || !body.callId || !body.targetUserId) {
      return reply.status(400).send({ success: false, message: "Campos requeridos: action, callId, targetUserId" });
    }

    // Emitir señal al destinatario específico mediante el bus SSE
    broadcastMessageEvent({
      type: "call_signal",
      tenantId,
      targetUserIds: [body.targetUserId],
      action: body.action,
      callId: body.callId,
      callType: body.callType || "audio",
      callerId: body.callerId,
      callerName: body.callerName,
      callerAvatar: body.callerAvatar,
      sdp: body.sdp,
      candidate: body.candidate,
      reason: body.reason,
    });

    // Si la llamada fue rechazada o finalizada, también notificar al emisor para que ambos limpien estado
    if (body.action === "call_rejected" || body.action === "call_ended") {
      if (body.callerId && String(body.callerId) !== String(body.targetUserId)) {
        broadcastMessageEvent({
          type: "call_signal",
          tenantId,
          targetUserIds: [body.callerId],
          action: body.action,
          callId: body.callId,
          callType: body.callType || "audio",
          reason: body.reason,
        });
      }
    }

    return reply.send({ success: true, message: "Señal de llamada transmitida" });
  });

  // 13.2 Crear o Solicitar Sala de Soporte Técnico en Vivo para Clientes (One-Click Room)
  fastify.post("/messages/calls/support-room", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = (request.body || {}) as {
      conversationId?: string;
      customerName?: string;
      customerPhone?: string;
      agentId?: string | number;
      agentName?: string;
      sendWhatsApp?: boolean;
    };

    const roomId = "sup_" + Date.now().toString(36) + "_" + Math.random().toString(36).substring(2, 7);
    const host = request.headers["x-forwarded-host"] || request.headers.host || "localhost:3000";
    const proto = request.headers["x-forwarded-proto"] || request.protocol || "http";
    const roomUrl = `${proto}://${host}/soporte/${roomId}`;

    const newRoom: SupportCallRoom = {
      roomId,
      tenantId,
      conversationId: body.conversationId,
      customerName: body.customerName || "Cliente",
      customerPhone: body.customerPhone,
      agentId: body.agentId,
      agentName: body.agentName || "Soporte Técnico",
      status: "waiting",
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
    };

    activeSupportRooms.set(roomId, newRoom);

    // Si se especificó una conversación, registrar el mensaje en el historial del chat
    if (body.conversationId) {
      const convs = loadConversationsFromDisk(tenantId);
      const conv = convs.find(c => c.id === body.conversationId);
      if (conv) {
        const timeFormatted = getFormattedTime();
        const msgText = `📹 Sesión de soporte en vivo iniciada por el personal técnico.\nPor favor ingrese al siguiente enlace para conectarse por videollamada:\n${roomUrl}`;
        const newMsg: MessageItem = {
          id: "msg-" + Date.now() + "-" + Math.random().toString(36).substr(2, 5),
          sender: "agent",
          senderId: body.agentId,
          senderName: body.agentName || "Soporte Técnico",
          text: msgText,
          timestamp: new Date().toISOString(),
          timeFormatted,
          status: "sent",
          attachment: {
            type: "video",
            url: roomUrl,
            name: "Videollamada de Soporte en Vivo",
          }
        };

        conv.messages.push(newMsg);
        conv.lastMessage = "📹 Videollamada de Soporte en Vivo";
        conv.lastMessageTime = timeFormatted;
        conv.lastMessageDate = "Hoy";
        conv.lastMessageAt = new Date().toISOString();
        conv.updatedAt = new Date().toISOString();

        saveConversationsToDisk(tenantId, convs);

        broadcastMessageEvent({
          type: "new_message",
          tenantId,
          conversationId: conv.id,
          message: newMsg,
          lastMessage: conv.lastMessage,
          lastMessageTime: conv.lastMessageTime
        });
      }
    }

    // Si se activó envío por WhatsApp directo y tenemos teléfono del cliente
    if (body.sendWhatsApp && body.customerPhone) {
      try {
        await WhatsAppService.sendMessage(tenantId, {
          to: body.customerPhone,
          text: `Hola ${body.customerName || 'estimado cliente'}. Nuestro equipo técnico ha habilitado una sala de videollamada para asistirlo en tiempo real. Por favor ingrese al siguiente enlace: ${roomUrl}`
        });
      } catch (waErr) {
        console.warn("[CALLS] No se pudo enviar enlace vía WhatsApp:", waErr);
      }
    }

    const shareText = `Hola, conéctate a la videollamada de soporte técnico de TurboNetwork ingresando a: ${roomUrl}`;

    return reply.send({
      success: true,
      roomId,
      url: roomUrl,
      shareText,
      room: newRoom
    });
  });

  // 13.3 Consultar Datos de la Sala de Soporte
  fastify.get("/messages/calls/room/:roomId", async (request, reply) => {
    const { roomId } = request.params as { roomId: string };
    const room = activeSupportRooms.get(roomId);
    if (!room) {
      return reply.send({
        success: true,
        room: {
          roomId,
          customerName: "Cliente",
          agentName: "Soporte Técnico",
          status: "active"
        }
      });
    }
    return reply.send({ success: true, room });
  });

  // 13.4 SSE Stream para Participantes de la Sala de Soporte
  fastify.get("/messages/calls/room/:roomId/events", (request, reply) => {
    reply.hijack();
    const { roomId } = request.params as { roomId: string };
    const query = request.query as { participantId?: string; role?: "agent" | "customer"; name?: string } | undefined;
    const participantId = query?.participantId || ("p_" + Math.random().toString(36).substr(2, 7));
    const role = query?.role || "customer";

    const headers: Record<string, string> = {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform, no-store, must-revalidate",
      "Access-Control-Allow-Origin": "*",
      "X-Accel-Buffering": "no",
    };
    const httpVersion = request.raw.httpVersion || "1.1";
    if (httpVersion.startsWith("1.")) {
      headers["Connection"] = "keep-alive";
    }

    try {
      reply.raw.writeHead(200, headers);
      reply.raw.flushHeaders?.();
    } catch (e) {
      return;
    }

    let cleanedUp = false;
    const cleanup = () => {
      if (cleanedUp) return;
      cleanedUp = true;
      clearInterval(heartbeatTimer);
      supportRoomClients.delete(client);
      broadcastSupportRoomEvent(roomId, {
        type: "participant_left",
        participantId,
        role
      }, participantId);
    };

    const client: SupportRoomClient = {
      roomId,
      participantId,
      role,
      send: (data: any) => {
        try {
          if (!reply.raw.writableEnded && !reply.raw.destroyed) {
            reply.raw.write(`data: ${JSON.stringify(data)}\n\n`);
          } else {
            cleanup();
          }
        } catch (_) {
          cleanup();
        }
      }
    };

    supportRoomClients.add(client);

    // Notificar a los demás que alguien se unió
    broadcastSupportRoomEvent(roomId, {
      type: "participant_joined",
      participantId,
      role,
      name: query?.name
    }, participantId);

    // Heartbeat
    const heartbeatTimer = setInterval(() => {
      try {
        if (!reply.raw.writableEnded && !reply.raw.destroyed) {
          reply.raw.write(`: heartbeat\n\n`);
        } else {
          cleanup();
        }
      } catch (e) {
        cleanup();
      }
    }, 25000);

    request.raw.on("close", cleanup);
    request.raw.on("error", cleanup);
    reply.raw.on("close", cleanup);
    reply.raw.on("error", cleanup);
    reply.raw.on("finish", cleanup);
  });

  // 13.5 Reenvío de Señales WebRTC (SDP / ICE) dentro de la Sala de Soporte
  fastify.post("/messages/calls/room/:roomId/signal", async (request, reply) => {
    const { roomId } = request.params as { roomId: string };
    const body = (request.body || {}) as {
      participantId: string;
      role?: "agent" | "customer";
      type: "offer" | "answer" | "candidate" | "end";
      data?: any;
    };

    if (!body.participantId || !body.type) {
      return reply.status(400).send({ success: false, message: "participantId y type son requeridos" });
    }

    broadcastSupportRoomEvent(roomId, {
      type: body.type,
      participantId: body.participantId,
      role: body.role,
      data: body.data
    }, body.participantId);

    return reply.send({ success: true });
  });
};

