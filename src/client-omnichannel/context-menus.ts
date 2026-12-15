import {
  CrmTagItem,
  OmnichannelConversation,
  OmnichannelMessage,
  UserItem,
} from './types';
import { showSystemToast } from './theme-engine';

const MENU_ID = 'omnichannel-floating-context-menu';

function esc(val: unknown): string {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function closeOmnichannelContextMenu(): void {
  document.getElementById(MENU_ID)?.remove();
}

function mountMenuAt(x: number, y: number, html: string): HTMLElement {
  closeOmnichannelContextMenu();
  const menu = document.createElement('div');
  menu.id = MENU_ID;
  menu.className = 'omni-ctx-menu';
  menu.setAttribute('role', 'menu');
  menu.innerHTML = html;
  menu.style.visibility = 'hidden';
  menu.style.left = `${x}px`;
  menu.style.top = `${y}px`;
  document.body.appendChild(menu);

  const rect = menu.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  let finalX = x;
  let finalY = y;
  if (finalX + rect.width > vw - 12) finalX = Math.max(12, vw - rect.width - 12);
  if (finalY + rect.height > vh - 12) finalY = Math.max(12, vh - rect.height - 12);
  menu.style.left = `${finalX}px`;
  menu.style.top = `${finalY}px`;
  menu.style.visibility = 'visible';

  menu.addEventListener('click', (e) => e.stopPropagation());
  menu.addEventListener('contextmenu', (e) => e.preventDefault());

  const onOutside = () => {
    closeOmnichannelContextMenu();
    document.removeEventListener('click', onOutside);
    document.removeEventListener('scroll', onScrollOutside, true);
    document.removeEventListener('keydown', onEsc);
  };
  const onScrollOutside = (e: Event) => {
    if (e.target instanceof Node && menu.contains(e.target)) return;
    onOutside();
  };
  const onEsc = (e: KeyboardEvent) => {
    if (e.key === 'Escape') onOutside();
  };
  setTimeout(() => {
    document.addEventListener('click', onOutside);
    document.addEventListener('scroll', onScrollOutside, true);
    document.addEventListener('keydown', onEsc);
  }, 0);

  return menu;
}

export interface ChatContextMenuCallbacks {
  conv: OmnichannelConversation;
  tags: CrmTagItem[];
  users: UserItem[];
  apiFetch: <T = any>(url: string, init?: RequestInit) => Promise<T>;
  refreshInbox: () => Promise<void>;
}

/**
 * Menú contextual (Click derecho sobre una conversación en la lista de chats):
 * Archivar, Asignar (>), Marcar como no leído, Etiquetar (>), Eliminar.
 */
export function openChatContextMenu(
  x: number,
  y: number,
  cb: ChatContextMenuCallbacks
): void {
  const { conv, tags, users, apiFetch, refreshInbox } = cb;
  const isArchived = conv.conversation_status === 'closed';
  const hasUnread = Number(conv.unread_count || 0) > 0;
  const currentTags = new Set<string>(Array.isArray(conv.tags) ? conv.tags : []);
  const chatTags = tags.filter((t) => t.scope === 'chat' || t.scope === 'both');

  const agentsHtml =
    users.length > 0
      ? `
          <div class="omni-ctx-sub-search-wrap">
            <i class="ri-search-line"></i>
            <input type="text" class="omni-ctx-sub-search" id="ctx-assign-search" placeholder="Buscar agente o técnico..." autocomplete="off" />
          </div>
          <div class="omni-ctx-sub-list" id="ctx-assign-list">
            ${users
              .map((u) => {
                const agentLabel = String((u as any).full_name || (u as any).name || 'Agente');
                const roleLabel = String((u as any).roleName || (u as any).role_name || (u as any).role || '').trim();
                const initials = agentLabel
                  .trim()
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((w) => w[0])
                  .join('')
                  .toUpperCase() || 'AG';
                const active = conv.assigned_to_user_id === String(u.id) || conv.assigned_to_name === agentLabel;
                return `
                  <button type="button" class="omni-ctx-subitem js-ctx-assign-agent ${active ? 'is-active' : ''}" data-uid="${esc(u.id)}" data-uname="${esc(agentLabel)}" data-search="${esc(`${agentLabel} ${roleLabel}`.toLowerCase())}">
                    <span class="omni-ctx-sub-avatar">${esc(initials)}</span>
                    <span style="flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.2;">
                      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(agentLabel)}</span>
                      ${roleLabel ? `<span style="font-size:0.68rem;opacity:0.6;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(roleLabel)}</span>` : ''}
                    </span>
                    ${active ? '<i class="ri-check-line" style="color:var(--ui-accent, #2563eb);margin-left:auto;"></i>' : ''}
                  </button>
                `;
              })
              .join('')}
          </div>
          ${
            conv.assigned_to_name
              ? `<div class="omni-ctx-sep"></div>
                 <button type="button" class="omni-ctx-subitem js-ctx-assign-agent" data-uid="" data-uname="" style="color:#ef4444;">
                   <i class="ri-user-unfollow-line"></i><span>Quitar asignación</span>
                 </button>`
              : ''
          }
        `
      : `<div class="omni-ctx-empty">No hay agentes disponibles</div>`;

  const tagsHtml =
    chatTags.length > 0
      ? `<div class="omni-ctx-sub-list">
          ${chatTags
            .map((t) => {
              const on = currentTags.has(t.name);
              return `
                <button type="button" class="omni-ctx-subitem js-ctx-toggle-tag ${on ? 'is-active' : ''}" data-tag="${esc(t.name)}">
                  <span class="omni-ctx-tag-dot" style="background:${esc(t.color || '#3b82f6')};"></span>
                  <span style="flex:1;">${esc(t.name)}</span>
                  ${on ? '<i class="ri-check-line" style="color:var(--ui-accent, #2563eb);"></i>' : ''}
                </button>
              `;
            })
            .join('')}
        </div>`
      : `<div class="omni-ctx-empty">Sin etiquetas creadas</div>`;

  const menu = mountMenuAt(
    x,
    y,
    `
      <button type="button" class="omni-ctx-item" id="ctx-chat-archive" role="menuitem">
        <i class="${isArchived ? 'ri-inbox-unarchive-line' : 'ri-archive-line'}"></i>
        <span>${isArchived ? 'Desarchivar' : 'Archivar'}</span>
      </button>

      <div class="omni-ctx-has-sub">
        <button type="button" class="omni-ctx-item js-ctx-open-sub" data-sub="assign" role="menuitem">
          <i class="ri-user-add-line"></i>
          <span>Asignar${conv.assigned_to_name ? ` (${esc(conv.assigned_to_name)})` : ''}</span>
          <i class="ri-arrow-right-s-line omni-ctx-chevron"></i>
        </button>
        <div class="omni-ctx-submenu" id="ctx-sub-assign" style="display:none;">
          ${agentsHtml}
        </div>
      </div>

      <button type="button" class="omni-ctx-item" id="ctx-chat-unread" role="menuitem">
        <i class="${hasUnread ? 'ri-mail-open-line' : 'ri-mail-unread-line'}"></i>
        <span>${hasUnread ? 'Marcar como leído' : 'Marcar como no leído'}</span>
      </button>

      <div class="omni-ctx-has-sub">
        <button type="button" class="omni-ctx-item js-ctx-open-sub" data-sub="tags" role="menuitem">
          <i class="ri-price-tag-3-line"></i>
          <span>Etiquetar</span>
          <i class="ri-arrow-right-s-line omni-ctx-chevron"></i>
        </button>
        <div class="omni-ctx-submenu" id="ctx-sub-tags" style="display:none;">
          ${tagsHtml}
        </div>
      </div>

      <div class="omni-ctx-sep"></div>

      <button type="button" class="omni-ctx-item is-danger" id="ctx-chat-delete" role="menuitem">
        <i class="ri-delete-bin-6-line"></i>
        <span>Eliminar</span>
      </button>
    `
  );

  // Submenús flotantes a la derecha (se abren al pasar el mouse o al hacer clic)
  let subCloseTimer: number | null = null;
  const cancelSubClose = () => {
    if (subCloseTimer !== null) {
      window.clearTimeout(subCloseTimer);
      subCloseTimer = null;
    }
  };
  const closeAllSubmenus = () => {
    menu.querySelectorAll('.omni-ctx-submenu').forEach((s) => {
      (s as HTMLElement).style.display = 'none';
    });
    menu.querySelectorAll('.js-ctx-open-sub').forEach((b) => b.classList.remove('is-sub-open'));
  };
  const openSubmenuAtRight = (triggerBtn: HTMLElement, targetKey: string, focusSearch = false) => {
    cancelSubClose();
    closeAllSubmenus();
    const subEl = menu.querySelector(`#ctx-sub-${targetKey}`) as HTMLElement | null;
    if (!subEl) return;
    triggerBtn.classList.add('is-sub-open');
    subEl.classList.remove('is-flip-left');
    subEl.style.top = '-6px';
    subEl.style.visibility = 'hidden';
    subEl.style.display = 'flex';

    const menuRect = menu.getBoundingClientRect();
    const btnRect = triggerBtn.getBoundingClientRect();
    const subRect = subEl.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Priorizar siempre a la derecha; si no cabe en pantalla, voltear a la izquierda
    if (menuRect.right + 8 + subRect.width > vw - 10 && menuRect.left - 8 - subRect.width >= 10) {
      subEl.classList.add('is-flip-left');
    }

    // Ajustar verticalmente si se sale por abajo
    const overflowBottom = btnRect.top - 6 + subRect.height - (vh - 10);
    if (overflowBottom > 0) {
      subEl.style.top = `${-6 - overflowBottom}px`;
    }

    subEl.style.visibility = 'visible';

    if (focusSearch && targetKey === 'assign') {
      const searchInp = subEl.querySelector('#ctx-assign-search') as HTMLInputElement | null;
      if (searchInp) setTimeout(() => searchInp.focus(), 20);
    }
  };

  menu.querySelectorAll('.omni-ctx-has-sub').forEach((wrap) => {
    const triggerBtn = wrap.querySelector('.js-ctx-open-sub') as HTMLElement | null;
    const targetKey = triggerBtn?.dataset.sub || '';
    const subEl = wrap.querySelector('.omni-ctx-submenu') as HTMLElement | null;
    if (!triggerBtn || !targetKey || !subEl) return;

    triggerBtn.addEventListener('mouseenter', () => {
      openSubmenuAtRight(triggerBtn, targetKey, false);
    });
    triggerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = subEl.style.display === 'flex';
      if (isOpen) {
        closeAllSubmenus();
      } else {
        openSubmenuAtRight(triggerBtn, targetKey, true);
      }
    });
    subEl.addEventListener('mouseenter', cancelSubClose);
    wrap.addEventListener('mouseleave', () => {
      cancelSubClose();
      subCloseTimer = window.setTimeout(() => {
        if (!wrap.matches(':hover') && !subEl.matches(':hover')) {
          closeAllSubmenus();
        }
      }, 180);
    });
  });

  // Cerrar submenús si el usuario pasa el mouse por otro ítem principal
  menu.querySelectorAll(':scope > .omni-ctx-item').forEach((item) => {
    item.addEventListener('mouseenter', () => {
      cancelSubClose();
      closeAllSubmenus();
    });
  });

  // Buscador rápido dentro del submenú Asignar
  const assignSearch = menu.querySelector('#ctx-assign-search') as HTMLInputElement | null;
  assignSearch?.addEventListener('input', () => {
    const q = assignSearch.value
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim()
      .toLowerCase();
    menu.querySelectorAll('#ctx-assign-list .js-ctx-assign-agent').forEach((el) => {
      const btnEl = el as HTMLElement;
      const hay = (btnEl.dataset.search || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();
      btnEl.style.display = !q || hay.includes(q) ? 'flex' : 'none';
    });
  });

  menu.querySelector('#ctx-chat-archive')?.addEventListener('click', async () => {
    closeOmnichannelContextMenu();
    try {
      const nextStatus = isArchived ? 'open' : 'closed';
      await apiFetch(`/api/inbox/conversations/${conv.id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      showSystemToast(
        nextStatus === 'closed' ? 'Chat archivado' : 'Chat desarchivado',
        conv.contact_name,
        'success'
      );
      await refreshInbox();
    } catch (err) {
      showSystemToast('Error', (err as Error).message, 'danger');
    }
  });

  menu.querySelector('#ctx-chat-unread')?.addEventListener('click', async () => {
    closeOmnichannelContextMenu();
    try {
      const endpoint = hasUnread
        ? `/api/inbox/conversations/${conv.id}/read`
        : `/api/inbox/conversations/${conv.id}/unread`;
      await apiFetch(endpoint, { method: 'POST' });
      showSystemToast(
        hasUnread ? 'Marcado como leído' : 'Marcado como no leído',
        conv.contact_name,
        'info'
      );
      await refreshInbox();
    } catch (err) {
      showSystemToast('Error', (err as Error).message, 'danger');
    }
  });

  menu.querySelectorAll('.js-ctx-assign-agent').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const uid = (btn as HTMLElement).dataset.uid || '';
      const uname = (btn as HTMLElement).dataset.uname || '';
      closeOmnichannelContextMenu();
      try {
        await apiFetch(`/api/inbox/conversations/${conv.id}/assign`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ user_id: uid, user_name: uname }),
        });
        showSystemToast(
          uname ? `Asignado a ${uname}` : 'Asignación removida',
          conv.contact_name,
          'success'
        );
        await refreshInbox();
      } catch (err) {
        showSystemToast('Error asignando chat', (err as Error).message, 'danger');
      }
    });
  });

  menu.querySelectorAll('.js-ctx-toggle-tag').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const tagName = (btn as HTMLElement).dataset.tag || '';
      if (!tagName) return;
      if (currentTags.has(tagName)) currentTags.delete(tagName);
      else currentTags.add(tagName);
      closeOmnichannelContextMenu();
      try {
        await apiFetch(`/api/inbox/conversations/${conv.id}/tags`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ tags: Array.from(currentTags) }),
        });
        showSystemToast('Etiquetas actualizadas', conv.contact_name, 'success');
        await refreshInbox();
      } catch (err) {
        showSystemToast('Error actualizando etiquetas', (err as Error).message, 'danger');
      }
    });
  });

  menu.querySelector('#ctx-chat-delete')?.addEventListener('click', async () => {
    closeOmnichannelContextMenu();
    if (!window.confirm(`¿Eliminar definitivamente el chat de "${conv.contact_name}" y todos sus mensajes?`)) {
      return;
    }
    try {
      await apiFetch(`/api/inbox/conversations/${conv.id}`, { method: 'DELETE' });
      showSystemToast('Conversación eliminada', conv.contact_name, 'success');
      await refreshInbox();
    } catch (err) {
      showSystemToast('Error eliminando chat', (err as Error).message, 'danger');
    }
  });
}

export interface MessageContextMenuCallbacks {
  conv: OmnichannelConversation;
  msg: OmnichannelMessage;
  apiFetch: <T = any>(url: string, init?: RequestInit) => Promise<T>;
  refreshInbox: () => Promise<void>;
  onReply: (msg: OmnichannelMessage) => void;
  onForward: (msg: OmnichannelMessage) => void;
  onOpenNotesWithDraft: (draftText: string) => void;
}

/**
 * Menú contextual (Click derecho sobre una burbuja de mensaje):
 * Reacciones rápidas (👍 ❤️ 😂 🔥 🙏), Responder, Copiar, Reenviar, Fijar, Seleccionar, Recordatorio, Añadir notas.
 */
export function openMessageContextMenu(
  x: number,
  y: number,
  cb: MessageContextMenuCallbacks
): void {
  const { conv, msg, apiFetch, refreshInbox, onReply, onForward, onOpenNotesWithDraft } = cb;
  const isPinned = Number(conv.pinned_message_id || 0) === Number(msg.id);
  const quickEmojis = ['👍', '❤️', '😂', '🔥', '🙏'];

  const menu = mountMenuAt(
    x,
    y,
    `
      <div class="omni-ctx-emoji-bar" role="group" aria-label="Reacciones rápidas">
        ${quickEmojis
          .map(
            (em) =>
              `<button type="button" class="omni-ctx-emoji-btn js-ctx-msg-react" data-emoji="${em}" title="Reaccionar ${em}">${em}</button>`
          )
          .join('')}
      </div>
      <div class="omni-ctx-sep"></div>
      <button type="button" class="omni-ctx-item" id="ctx-msg-reply" role="menuitem">
        <i class="ri-reply-line"></i><span>Responder</span>
      </button>
      <button type="button" class="omni-ctx-item" id="ctx-msg-copy" role="menuitem">
        <i class="ri-file-copy-line"></i><span>Copiar</span>
      </button>
      <button type="button" class="omni-ctx-item" id="ctx-msg-forward" role="menuitem">
        <i class="ri-share-forward-line"></i><span>Reenviar</span>
      </button>
      <button type="button" class="omni-ctx-item" id="ctx-msg-pin" role="menuitem">
        <i class="${isPinned ? 'ri-unpin-line' : 'ri-pushpin-line'}"></i>
        <span>${isPinned ? 'Desfijar' : 'Fijar'}</span>
      </button>
      <button type="button" class="omni-ctx-item" id="ctx-msg-select" role="menuitem">
        <i class="ri-checkbox-line"></i><span>Seleccionar</span>
      </button>
      <div class="omni-ctx-sep"></div>
      <button type="button" class="omni-ctx-item" id="ctx-msg-reminder" role="menuitem">
        <i class="ri-notification-3-line"></i><span>Recordatorio</span>
      </button>
      <button type="button" class="omni-ctx-item" id="ctx-msg-add-note" role="menuitem">
        <i class="ri-sticky-note-line"></i><span>Añadir notas</span>
      </button>
    `
  );

  menu.querySelectorAll('.js-ctx-msg-react').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const emoji = (btn as HTMLElement).dataset.emoji || '';
      closeOmnichannelContextMenu();
      if (!emoji) return;
      try {
        await apiFetch(`/api/inbox/messages/${msg.id}/reaction`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ emoji }),
        });
        await refreshInbox();
      } catch (err) {
        showSystemToast('Error al reaccionar', (err as Error).message, 'danger');
      }
    });
  });

  menu.querySelector('#ctx-msg-reply')?.addEventListener('click', () => {
    closeOmnichannelContextMenu();
    onReply(msg);
  });

  menu.querySelector('#ctx-msg-copy')?.addEventListener('click', async () => {
    closeOmnichannelContextMenu();
    const txt = String(msg.body || '').trim();
    if (!txt) {
      showSystemToast('Sin texto', 'Este mensaje no contiene texto para copiar.', 'info');
      return;
    }
    try {
      await navigator.clipboard.writeText(txt);
      showSystemToast('Copiado', 'Texto copiado al portapapeles.', 'success');
    } catch {
      showSystemToast('No se pudo copiar', txt, 'info');
    }
  });

  menu.querySelector('#ctx-msg-forward')?.addEventListener('click', () => {
    closeOmnichannelContextMenu();
    onForward(msg);
  });

  menu.querySelector('#ctx-msg-pin')?.addEventListener('click', async () => {
    closeOmnichannelContextMenu();
    try {
      await apiFetch(`/api/inbox/conversations/${conv.id}/pin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message_id: isPinned ? null : msg.id,
          body: isPinned ? '' : msg.body || '[Archivo adjunto]',
        }),
      });
      showSystemToast(
        isPinned ? 'Mensaje desfijado' : 'Mensaje fijado en el chat',
        (msg.body || '').slice(0, 60),
        'success'
      );
      await refreshInbox();
    } catch (err) {
      showSystemToast('Error fijando mensaje', (err as Error).message, 'danger');
    }
  });

  menu.querySelector('#ctx-msg-select')?.addEventListener('click', () => {
    closeOmnichannelContextMenu();
    const row = document.querySelector(`.chat-msg-row[data-id="${msg.id}"]`) as HTMLElement | null;
    if (row) {
      row.classList.toggle('is-selected-msg');
      const selectedCount = document.querySelectorAll('.chat-msg-row.is-selected-msg').length;
      showSystemToast(
        selectedCount > 0 ? `${selectedCount} mensaje(s) seleccionado(s)` : 'Selección limpiada',
        'Haz click derecho para copiar o responder.',
        'info'
      );
    }
  });

  menu.querySelector('#ctx-msg-reminder')?.addEventListener('click', async () => {
    closeOmnichannelContextMenu();
    const when = window.prompt(
      'Recordatorio (ej. "Llamar hoy 5pm" o fecha/hora):',
      `Seguimiento: "${String(msg.body || '').slice(0, 80)}"`
    );
    if (!when || !when.trim()) return;
    try {
      await apiFetch(`/api/inbox/conversations/${conv.id}/notes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: `🔔 Recordatorio: ${when.trim()}` }),
      });
      showSystemToast('Recordatorio guardado', 'Disponible en la pestaña Notas del panel CRM.', 'success');
      await refreshInbox();
      onOpenNotesWithDraft('');
    } catch (err) {
      showSystemToast('Error guardando recordatorio', (err as Error).message, 'danger');
    }
  });

  menu.querySelector('#ctx-msg-add-note')?.addEventListener('click', () => {
    closeOmnichannelContextMenu();
    const preview = String(msg.body || '').trim();
    onOpenNotesWithDraft(preview ? `Ref. mensaje: "${preview.slice(0, 120)}"\n` : '');
  });
}
