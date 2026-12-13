import {
  ConversationNoteItem,
  CrmTagItem,
  OmnichannelConversation,
  OmnichannelMessage,
  UserItem,
} from './types';
import { showSystemToast } from './theme-engine';
import { renderTicketCardDataUrl, getTicketStatusLabel, TicketCardData } from './ticket-card';

export type CrmRightTab = 'profile' | 'tickets' | 'notes';

function esc(val: unknown): string {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmtMoney(v: any): string {
  if (typeof (window as any).formatCurrency === 'function') {
    return (window as any).formatCurrency(v);
  }
  return `S/ ${Number(v || 0).toFixed(2)}`;
}

function calcMonthsActive(customer: any): number {
  const rawDate =
    customer?.installationDate ||
    customer?.installedAt ||
    customer?.createdAt ||
    customer?.created_at ||
    customer?.registeredAt;
  if (!rawDate) return 0;
  const d = new Date(rawDate);
  if (Number.isNaN(d.getTime())) return 0;
  const now = new Date();
  const months =
    (now.getFullYear() - d.getFullYear()) * 12 + (now.getMonth() - d.getMonth());
  return Math.max(1, months);
}

export interface CrmPanelRenderInput {
  conv: OmnichannelConversation;
  customer: any | null;
  activeTab: CrmRightTab;
  tags: CrmTagItem[];
  notes: ConversationNoteItem[];
  messages?: OmnichannelMessage[];
  oltBadgeHtml?: string;
  oltStatusKey?: 'ok' | 'los' | 'power' | 'critical' | null;
  draftNote?: string;
}

/**
 * Renderiza el Panel CRM Derecho unificado con 3 pestañas:
 * 1) Perfil & Recibos (datos registrados, KPIs de meses de servicio / tickets / plan, historial de recibos)
 * 2) Tickets (historial de tickets de soporte y órdenes técnicas)
 * 3) Etiquetas y Notas (gestión de etiquetas CRM + notas internas del chat)
 */
export function renderCrmRightPanelHtml(input: CrmPanelRenderInput): string {
  const { conv, customer, activeTab, tags, notes, messages = [], oltBadgeHtml = '', oltStatusKey = null, draftNote = '' } = input;
  const convTags = new Set<string>(Array.isArray(conv.tags) ? conv.tags : []);
  const chatTags = tags.filter((t) => t.scope === 'chat' || t.scope === 'both');
  const monthsActive = customer ? calcMonthsActive(customer) : 0;

  // Extraer galería de imágenes, videos y documentos del historial del chat
  const mediaVisualItems = messages
    .filter((m) => (m.media_type === 'image' || m.media_type === 'video') && Boolean(m.media_url))
    .slice()
    .reverse();
  const docItems = messages
    .filter((m) => m.media_type === 'document' && Boolean(m.media_url))
    .slice()
    .reverse();
  const totalGalleryCount = mediaVisualItems.length + docItems.length;

  const renderGalleryTile = (m: OmnichannelMessage, extraCount = 0) => {
    const isVideo = m.media_type === 'video';
    const title = m.media_filename || (isVideo ? 'Video del chat' : 'Imagen del chat');
    return `
      <button
        type="button"
        class="m3-crm-media-tile js-crm-open-media"
        data-media-type="${isVideo ? 'video' : 'image'}"
        data-media-url="${esc(m.media_url)}"
        data-media-title="${esc(title)}"
        title="${esc(title)}"
      >
        ${
          isVideo
            ? `<video src="${esc(m.media_url)}#t=0.1" muted playsinline preload="metadata"></video>
               <span class="m3-crm-media-play" aria-hidden="true"><i class="ri-play-fill"></i></span>`
            : `<img src="${esc(m.media_url)}" alt="${esc(title)}" loading="lazy" />`
        }
        ${extraCount > 0 ? `<span class="m3-crm-media-more">+${extraCount}</span>` : ''}
      </button>
    `;
  };

  const renderDocRow = (m: OmnichannelMessage) => {
    const fname = m.media_filename || 'Documento adjunto';
    const ext = fname.includes('.') ? fname.split('.').pop()?.toUpperCase() || 'DOC' : 'DOC';
    const isPdf = ext === 'PDF' || String(m.media_mimetype || '').includes('pdf');
    const isSheet = ['XLS', 'XLSX', 'CSV'].includes(ext);
    const toneCls = isPdf ? 'is-pdf' : isSheet ? 'is-sheet' : 'is-doc';
    const iconCls = isPdf ? 'ri-file-pdf-2-line' : isSheet ? 'ri-file-excel-2-line' : 'ri-file-text-line';
    return `
      <button
        type="button"
        class="m3-crm-doc-row js-crm-open-media"
        data-media-type="document"
        data-media-url="${esc(m.media_url)}"
        data-media-title="${esc(fname)}"
      >
        <span class="m3-crm-doc-ico ${toneCls}"><i class="${iconCls}"></i></span>
        <span class="m3-crm-doc-info">
          <strong class="m3-crm-doc-name">${esc(fname)}</strong>
          <span class="m3-crm-doc-meta">${esc(ext)} · ${esc(m.time_label || '')}</span>
        </span>
        <i class="ri-external-link-line m3-crm-doc-arrow"></i>
      </button>
    `;
  };

  const galleryCardHtml = `
    <div class="crm-rp-block" id="crm-rp-media-block">
      <div class="crm-rp-block-head">
        <span style="display:inline-flex;align-items:center;gap:6px;">
          <i class="ri-gallery-line"></i>
          <span>Multimedia y archivos</span>
        </span>
        <span class="crm-rp-count-pill">${totalGalleryCount}</span>
      </div>

      ${
        totalGalleryCount === 0
          ? `<div class="crm-rp-empty">Sin imágenes, videos ni documentos en este chat.</div>`
          : `
            <div class="m3-crm-media-subtabs" role="tablist">
              <button type="button" class="m3-crm-media-subtab js-crm-media-subtab active" data-subtab="media">
                Fotos y videos (${mediaVisualItems.length})
              </button>
              <button type="button" class="m3-crm-media-subtab js-crm-media-subtab" data-subtab="docs">
                Documentos (${docItems.length})
              </button>
            </div>

            <div class="m3-crm-media-pane" id="crm-rp-media-pane-visual">
              ${
                mediaVisualItems.length === 0
                  ? `<div class="crm-rp-empty">No hay imágenes ni videos compartidos.</div>`
                  : `<div class="m3-crm-media-grid" id="crm-rp-media-grid">
                      ${mediaVisualItems
                        .slice(0, 6)
                        .map((m, i) =>
                          renderGalleryTile(m, i === 5 && mediaVisualItems.length > 6 ? mediaVisualItems.length - 6 : 0)
                        )
                        .join('')}
                    </div>
                    ${
                      mediaVisualItems.length > 6
                        ? `<div class="m3-crm-media-grid is-hidden" id="crm-rp-media-grid-extra" style="display:none;margin-top:6px;">
                            ${mediaVisualItems.slice(6).map((m) => renderGalleryTile(m)).join('')}
                          </div>
                          <button type="button" id="btn-crm-media-expand" class="m3-crm-media-expand-btn">
                            Ver todos (${mediaVisualItems.length})
                          </button>`
                        : ''
                    }`
              }
            </div>

            <div class="m3-crm-media-pane" id="crm-rp-media-pane-docs" style="display:none;">
              ${
                docItems.length === 0
                  ? `<div class="crm-rp-empty">No hay documentos compartidos.</div>`
                  : `<div class="m3-crm-doc-list">
                      ${docItems.map((m) => renderDocRow(m)).join('')}
                    </div>`
              }
            </div>
          `
      }
    </div>
  `;

  const statusBadge = customer
    ? customer.status === 'suspended'
      ? '<span class="crm-rp-badge is-danger">Suspendido</span>'
      : customer.status === 'pending_installation'
      ? '<span class="crm-rp-badge is-warn">Pendiente</span>'
      : '<span class="crm-rp-badge is-ok">Activo</span>'
    : '<span class="crm-rp-badge is-muted">Sin registrar</span>';

  const profileTabHtml = `
    <div class="crm-rp-section">
      <div class="crm-rp-hero-card m3-crm-hero-horizontal">
        <div class="crm-rp-hero-body">
          <input type="file" id="crm-rp-avatar-input" accept="image/*" style="display:none;" />
          <div class="m3-crm-hero-row">
            <button
              type="button"
              id="btn-crm-rp-upload-avatar"
              class="crm-rp-avatar crm-rp-avatar-btn crm-rp-hero-avatar ${oltStatusKey ? `is-olt-${oltStatusKey}` : ''}"
              style="background:${esc(conv.avatar_color || '#2563eb')};"
              title="Cambiar foto del contacto"
              aria-label="Cambiar foto del contacto"
            >
              ${
                conv.avatar_url
                  ? `<img src="${esc(conv.avatar_url)}" alt="" class="crm-rp-avatar-img" />`
                  : `<span>${esc((customer?.fullName || conv.contact_name || '?').slice(0, 2).toUpperCase())}</span>`
              }
              <span class="crm-rp-avatar-cam" aria-hidden="true"><i class="ri-camera-line"></i></span>
              ${oltBadgeHtml}
            </button>
            <div class="m3-crm-hero-info">
              <strong class="crm-rp-name">${esc(customer?.fullName || conv.contact_name)}</strong>
              <div class="crm-rp-sub">
                <span>${esc(customer?.phone || conv.contact_handle || '--')}</span>
              </div>
              <div class="crm-rp-hero-badges">
                ${statusBadge}
                ${
                  customer?.customerCode
                    ? `<span class="crm-rp-code-pill">${esc(customer.customerCode)}</span>`
                    : ''
                }
              </div>
              <div class="crm-rp-hero-loc">
                <i class="ri-map-pin-2-line"></i>
                <span>${esc(customer?.address || 'Sin dirección registrada')}</span>
              </div>
            </div>
          </div>
          <div class="crm-rp-hero-cta">
            ${
              customer
                ? `<button type="button" class="btn btn-secondary btn-sm crm-rp-primary-cta" id="btn-drawer-open-customer-360" data-customer-id="${customer.id}">
                     <i class="ri-external-link-line"></i> Abrir Ficha 360°
                   </button>`
                : `<button type="button" class="btn btn-primary btn-sm crm-rp-primary-cta" id="btn-chat-register-customer">
                     <i class="ri-user-add-line"></i> Registrar como cliente
                   </button>`
            }
          </div>
        </div>
      </div>

      <!-- Información general (formato limpio clave-valor estilo editorial) -->
      <div class="crm-rp-block">
        <div class="crm-rp-block-head">
          <span>Información</span>
        </div>
        <div class="crm-rp-kv-list">
          <div class="crm-rp-kv-row">
            <span class="crm-rp-kv-label">Servicio</span>
            <strong class="crm-rp-kv-val" id="crm-rp-kpi-months">${customer ? `${monthsActive} ${monthsActive === 1 ? 'mes' : 'meses'}` : '—'}</strong>
          </div>
          <div class="crm-rp-kv-row">
            <span class="crm-rp-kv-label">Tickets</span>
            <strong class="crm-rp-kv-val" id="crm-rp-kpi-tickets">…</strong>
          </div>
          <div class="crm-rp-kv-row">
            <span class="crm-rp-kv-label">Plan asignado</span>
            <strong class="crm-rp-kv-val crm-rp-kv-truncate" title="${esc(customer?.serviceName || customer?.planName || 'Sin plan')}">
              ${esc(customer?.serviceName || customer?.planName || 'Sin plan')}${customer?.servicePrice ? ` · ${fmtMoney(customer.servicePrice)}` : ''}
            </strong>
          </div>
          ${
            conv.assigned_to_name
              ? `<div class="crm-rp-kv-row">
                   <span class="crm-rp-kv-label">Agente</span>
                   <strong class="crm-rp-kv-val">${esc(conv.assigned_to_name)}</strong>
                 </div>`
              : ''
          }
          ${
            customer?.identification
              ? `<div class="crm-rp-kv-row">
                   <span class="crm-rp-kv-label">DNI / RUC</span>
                   <strong class="crm-rp-kv-val">${esc(customer.identification)}</strong>
                 </div>`
              : ''
          }
          ${
            customer?.email
              ? `<div class="crm-rp-kv-row">
                   <span class="crm-rp-kv-label">Correo</span>
                   <strong class="crm-rp-kv-val crm-rp-kv-truncate" title="${esc(customer.email)}">${esc(customer.email)}</strong>
                 </div>`
              : ''
          }
        </div>
      </div>

      <!-- Diagnóstico FTTH en vivo (SmartOLT) — visible automáticamente cuando SmartOLT está activo -->
      <div class="crm-rp-block" id="crm-rp-smartolt-block" style="display:none;">
        <div class="crm-rp-block-head">
          <span>Diagnóstico FTTH</span>
          <button type="button" id="btn-crm-smartolt-refresh" class="crm-rp-note-del" title="Actualizar señal en vivo" style="font-size:0.85rem;">
            <i class="ri-refresh-line"></i>
          </button>
        </div>
        <div id="crm-rp-smartolt-body" class="crm-rp-smartolt-card">
          <div class="crm-rp-empty">Consultando ONU en SmartOLT…</div>
        </div>
      </div>

      <!-- Galería Multimedia (Imágenes, Videos y Documentos con Visor) -->
      ${galleryCardHtml}

      <!-- Historial de Recibos Mensuales -->
      <div class="crm-rp-block">
        <div class="crm-rp-block-head">
          <span>Recibos mensuales</span>
          <span class="crm-rp-count-pill" id="crm-rp-invoices-count">…</span>
        </div>
        <div id="crm-rp-invoices-list" class="crm-rp-list">
          <div class="crm-rp-empty">Cargando recibos…</div>
        </div>
      </div>
    </div>
  `;

  const ticketsTabHtml = `
    <div class="crm-rp-section">
      <div class="crm-rp-block">
        <div class="crm-rp-block-head">
          <span><i class="ri-ticket-2-line"></i> Tickets de soporte</span>
          <div style="display:inline-flex;align-items:center;gap:6px;">
            <span class="crm-rp-count-pill" id="crm-rp-tickets-count">…</span>
            <button type="button" id="btn-crm-toggle-new-ticket" class="btn btn-primary btn-sm" style="padding:3px 9px;font-size:0.72rem;border-radius:999px;">
              <i class="ri-add-line"></i> Nuevo
            </button>
          </div>
        </div>

        <!-- Formulario moderno para crear ticket y enviar tarjeta visual por WhatsApp -->
        <form id="crm-rp-new-ticket-form" class="crm-rp-ticket-form" style="display:none;">
          <input type="text" id="crm-tkt-subject" class="form-control" placeholder="Asunto (ej. Sin señal de internet / Router rojo)" required />
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
            <select id="crm-tkt-category" class="form-control">
              <option value="Sin internet">Sin internet</option>
              <option value="Lentitud / Cortes">Lentitud / Cortes</option>
              <option value="Instalación">Instalación</option>
              <option value="Cambio de equipo">Cambio de equipo</option>
              <option value="Facturación">Facturación</option>
              <option value="Soporte Técnico">Soporte Técnico</option>
            </select>
            <select id="crm-tkt-priority" class="form-control">
              <option value="normal">Prioridad Normal</option>
              <option value="high">Prioridad Alta</option>
              <option value="urgent">Urgente</option>
              <option value="low">Baja</option>
            </select>
          </div>
          <div class="crm-tech-picker" id="crm-tech-picker">
            <input type="hidden" id="crm-tkt-tech" value="" />
            <div id="crm-tech-selected-chip" class="crm-tech-selected-chip" style="display:none;"></div>
            <div class="crm-tech-search-wrap" id="crm-tech-search-wrap">
              <i class="ri-user-search-line crm-tech-search-ico" aria-hidden="true"></i>
              <input
                type="search"
                id="crm-tkt-tech-search"
                class="form-control crm-tech-search-input"
                placeholder="Buscar técnico o usuario del sistema…"
                autocomplete="off"
              />
            </div>
            <div id="crm-tech-dropdown" class="crm-tech-dropdown" style="display:none;" role="listbox"></div>
          </div>
          <textarea id="crm-tkt-desc" rows="2" class="form-control" placeholder="Detalle o diagnóstico breve (opcional)…"></textarea>
          <label style="display:flex;align-items:center;gap:6px;font-size:0.74rem;color:var(--ui-text-2);cursor:pointer;">
            <input type="checkbox" id="crm-tkt-notify" checked />
            <span>Enviar tarjeta visual del ticket al cliente</span>
          </label>
          <div style="display:flex;gap:6px;">
            <button type="submit" class="btn btn-primary btn-sm" style="flex:1;justify-content:center;">
              <i class="ri-ticket-2-line"></i> Crear ticket
            </button>
            <button type="button" id="btn-crm-cancel-new-ticket" class="btn btn-secondary btn-sm">Cancelar</button>
          </div>
        </form>

        <div id="crm-rp-tickets-list" class="crm-rp-list">
          <div class="crm-rp-empty">Cargando tickets de soporte…</div>
        </div>
      </div>
    </div>
  `;

  const notesTagsTabHtml = `
    <div class="crm-rp-section">
      <div class="crm-rp-block">
        <div class="crm-rp-block-head">
          <span><i class="ri-price-tag-3-line"></i> Etiquetas del chat</span>
          <span class="crm-rp-count-pill">${convTags.size}</span>
        </div>
        <div class="crm-rp-tags-wrap">
          ${
            chatTags.length > 0
              ? chatTags
                  .map((t) => {
                    const active = convTags.has(t.name);
                    return `
                      <button
                        type="button"
                        class="crm-rp-tag-chip js-crm-rp-toggle-tag ${active ? 'is-active' : ''}"
                        data-tag="${esc(t.name)}"
                        style="--tag-c:${esc(t.color || '#3b82f6')};"
                      >
                        <span class="crm-rp-tag-dot"></span>
                        <span>${esc(t.name)}</span>
                        ${active ? '<i class="ri-check-line"></i>' : '<i class="ri-add-line"></i>'}
                      </button>
                    `;
                  })
                  .join('')
              : '<div class="crm-rp-empty">No hay etiquetas creadas. Créalas en Opciones &rarr; Etiquetas.</div>'
          }
        </div>
      </div>

      <div class="crm-rp-block">
        <div class="crm-rp-block-head">
          <span><i class="ri-sticky-note-line"></i> Notas y recordatorios</span>
          <span class="crm-rp-count-pill">${notes.length}</span>
        </div>
        <form id="crm-rp-note-form" class="crm-rp-note-form">
          <textarea
            id="crm-rp-note-input"
            rows="3"
            class="form-control"
            placeholder="Escribe una nota interna o recordatorio para este chat…"
          >${esc(draftNote)}</textarea>
          <button type="submit" class="btn btn-primary btn-sm" style="width:100%;justify-content:center;">
            <i class="ri-add-line"></i> Guardar nota
          </button>
        </form>

        <div class="crm-rp-list" style="margin-top:8px;">
          ${
            notes.length > 0
              ? notes
                  .map(
                    (n) => `
                <div class="crm-rp-note-card">
                  <div class="crm-rp-note-text">${esc(n.content)}</div>
                  <div class="crm-rp-note-foot">
                    <span>${esc(n.author_name || 'Agente')} · ${n.created_at ? new Date(n.created_at).toLocaleDateString('es-PE', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }) : ''}</span>
                    <button type="button" class="crm-rp-note-del js-crm-rp-del-note" data-note-id="${n.id}" title="Eliminar nota">
                      <i class="ri-delete-bin-line"></i>
                    </button>
                  </div>
                </div>
              `
                  )
                  .join('')
              : '<div class="crm-rp-empty">Aún no hay notas registradas en este chat.</div>'
          }
        </div>
      </div>
    </div>
  `;

  return `
    <div class="chat-side-drawer-backdrop" id="chat-side-drawer-backdrop" title="Tocar para cerrar"></div>
    <aside class="chat-side-drawer open crm-right-panel" id="crm-right-panel" aria-label="Panel CRM del cliente">
      <div class="chat-side-drawer-handle"></div>
      <div class="crm-rp-header">
        <div class="crm-rp-title">
          <span>Perfil del cliente</span>
        </div>
        <button type="button" class="btn-icon-ghost" id="btn-close-side-drawer" title="Cerrar panel CRM" aria-label="Cerrar panel CRM">
          <i class="ri-close-line"></i>
        </button>
      </div>

      <div class="crm-rp-tabs" role="tablist">
        <button type="button" class="crm-rp-tab js-crm-rp-tab ${activeTab === 'profile' ? 'active' : ''}" data-tab="profile" role="tab" aria-selected="${activeTab === 'profile'}">
          Perfil
        </button>
        <button type="button" class="crm-rp-tab js-crm-rp-tab ${activeTab === 'tickets' ? 'active' : ''}" data-tab="tickets" role="tab" aria-selected="${activeTab === 'tickets'}">
          Tickets
        </button>
        <button type="button" class="crm-rp-tab js-crm-rp-tab ${activeTab === 'notes' ? 'active' : ''}" data-tab="notes" role="tab" aria-selected="${activeTab === 'notes'}">
          Notas
        </button>
      </div>

      <div class="chat-side-drawer-body crm-rp-body">
        ${activeTab === 'profile' ? profileTabHtml : activeTab === 'tickets' ? ticketsTabHtml : notesTagsTabHtml}
      </div>
    </aside>
  `;
}

export interface CrmPanelBindCallbacks {
  conv: OmnichannelConversation;
  customer: any | null;
  users?: UserItem[];
  apiFetch: <T = any>(url: string, init?: RequestInit) => Promise<T>;
  refreshInbox: () => Promise<void>;
  onSwitchTab: (tab: CrmRightTab) => void;
  onOpenMedia?: (opts: { mediaType: 'image' | 'video' | 'document'; mediaUrl: string; mediaTitle: string }) => void;
  onClose: () => void;
}

/**
 * Conecta eventos del Panel CRM Derecho y carga de forma asíncrona los recibos mensuales y tickets reales.
 */
export function bindCrmRightPanelEvents(cb: CrmPanelBindCallbacks): void {
  const { conv, customer, users = [], apiFetch, refreshInbox, onSwitchTab, onOpenMedia, onClose } = cb;
  const panel = document.getElementById('crm-right-panel');
  if (!panel) return;

  panel.querySelector('#btn-close-side-drawer')?.addEventListener('click', onClose);

  // Galería Multimedia y Documentos (sub-pestañas + expandir + visor lightbox)
  panel.querySelectorAll('.js-crm-media-subtab').forEach((btn) => {
    btn.addEventListener('click', () => {
      const which = (btn as HTMLElement).dataset.subtab || 'media';
      panel.querySelectorAll('.js-crm-media-subtab').forEach((b) => b.classList.toggle('active', b === btn));
      const pVisual = panel.querySelector('#crm-rp-media-pane-visual') as HTMLElement | null;
      const pDocs = panel.querySelector('#crm-rp-media-pane-docs') as HTMLElement | null;
      if (pVisual) pVisual.style.display = which === 'media' ? 'block' : 'none';
      if (pDocs) pDocs.style.display = which === 'docs' ? 'block' : 'none';
    });
  });

  panel.querySelector('#btn-crm-media-expand')?.addEventListener('click', (e) => {
    const extra = panel.querySelector('#crm-rp-media-grid-extra') as HTMLElement | null;
    const btn = e.currentTarget as HTMLButtonElement;
    if (!extra) return;
    const isHidden = extra.style.display === 'none';
    extra.style.display = isHidden ? 'grid' : 'none';
    btn.textContent = isHidden ? 'Mostrar menos' : 'Ver todos';
  });

  panel.querySelectorAll('.js-crm-open-media').forEach((el) => {
    el.addEventListener('click', () => {
      const node = el as HTMLElement;
      const mediaType = (node.dataset.mediaType || 'image') as 'image' | 'video' | 'document';
      const mediaUrl = node.dataset.mediaUrl || '';
      const mediaTitle = node.dataset.mediaTitle || 'Archivo adjunto';
      if (!mediaUrl) return;
      if (onOpenMedia) {
        onOpenMedia({ mediaType, mediaUrl, mediaTitle });
      } else {
        window.open(mediaUrl, '_blank', 'noopener');
      }
    });
  });

  // Subir foto manual del contacto (recorte cuadrado 512x512 + compresión VPS)
  const avatarInput = panel.querySelector('#crm-rp-avatar-input') as HTMLInputElement | null;
  panel.querySelector('#btn-crm-rp-upload-avatar')?.addEventListener('click', () => {
    avatarInput?.click();
  });
  avatarInput?.addEventListener('change', async () => {
    const file = avatarInput.files?.[0];
    avatarInput.value = '';
    if (!file) return;
    try {
      const imgUrl = URL.createObjectURL(file);
      const squareDataUrl = await new Promise<string>((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          try {
            const size = 512;
            const canvas = document.createElement('canvas');
            canvas.width = size;
            canvas.height = size;
            const ctx = canvas.getContext('2d');
            if (!ctx) return reject(new Error('Canvas no disponible'));
            const minSide = Math.min(img.width, img.height);
            const sx = (img.width - minSide) / 2;
            const sy = (img.height - minSide) / 2;
            ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
            URL.revokeObjectURL(imgUrl);
            resolve(canvas.toDataURL('image/jpeg', 0.86));
          } catch (e) {
            URL.revokeObjectURL(imgUrl);
            reject(e);
          }
        };
        img.onerror = () => {
          URL.revokeObjectURL(imgUrl);
          reject(new Error('No se pudo leer la imagen'));
        };
        img.src = imgUrl;
      });

      const res = await apiFetch<{ success: boolean; avatar_url?: string }>(
        `/api/inbox/conversations/${conv.id}/avatar`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ data_url: squareDataUrl }),
        }
      );
      if (res?.avatar_url) {
        conv.avatar_url = res.avatar_url;
        showSystemToast('Foto actualizada', 'Guardada y optimizada en tu VPS.', 'success');
        await refreshInbox();
      }
    } catch (err) {
      showSystemToast('Error subiendo foto', (err as Error).message, 'danger');
    }
  });

  // Helper para enviar la Tarjeta Visual del Ticket (formato Reels 9:16) + metadata de widget editable
  let ticketSendInFlight = false;
  const sendTicketCardToClient = async (ticket: TicketCardData) => {
    if (ticketSendInFlight) return;
    ticketSendInFlight = true;
    try {
      const brandName =
        String((window as any).__turboSystemSettings?.commercial_name || 'Soporte Técnico');
      const dataUrl = renderTicketCardDataUrl(ticket, brandName);
      if (!dataUrl) return;
      const code = ticket.code || `TKT-${String(ticket.id).padStart(4, '0')}`;
      const stLabel = getTicketStatusLabel(ticket.status);
      const caption = `🎫 Ticket #${code} — Estado: ${stLabel}${ticket.assignedTechnician ? ` · Técnico: ${ticket.assignedTechnician}` : ''}`;
      await apiFetch(`/api/inbox/conversations/${conv.id}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          body: caption,
          media_type: 'image',
          media_url: dataUrl,
          media_filename: `${code.toLowerCase()}.jpg`,
          media_mimetype: 'image/jpeg',
          metadata: {
            widget_type: 'ticket',
            ticket_id: String(ticket.id),
            ticket_code: code,
            ticket_subject: String(ticket.subject || ''),
            ticket_category: String(ticket.category || 'Soporte Técnico'),
            ticket_priority: String(ticket.priority || 'normal'),
            ticket_status: String(ticket.status || 'open'),
            ticket_technician: String(ticket.assignedTechnician || ''),
            ticket_customer: String(ticket.customerName || conv.contact_name || ''),
            ticket_description: String(ticket.description || ''),
          },
        }),
      });
    } finally {
      ticketSendInFlight = false;
    }
  };

  // Toggle formulario "+ Nuevo Ticket" + Buscador moderno de técnicos/usuarios del sistema
  const newTicketForm = panel.querySelector('#crm-rp-new-ticket-form') as HTMLFormElement | null;
  const techHiddenInput = panel.querySelector('#crm-tkt-tech') as HTMLInputElement | null;
  const techSearchInput = panel.querySelector('#crm-tkt-tech-search') as HTMLInputElement | null;
  const techSearchWrap = panel.querySelector('#crm-tech-search-wrap') as HTMLElement | null;
  const techDropdown = panel.querySelector('#crm-tech-dropdown') as HTMLElement | null;
  const techSelectedChip = panel.querySelector('#crm-tech-selected-chip') as HTMLElement | null;

  interface SystemUserOption {
    id: string;
    name: string;
    role: string;
    email: string;
    avatarUrl: string;
  }

  let cachedSystemUsers: SystemUserOption[] = users.map((u: any) => ({
    id: String(u.id || ''),
    name: String(u.full_name || u.name || u.username || 'Usuario').trim(),
    role: String(u.role_name || u.roleName || u.role || 'Usuario').trim(),
    email: String(u.email || u.username || '').trim(),
    avatarUrl: String(u.avatarUrl || u.avatar_url || '').trim(),
  }));
  let fetchedAllUsers = false;

  const ensureAllSystemUsersLoaded = async () => {
    if (fetchedAllUsers) return;
    fetchedAllUsers = true;
    try {
      const res = await apiFetch<{ data?: any[]; users?: any[] }>('/api/users');
      const list = Array.isArray(res?.data) ? res.data : Array.isArray(res?.users) ? res.users : [];
      if (list.length > 0) {
        cachedSystemUsers = list
          .filter((u: any) => u.active !== false && u.status !== 'inactive')
          .map((u: any) => ({
            id: String(u.id || ''),
            name: String(u.name || u.full_name || u.fullName || u.username || 'Usuario').trim(),
            role: String(u.roleName || u.role_name || u.role || 'Usuario').trim(),
            email: String(u.email || u.username || '').trim(),
            avatarUrl: String(u.avatarUrl || u.avatar_url || '').trim(),
          }));
      }
    } catch {
      // mantener cachedSystemUsers de sub.users
    }
  };

  const clearSelectedTechnician = () => {
    if (techHiddenInput) techHiddenInput.value = '';
    if (techSelectedChip) {
      techSelectedChip.style.display = 'none';
      techSelectedChip.innerHTML = '';
    }
    if (techSearchWrap) techSearchWrap.style.display = 'flex';
    if (techSearchInput) techSearchInput.value = '';
  };

  const selectTechnician = (u: SystemUserOption) => {
    if (techHiddenInput) techHiddenInput.value = u.name;
    if (techDropdown) techDropdown.style.display = 'none';
    if (techSearchWrap) techSearchWrap.style.display = 'none';
    if (techSelectedChip) {
      const initials = u.name.split(/\s+/).map((w) => w[0] || '').join('').slice(0, 2).toUpperCase() || 'US';
      techSelectedChip.innerHTML = `
        <span class="crm-tech-mini-av">${u.avatarUrl ? `<img src="${esc(u.avatarUrl)}" alt="" />` : esc(initials)}</span>
        <div style="min-width:0;flex:1;">
          <strong style="display:block;font-size:0.78rem;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(u.name)}</strong>
          <span style="display:block;font-size:0.68rem;color:var(--ui-text-3);">${esc(u.role)}</span>
        </div>
        <button type="button" id="btn-crm-tech-clear" class="crm-tech-clear-btn" title="Quitar técnico">
          <i class="ri-close-line"></i>
        </button>
      `;
      techSelectedChip.style.display = 'flex';
      techSelectedChip.querySelector('#btn-crm-tech-clear')?.addEventListener('click', () => {
        clearSelectedTechnician();
        techSearchInput?.focus();
      });
    }
  };

  const renderTechDropdown = (query: string) => {
    if (!techDropdown) return;
    const q = query.trim().toLowerCase();
    const matches = cachedSystemUsers.filter(
      (u) =>
        !q ||
        u.name.toLowerCase().includes(q) ||
        u.role.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q)
    );
    if (matches.length === 0) {
      techDropdown.innerHTML = `<div class="crm-tech-empty">No se encontraron usuarios para "${esc(query)}"</div>`;
    } else {
      techDropdown.innerHTML = matches
        .slice(0, 12)
        .map((u, idx) => {
          const initials = u.name.split(/\s+/).map((w) => w[0] || '').join('').slice(0, 2).toUpperCase() || 'US';
          return `
            <button type="button" class="crm-tech-opt js-crm-tech-opt" data-idx="${idx}" role="option">
              <span class="crm-tech-mini-av">${u.avatarUrl ? `<img src="${esc(u.avatarUrl)}" alt="" />` : esc(initials)}</span>
              <span class="crm-tech-opt-info">
                <strong>${esc(u.name)}</strong>
                <small>${esc(u.role)}${u.email ? ` · ${esc(u.email)}` : ''}</small>
              </span>
            </button>
          `;
        })
        .join('');
      techDropdown.querySelectorAll('.js-crm-tech-opt').forEach((opt) => {
        opt.addEventListener('mousedown', (ev) => {
          ev.preventDefault();
          const idx = Number((opt as HTMLElement).dataset.idx);
          const picked = matches[idx];
          if (picked) selectTechnician(picked);
        });
      });
    }
    techDropdown.style.display = 'flex';
  };

  techSearchInput?.addEventListener('focus', async () => {
    await ensureAllSystemUsersLoaded();
    renderTechDropdown(techSearchInput.value);
  });
  techSearchInput?.addEventListener('input', () => {
    renderTechDropdown(techSearchInput.value);
  });
  techSearchInput?.addEventListener('blur', () => {
    setTimeout(() => {
      if (techDropdown) techDropdown.style.display = 'none';
    }, 160);
  });

  panel.querySelector('#btn-crm-toggle-new-ticket')?.addEventListener('click', () => {
    if (!newTicketForm) return;
    const show = newTicketForm.style.display === 'none';
    newTicketForm.style.display = show ? 'flex' : 'none';
    if (show) {
      void ensureAllSystemUsersLoaded();
      (panel.querySelector('#crm-tkt-subject') as HTMLInputElement | null)?.focus();
    }
  });
  panel.querySelector('#btn-crm-cancel-new-ticket')?.addEventListener('click', () => {
    if (newTicketForm) {
      newTicketForm.reset();
      clearSelectedTechnician();
      newTicketForm.style.display = 'none';
    }
  });

  newTicketForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const subject = String((panel.querySelector('#crm-tkt-subject') as HTMLInputElement)?.value || '').trim();
    if (!subject) return;
    const category = String((panel.querySelector('#crm-tkt-category') as HTMLSelectElement)?.value || 'Soporte Técnico');
    const priority = String((panel.querySelector('#crm-tkt-priority') as HTMLSelectElement)?.value || 'normal');
    const assignedTechnician = String((panel.querySelector('#crm-tkt-tech') as HTMLInputElement)?.value || '').trim();
    const description = String((panel.querySelector('#crm-tkt-desc') as HTMLTextAreaElement)?.value || '').trim();
    const notifyClient = Boolean((panel.querySelector('#crm-tkt-notify') as HTMLInputElement)?.checked);

    try {
      const created = await apiFetch<{ success: boolean; ticket: any }>('/api/bot/tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversationId: conv.id,
          customerId: customer?.id || null,
          customerName: customer?.fullName || conv.contact_name,
          category,
          priority,
          subject,
          description,
          status: 'open',
          assignedTechnician,
        }),
      });
      newTicketForm.reset();
      clearSelectedTechnician();
      newTicketForm.style.display = 'none';

      if (notifyClient && created?.ticket) {
        await sendTicketCardToClient({
          id: created.ticket.id,
          subject: created.ticket.subject,
          category: created.ticket.category,
          priority: created.ticket.priority,
          status: created.ticket.status,
          customerName: customer?.fullName || conv.contact_name,
          assignedTechnician: created.ticket.assigned_technician,
          updatedAt: created.ticket.created_at,
        });
        showSystemToast('Ticket creado y enviado', 'Se envió la tarjeta visual del ticket al chat.', 'success');
      } else {
        showSystemToast('Ticket creado', `#TKT-${String(created?.ticket?.id || '').padStart(4, '0')}`, 'success');
      }
      await refreshInbox();
    } catch (err) {
      showSystemToast('Error creando ticket', (err as Error).message, 'danger');
    }
  });

  panel.querySelectorAll('.js-crm-rp-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = ((btn as HTMLElement).dataset.tab || 'profile') as CrmRightTab;
      onSwitchTab(tab);
    });
  });

  // Toggle etiquetas CRM en vivo
  panel.querySelectorAll('.js-crm-rp-toggle-tag').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const tagName = (btn as HTMLElement).dataset.tag || '';
      if (!tagName) return;
      const set = new Set<string>(Array.isArray(conv.tags) ? conv.tags : []);
      if (set.has(tagName)) set.delete(tagName);
      else set.add(tagName);
      try {
        await apiFetch(`/api/inbox/conversations/${conv.id}/tags`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ tags: Array.from(set) }),
        });
        await refreshInbox();
      } catch (err) {
        showSystemToast('Error actualizando etiquetas', (err as Error).message, 'danger');
      }
    });
  });

  // Guardar nueva nota interna
  panel.querySelector('#crm-rp-note-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const input = panel.querySelector('#crm-rp-note-input') as HTMLTextAreaElement | null;
    const content = String(input?.value || '').trim();
    if (!content) return;
    try {
      await apiFetch(`/api/inbox/conversations/${conv.id}/notes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      });
      if (input) input.value = '';
      showSystemToast('Nota guardada', 'Se añadió al historial del chat.', 'success');
      await refreshInbox();
    } catch (err) {
      showSystemToast('Error guardando nota', (err as Error).message, 'danger');
    }
  });

  // Eliminar nota
  panel.querySelectorAll('.js-crm-rp-del-note').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const noteId = Number((btn as HTMLElement).dataset.noteId);
      if (!noteId) return;
      try {
        await apiFetch(`/api/inbox/notes/${noteId}`, { method: 'DELETE' });
        await refreshInbox();
      } catch (err) {
        showSystemToast('Error eliminando nota', (err as Error).message, 'danger');
      }
    });
  });

  // Cargar Recibos Mensuales y Tickets en segundo plano
  const loadLiveCrmData = async () => {
    const invListEl = document.getElementById('crm-rp-invoices-list');
    const invCountEl = document.getElementById('crm-rp-invoices-count');
    const tktListEl = document.getElementById('crm-rp-tickets-list');
    const tktCountEl = document.getElementById('crm-rp-tickets-count');
    const kpiTicketsEl = document.getElementById('crm-rp-kpi-tickets');

    // 0. Diagnóstico FTTH en vivo (SmartOLT)
    const smartBlock = document.getElementById('crm-rp-smartolt-block');
    const smartBody = document.getElementById('crm-rp-smartolt-body');
    const runSmartOltLookup = async (manualSerial = '', force = false) => {
      if (!smartBlock || !smartBody) return;
      try {
        const params = new URLSearchParams();
        if (manualSerial) params.set('serial', manualSerial);
        else if (customer?.equipmentSerial) params.set('serial', String(customer.equipmentSerial));
        if (customer?.customerCode) params.set('customerCode', String(customer.customerCode));
        if (customer?.fullName || conv.contact_name) {
          params.set('name', String(customer?.fullName || conv.contact_name));
        }
        if (force) params.set('force', '1');

        const res = await apiFetch<{ enabled?: boolean; onu?: any }>(
          `/api/smartolt/onu/lookup?${params.toString()}`
        );
        if (!res?.enabled) {
          smartBlock.style.display = 'none';
          return;
        }
        smartBlock.style.display = 'flex';
        const onu = res.onu;
        if (!onu) {
          smartBody.innerHTML = `
            <div style="font-size:0.75rem;color:var(--ui-text-3);">No se encontró ONU vinculada automáticamente.</div>
            <div style="display:flex;gap:5px;">
              <input type="text" id="crm-smartolt-sn-input" class="form-control" placeholder="Buscar por SN o External ID…" style="flex:1;font-size:0.75rem;padding:5px 8px;" value="${esc(manualSerial)}" />
              <button type="button" id="btn-crm-smartolt-sn-go" class="btn btn-secondary btn-sm" style="padding:4px 9px;font-size:0.72rem;">Buscar</button>
            </div>
          `;
          smartBody.querySelector('#btn-crm-smartolt-sn-go')?.addEventListener('click', () => {
            const val = (smartBody.querySelector('#crm-smartolt-sn-input') as HTMLInputElement)?.value?.trim() || '';
            if (val) void runSmartOltLookup(val, true);
          });
          return;
        }

        const stLower = String(onu.status || '').toLowerCase();
        const stBadgeCls = stLower.includes('online')
          ? 'is-ok'
          : stLower.includes('power')
          ? 'is-warn'
          : 'is-danger';
        const sigCls =
          onu.signalQuality === 'optimal'
            ? 'is-ok'
            : onu.signalQuality === 'warning'
            ? 'is-warn'
            : onu.signalQuality === 'critical'
            ? 'is-danger'
            : 'is-muted';
        const isDisabled = String(onu.adminStatus || '').toLowerCase() === 'disabled';
        const isLos = stLower.includes('los');
        const isPowerFail = stLower.includes('power');
        const isOnline = stLower.includes('online');
        const diagHint = isDisabled
          ? 'Servicio suspendido administrativamente en OLT'
          : isLos
          ? 'Sin señal óptica (LOS) — Posible corte o desconexión de fibra'
          : isPowerFail
          ? 'Falla de energía (Power Fail) — Router/ONU apagado o sin luz'
          : isOnline && onu.signalQuality === 'critical'
          ? 'Online con atenuación crítica — Revisar conector/empalme'
          : isOnline
          ? 'Enlace óptico operativo'
          : `Estado actual: ${onu.status}`;

        const needsLink = Boolean(
          customer?.id &&
            (onu.sn || onu.externalId) &&
            String(customer.equipmentSerial || '').trim().toLowerCase() !==
              String(onu.sn || onu.externalId).trim().toLowerCase()
        );

        const rxNumeric = parseFloat(String(onu.rxPower || '').replace(/[^\d.-]/g, ''));
        const signalPct = Number.isFinite(rxNumeric)
          ? Math.max(8, Math.min(100, Math.round(((rxNumeric + 32) / 16) * 100)))
          : onu.signalQuality === 'optimal'
          ? 90
          : onu.signalQuality === 'warning'
          ? 55
          : 25;
        const totalBars = 20;
        const filledBars = Math.max(1, Math.round((signalPct / 100) * totalBars));
        const barTone =
          onu.signalQuality === 'optimal'
            ? 'is-ok'
            : onu.signalQuality === 'warning'
            ? 'is-warn'
            : 'is-danger';
        const signalBarsHtml = Array.from({ length: totalBars }, (_, idx) =>
          `<span class="crm-signal-bar ${idx < filledBars ? `is-filled ${barTone}` : ''}"></span>`
        ).join('');

        smartBody.innerHTML = `
          <div class="crm-smartolt-head">
            <strong class="crm-smartolt-olt">${esc(onu.oltName || 'OLT')} · ${esc(onu.board)}/${esc(onu.port)}:${esc(onu.onuId)}</strong>
            <span class="crm-rp-badge ${stBadgeCls}">${esc(onu.status)}</span>
          </div>
          <div style="font-size:0.71rem;color:var(--ui-text-2);background:var(--ui-bg-2,rgba(128,128,128,0.08));padding:5px 8px;border-radius:8px;">
            ${esc(diagHint)}
          </div>
          <div class="crm-signal-meter-block">
            <div class="crm-signal-meter-head">
              <span class="crm-rp-kv-label">Señal Rx / Tx</span>
              <span class="crm-signal-meter-val ${sigCls}">${esc(onu.rxPower)} / ${esc(onu.txPower)} · ${esc(onu.signalLabel)}</span>
            </div>
            <div class="crm-signal-bars" role="img" aria-label="Calidad de señal óptica ${signalPct}%">
              ${signalBarsHtml}
            </div>
          </div>
          <div class="crm-rp-kv-row" style="padding:2px 0;">
            <span class="crm-rp-kv-label">Serial ONU</span>
            <strong class="crm-rp-kv-val" style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:0.74rem;">${esc(onu.sn || onu.externalId)}</strong>
          </div>
          ${
            onu.downloadProfile && onu.downloadProfile !== '—'
              ? `<div class="crm-rp-kv-row" style="padding:2px 0;">
                  <span class="crm-rp-kv-label">Perfil OLT</span>
                  <strong class="crm-rp-kv-val" style="font-size:0.73rem;">↓ ${esc(onu.downloadProfile)} · ↑ ${esc(onu.uploadProfile)}</strong>
                </div>`
              : ''
          }
          <div class="m3-olt-speed-box" id="crm-smartolt-speed-box">
            <div class="m3-olt-speed-head">
              <span class="crm-rp-kv-label" style="display:inline-flex;align-items:center;gap:5px;">
                <span class="m3-live-pulse"></span>
                <span>Velocidad en tiempo real</span>
              </span>
              <button type="button" id="btn-crm-smartolt-speed-refresh" class="m3-olt-mini-btn" title="Actualizar tráfico en vivo">
                <i class="ri-pulse-line"></i> Live
              </button>
            </div>
            <div class="m3-olt-speed-grid">
              <div class="m3-olt-speed-pill is-dl">
                <span class="m3-olt-speed-lbl">↓ Descarga</span>
                <strong id="crm-smartolt-dl-val" class="m3-olt-speed-num">${esc(onu.downloadSpeed || onu.downloadProfile || '—')}</strong>
              </div>
              <div class="m3-olt-speed-pill is-ul">
                <span class="m3-olt-speed-lbl">↑ Subida</span>
                <strong id="crm-smartolt-ul-val" class="m3-olt-speed-num">${esc(onu.uploadSpeed || onu.uploadProfile || '—')}</strong>
              </div>
            </div>
            <div id="crm-smartolt-traffic-graph-wrap" class="m3-olt-graph-wrap" style="display:none;">
              <img id="crm-smartolt-traffic-graph" alt="Tráfico en tiempo real ONU" />
            </div>
          </div>
          ${
            onu.uptime || onu.distance
              ? `<div class="crm-rp-kv-row" style="padding:2px 0;">
                  <span class="crm-rp-kv-label">Uptime / Dist.</span>
                  <strong class="crm-rp-kv-val" style="font-size:0.72rem;">${esc([onu.uptime, onu.distance].filter(Boolean).join(' · '))}</strong>
                </div>`
              : ''
          }
          ${
            needsLink
              ? `<button type="button" id="btn-crm-smartolt-link" class="btn btn-secondary btn-sm" style="width:100%;justify-content:center;font-size:0.72rem;padding:5px 8px;color:#b45309;margin-top:2px;">
                  <i class="ri-link"></i> Vincular SN a ficha del cliente
                </button>`
              : ''
          }
          <div class="m3-olt-actions-row">
            <button type="button" class="m3-olt-act-pill is-reboot js-smartolt-act" data-act="reboot" title="Reiniciar ONU remotamente">
              <i class="ri-restart-line"></i><span>Reiniciar</span>
            </button>
            <button type="button" class="m3-olt-act-pill ${isDisabled ? 'is-enable' : 'is-suspend'} js-smartolt-act" data-act="${isDisabled ? 'enable' : 'disable'}" title="${isDisabled ? 'Reactivar servicio en OLT' : 'Suspender servicio en OLT'}">
              <i class="${isDisabled ? 'ri-wifi-line' : 'ri-wifi-off-line'}"></i><span>${isDisabled ? 'Activar' : 'Suspender'}</span>
            </button>
            <button type="button" class="m3-olt-act-pill is-deauth js-smartolt-act" data-act="delete" title="Desautorizar ONU de la OLT">
              <i class="ri-delete-bin-6-line"></i><span>Desautorizar</span>
            </button>
          </div>
          <button type="button" id="btn-crm-smartolt-draft" class="btn btn-secondary btn-sm" style="width:100%;justify-content:center;font-size:0.72rem;padding:6px 8px;margin-top:4px;border-radius:9999px;">
            <i class="ri-chat-forward-line"></i> Insertar diagnóstico en el chat
          </button>
        `;

        // Cargar velocidad / tráfico en tiempo real de la ONU
        const loadOnuRealtimeSpeed = async () => {
          if (!onu.externalId) return;
          const dlEl = smartBody.querySelector('#crm-smartolt-dl-val');
          const ulEl = smartBody.querySelector('#crm-smartolt-ul-val');
          const graphWrap = smartBody.querySelector('#crm-smartolt-traffic-graph-wrap') as HTMLElement | null;
          const graphImg = smartBody.querySelector('#crm-smartolt-traffic-graph') as HTMLImageElement | null;
          try {
            const adv = await apiFetch<any>(`/api/smartolt/onu/${encodeURIComponent(onu.externalId)}/advanced`);
            const rxRate = adv?.traffic?.download || adv?.rxRate || adv?.downloadRate || adv?.speedProfiles?.download || onu.downloadProfile;
            const txRate = adv?.traffic?.upload || adv?.txRate || adv?.uploadRate || adv?.speedProfiles?.upload || onu.uploadProfile;
            if (dlEl && rxRate) dlEl.textContent = String(rxRate);
            if (ulEl && txRate) ulEl.textContent = String(txRate);
          } catch {
            // mantener perfil si /advanced no responde tasas
          }
          if (graphWrap && graphImg) {
            try {
              const gRes = await apiFetch<{ dataUrl?: string; image?: string }>(
                `/api/smartolt/onu/${encodeURIComponent(onu.externalId)}/graph/traffic`
              );
              const src = gRes?.dataUrl || gRes?.image || '';
              if (src) {
                graphImg.src = src;
                graphWrap.style.display = 'block';
              }
            } catch {
              // gráfico opcional
            }
          }
        };
        smartBody.querySelector('#btn-crm-smartolt-speed-refresh')?.addEventListener('click', () => {
          void loadOnuRealtimeSpeed();
        });
        void loadOnuRealtimeSpeed();

        smartBody.querySelector('#btn-crm-smartolt-link')?.addEventListener('click', async () => {
          if (!customer?.id) return;
          try {
            const r = await apiFetch<{ message?: string }>(
              `/api/smartolt/customer/${encodeURIComponent(String(customer.id))}/link-onu`,
              {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ serial: onu.sn || onu.externalId }),
              }
            );
            customer.equipmentSerial = onu.sn || onu.externalId;
            showSystemToast('SmartOLT', r?.message || 'ONU vinculada al cliente.', 'success');
            void runSmartOltLookup(onu.sn || onu.externalId, false);
          } catch (err) {
            showSystemToast('Error SmartOLT', (err as Error).message, 'danger');
          }
        });

        smartBody.querySelector('#btn-crm-smartolt-draft')?.addEventListener('click', () => {
          const clientName = customer?.fullName || conv.contact_name || 'Estimado cliente';
          let draft = '';
          if (isDisabled) {
            draft = `Hola ${clientName}, revisamos su línea de fibra óptica y figura suspendida administrativamente. Permítame verificar su estado de cuenta para reactivarla cuanto antes.`;
          } else if (isPowerFail) {
            draft = `Hola ${clientName}, acabamos de revisar su equipo en nuestra central y nos indica *falta de energía eléctrica (Power Fail)*. Por favor verifique que su router/ONU esté conectado a la corriente y encendido.`;
          } else if (isLos) {
            draft = `Hola ${clientName}, revisamos su conexión en nuestra central y detectamos *pérdida de señal óptica (LOS)*. Por favor verifique que el cable delgado de fibra óptica no esté desconectado o doblado; si todo se ve bien, coordinaremos una visita técnica.`;
          } else if (onu.signalQuality === 'critical') {
            draft = `Hola ${clientName}, su equipo está conectado pero registra *señal óptica débil (${onu.rxPower})*. Vamos a coordinar una revisión técnica para optimizar la potencia de su fibra.`;
          } else {
            draft = `Hola ${clientName}, acabamos de verificar su conexión en nuestra central OLT: su equipo está *Online* con señal óptica *${onu.signalLabel}* (${onu.rxPower}). Si nota lentitud, podemos reiniciar su equipo de forma remota ahora mismo.`;
          }
          const composer = document.getElementById('chat-composer-input') as HTMLTextAreaElement | null;
          if (composer) {
            composer.value = draft;
            composer.dispatchEvent(new Event('input', { bubbles: true }));
            composer.focus();
            showSystemToast('Diagnóstico listo', 'Mensaje insertado en el cuadro de texto para enviar.', 'success');
          } else {
            navigator.clipboard?.writeText(draft).catch(() => {});
            showSystemToast('Diagnóstico copiado', 'Texto copiado al portapapeles.', 'info');
          }
        });

        smartBody.querySelectorAll('.js-smartolt-act').forEach((btn) => {
          btn.addEventListener('click', async () => {
            const act = (btn as HTMLElement).dataset.act as 'reboot' | 'enable' | 'disable' | 'resync' | 'delete';
            if (act === 'disable' && !window.confirm(`¿Suspender la ONU ${onu.sn || onu.externalId} en SmartOLT?`)) {
              return;
            }
            if (act === 'delete' && !window.confirm(`⚠️ ¿Desautorizar (eliminar) la ONU ${onu.sn || onu.externalId} de la OLT? Esta acción desconectará al cliente.`)) {
              return;
            }
            const btnEl = btn as HTMLButtonElement;
            const prevHtml = btnEl.innerHTML;
            btnEl.disabled = true;
            btnEl.innerHTML = '<i class="ri-loader-4-line ri-spin"></i>';
            try {
              const r = await apiFetch<{ message?: string }>(
                `/api/smartolt/onu/${encodeURIComponent(onu.externalId)}/${act}`,
                { method: 'POST' }
              );
              showSystemToast('SmartOLT', r?.message || 'Comando ejecutado correctamente.', 'success');
              setTimeout(() => void runSmartOltLookup(onu.sn || onu.externalId, true), 1200);
            } catch (err) {
              showSystemToast('Error SmartOLT', (err as Error).message, 'danger');
            } finally {
              btnEl.disabled = false;
              btnEl.innerHTML = prevHtml;
            }
          });
        });
      } catch {
        // ocultar silenciosamente si SmartOLT no está activo
      }
    };

    document.getElementById('btn-crm-smartolt-refresh')?.addEventListener('click', () => {
      void runSmartOltLookup('', true);
    });
    void runSmartOltLookup();

    // 1. Recibos mensuales del cliente
    if (invListEl) {
      if (!customer?.id) {
        invListEl.innerHTML = '<div class="crm-rp-empty">Registra al cliente para ver su historial de recibos.</div>';
        if (invCountEl) invCountEl.textContent = '0';
      } else {
        try {
          const invRes = await apiFetch<{ data?: any[] }>(
            `/api/invoices?customerId=${encodeURIComponent(String(customer.id))}`
          );
          const invoices = Array.isArray(invRes?.data) ? invRes.data : [];
          if (invCountEl) invCountEl.textContent = String(invoices.length);
          if (invoices.length === 0) {
            invListEl.innerHTML = '<div class="crm-rp-empty">Sin recibos mensuales registrados.</div>';
          } else {
            invListEl.innerHTML = invoices
              .slice(0, 12)
              .map((inv: any) => {
                const st = String(inv.status || 'pending').toLowerCase();
                const badgeCls =
                  st === 'paid' ? 'is-ok' : st === 'overdue' ? 'is-danger' : 'is-warn';
                const badgeLbl =
                  st === 'paid' ? 'Pagado' : st === 'overdue' ? 'Vencido' : 'Pendiente';
                return `
                  <div class="crm-rp-row-card">
                    <div style="min-width:0;flex:1;">
                      <strong class="crm-rp-row-title">${esc(inv.period || inv.invoiceNumber || `Recibo #${inv.id}`)}</strong>
                      <div class="crm-rp-row-sub">${esc(inv.invoiceNumber || '')}${inv.dueDate ? ` · Vence ${esc(String(inv.dueDate).slice(0, 10))}` : ''}</div>
                    </div>
                    <div style="text-align:right;flex-shrink:0;">
                      <div class="crm-rp-row-amount">${fmtMoney(inv.amount ?? inv.total ?? 0)}</div>
                      <span class="crm-rp-badge ${badgeCls}">${badgeLbl}</span>
                    </div>
                  </div>
                `;
              })
              .join('');
          }
        } catch {
          invListEl.innerHTML = '<div class="crm-rp-empty">No se pudieron cargar los recibos.</div>';
        }
      }
    }

    // 2. Tickets de soporte (Bot + Órdenes técnicas del cliente)
    try {
      const [botTktRes, opsRes] = await Promise.all([
        apiFetch<{ tickets?: any[] }>('/api/bot/tickets').catch(() => ({ tickets: [] })),
        customer?.id
          ? apiFetch<{ data?: any[] }>(`/api/operations/orders?search=${encodeURIComponent(customer.fullName || '')}`).catch(() => ({ data: [] }))
          : Promise.resolve({ data: [] }),
      ]);

      const rawBotTickets = Array.isArray(botTktRes?.tickets) ? botTktRes.tickets : [];
      const matchedBotTickets = rawBotTickets.filter(
        (t: any) =>
          Number(t.conversation_id) === Number(conv.id) ||
          (customer?.id && Number(t.customer_id) === Number(customer.id))
      );

      const rawOps = Array.isArray(opsRes?.data) ? opsRes.data : [];
      const matchedOps = customer?.id
        ? rawOps.filter(
            (o: any) =>
              Number(o.customerId) === Number(customer.id) ||
              (customer.fullName && String(o.customerName || '').toLowerCase() === String(customer.fullName).toLowerCase())
          )
        : [];

      const unified = [
        ...matchedBotTickets.map((t: any) => ({
          rawId: Number(t.id),
          isSupportTicket: true,
          code: `TKT-${String(t.id).padStart(4, '0')}`,
          subject: t.subject || t.category || 'Ticket de soporte',
          category: t.category || 'Soporte Técnico',
          detail: t.description || '',
          status: String(t.status || 'open'),
          priority: String(t.priority || 'normal'),
          technician: String(t.assigned_technician || ''),
          date: t.updated_at || t.created_at || '',
        })),
        ...matchedOps.map((o: any) => ({
          rawId: Number(o.id),
          isSupportTicket: false,
          code: o.orderCode || `ORD-${o.id}`,
          subject: o.title || o.type || 'Orden técnica',
          category: o.type || 'Operaciones',
          detail: o.notes || o.address || '',
          status: String(o.status || 'pending'),
          priority: String(o.priority || 'normal'),
          technician: String(o.assignedTechnician || ''),
          date: o.createdAt || '',
        })),
      ];

      const openCount = unified.filter(
        (u) => !['closed', 'resolved', 'completed', 'cancelled', 'rejected'].includes(u.status.toLowerCase())
      ).length;

      if (kpiTicketsEl) {
        kpiTicketsEl.textContent =
          unified.length > 0 ? `${unified.length} (${openCount} ab.)` : '0';
      }
      if (tktCountEl) tktCountEl.textContent = String(unified.length);

      if (tktListEl) {
        if (unified.length === 0) {
          tktListEl.innerHTML = '<div class="crm-rp-empty">No hay tickets registrados. Pulsa «+ Nuevo» para crear uno y enviar su tarjeta visual.</div>';
        } else {
          tktListEl.innerHTML = unified
            .map((t, idx) => {
              const st = t.status.toLowerCase();
              const isDone = ['closed', 'resolved', 'completed'].includes(st);
              const badgeCls = isDone ? 'is-ok' : st === 'urgent' || t.priority === 'high' || t.priority === 'urgent' ? 'is-danger' : 'is-warn';
              return `
                <div class="crm-rp-row-card" style="flex-direction:column;align-items:stretch;gap:6px;">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <strong class="crm-rp-row-title">${esc(t.code)} · ${esc(t.subject)}</strong>
                    <span class="crm-rp-badge ${badgeCls}">${esc(getTicketStatusLabel(t.status))}</span>
                  </div>
                  ${t.detail ? `<div class="crm-rp-row-sub" style="white-space:normal;">${esc(t.detail.slice(0, 120))}</div>` : ''}
                  <div class="crm-rp-row-sub">
                    ${t.technician ? `Técnico: <strong>${esc(t.technician)}</strong> · ` : ''}${t.date ? new Date(t.date).toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' }) : ''}
                  </div>
                  <div style="display:flex;align-items:center;gap:6px;margin-top:2px;">
                    ${
                      t.isSupportTicket
                        ? `<select class="form-control js-crm-tkt-status" data-tkt-idx="${idx}" style="flex:1;padding:4px 8px;font-size:0.74rem;height:30px;">
                            <option value="open" ${st === 'open' ? 'selected' : ''}>Abierto</option>
                            <option value="in_progress" ${st === 'in_progress' ? 'selected' : ''}>En proceso</option>
                            <option value="on_the_way" ${st === 'on_the_way' ? 'selected' : ''}>Técnico en camino</option>
                            <option value="resolved" ${st === 'resolved' ? 'selected' : ''}>Resuelto</option>
                            <option value="closed" ${st === 'closed' ? 'selected' : ''}>Cerrado</option>
                          </select>`
                        : ''
                    }
                    <button type="button" class="btn btn-secondary btn-sm js-crm-tkt-send-card" data-tkt-idx="${idx}" style="padding:4px 9px;font-size:0.72rem;height:30px;white-space:nowrap;" title="Enviar tarjeta visual del ticket por WhatsApp">
                      <i class="ri-image-2-line"></i> Tarjeta
                    </button>
                  </div>
                </div>
              `;
            })
            .join('');

          tktListEl.querySelectorAll('.js-crm-tkt-status').forEach((sel) => {
            sel.addEventListener('change', async () => {
              const idx = Number((sel as HTMLElement).dataset.tktIdx);
              const t = unified[idx];
              const nextStatus = (sel as HTMLSelectElement).value;
              if (!t || !t.isSupportTicket) return;
              try {
                await apiFetch(`/api/bot/tickets/${t.rawId}`, {
                  method: 'PUT',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ status: nextStatus }),
                });
                t.status = nextStatus;
                await sendTicketCardToClient({
                  id: t.rawId,
                  code: t.code,
                  subject: t.subject,
                  category: t.category,
                  priority: t.priority,
                  status: nextStatus,
                  customerName: customer?.fullName || conv.contact_name,
                  assignedTechnician: t.technician,
                  updatedAt: new Date().toISOString(),
                });
                showSystemToast(
                  `Ticket ${t.code} actualizado`,
                  `Estado: ${getTicketStatusLabel(nextStatus)} — Tarjeta enviada al cliente.`,
                  'success'
                );
                await refreshInbox();
              } catch (err) {
                showSystemToast('Error actualizando ticket', (err as Error).message, 'danger');
              }
            });
          });

          tktListEl.querySelectorAll('.js-crm-tkt-send-card').forEach((btn) => {
            btn.addEventListener('click', async () => {
              const idx = Number((btn as HTMLElement).dataset.tktIdx);
              const t = unified[idx];
              if (!t) return;
              try {
                await sendTicketCardToClient({
                  id: t.rawId,
                  code: t.code,
                  subject: t.subject,
                  category: t.category,
                  priority: t.priority,
                  status: t.status,
                  customerName: customer?.fullName || conv.contact_name,
                  assignedTechnician: t.technician,
                  updatedAt: new Date().toISOString(),
                });
                showSystemToast('Tarjeta enviada', `Se envió la imagen del ticket ${t.code} al chat.`, 'success');
                await refreshInbox();
              } catch (err) {
                showSystemToast('Error enviando tarjeta', (err as Error).message, 'danger');
              }
            });
          });
        }
      }
    } catch {
      if (kpiTicketsEl) kpiTicketsEl.textContent = '0';
      if (tktListEl) tktListEl.innerHTML = '<div class="crm-rp-empty">No se pudieron cargar los tickets.</div>';
    }
  };

  void loadLiveCrmData();
}
