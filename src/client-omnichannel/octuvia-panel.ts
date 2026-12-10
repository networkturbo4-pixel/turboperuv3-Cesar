import { ChannelConnections, OmnichannelConversation } from './types';

function esc(str: any): string {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function apiOctuvia<T = any>(url: string, opts: RequestInit = {}): Promise<T> {
  const token =
    localStorage.getItem('tn_token') ||
    localStorage.getItem('token') ||
    sessionStorage.getItem('tn_token') ||
    '';
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(opts.headers as Record<string, string> | undefined),
  };
  if (token && !headers['Authorization']) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  const res = await fetch(url, {
    credentials: 'include',
    ...opts,
    headers,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error || data?.message || `HTTP ${res.status}`);
  }
  return data as T;
}

/**
 * Tarjeta completa de configuración Octuvia API (WhatsApp, Messenger e Instagram DM)
 * para la pestaña de Conexiones.
 */
export function renderOctuviaConnectionsCardHtml(
  conn: ChannelConnections,
  canEdit: boolean
): string {
  const disabledAttr = canEdit ? '' : 'disabled';
  const enabled = Boolean(conn.octuvia_enabled);
  const webhookUrl = `${window.location.origin}/api/webhooks/octuvia`;
  const accounts: any[] = Array.isArray(conn.octuvia_accounts_json)
    ? conn.octuvia_accounts_json
    : [];

  const renderAccountOptions = (platform: string, selectedId: string) => {
    const filtered = accounts.filter((a) => a.platform === platform);
    const opts = [
      `<option value="">— Seleccionar cuenta ${platform} —</option>`,
      ...filtered.map(
        (a) =>
          `<option value="${esc(a.id)}" ${a.id === selectedId ? 'selected' : ''}>${esc(
            a.display_name || a.name || a.phone_number || a.username || a.id
          )} (${esc(a.status || 'active')})</option>`
      ),
    ];
    if (selectedId && !filtered.some((a) => a.id === selectedId)) {
      opts.push(`<option value="${esc(selectedId)}" selected>${esc(selectedId)}</option>`);
    }
    return opts.join('');
  };

  const waSelected = conn.octuvia_whatsapp_account_id || '';
  const fbSelected = conn.octuvia_facebook_account_id || '';
  const igSelected = conn.octuvia_instagram_account_id || '';
  const waAccounts = accounts.filter((a) => a.platform === 'whatsapp');
  const fbAcc = accounts.find((a) => a.id === fbSelected);
  const igAcc = accounts.find((a) => a.id === igSelected);

  const waLinesListHtml = waAccounts.length
    ? `<div style="display:flex;flex-direction:column;gap:0.45rem;max-height:190px;overflow-y:auto;">
        ${waAccounts
          .map((a) => {
            const isPrimary = a.id === waSelected;
            const label = a.display_name || a.name || a.phone_number || a.id;
            const phone = a.phone_number && a.phone_number !== label ? a.phone_number : '';
            const statusOk = a.status === 'active';
            return `
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;padding:0.5rem 0.65rem;border-radius:10px;background:var(--surface-subtle);border:1px solid ${isPrimary ? 'var(--ui-accent,#2563eb)' : 'var(--widget-border)'};">
                <div style="min-width:0;">
                  <div style="font-size:0.8rem;font-weight:600;display:flex;align-items:center;gap:0.4rem;color:var(--text-primary);">
                    <span style="width:7px;height:7px;border-radius:999px;background:${statusOk ? '#10b981' : '#f59e0b'};flex-shrink:0;"></span>
                    <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(label)}</span>
                    ${isPrimary ? `<span style="font-size:0.65rem;padding:1px 6px;border-radius:999px;background:var(--ui-accent-soft,rgba(37,99,235,0.12));color:var(--ui-accent,#2563eb);">Principal</span>` : ''}
                  </div>
                  <div style="font-size:0.71rem;color:var(--text-muted);">${esc(phone || a.id)}${a.quality_rating ? ` · ${esc(a.quality_rating)}` : ''}</div>
                </div>
                <div style="display:flex;gap:0.25rem;flex-shrink:0;">
                  <button type="button" class="btn btn-secondary btn-sm js-oct-wa-line-profile" data-acc-id="${esc(a.id)}" title="Editar perfil y zona horaria" style="padding:0.25rem 0.45rem;font-size:0.72rem;" ${disabledAttr}>Perfil</button>
                  <button type="button" class="btn btn-secondary btn-sm js-oct-wa-line-reconnect" data-acc-id="${esc(a.id)}" title="Reconectar número" style="padding:0.25rem 0.45rem;font-size:0.72rem;" ${disabledAttr}>↻</button>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>`
    : `<div style="padding:0.65rem;border-radius:10px;background:var(--surface-subtle);border:1px dashed var(--widget-border);font-size:0.76rem;color:var(--text-muted);">
        Sin números sincronizados aún. Conecta uno o varios números WhatsApp y pulsa <strong>Sincronizar</strong>.
      </div>`;

  return `
    <!-- 1. CREDENCIALES PRINCIPALES Y WEBHOOK DE OCTUVIA -->
    <div class="crm-widget crm-widget-accent-top" id="octuvia-connections-card" style="border-top-color:#6D28D9;">
      <div style="display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:1rem;margin-bottom:1.1rem;">
        <div>
          <h3 style="font-size:1.15rem;display:flex;align-items:center;gap:0.5rem;">
            <span style="display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:8px;background:#6D28D9;color:#fff;font-weight:800;font-size:13px;">O</span>
            <span>Octuvia API Omnicanal — WhatsApp, Messenger e Instagram DM</span>
          </h3>
          <p style="font-size:0.84rem;color:var(--text-muted);margin-top:0.2rem;">
            Unifica todos tus canales oficiales con <strong>api.octuvia.com/v1</strong>: mensajes, plantillas, botones interactivos, archivos, reacciones, lectura, escribiendo…, comentarios, menciones, leads y conversiones.
          </p>
        </div>
        <div style="display:flex;align-items:center;gap:0.6rem;">
          <span class="micro-perm-pill ${enabled ? 'on' : 'off'}">
            <span class="status-dot"></span>
            <span>${enabled ? 'Octuvia Activo' : 'Inactivo'}</span>
          </span>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-open-octuvia-hub">
            <span>Abrir Hub Octuvia</span>
          </button>
        </div>
      </div>

      <div style="margin-bottom:0.95rem;padding:0.75rem 0.9rem;border-radius:0.75rem;background:var(--surface-subtle);border:1px solid var(--widget-border);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;">
        <label style="display:flex;align-items:center;gap:0.6rem;font-size:0.88rem;font-weight:600;cursor:pointer;margin:0;">
          <input type="checkbox" id="octuvia-enabled-toggle" switch ${enabled ? 'checked' : ''} ${disabledAttr} />
          <span>Activar Octuvia como motor principal de mensajería omnicanal</span>
        </label>
        <span style="font-size:0.76rem;color:var(--text-muted);">Cuentas sincronizadas: <strong>${accounts.length}</strong></span>
      </div>

      <div class="config-grid-3" style="gap:0.85rem;">
        <div class="form-group">
          <label class="form-label" for="octuvia-api-key">Secret API Key (Bearer octuvia_live_…) *</label>
          <input type="password" id="octuvia-api-key" class="form-control" placeholder="octuvia_live_..." value="${esc(
            conn.octuvia_api_key || ''
          )}" ${disabledAttr} />
        </div>
        <div class="form-group">
          <label class="form-label" for="octuvia-webhook-secret">Webhook Signing Secret (whsec_…)</label>
          <input type="password" id="octuvia-webhook-secret" class="form-control" placeholder="whsec_..." value="${esc(
            conn.octuvia_webhook_secret || ''
          )}" ${disabledAttr} />
        </div>
        <div class="form-group">
          <label class="form-label" for="octuvia-base-url">API Base URL</label>
          <input type="url" id="octuvia-base-url" class="form-control" value="${esc(
            conn.octuvia_base_url || 'https://api.octuvia.com/v1'
          )}" ${disabledAttr} />
        </div>
      </div>

      <div style="margin-top:0.9rem;padding:0.85rem;border-radius:0.75rem;background:var(--surface-subtle);border:1px solid var(--widget-border);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;">
        <div style="font-size:0.8rem;">
          <strong>URL de Webhook Octuvia:</strong>
          <code id="octuvia-webhook-url-text" style="margin-left:0.4rem;padding:0.15rem 0.5rem;border-radius:6px;background:rgba(109,40,217,0.12);color:#6D28D9;">${esc(
            webhookUrl
          )}</code>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:0.45rem;">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-octuvia-copy-webhook">Copiar URL</button>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-octuvia-register-webhook" ${disabledAttr}>Registrar Webhook Automático</button>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-octuvia-test-webhook">Probar Webhook</button>
        </div>
      </div>

      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.55rem;margin-top:1rem;">
        <button type="button" class="btn btn-primary btn-sm" id="btn-octuvia-save" ${disabledAttr}>Guardar Configuración Octuvia</button>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-octuvia-test">Probar Conexión</button>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-octuvia-sync">Sincronizar Cuentas y Chats</button>
      </div>
      <div id="octuvia-status-feedback" style="margin-top:0.65rem;font-size:0.8rem;color:var(--text-muted);"></div>
    </div>

    <!-- 2. CANALES CONECTADOS VÍA OCTUVIA (WHATSAPP, MESSENGER E INSTAGRAM DM) -->
    <div class="config-grid-3">
      <!-- WHATSAPP OCTUVIA (MULTI-NÚMERO) -->
      <div class="crm-widget" style="border-top:3px solid #10b981;display:flex;flex-direction:column;justify-content:space-between;gap:0.9rem;">
        <div style="display:flex;flex-direction:column;gap:0.8rem;">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <div style="display:flex;align-items:center;gap:0.55rem;">
              <span style="width:36px;height:36px;border-radius:10px;background:rgba(16,185,129,0.12);color:#10b981;border:1px solid rgba(16,185,129,0.24);display:inline-flex;align-items:center;justify-content:center;font-size:19px;">
                <i class="ri-whatsapp-line"></i>
              </span>
              <div>
                <h4 style="font-size:1rem;margin:0;">WhatsApp (Multi-línea)</h4>
                <span style="font-size:0.73rem;color:var(--text-muted);">${waAccounts.length} línea(s) conectada(s)</span>
              </div>
            </div>
            <span class="micro-perm-pill ${waSelected || waAccounts.length > 0 ? 'on' : 'off'}">
              <span class="status-dot"></span>
              <span>${waAccounts.length > 1 ? `${waAccounts.length} líneas` : waSelected || waAccounts.length === 1 ? 'Activo' : 'Sin asignar'}</span>
            </span>
          </div>

          ${waLinesListHtml}

          <div class="form-group">
            <label class="form-label" for="octuvia-wa-account">Línea principal por defecto (acc_…)</label>
            <select id="octuvia-wa-account" class="form-control" ${disabledAttr}>
              ${renderAccountOptions('whatsapp', waSelected)}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-wa-account-manual">O pegar Account ID manual</label>
            <input type="text" id="octuvia-wa-account-manual" class="form-control" placeholder="acc_01J..." value="${esc(waSelected)}" ${disabledAttr} />
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-wa-onboarding">Modalidad para agregar nuevo número</label>
            <select id="octuvia-wa-onboarding" class="form-control" ${disabledAttr}>
              <option value="cloud_api">Cloud API (Solo API)</option>
              <option value="business_app">Business App (Coexistencia con móvil)</option>
            </select>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:0.45rem;">
          <button type="button" class="btn btn-primary btn-sm js-octuvia-connect-link" data-platform="whatsapp" ${disabledAttr}>
            + Agregar WhatsApp (Connect Link)
          </button>
          <div style="display:flex;gap:0.45rem;">
            <button type="button" class="btn btn-secondary btn-sm" id="btn-octuvia-wa-credentials" style="flex:1;" ${disabledAttr}>Credenciales</button>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-octuvia-wa-profile" style="flex:1;" ${disabledAttr}>Perfil WA</button>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-octuvia-wa-reconnect" ${disabledAttr}>Reconectar</button>
          </div>
        </div>
      </div>

      <!-- FACEBOOK MESSENGER OCTUVIA -->
      <div class="crm-widget" style="border-top:3px solid #2563eb;display:flex;flex-direction:column;justify-content:space-between;gap:0.9rem;">
        <div style="display:flex;flex-direction:column;gap:0.8rem;">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <div style="display:flex;align-items:center;gap:0.55rem;">
              <span style="width:36px;height:36px;border-radius:10px;background:rgba(37,99,235,0.12);color:#2563eb;border:1px solid rgba(37,99,235,0.24);display:inline-flex;align-items:center;justify-content:center;font-size:19px;">
                <i class="ri-messenger-line"></i>
              </span>
              <div>
                <h4 style="font-size:1rem;margin:0;">Facebook Messenger</h4>
                <span style="font-size:0.73rem;color:var(--text-muted);">${esc(fbAcc?.display_name || fbAcc?.name || 'Mensajes, Comentarios y Leads')}</span>
              </div>
            </div>
            <span class="micro-perm-pill ${fbSelected ? 'on' : 'off'}">
              <span class="status-dot"></span>
              <span>${fbSelected ? 'Configurado' : 'Sin asignar'}</span>
            </span>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-fb-account">Página Messenger (acc_…)</label>
            <select id="octuvia-fb-account" class="form-control" ${disabledAttr}>
              ${renderAccountOptions('facebook', fbSelected)}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-fb-account-manual">O pegar Account ID manual</label>
            <input type="text" id="octuvia-fb-account-manual" class="form-control" placeholder="acc_01J..." value="${esc(fbSelected)}" ${disabledAttr} />
          </div>

          <p style="font-size:0.76rem;color:var(--text-muted);margin:0;">
            Soporta texto, archivos, respuestas rápidas, botones, carruseles, ventana <code>human_agent</code> (7 días), comentarios y Lead Ads.
          </p>
        </div>

        <div style="display:flex;flex-direction:column;gap:0.45rem;">
          <button type="button" class="btn btn-primary btn-sm js-octuvia-connect-link" data-platform="facebook" ${disabledAttr}>
            + Conectar Messenger (Connect Link)
          </button>
          <button type="button" class="btn btn-secondary btn-sm js-octuvia-sync-channel" data-channel="facebook">
            Sincronizar Chats de Messenger
          </button>
        </div>
      </div>

      <!-- INSTAGRAM DM OCTUVIA -->
      <div class="crm-widget" style="border-top:3px solid #ec4899;display:flex;flex-direction:column;justify-content:space-between;gap:0.9rem;">
        <div style="display:flex;flex-direction:column;gap:0.8rem;">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <div style="display:flex;align-items:center;gap:0.55rem;">
              <span style="width:36px;height:36px;border-radius:10px;background:rgba(236,72,153,0.12);color:#ec4899;border:1px solid rgba(236,72,153,0.24);display:inline-flex;align-items:center;justify-content:center;font-size:19px;">
                <i class="ri-instagram-line"></i>
              </span>
              <div>
                <h4 style="font-size:1rem;margin:0;">Instagram DM</h4>
                <span style="font-size:0.73rem;color:var(--text-muted);">${esc(igAcc?.username || igAcc?.display_name || 'DMs, Historias y Menciones')}</span>
              </div>
            </div>
            <span class="micro-perm-pill ${igSelected ? 'on' : 'off'}">
              <span class="status-dot"></span>
              <span>${igSelected ? 'Configurado' : 'Sin asignar'}</span>
            </span>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-ig-account">Cuenta Instagram (acc_…)</label>
            <select id="octuvia-ig-account" class="form-control" ${disabledAttr}>
              ${renderAccountOptions('instagram', igSelected)}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-ig-account-manual">O pegar Account ID manual</label>
            <input type="text" id="octuvia-ig-account-manual" class="form-control" placeholder="acc_01J..." value="${esc(igSelected)}" ${disabledAttr} />
          </div>

          <p style="font-size:0.76rem;color:var(--text-muted);margin:0;">
            Soporta DMs, archivos, respuestas rápidas, botones, carruseles, menciones en historias, comentarios y ventana <code>human_agent</code>.
          </p>
        </div>

        <div style="display:flex;flex-direction:column;gap:0.45rem;">
          <button type="button" class="btn btn-primary btn-sm js-octuvia-connect-link" data-platform="instagram" ${disabledAttr}>
            + Conectar Instagram (Connect Link)
          </button>
          <button type="button" class="btn btn-secondary btn-sm js-octuvia-sync-channel" data-channel="instagram">
            Sincronizar Chats de Instagram
          </button>
        </div>
      </div>
    </div>

    <!-- ALMACENAMIENTO VPS, COMPRESIÓN Y LIMPIEZA AUTOMÁTICA -->
    <div class="crm-widget" id="vps-media-storage-card" style="margin-top:1.15rem;display:flex;flex-direction:column;gap:0.95rem;">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:0.65rem;">
          <span style="width:36px;height:36px;border-radius:10px;background:rgba(16,185,129,0.12);color:#10b981;border:1px solid rgba(16,185,129,0.24);display:inline-flex;align-items:center;justify-content:center;font-size:19px;">
            <i class="ri-hard-drive-2-line"></i>
          </span>
          <div>
            <h4 style="font-size:1rem;margin:0;">Almacenamiento VPS, Compresión y Limpieza</h4>
            <span style="font-size:0.76rem;color:var(--text-muted);">
              Guarda imágenes, videos, audios y documentos en tu VPS sin consumir la cuota de 1 GB / 5 GB de Octuvia.
            </span>
          </div>
        </div>
        <span id="vps-storage-summary-pill" class="micro-perm-pill on">
          <span class="status-dot"></span>
          <span>Calculando uso en VPS…</span>
        </span>
      </div>

      <!-- Desglose en vivo por tipo -->
      <div id="vps-storage-breakdown" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:0.55rem;">
        <div style="padding:0.6rem 0.75rem;border-radius:0.65rem;border:1px solid var(--widget-border);background:var(--surface-subtle, rgba(148,163,184,0.06));">
          <div style="font-size:0.72rem;color:var(--text-muted);display:flex;align-items:center;gap:0.35rem;"><i class="ri-image-line"></i> Imágenes</div>
          <div id="vps-stat-image" style="font-size:0.92rem;font-weight:700;margin-top:0.15rem;">—</div>
        </div>
        <div style="padding:0.6rem 0.75rem;border-radius:0.65rem;border:1px solid var(--widget-border);background:var(--surface-subtle, rgba(148,163,184,0.06));">
          <div style="font-size:0.72rem;color:var(--text-muted);display:flex;align-items:center;gap:0.35rem;"><i class="ri-video-line"></i> Videos</div>
          <div id="vps-stat-video" style="font-size:0.92rem;font-weight:700;margin-top:0.15rem;">—</div>
        </div>
        <div style="padding:0.6rem 0.75rem;border-radius:0.65rem;border:1px solid var(--widget-border);background:var(--surface-subtle, rgba(148,163,184,0.06));">
          <div style="font-size:0.72rem;color:var(--text-muted);display:flex;align-items:center;gap:0.35rem;"><i class="ri-mic-line"></i> Audios</div>
          <div id="vps-stat-audio" style="font-size:0.92rem;font-weight:700;margin-top:0.15rem;">—</div>
        </div>
        <div style="padding:0.6rem 0.75rem;border-radius:0.65rem;border:1px solid var(--widget-border);background:var(--surface-subtle, rgba(148,163,184,0.06));">
          <div style="font-size:0.72rem;color:var(--text-muted);display:flex;align-items:center;gap:0.35rem;"><i class="ri-file-text-line"></i> Documentos</div>
          <div id="vps-stat-document" style="font-size:0.92rem;font-weight:700;margin-top:0.15rem;">—</div>
        </div>
        <div style="padding:0.6rem 0.75rem;border-radius:0.65rem;border:1px solid var(--widget-border);background:var(--surface-subtle, rgba(148,163,184,0.06));">
          <div style="font-size:0.72rem;color:var(--text-muted);display:flex;align-items:center;gap:0.35rem;"><i class="ri-sticker-line"></i> Stickers / Otros</div>
          <div id="vps-stat-other" style="font-size:0.92rem;font-weight:700;margin-top:0.15rem;">—</div>
        </div>
      </div>

      <!-- Opciones de almacenamiento y compresión -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:0.75rem;">
        <div style="display:flex;flex-direction:column;gap:0.55rem;padding:0.75rem;border-radius:0.7rem;border:1px solid var(--widget-border);">
          <label style="display:flex;align-items:center;gap:0.55rem;cursor:pointer;font-size:0.84rem;font-weight:600;">
            <input type="checkbox" id="vps-media-enabled" checked ${disabledAttr} />
            <span>Guardar archivos entrantes y salientes en mi VPS</span>
          </label>
          <label style="display:flex;align-items:center;gap:0.55rem;cursor:pointer;font-size:0.84rem;font-weight:600;">
            <input type="checkbox" id="vps-media-compress" checked ${disabledAttr} />
            <span>Comprimir imágenes, videos y audios sin pérdida visible</span>
          </label>
          <div class="form-group" style="margin:0.25rem 0 0 0;">
            <label class="form-label" for="vps-media-public-url" style="font-size:0.75rem;">Dominio HTTPS público del VPS (para URLs firmadas a Octuvia)</label>
            <input type="text" id="vps-media-public-url" class="form-control" placeholder="https://sistemaloa.cloud" value="${esc(window.location.origin.startsWith('https://') ? window.location.origin : '')}" ${disabledAttr} />
          </div>
          <span style="font-size:0.72rem;color:var(--text-muted);">
            Con dominio HTTPS activo, Octuvia descarga el archivo desde tu VPS con enlace firmado temporal (15 min) sin usar <code>POST /media</code>. Los documentos (PDF/Office) se conservan íntegros.
          </span>
        </div>

        <!-- Limpieza automática -->
        <div style="display:flex;flex-direction:column;gap:0.55rem;padding:0.75rem;border-radius:0.7rem;border:1px solid var(--widget-border);">
          <label style="display:flex;align-items:center;gap:0.55rem;cursor:pointer;font-size:0.84rem;font-weight:600;">
            <input type="checkbox" id="vps-auto-cleanup-enabled" ${disabledAttr} />
            <span>Activar limpieza automática de archivos antiguos</span>
          </label>

          <div class="form-group" style="margin:0;">
            <label class="form-label" for="vps-auto-cleanup-days" style="font-size:0.75rem;">Eliminar automáticamente archivos con más de:</label>
            <select id="vps-auto-cleanup-days" class="form-control" ${disabledAttr}>
              <option value="7">7 días</option>
              <option value="15">15 días</option>
              <option value="30" selected>30 días</option>
              <option value="60">60 días</option>
              <option value="90">90 días</option>
              <option value="180">180 días</option>
            </select>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:0.55rem;font-size:0.78rem;margin-top:0.15rem;">
            <label style="display:inline-flex;align-items:center;gap:0.3rem;cursor:pointer;">
              <input type="checkbox" class="js-vps-cleanup-type" value="image" checked ${disabledAttr} /> Imágenes
            </label>
            <label style="display:inline-flex;align-items:center;gap:0.3rem;cursor:pointer;">
              <input type="checkbox" class="js-vps-cleanup-type" value="video" checked ${disabledAttr} /> Videos
            </label>
            <label style="display:inline-flex;align-items:center;gap:0.3rem;cursor:pointer;">
              <input type="checkbox" class="js-vps-cleanup-type" value="audio" checked ${disabledAttr} /> Audios
            </label>
            <label style="display:inline-flex;align-items:center;gap:0.3rem;cursor:pointer;">
              <input type="checkbox" class="js-vps-cleanup-type" value="document" checked ${disabledAttr} /> Documentos
            </label>
            <label style="display:inline-flex;align-items:center;gap:0.3rem;cursor:pointer;">
              <input type="checkbox" class="js-vps-cleanup-type" value="sticker" checked ${disabledAttr} /> Stickers
            </label>
          </div>

          <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-top:0.25rem;">
            <button type="button" id="btn-vps-save-storage" class="btn btn-primary btn-sm" ${disabledAttr}>
              <i class="ri-save-3-line"></i> Guardar Ajustes VPS
            </button>
          </div>
        </div>
      </div>

      <!-- Limpieza manual inmediata -->
      <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;padding-top:0.65rem;border-top:1px solid var(--widget-border);">
        <div style="display:flex;align-items:center;gap:0.55rem;flex-wrap:wrap;">
          <span style="font-size:0.82rem;font-weight:600;">Limpieza manual:</span>
          <select id="vps-manual-cleanup-days" class="form-control" style="width:auto;min-width:190px;padding:0.35rem 0.6rem;font-size:0.82rem;" ${disabledAttr}>
            <option value="7">Mayores a 7 días</option>
            <option value="15">Mayores a 15 días</option>
            <option value="30" selected>Mayores a 30 días</option>
            <option value="90">Mayores a 90 días</option>
            <option value="0">Todos los archivos del VPS</option>
          </select>
          <button type="button" id="btn-vps-manual-cleanup" class="btn btn-secondary btn-sm" style="color:#ef4444;border-color:rgba(239,68,68,0.35);" ${disabledAttr}>
            <i class="ri-delete-bin-6-line"></i> Eliminar archivos ahora
          </button>
        </div>
        <span id="vps-storage-feedback" style="font-size:0.78rem;color:var(--text-muted);"></span>
      </div>
    </div>

    <!-- SMARTOLT FTTH — INTEGRACIÓN DE RED Y DIAGNÓSTICO EN VIVO -->
    <div class="crm-widget" id="smartolt-config-card" style="margin-top:1.15rem;display:flex;flex-direction:column;gap:0.9rem;">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:0.65rem;">
          <span style="width:36px;height:36px;border-radius:10px;background:rgba(59,130,246,0.12);color:#3b82f6;border:1px solid rgba(59,130,246,0.24);display:inline-flex;align-items:center;justify-content:center;font-size:19px;">
            <i class="ri-router-line"></i>
          </span>
          <div>
            <h4 style="font-size:1rem;margin:0;">SmartOLT FTTH — Diagnóstico y Control ONU en Vivo</h4>
            <span style="font-size:0.76rem;color:var(--text-muted);">
              Consulta potencia óptica (dBm), estado Online/LOS/Power Fail, reinicia ONUs y suspende o reconecta directo desde cada chat.
            </span>
          </div>
        </div>
        <span id="smartolt-status-pill" class="micro-perm-pill off">
          <span class="status-dot"></span>
          <span>Sin configurar</span>
        </span>
      </div>

      <label style="display:flex;align-items:center;gap:0.55rem;cursor:pointer;font-size:0.84rem;font-weight:600;">
        <input type="checkbox" id="smartolt-enabled-toggle" ${disabledAttr} />
        <span>Activar integración SmartOLT en el Panel CRM y red FTTH</span>
      </label>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:0.75rem;">
        <div class="form-group" style="margin:0;">
          <label class="form-label" for="smartolt-subdomain">Subdominio SmartOLT *</label>
          <input type="text" id="smartolt-subdomain" class="form-control" placeholder="ej. corploa.smartolt.com" ${disabledAttr} />
        </div>
        <div class="form-group" style="margin:0;">
          <label class="form-label" for="smartolt-api-key">API Key (X-Token) *</label>
          <input type="password" id="smartolt-api-key" class="form-control" placeholder="Token generado en SmartOLT → Settings → API" ${disabledAttr} />
        </div>
      </div>

      <div style="display:flex;align-items:center;gap:0.55rem;flex-wrap:wrap;">
        <button type="button" id="btn-smartolt-save" class="btn btn-primary btn-sm" ${disabledAttr}>
          <i class="ri-save-3-line"></i> Guardar SmartOLT
        </button>
        <button type="button" id="btn-smartolt-test" class="btn btn-secondary btn-sm" ${disabledAttr}>
          <i class="ri-wifi-line"></i> Probar Conexión y Listar OLTs
        </button>
        <span id="smartolt-feedback" style="font-size:0.78rem;color:var(--text-muted);"></span>
      </div>

      <div id="smartolt-olts-list" style="display:none;flex-wrap:wrap;gap:0.5rem;"></div>
    </div>
  `;
}

export function bindOctuviaConnectionsEvents(callbacks: {
  onReloadConnections: () => Promise<void>;
  notify?: (msg: string, type?: 'success' | 'error' | 'info') => void;
}): void {
  const feedback = document.getElementById('octuvia-status-feedback');
  const showMsg = (msg: string, type: 'success' | 'error' | 'info' = 'info') => {
    if (feedback) {
      feedback.textContent = msg;
      feedback.style.color =
        type === 'error' ? '#ef4444' : type === 'success' ? '#10b981' : 'var(--text-muted)';
    }
    callbacks.notify?.(msg, type);
  };

  document.getElementById('btn-octuvia-copy-webhook')?.addEventListener('click', async () => {
    const txt = document.getElementById('octuvia-webhook-url-text')?.textContent?.trim() || '';
    try {
      await navigator.clipboard.writeText(txt);
      showMsg('URL de Webhook copiada al portapapeles.', 'success');
    } catch {
      showMsg(`URL de Webhook: ${txt}`, 'info');
    }
  });

  // Sincronizar selectores <-> inputs manuales de Account ID
  const bindSyncPair = (selId: string, manualId: string) => {
    const sel = document.getElementById(selId) as HTMLSelectElement | null;
    const man = document.getElementById(manualId) as HTMLInputElement | null;
    sel?.addEventListener('change', () => {
      if (man && sel.value) man.value = sel.value;
    });
  };
  bindSyncPair('octuvia-wa-account', 'octuvia-wa-account-manual');
  bindSyncPair('octuvia-fb-account', 'octuvia-fb-account-manual');
  bindSyncPair('octuvia-ig-account', 'octuvia-ig-account-manual');

  const getAccountIdValue = (selId: string, manualId: string) =>
    (document.getElementById(manualId) as HTMLInputElement | null)?.value?.trim() ||
    (document.getElementById(selId) as HTMLSelectElement | null)?.value?.trim() ||
    '';

  document.getElementById('btn-octuvia-save')?.addEventListener('click', async () => {
    try {
      showMsg('Guardando configuración de Octuvia...');
      const payload = {
        enabled: (document.getElementById('octuvia-enabled-toggle') as HTMLInputElement)?.checked,
        baseUrl: (document.getElementById('octuvia-base-url') as HTMLInputElement)?.value?.trim(),
        apiKey: (document.getElementById('octuvia-api-key') as HTMLInputElement)?.value?.trim(),
        webhookSecret: (document.getElementById('octuvia-webhook-secret') as HTMLInputElement)?.value?.trim(),
        whatsappAccountId: getAccountIdValue('octuvia-wa-account', 'octuvia-wa-account-manual'),
        facebookAccountId: getAccountIdValue('octuvia-fb-account', 'octuvia-fb-account-manual'),
        instagramAccountId: getAccountIdValue('octuvia-ig-account', 'octuvia-ig-account-manual'),
      };
      await apiOctuvia('/api/octuvia/config', { method: 'PUT', body: JSON.stringify(payload) });
      showMsg('Configuración de Octuvia guardada y cuentas sincronizadas.', 'success');
      await callbacks.onReloadConnections();
    } catch (err: any) {
      showMsg(`Error guardando Octuvia: ${err.message}`, 'error');
    }
  });

  document.getElementById('btn-octuvia-test')?.addEventListener('click', async () => {
    try {
      showMsg('Probando conexión con Octuvia API...');
      const res = await apiOctuvia('/api/octuvia/test-connection', {
        method: 'POST',
        body: JSON.stringify({
          apiKey: (document.getElementById('octuvia-api-key') as HTMLInputElement)?.value?.trim(),
          baseUrl: (document.getElementById('octuvia-base-url') as HTMLInputElement)?.value?.trim(),
        }),
      });
      showMsg(`Conexión exitosa: ${res.count || 0} cuenta(s) encontrada(s) en Octuvia.`, 'success');
    } catch (err: any) {
      showMsg(`Error de conexión: ${err.message}`, 'error');
    }
  });

  document.getElementById('btn-octuvia-sync')?.addEventListener('click', async () => {
    try {
      showMsg('Sincronizando cuentas y conversaciones desde Octuvia...');
      const res = await apiOctuvia('/api/octuvia/sync', { method: 'POST', body: JSON.stringify({}) });
      showMsg(
        `Sincronización completa: ${res.accounts?.length || 0} cuentas, ${res.syncedConversations || 0} conversaciones, ${res.syncedMessages || 0} mensajes nuevos.`,
        'success'
      );
      await callbacks.onReloadConnections();
    } catch (err: any) {
      showMsg(`Error al sincronizar: ${err.message}`, 'error');
    }
  });

  document.getElementById('btn-octuvia-register-webhook')?.addEventListener('click', async () => {
    try {
      const url = `${window.location.origin}/api/webhooks/octuvia`;
      showMsg('Registrando endpoint de Webhook en Octuvia...');
      const res = await apiOctuvia('/api/octuvia/webhook-endpoints', {
        method: 'POST',
        body: JSON.stringify({
          url,
          events: ['*'],
          description: 'TurboNetwork Omnichannel Webhook',
        }),
      });
      showMsg(
        `Webhook registrado (${res.id || 'ok'}) en ${url}. El signing_secret se guardó automáticamente.`,
        'success'
      );
      await callbacks.onReloadConnections();
    } catch (err: any) {
      showMsg(`Error registrando webhook: ${err.message}`, 'error');
    }
  });

  document.getElementById('btn-octuvia-test-webhook')?.addEventListener('click', async () => {
    try {
      showMsg('Buscando endpoint registrado en Octuvia para enviar evento de prueba...');
      const list = await apiOctuvia('/api/octuvia/webhook-endpoints');
      const endpoints: any[] = list?.data || [];
      const target =
        endpoints.find((ep) => String(ep.url || '').includes(window.location.host)) || endpoints[0];
      if (!target?.id) {
        showMsg('No hay ningún Webhook registrado en Octuvia. Pulsa "Registrar Webhook Automático" primero.', 'error');
        return;
      }
      await apiOctuvia(`/api/octuvia/webhook-endpoints/${encodeURIComponent(target.id)}/test`, {
        method: 'POST',
        body: JSON.stringify({ type: 'webhook.test' }),
      });
      showMsg(`Evento de prueba enviado a ${target.url}. Revisa "Abrir Hub Octuvia → Webhooks & Eventos".`, 'success');
    } catch (err: any) {
      showMsg(`Error probando webhook: ${err.message}`, 'error');
    }
  });

  document.querySelectorAll('.js-octuvia-connect-link').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const platform = (btn as HTMLElement).dataset.platform || 'whatsapp';
      try {
        showMsg(`Generando enlace de conexión para ${platform}...`);
        const onboarding =
          platform === 'whatsapp'
            ? (document.getElementById('octuvia-wa-onboarding') as HTMLSelectElement | null)?.value || 'cloud_api'
            : undefined;
        const res = await apiOctuvia('/api/octuvia/connect-links', {
          method: 'POST',
          body: JSON.stringify({ platform, ...(onboarding ? { onboarding } : {}) }),
        });
        if (res?.url) {
          window.open(res.url, '_blank', 'noopener,noreferrer');
          showMsg(`Enlace de conexión abierto para ${platform} (${res.id || ''}).`, 'success');
        } else {
          showMsg(`Connect link creado (${res.id || 'ok'}).`, 'success');
        }
      } catch (err: any) {
        showMsg(`Error creando connect link: ${err.message}`, 'error');
      }
    });
  });

  document.querySelectorAll('.js-octuvia-sync-channel').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const ch = (btn as HTMLElement).dataset.channel || '';
      const accountId =
        ch === 'facebook'
          ? getAccountIdValue('octuvia-fb-account', 'octuvia-fb-account-manual')
          : ch === 'instagram'
          ? getAccountIdValue('octuvia-ig-account', 'octuvia-ig-account-manual')
          : getAccountIdValue('octuvia-wa-account', 'octuvia-wa-account-manual');
      try {
        showMsg(`Sincronizando conversaciones de ${ch || 'Octuvia'}...`);
        const res = await apiOctuvia('/api/octuvia/sync', {
          method: 'POST',
          body: JSON.stringify({ ...(accountId ? { accountId } : {}) }),
        });
        showMsg(
          `Sincronizado (${ch}): ${res.syncedConversations || 0} conversaciones, ${res.syncedMessages || 0} mensajes.`,
          'success'
        );
        await callbacks.onReloadConnections();
      } catch (err: any) {
        showMsg(`Error sincronizando ${ch}: ${err.message}`, 'error');
      }
    });
  });

  const runReconnect = async (accId: string) => {
    if (!accId) {
      showMsg('Selecciona o ingresa el Account ID de WhatsApp primero.', 'error');
      return;
    }
    try {
      showMsg('Reconectando número de WhatsApp en Octuvia...');
      await apiOctuvia(`/api/octuvia/accounts/${encodeURIComponent(accId)}/reconnect`, { method: 'POST' });
      showMsg('Solicitud de reconexión enviada correctamente.', 'success');
    } catch (err: any) {
      showMsg(`Error al reconectar: ${err.message}`, 'error');
    }
  };

  const runProfileEdit = async (accId: string) => {
    if (!accId) {
      showMsg('Selecciona o ingresa el Account ID de WhatsApp primero.', 'error');
      return;
    }
    const about = window.prompt('Texto "Info / About" del perfil WhatsApp (deja vacío para omitir):');
    const description = window.prompt('Descripción del negocio (deja vacío para omitir):');
    const timezone = window.prompt('Zona horaria (ej. America/Lima — deja vacío para omitir):');
    try {
      if (about || description) {
        await apiOctuvia(`/api/octuvia/accounts/${encodeURIComponent(accId)}/whatsapp/profile`, {
          method: 'POST',
          body: JSON.stringify({
            ...(about ? { about } : {}),
            ...(description ? { description } : {}),
          }),
        });
      }
      if (timezone) {
        await apiOctuvia(`/api/octuvia/accounts/${encodeURIComponent(accId)}/whatsapp/timezone`, {
          method: 'POST',
          body: JSON.stringify({ timezone_id: timezone }),
        });
      }
      showMsg('Perfil/Zona horaria de WhatsApp actualizado en Octuvia.', 'success');
    } catch (err: any) {
      showMsg(`Error actualizando perfil WA: ${err.message}`, 'error');
    }
  };

  document.getElementById('btn-octuvia-wa-credentials')?.addEventListener('click', async () => {
    const waba_id = window.prompt('WhatsApp Business Account ID (waba_id):');
    if (!waba_id) return;
    const phone_number_id = window.prompt('Phone Number ID (phone_number_id):');
    if (!phone_number_id) return;
    const access_token = window.prompt('System User Access Token (access_token):');
    if (!access_token) return;
    const app_secret = window.prompt('Meta App Secret (app_secret):');
    if (!app_secret) return;
    const name = window.prompt('Nombre interno del número (opcional, ej. Ventas):') || undefined;
    try {
      showMsg('Conectando WhatsApp con credenciales Cloud API en Octuvia...');
      await apiOctuvia('/api/octuvia/accounts/whatsapp/credentials', {
        method: 'POST',
        body: JSON.stringify({ waba_id, phone_number_id, access_token, app_secret, name }),
      });
      showMsg('Número WhatsApp conectado exitosamente vía Octuvia.', 'success');
      await callbacks.onReloadConnections();
    } catch (err: any) {
      showMsg(`Error conectando credenciales: ${err.message}`, 'error');
    }
  });

  document.getElementById('btn-octuvia-wa-reconnect')?.addEventListener('click', () => {
    void runReconnect(getAccountIdValue('octuvia-wa-account', 'octuvia-wa-account-manual'));
  });
  document.getElementById('btn-octuvia-wa-profile')?.addEventListener('click', () => {
    void runProfileEdit(getAccountIdValue('octuvia-wa-account', 'octuvia-wa-account-manual'));
  });
  document.querySelectorAll('.js-oct-wa-line-reconnect').forEach((b) => {
    b.addEventListener('click', () => void runReconnect((b as HTMLElement).dataset.accId || ''));
  });
  document.querySelectorAll('.js-oct-wa-line-profile').forEach((b) => {
    b.addEventListener('click', () => void runProfileEdit((b as HTMLElement).dataset.accId || ''));
  });

  document.getElementById('btn-open-octuvia-hub')?.addEventListener('click', () => {
    openOctuviaHubModal();
  });

  // ── Almacenamiento VPS, Compresión y Limpieza Automática ──────────────────
  const vpsFeedback = document.getElementById('vps-storage-feedback');
  const setVpsFeedback = (msg: string, type: 'success' | 'error' | 'info' = 'info') => {
    if (vpsFeedback) {
      vpsFeedback.textContent = msg;
      vpsFeedback.style.color =
        type === 'error' ? '#ef4444' : type === 'success' ? '#10b981' : 'var(--text-muted)';
    }
    callbacks.notify?.(msg, type);
  };

  const refreshVpsStoragePanel = async () => {
    if (!document.getElementById('vps-media-storage-card')) return;
    try {
      const data = await apiOctuvia('/api/media/storage/stats');
      const stats = data?.stats;
      const settings = data?.settings;
      if (stats) {
        const pill = document.getElementById('vps-storage-summary-pill');
        if (pill) {
          pill.innerHTML = `<span class="status-dot"></span><span>${stats.totalFiles} archivos · ${stats.totalMB} MB en VPS</span>`;
        }
        const fmt = (entry?: { count: number; mb: number }) =>
          entry ? `${entry.count} (${entry.mb} MB)` : '0 (0 MB)';
        const imgEl = document.getElementById('vps-stat-image');
        const vidEl = document.getElementById('vps-stat-video');
        const audEl = document.getElementById('vps-stat-audio');
        const docEl = document.getElementById('vps-stat-document');
        const othEl = document.getElementById('vps-stat-other');
        if (imgEl) imgEl.textContent = fmt(stats.byType?.image);
        if (vidEl) vidEl.textContent = fmt(stats.byType?.video);
        if (audEl) audEl.textContent = fmt(stats.byType?.audio);
        if (docEl) docEl.textContent = fmt(stats.byType?.document);
        if (othEl) {
          const stk = stats.byType?.sticker || { count: 0, mb: 0 };
          const oth = stats.byType?.other || { count: 0, mb: 0 };
          othEl.textContent = `${stk.count + oth.count} (${Number((stk.mb + oth.mb).toFixed(2))} MB)`;
        }
      }
      if (settings) {
        const en = document.getElementById('vps-media-enabled') as HTMLInputElement | null;
        const co = document.getElementById('vps-media-compress') as HTMLInputElement | null;
        const pu = document.getElementById('vps-media-public-url') as HTMLInputElement | null;
        const ac = document.getElementById('vps-auto-cleanup-enabled') as HTMLInputElement | null;
        const dy = document.getElementById('vps-auto-cleanup-days') as HTMLSelectElement | null;
        if (en) en.checked = settings.vpsStorageEnabled !== false;
        if (co) co.checked = settings.compressEnabled !== false;
        if (pu) {
          pu.value =
            settings.publicBaseUrl ||
            (window.location.origin.startsWith('https://') ? window.location.origin : '');
        }
        if (ac) ac.checked = Boolean(settings.autoCleanupEnabled);
        if (dy && settings.autoCleanupDays) dy.value = String(settings.autoCleanupDays);
        const activeTypes = new Set<string>(settings.autoCleanupTypes || ['image', 'video', 'audio', 'document', 'sticker']);
        document.querySelectorAll('.js-vps-cleanup-type').forEach((cb) => {
          const input = cb as HTMLInputElement;
          input.checked = activeTypes.has(input.value);
        });
      }
    } catch {
      const pill = document.getElementById('vps-storage-summary-pill');
      if (pill) pill.innerHTML = `<span class="status-dot"></span><span>Sin datos</span>`;
    }
  };

  void refreshVpsStoragePanel();

  document.getElementById('btn-vps-save-storage')?.addEventListener('click', async () => {
    try {
      setVpsFeedback('Guardando ajustes de almacenamiento VPS...');
      const selectedTypes: string[] = [];
      document.querySelectorAll('.js-vps-cleanup-type').forEach((cb) => {
        const input = cb as HTMLInputElement;
        if (input.checked) selectedTypes.push(input.value);
      });
      const payload = {
        vpsStorageEnabled: (document.getElementById('vps-media-enabled') as HTMLInputElement)?.checked,
        compressEnabled: (document.getElementById('vps-media-compress') as HTMLInputElement)?.checked,
        publicBaseUrl: (document.getElementById('vps-media-public-url') as HTMLInputElement)?.value?.trim() || '',
        autoCleanupEnabled: (document.getElementById('vps-auto-cleanup-enabled') as HTMLInputElement)?.checked,
        autoCleanupDays: Number((document.getElementById('vps-auto-cleanup-days') as HTMLSelectElement)?.value || 30),
        autoCleanupTypes: selectedTypes,
      };
      await apiOctuvia('/api/media/storage/settings', {
        method: 'PUT',
        body: JSON.stringify(payload),
      });
      setVpsFeedback('Ajustes de almacenamiento VPS y limpieza guardados.', 'success');
      await refreshVpsStoragePanel();
    } catch (err: any) {
      setVpsFeedback(`Error guardando ajustes VPS: ${err.message}`, 'error');
    }
  });

  document.getElementById('btn-vps-manual-cleanup')?.addEventListener('click', async () => {
    const days = Number((document.getElementById('vps-manual-cleanup-days') as HTMLSelectElement)?.value ?? 30);
    const selectedTypes: string[] = [];
    document.querySelectorAll('.js-vps-cleanup-type').forEach((cb) => {
      const input = cb as HTMLInputElement;
      if (input.checked) selectedTypes.push(input.value);
    });
    if (selectedTypes.length === 0) {
      setVpsFeedback('Selecciona al menos un tipo de archivo para limpiar.', 'error');
      return;
    }
    const label = days === 0 ? 'TODOS los archivos multimedia del VPS' : `los archivos con más de ${days} días`;
    if (!window.confirm(`¿Eliminar ${label} (${selectedTypes.join(', ')})? Esta acción libera espacio en tu VPS y no se puede deshacer.`)) {
      return;
    }
    try {
      setVpsFeedback('Eliminando archivos antiguos del VPS...');
      const res = await apiOctuvia('/api/media/storage/cleanup', {
        method: 'POST',
        body: JSON.stringify({ olderThanDays: days, types: selectedTypes }),
      });
      setVpsFeedback(
        `Limpieza completada: ${res.deletedFiles || 0} archivo(s) eliminado(s), ${res.freedMB || 0} MB liberados.`,
        'success'
      );
      await refreshVpsStoragePanel();
    } catch (err: any) {
      setVpsFeedback(`Error en limpieza manual: ${err.message}`, 'error');
    }
  });

  // ── SmartOLT FTTH Config & Test ───────────────────────────────────────────
  const smartFeedback = document.getElementById('smartolt-feedback');
  const setSmartFeedback = (msg: string, type: 'success' | 'error' | 'info' = 'info') => {
    if (smartFeedback) {
      smartFeedback.textContent = msg;
      smartFeedback.style.color =
        type === 'error' ? '#ef4444' : type === 'success' ? '#10b981' : 'var(--text-muted)';
    }
    callbacks.notify?.(msg, type);
  };

  const renderSmartOltsChips = (olts: any[]) => {
    const box = document.getElementById('smartolt-olts-list');
    if (!box) return;
    if (!Array.isArray(olts) || olts.length === 0) {
      box.style.display = 'none';
      return;
    }
    box.style.display = 'flex';
    box.innerHTML = olts
      .map(
        (o) => `
        <span style="display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:10px;border:1px solid var(--widget-border);background:var(--surface-subtle,rgba(148,163,184,0.08));font-size:0.76rem;font-weight:600;">
          <span style="width:7px;height:7px;border-radius:50%;background:#10b981;"></span>
          <span>${esc(o.name)}</span>
          ${o.ip ? `<span style="font-weight:400;color:var(--text-muted);">${esc(o.ip)}</span>` : ''}
          ${o.env_temp ? `<span style="color:#f59e0b;">${esc(o.env_temp)}</span>` : ''}
        </span>
      `
      )
      .join('');
  };

  const loadSmartOltConfig = async () => {
    if (!document.getElementById('smartolt-config-card')) return;
    try {
      const res = await apiOctuvia('/api/smartolt/config');
      const c = res?.config;
      if (!c) return;
      const en = document.getElementById('smartolt-enabled-toggle') as HTMLInputElement | null;
      const sub = document.getElementById('smartolt-subdomain') as HTMLInputElement | null;
      const key = document.getElementById('smartolt-api-key') as HTMLInputElement | null;
      const pill = document.getElementById('smartolt-status-pill');
      if (en) en.checked = Boolean(c.enabled);
      if (sub) sub.value = c.subdomain || '';
      if (key && c.apiKeyMasked) key.placeholder = c.apiKeyMasked;
      if (pill) {
        const active = Boolean(c.enabled && c.subdomain && c.hasApiKey);
        pill.className = `micro-perm-pill ${active ? 'on' : 'off'}`;
        pill.innerHTML = `<span class="status-dot"></span><span>${active ? 'SmartOLT Activo' : 'Sin configurar'}</span>`;
      }
      if (c.enabled && c.subdomain && c.hasApiKey) {
        apiOctuvia('/api/smartolt/olts')
          .then((r) => renderSmartOltsChips(r?.olts || []))
          .catch(() => {});
      }
    } catch {}
  };

  void loadSmartOltConfig();

  document.getElementById('btn-smartolt-save')?.addEventListener('click', async () => {
    try {
      setSmartFeedback('Guardando configuración de SmartOLT...');
      const payload = {
        enabled: (document.getElementById('smartolt-enabled-toggle') as HTMLInputElement)?.checked,
        subdomain: (document.getElementById('smartolt-subdomain') as HTMLInputElement)?.value?.trim() || '',
        apiKey: (document.getElementById('smartolt-api-key') as HTMLInputElement)?.value?.trim() || '',
      };
      await apiOctuvia('/api/smartolt/config', {
        method: 'PUT',
        body: JSON.stringify(payload),
      });
      setSmartFeedback('Configuración de SmartOLT guardada correctamente.', 'success');
      await loadSmartOltConfig();
    } catch (err: any) {
      setSmartFeedback(`Error guardando SmartOLT: ${err.message}`, 'error');
    }
  });

  document.getElementById('btn-smartolt-test')?.addEventListener('click', async () => {
    try {
      setSmartFeedback('Probando conexión con SmartOLT API...');
      const res = await apiOctuvia('/api/smartolt/test', {
        method: 'POST',
        body: JSON.stringify({
          subdomain: (document.getElementById('smartolt-subdomain') as HTMLInputElement)?.value?.trim() || '',
          apiKey: (document.getElementById('smartolt-api-key') as HTMLInputElement)?.value?.trim() || '',
        }),
      });
      renderSmartOltsChips(res?.olts || []);
      setSmartFeedback(`Conexión exitosa: ${res.count || 0} OLT(s) detectada(s) en SmartOLT.`, 'success');
    } catch (err: any) {
      setSmartFeedback(`Error de conexión SmartOLT: ${err.message}`, 'error');
    }
  });
}

/**
 * Modal de Envío Avanzado Octuvia desde la Bandeja (Plantillas WA, Interactivos, Ubicación, Contacto)
 */
export function openOctuviaRichComposerModal(
  conv: OmnichannelConversation,
  onSent: () => Promise<void>
): void {
  document.getElementById('octuvia-rich-modal')?.remove();
  const isWa = conv.channel === 'whatsapp';

  const modal = document.createElement('div');
  modal.id = 'octuvia-rich-modal';
  modal.className = 'apple-modal-overlay';

  modal.innerHTML = `
    <div class="apple-modal-card" role="dialog" aria-modal="true" aria-label="Mensaje Avanzado">
      <div class="apple-modal-header">
        <div class="apple-modal-head-left">
          <span class="apple-modal-ico"><i class="ri-sparkling-2-line"></i></span>
          <div>
            <h3 class="apple-modal-title">Mensaje Avanzado</h3>
            <p class="apple-modal-sub">${esc(conv.contact_name)} · ${esc(conv.contact_handle)} · <strong>${esc(conv.channel.toUpperCase())}</strong></p>
          </div>
        </div>
        <button type="button" id="oct-rich-close" class="apple-modal-close" aria-label="Cerrar">
          <i class="ri-close-line"></i>
        </button>
      </div>

      <div class="apple-segmented-rail" role="tablist">
        <button type="button" class="apple-seg-btn is-active js-oct-rich-tab" data-tab="interactive" data-rich-tab="interactive">
          <i class="ri-cursor-line"></i><span>Botones</span>
        </button>
        ${isWa ? `<button type="button" class="apple-seg-btn js-oct-rich-tab" data-tab="template" data-rich-tab="template"><i class="ri-file-list-3-line"></i><span>Plantilla</span></button>` : ''}
        ${isWa ? `<button type="button" class="apple-seg-btn js-oct-rich-tab" data-tab="location" data-rich-tab="location"><i class="ri-map-pin-2-line"></i><span>Ubicación</span></button>` : ''}
        ${isWa ? `<button type="button" class="apple-seg-btn js-oct-rich-tab" data-tab="contacts" data-rich-tab="contacts"><i class="ri-contacts-book-2-line"></i><span>Contacto</span></button>` : ''}
      </div>

      <div class="apple-modal-body">
        <!-- TAB INTERACTIVO -->
        <div id="oct-rich-pane-interactive" class="apple-form-stack">
          <div class="apple-field">
            <label class="apple-label" for="oct-int-type">Tipo de interactivo</label>
            <select id="oct-int-type" class="apple-input">
              ${
                isWa
                  ? `<option value="buttons">Botones de respuesta rápida (1–3 botones)</option>
                     <option value="cta_url">Botón con enlace (CTA URL)</option>
                     <option value="list">Menú de lista desplegable</option>`
                  : `<option value="quick_replies">Respuestas rápidas (Quick Replies)</option>
                     <option value="button_template">Plantilla con botones (Postback / URL)</option>
                     <option value="generic_template">Carrusel de tarjetas (Generic Template)</option>`
              }
            </select>
          </div>
          <div class="apple-field">
            <label class="apple-label" for="oct-int-body">Texto del mensaje</label>
            <textarea id="oct-int-body" class="apple-input apple-textarea" rows="3" placeholder="Ej. ¿Cómo podemos ayudarte hoy?"></textarea>
          </div>
          <div class="apple-field">
            <label class="apple-label" for="oct-int-items">Opciones / Botones <span class="apple-label-hint">(una por línea: Título|ID_o_URL)</span></label>
            <textarea id="oct-int-items" class="apple-input apple-textarea" rows="4" placeholder="Soporte técnico|SOPORTE&#10;Pagar recibo|PAGAR&#10;Hablar con asesor|ASESOR"></textarea>
          </div>
        </div>

        <!-- TAB PLANTILLA WA -->
        <div id="oct-rich-pane-template" class="apple-form-stack" style="display:none;">
          <div class="apple-field">
            <label class="apple-label" for="oct-tpl-select">Plantilla aprobada</label>
            <div style="display:flex;gap:8px;">
              <select id="oct-tpl-select" class="apple-input" style="flex:1;"><option value="">Cargando plantillas...</option></select>
              <button type="button" id="oct-tpl-reload" class="apple-btn-ghost" title="Recargar plantillas" style="padding:0 12px;"><i class="ri-refresh-line"></i></button>
            </div>
          </div>
          <div class="apple-grid-2">
            <div class="apple-field">
              <label class="apple-label" for="oct-tpl-name">Nombre manual (opcional)</label>
              <input type="text" id="oct-tpl-name" class="apple-input" placeholder="ej. recordatorio_pago" />
            </div>
            <div class="apple-field">
              <label class="apple-label" for="oct-tpl-lang">Idioma</label>
              <input type="text" id="oct-tpl-lang" class="apple-input" value="es" />
            </div>
          </div>
          <div class="apple-field">
            <label class="apple-label" for="oct-tpl-params">Parámetros del cuerpo <span class="apple-label-hint">({{1}}, {{2}}… uno por línea)</span></label>
            <textarea id="oct-tpl-params" class="apple-input apple-textarea" rows="3" placeholder="Juan Pérez&#10;S/ 89.90"></textarea>
          </div>
        </div>

        <!-- TAB UBICACIÓN -->
        <div id="oct-rich-pane-location" class="apple-form-stack" style="display:none;">
          <div style="display:flex;justify-content:flex-end;">
            <button type="button" id="btn-oct-loc-gps" class="apple-btn-ghost" style="font-size:0.76rem;padding:6px 11px;">
              <i class="ri-crosshair-2-line"></i> Usar mi ubicación GPS
            </button>
          </div>
          <div class="apple-grid-2">
            <div class="apple-field">
              <label class="apple-label" for="oct-loc-lat">Latitud</label>
              <input type="number" step="any" id="oct-loc-lat" class="apple-input" placeholder="-12.046374" />
            </div>
            <div class="apple-field">
              <label class="apple-label" for="oct-loc-lng">Longitud</label>
              <input type="number" step="any" id="oct-loc-lng" class="apple-input" placeholder="-77.042793" />
            </div>
          </div>
          <div class="apple-field">
            <label class="apple-label" for="oct-loc-name">Nombre del lugar</label>
            <input type="text" id="oct-loc-name" class="apple-input" placeholder="Oficina Principal" />
          </div>
          <div class="apple-field">
            <label class="apple-label" for="oct-loc-addr">Dirección</label>
            <input type="text" id="oct-loc-addr" class="apple-input" placeholder="Av. Principal 123, Lima" />
          </div>
        </div>

        <!-- TAB CONTACTO -->
        <div id="oct-rich-pane-contacts" class="apple-form-stack" style="display:none;">
          <div class="apple-grid-2">
            <div class="apple-field">
              <label class="apple-label" for="oct-ctc-name">Nombre completo</label>
              <input type="text" id="oct-ctc-name" class="apple-input" placeholder="Soporte TurboNetwork" />
            </div>
            <div class="apple-field">
              <label class="apple-label" for="oct-ctc-phone">Teléfono (E.164)</label>
              <input type="tel" id="oct-ctc-phone" class="apple-input" placeholder="+51987654321" />
            </div>
          </div>
          <div class="apple-grid-2">
            <div class="apple-field">
              <label class="apple-label" for="oct-ctc-email">Correo (opcional)</label>
              <input type="email" id="oct-ctc-email" class="apple-input" placeholder="soporte@empresa.com" />
            </div>
            <div class="apple-field">
              <label class="apple-label" for="oct-ctc-org">Empresa (opcional)</label>
              <input type="text" id="oct-ctc-org" class="apple-input" placeholder="TurboNetwork" />
            </div>
          </div>
        </div>

        <div id="oct-rich-error" class="apple-modal-error"></div>
      </div>

      <div class="apple-modal-footer">
        <button type="button" id="oct-rich-cancel" class="apple-btn-ghost">Cancelar</button>
        <button type="button" id="oct-rich-send" class="apple-btn-primary">
          <i class="ri-send-plane-2-line"></i><span>Enviar Mensaje</span>
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  modal.querySelector('#btn-oct-loc-gps')?.addEventListener('click', () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition((pos) => {
      const latEl = modal.querySelector('#oct-loc-lat') as HTMLInputElement | null;
      const lngEl = modal.querySelector('#oct-loc-lng') as HTMLInputElement | null;
      if (latEl) latEl.value = pos.coords.latitude.toFixed(6);
      if (lngEl) lngEl.value = pos.coords.longitude.toFixed(6);
    });
  });

  let activeTab: 'interactive' | 'template' | 'location' | 'contacts' = 'interactive';
  const close = () => modal.remove();
  modal.querySelector('#oct-rich-close')?.addEventListener('click', close);
  modal.querySelector('#oct-rich-cancel')?.addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });

  const loadTemplates = async () => {
    const sel = modal.querySelector('#oct-tpl-select') as HTMLSelectElement | null;
    if (!sel) return;
    try {
      const cfgRes = await apiOctuvia('/api/octuvia/config');
      const accId = conv.octuvia_account_id || cfgRes?.config?.whatsappAccountId || '';
      if (!accId) {
        sel.innerHTML = '<option value="">Configura cuenta WhatsApp en Octuvia</option>';
        return;
      }
      const tRes = await apiOctuvia(`/api/octuvia/accounts/${encodeURIComponent(accId)}/templates`);
      const list: any[] = tRes?.data || [];
      if (!list.length) {
        sel.innerHTML = '<option value="">Sin plantillas aprobadas</option>';
        return;
      }
      sel.innerHTML =
        '<option value="">— Selecciona una plantilla —</option>' +
        list
          .map(
            (t) =>
              `<option value="${esc(t.id)}" data-name="${esc(t.name)}" data-lang="${esc(
                t.language
              )}">${esc(t.name)} (${esc(t.language)} · ${esc(t.status || '')})</option>`
          )
          .join('');
    } catch {
      sel.innerHTML = '<option value="">No se pudieron cargar plantillas</option>';
    }
  };

  modal.querySelector('#oct-tpl-reload')?.addEventListener('click', loadTemplates);

  modal.querySelectorAll('.js-oct-rich-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = ((btn as HTMLElement).dataset.tab as any) || 'interactive';
      modal.querySelectorAll('.js-oct-rich-tab').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
      ['interactive', 'template', 'location', 'contacts'].forEach((t) => {
        const p = modal.querySelector(`#oct-rich-pane-${t}`) as HTMLElement | null;
        if (p) p.style.display = t === activeTab ? 'block' : 'none';
      });
      if (activeTab === 'template') void loadTemplates();
    });
  });

  modal.querySelector('#oct-rich-send')?.addEventListener('click', async () => {
    const errEl = modal.querySelector('#oct-rich-error') as HTMLElement;
    errEl.textContent = '';
    try {
      const payload: Record<string, any> = {};

      if (activeTab === 'interactive') {
        const iType = (modal.querySelector('#oct-int-type') as HTMLSelectElement).value;
        const bodyText = (modal.querySelector('#oct-int-body') as HTMLTextAreaElement).value.trim();
        const lines = (modal.querySelector('#oct-int-items') as HTMLTextAreaElement).value
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean);
        const parsed = lines.map((l, idx) => {
          const [title, idOrUrl] = l.split('|').map((x) => x.trim());
          return { title: title || `Opción ${idx + 1}`, val: idOrUrl || `OPT_${idx + 1}` };
        });

        payload.message_type = 'interactive';
        payload.body = bodyText;
        if (iType === 'quick_replies') {
          payload.interactive = {
            type: 'quick_replies',
            body: bodyText || 'Elige una opción:',
            quick_replies: parsed.map((p) => ({ title: p.title.slice(0, 20), payload: p.val })),
          };
        } else if (iType === 'button_template') {
          payload.interactive = {
            type: 'button_template',
            body: bodyText || 'Elige una opción:',
            buttons: parsed.slice(0, 3).map((p) =>
              /^https?:\/\//i.test(p.val)
                ? { type: 'web_url', title: p.title.slice(0, 20), url: p.val }
                : { type: 'postback', title: p.title.slice(0, 20), payload: p.val }
            ),
          };
        } else if (iType === 'generic_template') {
          payload.interactive = {
            type: 'generic_template',
            cards: parsed.slice(0, 10).map((p) => ({
              title: p.title,
              subtitle: bodyText || undefined,
              buttons: [
                /^https?:\/\//i.test(p.val)
                  ? { type: 'web_url', title: 'Abrir', url: p.val }
                  : { type: 'postback', title: 'Seleccionar', payload: p.val },
              ],
            })),
          };
        } else if (iType === 'cta_url') {
          const first = parsed[0] || { title: 'Abrir enlace', val: 'https://www.octuvia.com' };
          payload.interactive = {
            type: 'cta_url',
            body: bodyText || 'Visita el enlace:',
            display_text: first.title,
            url: first.val,
          };
        } else if (iType === 'list') {
          payload.interactive = {
            type: 'list',
            body: bodyText || 'Selecciona una opción:',
            button_text: 'Ver opciones',
            sections: [
              {
                title: 'Opciones',
                rows: parsed.slice(0, 10).map((p) => ({ id: p.val, title: p.title.slice(0, 24) })),
              },
            ],
          };
        } else {
          payload.interactive = {
            type: 'buttons',
            body: bodyText || 'Elige una opción:',
            buttons: parsed.slice(0, 3).map((p) => ({ id: p.val, title: p.title.slice(0, 20) })),
          };
        }
      } else if (activeTab === 'template') {
        const selId = (modal.querySelector('#oct-tpl-select') as HTMLSelectElement).value;
        const manualName = (modal.querySelector('#oct-tpl-name') as HTMLInputElement).value.trim();
        const lang = (modal.querySelector('#oct-tpl-lang') as HTMLInputElement).value.trim() || 'es';
        const params = (modal.querySelector('#oct-tpl-params') as HTMLTextAreaElement).value
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean);
        if (!selId && !manualName) {
          errEl.textContent = 'Selecciona una plantilla o ingresa el nombre manual.';
          return;
        }
        payload.message_type = 'template';
        payload.template = selId
          ? { id: selId, body_parameters: params }
          : { name: manualName, language: lang, body_parameters: params };
      } else if (activeTab === 'location') {
        const lat = Number((modal.querySelector('#oct-loc-lat') as HTMLInputElement).value);
        const lng = Number((modal.querySelector('#oct-loc-lng') as HTMLInputElement).value);
        if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
          errEl.textContent = 'Ingresa latitud y longitud válidas.';
          return;
        }
        payload.message_type = 'location';
        payload.location = {
          latitude: lat,
          longitude: lng,
          name: (modal.querySelector('#oct-loc-name') as HTMLInputElement).value.trim() || undefined,
          address: (modal.querySelector('#oct-loc-addr') as HTMLInputElement).value.trim() || undefined,
        };
      } else if (activeTab === 'contacts') {
        const name = (modal.querySelector('#oct-ctc-name') as HTMLInputElement).value.trim();
        const phone = (modal.querySelector('#oct-ctc-phone') as HTMLInputElement).value.trim();
        if (!name || !phone) {
          errEl.textContent = 'Nombre y teléfono son obligatorios.';
          return;
        }
        const email = (modal.querySelector('#oct-ctc-email') as HTMLInputElement).value.trim();
        const org = (modal.querySelector('#oct-ctc-org') as HTMLInputElement).value.trim();
        payload.message_type = 'contacts';
        payload.contacts = [
          {
            name: { formatted_name: name, first_name: name.split(' ')[0] },
            phones: [{ phone, type: 'WORK' }],
            ...(email ? { emails: [{ email, type: 'WORK' }] } : {}),
            ...(org ? { org: { company: org } } : {}),
          },
        ];
      }

      await apiOctuvia(`/api/inbox/conversations/${conv.id}/messages`, {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      close();
      await onSent();
    } catch (err: any) {
      errEl.textContent = err.message || 'Error al enviar mensaje';
    }
  });
}

/**
 * Hub Octuvia: Comentarios (FB/IG), Menciones, Leads, Conversiones, Plantillas y Diagnóstico/Webhooks.
 */
export function openOctuviaHubModal(): void {
  document.getElementById('octuvia-hub-modal')?.remove();
  const modal = document.createElement('div');
  modal.id = 'octuvia-hub-modal';
  modal.style.cssText =
    'position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.7);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:1rem;';

  modal.innerHTML = `
    <div style="background:var(--widget-bg,#fff);color:var(--text-primary,#0f172a);border:1px solid var(--widget-border,#e2e8f0);border-radius:1rem;max-width:920px;width:100%;max-height:90vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,0.35);">
      <div style="display:flex;align-items:center;justify-content:space-between;padding:1rem 1.25rem;border-bottom:1px solid var(--widget-border,#e2e8f0);">
        <div>
          <h3 style="margin:0;font-size:1.1rem;">Hub Omnicanal Octuvia</h3>
          <p style="margin:0.15rem 0 0;font-size:0.78rem;color:var(--text-muted);">Comentarios FB/IG · Menciones · Leads · Conversiones CAPI · Webhooks y Diagnóstico</p>
        </div>
        <button type="button" id="oct-hub-close" class="btn btn-secondary btn-sm">✕</button>
      </div>
      <div style="display:flex;gap:0.4rem;flex-wrap:wrap;padding:0.75rem 1.25rem;border-bottom:1px solid var(--widget-border,#e2e8f0);background:var(--surface-subtle);">
        <button type="button" class="btn btn-primary btn-sm js-oct-hub-tab" data-tab="comments">Comentarios</button>
        <button type="button" class="btn btn-secondary btn-sm js-oct-hub-tab" data-tab="mentions">Menciones</button>
        <button type="button" class="btn btn-secondary btn-sm js-oct-hub-tab" data-tab="leads">Leads</button>
        <button type="button" class="btn btn-secondary btn-sm js-oct-hub-tab" data-tab="conversions">Conversiones</button>
        <button type="button" class="btn btn-secondary btn-sm js-oct-hub-tab" data-tab="events">Webhooks & Eventos</button>
        <button type="button" class="btn btn-secondary btn-sm js-oct-hub-tab" data-tab="diagnostics">Diagnóstico</button>
      </div>
      <div id="oct-hub-content" style="padding:1.25rem;overflow:auto;flex:1;font-size:0.84rem;">
        Cargando...
      </div>
    </div>
  `;

  document.body.appendChild(modal);
  modal.querySelector('#oct-hub-close')?.addEventListener('click', () => modal.remove());
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.remove();
  });

  const content = modal.querySelector('#oct-hub-content') as HTMLElement;

  const loadTab = async (tab: string) => {
    content.innerHTML = '<div style="color:var(--text-muted);">Cargando datos desde Octuvia...</div>';
    try {
      if (tab === 'comments') {
        const res = await apiOctuvia('/api/octuvia/comments?limit=25');
        const items: any[] = res?.data || [];
        if (!items.length) {
          content.innerHTML = '<p style="color:var(--text-muted);">No hay comentarios registrados aún.</p>';
          return;
        }
        content.innerHTML = items
          .map(
            (c) => `
            <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
              <div style="display:flex;justify-content:space-between;gap:0.5rem;">
                <strong>${esc(c.author?.name || c.from?.name || 'Usuario')}</strong>
                <span style="font-size:0.74rem;color:var(--text-muted);">${esc(c.platform || '')} · ${esc(c.status || '')}</span>
              </div>
              <p style="margin:0.35rem 0;">${esc(c.text || c.message || '')}</p>
              <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${esc(c.id)}" data-act="reply">Responder público</button>
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${esc(c.id)}" data-act="private">Responder DM</button>
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${esc(c.id)}" data-act="like">Me gusta</button>
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${esc(c.id)}" data-act="hide">Ocultar</button>
                <button type="button" class="btn btn-danger btn-sm js-cmt-action" data-id="${esc(c.id)}" data-act="delete">Borrar</button>
              </div>
            </div>`
          )
          .join('');
        content.querySelectorAll('.js-cmt-action').forEach((b) => {
          b.addEventListener('click', async () => {
            const id = (b as HTMLElement).dataset.id!;
            const act = (b as HTMLElement).dataset.act!;
            try {
              if (act === 'reply' || act === 'private') {
                const txt = window.prompt(act === 'reply' ? 'Respuesta pública:' : 'Mensaje directo privado:');
                if (!txt) return;
                await apiOctuvia(
                  `/api/octuvia/comments/${encodeURIComponent(id)}/${act === 'reply' ? 'replies' : 'private-reply'}`,
                  { method: 'POST', body: JSON.stringify({ text: txt }) }
                );
              } else if (act === 'delete') {
                await apiOctuvia(`/api/octuvia/comments/${encodeURIComponent(id)}`, { method: 'DELETE' });
              } else {
                await apiOctuvia(`/api/octuvia/comments/${encodeURIComponent(id)}/${act}`, { method: 'POST' });
              }
              void loadTab('comments');
            } catch (err: any) {
              window.alert(err.message);
            }
          });
        });
      } else if (tab === 'mentions') {
        const res = await apiOctuvia('/api/octuvia/mentions?limit=25');
        const items: any[] = res?.data || [];
        content.innerHTML = items.length
          ? items
              .map(
                (m) => `
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>${esc(m.author?.username || m.author?.name || m.id)}</strong> (${esc(m.platform || '')})
                  <p style="margin:0.35rem 0;">${esc(m.text || m.caption || '')}</p>
                  <button type="button" class="btn btn-secondary btn-sm js-mention-reply" data-id="${esc(m.id)}">Responder mención</button>
                </div>`
              )
              .join('')
          : '<p style="color:var(--text-muted);">No hay menciones registradas aún.</p>';
        content.querySelectorAll('.js-mention-reply').forEach((b) => {
          b.addEventListener('click', async () => {
            const id = (b as HTMLElement).dataset.id!;
            const txt = window.prompt('Respuesta a la mención:');
            if (!txt) return;
            await apiOctuvia(`/api/octuvia/mentions/${encodeURIComponent(id)}/replies`, {
              method: 'POST',
              body: JSON.stringify({ text: txt }),
            }).catch((e) => window.alert(e.message));
          });
        });
      } else if (tab === 'leads') {
        const res = await apiOctuvia('/api/octuvia/leads?limit=25');
        const items: any[] = res?.data || [];
        content.innerHTML = items.length
          ? items
              .map(
                (l) => `
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>Lead ${esc(l.id)}</strong> · Form: ${esc(l.form_id || '')}
                  <pre style="margin:0.4rem 0 0;font-size:0.75rem;white-space:pre-wrap;">${esc(JSON.stringify(l.field_data || l.fields || l, null, 2))}</pre>
                </div>`
              )
              .join('')
          : '<p style="color:var(--text-muted);">No hay leads registrados aún.</p>';
      } else if (tab === 'conversions') {
        const res = await apiOctuvia('/api/octuvia/conversions?limit=25');
        const items: any[] = res?.data || [];
        content.innerHTML = items.length
          ? items
              .map(
                (cv) => `
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>${esc(cv.event_name || cv.id)}</strong> — Estado: ${esc(cv.status || '')} · Valor: ${esc(cv.value ?? '-')}
                </div>`
              )
              .join('')
          : '<p style="color:var(--text-muted);">No hay conversiones enviadas aún.</p>';
      } else if (tab === 'events') {
        const res = await apiOctuvia('/api/octuvia/local-events?limit=40');
        const items: any[] = res?.data || [];
        content.innerHTML = items.length
          ? items
              .map(
                (ev) => `
                <div style="padding:0.6rem 0.75rem;border:1px solid var(--widget-border);border-radius:0.55rem;margin-bottom:0.5rem;">
                  <div style="display:flex;justify-content:space-between;">
                    <strong>${esc(ev.event_type)}</strong>
                    <span style="font-size:0.74rem;color:var(--text-muted);">${esc(ev.platform || '')} · ${esc(ev.event_id)}</span>
                  </div>
                </div>`
              )
              .join('')
          : '<p style="color:var(--text-muted);">Aún no se han recibido webhooks de Octuvia en este servidor.</p>';
      } else if (tab === 'diagnostics') {
        const res = await apiOctuvia('/api/octuvia/diagnostics/requests?limit=25');
        const items: any[] = res?.data || [];
        content.innerHTML = items.length
          ? items
              .map(
                (r) => `
                <div style="padding:0.6rem 0.75rem;border:1px solid var(--widget-border);border-radius:0.55rem;margin-bottom:0.5rem;">
                  <strong>${esc(r.method || '')} ${esc(r.path || '')}</strong> · HTTP ${esc(r.status_code || r.status || '')} · <code>${esc(r.id || r.request_id || '')}</code>
                </div>`
              )
              .join('')
          : '<p style="color:var(--text-muted);">Sin peticiones recientes en diagnóstico.</p>';
      }
    } catch (err: any) {
      content.innerHTML = `<div style="color:#ef4444;">Error consultando Octuvia: ${esc(err.message)}</div>`;
    }
  };

  modal.querySelectorAll('.js-oct-hub-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      modal.querySelectorAll('.js-oct-hub-tab').forEach((b) => {
        b.classList.toggle('btn-primary', b === btn);
        b.classList.toggle('btn-secondary', b !== btn);
      });
      void loadTab((btn as HTMLElement).dataset.tab || 'comments');
    });
  });

  void loadTab('comments');
}
