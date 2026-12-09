import {
  ConversationNoteItem,
  CrmTagItem,
  OmnichannelConversation,
} from './types';
import { showSystemToast } from './theme-engine';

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
  draftNote?: string;
}

/**
 * Renderiza el Panel CRM Derecho unificado con 3 pestañas:
 * 1) Perfil & Recibos (datos registrados, KPIs de meses de servicio / tickets / plan, historial de recibos)
 * 2) Tickets (historial de tickets de soporte y órdenes técnicas)
 * 3) Etiquetas y Notas (gestión de etiquetas CRM + notas internas del chat)
 */
export function renderCrmRightPanelHtml(input: CrmPanelRenderInput): string {
  const { conv, customer, activeTab, tags, notes, draftNote = '' } = input;
  const convTags = new Set<string>(Array.isArray(conv.tags) ? conv.tags : []);
  const chatTags = tags.filter((t) => t.scope === 'chat' || t.scope === 'both');
  const monthsActive = customer ? calcMonthsActive(customer) : 0;

  const statusBadge = customer
    ? customer.status === 'suspended'
      ? '<span class="crm-rp-badge is-danger">Suspendido</span>'
      : customer.status === 'pending_installation'
      ? '<span class="crm-rp-badge is-warn">Pendiente</span>'
      : '<span class="crm-rp-badge is-ok">Activo</span>'
    : '<span class="crm-rp-badge is-muted">Sin registrar</span>';

  const profileTabHtml = `
    <div class="crm-rp-section">
      <div class="crm-rp-identity-card">
        <div class="crm-rp-identity-top">
          <div class="crm-rp-avatar" style="background:${esc(conv.avatar_color || '#2563eb')};">
            ${esc((customer?.fullName || conv.contact_name || '?').slice(0, 2).toUpperCase())}
          </div>
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
              <strong class="crm-rp-name">${esc(customer?.fullName || conv.contact_name)}</strong>
              ${statusBadge}
            </div>
            <div class="crm-rp-sub">
              <i class="ri-phone-line"></i> ${esc(customer?.phone || conv.contact_handle || '--')}
            </div>
          </div>
        </div>

        <div class="crm-rp-meta-list">
          <div class="crm-rp-meta-row">
            <i class="ri-map-pin-2-line"></i>
            <span>${esc(customer?.address || 'Sin dirección registrada')}</span>
          </div>
          ${
            customer?.identification
              ? `<div class="crm-rp-meta-row"><i class="ri-id-card-line"></i><span>DNI/RUC: <strong>${esc(customer.identification)}</strong> · ${esc(customer.customerCode || '')}</span></div>`
              : ''
          }
          ${
            customer?.email
              ? `<div class="crm-rp-meta-row"><i class="ri-mail-line"></i><span>${esc(customer.email)}</span></div>`
              : ''
          }
          ${
            conv.assigned_to_name
              ? `<div class="crm-rp-meta-row"><i class="ri-user-star-line"></i><span>Agente: <strong>${esc(conv.assigned_to_name)}</strong></span></div>`
              : ''
          }
        </div>

        ${
          customer
            ? `<button type="button" class="btn btn-secondary btn-sm" id="btn-drawer-open-customer-360" data-customer-id="${customer.id}" style="width:100%;justify-content:center;margin-top:4px;">
                 <i class="ri-external-link-line"></i> Abrir Ficha 360°
               </button>`
            : `<button type="button" class="btn btn-primary btn-sm" id="btn-chat-register-customer" style="width:100%;justify-content:center;margin-top:4px;">
                 <i class="ri-user-add-line"></i> Registrar como cliente
               </button>`
        }
      </div>

      <!-- 3 Cards KPI: Meses de servicio, Tickets de soporte, Plan asignado -->
      <div class="crm-rp-kpi-grid">
        <div class="crm-rp-kpi-card">
          <span class="crm-rp-kpi-ico is-months"><i class="ri-calendar-check-line"></i></span>
          <span class="crm-rp-kpi-label">Servicio</span>
          <strong class="crm-rp-kpi-val" id="crm-rp-kpi-months">${customer ? `${monthsActive} ${monthsActive === 1 ? 'mes' : 'meses'}` : '—'}</strong>
        </div>
        <div class="crm-rp-kpi-card">
          <span class="crm-rp-kpi-ico is-tickets"><i class="ri-customer-service-2-line"></i></span>
          <span class="crm-rp-kpi-label">Tickets</span>
          <strong class="crm-rp-kpi-val" id="crm-rp-kpi-tickets">…</strong>
        </div>
        <div class="crm-rp-kpi-card is-wide">
          <span class="crm-rp-kpi-ico is-plan"><i class="ri-wifi-line"></i></span>
          <div style="min-width:0;flex:1;">
            <span class="crm-rp-kpi-label">Plan asignado</span>
            <strong class="crm-rp-kpi-val" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
              ${esc(customer?.serviceName || customer?.planName || 'Sin plan')}
            </strong>
          </div>
          ${
            customer?.servicePrice
              ? `<span class="crm-rp-plan-price">${fmtMoney(customer.servicePrice)}/mes</span>`
              : ''
          }
        </div>
      </div>

      <!-- Historial de Recibos Mensuales -->
      <div class="crm-rp-block">
        <div class="crm-rp-block-head">
          <span><i class="ri-receipt-line"></i> Recibos mensuales</span>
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
          <span><i class="ri-ticket-2-line"></i> Historial de Tickets</span>
          <span class="crm-rp-count-pill" id="crm-rp-tickets-count">…</span>
        </div>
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
          <i class="ri-user-3-line"></i>
          <span>Panel CRM</span>
        </div>
        <button type="button" class="btn-icon-ghost" id="btn-close-side-drawer" title="Cerrar panel CRM" aria-label="Cerrar panel CRM">
          <i class="ri-close-line"></i>
        </button>
      </div>

      <div class="crm-rp-tabs" role="tablist">
        <button type="button" class="crm-rp-tab js-crm-rp-tab ${activeTab === 'profile' ? 'active' : ''}" data-tab="profile" role="tab" aria-selected="${activeTab === 'profile'}">
          <i class="ri-receipt-line"></i> Perfil
        </button>
        <button type="button" class="crm-rp-tab js-crm-rp-tab ${activeTab === 'tickets' ? 'active' : ''}" data-tab="tickets" role="tab" aria-selected="${activeTab === 'tickets'}">
          <i class="ri-ticket-2-line"></i> Tickets
        </button>
        <button type="button" class="crm-rp-tab js-crm-rp-tab ${activeTab === 'notes' ? 'active' : ''}" data-tab="notes" role="tab" aria-selected="${activeTab === 'notes'}">
          <i class="ri-price-tag-3-line"></i> Notas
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
  apiFetch: <T = any>(url: string, init?: RequestInit) => Promise<T>;
  refreshInbox: () => Promise<void>;
  onSwitchTab: (tab: CrmRightTab) => void;
  onClose: () => void;
}

/**
 * Conecta eventos del Panel CRM Derecho y carga de forma asíncrona los recibos mensuales y tickets reales.
 */
export function bindCrmRightPanelEvents(cb: CrmPanelBindCallbacks): void {
  const { conv, customer, apiFetch, refreshInbox, onSwitchTab, onClose } = cb;
  const panel = document.getElementById('crm-right-panel');
  if (!panel) return;

  panel.querySelector('#btn-close-side-drawer')?.addEventListener('click', onClose);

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
          code: `TKT-${t.id}`,
          subject: t.subject || t.category || 'Ticket de soporte',
          detail: t.description || '',
          status: String(t.status || 'open'),
          priority: String(t.priority || 'normal'),
          date: t.created_at || '',
        })),
        ...matchedOps.map((o: any) => ({
          code: o.orderCode || `ORD-${o.id}`,
          subject: o.title || o.type || 'Orden técnica',
          detail: o.notes || o.address || '',
          status: String(o.status || 'pending'),
          priority: String(o.priority || 'normal'),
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
          tktListEl.innerHTML = '<div class="crm-rp-empty">No hay tickets de soporte registrados para este cliente.</div>';
        } else {
          tktListEl.innerHTML = unified
            .map((t) => {
              const st = t.status.toLowerCase();
              const isDone = ['closed', 'resolved', 'completed'].includes(st);
              const badgeCls = isDone ? 'is-ok' : st === 'urgent' || t.priority === 'high' ? 'is-danger' : 'is-warn';
              return `
                <div class="crm-rp-row-card" style="flex-direction:column;align-items:stretch;gap:4px;">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <strong class="crm-rp-row-title">${esc(t.code)} · ${esc(t.subject)}</strong>
                    <span class="crm-rp-badge ${badgeCls}">${esc(t.status)}</span>
                  </div>
                  ${t.detail ? `<div class="crm-rp-row-sub" style="white-space:normal;">${esc(t.detail.slice(0, 120))}</div>` : ''}
                  <div class="crm-rp-row-sub">${t.date ? new Date(t.date).toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' }) : ''}</div>
                </div>
              `;
            })
            .join('');
        }
      }
    } catch {
      if (kpiTicketsEl) kpiTicketsEl.textContent = '0';
      if (tktListEl) tktListEl.innerHTML = '<div class="crm-rp-empty">No se pudieron cargar los tickets.</div>';
    }
  };

  void loadLiveCrmData();
}
