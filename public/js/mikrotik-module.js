(function () {
  const state = {
    subtab: 'routers',
    loading: false,
    routers: [],
    selectedRouterId: null,
    overview: null,
    logs: [],
    terminalRows: [],
    terminalError: '',
    search: '',
    secretFilter: 'all',
    listFilter: 'CORTE_MOROSOS',
  };

  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function toast(msg, type = 'info') {
    if (typeof window.showToast === 'function') window.showToast(msg, type);
    else console.log(`[MikroTik:${type}]`, msg);
  }

  async function api(url, opts = {}) {
    const res = await fetch(url, {
      credentials: 'include',
      ...opts,
      headers: {
        ...(opts.body ? { 'Content-Type': 'application/json' } : {}),
        ...(opts.headers || {}),
      },
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || data.message || `HTTP ${res.status}`);
    return data;
  }

  function fmtBytes(raw) {
    const n = Number(raw || 0);
    if (!Number.isFinite(n) || n <= 0) return '0 B';
    const units = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.min(units.length - 1, Math.floor(Math.log(n) / Math.log(1024)));
    return `${(n / Math.pow(1024, i)).toFixed(i > 1 ? 2 : 0)} ${units[i]}`;
  }

  function renderShell() {
    const root = document.getElementById('mikrotik-module-root');
    if (!root) return;

    const ov = state.overview;
    const connected = Boolean(ov && ov.connected);
    const activeCount = ov?.pppActive?.length || 0;
    const secretsCount = ov?.pppSecrets?.length || 0;
    const cutsCount = (ov?.addressLists || []).filter((a) => String(a.list || '').toUpperCase().includes('CORTE')).length;

    const tabs = [
      { id: 'routers', label: 'Routers MikroTik', icon: 'ri-server-line', count: state.routers.length },
      { id: 'active', label: 'PPPoE Activos', icon: 'ri-pulse-line', count: connected ? activeCount : null },
      { id: 'secrets', label: 'PPPoE Secrets', icon: 'ri-key-2-line', count: connected ? secretsCount : null },
      { id: 'firewall', label: 'Perfiles & Cortes', icon: 'ri-shield-keyhole-line', count: connected ? cutsCount : null },
      { id: 'system', label: 'Interfaces, Logs & Terminal', icon: 'ri-terminal-box-line', count: null },
    ];

    const selectedRouter = state.routers.find((r) => Number(r.id) === Number(state.selectedRouterId));

    root.innerHTML = `
      <div class="space-y-4">
        <!-- Header Monocromático Limpio -->
        <div class="pro-card p-3.5 sm:p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              <div class="w-9 h-9 rounded-lg border flex items-center justify-center text-base shrink-0" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);">
                <i class="ri-cpu-line"></i>
              </div>
              <div class="min-w-0">
                <div class="flex flex-wrap items-center gap-2">
                  <h2 class="text-base sm:text-lg font-bold tracking-tight whitespace-nowrap" style="color:var(--ui-ink);">MikroTik / WinBox</h2>
                  ${
                    connected
                      ? `<span class="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 whitespace-nowrap">${esc(ov.identity)} · ${esc(ov.resource?.version || 'RouterOS')}</span>`
                      : `<span class="tn-badge text-[11px] whitespace-nowrap">${state.routers.length} routers</span>`
                  }
                </div>
                <p class="text-xs truncate" style="color:var(--ui-ink-muted);">RouterOS API en vivo: PPPoE activos, secrets, perfiles de velocidad, cortes por Address-List y terminal</p>
              </div>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              ${
                state.routers.length > 0
                  ? `<select onchange="window.mikrotikModule.selectRouter(Number(this.value))" class="h-9 px-3 rounded-lg border text-xs font-medium" style="background:var(--ui-surface);border-color:var(--ui-border-strong);color:var(--ui-ink);">
                      ${state.routers.map((r) => `<option value="${r.id}" ${Number(r.id) === Number(state.selectedRouterId) ? 'selected' : ''}>${esc(r.name)} (${esc(r.ipAddress)})</option>`).join('')}
                    </select>`
                  : ''
              }
              <button type="button" onclick="window.mikrotikModule.refreshOverview()" class="rounded-lg px-3.5 py-2 text-xs font-medium border inline-flex items-center gap-1.5 transition" style="background:var(--ui-surface);border-color:var(--ui-border-strong);color:var(--ui-ink);">
                <i class="ri-refresh-line ${state.loading ? 'animate-spin' : ''}"></i> Actualizar
              </button>
              <button type="button" onclick="window.mikrotikModule.openRouterModal()" class="rounded-lg px-3.5 py-2 text-xs font-semibold inline-flex items-center gap-1.5 transition" style="background:var(--ui-primary);color:var(--ui-primary-fg);">
                <i class="ri-add-line"></i> Agregar Router
              </button>
            </div>
          </div>

          <!-- Fila 2: Subtabs Monocromáticos (borde activo 1.5px) -->
          <div class="flex flex-wrap items-center gap-1 pt-2.5 border-t" style="border-color:var(--ui-border);">
            ${tabs
              .map((t) => {
                const active = state.subtab === t.id;
                const style = active
                  ? 'background:var(--ui-surface);color:var(--ui-ink);border:1.5px solid var(--ui-ink);font-weight:600;'
                  : 'background:transparent;color:var(--ui-ink-secondary);border:1.5px solid transparent;';
                return `
                  <button type="button" onclick="window.mikrotikModule.openSubtab('${t.id}')" class="rounded-lg px-3 py-1.5 text-xs font-medium inline-flex items-center gap-1.5 transition" style="${style}">
                    <i class="${t.icon}"></i>
                    <span>${esc(t.label)}</span>
                    ${t.count !== null ? `<span class="px-1.5 rounded-md text-[10.5px] tabular-nums" style="background:var(--ui-surface-soft);color:var(--ui-ink);">${t.count}</span>` : ''}
                  </button>`;
              })
              .join('')}
          </div>
        </div>

        <!-- Banner de error si el router seleccionado no responde -->
        ${
          ov && !ov.connected && ov.error
            ? `<div class="rounded-2xl p-3.5 border bg-amber-500/10 border-amber-500/30 text-amber-700 dark:text-amber-300 text-xs flex flex-wrap items-center justify-between gap-2">
                <span><i class="ri-plug-2-line mr-1"></i><strong>${esc(selectedRouter?.name || 'MikroTik')}:</strong> ${esc(ov.error)}</span>
                <button type="button" onclick="window.mikrotikModule.openRouterModal(${selectedRouter?.id || ''})" class="rounded-full px-3 py-1 font-semibold bg-amber-500 text-white shrink-0">Editar IP / Credenciales</button>
              </div>`
            : ''
        }

        <!-- KPIs del Router Conectado -->
        ${
          connected && ov.resource
            ? `<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                ${kpiCard('CPU Router', `${ov.resource.cpuLoad}%`, `${ov.resource.cpuCount} cores`, ov.resource.cpuLoad > 80 ? '#be123c' : '#15803d')}
                ${kpiCard('Memoria RAM', `${ov.resource.usedMemoryPct}%`, `${ov.resource.freeMemoryMb} MB libre`, '#0284c7')}
                ${kpiCard('PPPoE Activos', activeCount, 'Conectados', '#15803d', "window.mikrotikModule.openSubtab('active')")}
                ${kpiCard('Total Secrets', secretsCount, `${(ov.pppSecrets || []).filter((s) => s.disabled === 'true').length} suspendidos`, 'var(--ui-primary)', "window.mikrotikModule.openSubtab('secrets')")}
                ${kpiCard('En Corte', cutsCount, 'CORTE_MOROSOS', '#be123c', "window.mikrotikModule.openSubtab('firewall')")}
                ${kpiCard('Uptime', ov.resource.uptime, ov.resource.boardName, 'var(--ui-accent)')}
              </div>`
            : ''
        }

        <div id="mikrotik-subtab-body"></div>
      </div>

      <!-- Modal Agregar / Editar Router MikroTik -->
      <div id="mkt-router-modal" class="fixed inset-0 z-[90] hidden items-center justify-center p-3 sm:p-5" style="background:rgba(0,0,0,0.6);backdrop-filter:blur(4px);">
        <div class="w-full max-w-lg rounded-xl border overflow-hidden" style="background:var(--ui-surface);border-color:var(--ui-border-strong);box-shadow:var(--ui-shadow-float);">
          <div class="px-5 py-4 border-b flex items-center justify-between" style="border-color:var(--ui-border);">
            <div>
              <h3 id="mkt-router-modal-title" class="text-sm font-semibold" style="color:var(--ui-ink);">Conectar Router MikroTik</h3>
              <p class="text-xs" style="color:var(--ui-ink-muted);">IP Pública o dominio MikroTik IP Cloud (DDNS) + puerto API 8728 / 8729 SSL</p>
            </div>
            <button type="button" onclick="window.mikrotikModule.closeRouterModal()" class="w-8 h-8 rounded-lg border flex items-center justify-center" style="background:var(--ui-surface);border-color:var(--ui-border);color:var(--ui-ink);"><i class="ri-close-line text-base"></i></button>
          </div>
          <div id="mkt-router-modal-body" class="p-5"></div>
        </div>
      </div>

      <!-- Modal Crear Secret PPPoE -->
      <div id="mkt-secret-modal" class="fixed inset-0 z-[90] hidden items-center justify-center p-3 sm:p-5" style="background:rgba(0,0,0,0.6);backdrop-filter:blur(4px);">
        <div class="w-full max-w-lg rounded-xl border overflow-hidden" style="background:var(--ui-surface);border-color:var(--ui-border-strong);box-shadow:var(--ui-shadow-float);">
          <div class="px-5 py-4 border-b flex items-center justify-between" style="border-color:var(--ui-border);">
            <div>
              <h3 class="text-sm font-semibold" style="color:var(--ui-ink);">Nuevo Secret PPPoE</h3>
              <p class="text-xs" style="color:var(--ui-ink-muted);">Crea el usuario directo en el MikroTik y vincúlalo a un cliente CRM</p>
            </div>
            <button type="button" onclick="window.mikrotikModule.closeSecretModal()" class="w-8 h-8 rounded-lg border flex items-center justify-center" style="background:var(--ui-surface);border-color:var(--ui-border);color:var(--ui-ink);"><i class="ri-close-line text-base"></i></button>
          </div>
          <div id="mkt-secret-modal-body" class="p-5"></div>
        </div>
      </div>
    `;

    renderSubtabBody();
  }

  function kpiCard(label, value, sub, dotColor, onClick) {
    return `
      <div ${onClick ? `onclick="${onClick}"` : ''} class="rounded-[20px] p-4 border transition ${onClick ? 'cursor-pointer hover:scale-[1.01]' : ''}" style="background:var(--ui-surface);border-color:var(--ui-border);box-shadow:var(--ui-shadow-card);">
        <div class="text-[11.5px] font-medium" style="color:var(--ui-ink-muted);">${esc(label)}</div>
        <div class="mt-1.5 flex items-baseline justify-between gap-2">
          <div class="text-xl font-bold tabular-nums truncate" style="color:var(--ui-ink);">${esc(value)}</div>
          <div class="text-[10.5px] font-medium inline-flex items-center gap-1 truncate" style="color:var(--ui-ink-secondary);">
            <span class="w-2 h-2 rounded-full shrink-0" style="background:${dotColor};"></span>
            <span class="truncate">${esc(sub)}</span>
          </div>
        </div>
      </div>
    `;
  }

  function renderSubtabBody() {
    const el = document.getElementById('mikrotik-subtab-body');
    if (!el) return;
    if (state.subtab === 'routers') renderRoutersTab(el);
    else if (state.subtab === 'active') renderActiveTab(el);
    else if (state.subtab === 'secrets') renderSecretsTab(el);
    else if (state.subtab === 'firewall') renderFirewallTab(el);
    else if (state.subtab === 'system') renderSystemTab(el);
  }

  function renderRoutersTab(container) {
    const cards = state.routers
      .map((r) => {
        const isSelected = Number(r.id) === Number(state.selectedRouterId);
        return `
          <div class="rounded-[22px] p-5 border space-y-3 transition" style="background:${isSelected ? 'var(--ui-contrast-bg)' : 'var(--ui-surface)'};color:${isSelected ? 'var(--ui-contrast-ink)' : 'var(--ui-ink)'};border-color:${isSelected ? 'var(--ui-accent)' : 'var(--ui-border)'};box-shadow:var(--ui-shadow-card);">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <div class="text-[10.5px] uppercase tracking-wider opacity-70 font-semibold">${esc(r.model || 'MikroTik RouterOS')} · ${esc(r.location || 'Nodo')}</div>
                <div class="text-base font-bold truncate mt-0.5">${esc(r.name)}</div>
                <div class="text-xs font-mono opacity-80 mt-0.5">${esc(r.ipAddress)}:${esc(r.port || 8728)} · ${esc(r.username || 'admin')}</div>
              </div>
              <span class="px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold" style="background:${isSelected ? 'rgba(255,255,255,0.14)' : 'var(--ui-surface-soft)'};">${r.port === 8729 ? 'API SSL' : 'API'}</span>
            </div>
            <div class="flex flex-wrap gap-1.5 pt-2 border-t" style="border-color:${isSelected ? 'rgba(255,255,255,0.12)' : 'var(--ui-border)'};">
              <button type="button" onclick="window.mikrotikModule.selectRouter(${r.id}, true)" class="rounded-full px-3 py-1.5 text-[11px] font-semibold" style="background:var(--ui-primary);color:#ffffff;"><i class="ri-login-box-line mr-1"></i>Conectar</button>
              <button type="button" onclick="window.mikrotikModule.testRouter(${r.id})" class="rounded-full px-3 py-1.5 text-[11px] font-semibold border" style="border-color:${isSelected ? 'rgba(255,255,255,0.2)' : 'var(--ui-border-strong)'};"><i class="ri-pulse-line mr-1"></i>Probar</button>
              <button type="button" onclick="window.mikrotikModule.openRouterModal(${r.id})" class="rounded-full px-3 py-1.5 text-[11px] font-semibold border" style="border-color:${isSelected ? 'rgba(255,255,255,0.2)' : 'var(--ui-border-strong)'};"><i class="ri-edit-line"></i></button>
              <button type="button" onclick="window.mikrotikModule.deleteRouter(${r.id})" class="rounded-full px-3 py-1.5 text-[11px] font-semibold text-rose-400 ml-auto"><i class="ri-delete-bin-line"></i></button>
            </div>
          </div>`;
      })
      .join('');

    container.innerHTML = `
      <div class="space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          ${cards || `<div class="col-span-full rounded-[22px] p-8 border text-center text-xs" style="background:var(--ui-surface);border-color:var(--ui-border);color:var(--ui-ink-muted);">Aún no tienes routers MikroTik registrados. Haz clic en <strong>+ Agregar Router</strong>.</div>`}
        </div>

        <!-- Guía rápida de conexión segura desde WinBox -->
        <div class="rounded-[22px] p-5 border space-y-2.5 text-xs" style="background:var(--ui-surface);border-color:var(--ui-border);">
          <div class="font-bold flex items-center gap-2" style="color:var(--ui-ink);"><i class="ri-shield-check-line text-emerald-500 text-base"></i>Configuración recomendada en WinBox para conectar con sistemaloa.cloud</div>
          <ol class="list-decimal pl-5 space-y-1" style="color:var(--ui-ink-secondary);">
            <li>En WinBox ve a <strong>IP → Services</strong> y habilita <code>api</code> (puerto <code>8728</code>) o <code>api-ssl</code> (puerto <code>8729</code>).</li>
            <li>En <strong>System → Users</strong> crea un usuario dedicado (ej. <code>api_sistema</code> con grupo <code>full</code> o permisos <code>read,write,api</code>).</li>
            <li>En <strong>IP → Cloud</strong> activa <code>DDNS Enabled</code> si tu IP pública es dinámica, y copia tu DNS Name (ej. <code>xxxx.sn.mynetname.net</code>).</li>
            <li>En <strong>IP → Firewall → Filter</strong> permite el puerto <code>8728</code> (o <code>8729</code>) únicamente desde la IP de tu VPS de Hostinger para máxima seguridad.</li>
          </ol>
        </div>
      </div>
    `;
  }

  function renderActiveTab(container) {
    const ov = state.overview;
    if (!ov || !ov.connected) {
      container.innerHTML = `<div class="rounded-[22px] p-8 border text-center text-xs" style="background:var(--ui-surface);border-color:var(--ui-border);color:var(--ui-ink-muted);">Conecta primero un router MikroTik válido en la pestaña <strong>Routers MikroTik</strong>.</div>`;
      return;
    }
    const q = state.search.trim().toLowerCase();
    const rows = (ov.pppActive || []).filter((a) => {
      if (!q) return true;
      return `${a.name} ${a.address} ${a['caller-id']} ${a.customer?.fullName || ''}`.toLowerCase().includes(q);
    });

    container.innerHTML = `
      <div class="rounded-[24px] p-5 border space-y-4" style="background:var(--ui-surface);border-color:var(--ui-border);">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="relative flex-1 min-w-[220px] max-w-md">
            <i class="ri-search-line absolute left-3.5 top-1/2 -translate-y-1/2 text-sm" style="color:var(--ui-ink-muted);"></i>
            <input type="text" value="${esc(state.search)}" oninput="window.mikrotikModule.setSearch(this.value)" placeholder="Buscar usuario PPPoE, IP, MAC o cliente…" class="w-full h-9 pl-9 pr-3 rounded-full border text-xs outline-none" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);" />
          </div>
          <span class="text-xs font-semibold tabular-nums" style="color:var(--ui-ink-muted);">${rows.length} sesiones activas</span>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead style="color:var(--ui-ink-muted);border-bottom:1px solid var(--ui-border);">
              <tr>
                <th class="py-2 pr-3 font-medium">Usuario PPPoE / Cliente</th>
                <th class="py-2 pr-3 font-medium">IP Asignada</th>
                <th class="py-2 pr-3 font-medium">MAC (Caller ID)</th>
                <th class="py-2 pr-3 font-medium">Uptime</th>
                <th class="py-2 pr-3 font-medium">Servicio</th>
                <th class="py-2 text-right font-medium">Acción</th>
              </tr>
            </thead>
            <tbody>
              ${
                rows.length
                  ? rows
                      .slice(0, 150)
                      .map(
                        (a) => `
                        <tr class="border-b" style="border-color:var(--ui-border);">
                          <td class="py-2.5 pr-3">
                            <div class="font-semibold font-mono" style="color:var(--ui-ink);">${esc(a.name)}</div>
                            ${a.customer ? `<button type="button" onclick="window.mikrotikModule.openCustomer(${a.customer.id})" class="text-[10.5px] text-sky-600 dark:text-sky-400 hover:underline"><i class="ri-user-line mr-0.5"></i>${esc(a.customer.fullName)}</button>` : ''}
                          </td>
                          <td class="py-2.5 pr-3 font-mono tabular-nums">${esc(a.address || '—')}</td>
                          <td class="py-2.5 pr-3 font-mono text-[11px]" style="color:var(--ui-ink-muted);">${esc(a['caller-id'] || '—')}</td>
                          <td class="py-2.5 pr-3 tabular-nums text-emerald-600 dark:text-emerald-400 font-medium">${esc(a.uptime || '—')}</td>
                          <td class="py-2.5 pr-3 uppercase text-[10.5px]">${esc(a.service || 'pppoe')}</td>
                          <td class="py-2.5 text-right">
                            <button type="button" onclick="window.mikrotikModule.kickActive('${esc(a['.id'] || a.name)}')" class="rounded-full px-3 py-1 text-[11px] font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-300">Desconectar</button>
                          </td>
                        </tr>`
                      )
                      .join('')
                  : `<tr><td colspan="6" class="py-8 text-center text-xs" style="color:var(--ui-ink-muted);">Sin sesiones PPPoE activas.</td></tr>`
              }
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderSecretsTab(container) {
    const ov = state.overview;
    if (!ov || !ov.connected) {
      container.innerHTML = `<div class="rounded-[22px] p-8 border text-center text-xs" style="background:var(--ui-surface);border-color:var(--ui-border);color:var(--ui-ink-muted);">Conecta primero un router MikroTik válido.</div>`;
      return;
    }
    const q = state.search.trim().toLowerCase();
    const profiles = (ov.pppProfiles || []).map((p) => p.name).filter(Boolean);
    const rows = (ov.pppSecrets || []).filter((s) => {
      const dis = s.disabled === 'true';
      if (state.secretFilter === 'online' && !s.isOnline) return false;
      if (state.secretFilter === 'offline' && (s.isOnline || dis)) return false;
      if (state.secretFilter === 'disabled' && !dis) return false;
      if (!q) return true;
      return `${s.name} ${s.profile} ${s['remote-address']} ${s.comment} ${s.customer?.fullName || ''}`.toLowerCase().includes(q);
    });

    container.innerHTML = `
      <div class="rounded-[24px] p-5 border space-y-4" style="background:var(--ui-surface);border-color:var(--ui-border);">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap items-center gap-2 flex-1">
            <div class="relative flex-1 min-w-[200px] max-w-sm">
              <i class="ri-search-line absolute left-3.5 top-1/2 -translate-y-1/2 text-sm" style="color:var(--ui-ink-muted);"></i>
              <input type="text" value="${esc(state.search)}" oninput="window.mikrotikModule.setSearch(this.value)" placeholder="Buscar secret, perfil, IP, cliente…" class="w-full h-9 pl-9 pr-3 rounded-full border text-xs outline-none" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);" />
            </div>
            <select onchange="window.mikrotikModule.setSecretFilter(this.value)" class="h-9 px-3 rounded-full border text-xs" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);">
              <option value="all" ${state.secretFilter === 'all' ? 'selected' : ''}>Todos (${(ov.pppSecrets || []).length})</option>
              <option value="online" ${state.secretFilter === 'online' ? 'selected' : ''}>Online</option>
              <option value="offline" ${state.secretFilter === 'offline' ? 'selected' : ''}>Offline</option>
              <option value="disabled" ${state.secretFilter === 'disabled' ? 'selected' : ''}>Suspendidos</option>
            </select>
          </div>
          <button type="button" onclick="window.mikrotikModule.openSecretModal()" class="rounded-full px-4 py-2 text-xs font-semibold inline-flex items-center gap-1" style="background:var(--ui-primary);color:#ffffff;"><i class="ri-add-line"></i>Nuevo Secret PPPoE</button>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead style="color:var(--ui-ink-muted);border-bottom:1px solid var(--ui-border);">
              <tr>
                <th class="py-2 pr-3 font-medium">Usuario / Cliente</th>
                <th class="py-2 pr-3 font-medium">Estado</th>
                <th class="py-2 pr-3 font-medium">Perfil (Plan)</th>
                <th class="py-2 pr-3 font-medium">IP / Comentario</th>
                <th class="py-2 text-right font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody>
              ${
                rows.length
                  ? rows
                      .slice(0, 150)
                      .map((s) => {
                        const dis = s.disabled === 'true';
                        return `
                          <tr class="border-b" style="border-color:var(--ui-border);">
                            <td class="py-2.5 pr-3">
                              <div class="font-semibold font-mono" style="color:var(--ui-ink);">${esc(s.name)}</div>
                              ${s.customer ? `<button type="button" onclick="window.mikrotikModule.openCustomer(${s.customer.id})" class="text-[10.5px] text-sky-600 dark:text-sky-400 hover:underline"><i class="ri-user-line mr-0.5"></i>${esc(s.customer.fullName)}</button>` : ''}
                            </td>
                            <td class="py-2.5 pr-3">
                              ${
                                dis
                                  ? `<span class="px-2 py-0.5 rounded-full text-[10.5px] font-semibold bg-rose-500/15 text-rose-600 dark:text-rose-400">Suspendido</span>`
                                  : s.isOnline
                                  ? `<span class="px-2 py-0.5 rounded-full text-[10.5px] font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">Online · ${esc(s.activeUptime)}</span>`
                                  : `<span class="px-2 py-0.5 rounded-full text-[10.5px] font-semibold bg-slate-500/15 text-slate-500">Offline</span>`
                              }
                            </td>
                            <td class="py-2.5 pr-3">
                              <select onchange="window.mikrotikModule.changeSecretProfile('${esc(s['.id'])}', this.value)" class="h-7 px-2 rounded-lg border text-[11px]" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);">
                                ${profiles.map((p) => `<option value="${esc(p)}" ${p === s.profile ? 'selected' : ''}>${esc(p)}</option>`).join('')}
                              </select>
                            </td>
                            <td class="py-2.5 pr-3">
                              <div class="font-mono text-[11px]">${esc(s.activeAddress || s['remote-address'] || 'Dinámica')}</div>
                              ${s.comment ? `<div class="text-[10.5px] truncate max-w-[180px]" style="color:var(--ui-ink-muted);">${esc(s.comment)}</div>` : ''}
                            </td>
                            <td class="py-2.5 text-right whitespace-nowrap">
                              <button type="button" onclick="window.mikrotikModule.toggleSecret('${esc(s['.id'])}', ${!dis})" class="rounded-full px-3 py-1 text-[11px] font-semibold ${dis ? 'bg-emerald-500/15 text-emerald-600' : 'bg-rose-500/15 text-rose-600'}">${dis ? 'Habilitar' : 'Suspender'}</button>
                              <button type="button" onclick="window.mikrotikModule.deleteSecret('${esc(s['.id'])}', '${esc(s.name)}')" class="ml-1 w-7 h-7 rounded-full inline-flex items-center justify-center text-rose-500 hover:bg-rose-500/10"><i class="ri-delete-bin-line"></i></button>
                            </td>
                          </tr>`;
                      })
                      .join('')
                  : `<tr><td colspan="5" class="py-8 text-center text-xs" style="color:var(--ui-ink-muted);">Sin secrets PPPoE encontrados.</td></tr>`
              }
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderFirewallTab(container) {
    const ov = state.overview;
    if (!ov || !ov.connected) {
      container.innerHTML = `<div class="rounded-[22px] p-8 border text-center text-xs" style="background:var(--ui-surface);border-color:var(--ui-border);color:var(--ui-ink-muted);">Conecta primero un router MikroTik válido.</div>`;
      return;
    }
    const lists = Array.from(new Set((ov.addressLists || []).map((a) => a.list).filter(Boolean)));
    const filteredAddr = (ov.addressLists || []).filter((a) => !state.listFilter || a.list === state.listFilter);

    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <!-- Perfiles PPPoE -->
        <div class="rounded-[24px] p-5 border space-y-3" style="background:var(--ui-surface);border-color:var(--ui-border);">
          <h3 class="text-sm font-bold" style="color:var(--ui-ink);">Perfiles PPPoE (${(ov.pppProfiles || []).length})</h3>
          <div class="space-y-2 max-h-96 overflow-y-auto">
            ${(ov.pppProfiles || [])
              .map(
                (p) => `
                <div class="p-3 rounded-xl border text-xs flex items-center justify-between gap-2" style="background:var(--ui-surface-soft);border-color:var(--ui-border);">
                  <div>
                    <strong style="color:var(--ui-ink);">${esc(p.name)}</strong>
                    <div class="text-[10.5px]" style="color:var(--ui-ink-muted);">Local: ${esc(p['local-address'] || '—')} · Pool: ${esc(p['remote-address'] || '—')}</div>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full font-mono text-[11px] font-semibold" style="background:var(--ui-surface);color:var(--ui-ink);">${esc(p['rate-limit'] || 'Sin límite')}</span>
                </div>`
              )
              .join('')}
          </div>
        </div>

        <!-- Firewall Address-List (Cortes) -->
        <div class="rounded-[24px] p-5 border space-y-3" style="background:var(--ui-surface);border-color:var(--ui-border);">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="text-sm font-bold" style="color:var(--ui-ink);">Firewall Address-List (Cortes)</h3>
            <select onchange="window.mikrotikModule.setListFilter(this.value)" class="h-8 px-3 rounded-full border text-xs" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);">
              <option value="">Todas las listas (${(ov.addressLists || []).length})</option>
              <option value="CORTE_MOROSOS" ${state.listFilter === 'CORTE_MOROSOS' ? 'selected' : ''}>CORTE_MOROSOS</option>
              ${lists.filter((l) => l !== 'CORTE_MOROSOS').map((l) => `<option value="${esc(l)}" ${state.listFilter === l ? 'selected' : ''}>${esc(l)}</option>`).join('')}
            </select>
          </div>
          <div class="flex gap-1.5">
            <input type="text" id="mkt-add-ip" placeholder="IP a cortar (ej. 10.10.0.55)" class="flex-1 h-8 px-3 rounded-full border text-xs" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);" />
            <input type="text" id="mkt-add-comment" placeholder="Motivo / cliente" class="flex-1 h-8 px-3 rounded-full border text-xs" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);" />
            <button type="button" onclick="window.mikrotikModule.addAddressList()" class="h-8 px-3.5 rounded-full text-xs font-semibold" style="background:var(--ui-primary);color:#ffffff;">Cortar IP</button>
          </div>
          <div class="space-y-1.5 max-h-80 overflow-y-auto">
            ${
              filteredAddr.length
                ? filteredAddr
                    .slice(0, 100)
                    .map(
                      (a) => `
                      <div class="px-3 py-2 rounded-xl border text-xs flex items-center justify-between gap-2" style="background:var(--ui-surface-soft);border-color:var(--ui-border);">
                        <div class="min-w-0">
                          <span class="font-mono font-bold" style="color:var(--ui-ink);">${esc(a.address)}</span>
                          <span class="ml-1.5 px-2 py-0.2 rounded-full text-[10px] bg-rose-500/15 text-rose-600">${esc(a.list)}</span>
                          ${a.comment ? `<div class="text-[10.5px] truncate" style="color:var(--ui-ink-muted);">${esc(a.comment)}</div>` : ''}
                        </div>
                        <button type="button" onclick="window.mikrotikModule.removeAddressList('${esc(a['.id'])}')" class="rounded-full px-2.5 py-1 text-[10.5px] font-semibold bg-emerald-500/15 text-emerald-600">Quitar</button>
                      </div>`
                    )
                    .join('')
                : `<div class="text-xs text-center py-6" style="color:var(--ui-ink-muted);">Sin IPs en esta lista.</div>`
            }
          </div>
        </div>
      </div>
    `;
  }

  function renderSystemTab(container) {
    const ov = state.overview;
    if (!ov || !ov.connected) {
      container.innerHTML = `<div class="rounded-[22px] p-8 border text-center text-xs" style="background:var(--ui-surface);border-color:var(--ui-border);color:var(--ui-ink-muted);">Conecta primero un router MikroTik válido.</div>`;
      return;
    }

    container.innerHTML = `
      <div class="space-y-4">
        <!-- Interfaces -->
        <div class="rounded-[24px] p-5 border space-y-3" style="background:var(--ui-surface);border-color:var(--ui-border);">
          <h3 class="text-sm font-bold" style="color:var(--ui-ink);">Interfaces (${(ov.interfaces || []).length})</h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            ${(ov.interfaces || [])
              .slice(0, 24)
              .map((ifc) => {
                const running = ifc.running === 'true';
                return `
                  <div class="p-3 rounded-xl border text-xs space-y-1" style="background:var(--ui-surface-soft);border-color:var(--ui-border);">
                    <div class="flex items-center justify-between">
                      <strong class="font-mono truncate" style="color:var(--ui-ink);">${esc(ifc.name)}</strong>
                      <span class="w-2 h-2 rounded-full ${running ? 'bg-emerald-500' : 'bg-slate-400'}"></span>
                    </div>
                    <div class="text-[10.5px]" style="color:var(--ui-ink-muted);">${esc(ifc.type || '')} · Rx ${fmtBytes(ifc['rx-byte'])} / Tx ${fmtBytes(ifc['tx-byte'])}</div>
                  </div>`;
              })
              .join('')}
          </div>
        </div>

        <!-- Consola API RouterOS -->
        <div class="rounded-[24px] p-5 border space-y-3" style="background:var(--ui-surface);border-color:var(--ui-border);">
          <div class="flex items-center justify-between">
            <h3 class="text-sm font-bold" style="color:var(--ui-ink);">Terminal RouterOS API</h3>
            <div class="flex flex-wrap gap-1.5 text-[10.5px]">
              ${['/system/resource/print', '/ip/arp/print', '/ip/dhcp-server/lease/print', '/queue/simple/print']
                .map((cmd) => `<button type="button" onclick="document.getElementById('mkt-term-input').value='${cmd}'; window.mikrotikModule.runTerminal();" class="px-2.5 py-1 rounded-full border" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);">${cmd}</button>`)
                .join('')}
            </div>
          </div>
          <div class="flex gap-2">
            <input type="text" id="mkt-term-input" placeholder="/ip/arp/print" class="flex-1 h-9 px-3.5 rounded-full border font-mono text-xs" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);" />
            <button type="button" onclick="window.mikrotikModule.runTerminal()" class="h-9 px-4 rounded-full text-xs font-semibold" style="background:var(--ui-primary);color:#ffffff;">Ejecutar</button>
          </div>
          ${state.terminalError ? `<div class="text-xs text-rose-500">${esc(state.terminalError)}</div>` : ''}
          ${
            state.terminalRows.length
              ? `<pre class="p-3 rounded-2xl bg-slate-950 text-emerald-300 text-[11px] overflow-x-auto max-h-64">${esc(JSON.stringify(state.terminalRows.slice(0, 40), null, 2))}</pre>`
              : ''
          }
        </div>

        <!-- Logs en vivo -->
        <div class="rounded-[24px] p-5 border space-y-3" style="background:var(--ui-surface);border-color:var(--ui-border);">
          <div class="flex items-center justify-between">
            <h3 class="text-sm font-bold" style="color:var(--ui-ink);">Logs del MikroTik</h3>
            <button type="button" onclick="window.mikrotikModule.loadLogs()" class="rounded-full px-3 py-1 text-xs font-semibold border" style="border-color:var(--ui-border-strong);color:var(--ui-ink);">Cargar Logs</button>
          </div>
          <div class="max-h-64 overflow-y-auto space-y-1 font-mono text-[11px]">
            ${
              state.logs.length
                ? state.logs
                    .map(
                      (l) => `<div class="px-2.5 py-1 rounded-lg" style="background:var(--ui-surface-soft);"><span class="opacity-60">${esc(l.time || '')}</span> <span class="text-sky-600 dark:text-sky-400">[${esc(l.topics || '')}]</span> ${esc(l.message || '')}</div>`
                    )
                    .join('')
                : `<div class="text-xs" style="color:var(--ui-ink-muted);">Haz clic en "Cargar Logs" para ver los últimos 100 eventos del router.</div>`
            }
          </div>
        </div>
      </div>
    `;
  }

  // === MODALES ===
  function openRouterModal(editId = null) {
    const modal = document.getElementById('mkt-router-modal');
    const body = document.getElementById('mkt-router-modal-body');
    const title = document.getElementById('mkt-router-modal-title');
    if (!modal || !body) return;
    const r = editId ? state.routers.find((x) => Number(x.id) === Number(editId)) : null;
    if (title) title.textContent = r ? `Editar ${r.name}` : 'Conectar Nuevo Router MikroTik';

    body.innerHTML = `
      <form id="mkt-router-form" class="space-y-3 text-xs">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-[11px] font-semibold mb-1" style="color:var(--ui-ink-secondary);">Nombre del Router *</label>
            <input name="name" required value="${esc(r?.name || '')}" placeholder="Ej. CCR2004 Nodo Norte" class="w-full h-9 px-3 rounded-xl border" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);" />
          </div>
          <div>
            <label class="block text-[11px] font-semibold mb-1" style="color:var(--ui-ink-secondary);">Ubicación / Nodo</label>
            <input name="location" value="${esc(r?.location || '')}" placeholder="Ej. Ventanilla" class="w-full h-9 px-3 rounded-xl border" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);" />
          </div>
          <div>
            <label class="block text-[11px] font-semibold mb-1" style="color:var(--ui-ink-secondary);">IP Pública o DDNS MikroTik *</label>
            <input name="ipAddress" required value="${esc(r?.ipAddress || '')}" placeholder="Ej. 190.x.x.x o xxx.sn.mynetname.net" class="w-full h-9 px-3 rounded-xl border font-mono" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);" />
          </div>
          <div>
            <label class="block text-[11px] font-semibold mb-1" style="color:var(--ui-ink-secondary);">Puerto API *</label>
            <input name="port" type="number" required value="${esc(r?.port || 8728)}" class="w-full h-9 px-3 rounded-xl border font-mono" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);" />
          </div>
          <div>
            <label class="block text-[11px] font-semibold mb-1" style="color:var(--ui-ink-secondary);">Usuario API *</label>
            <input name="username" required value="${esc(r?.username || 'admin')}" class="w-full h-9 px-3 rounded-xl border" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);" />
          </div>
          <div>
            <label class="block text-[11px] font-semibold mb-1" style="color:var(--ui-ink-secondary);">Contraseña ${r ? '(vacío = mantener)' : '*'}</label>
            <input name="password" type="password" ${r ? '' : 'required'} placeholder="••••••••" class="w-full h-9 px-3 rounded-xl border" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);" />
          </div>
        </div>
        <div class="flex justify-end gap-2 pt-3 border-t" style="border-color:var(--ui-border);">
          <button type="button" onclick="window.mikrotikModule.closeRouterModal()" class="rounded-full px-4 py-2 font-semibold border" style="border-color:var(--ui-border-strong);color:var(--ui-ink);">Cancelar</button>
          <button type="submit" class="rounded-full px-5 py-2 font-semibold" style="background:var(--ui-primary);color:#ffffff;">${r ? 'Guardar Cambios' : 'Guardar y Conectar'}</button>
        </div>
      </form>
    `;

    document.getElementById('mkt-router-form')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const fd = new FormData(ev.target);
      const payload = Object.fromEntries(fd.entries());
      payload.port = Number(payload.port) || 8728;
      try {
        const res = await api(r ? `/api/network/mikrotik/routers/${r.id}` : '/api/network/mikrotik/routers', {
          method: r ? 'PUT' : 'POST',
          body: JSON.stringify(payload),
        });
        toast(r ? 'Router actualizado.' : 'Router agregado.', 'success');
        closeRouterModal();
        state.selectedRouterId = res.router?.id || state.selectedRouterId;
        await load(true);
      } catch (err) {
        toast(err.message, 'error');
      }
    });

    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  function closeRouterModal() {
    const m = document.getElementById('mkt-router-modal');
    if (m) {
      m.classList.add('hidden');
      m.classList.remove('flex');
    }
  }

  function openSecretModal() {
    const modal = document.getElementById('mkt-secret-modal');
    const body = document.getElementById('mkt-secret-modal-body');
    if (!modal || !body) return;
    const profiles = (state.overview?.pppProfiles || []).map((p) => p.name).filter(Boolean);
    const customers = Array.isArray(window.currentCustomers) ? window.currentCustomers : [];

    body.innerHTML = `
      <form id="mkt-secret-form" class="space-y-3 text-xs">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="sm:col-span-2">
            <label class="block text-[11px] font-semibold mb-1" style="color:var(--ui-ink-secondary);">Vincular Cliente CRM (Opcional)</label>
            <select name="customerId" onchange="const opt=this.options[this.selectedIndex]; if(opt.dataset.code){const f=document.getElementById('mkt-secret-form'); f.name.value=opt.dataset.code; f.comment.value=opt.dataset.name;}" class="w-full h-9 px-3 rounded-xl border" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);">
              <option value="">— Sin vincular —</option>
              ${customers.slice(0, 400).map((c) => `<option value="${c.id}" data-code="${esc(c.customerCode || '')}" data-name="${esc(c.fullName)}">${esc(c.fullName)} (${esc(c.customerCode || '')})</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-[11px] font-semibold mb-1" style="color:var(--ui-ink-secondary);">Usuario PPPoE *</label>
            <input name="name" required placeholder="Ej. CLI-0045" class="w-full h-9 px-3 rounded-xl border font-mono" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);" />
          </div>
          <div>
            <label class="block text-[11px] font-semibold mb-1" style="color:var(--ui-ink-secondary);">Contraseña PPPoE *</label>
            <input name="password" required placeholder="Clave PPPoE" class="w-full h-9 px-3 rounded-xl border font-mono" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);" />
          </div>
          <div>
            <label class="block text-[11px] font-semibold mb-1" style="color:var(--ui-ink-secondary);">Perfil / Plan</label>
            <select name="profile" class="w-full h-9 px-3 rounded-xl border" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);">
              ${profiles.map((p) => `<option value="${esc(p)}">${esc(p)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-[11px] font-semibold mb-1" style="color:var(--ui-ink-secondary);">IP Fija (Opcional)</label>
            <input name="remoteAddress" placeholder="Dejar vacío para Pool" class="w-full h-9 px-3 rounded-xl border font-mono" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);" />
          </div>
          <div class="sm:col-span-2">
            <label class="block text-[11px] font-semibold mb-1" style="color:var(--ui-ink-secondary);">Comentario</label>
            <input name="comment" placeholder="Nombre del cliente / referencia" class="w-full h-9 px-3 rounded-xl border" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);" />
          </div>
        </div>
        <div class="flex justify-end gap-2 pt-3 border-t" style="border-color:var(--ui-border);">
          <button type="button" onclick="window.mikrotikModule.closeSecretModal()" class="rounded-full px-4 py-2 font-semibold border" style="border-color:var(--ui-border-strong);color:var(--ui-ink);">Cancelar</button>
          <button type="submit" class="rounded-full px-5 py-2 font-semibold" style="background:var(--ui-primary);color:#ffffff;">Crear en MikroTik</button>
        </div>
      </form>
    `;

    document.getElementById('mkt-secret-form')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const payload = Object.fromEntries(new FormData(ev.target).entries());
      try {
        const res = await api(`/api/network/mikrotik/routers/${state.selectedRouterId}/ppp/secrets`, {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        toast(res.message || 'Secret creado.', 'success');
        closeSecretModal();
        await refreshOverview();
      } catch (err) {
        toast(err.message, 'error');
      }
    });

    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  function closeSecretModal() {
    const m = document.getElementById('mkt-secret-modal');
    if (m) {
      m.classList.add('hidden');
      m.classList.remove('flex');
    }
  }

  // === CARGA & ACCIONES ===
  async function load(autoConnect = false) {
    state.loading = true;
    try {
      const res = await api('/api/network/mikrotik/routers');
      state.routers = res.routers || [];
      if (!state.selectedRouterId && state.routers.length) {
        state.selectedRouterId = state.routers[0].id;
      }
      state.loading = false;
      renderShell();
      if (autoConnect && state.selectedRouterId) {
        await refreshOverview();
      }
    } catch (err) {
      state.loading = false;
      toast(err.message, 'error');
      renderShell();
    }
  }

  async function refreshOverview() {
    if (!state.selectedRouterId) return;
    state.loading = true;
    renderShell();
    try {
      const res = await api(`/api/network/mikrotik/routers/${state.selectedRouterId}/overview`);
      state.overview = res;
      state.loading = false;
      renderShell();
    } catch (err) {
      state.loading = false;
      state.overview = { connected: false, error: err.message };
      renderShell();
    }
  }

  window.mikrotikModule = {
    load,
    refreshOverview,
    openSubtab(tab) {
      state.subtab = tab;
      renderShell();
    },
    async selectRouter(id, jumpToActive = false) {
      state.selectedRouterId = id;
      if (jumpToActive) state.subtab = 'active';
      await refreshOverview();
    },
    async testRouter(id) {
      try {
        toast('Probando conexión RouterOS API…', 'info');
        const res = await api(`/api/network/mikrotik/routers/${id}/test`, { method: 'POST' });
        toast(res.result?.message || 'Prueba completada.', res.success ? 'success' : 'error');
      } catch (err) {
        toast(err.message, 'error');
      }
    },
    async deleteRouter(id) {
      if (!window.confirm('¿Eliminar este router MikroTik de la lista?')) return;
      try {
        await api(`/api/network/mikrotik/routers/${id}`, { method: 'DELETE' });
        toast('Router eliminado.', 'success');
        if (Number(state.selectedRouterId) === Number(id)) {
          state.selectedRouterId = null;
          state.overview = null;
        }
        await load(false);
      } catch (err) {
        toast(err.message, 'error');
      }
    },
    async kickActive(activeId) {
      try {
        const r = await api(`/api/network/mikrotik/routers/${state.selectedRouterId}/ppp/active/disconnect`, {
          method: 'POST',
          body: JSON.stringify({ activeId }),
        });
        toast(r.message || 'Sesión desconectada.', 'success');
        setTimeout(() => void refreshOverview(), 800);
      } catch (err) {
        toast(err.message, 'error');
      }
    },
    async changeSecretProfile(secretId, profile) {
      try {
        const r = await api(`/api/network/mikrotik/routers/${state.selectedRouterId}/ppp/secrets/${encodeURIComponent(secretId)}`, {
          method: 'PATCH',
          body: JSON.stringify({ profile }),
        });
        toast(r.message || `Perfil cambiado a ${profile}.`, 'success');
        setTimeout(() => void refreshOverview(), 800);
      } catch (err) {
        toast(err.message, 'error');
      }
    },
    async toggleSecret(secretId, disable) {
      if (disable && !window.confirm('¿Suspender este usuario PPPoE en el MikroTik?')) return;
      try {
        const r = await api(`/api/network/mikrotik/routers/${state.selectedRouterId}/ppp/secrets/${encodeURIComponent(secretId)}`, {
          method: 'PATCH',
          body: JSON.stringify({ disabled: disable }),
        });
        toast(r.message || 'Secret actualizado.', 'success');
        setTimeout(() => void refreshOverview(), 800);
      } catch (err) {
        toast(err.message, 'error');
      }
    },
    async deleteSecret(secretId, name) {
      if (!window.confirm(`¿Eliminar permanentemente el secret PPPoE '${name}' del MikroTik?`)) return;
      try {
        const r = await api(`/api/network/mikrotik/routers/${state.selectedRouterId}/ppp/secrets/${encodeURIComponent(secretId)}`, {
          method: 'DELETE',
        });
        toast(r.message || 'Secret eliminado.', 'success');
        await refreshOverview();
      } catch (err) {
        toast(err.message, 'error');
      }
    },
    async addAddressList() {
      const address = document.getElementById('mkt-add-ip')?.value?.trim();
      const comment = document.getElementById('mkt-add-comment')?.value?.trim() || '';
      if (!address) return toast('Ingresa una IP válida.', 'warning');
      try {
        const r = await api(`/api/network/mikrotik/routers/${state.selectedRouterId}/address-list`, {
          method: 'POST',
          body: JSON.stringify({ list: state.listFilter || 'CORTE_MOROSOS', address, comment }),
        });
        toast(r.message, 'success');
        await refreshOverview();
      } catch (err) {
        toast(err.message, 'error');
      }
    },
    async removeAddressList(entryId) {
      try {
        const r = await api(`/api/network/mikrotik/routers/${state.selectedRouterId}/address-list/${encodeURIComponent(entryId)}`, {
          method: 'DELETE',
        });
        toast(r.message, 'success');
        await refreshOverview();
      } catch (err) {
        toast(err.message, 'error');
      }
    },
    async loadLogs() {
      try {
        const r = await api(`/api/network/mikrotik/routers/${state.selectedRouterId}/logs`);
        state.logs = r.logs || [];
        renderSubtabBody();
      } catch (err) {
        toast(err.message, 'error');
      }
    },
    async runTerminal() {
      const command = document.getElementById('mkt-term-input')?.value?.trim();
      if (!command) return;
      state.terminalError = '';
      try {
        const r = await api(`/api/network/mikrotik/routers/${state.selectedRouterId}/terminal`, {
          method: 'POST',
          body: JSON.stringify({ command }),
        });
        state.terminalRows = r.rows || [];
        if (!r.success) state.terminalError = r.error || 'Error ejecutando comando';
        renderSubtabBody();
      } catch (err) {
        state.terminalError = err.message;
        renderSubtabBody();
      }
    },
    setSearch(v) {
      state.search = v;
      renderSubtabBody();
    },
    setSecretFilter(v) {
      state.secretFilter = v;
      renderSubtabBody();
    },
    setListFilter(v) {
      state.listFilter = v;
      renderSubtabBody();
    },
    openRouterModal,
    closeRouterModal,
    openSecretModal,
    closeSecretModal,
    openCustomer(customerId) {
      if (typeof window.switchTab === 'function') window.switchTab('customers');
      setTimeout(() => {
        if (typeof window.openCustomer360 === 'function') window.openCustomer360(customerId);
        else if (typeof window.viewCustomerDetails === 'function') window.viewCustomerDetails(customerId);
      }, 180);
    },
  };
})();
