import { mailApi, getActiveTenantId, getMailAuthToken } from "./api";
import type {
  MailAccount,
  MailFolder,
  MailMessageSummary,
  MailMessageFull,
  MailAttachmentMeta,
} from "./types";

interface MailAppState {
  accounts: MailAccount[];
  folders: MailFolder[];
  messages: MailMessageSummary[];
  totalMessages: number;
  selectedAccountId: number | null; // null = Todas las cuentas
  selectedFolderRole: string; // inbox | starred | sent | drafts | spam | trash
  searchQuery: string;
  onlyUnread: boolean;
  selectedMessageId: number | null;
  detail: {
    message: MailMessageFull;
    attachments: MailAttachmentMeta[];
    thread: any[];
  } | null;
  showRemoteImages: boolean;
  loadingList: boolean;
  loadingDetail: boolean;
  syncing: boolean;
  drawerOpen: boolean;
  composerOpen: boolean;
  accountsModalOpen: boolean;
  editingAccountId: number | null;
  composerAttachments: Array<{ filename: string; contentBase64: string; contentType: string; size: number }>;
  replyToMessageId: number | null;
  editingAvatarDataUrl: string;
  clearAccountAvatar: boolean;
}

const state: MailAppState = {
  accounts: [],
  folders: [],
  messages: [],
  totalMessages: 0,
  selectedAccountId: null,
  selectedFolderRole: "inbox",
  searchQuery: "",
  onlyUnread: false,
  selectedMessageId: null,
  detail: null,
  showRemoteImages: false,
  loadingList: false,
  loadingDetail: false,
  syncing: false,
  drawerOpen: false,
  composerOpen: false,
  accountsModalOpen: false,
  editingAccountId: null,
  composerAttachments: [],
  replyToMessageId: null,
  editingAvatarDataUrl: "",
  clearAccountAvatar: false,
};

let rootEl: HTMLElement | null = null;
let sseSource: EventSource | null = null;
let lastTenantMounted = "";

function esc(val: any): string {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function toast(msg: string, type: "success" | "error" | "info" = "info") {
  const fn = (window as any).showToast;
  if (typeof fn === "function") {
    fn(msg, type);
  } else {
    console.log(`[Mail ${type}]`, msg);
  }
}

function formatDateShort(iso: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "";
  const now = new Date();
  const sameDay =
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate();
  if (sameDay) {
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }
  return d.toLocaleDateString([], { day: "2-digit", month: "short" });
}

function formatBytes(bytes: number): string {
  if (!bytes) return "0 B";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function getInitials(name?: string, email?: string): string {
  const src = (name || email || "?").trim();
  const parts = src.split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return src.slice(0, 2).toUpperCase();
}

function resolveAvatarSrc(rawUrl?: string): string {
  if (!rawUrl) return "";
  if (rawUrl.startsWith("/api/mail/")) {
    const tok = getMailAuthToken();
    const ten = getActiveTenantId();
    const sep = rawUrl.includes("?") ? "&" : "?";
    return `${rawUrl}${tok ? `${sep}token=${encodeURIComponent(tok)}` : ""}${ten ? `&tenantId=${encodeURIComponent(ten)}` : ""}`;
  }
  return rawUrl;
}

function renderAvatarBadge(
  name: string | undefined,
  email: string | undefined,
  avatarUrl: string | undefined,
  color: string | undefined,
  sizeClass = "w-8 h-8 text-[11px]"
): string {
  const src = resolveAvatarSrc(avatarUrl);
  return `
    <div class="${sizeClass} relative rounded-full shrink-0 overflow-hidden flex items-center justify-center font-bold text-white"
      style="background:${esc(color || "#3b82f6")}">
      <span>${esc(getInitials(name, email))}</span>
      ${src ? `<img src="${esc(src)}" alt="" loading="lazy" class="absolute inset-0 w-full h-full object-cover" onerror="this.remove()" />` : ""}
    </div>
  `;
}

function getFolderUnreadCount(role: string): number {
  return state.folders
    .filter((f) => f.role === role && (!state.selectedAccountId || f.account_id === state.selectedAccountId))
    .reduce((acc, f) => acc + Number(f.unread_count || 0), 0);
}

function updateNavBadge() {
  const totalInboxUnread = state.folders
    .filter((f) => f.role === "inbox")
    .reduce((acc, f) => acc + Number(f.unread_count || 0), 0);
  const badge = document.getElementById("nav-mail-badge");
  if (badge) {
    if (totalInboxUnread > 0) {
      badge.textContent = totalInboxUnread > 99 ? "99+" : String(totalInboxUnread);
      badge.className =
        "sidebar-text ml-auto px-1.5 py-0.5 rounded-md text-[9.5px] font-mono font-bold bg-blue-600 text-white";
    } else {
      badge.textContent = String(state.accounts.length || 0);
      badge.className =
        "sidebar-text ml-auto px-1.5 py-0.5 rounded-md text-[9.5px] font-mono font-semibold bg-slate-200/60 dark:bg-white/5 text-slate-500 dark:text-slate-400";
    }
  }
}

async function loadAccountsAndFolders() {
  const [accRes, fldRes] = await Promise.all([
    mailApi<{ accounts: MailAccount[] }>("/api/mail/accounts"),
    mailApi<{ folders: MailFolder[] }>("/api/mail/folders"),
  ]);
  state.accounts = accRes.accounts || [];
  state.folders = fldRes.folders || [];
  updateNavBadge();
}

async function loadMessages() {
  state.loadingList = true;
  render();
  try {
    const params = new URLSearchParams();
    if (state.selectedAccountId) params.set("accountId", String(state.selectedAccountId));
    if (state.selectedFolderRole === "starred") {
      params.set("starred", "1");
    } else {
      params.set("folder", state.selectedFolderRole);
    }
    if (state.onlyUnread) params.set("unread", "1");
    if (state.searchQuery.trim()) params.set("q", state.searchQuery.trim());
    params.set("limit", "50");

    const res = await mailApi<{ items: MailMessageSummary[]; total: number }>(
      `/api/mail/messages?${params.toString()}`
    );
    state.messages = res.items || [];
    state.totalMessages = res.total || 0;
  } catch (err: any) {
    toast(err?.message || "Error cargando correos", "error");
  } finally {
    state.loadingList = false;
    render();
  }
}

async function openMessage(id: number) {
  state.selectedMessageId = id;
  state.loadingDetail = true;
  state.showRemoteImages = false;
  render();

  try {
    const detail = await mailApi<{
      message: MailMessageFull;
      attachments: MailAttachmentMeta[];
      thread: any[];
    }>(`/api/mail/messages/${id}`);
    state.detail = detail;

    if (!detail.message.is_read) {
      await mailApi(`/api/mail/messages/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ isRead: true }),
      }).catch(() => {});
      const item = state.messages.find((m) => m.id === id);
      if (item) item.is_read = true;
      detail.message.is_read = true;
      loadAccountsAndFolders().then(() => render()).catch(() => {});
    }
  } catch (err: any) {
    toast(err?.message || "No se pudo abrir el correo", "error");
  } finally {
    state.loadingDetail = false;
    render();
  }
}

async function toggleStar(id: number, current: boolean, ev?: Event) {
  ev?.stopPropagation();
  try {
    await mailApi(`/api/mail/messages/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ isStarred: !current }),
    });
    const item = state.messages.find((m) => m.id === id);
    if (item) item.is_starred = !current;
    if (state.detail?.message.id === id) state.detail.message.is_starred = !current;
    render();
  } catch (err: any) {
    toast(err?.message || "Error actualizando destacado", "error");
  }
}

async function moveMessage(id: number, moveToRole: string) {
  try {
    await mailApi(`/api/mail/messages/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ moveToRole }),
    });
    toast(
      moveToRole === "spam"
        ? "Movido a Spam"
        : moveToRole === "trash"
          ? "Movido a Papelera"
          : "Movido a Recibidos",
      "success"
    );
    if (state.selectedMessageId === id) {
      state.selectedMessageId = null;
      state.detail = null;
    }
    await Promise.all([loadAccountsAndFolders(), loadMessages()]);
  } catch (err: any) {
    toast(err?.message || "No se pudo mover el correo", "error");
  }
}

async function deleteMessage(id: number, permanent = false) {
  try {
    await mailApi(`/api/mail/messages/${id}${permanent ? "?permanent=1" : ""}`, {
      method: "DELETE",
    });
    toast(permanent ? "Correo eliminado definitivamente" : "Correo enviado a la papelera", "success");
    if (state.selectedMessageId === id) {
      state.selectedMessageId = null;
      state.detail = null;
    }
    await Promise.all([loadAccountsAndFolders(), loadMessages()]);
  } catch (err: any) {
    toast(err?.message || "Error eliminando correo", "error");
  }
}

async function syncAllNow() {
  if (state.syncing || state.accounts.length === 0) return;
  state.syncing = true;
  render();
  try {
    const targets = state.selectedAccountId
      ? state.accounts.filter((a) => a.id === state.selectedAccountId)
      : state.accounts;
    let totalNew = 0;
    for (const acc of targets) {
      const r = await mailApi<{ syncedMessages: number }>(`/api/mail/accounts/${acc.id}/sync`, {
        method: "POST",
        body: "{}",
      });
      totalNew += Number(r.syncedMessages || 0);
    }
    await Promise.all([loadAccountsAndFolders(), loadMessages()]);
    toast(totalNew > 0 ? `${totalNew} correo(s) sincronizados` : "Bandeja actualizada", "success");
  } catch (err: any) {
    toast(err?.message || "Error al sincronizar", "error");
  } finally {
    state.syncing = false;
    render();
  }
}

function notifyIncomingMail(ev: any) {
  const count = Number(ev?.syncedMessages || 0);
  if (count <= 0) return;

  // Filtrar si el evento pertenece a otro usuario del mismo tenant
  try {
    const rawSession = localStorage.getItem("turbonetwork_session");
    if (rawSession && ev?.ownerUserId) {
      const sess = JSON.parse(rawSession);
      const myId = Number(sess?.id || sess?.sub || 0);
      if (myId > 0 && Number(ev.ownerUserId) !== myId) return;
    }
  } catch {}

  const title = count === 1 ? "Nuevo correo recibido" : `${count} nuevos correos`;
  const body = ev?.latestMessage
    ? `${ev.latestMessage.from} — ${ev.latestMessage.subject}`
    : "Tienes nuevos mensajes en tu bandeja de entrada.";

  const w = window as any;
  if (typeof w.showSystemNotification === "function") {
    w.showSystemNotification({
      title,
      message: body,
      type: "info",
      onClick: () => {
        if (typeof w.switchTab === "function") w.switchTab("mail");
      },
    });
  } else {
    toast(`${title}: ${body}`, "info");
  }

  // Notificación nativa del navegador si la pestaña está en segundo plano y tiene permiso
  if (typeof Notification !== "undefined" && Notification.permission === "granted" && document.hidden) {
    try {
      new Notification(title, { body });
    } catch {}
  }
}

function connectSse() {
  if (sseSource) {
    sseSource.close();
    sseSource = null;
  }
  const token = getMailAuthToken();
  const tenant = getActiveTenantId();
  if (!token) return;

  const url = `/api/mail/events?token=${encodeURIComponent(token)}${tenant ? `&tenantId=${encodeURIComponent(tenant)}` : ""}`;
  try {
    sseSource = new EventSource(url);
    sseSource.addEventListener("mail", (msgEv: MessageEvent) => {
      let payload: any = null;
      try {
        payload = msgEv?.data ? JSON.parse(msgEv.data) : null;
      } catch {}

      if (payload && Number(payload.syncedMessages || 0) > 0) {
        notifyIncomingMail(payload);
      }

      loadAccountsAndFolders()
        .then(() => {
          if (rootEl) return loadMessages();
        })
        .catch(() => {});
    });
  } catch {}
}

export function startRealtimeNotifications() {
  connectSse();
  loadAccountsAndFolders().catch(() => {});
}

function openComposer(opts?: {
  accountId?: number;
  to?: string;
  cc?: string;
  subject?: string;
  htmlBody?: string;
  replyToMessageId?: number;
  isReply?: boolean;
}) {
  if (state.accounts.length === 0) {
    toast("Primero conecta una cuenta de correo.", "info");
    state.accountsModalOpen = true;
    state.editingAccountId = null;
    render();
    return;
  }
  state.composerOpen = true;
  state.composerAttachments = [];
  state.replyToMessageId = opts?.replyToMessageId || null;
  render();

  setTimeout(() => {
    const accSel = document.getElementById("mail-comp-account") as HTMLSelectElement | null;
    const toInput = document.getElementById("mail-comp-to") as HTMLInputElement | null;
    const ccInput = document.getElementById("mail-comp-cc") as HTMLInputElement | null;
    const subjInput = document.getElementById("mail-comp-subject") as HTMLInputElement | null;
    const editor = document.getElementById("mail-comp-editor") as HTMLElement | null;

    const chosenAccId = opts?.accountId || state.selectedAccountId || state.accounts[0]?.id;
    if (accSel && chosenAccId) accSel.value = String(chosenAccId);
    if (toInput) toInput.value = opts?.to || "";
    if (ccInput) ccInput.value = opts?.cc || "";
    if (subjInput) subjInput.value = opts?.subject || "";

    const acc = state.accounts.find((a) => a.id === Number(chosenAccId));
    let initialHtml = opts?.htmlBody || "";
    if (acc && acc.signatureHtml) {
      const shouldInclude = opts?.isReply ? acc.signatureDefaultReply : acc.signatureDefaultNew;
      if (shouldInclude) {
        initialHtml = `${initialHtml ? initialHtml + "<br>" : "<p><br></p>"}<div class="tn-mail-signature-preview" style="border-top:1px solid #e2e8f0;padding-top:8px;margin-top:12px;">${acc.signatureHtml}</div>`;
      }
    }
    if (editor) editor.innerHTML = initialHtml;
    (opts?.to ? editor : toInput)?.focus();
  }, 30);
}

function renderMessageList(): string {
  const inboxUnread = getFolderUnreadCount("inbox");
  const draftsUnread = getFolderUnreadCount("drafts");
  const spamUnread = getFolderUnreadCount("spam");
  const showSecondaryBar =
    state.drawerOpen ||
    state.onlyUnread ||
    state.selectedFolderRole === "drafts" ||
    state.selectedFolderRole === "spam" ||
    state.accounts.length > 1;

  const segTabs: Array<{ role: string; label: string; count?: number }> = [
    { role: "inbox", label: "Recibidos", count: inboxUnread },
    { role: "sent", label: "Enviados" },
    { role: "starred", label: "Destacados" },
    { role: "trash", label: "Papelera" },
  ];

  return `
    <div class="mail-list-pane">
      <div class="px-4 pt-3.5 pb-3 mail-pane-header space-y-3">
        <!-- Fila 1: Título + Acciones rápidas -->
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-baseline gap-2 min-w-0">
            <h2 class="text-[19px] font-semibold tracking-[-0.02em] mail-title truncate">Correos</h2>
            <span class="text-xs tabular-nums mail-text-muted">${state.totalMessages}</span>
          </div>
          <div class="flex items-center gap-1 shrink-0">
            <button type="button" id="mail-btn-sync" title="Sincronizar correos" aria-label="Sincronizar correos"
              class="mail-icon-btn w-8 h-8 ${state.syncing ? "animate-spin" : ""}"
              style="${state.syncing ? "color:var(--m-primary)" : ""}">
              <i class="ri-refresh-line text-[15px]" aria-hidden="true"></i>
            </button>
            <button type="button" id="mail-btn-filter-toggle" title="Filtros y carpetas extra" aria-label="Filtros y carpetas extra"
              class="mail-icon-btn w-8 h-8 ${showSecondaryBar && state.drawerOpen ? "active" : ""}">
              <i class="ri-equalizer-line text-[15px]" aria-hidden="true"></i>
            </button>
            <button type="button" id="mail-btn-manage-accounts" title="Cuentas y firmas" aria-label="Configurar cuentas de correo"
              class="mail-icon-btn w-8 h-8">
              <i class="ri-settings-3-line text-[15px]" aria-hidden="true"></i>
            </button>
            <button type="button" id="mail-btn-compose"
              class="mail-btn-primary h-8 px-3 ml-1 rounded-[9px] text-xs font-semibold inline-flex items-center gap-1.5">
              <i class="ri-edit-line text-[13.5px]" aria-hidden="true"></i>
              <span>Redactar</span>
            </button>
          </div>
        </div>

        <!-- Fila 2: Segmented Control limpio -->
        <div class="mail-segmented" role="tablist" aria-label="Carpetas principales">
          ${segTabs
            .map((t) => {
              const active = state.selectedFolderRole === t.role;
              return `
                <button type="button" role="tab" aria-selected="${active ? "true" : "false"}" data-mail-folder="${t.role}"
                  class="mail-seg-btn ${active ? "active" : ""}">
                  <span class="truncate">${t.label}</span>
                  ${t.count && t.count > 0 ? `<span class="mail-seg-badge">${t.count}</span>` : ""}
                </button>
              `;
            })
            .join("")}
        </div>

        <!-- Fila 3: Buscador minimalista -->
        <div class="relative">
          <i class="ri-search-line text-[14px] mail-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true"></i>
          <input type="search" id="mail-search-input" value="${esc(state.searchQuery)}" placeholder="Buscar por remitente, asunto o texto..."
            class="mail-input w-full h-8 pl-8 pr-3 rounded-[9px] text-xs" />
        </div>

        <!-- Fila 4 (contextual): Selector de cuenta + filtros rápidos -->
        ${
          showSecondaryBar
            ? `<div class="flex flex-wrap items-center gap-1.5 pt-0.5">
                 ${
                   state.accounts.length > 0
                     ? `<select id="mail-account-select" aria-label="Filtrar por cuenta"
                          class="mail-input h-[26px] px-2 rounded-full text-[11.5px] font-medium max-w-[165px] truncate">
                          <option value="all" ${state.selectedAccountId === null ? "selected" : ""}>Todas las cuentas</option>
                          ${state.accounts
                            .map(
                              (a) =>
                                `<option value="${a.id}" ${state.selectedAccountId === a.id ? "selected" : ""}>${esc(
                                  a.displayName || a.email
                                )}${Number(a.unreadCount || 0) > 0 ? ` (${a.unreadCount})` : ""}</option>`
                            )
                            .join("")}
                        </select>`
                     : ""
                 }
                 <button type="button" id="mail-btn-unread-filter"
                   class="mail-filter-pill ${state.onlyUnread ? "active" : ""}">
                   <i class="ri-mail-unread-line text-[12px]" aria-hidden="true"></i>
                   <span>No leídos</span>
                 </button>
                 <button type="button" data-mail-folder="drafts"
                   class="mail-filter-pill ${state.selectedFolderRole === "drafts" ? "active" : ""}">
                   <span>Borradores</span>
                   ${draftsUnread > 0 ? `<span class="tabular-nums opacity-80">(${draftsUnread})</span>` : ""}
                 </button>
                 <button type="button" data-mail-folder="spam"
                   class="mail-filter-pill ${state.selectedFolderRole === "spam" ? "active" : ""}">
                   <span>Spam</span>
                   ${spamUnread > 0 ? `<span class="tabular-nums opacity-80">(${spamUnread})</span>` : ""}
                 </button>
               </div>`
            : ""
        }
      </div>

      <div class="flex-1 overflow-y-auto">
        ${
          state.accounts.length === 0
            ? `<div class="p-8 text-center flex flex-col items-center justify-center h-full min-h-[260px]">
                 <div class="w-11 h-11 rounded-xl mail-btn-subtle flex items-center justify-center mb-3.5 mail-text-muted">
                   <i class="ri-mail-line text-xl" aria-hidden="true"></i>
                 </div>
                 <p class="text-[14px] font-semibold mail-title">Sin cuentas conectadas</p>
                 <p class="text-xs mail-text-muted mt-1 max-w-[240px] leading-relaxed">Conecta tu buzón corporativo o Gmail para recibir y responder correos aquí</p>
                 <button type="button" id="mail-empty-connect" class="mail-btn-primary mt-4 h-9 px-4 rounded-[9px] text-xs font-semibold inline-flex items-center gap-1.5">
                   <i class="ri-add-line text-sm" aria-hidden="true"></i>
                   <span>Conectar cuenta</span>
                 </button>
               </div>`
            : state.loadingList && state.messages.length === 0
              ? `<div class="p-8 text-center text-xs mail-text-muted flex items-center justify-center gap-2">
                   <i class="ri-loader-4-line animate-spin text-sm" aria-hidden="true"></i>
                   <span>Cargando correos...</span>
                 </div>`
              : state.messages.length === 0
                ? `<div class="p-8 text-center flex flex-col items-center justify-center h-full min-h-[220px]">
                     <i class="ri-inbox-2-line text-2xl mail-text-muted mb-2 opacity-60" aria-hidden="true"></i>
                     <p class="text-xs mail-text-muted">No hay correos en esta carpeta</p>
                   </div>`
                : state.messages
                    .map((m) => {
                      const active = state.selectedMessageId === m.id;
                      const sender = m.from_name || m.from_email || "(desconocido)";
                      return `
                        <div data-mail-open="${m.id}"
                          class="mail-msg-row group px-4 py-3.5 cursor-pointer flex gap-3 items-start ${
                            active ? "active" : ""
                          }">
                          <div class="mail-avatar-wrap mt-0.5">
                            ${renderAvatarBadge(m.from_name, m.from_email, m.sender_avatar_url, m.account_color, "w-9 h-9 text-[11.5px]")}
                            ${!m.is_read ? `<span class="mail-unread-dot" aria-label="No leído"></span>` : ""}
                          </div>
                          <div class="flex-1 min-w-0">
                            <div class="flex items-center justify-between gap-2">
                              <span class="text-[13.5px] truncate ${
                                !m.is_read ? "font-semibold mail-title" : "font-medium mail-title opacity-90"
                              }">${esc(sender)}</span>
                              <span class="text-[11px] tabular-nums mail-text-muted shrink-0">${formatDateShort(m.date)}</span>
                            </div>

                            <div class="flex items-center justify-between gap-2 mt-0.5">
                              <p class="text-[12.5px] truncate ${
                                !m.is_read ? "font-semibold mail-title" : "font-normal mail-text-sec"
                              }">${esc(m.subject)}</p>
                              ${!m.is_read ? `<span class="mail-new-pill shrink-0">Nuevo</span>` : ""}
                            </div>

                            <div class="flex items-center justify-between gap-2 mt-1">
                              <p class="text-[12px] mail-text-muted truncate">${esc(m.snippet || "Sin vista previa")}</p>
                              <div class="flex items-center gap-1.5 shrink-0">
                                ${
                                  m.has_attachments
                                    ? `<span class="mail-text-muted" title="Tiene adjuntos"><i class="ri-attachment-2 text-[13px]" aria-hidden="true"></i></span>`
                                    : ""
                                }
                                <button type="button" data-mail-star="${m.id}" data-starred="${m.is_starred ? "1" : "0"}" aria-label="Destacar"
                                  class="${
                                    m.is_starred
                                      ? "text-amber-500 opacity-100"
                                      : "mail-text-muted opacity-0 group-hover:opacity-100 focus:opacity-100 hover:text-amber-500"
                                  } transition-all">
                                  <i class="${m.is_starred ? "ri-star-fill" : "ri-star-line"} text-[13.5px]" aria-hidden="true"></i>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      `;
                    })
                    .join("")
        }
      </div>
    </div>
  `;
}

function renderReader(): string {
  if (!state.selectedMessageId) {
    if (state.accounts.length === 0) {
      return `
        <div class="mail-reader-pane items-center justify-center p-8">
          <div class="mail-empty-card w-full max-w-[440px] p-7 text-left space-y-5">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-[10px] mail-btn-subtle flex items-center justify-center shrink-0" style="color:var(--m-primary)">
                <i class="ri-mail-send-line text-lg" aria-hidden="true"></i>
              </div>
              <div>
                <h3 class="text-[15px] font-semibold tracking-[-0.01em] mail-title">Bandeja de correo corporativo</h3>
                <p class="text-xs mail-text-muted mt-0.5">Centraliza tus buzones IMAP/SMTP en un solo espacio</p>
              </div>
            </div>

            <div class="space-y-3 pt-1 border-t mail-divider">
              <div class="flex items-start gap-2.5 pt-2">
                <i class="ri-flashlight-line text-sm mt-0.5 shrink-0 mail-text-muted" aria-hidden="true"></i>
                <div class="text-xs leading-relaxed">
                  <span class="font-medium mail-title">Sincronización en tiempo real</span>
                  <span class="mail-text-muted"> — compatible con Gmail, Outlook y servidores corporativos</span>
                </div>
              </div>
              <div class="flex items-start gap-2.5">
                <i class="ri-quill-pen-line text-sm mt-0.5 shrink-0 mail-text-muted" aria-hidden="true"></i>
                <div class="text-xs leading-relaxed">
                  <span class="font-medium mail-title">Respuesta rápida y plantillas</span>
                  <span class="mail-text-muted"> — responde directo desde el lector o con formato completo</span>
                </div>
              </div>
              <div class="flex items-start gap-2.5">
                <i class="ri-shield-keyhole-line text-sm mt-0.5 shrink-0 mail-text-muted" aria-hidden="true"></i>
                <div class="text-xs leading-relaxed">
                  <span class="font-medium mail-title">Aislamiento por empresa</span>
                  <span class="mail-text-muted"> — credenciales cifradas y verificación SPF/DMARC integrada</span>
                </div>
              </div>
            </div>

            <div class="pt-1">
              <button type="button" id="mail-reader-connect" class="mail-btn-primary h-9 px-4 rounded-[9px] text-xs font-semibold inline-flex items-center gap-2">
                <i class="ri-add-line text-sm" aria-hidden="true"></i>
                <span>Conectar primera cuenta</span>
              </button>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="mail-reader-pane items-center justify-center text-center p-8">
        <div class="max-w-xs space-y-2.5">
          <div class="w-12 h-12 mx-auto rounded-2xl mail-btn-subtle flex items-center justify-center mail-text-muted mb-3">
            <i class="ri-mail-open-line text-2xl" aria-hidden="true"></i>
          </div>
          <p class="text-[15px] font-semibold mail-title">Selecciona un correo</p>
          <p class="text-xs mail-text-muted leading-relaxed">Haz clic en cualquier mensaje de la lista para leerlo y responder directamente desde aquí.</p>
        </div>
      </div>
    `;
  }

  if (state.loadingDetail || !state.detail) {
    return `
      <div class="mail-reader-pane items-center justify-center text-xs mail-text-muted gap-2">
        <i class="ri-loader-4-line animate-spin text-base" aria-hidden="true"></i>
        <span>Cargando mensaje...</span>
      </div>
    `;
  }

  const m = state.detail.message;
  const atts = state.detail.attachments || [];
  let htmlBody = m.body_html_sanitized || `<pre class="whitespace-pre-wrap font-sans">${esc(m.body_text)}</pre>`;
  if (state.showRemoteImages) {
    htmlBody = htmlBody.replace(/data-blocked-src=(["'])([^"']+)\1\s+src=(["'])[^"']+\3/gi, 'src="$2"');
  }

  const toText = (m.to_list || []).map((t) => (t.name ? `${t.name} <${t.address}>` : t.address)).join(", ");
  const replyRecipientLabel = m.from_name || m.from_email;

  return `
    <div class="mail-reader-pane">
      <!-- Barra superior minimalista de acciones con iconos -->
      <div class="mail-reader-toolbar">
        <button type="button" id="mail-mobile-back" class="md:hidden mail-icon-btn w-8 h-8 mr-1" title="Volver a la lista" aria-label="Volver">
          <i class="ri-arrow-left-line text-[17px]" aria-hidden="true"></i>
        </button>

        <button type="button" id="mail-btn-reply" class="mail-icon-btn w-8 h-8" title="Responder (editor completo)" aria-label="Responder">
          <i class="ri-reply-line text-[16px]" aria-hidden="true"></i>
        </button>
        <button type="button" id="mail-btn-reply-all" class="mail-icon-btn w-8 h-8" title="Responder a todos" aria-label="Responder a todos">
          <i class="ri-reply-all-line text-[16px]" aria-hidden="true"></i>
        </button>
        <button type="button" id="mail-btn-forward" class="mail-icon-btn w-8 h-8" title="Reenviar" aria-label="Reenviar">
          <i class="ri-share-forward-line text-[16px]" aria-hidden="true"></i>
        </button>

        <span class="mail-toolbar-sep" aria-hidden="true"></span>

        <button type="button" data-mail-star="${m.id}" data-starred="${m.is_starred ? "1" : "0"}"
          class="mail-icon-btn w-8 h-8 ${m.is_starred ? "text-amber-500" : ""}"
          title="${m.is_starred ? "Quitar de destacados" : "Destacar"}" aria-label="Destacar">
          <i class="${m.is_starred ? "ri-star-fill" : "ri-star-line"} text-[16px]" aria-hidden="true"></i>
        </button>
        <button type="button" id="mail-btn-toggle-unread" class="mail-icon-btn w-8 h-8" title="Marcar como no leído" aria-label="Marcar como no leído">
          <i class="ri-mail-unread-line text-[16px]" aria-hidden="true"></i>
        </button>
        ${
          m.folder_role !== "spam"
            ? `<button type="button" id="mail-btn-spam" class="mail-icon-btn warn w-8 h-8" title="Mover a Spam" aria-label="Mover a Spam">
                 <i class="ri-spam-2-line text-[16px]" aria-hidden="true"></i>
               </button>`
            : `<button type="button" id="mail-btn-not-spam" class="mail-icon-btn w-8 h-8 text-emerald-600 dark:text-emerald-400" title="No es spam (mover a Recibidos)" aria-label="No es spam">
                 <i class="ri-inbox-unarchive-line text-[16px]" aria-hidden="true"></i>
               </button>`
        }
        <button type="button" id="mail-btn-delete" class="mail-icon-btn danger w-8 h-8"
          title="${m.folder_role === "trash" ? "Eliminar definitivamente" : "Mover a papelera"}"
          aria-label="${m.folder_role === "trash" ? "Eliminar definitivamente" : "Mover a papelera"}">
          <i class="ri-delete-bin-line text-[16px]" aria-hidden="true"></i>
        </button>

        <div class="ml-auto flex items-center gap-2 text-[11.5px] mail-text-muted min-w-0">
          <span class="hidden sm:inline truncate max-w-[200px]" title="${esc(m.account_email)}">${esc(m.account_email)}</span>
        </div>
      </div>

      <!-- Contenido principal del correo -->
      <div class="flex-1 overflow-y-auto px-5 py-5 md:px-7 md:py-6 space-y-5">
        <!-- Remitente y fecha -->
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div class="flex items-center gap-3 min-w-0">
            ${renderAvatarBadge(m.from_name, m.from_email, m.sender_avatar_url, m.account_color, "w-10 h-10 text-xs")}
            <div class="min-w-0">
              <div class="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 text-[13.5px]">
                <span class="font-semibold mail-title">${esc(m.from_name || m.from_email)}</span>
                ${m.from_name ? `<span class="text-xs mail-text-muted">· ${esc(m.from_email)}</span>` : ""}
              </div>
              <div class="text-xs mail-text-muted mt-0.5 truncate">Para: ${esc(toText || m.account_email)}</div>
            </div>
          </div>
          <div class="text-right shrink-0 text-xs tabular-nums mail-text-muted">
            ${new Date(m.date).toLocaleString()}
          </div>
        </div>

        <!-- Asunto editorial -->
        <h2 class="text-[20px] leading-snug font-semibold tracking-[-0.02em] mail-title">${esc(m.subject)}</h2>

        ${
          m.has_remote_images && !state.showRemoteImages
            ? `<div class="px-3.5 py-2.5 rounded-[10px] bg-amber-500/10 border border-amber-500/20 flex items-center justify-between gap-3 text-xs text-amber-700 dark:text-amber-300">
                 <span class="inline-flex items-center gap-2">
                   <i class="ri-image-line text-sm shrink-0" aria-hidden="true"></i>
                   <span>Se bloquearon imágenes externas por privacidad</span>
                 </span>
                 <button type="button" id="mail-btn-show-images" class="h-7 px-2.5 rounded-lg bg-amber-600 text-white font-medium shrink-0">Mostrar imágenes</button>
               </div>`
            : ""
        }

        <div class="mail-html-body">${htmlBody}</div>

        ${
          atts.length > 0
            ? `<div class="space-y-2 pt-1">
                 <div class="text-xs font-medium mail-text-muted">Adjuntos (${atts.length})</div>
                 <div class="flex flex-wrap gap-2">
                   ${atts
                     .map(
                       (a) => `
                     <a href="/api/mail/messages/${m.id}/attachments/${a.id}?token=${encodeURIComponent(getMailAuthToken())}"
                       target="_blank"
                       class="mail-btn-subtle flex items-center gap-2 px-3 py-2 rounded-[10px] text-xs">
                       <i class="ri-attachment-2 text-sm shrink-0 mail-text-muted" aria-hidden="true"></i>
                       <span class="font-medium truncate max-w-[190px] mail-title">${esc(a.filename)}</span>
                       <span class="tabular-nums mail-text-muted">${formatBytes(a.size_bytes)}</span>
                     </a>
                   `
                     )
                     .join("")}
                 </div>
               </div>`
            : ""
        }
      </div>

      <!-- Respuesta rápida inline (1 clic sin salir del correo) -->
      <div class="mail-quick-reply">
        <div class="mail-quick-reply-box">
          <textarea id="mail-quick-reply-text" rows="2"
            placeholder="Responder rápido a ${esc(replyRecipientLabel)}... (Ctrl+Enter para enviar)"
            class="mail-quick-reply-textarea"></textarea>
          <div class="px-2.5 pb-2 pt-1 flex items-center justify-between gap-2">
            <button type="button" id="mail-quick-reply-expand"
              class="mail-icon-btn h-7 px-2 text-[11.5px] font-medium gap-1.5" title="Abrir editor completo con formato y adjuntos">
              <i class="ri-fullscreen-line text-[13px]" aria-hidden="true"></i>
              <span>Editor completo</span>
            </button>
            <button type="button" id="mail-quick-reply-send"
              class="mail-btn-primary h-7 px-3 rounded-[8px] text-[11.5px] font-semibold inline-flex items-center gap-1.5">
              <i class="ri-send-plane-2-line text-[13px]" aria-hidden="true"></i>
              <span>Enviar respuesta</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderAttachmentChips(): string {
  return state.composerAttachments
    .map(
      (a, i) => `
    <span class="px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[11px] flex items-center gap-1.5">
      ${esc(a.filename)} (${formatBytes(a.size)})
      <button type="button" data-rm-att="${i}" class="font-bold hover:text-rose-500">×</button>
    </span>
  `
    )
    .join("");
}

function renderComposerModal(): string {
  if (!state.composerOpen) return "";
  return `
    <dialog id="mail-composer-dialog" class="mail-native-dialog" aria-labelledby="mail-comp-title">
      <div class="w-full h-full rounded-2xl sm:rounded-2xl mail-modal-card flex flex-col max-h-[92dvh] overflow-hidden">
        <div class="px-4 py-3 mail-pane-header flex items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 rounded-full" style="background:var(--m-primary)"></span>
            <h3 id="mail-comp-title" class="text-sm font-semibold mail-title">Nuevo correo</h3>
          </div>
          <div class="flex items-center gap-1">
            <button type="button" id="mail-comp-expand" title="Ampliar / Reducir" aria-label="Ampliar" class="mail-toolbar-btn mail-text-muted"><i class="ri-fullscreen-line text-sm" aria-hidden="true"></i></button>
            <button type="button" id="mail-comp-close" aria-label="Cerrar" class="mail-toolbar-btn mail-text-muted"><i class="ri-close-line text-base" aria-hidden="true"></i></button>
          </div>
        </div>

        <div class="p-4 space-y-2.5 overflow-y-auto flex-1">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div>
              <label for="mail-comp-account" class="text-[11px] font-semibold mail-text-muted">De (Cuenta)</label>
              <select id="mail-comp-account" class="mail-input w-full mt-0.5 px-3 py-1.5 rounded-xl text-xs">
                ${state.accounts.map((a) => `<option value="${a.id}">${esc(a.displayName || a.email)} (${esc(a.email)})</option>`).join("")}
              </select>
            </div>
            <div>
              <div class="flex items-center justify-between">
                <label for="mail-comp-to" class="text-[11px] font-semibold mail-text-muted">Para</label>
                <button type="button" id="mail-comp-toggle-cc" class="text-[10.5px] font-semibold text-blue-500 hover:underline">CC / CCO</button>
              </div>
              <input id="mail-comp-to" type="text" autofocus placeholder="destinatario@dominio.com" class="mail-input w-full mt-0.5 px-3 py-1.5 rounded-xl text-xs" />
            </div>
          </div>

          <div id="mail-comp-cc-row" class="hidden grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div>
              <label for="mail-comp-cc" class="text-[11px] font-semibold mail-text-muted">CC</label>
              <input id="mail-comp-cc" type="text" placeholder="cc1@dominio.com, cc2@..." class="mail-input w-full mt-0.5 px-3 py-1.5 rounded-xl text-xs" />
            </div>
            <div>
              <label for="mail-comp-bcc" class="text-[11px] font-semibold mail-text-muted">CCO (Oculto)</label>
              <input id="mail-comp-bcc" type="text" placeholder="cco@dominio.com" class="mail-input w-full mt-0.5 px-3 py-1.5 rounded-xl text-xs" />
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <div class="sm:col-span-2">
              <label for="mail-comp-subject" class="text-[11px] font-semibold mail-text-muted">Asunto</label>
              <input id="mail-comp-subject" type="text" placeholder="Asunto del correo" class="mail-input w-full mt-0.5 px-3 py-1.5 rounded-xl text-xs" />
            </div>
            <div>
              <label for="mail-comp-template" class="text-[11px] font-semibold mail-text-muted">Plantilla rápida</label>
              <select id="mail-comp-template" class="mail-input w-full mt-0.5 px-2.5 py-1.5 rounded-xl text-xs">
                <option value="">Insertar plantilla...</option>
                <option value="saludo">Saludo corporativo</option>
                <option value="soporte">Seguimiento técnico</option>
                <option value="cobranza">Recordatorio de pago</option>
              </select>
            </div>
          </div>

          <div class="rounded-xl border mail-divider overflow-hidden">
            <div class="px-2 py-1.5 bg-slate-50 dark:bg-white/[0.04] border-b mail-divider flex flex-wrap items-center gap-1">
              <select id="mail-comp-block" title="Formato de bloque" class="mail-input px-1.5 py-1 rounded text-[11px]">
                <option value="P">Párrafo</option>
                <option value="H2">Título</option>
                <option value="H3">Subtítulo</option>
                <option value="BLOCKQUOTE">Cita</option>
              </select>
              <span class="w-px h-4 bg-slate-300 dark:bg-white/15 mx-0.5"></span>
              <button type="button" data-cmd="bold" title="Negrita" class="mail-toolbar-btn font-bold">B</button>
              <button type="button" data-cmd="italic" title="Cursiva" class="mail-toolbar-btn italic">I</button>
              <button type="button" data-cmd="underline" title="Subrayado" class="mail-toolbar-btn underline">U</button>
              <button type="button" data-cmd="strikeThrough" title="Tachado" class="mail-toolbar-btn line-through">S</button>
              <span class="w-px h-4 bg-slate-300 dark:bg-white/15 mx-0.5"></span>
              <label title="Color de texto" class="mail-toolbar-btn cursor-pointer flex items-center gap-1">
                <span class="text-[11px] font-bold">A</span>
                <input type="color" id="mail-comp-forecolor" value="#1e293b" class="w-4 h-4 p-0 border-0 bg-transparent cursor-pointer">
              </label>
              <label title="Resaltado" class="mail-toolbar-btn cursor-pointer flex items-center gap-1">
                <span class="text-[11px] px-1 rounded bg-amber-300 text-slate-900">ab</span>
                <input type="color" id="mail-comp-hilite" value="#fef08a" class="w-4 h-4 p-0 border-0 bg-transparent cursor-pointer">
              </label>
              <span class="w-px h-4 bg-slate-300 dark:bg-white/15 mx-0.5"></span>
              <button type="button" data-cmd="justifyLeft" title="Alinear izquierda" class="mail-toolbar-btn">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" d="M4 6h16M4 12h10M4 18h14"/></svg>
              </button>
              <button type="button" data-cmd="justifyCenter" title="Centrar" class="mail-toolbar-btn">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" d="M4 6h16M7 12h10M5 18h14"/></svg>
              </button>
              <button type="button" data-cmd="justifyRight" title="Alinear derecha" class="mail-toolbar-btn">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" d="M4 6h16M10 12h10M6 18h14"/></svg>
              </button>
              <span class="w-px h-4 bg-slate-300 dark:bg-white/15 mx-0.5"></span>
              <button type="button" data-cmd="insertUnorderedList" title="Lista con viñetas" class="mail-toolbar-btn">• Lista</button>
              <button type="button" data-cmd="insertOrderedList" title="Lista numerada" class="mail-toolbar-btn">1. Lista</button>
              <button type="button" data-cmd="insertHorizontalRule" title="Línea separadora" class="mail-toolbar-btn">—</button>
              <button type="button" id="mail-comp-link" title="Insertar enlace" class="mail-toolbar-btn">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/></svg>
              </button>
              <button type="button" data-cmd="removeFormat" title="Limpiar formato" class="mail-toolbar-btn">Limpiar</button>
            </div>
            <div id="mail-comp-editor" contenteditable="true" data-placeholder="Escribe tu mensaje aquí o arrastra archivos" class="mail-editor-area"></div>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <label class="cursor-pointer h-8 px-3 rounded-[9px] mail-btn-subtle text-xs font-medium inline-flex items-center gap-1.5">
              <svg class="w-3.5 h-3.5 mail-text-muted" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"/></svg>
              <span>Adjuntar archivos</span>
              <input type="file" id="mail-comp-files" multiple class="hidden" />
            </label>
            <div id="mail-comp-att-chips" class="flex flex-wrap items-center gap-1.5">
              ${renderAttachmentChips()}
            </div>
          </div>
        </div>

        <div class="px-4 py-3 border-t mail-divider flex items-center justify-between gap-2">
          <span class="text-[11px] mail-text-muted hidden sm:inline">Esc para cerrar</span>
          <div class="flex items-center gap-2 ml-auto">
            <button type="button" id="mail-comp-cancel" class="px-3.5 py-2 rounded-xl text-xs font-medium mail-btn-subtle">Cancelar</button>
            <button type="button" id="mail-comp-send" class="mail-btn-primary px-4 py-2 rounded-xl text-xs font-semibold shadow-sm">Enviar correo</button>
          </div>
        </div>
      </div>
    </dialog>
  `;
}

function buildSignatureHtml(opts: {
  style: string;
  name: string;
  role: string;
  company: string;
  phone: string;
  website: string;
  address: string;
  accent: string;
  avatarUrl: string;
  includeAvatar: boolean;
}): string {
  const name = esc(opts.name || "Tu Nombre");
  const role = esc(opts.role || "");
  const company = esc(opts.company || "");
  const phone = esc(opts.phone || "");
  const website = esc(opts.website || "");
  const address = esc(opts.address || "");
  const accent = /^#[0-9a-f]{3,8}$/i.test(opts.accent) ? opts.accent : "#2563eb";
  const cleanWeb = opts.website ? (/^https?:\/\//i.test(opts.website) ? opts.website : `https://${opts.website}`) : "";
  const avatarCell =
    opts.includeAvatar && opts.avatarUrl
      ? `<td style="padding-right:14px;vertical-align:top;"><img src="${esc(opts.avatarUrl)}" alt="${name}" width="54" height="54" style="width:54px;height:54px;border-radius:10px;object-fit:cover;display:block;" /></td>`
      : "";

  const metaParts: string[] = [];
  if (phone) metaParts.push(`<span style="color:#475569;">Tel: ${phone}</span>`);
  if (website) metaParts.push(`<a href="${esc(cleanWeb)}" target="_blank" style="color:${accent};text-decoration:none;font-weight:600;">${website}</a>`);
  if (address) metaParts.push(`<span style="color:#64748b;">${address}</span>`);
  const metaHtml = metaParts.join(' <span style="color:#cbd5e1;">·</span> ');

  if (opts.style === "minimal") {
    return `<table cellpadding="0" cellspacing="0" border="0" style="font-family:'Space Grotesk',Arial,sans-serif;font-size:13px;line-height:1.5;color:#111827;">
  <tr>
    ${avatarCell}
    <td style="vertical-align:top;">
      <div style="font-size:14px;font-weight:700;color:#111827;">${name}</div>
      ${role || company ? `<div style="font-size:12px;color:#475569;margin-top:1px;">${role}${role && company ? " — " : ""}<strong style="color:${accent};">${company}</strong></div>` : ""}
      ${metaHtml ? `<div style="font-size:11.5px;margin-top:6px;padding-top:6px;border-top:1px solid #e2e8f0;">${metaHtml}</div>` : ""}
    </td>
  </tr>
</table>`;
  }

  if (opts.style === "card") {
    return `<table cellpadding="0" cellspacing="0" border="0" style="font-family:'Space Grotesk',Arial,sans-serif;font-size:13px;line-height:1.5;color:#111827;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;">
  <tr>
    <td style="padding:12px 16px;">
      <table cellpadding="0" cellspacing="0" border="0">
        <tr>
          ${avatarCell}
          <td style="vertical-align:top;">
            <div style="font-size:14px;font-weight:700;color:#0f172a;">${name}</div>
            ${role || company ? `<div style="font-size:12px;color:${accent};font-weight:600;">${role}${role && company ? " · " : ""}${company}</div>` : ""}
            ${metaHtml ? `<div style="font-size:11.5px;margin-top:6px;">${metaHtml}</div>` : ""}
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`;
  }

  if (opts.style === "compact") {
    return `<div style="font-family:'Space Grotesk',Arial,sans-serif;font-size:12.5px;line-height:1.5;color:#111827;">
  <strong style="color:#0f172a;">${name}</strong>${role ? ` <span style="color:#64748b;">| ${role}</span>` : ""}${company ? ` <span style="color:${accent};font-weight:600;">· ${company}</span>` : ""}
  ${metaHtml ? `<div style="font-size:11.5px;margin-top:2px;">${metaHtml}</div>` : ""}
</div>`;
  }

  // Default: corporate (barra lateral)
  return `<table cellpadding="0" cellspacing="0" border="0" style="font-family:'Space Grotesk',Arial,sans-serif;font-size:13px;line-height:1.5;color:#111827;">
  <tr>
    ${avatarCell}
    <td style="border-left:3px solid ${accent};padding-left:12px;vertical-align:top;">
      <div style="font-size:14.5px;font-weight:700;color:#0f172a;">${name}</div>
      ${role || company ? `<div style="font-size:12px;color:#475569;margin-top:1px;">${role}${role && company ? " · " : ""}<span style="color:${accent};font-weight:600;">${company}</span></div>` : ""}
      ${metaHtml ? `<div style="font-size:11.5px;margin-top:6px;">${metaHtml}</div>` : ""}
    </td>
  </tr>
</table>`;
}

function renderAccountsModal(): string {
  if (!state.accountsModalOpen) return "";
  const editing = state.editingAccountId
    ? state.accounts.find((a) => a.id === state.editingAccountId) || null
    : null;

  return `
    <div class="fixed inset-0 z-[270] flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm sm:p-4">
      <div class="mail-accounts-modal-box">
        <!-- Header -->
        <div class="px-5 py-4 border-b mail-divider flex items-center justify-between gap-3 shrink-0">
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-9 h-9 rounded-[10px] flex items-center justify-center shrink-0" style="background:var(--m-primary-tint);color:var(--m-primary)">
              <i class="ri-mail-settings-line text-[18px]" aria-hidden="true"></i>
            </div>
            <div class="min-w-0">
              <h3 class="text-[15px] font-semibold tracking-[-0.01em] mail-title truncate">Mis cuentas de correo</h3>
              <p class="text-xs mail-text-muted mt-0.5 truncate">Se vinculan automáticamente a tu usuario y a la empresa activa</p>
            </div>
          </div>
          <button type="button" id="mail-acc-close" aria-label="Cerrar" class="mail-icon-btn w-8 h-8 shrink-0">
            <i class="ri-close-line text-[18px]" aria-hidden="true"></i>
          </button>
        </div>

        <!-- Body -->
        <div class="p-5 overflow-y-auto flex-1 space-y-5">
          ${
            state.accounts.length > 0
              ? `<div class="space-y-2.5">
                   <div class="flex items-center justify-between">
                     <span class="text-xs font-semibold mail-text-sec">Cuentas conectadas</span>
                     <button type="button" id="mail-acc-new" class="text-xs font-semibold mail-accent-link inline-flex items-center gap-1">
                       <i class="ri-add-line text-sm" aria-hidden="true"></i>
                       <span>Conectar otra cuenta</span>
                     </button>
                   </div>
                   <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                     ${state.accounts
                       .map(
                         (a) => `
                       <div class="p-3 rounded-xl border mail-divider flex items-center justify-between gap-2" style="background:var(--m-surface-subtle)">
                         <div class="min-w-0">
                           <div class="flex items-center gap-2">
                             <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${esc(a.color)}"></span>
                             <span class="text-xs font-semibold mail-title truncate">${esc(a.displayName || a.email)}</span>
                           </div>
                           <div class="text-[11px] mail-text-muted truncate mt-0.5">${esc(a.email)}</div>
                         </div>
                         <div class="flex items-center gap-1 shrink-0">
                           <button type="button" data-acc-edit="${a.id}" class="mail-btn-subtle h-7 px-2.5 rounded-lg text-[11px] font-medium">Editar</button>
                           <button type="button" data-acc-del="${a.id}" class="mail-icon-btn danger w-7 h-7" title="Eliminar cuenta" aria-label="Eliminar cuenta">
                             <i class="ri-delete-bin-line text-sm" aria-hidden="true"></i>
                           </button>
                         </div>
                       </div>
                     `
                       )
                       .join("")}
                   </div>
                 </div>`
              : ""
          }

          <form id="mail-acc-form" class="space-y-4 ${state.accounts.length > 0 ? "pt-4 border-t mail-divider" : ""}">
            <div class="flex items-center justify-between">
              <span class="text-[13px] font-semibold mail-title">
                ${editing ? `Editando cuenta: ${esc(editing.email)}` : "Conectar nueva cuenta (IMAP / SMTP)"}
              </span>
              <span class="text-[11px] mail-text-muted">Detección automática de servidor</span>
            </div>
            <div id="mail-acc-hint" class="hidden px-3 py-2 rounded-lg text-xs" style="background:var(--m-primary-tint);color:var(--m-primary)"></div>

            <!-- Identidad del buzón -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label for="mail-f-email" class="block text-[11.5px] font-medium mail-text-sec mb-1">Correo electrónico *</label>
                <input id="mail-f-email" type="email" required value="${esc(editing?.email || "")}" ${editing ? "readonly" : ""}
                  placeholder="soporte@tuempresa.com" class="mail-input w-full h-9 px-3 rounded-[9px] text-xs" />
              </div>
              <div>
                <label for="mail-f-name" class="block text-[11.5px] font-medium mail-text-sec mb-1">Nombre visible</label>
                <input id="mail-f-name" type="text" value="${esc(editing?.displayName || "")}" placeholder="Soporte TurboNetwork"
                  class="mail-input w-full h-9 px-3 rounded-[9px] text-xs" />
              </div>
              <div>
                <label for="mail-f-color" class="block text-[11.5px] font-medium mail-text-sec mb-1">Color identificador</label>
                <input id="mail-f-color" type="color" value="${esc(editing?.color || "#2563eb")}"
                  class="mail-input w-full h-9 p-1 rounded-[9px] cursor-pointer" />
              </div>
            </div>

            <!-- Credenciales -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label for="mail-f-user" class="block text-[11.5px] font-medium mail-text-sec mb-1">Usuario IMAP / SMTP</label>
                <input id="mail-f-user" type="text" value="${esc(editing?.username || "")}" placeholder="soporte@tuempresa.com"
                  class="mail-input w-full h-9 px-3 rounded-[9px] text-xs" />
              </div>
              <div>
                <label for="mail-f-pass" class="block text-[11.5px] font-medium mail-text-sec mb-1">Contraseña ${editing ? "(dejar vacío para mantener)" : "/ App Password *"}</label>
                <input id="mail-f-pass" type="password" ${editing ? "" : "required"} placeholder="••••••••••••"
                  class="mail-input w-full h-9 px-3 rounded-[9px] text-xs" />
              </div>
            </div>

            <!-- Servidores -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div class="col-span-2 sm:col-span-1">
                <label for="mail-f-imap-host" class="block text-[11.5px] font-medium mail-text-sec mb-1">Servidor IMAP *</label>
                <input id="mail-f-imap-host" type="text" required value="${esc(editing?.imapHost || "")}" placeholder="imap.gmail.com"
                  class="mail-input w-full h-9 px-3 rounded-[9px] text-xs" />
              </div>
              <div>
                <label for="mail-f-imap-port" class="block text-[11.5px] font-medium mail-text-sec mb-1">Puerto IMAP</label>
                <input id="mail-f-imap-port" type="number" required value="${editing?.imapPort || 993}"
                  class="mail-input w-full h-9 px-3 rounded-[9px] text-xs tabular-nums" />
              </div>
              <div class="col-span-2 sm:col-span-1">
                <label for="mail-f-smtp-host" class="block text-[11.5px] font-medium mail-text-sec mb-1">Servidor SMTP *</label>
                <input id="mail-f-smtp-host" type="text" required value="${esc(editing?.smtpHost || "")}" placeholder="smtp.gmail.com"
                  class="mail-input w-full h-9 px-3 rounded-[9px] text-xs" />
              </div>
              <div>
                <label for="mail-f-smtp-port" class="block text-[11.5px] font-medium mail-text-sec mb-1">Puerto SMTP</label>
                <input id="mail-f-smtp-port" type="number" required value="${editing?.smtpPort || 465}"
                  class="mail-input w-full h-9 px-3 rounded-[9px] text-xs tabular-nums" />
              </div>
            </div>

            <div class="flex flex-wrap gap-5 text-xs mail-text-sec">
              <label class="inline-flex items-center gap-2 cursor-pointer">
                <input id="mail-f-imap-ssl" type="checkbox" class="rounded" ${editing ? (editing.imapSecure ? "checked" : "") : "checked"} />
                <span>IMAP SSL/TLS</span>
              </label>
              <label class="inline-flex items-center gap-2 cursor-pointer">
                <input id="mail-f-smtp-ssl" type="checkbox" class="rounded" ${editing ? (editing.smtpSecure ? "checked" : "") : "checked"} />
                <span>SMTP SSL/TLS (465)</span>
              </label>
            </div>

            <!-- Foto de perfil -->
            <div class="space-y-2 pt-3 border-t mail-divider">
              <label class="block text-[11.5px] font-medium mail-text-sec">Foto de perfil del buzón (opcional)</label>
              <div class="flex flex-wrap items-center gap-3">
                <div id="mail-f-avatar-preview">
                  ${renderAvatarBadge(
                    editing?.displayName,
                    editing?.email,
                    state.clearAccountAvatar ? "" : (state.editingAvatarDataUrl || editing?.avatarUrl),
                    editing?.color || "#2563eb",
                    "w-10 h-10 text-xs"
                  )}
                </div>
                <label class="cursor-pointer h-8 px-3 rounded-[9px] mail-btn-subtle text-xs font-medium inline-flex items-center gap-1.5">
                  <i class="ri-image-add-line text-sm" aria-hidden="true"></i>
                  <span>Subir foto</span>
                  <input type="file" id="mail-f-avatar-file" accept="image/png,image/jpeg,image/webp,image/gif" class="hidden" />
                </label>
                ${
                  editing?.avatarUrl || state.editingAvatarDataUrl
                    ? `<button type="button" id="mail-f-avatar-clear" class="h-8 px-3 rounded-[9px] text-xs font-medium text-rose-500 hover:bg-rose-500/10 transition-colors">Quitar foto</button>`
                    : ""
                }
              </div>
            </div>

            <!-- Constructor Visual de Firma + HTML -->
            <div class="space-y-3 pt-3 border-t mail-divider">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span class="block text-[12px] font-semibold mail-title">Constructor de firma de correo</span>
                  <span class="text-[11px] mail-text-muted">Diseña tu firma profesional y se adjuntará automáticamente a tus correos</span>
                </div>
                <div class="inline-flex rounded-lg p-0.5 border mail-divider" style="background:var(--m-surface-subtle)">
                  <button type="button" id="mail-sig-tab-builder" class="h-7 px-2.5 rounded-md text-[11px] font-semibold mail-btn-primary">Constructor visual</button>
                  <button type="button" id="mail-sig-tab-html" class="h-7 px-2.5 rounded-md text-[11px] font-medium mail-text-sec">Código HTML</button>
                </div>
              </div>

              <!-- Panel Constructor Visual -->
              <div id="mail-sig-builder-panel" class="space-y-3 p-3.5 rounded-xl border mail-divider" style="background:var(--m-surface-subtle)">
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div>
                    <label class="block text-[11px] font-medium mail-text-sec mb-1">Estilo de firma</label>
                    <select id="mail-sb-style" class="mail-input w-full h-8 px-2.5 rounded-lg text-xs">
                      <option value="corporate">Corporativa (barra lateral)</option>
                      <option value="minimal">Minimalista</option>
                      <option value="card">Tarjeta moderna</option>
                      <option value="compact">Compacta (1 línea)</option>
                    </select>
                  </div>
                  <div>
                    <label class="block text-[11px] font-medium mail-text-sec mb-1">Nombre en firma</label>
                    <input id="mail-sb-name" type="text" value="${esc(editing?.displayName || "")}" placeholder="Ej: César Mendoza" class="mail-input w-full h-8 px-2.5 rounded-lg text-xs" />
                  </div>
                  <div>
                    <label class="block text-[11px] font-medium mail-text-sec mb-1">Cargo / Área</label>
                    <input id="mail-sb-role" type="text" placeholder="Ej: Gerente de Operaciones" class="mail-input w-full h-8 px-2.5 rounded-lg text-xs" />
                  </div>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div>
                    <label class="block text-[11px] font-medium mail-text-sec mb-1">Empresa</label>
                    <input id="mail-sb-company" type="text" placeholder="Ej: TurboNetwork Perú S.A.C." class="mail-input w-full h-8 px-2.5 rounded-lg text-xs" />
                  </div>
                  <div>
                    <label class="block text-[11px] font-medium mail-text-sec mb-1">Teléfono / WhatsApp</label>
                    <input id="mail-sb-phone" type="text" placeholder="Ej: +51 987 654 321" class="mail-input w-full h-8 px-2.5 rounded-lg text-xs" />
                  </div>
                  <div>
                    <label class="block text-[11px] font-medium mail-text-sec mb-1">Sitio web</label>
                    <input id="mail-sb-website" type="text" placeholder="Ej: turbonetwork.pe" class="mail-input w-full h-8 px-2.5 rounded-lg text-xs" />
                  </div>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 items-end">
                  <div class="sm:col-span-2">
                    <label class="block text-[11px] font-medium mail-text-sec mb-1">Dirección / Sede (opcional)</label>
                    <input id="mail-sb-address" type="text" placeholder="Ej: Av. Principal 450, Lima" class="mail-input w-full h-8 px-2.5 rounded-lg text-xs" />
                  </div>
                  <div class="flex items-center justify-between gap-2">
                    <label class="inline-flex items-center gap-1.5 text-[11px] mail-text-sec cursor-pointer">
                      <input id="mail-sb-avatar" type="checkbox" class="rounded" ${editing?.avatarUrl ? "checked" : ""} />
                      <span>Usar foto</span>
                    </label>
                    <button type="button" id="mail-sb-apply" class="mail-btn-subtle h-8 px-3 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1">
                      <i class="ri-magic-line text-xs" aria-hidden="true"></i>
                      <span>Generar firma</span>
                    </button>
                  </div>
                </div>

                <!-- Vista previa en vivo -->
                <div class="space-y-1">
                  <span class="block text-[10.5px] font-medium mail-text-muted">Vista previa en el correo</span>
                  <div id="mail-sb-preview" class="p-3.5 rounded-lg bg-white text-slate-900 border border-slate-200 overflow-x-auto min-h-[60px]">
                    ${editing?.signatureHtml || '<span style="color:#94a3b8;font-size:12px;">Completa tus datos arriba para previsualizar tu firma...</span>'}
                  </div>
                </div>
              </div>

              <!-- Panel Código HTML -->
              <div id="mail-sig-html-panel" class="hidden space-y-1.5">
                <label for="mail-f-sig" class="block text-[11.5px] font-medium mail-text-sec">Código HTML de la firma</label>
                <textarea id="mail-f-sig" rows="4" placeholder="<p><strong>Equipo Soporte</strong><br>TurboNetwork ISP</p>"
                  class="mail-input w-full px-3 py-2 rounded-[9px] text-xs font-mono">${esc(editing?.signatureHtml || "")}</textarea>
              </div>

              <div class="flex flex-wrap gap-5 text-xs mail-text-sec">
                <label class="inline-flex items-center gap-2 cursor-pointer">
                  <input id="mail-f-sig-new" type="checkbox" class="rounded" ${editing ? (editing.signatureDefaultNew ? "checked" : "") : "checked"} />
                  <span>Incluir firma en correos nuevos</span>
                </label>
                <label class="inline-flex items-center gap-2 cursor-pointer">
                  <input id="mail-f-sig-reply" type="checkbox" class="rounded" ${editing ? (editing.signatureDefaultReply ? "checked" : "") : "checked"} />
                  <span>Incluir firma en respuestas</span>
                </label>
              </div>
            </div>

            <div id="mail-acc-dns-box" class="hidden p-3 rounded-[10px] border mail-divider text-xs space-y-1" style="background:var(--m-surface-subtle)"></div>

            <!-- Footer de acciones -->
            <div class="flex flex-wrap items-center justify-between gap-2 pt-3 border-t mail-divider">
              <div class="flex flex-wrap items-center gap-2">
                <button type="button" id="mail-acc-test" class="mail-btn-subtle h-9 px-3.5 rounded-[9px] text-xs font-medium inline-flex items-center gap-1.5">
                  <i class="ri-plug-line text-sm" aria-hidden="true"></i>
                  <span>Probar conexión</span>
                </button>
                <button type="button" id="mail-acc-dns-check" class="mail-btn-subtle h-9 px-3.5 rounded-[9px] text-xs font-medium inline-flex items-center gap-1.5">
                  <i class="ri-shield-check-line text-sm" aria-hidden="true"></i>
                  <span>Verificar SPF / DMARC</span>
                </button>
              </div>
              <button type="submit" class="mail-btn-primary h-9 px-5 rounded-[9px] text-xs font-semibold inline-flex items-center gap-1.5 shadow-sm">
                <i class="ri-check-line text-sm" aria-hidden="true"></i>
                <span>${editing ? "Guardar cambios" : "Conectar y Guardar"}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `;
}

function bindEvents() {
  if (!rootEl) return;

  rootEl.querySelectorAll<HTMLElement>("[data-mail-folder]").forEach((btn) => {
    btn.onclick = () => {
      state.selectedFolderRole = btn.dataset.mailFolder || "inbox";
      state.selectedMessageId = null;
      state.detail = null;
      state.drawerOpen = false;
      loadMessages();
    };
  });

  rootEl.querySelectorAll<HTMLElement>("[data-mail-account]").forEach((btn) => {
    btn.onclick = () => {
      const val = btn.dataset.mailAccount;
      state.selectedAccountId = val === "all" ? null : Number(val);
      state.selectedMessageId = null;
      state.detail = null;
      state.drawerOpen = false;
      loadMessages();
    };
  });

  rootEl.querySelectorAll<HTMLElement>("[data-mail-open]").forEach((el) => {
    el.onclick = () => openMessage(Number(el.dataset.mailOpen));
  });

  rootEl.querySelectorAll<HTMLElement>("[data-mail-star]").forEach((btn) => {
    btn.onclick = (e) => toggleStar(Number(btn.dataset.mailStar), btn.dataset.starred === "1", e);
  });

  const bindClick = (id: string, fn: () => void) => {
    const el = document.getElementById(id);
    if (el) el.onclick = fn;
  };

  bindClick("mail-btn-compose", () => openComposer());
  bindClick("mail-btn-filter-toggle", () => { state.drawerOpen = !state.drawerOpen; render(); });
  bindClick("mail-mobile-back", () => { state.selectedMessageId = null; state.detail = null; render(); });
  bindClick("mail-btn-sync", () => syncAllNow());
  bindClick("mail-btn-unread-filter", () => { state.onlyUnread = !state.onlyUnread; loadMessages(); });
  bindClick("mail-btn-manage-accounts", () => { state.accountsModalOpen = true; state.editingAccountId = null; render(); });
  bindClick("mail-empty-connect", () => { state.accountsModalOpen = true; state.editingAccountId = null; render(); });
  bindClick("mail-reader-connect", () => { state.accountsModalOpen = true; state.editingAccountId = null; render(); });

  const accSelect = document.getElementById("mail-account-select") as HTMLSelectElement | null;
  if (accSelect) {
    accSelect.onchange = () => {
      state.selectedAccountId = accSelect.value === "all" ? null : Number(accSelect.value);
      state.selectedMessageId = null;
      state.detail = null;
      loadMessages();
    };
  }

  const searchInput = document.getElementById("mail-search-input") as HTMLInputElement | null;
  if (searchInput) {
    searchInput.onkeydown = (e) => {
      if (e.key === "Enter") {
        state.searchQuery = searchInput.value;
        loadMessages();
      }
    };
    searchInput.onsearch = () => {
      if (searchInput.value !== state.searchQuery) {
        state.searchQuery = searchInput.value;
        loadMessages();
      }
    };
  }

  // Acciones de lectura
  if (state.detail) {
    const m = state.detail.message;
    bindClick("mail-btn-show-images", () => { state.showRemoteImages = true; render(); });
    bindClick("mail-btn-toggle-unread", async () => {
      await mailApi(`/api/mail/messages/${m.id}`, { method: "PATCH", body: JSON.stringify({ isRead: false }) });
      const item = state.messages.find((x) => x.id === m.id);
      if (item) item.is_read = false;
      m.is_read = false;
      await loadAccountsAndFolders();
      render();
    });
    bindClick("mail-btn-spam", () => moveMessage(m.id, "spam"));
    bindClick("mail-btn-not-spam", () => moveMessage(m.id, "inbox"));
    bindClick("mail-btn-delete", () => deleteMessage(m.id, m.folder_role === "trash"));

    const quoteHtml = `<br><br><blockquote style="border-left:2px solid #cbd5e1;padding-left:10px;color:#64748b;">El ${new Date(m.date).toLocaleString()}, ${esc(m.from_name || m.from_email)} escribió:<br>${m.body_html_sanitized || esc(m.body_text)}</blockquote>`;

    bindClick("mail-btn-reply", () =>
      openComposer({
        accountId: m.account_id,
        to: m.reply_to || m.from_email,
        subject: m.subject.toLowerCase().startsWith("re:") ? m.subject : `Re: ${m.subject}`,
        htmlBody: quoteHtml,
        replyToMessageId: m.id,
        isReply: true,
      })
    );
    bindClick("mail-btn-reply-all", () => {
      const others = [...(m.to_list || []), ...(m.cc_list || [])]
        .map((x) => x.address)
        .filter((addr) => addr && addr.toLowerCase() !== m.account_email.toLowerCase() && addr.toLowerCase() !== m.from_email.toLowerCase());
      openComposer({
        accountId: m.account_id,
        to: m.from_email,
        cc: others.join(", "),
        subject: m.subject.toLowerCase().startsWith("re:") ? m.subject : `Re: ${m.subject}`,
        htmlBody: quoteHtml,
        replyToMessageId: m.id,
        isReply: true,
      });
    });
    bindClick("mail-btn-forward", () =>
      openComposer({
        accountId: m.account_id,
        subject: m.subject.toLowerCase().startsWith("fwd:") ? m.subject : `Fwd: ${m.subject}`,
        htmlBody: quoteHtml,
        isReply: true,
      })
    );

    // Respuesta rápida inline
    const quickText = document.getElementById("mail-quick-reply-text") as HTMLTextAreaElement | null;
    const quickSendBtn = document.getElementById("mail-quick-reply-send") as HTMLButtonElement | null;

    const sendQuickReply = async () => {
      const raw = (quickText?.value || "").trim();
      if (!raw) {
        quickText?.focus();
        return;
      }
      if (quickSendBtn) {
        quickSendBtn.disabled = true;
        quickSendBtn.style.opacity = "0.65";
      }
      try {
        const htmlReply = `<p>${esc(raw).replace(/\n/g, "<br>")}</p>${quoteHtml}`;
        await mailApi("/api/mail/send", {
          method: "POST",
          body: JSON.stringify({
            accountId: m.account_id,
            to: m.reply_to || m.from_email,
            subject: m.subject.toLowerCase().startsWith("re:") ? m.subject : `Re: ${m.subject}`,
            html: htmlReply,
            replyToMessageId: m.id,
            includeSignature: true,
          }),
        });
        if (quickText) quickText.value = "";
        toast("Respuesta enviada correctamente", "success");
        await loadMessages();
      } catch (err: any) {
        toast(err?.message || "No se pudo enviar la respuesta", "error");
      } finally {
        if (quickSendBtn) {
          quickSendBtn.disabled = false;
          quickSendBtn.style.opacity = "1";
        }
      }
    };

    if (quickSendBtn) quickSendBtn.onclick = sendQuickReply;
    if (quickText) {
      quickText.onkeydown = (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
          e.preventDefault();
          sendQuickReply();
        }
      };
    }

    bindClick("mail-quick-reply-expand", () => {
      const draft = (quickText?.value || "").trim();
      const draftHtml = draft ? `<p>${esc(draft).replace(/\n/g, "<br>")}</p>${quoteHtml}` : quoteHtml;
      openComposer({
        accountId: m.account_id,
        to: m.reply_to || m.from_email,
        subject: m.subject.toLowerCase().startsWith("re:") ? m.subject : `Re: ${m.subject}`,
        htmlBody: draftHtml,
        replyToMessageId: m.id,
        isReply: true,
      });
    });
  }

  // Composer events
  if (state.composerOpen) {
    const dialogEl = document.getElementById("mail-composer-dialog") as HTMLDialogElement | null;
    if (dialogEl && !dialogEl.open) {
      try { dialogEl.showModal(); } catch {}
      dialogEl.addEventListener("close", () => {
        if (state.composerOpen) {
          state.composerOpen = false;
          render();
        }
      });
    }

    const closeComposer = () => {
      state.composerOpen = false;
      if (dialogEl?.open) dialogEl.close();
      render();
    };

    bindClick("mail-comp-close", closeComposer);
    bindClick("mail-comp-cancel", closeComposer);
    bindClick("mail-comp-expand", () => {
      dialogEl?.classList.toggle("mail-composer-expanded");
    });
    bindClick("mail-comp-toggle-cc", () => {
      document.getElementById("mail-comp-cc-row")?.classList.toggle("hidden");
    });

    rootEl.querySelectorAll<HTMLElement>("[data-cmd]").forEach((btn) => {
      btn.onclick = () => {
        document.execCommand(btn.dataset.cmd || "", false);
        document.getElementById("mail-comp-editor")?.focus();
      };
    });

    const blockSel = document.getElementById("mail-comp-block") as HTMLSelectElement | null;
    if (blockSel) {
      blockSel.onchange = () => {
        document.execCommand("formatBlock", false, `<${blockSel.value}>`);
        document.getElementById("mail-comp-editor")?.focus();
      };
    }

    const foreEl = document.getElementById("mail-comp-forecolor") as HTMLInputElement | null;
    if (foreEl) {
      foreEl.onchange = () => document.execCommand("foreColor", false, foreEl.value);
    }
    const hiliteEl = document.getElementById("mail-comp-hilite") as HTMLInputElement | null;
    if (hiliteEl) {
      hiliteEl.onchange = () => document.execCommand("hiliteColor", false, hiliteEl.value);
    }

    const tplSel = document.getElementById("mail-comp-template") as HTMLSelectElement | null;
    if (tplSel) {
      tplSel.onchange = () => {
        const editor = document.getElementById("mail-comp-editor");
        const subj = document.getElementById("mail-comp-subject") as HTMLInputElement | null;
        if (!editor) return;
        const map: Record<string, { subject: string; body: string }> = {
          saludo: {
            subject: "Comunicación importante - TurboNetwork",
            body: "<p>Estimado(a) cliente,</p><p>Esperamos que se encuentre muy bien. Nos comunicamos con usted para brindarle la siguiente información:</p><p><br></p>",
          },
          soporte: {
            subject: "Actualización de soporte técnico",
            body: "<p>Hola,</p><p>Hemos revisado su reporte técnico y nuestro equipo ya se encuentra trabajando en su solicitud. Le mantendremos informado por este medio.</p>",
          },
          cobranza: {
            subject: "Recordatorio de estado de cuenta",
            body: "<p>Estimado(a) cliente,</p><p>Le recordamos amablemente que su recibo del servicio de internet se encuentra próximo a vencer. Puede realizar el pago y enviarnos su comprobante respondiendo a este correo.</p>",
          },
        };
        const chosen = map[tplSel.value];
        if (chosen) {
          if (subj && !subj.value.trim()) subj.value = chosen.subject;
          editor.innerHTML = chosen.body + editor.innerHTML;
          tplSel.value = "";
        }
      };
    }

    bindClick("mail-comp-link", () => {
      const url = prompt("URL del enlace (https://...):");
      if (url) document.execCommand("createLink", false, url);
    });

    const refreshAttachmentChips = () => {
      const box = document.getElementById("mail-comp-att-chips");
      if (!box) return;
      box.innerHTML = renderAttachmentChips();
      box.querySelectorAll<HTMLElement>("[data-rm-att]").forEach((btn) => {
        btn.onclick = () => {
          state.composerAttachments.splice(Number(btn.dataset.rmAtt), 1);
          refreshAttachmentChips();
        };
      });
    };

    const addFiles = async (files: File[]) => {
      for (const f of files) {
        const b64 = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => {
            const res = String(reader.result || "");
            resolve(res.includes(",") ? res.split(",")[1] : res);
          };
          reader.onerror = () => reject(reader.error);
          reader.readAsDataURL(f);
        });
        state.composerAttachments.push({
          filename: f.name,
          contentBase64: b64,
          contentType: f.type || "application/octet-stream",
          size: f.size,
        });
      }
      refreshAttachmentChips();
    };

    const fileInput = document.getElementById("mail-comp-files") as HTMLInputElement | null;
    if (fileInput) {
      fileInput.onchange = async () => {
        await addFiles(Array.from(fileInput.files || []));
        fileInput.value = "";
      };
    }

    const editorDrop = document.getElementById("mail-comp-editor");
    if (editorDrop) {
      editorDrop.ondragover = (e) => { e.preventDefault(); };
      editorDrop.ondrop = async (e) => {
        if (e.dataTransfer?.files?.length) {
          e.preventDefault();
          await addFiles(Array.from(e.dataTransfer.files));
        }
      };
    }

    refreshAttachmentChips();

    bindClick("mail-comp-send", async () => {
      const accountId = Number((document.getElementById("mail-comp-account") as HTMLSelectElement).value);
      const to = (document.getElementById("mail-comp-to") as HTMLInputElement).value;
      const cc = (document.getElementById("mail-comp-cc") as HTMLInputElement)?.value || "";
      const bcc = (document.getElementById("mail-comp-bcc") as HTMLInputElement)?.value || "";
      const subject = (document.getElementById("mail-comp-subject") as HTMLInputElement).value;
      const html = (document.getElementById("mail-comp-editor") as HTMLElement).innerHTML;
      try {
        await mailApi("/api/mail/send", {
          method: "POST",
          body: JSON.stringify({
            accountId,
            to,
            cc,
            bcc,
            subject,
            html,
            replyToMessageId: state.replyToMessageId || undefined,
            includeSignature: false, // ya se insertó en el editor
            attachments: state.composerAttachments,
          }),
        });
        state.composerOpen = false;
        if (dialogEl?.open) dialogEl.close();
        toast("Correo enviado correctamente", "success");
        await loadMessages();
      } catch (err: any) {
        toast(err?.message || "No se pudo enviar el correo", "error");
      }
    });
  }

  // Accounts modal events
  if (state.accountsModalOpen) {
    bindClick("mail-acc-close", () => {
      state.accountsModalOpen = false;
      state.editingAvatarDataUrl = "";
      state.clearAccountAvatar = false;
      render();
    });
    bindClick("mail-acc-new", () => {
      state.editingAccountId = null;
      state.editingAvatarDataUrl = "";
      state.clearAccountAvatar = false;
      render();
    });
    rootEl.querySelectorAll<HTMLElement>("[data-acc-edit]").forEach((btn) => {
      btn.onclick = () => {
        state.editingAccountId = Number(btn.dataset.accEdit);
        state.editingAvatarDataUrl = "";
        state.clearAccountAvatar = false;
        render();
      };
    });
    rootEl.querySelectorAll<HTMLElement>("[data-acc-del]").forEach((btn) => {
      btn.onclick = async () => {
        if (!confirm("¿Eliminar esta cuenta y sus correos sincronizados en este tenant?")) return;
        await mailApi(`/api/mail/accounts/${btn.dataset.accDel}`, { method: "DELETE" });
        if (state.editingAccountId === Number(btn.dataset.accDel)) state.editingAccountId = null;
        await loadAccountsAndFolders();
        await loadMessages();
        toast("Cuenta eliminada", "success");
      };
    });

    const emailEl = document.getElementById("mail-f-email") as HTMLInputElement | null;
    if (emailEl && !state.editingAccountId) {
      emailEl.onblur = async () => {
        const val = emailEl.value.trim();
        if (!val.includes("@")) return;
        try {
          const preset = await mailApi<any>(`/api/mail/accounts/autodetect?email=${encodeURIComponent(val)}`);
          const userEl = document.getElementById("mail-f-user") as HTMLInputElement;
          const imapH = document.getElementById("mail-f-imap-host") as HTMLInputElement;
          const imapP = document.getElementById("mail-f-imap-port") as HTMLInputElement;
          const imapS = document.getElementById("mail-f-imap-ssl") as HTMLInputElement;
          const smtpH = document.getElementById("mail-f-smtp-host") as HTMLInputElement;
          const smtpP = document.getElementById("mail-f-smtp-port") as HTMLInputElement;
          const smtpS = document.getElementById("mail-f-smtp-ssl") as HTMLInputElement;
          const hintEl = document.getElementById("mail-acc-hint");
          if (userEl && !userEl.value) userEl.value = val;
          if (imapH) imapH.value = preset.imapHost || "";
          if (imapP) imapP.value = String(preset.imapPort || 993);
          if (imapS) imapS.checked = Boolean(preset.imapSecure);
          if (smtpH) smtpH.value = preset.smtpHost || "";
          if (smtpP) smtpP.value = String(preset.smtpPort || 465);
          if (smtpS) smtpS.checked = Boolean(preset.smtpSecure);
          if (hintEl && preset.hint) {
            hintEl.textContent = preset.hint;
            hintEl.classList.remove("hidden");
          }
        } catch {}
      };
    }

    const collectForm = () => ({
      email: (document.getElementById("mail-f-email") as HTMLInputElement).value.trim(),
      displayName: (document.getElementById("mail-f-name") as HTMLInputElement).value.trim(),
      color: (document.getElementById("mail-f-color") as HTMLInputElement).value,
      username: (document.getElementById("mail-f-user") as HTMLInputElement).value.trim(),
      password: (document.getElementById("mail-f-pass") as HTMLInputElement).value,
      imapHost: (document.getElementById("mail-f-imap-host") as HTMLInputElement).value.trim(),
      imapPort: Number((document.getElementById("mail-f-imap-port") as HTMLInputElement).value),
      imapSecure: (document.getElementById("mail-f-imap-ssl") as HTMLInputElement).checked,
      smtpHost: (document.getElementById("mail-f-smtp-host") as HTMLInputElement).value.trim(),
      smtpPort: Number((document.getElementById("mail-f-smtp-port") as HTMLInputElement).value),
      smtpSecure: (document.getElementById("mail-f-smtp-ssl") as HTMLInputElement).checked,
      signatureHtml: (document.getElementById("mail-f-sig") as HTMLTextAreaElement).value,
      signatureDefaultNew: (document.getElementById("mail-f-sig-new") as HTMLInputElement).checked,
      signatureDefaultReply: (document.getElementById("mail-f-sig-reply") as HTMLInputElement).checked,
      avatarDataUrl: state.editingAvatarDataUrl || undefined,
      clearAvatar: state.clearAccountAvatar || undefined,
    });

    const avatarInput = document.getElementById("mail-f-avatar-file") as HTMLInputElement | null;
    if (avatarInput) {
      avatarInput.onchange = () => {
        const f = avatarInput.files?.[0];
        if (!f) return;
        if (f.size > 2 * 1024 * 1024) {
          toast("La imagen debe pesar menos de 2 MB", "error");
          return;
        }
        const reader = new FileReader();
        reader.onload = () => {
          state.editingAvatarDataUrl = String(reader.result || "");
          state.clearAccountAvatar = false;
          const prev = document.getElementById("mail-f-avatar-preview");
          if (prev) {
            prev.innerHTML = renderAvatarBadge(
              (document.getElementById("mail-f-name") as HTMLInputElement)?.value,
              (document.getElementById("mail-f-email") as HTMLInputElement)?.value,
              state.editingAvatarDataUrl,
              (document.getElementById("mail-f-color") as HTMLInputElement)?.value || "#3b82f6",
              "w-11 h-11 text-sm"
            );
          }
        };
        reader.readAsDataURL(f);
      };
    }

    bindClick("mail-f-avatar-clear", () => {
      state.editingAvatarDataUrl = "";
      state.clearAccountAvatar = true;
      const prev = document.getElementById("mail-f-avatar-preview");
      if (prev) {
        prev.innerHTML = renderAvatarBadge(
          (document.getElementById("mail-f-name") as HTMLInputElement)?.value,
          (document.getElementById("mail-f-email") as HTMLInputElement)?.value,
          "",
          (document.getElementById("mail-f-color") as HTMLInputElement)?.value || "#3b82f6",
          "w-11 h-11 text-sm"
        );
      }
    });

    // Constructor visual de firmas
    const sigTabBuilder = document.getElementById("mail-sig-tab-builder");
    const sigTabHtml = document.getElementById("mail-sig-tab-html");
    const sigBuilderPanel = document.getElementById("mail-sig-builder-panel");
    const sigHtmlPanel = document.getElementById("mail-sig-html-panel");
    const sigTextarea = document.getElementById("mail-f-sig") as HTMLTextAreaElement | null;
    const sigPreview = document.getElementById("mail-sb-preview");

    const switchSigTab = (mode: "builder" | "html") => {
      if (sigBuilderPanel) sigBuilderPanel.classList.toggle("hidden", mode !== "builder");
      if (sigHtmlPanel) sigHtmlPanel.classList.toggle("hidden", mode !== "html");
      if (sigTabBuilder) {
        sigTabBuilder.className = mode === "builder"
          ? "h-7 px-2.5 rounded-md text-[11px] font-semibold mail-btn-primary"
          : "h-7 px-2.5 rounded-md text-[11px] font-medium mail-text-sec";
      }
      if (sigTabHtml) {
        sigTabHtml.className = mode === "html"
          ? "h-7 px-2.5 rounded-md text-[11px] font-semibold mail-btn-primary"
          : "h-7 px-2.5 rounded-md text-[11px] font-medium mail-text-sec";
      }
    };

    if (sigTabBuilder) sigTabBuilder.onclick = () => switchSigTab("builder");
    if (sigTabHtml) sigTabHtml.onclick = () => switchSigTab("html");

    const updateSignatureFromBuilder = (showFeedback = false) => {
      const style = (document.getElementById("mail-sb-style") as HTMLSelectElement | null)?.value || "corporate";
      const name = (document.getElementById("mail-sb-name") as HTMLInputElement | null)?.value.trim() || "";
      const role = (document.getElementById("mail-sb-role") as HTMLInputElement | null)?.value.trim() || "";
      const company = (document.getElementById("mail-sb-company") as HTMLInputElement | null)?.value.trim() || "";
      const phone = (document.getElementById("mail-sb-phone") as HTMLInputElement | null)?.value.trim() || "";
      const website = (document.getElementById("mail-sb-website") as HTMLInputElement | null)?.value.trim() || "";
      const address = (document.getElementById("mail-sb-address") as HTMLInputElement | null)?.value.trim() || "";
      const includeAvatar = Boolean((document.getElementById("mail-sb-avatar") as HTMLInputElement | null)?.checked);
      const accent =
        (document.getElementById("mail-f-color") as HTMLInputElement | null)?.value ||
        getComputedStyle(document.documentElement).getPropertyValue("--brand-primary").trim() ||
        "#2563eb";
      const editingAcc = state.editingAccountId ? state.accounts.find((a) => a.id === state.editingAccountId) : null;
      const avatarUrl = state.clearAccountAvatar ? "" : (state.editingAvatarDataUrl || editingAcc?.avatarUrl || "");

      if (!name && !role && !company && !phone && !website && !address) return;
      const html = buildSignatureHtml({ style, name, role, company, phone, website, address, accent, avatarUrl, includeAvatar });
      if (sigTextarea) sigTextarea.value = html;
      if (sigPreview) sigPreview.innerHTML = html;
      if (showFeedback) toast("Firma generada y aplicada", "success");
    };

    ["mail-sb-style", "mail-sb-name", "mail-sb-role", "mail-sb-company", "mail-sb-phone", "mail-sb-website", "mail-sb-address", "mail-sb-avatar", "mail-f-color"].forEach((fid) => {
      const el = document.getElementById(fid);
      if (el) {
        el.addEventListener("input", () => updateSignatureFromBuilder(false));
        el.addEventListener("change", () => updateSignatureFromBuilder(false));
      }
    });
    if (sigTextarea) {
      sigTextarea.addEventListener("input", () => {
        if (sigPreview) sigPreview.innerHTML = sigTextarea.value || '<span style="color:#94a3b8;font-size:12px;">Sin firma</span>';
      });
    }
    bindClick("mail-sb-apply", () => updateSignatureFromBuilder(true));

    bindClick("mail-acc-dns-check", async () => {
      const emailVal = (document.getElementById("mail-f-email") as HTMLInputElement)?.value.trim();
      if (!emailVal || !emailVal.includes("@")) {
        toast("Ingresa un correo válido para verificar DNS", "info");
        return;
      }
      const box = document.getElementById("mail-acc-dns-box");
      if (box) {
        box.classList.remove("hidden");
        box.innerHTML = `<span class="mail-text-muted">Consultando SPF, DKIM y DMARC de ${esc(emailVal.split("@")[1])}...</span>`;
      }
      try {
        const r = await mailApi<any>(`/api/mail/deliverability?email=${encodeURIComponent(emailVal)}`);
        if (box) {
          box.innerHTML = `
            <div class="font-bold mail-title">Diagnóstico DNS (${esc(r.domain)})</div>
            <div class="flex flex-wrap gap-2">
              <span class="${r.spf.ok ? "text-emerald-500" : "text-rose-500"}">SPF: ${r.spf.ok ? "OK" : "Falta"}</span>
              <span class="${r.dkim.ok ? "text-emerald-500" : "text-amber-500"}">DKIM: ${r.dkim.ok ? "OK" : "No detectado"}</span>
              <span class="${r.dmarc.ok ? "text-emerald-500" : "text-amber-500"}">DMARC: ${esc(r.dmarc.policy)}</span>
            </div>
            ${(r.recommendations || []).map((rec: string) => `<div class="text-amber-500">• ${esc(rec)}</div>`).join("")}
          `;
        }
      } catch (err: any) {
        if (box) box.innerHTML = `<span class="text-rose-500">${esc(err?.message || "Error consultando DNS")}</span>`;
      }
    });

    bindClick("mail-acc-test", async () => {
      try {
        toast("Probando conexión IMAP/SMTP...", "info");
        const res = await mailApi<any>("/api/mail/accounts/test", {
          method: "POST",
          body: JSON.stringify(collectForm()),
        });
        if (res.imapOk && res.smtpOk) {
          toast(`Conexión exitosa (${res.foldersCount} carpetas encontradas)`, "success");
        } else {
          toast(res.error || "Falló la prueba de conexión", "error");
        }
      } catch (err: any) {
        toast(err?.message || "Error probando conexión", "error");
      }
    });

    const form = document.getElementById("mail-acc-form") as HTMLFormElement | null;
    if (form) {
      form.onsubmit = async (e) => {
        e.preventDefault();
        const payload = collectForm();
        try {
          if (state.editingAccountId) {
            await mailApi(`/api/mail/accounts/${state.editingAccountId}`, {
              method: "PUT",
              body: JSON.stringify(payload),
            });
            toast("Cuenta y firma actualizadas", "success");
          } else {
            await mailApi("/api/mail/accounts", {
              method: "POST",
              body: JSON.stringify(payload),
            });
            toast("Cuenta conectada correctamente. Sincronizando...", "success");
          }
          state.accountsModalOpen = false;
          await loadAccountsAndFolders();
          await loadMessages();
        } catch (err: any) {
          toast(err?.message || "No se pudo guardar la cuenta", "error");
        }
      };
    }
  }
}

function renderUnconfiguredView(): string {
  return `
    <div class="mail-unconfigured-stage">
      <div class="max-w-sm w-full text-center space-y-4">
        <div class="w-12 h-12 mx-auto rounded-2xl flex items-center justify-center" style="background:var(--m-primary-tint);color:var(--m-primary)">
          <i class="ri-mail-settings-line text-2xl" aria-hidden="true"></i>
        </div>
        <div class="space-y-1.5">
          <h2 class="text-[18px] font-semibold tracking-[-0.02em] mail-title">Sin correo configurado</h2>
          <p class="text-xs mail-text-muted leading-relaxed">
            Conecta tu cuenta corporativa o Gmail para empezar a recibir, leer y responder correos desde esta empresa.
          </p>
        </div>
        <div class="pt-1">
          <button type="button" id="mail-empty-connect"
            class="mail-btn-primary h-10 px-5 rounded-[10px] text-xs font-semibold inline-flex items-center gap-2 shadow-sm">
            <i class="ri-mail-add-line text-[15px]" aria-hidden="true"></i>
            <span>Configurar correo</span>
          </button>
        </div>
      </div>
    </div>
  `;
}

function render() {
  if (!rootEl) return;
  const shellClasses = [
    "mail-shell",
    state.drawerOpen ? "mail-drawer-open" : "",
    state.selectedMessageId ? "mail-mobile-reading" : "",
  ]
    .filter(Boolean)
    .join(" ");

  rootEl.innerHTML = `
    ${
      state.accounts.length === 0
        ? renderUnconfiguredView()
        : `<div class="${shellClasses}">
             ${renderMessageList()}
             ${renderReader()}
           </div>`
    }
    ${renderComposerModal()}
    ${renderAccountsModal()}
  `;
  bindEvents();
}

export async function mountMailModule(forceReload = false) {
  rootEl = document.getElementById("mail-inbox-root");
  if (!rootEl) return;

  const tenant = getActiveTenantId();
  if (forceReload || tenant !== lastTenantMounted) {
    lastTenantMounted = tenant;
    state.selectedAccountId = null;
    state.selectedMessageId = null;
    state.detail = null;
    await loadAccountsAndFolders();
    await loadMessages();
    connectSse();
  } else {
    render();
  }
}

(window as any).TurboMail = {
  mount: mountMailModule,
  openComposer,
  startRealtimeNotifications,
};
