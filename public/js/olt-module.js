(function () {
  const state = {
    subtab: 'overview',
    loading: false,
    enabled: true,
    lastError: '',
    lastSyncedAt: null,
    autoSyncTimer: null,
    olts: [],
    selectedOltId: null,
    selectedOltDetails: null,
    onus: [],
    stats: { total: 0, online: 0, los: 0, powerFail: 0, offline: 0, disabled: 0, criticalSignal: 0, warningSignal: 0 },
    unconfigured: [],
    alerts: { ponOutages: [], criticalSignals: [], warningSignals: [], summary: { outagesCount: 0, affectedOnus: 0, criticalCount: 0, warningCount: 0 } },
    catalogs: { olts: [], zones: [], odbs: [], onuTypes: [], speedProfiles: [], tr069Profiles: [] },
    selectedExternalIds: new Set(),
    filters: {
      search: '',
      olt: '',
      status: 'all',
      signal: 'all',
      zone: '',
    },
    page: 1,
    pageSize: 30,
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
    if (typeof window.showToast === 'function') {
      window.showToast(msg, type);
    } else {
      console.log(`[OLT:${type}]`, msg);
    }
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
    if (!res.ok) {
      throw new Error(data.error || data.message || `Error HTTP ${res.status}`);
    }
    return data;
  }

  function statusBadge(status, adminStatus) {
    const st = String(status || 'Unknown');
    const lower = st.toLowerCase();
    const isDis = String(adminStatus || '').toLowerCase() === 'disabled';
    if (isDis) {
      return `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-500/15 text-slate-500 dark:text-slate-300"><span class="w-1.5 h-1.5 rounded-full bg-slate-400"></span>Suspendida</span>`;
    }
    if (lower.includes('online')) {
      return `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>Online</span>`;
    }
    if (lower.includes('los')) {
      return `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-rose-500/15 text-rose-700 dark:text-rose-400"><span class="w-1.5 h-1.5 rounded-full bg-rose-500"></span>LOS (Fibra)</span>`;
    }
    if (lower.includes('power')) {
      return `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-400"><span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>Power Fail</span>`;
    }
    return `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-500/15 text-slate-600 dark:text-slate-300"><span class="w-1.5 h-1.5 rounded-full bg-slate-400"></span>${esc(st)}</span>`;
  }

  function signalBadge(rxPower, quality, label) {
    const cls =
      quality === 'optimal'
        ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10'
        : quality === 'warning'
        ? 'text-amber-600 dark:text-amber-400 bg-amber-500/10'
        : quality === 'critical'
        ? 'text-rose-600 dark:text-rose-400 bg-rose-500/10'
        : 'text-slate-400 bg-slate-500/10';
    return `<span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-semibold tabular-nums ${cls}" title="${esc(label)}">${esc(rxPower || '—')}</span>`;
  }

  function sigPct(raw) {
    const m = String(raw || '').match(/-?\d+(?:\.\d+)?/);
    if (!m) return 0;
    const v = Number(m[0]);
    return Math.max(8, Math.min(100, Math.round(((v + 35) / 25) * 100)));
  }

  function renderNotConfigured() {
    const root = document.getElementById('olt-module-root');
    if (!root) return;
    root.innerHTML = `
      <div class="rounded-xl p-8 border text-center max-w-xl mx-auto my-8 space-y-4" style="background:var(--ui-surface);border-color:var(--ui-border);box-shadow:var(--ui-shadow-card);">
        <div class="w-12 h-12 rounded-lg mx-auto flex items-center justify-center text-xl border" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);">
          <i class="ri-router-line"></i>
        </div>
        <div class="space-y-1">
          <h3 class="text-base font-semibold" style="color:var(--ui-ink);">SmartOLT aún no está configurado</h3>
          <p class="text-xs" style="color:var(--ui-ink-muted);">Activa tu subdominio y API Key (X-Token) de SmartOLT en Integraciones para gestionar tus OLTs, ONUs, señal óptica y aprovisionamiento FTTH.</p>
        </div>
        <div class="flex justify-center gap-2 pt-2">
          <button type="button" onclick="switchTab('config'); setTimeout(() => { if(typeof switchConfigSubTab==='function') switchConfigSubTab('connections'); }, 100);" class="rounded-lg px-4 py-2 text-xs font-semibold transition active:scale-[0.98]" style="background:var(--ui-primary);color:var(--ui-primary-fg);">
            <i class="ri-settings-3-line mr-1"></i> Configurar SmartOLT
          </button>
          <button type="button" onclick="window.oltModule.load(true)" class="rounded-lg px-4 py-2 text-xs font-semibold border transition" style="background:var(--ui-surface);border-color:var(--ui-border-strong);color:var(--ui-ink);">
            Reintentar
          </button>
        </div>
      </div>
    `;
  }

  function renderShell() {
    const root = document.getElementById('olt-module-root');
    if (!root) return;

    const s = state.stats;
    const al = state.alerts.summary || { outagesCount: 0, criticalCount: 0 };

    const tabs = [
      { id: 'overview', label: 'Dashboard & OLTs', icon: 'ri-dashboard-3-line', count: state.olts.length },
      { id: 'onus', label: 'Inventario ONUs', icon: 'ri-router-line', count: s.total },
      { id: 'unconfigured', label: 'Sin Autorizar', icon: 'ri-add-circle-line', count: state.unconfigured.length },
      { id: 'alerts', label: 'Fallas & Señal', icon: 'ri-alarm-warning-line', count: (al.outagesCount || 0) + (al.criticalCount || 0), alert: (al.outagesCount || 0) > 0 },
      { id: 'catalogs', label: 'Catálogos OLT', icon: 'ri-stack-line', count: null },
    ];

    root.innerHTML = `
      <div class="space-y-4">
        <!-- Header Monocromático Limpio -->
        <div class="pro-card p-3.5 sm:p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              <div class="w-9 h-9 rounded-lg border flex items-center justify-center text-base shrink-0" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);">
                <i class="ri-router-line"></i>
              </div>
              <div class="min-w-0">
                <div class="flex items-center gap-2 flex-wrap">
                  <h2 class="text-base sm:text-lg font-bold tracking-tight whitespace-nowrap" style="color:var(--ui-ink);">Gestión OLT & Red FTTH</h2>
                  <span class="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 whitespace-nowrap">
                    ${state.loading ? 'Sincronizando…' : state.lastSyncedAt ? `Actualizado ${new Date(state.lastSyncedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}` : 'SmartOLT Conectado'}
                  </span>
                </div>
                <p class="text-xs truncate" style="color:var(--ui-ink-muted);">Monitoreo óptico en vivo, aprovisionamiento de ONUs, detección de cortes PON y avisos a clientes</p>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <button type="button" onclick="window.oltModule.load(true)" class="rounded-lg px-3.5 py-2 text-xs font-medium border inline-flex items-center gap-1.5 transition" style="background:var(--ui-surface);border-color:var(--ui-border-strong);color:var(--ui-ink);">
                <i class="ri-refresh-line ${state.loading ? 'animate-spin' : ''}"></i> Sincronizar OLT
              </button>
              <button type="button" onclick="window.oltModule.openSubtab('unconfigured')" class="rounded-lg px-3.5 py-2 text-xs font-semibold inline-flex items-center gap-1.5 transition" style="background:var(--ui-primary);color:var(--ui-primary-fg);">
                <i class="ri-add-line"></i> Autorizar ONU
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
                  <button type="button" onclick="window.oltModule.openSubtab('${t.id}')" class="rounded-lg px-3 py-1.5 text-xs font-medium inline-flex items-center gap-1.5 transition" style="${style}">
                    <i class="${t.icon}"></i>
                    <span>${esc(t.label)}</span>
                    ${
                      t.count !== null
                        ? `<span class="px-1.5 py-0.2 rounded-full text-[10.5px] tabular-nums ${t.alert && !active ? 'bg-rose-500 text-white' : 'opacity-80'}" style="${!t.alert || active ? 'background:rgba(128,128,128,0.18);' : ''}">${t.count}</span>`
                        : ''
                    }
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>

        <!-- Banner de error si falla la API -->
        ${
          state.lastError
            ? `<div class="rounded-2xl p-3.5 border bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs flex items-center justify-between gap-2">
                <span><i class="ri-error-warning-line mr-1"></i><strong>Error de conexión con API OLT:</strong> ${esc(state.lastError)}</span>
                <button type="button" onclick="window.oltModule.load(true)" class="rounded-full px-3 py-1 font-semibold bg-rose-500 text-white shrink-0">Reintentar</button>
              </div>`
            : ''
        }

        <!-- KPIs Globales -->
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          ${kpiCard('Total ONUs', s.total, `${state.olts.length} OLTs`, 'var(--ui-primary)')}
          ${kpiCard('Online', s.online, s.total ? `${Math.round((s.online / s.total) * 100)}% operativas` : '0%', '#15803d', "window.oltModule.quickFilter('online')")}
          ${kpiCard('LOS (Fibra)', s.los, 'Posible corte', '#be123c', "window.oltModule.quickFilter('los')")}
          ${kpiCard('Power Fail', s.powerFail, 'Sin energía', '#b45309', "window.oltModule.quickFilter('power')")}
          ${kpiCard('Señal Crítica', s.criticalSignal, '< -27.5 dBm', '#dc2626', "window.oltModule.quickFilterSignal('critical')")}
          ${kpiCard('Sin Autorizar', state.unconfigured.length, 'Pendientes', 'var(--ui-accent)', "window.oltModule.openSubtab('unconfigured')")}
        </div>

        <!-- Contenido de Subpestaña -->
        <div id="olt-subtab-body"></div>
      </div>

      <!-- Modal Detalle ONU -->
      <div id="olt-onu-modal" class="fixed inset-0 z-[90] hidden items-center justify-center p-3 sm:p-5" style="background:rgba(28,25,23,0.52);backdrop-filter:blur(6px);">
        <div class="w-full max-w-4xl max-h-[90dvh] rounded-[24px] border flex flex-col overflow-hidden" style="background:var(--ui-surface);border-color:var(--ui-border);box-shadow:var(--ui-shadow-float);">
          <div class="px-5 py-4 border-b flex items-center justify-between gap-3" style="border-color:var(--ui-border);">
            <div>
              <h3 id="olt-onu-modal-title" class="text-base font-bold" style="color:var(--ui-ink);">Diagnóstico ONU</h3>
              <p id="olt-onu-modal-sub" class="text-xs" style="color:var(--ui-ink-muted);">SmartOLT en vivo</p>
            </div>
            <button type="button" onclick="window.oltModule.closeOnuModal()" class="w-9 h-9 rounded-full flex items-center justify-center transition" style="background:var(--ui-surface-soft);color:var(--ui-ink);">
              <i class="ri-close-line text-lg"></i>
            </button>
          </div>
          <div id="olt-onu-modal-body" class="p-5 overflow-y-auto space-y-4"></div>
        </div>
      </div>

      <!-- Modal Autorizar ONU -->
      <div id="olt-auth-modal" class="fixed inset-0 z-[90] hidden items-center justify-center p-3 sm:p-5" style="background:rgba(28,25,23,0.52);backdrop-filter:blur(6px);">
        <div class="w-full max-w-2xl max-h-[90dvh] rounded-[24px] border flex flex-col overflow-hidden" style="background:var(--ui-surface);border-color:var(--ui-border);box-shadow:var(--ui-shadow-float);">
          <div class="px-5 py-4 border-b flex items-center justify-between gap-3" style="border-color:var(--ui-border);">
            <div>
              <h3 class="text-base font-bold" style="color:var(--ui-ink);">Autorizar y Aprovisionar ONU</h3>
              <p class="text-xs" style="color:var(--ui-ink-muted);">Registra la ONU en la OLT y vincúlala opcionalmente con un cliente del CRM</p>
            </div>
            <button type="button" onclick="window.oltModule.closeAuthModal()" class="w-9 h-9 rounded-full flex items-center justify-center" style="background:var(--ui-surface-soft);color:var(--ui-ink);">
              <i class="ri-close-line text-lg"></i>
            </button>
          </div>
          <div id="olt-auth-modal-body" class="p-5 overflow-y-auto space-y-3"></div>
        </div>
      </div>

      <!-- Modal Aviso Masivo WhatsApp -->
      <div id="olt-notify-modal" class="fixed inset-0 z-[90] hidden items-center justify-center p-3 sm:p-5" style="background:rgba(28,25,23,0.52);backdrop-filter:blur(6px);">
        <div class="w-full max-w-xl max-h-[90dvh] rounded-[24px] border flex flex-col overflow-hidden" style="background:var(--ui-surface);border-color:var(--ui-border);box-shadow:var(--ui-shadow-float);">
          <div class="px-5 py-4 border-b flex items-center justify-between gap-3" style="border-color:var(--ui-border);">
            <div>
              <h3 class="text-base font-bold" style="color:var(--ui-ink);">Aviso Masivo por WhatsApp</h3>
              <p id="olt-notify-modal-sub" class="text-xs" style="color:var(--ui-ink-muted);">Notifica a los clientes afectados en el puerto PON</p>
            </div>
            <button type="button" onclick="window.oltModule.closeNotifyModal()" class="w-9 h-9 rounded-full flex items-center justify-center" style="background:var(--ui-surface-soft);color:var(--ui-ink);">
              <i class="ri-close-line text-lg"></i>
            </button>
          </div>
          <div id="olt-notify-modal-body" class="p-5 overflow-y-auto space-y-3"></div>
        </div>
      </div>
    `;

    renderSubtabBody();
  }

  function kpiCard(label, value, sub, dotColor, onClick) {
    return `
      <div ${onClick ? `onclick="${onClick}"` : ''} class="rounded-[20px] p-4 border transition ${onClick ? 'cursor-pointer hover:scale-[1.01] active:scale-[0.98]' : ''}" style="background:var(--ui-surface);border-color:var(--ui-border);box-shadow:var(--ui-shadow-card);">
        <div class="text-[11.5px] font-medium" style="color:var(--ui-ink-muted);">${esc(label)}</div>
        <div class="mt-1.5 flex items-baseline justify-between gap-2">
          <div class="text-2xl font-bold tabular-nums" style="color:var(--ui-ink);">${esc(value)}</div>
          <div class="text-[11px] font-medium inline-flex items-center gap-1 truncate" style="color:var(--ui-ink-secondary);">
            <span class="w-2 h-2 rounded-full shrink-0" style="background:${dotColor};"></span>
            <span class="truncate">${esc(sub)}</span>
          </div>
        </div>
      </div>
    `;
  }

  function renderSubtabBody() {
    const el = document.getElementById('olt-subtab-body');
    if (!el) return;
    if (state.subtab === 'overview') renderOverviewTab(el);
    else if (state.subtab === 'onus') renderOnusTab(el);
    else if (state.subtab === 'unconfigured') renderUnconfiguredTab(el);
    else if (state.subtab === 'alerts') renderAlertsTab(el);
    else if (state.subtab === 'catalogs') renderCatalogsTab(el);
  }

  // =========================================================
  // 1. DASHBOARD & OLTs (Tarjetas + Puertos PON)
  // =========================================================
  function renderOverviewTab(container) {
    if (!state.olts.length) {
      container.innerHTML = `<div class="rounded-[22px] p-6 border text-center text-xs" style="background:var(--ui-surface);border-color:var(--ui-border);color:var(--ui-ink-muted);">No se encontraron OLTs registradas en SmartOLT.</div>`;
      return;
    }

    const oltCardsHtml = state.olts
      .map((o) => {
        const oltOnus = state.onus.filter((x) => String(x.oltId) === String(o.id) || String(x.oltName) === String(o.name));
        const online = oltOnus.filter((x) => String(x.status || '').toLowerCase().includes('online')).length;
        const los = oltOnus.filter((x) => String(x.status || '').toLowerCase().includes('los')).length;
        const selected = String(state.selectedOltId) === String(o.id);
        return `
          <div onclick="window.oltModule.selectOlt('${esc(o.id)}')" class="rounded-[22px] p-5 border cursor-pointer transition active:scale-[0.99]" style="background:${selected ? 'var(--ui-contrast-bg)' : 'var(--ui-surface)'};color:${selected ? 'var(--ui-contrast-ink)' : 'var(--ui-ink)'};border-color:${selected ? 'var(--ui-accent)' : 'var(--ui-border)'};box-shadow:var(--ui-shadow-card);">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <div class="text-[11px] uppercase tracking-wider font-semibold opacity-70">${esc(o.hardware_version || 'OLT GPON/EPON')}</div>
                <div class="text-base font-bold truncate mt-0.5">${esc(o.name)}</div>
                <div class="text-xs font-mono opacity-75 mt-0.5">${esc(o.ip || '—')}</div>
              </div>
              <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold shrink-0" style="background:${selected ? 'rgba(255,255,255,0.14)' : 'var(--ui-surface-soft)'};">ID #${esc(o.id)}</span>
            </div>
            <div class="grid grid-cols-3 gap-2 mt-4 pt-3 border-t text-xs" style="border-color:${selected ? 'rgba(255,255,255,0.12)' : 'var(--ui-border)'};">
              <div>
                <span class="block text-[10.5px] opacity-65">ONUs Online</span>
                <strong class="tabular-nums">${online} / ${oltOnus.length}</strong>
              </div>
              <div>
                <span class="block text-[10.5px] opacity-65">Temperatura</span>
                <strong class="tabular-nums">${esc(o.env_temp || '—')}</strong>
              </div>
              <div>
                <span class="block text-[10.5px] opacity-65">Alertas LOS</span>
                <strong class="tabular-nums ${los > 0 ? 'text-rose-400' : ''}">${los}</strong>
              </div>
            </div>
            ${o.uptime ? `<div class="mt-2.5 text-[11px] opacity-70 truncate"><i class="ri-time-line mr-1"></i>Uptime: ${esc(o.uptime)}</div>` : ''}
          </div>
        `;
      })
      .join('');

    let detailsHtml = '';
    if (state.selectedOltId) {
      const olt = state.olts.find((x) => String(x.id) === String(state.selectedOltId));
      const det = state.selectedOltDetails;
      if (!det) {
        detailsHtml = `<div class="rounded-[22px] p-6 border text-center text-xs" style="background:var(--ui-surface);border-color:var(--ui-border);color:var(--ui-ink-muted);"><i class="ri-loader-4-line animate-spin mr-1"></i>Cargando tarjetas y puertos PON de ${esc(olt?.name || 'OLT')}...</div>`;
      } else {
        const cardsHtml = det.cards.length
          ? `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              ${det.cards
                .map(
                  (c) => `
                  <div class="rounded-2xl p-3 border text-xs" style="background:var(--ui-surface-soft);border-color:var(--ui-border);">
                    <div class="flex items-center justify-between">
                      <strong style="color:var(--ui-ink);">Slot ${esc(c.slot)} · ${esc(c.type)}</strong>
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${String(c.status).toLowerCase().includes('normal') || String(c.status).toLowerCase().includes('ins') ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' : 'bg-amber-500/15 text-amber-600'}">${esc(c.status)}</span>
                    </div>
                    <div class="text-[11px] mt-1" style="color:var(--ui-ink-muted);">${esc(c.ports)} puertos · ${esc(c.role || c.real_type || 'Board')}</div>
                  </div>`
                )
                .join('')}
            </div>`
          : `<div class="text-xs" style="color:var(--ui-ink-muted);">Sin información de tarjetas reportada.</div>`;

        const portsHtml = det.ponPorts.length
          ? `<div class="overflow-x-auto">
              <table class="w-full text-left text-xs">
                <thead style="color:var(--ui-ink-muted);border-bottom:1px solid var(--ui-border);">
                  <tr>
                    <th class="py-2 pr-3 font-medium">Puerto PON</th>
                    <th class="py-2 pr-3 font-medium">Estado</th>
                    <th class="py-2 pr-3 font-medium">ONUs (Online/Total)</th>
                    <th class="py-2 pr-3 font-medium">Señal Promedio</th>
                    <th class="py-2 pr-3 font-medium">Tx Power</th>
                    <th class="py-2 font-medium">Descripción</th>
                  </tr>
                </thead>
                <tbody>
                  ${det.ponPorts
                    .map((p) => {
                      const up = String(p.operational_status || '').toLowerCase() === 'up';
                      return `
                        <tr class="border-b transition hover:opacity-90 cursor-pointer" style="border-color:var(--ui-border);" onclick="window.oltModule.filterByPort('${esc(olt?.name || '')}','${esc(p.board)}','${esc(p.pon_port)}')">
                          <td class="py-2.5 pr-3 font-mono font-semibold" style="color:var(--ui-ink);">${esc(p.pon_type)} ${esc(p.board)}/${esc(p.pon_port)}</td>
                          <td class="py-2.5 pr-3"><span class="px-2 py-0.5 rounded-full text-[10.5px] font-semibold ${up ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' : 'bg-rose-500/15 text-rose-600'}">${esc(p.operational_status)}</span></td>
                          <td class="py-2.5 pr-3 tabular-nums font-semibold" style="color:var(--ui-ink);">${p.online_onus_count} / ${p.onus_count}</td>
                          <td class="py-2.5 pr-3 tabular-nums" style="color:var(--ui-ink-secondary);">${esc(p.average_signal || '—')}</td>
                          <td class="py-2.5 pr-3 tabular-nums" style="color:var(--ui-ink-secondary);">${esc(p.tx_power || '—')}</td>
                          <td class="py-2.5 truncate max-w-[220px]" style="color:var(--ui-ink-muted);">${esc(p.description || '—')}</td>
                        </tr>`;
                    })
                    .join('')}
                </tbody>
              </table>
            </div>`
          : `<div class="text-xs" style="color:var(--ui-ink-muted);">Sin puertos PON reportados.</div>`;

        detailsHtml = `
          <div class="rounded-[24px] p-5 border space-y-4" style="background:var(--ui-surface);border-color:var(--ui-border);box-shadow:var(--ui-shadow-card);">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 class="text-base font-bold" style="color:var(--ui-ink);">Hardware y Puertos PON · ${esc(olt?.name || '')}</h3>
                <p class="text-xs" style="color:var(--ui-ink-muted);">Haz clic en cualquier puerto PON para ver sus ONUs en el inventario</p>
              </div>
              <span class="text-xs font-mono px-3 py-1 rounded-full" style="background:var(--ui-surface-soft);color:var(--ui-ink-secondary);">${det.vlans.length} VLANs configuradas</span>
            </div>
            <div class="space-y-2">
              <div class="text-xs font-semibold uppercase tracking-wider" style="color:var(--ui-ink-muted);">Tarjetas (Boards)</div>
              ${cardsHtml}
            </div>
            <div class="space-y-2">
              <div class="text-xs font-semibold uppercase tracking-wider" style="color:var(--ui-ink-muted);">Puertos PON (${det.ponPorts.length})</div>
              ${portsHtml}
            </div>
          </div>
        `;
      }
    }

    container.innerHTML = `
      <div class="space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">${oltCardsHtml}</div>
        ${detailsHtml}
      </div>
    `;
  }

  // =========================================================
  // 2. INVENTARIO GLOBAL DE ONUs
  // =========================================================
  function getFilteredOnus() {
    const f = state.filters;
    const q = f.search.trim().toLowerCase();
    return state.onus.filter((o) => {
      if (f.olt && String(o.oltName) !== f.olt && String(o.oltId) !== f.olt) return false;
      if (f.zone && String(o.zone) !== f.zone) return false;
      if (f.signal !== 'all' && o.signalQuality !== f.signal) return false;
      if (f.status !== 'all') {
        const st = String(o.status || '').toLowerCase();
        const isDis = String(o.adminStatus || '').toLowerCase() === 'disabled';
        if (f.status === 'online' && !st.includes('online')) return false;
        if (f.status === 'los' && !st.includes('los')) return false;
        if (f.status === 'power' && !st.includes('power')) return false;
        if (f.status === 'disabled' && !isDis) return false;
        if (f.status === 'offline' && (st.includes('online') || st.includes('los') || st.includes('power'))) return false;
      }
      if (q) {
        const hay = `${o.sn} ${o.externalId} ${o.name} ${o.oltName} ${o.board}/${o.port}:${o.onuId} ${o.zone} ${o.odb} ${o.customer?.fullName || ''} ${o.customer?.customerCode || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderOnusTab(container) {
    const filtered = getFilteredOnus();
    const totalPages = Math.max(1, Math.ceil(filtered.length / state.pageSize));
    if (state.page > totalPages) state.page = 1;
    const start = (state.page - 1) * state.pageSize;
    const slice = filtered.slice(start, start + state.pageSize);

    const uniqueOlts = Array.from(new Set(state.onus.map((o) => o.oltName).filter(Boolean)));
    const uniqueZones = Array.from(new Set(state.onus.map((o) => o.zone).filter((z) => z && z !== '—')));
    const selCount = state.selectedExternalIds.size;

    container.innerHTML = `
      <div class="rounded-[24px] p-5 border space-y-4" style="background:var(--ui-surface);border-color:var(--ui-border);box-shadow:var(--ui-shadow-card);">
        <!-- Filtros -->
        <div class="flex flex-wrap items-center gap-2">
          <div class="relative flex-1 min-w-[210px]">
            <i class="ri-search-line absolute left-3.5 top-1/2 -translate-y-1/2 text-sm" style="color:var(--ui-ink-muted);"></i>
            <input type="text" value="${esc(state.filters.search)}" oninput="window.oltModule.setFilter('search', this.value)" placeholder="Buscar SN, cliente, puerto (ej. 1/2), ODB…" class="w-full h-9 pl-9 pr-3 rounded-full border text-xs outline-none" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);" />
          </div>
          <select onchange="window.oltModule.setFilter('olt', this.value)" class="h-9 px-3 rounded-full border text-xs" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);">
            <option value="">Todas las OLTs</option>
            ${uniqueOlts.map((n) => `<option value="${esc(n)}" ${state.filters.olt === n ? 'selected' : ''}>${esc(n)}</option>`).join('')}
          </select>
          <select onchange="window.oltModule.setFilter('status', this.value)" class="h-9 px-3 rounded-full border text-xs" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);">
            <option value="all" ${state.filters.status === 'all' ? 'selected' : ''}>Todos los estados</option>
            <option value="online" ${state.filters.status === 'online' ? 'selected' : ''}>Online</option>
            <option value="los" ${state.filters.status === 'los' ? 'selected' : ''}>LOS (Fibra)</option>
            <option value="power" ${state.filters.status === 'power' ? 'selected' : ''}>Power Fail</option>
            <option value="disabled" ${state.filters.status === 'disabled' ? 'selected' : ''}>Suspendidas</option>
            <option value="offline" ${state.filters.status === 'offline' ? 'selected' : ''}>Otras Offline</option>
          </select>
          <select onchange="window.oltModule.setFilter('signal', this.value)" class="h-9 px-3 rounded-full border text-xs" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);">
            <option value="all" ${state.filters.signal === 'all' ? 'selected' : ''}>Toda señal óptica</option>
            <option value="optimal" ${state.filters.signal === 'optimal' ? 'selected' : ''}>Óptima</option>
            <option value="warning" ${state.filters.signal === 'warning' ? 'selected' : ''}>Advertencia</option>
            <option value="critical" ${state.filters.signal === 'critical' ? 'selected' : ''}>Crítica (&lt; -27.5 dBm)</option>
          </select>
          ${
            uniqueZones.length
              ? `<select onchange="window.oltModule.setFilter('zone', this.value)" class="h-9 px-3 rounded-full border text-xs" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);">
                  <option value="">Todas las zonas</option>
                  ${uniqueZones.map((z) => `<option value="${esc(z)}" ${state.filters.zone === z ? 'selected' : ''}>${esc(z)}</option>`).join('')}
                </select>`
              : ''
          }
        </div>

        <!-- Barra de acciones masivas -->
        ${
          selCount > 0
            ? `<div class="rounded-2xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs" style="background:var(--ui-highlight);border:1px solid var(--ui-accent);">
                <strong style="color:var(--ui-ink);">${selCount} ONUs seleccionadas</strong>
                <div class="flex flex-wrap gap-1.5">
                  <button type="button" onclick="window.oltModule.runBulk('reboot')" class="rounded-full px-3 py-1.5 font-semibold bg-amber-500/20 text-amber-700 dark:text-amber-300"><i class="ri-restart-line mr-1"></i>Reiniciar</button>
                  <button type="button" onclick="window.oltModule.runBulk('resync')" class="rounded-full px-3 py-1.5 font-semibold bg-sky-500/20 text-sky-700 dark:text-sky-300"><i class="ri-refresh-line mr-1"></i>Resync</button>
                  <button type="button" onclick="window.oltModule.runBulk('enable')" class="rounded-full px-3 py-1.5 font-semibold bg-emerald-500/20 text-emerald-700 dark:text-emerald-300"><i class="ri-wifi-line mr-1"></i>Habilitar</button>
                  <button type="button" onclick="window.oltModule.runBulk('disable')" class="rounded-full px-3 py-1.5 font-semibold bg-rose-500/20 text-rose-700 dark:text-rose-300"><i class="ri-wifi-off-line mr-1"></i>Suspender</button>
                  <button type="button" onclick="window.oltModule.clearSelection()" class="rounded-full px-3 py-1.5 font-medium" style="color:var(--ui-ink-muted);">Limpiar</button>
                </div>
              </div>`
            : ''
        }

        <!-- Tabla Responsive -->
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead style="color:var(--ui-ink-muted);border-bottom:1px solid var(--ui-border);">
              <tr>
                <th class="py-2.5 pr-2 w-7"><input type="checkbox" onchange="window.oltModule.toggleSelectPage(this.checked)" /></th>
                <th class="py-2.5 pr-3 font-medium">ONU / Cliente CRM</th>
                <th class="py-2.5 pr-3 font-medium">OLT & Puerto</th>
                <th class="py-2.5 pr-3 font-medium">Estado</th>
                <th class="py-2.5 pr-3 font-medium">Señal Rx</th>
                <th class="py-2.5 pr-3 font-medium">Zona / ODB</th>
                <th class="py-2.5 pr-3 font-medium">Plan / VLAN</th>
                <th class="py-2.5 text-right font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody>
              ${
                slice.length
                  ? slice
                      .map((o) => {
                        const checked = state.selectedExternalIds.has(o.externalId);
                        const isDis = String(o.adminStatus || '').toLowerCase() === 'disabled';
                        return `
                          <tr class="border-b transition hover:bg-black/[0.02] dark:hover:bg-white/[0.02]" style="border-color:var(--ui-border);">
                            <td class="py-3 pr-2"><input type="checkbox" ${checked ? 'checked' : ''} onchange="window.oltModule.toggleSelect('${esc(o.externalId)}', this.checked)" /></td>
                            <td class="py-3 pr-3">
                              <div class="font-semibold" style="color:var(--ui-ink);">${esc(o.name || o.sn)}</div>
                              <div class="flex flex-wrap items-center gap-1.5 mt-0.5">
                                <span class="font-mono text-[10.5px]" style="color:var(--ui-ink-muted);">${esc(o.sn)}</span>
                                ${
                                  o.customer
                                    ? `<button type="button" onclick="window.oltModule.openCustomer(${o.customer.id})" class="px-2 py-0.2 rounded-full text-[10px] font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 hover:underline"><i class="ri-user-line mr-0.5"></i>${esc(o.customer.fullName)}</button>`
                                    : `<span class="text-[10px] opacity-60" style="color:var(--ui-ink-muted);">Sin vincular</span>`
                                }
                              </div>
                            </td>
                            <td class="py-3 pr-3">
                              <div class="font-medium" style="color:var(--ui-ink);">${esc(o.oltName)}</div>
                              <div class="font-mono text-[10.5px]" style="color:var(--ui-ink-muted);">${esc(o.ponType)} ${esc(o.board)}/${esc(o.port)}:${esc(o.onuId)}</div>
                            </td>
                            <td class="py-3 pr-3">${statusBadge(o.status, o.adminStatus)}</td>
                            <td class="py-3 pr-3">${signalBadge(o.rxPower, o.signalQuality, o.signalLabel)}</td>
                            <td class="py-3 pr-3">
                              <div style="color:var(--ui-ink);">${esc(o.zone)}</div>
                              <div class="text-[10.5px]" style="color:var(--ui-ink-muted);">${esc(o.odb)}</div>
                            </td>
                            <td class="py-3 pr-3">
                              <div class="truncate max-w-[140px]" style="color:var(--ui-ink);">${esc(o.downloadProfile)}</div>
                              <div class="text-[10.5px] tabular-nums" style="color:var(--ui-ink-muted);">VLAN ${esc(o.wanVlan)} · ${esc(o.mode)}</div>
                            </td>
                            <td class="py-3 text-right whitespace-nowrap">
                              <div class="inline-flex items-center gap-1">
                                <button type="button" onclick="window.oltModule.openOnuDetail('${esc(o.externalId)}')" title="Ver diagnóstico completo" class="w-8 h-8 rounded-full inline-flex items-center justify-center transition" style="background:var(--ui-surface-soft);color:var(--ui-ink);"><i class="ri-eye-line"></i></button>
                                <button type="button" onclick="window.oltModule.runAction('${esc(o.externalId)}','reboot')" title="Reiniciar ONU" class="w-8 h-8 rounded-full inline-flex items-center justify-center bg-amber-500/15 text-amber-600 dark:text-amber-400"><i class="ri-restart-line"></i></button>
                                <button type="button" onclick="window.oltModule.runAction('${esc(o.externalId)}','${isDis ? 'enable' : 'disable'}')" title="${isDis ? 'Habilitar' : 'Suspender'}" class="w-8 h-8 rounded-full inline-flex items-center justify-center ${isDis ? 'bg-emerald-500/15 text-emerald-600' : 'bg-rose-500/15 text-rose-600'}"><i class="${isDis ? 'ri-wifi-line' : 'ri-wifi-off-line'}"></i></button>
                              </div>
                            </td>
                          </tr>`;
                      })
                      .join('')
                  : `<tr><td colspan="8" class="py-8 text-center text-xs" style="color:var(--ui-ink-muted);">No hay ONUs que coincidan con los filtros actuales.</td></tr>`
              }
            </tbody>
          </table>
        </div>

        <!-- Paginación -->
        <div class="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs" style="color:var(--ui-ink-muted);">
          <span>Mostrando ${slice.length} de ${filtered.length} ONUs</span>
          <div class="flex items-center gap-1.5">
            <button type="button" ${state.page <= 1 ? 'disabled' : ''} onclick="window.oltModule.setPage(${state.page - 1})" class="px-3 py-1.5 rounded-full border disabled:opacity-40" style="border-color:var(--ui-border);">Anterior</button>
            <span class="tabular-nums px-2">Página ${state.page} / ${totalPages}</span>
            <button type="button" ${state.page >= totalPages ? 'disabled' : ''} onclick="window.oltModule.setPage(${state.page + 1})" class="px-3 py-1.5 rounded-full border disabled:opacity-40" style="border-color:var(--ui-border);">Siguiente</button>
          </div>
        </div>
      </div>
    `;
  }

  // =========================================================
  // 3. ONUs SIN AUTORIZAR (APROVISIONAMIENTO)
  // =========================================================
  function renderUnconfiguredTab(container) {
    container.innerHTML = `
      <div class="rounded-[24px] p-5 border space-y-4" style="background:var(--ui-surface);border-color:var(--ui-border);box-shadow:var(--ui-shadow-card);">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="text-base font-bold" style="color:var(--ui-ink);">ONUs Detectadas Sin Autorizar (${state.unconfigured.length})</h3>
            <p class="text-xs" style="color:var(--ui-ink-muted);">Equipos conectados físicamente a la fibra esperando aprovisionamiento en la OLT</p>
          </div>
          <button type="button" onclick="window.oltModule.refreshUnconfigured()" class="rounded-full px-3.5 py-2 text-xs font-semibold border inline-flex items-center gap-1.5" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);">
            <i class="ri-radar-line"></i> Escanear OLTs
          </button>
        </div>

        ${
          state.unconfigured.length
            ? `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                ${state.unconfigured
                  .map(
                    (u, idx) => `
                    <div class="rounded-2xl p-4 border space-y-3" style="background:var(--ui-surface-soft);border-color:var(--ui-border);">
                      <div class="flex items-start justify-between gap-2">
                        <div>
                          <div class="text-[10.5px] font-semibold uppercase" style="color:var(--ui-accent);">${esc(u.pon_type.toUpperCase())} · OLT #${esc(u.olt_id)}</div>
                          <div class="font-mono text-sm font-bold mt-0.5" style="color:var(--ui-ink);">${esc(u.sn)}</div>
                          <div class="text-xs mt-0.5" style="color:var(--ui-ink-muted);">Puerto ${esc(u.board)}/${esc(u.port)} · Tipo: ${esc(u.onu_type_name || 'Auto')}</div>
                        </div>
                        <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/15 text-amber-600 dark:text-amber-400">Nueva</span>
                      </div>
                      <button type="button" onclick="window.oltModule.openAuthModal(${idx})" class="w-full rounded-full py-2 text-xs font-semibold transition active:scale-[0.98]" style="background:var(--ui-primary);color:#ffffff;">
                        <i class="ri-checkbox-circle-line mr-1"></i> Autorizar ONU
                      </button>
                    </div>`
                  )
                  .join('')}
              </div>`
            : `<div class="rounded-2xl p-8 text-center border border-dashed space-y-2" style="border-color:var(--ui-border-strong);">
                <i class="ri-check-double-line text-2xl text-emerald-500"></i>
                <div class="text-sm font-semibold" style="color:var(--ui-ink);">No hay ONUs pendientes de autorización</div>
                <p class="text-xs" style="color:var(--ui-ink-muted);">Cuando un técnico conecte una nueva ONU a una caja NAP, aparecerá aquí automáticamente.</p>
              </div>`
        }
      </div>
    `;
  }

  // =========================================================
  // 4. MONITOR DE FALLAS & ALERTAS (CORTE FIBRA + SEÑAL CRÍTICA)
  // =========================================================
  function renderAlertsTab(container) {
    const outages = state.alerts.ponOutages || [];
    const critical = state.alerts.criticalSignals || [];
    const warning = state.alerts.warningSignals || [];

    const outagesHtml = outages.length
      ? outages
          .map(
            (p, idx) => `
            <div class="rounded-2xl p-4 border space-y-3" style="background:var(--ui-surface-soft);border-color:${p.type === 'fiber_cut' ? 'rgba(225,29,72,0.4)' : 'rgba(217,119,6,0.4)'};">
              <div class="flex flex-wrap items-start justify-between gap-3">
                <div class="space-y-1">
                  <div class="flex items-center gap-2">
                    <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${p.type === 'fiber_cut' ? 'bg-rose-500/20 text-rose-600 dark:text-rose-400' : 'bg-amber-500/20 text-amber-700 dark:text-amber-400'}">${esc(p.label)}</span>
                    <span class="text-xs font-mono font-semibold" style="color:var(--ui-ink);">${esc(p.oltName)} · Puerto ${esc(p.board)}/${esc(p.port)}</span>
                  </div>
                  <div class="text-xs" style="color:var(--ui-ink-muted);">
                    ${p.losCount} en LOS · ${p.powerFailCount} Power Fail · ${p.onlineOnPort}/${p.totalOnPort} siguen online
                    ${p.zones.length ? ` · Zonas: ${esc(p.zones.join(', '))}` : ''}
                  </div>
                </div>
                <div class="flex items-center gap-2">
                  <button type="button" onclick="window.oltModule.openNotifyModal(${idx})" class="rounded-full px-4 py-2 text-xs font-semibold inline-flex items-center gap-1.5 transition active:scale-[0.97]" style="background:#16a34a;color:#ffffff;">
                    <i class="ri-whatsapp-line"></i> Avisar a ${p.notifiableCustomers} clientes
                  </button>
                </div>
              </div>
              <div class="flex flex-wrap gap-1.5">
                ${p.affectedOnus
                  .slice(0, 12)
                  .map(
                    (o) => `
                    <button type="button" onclick="window.oltModule.openOnuDetail('${esc(o.externalId)}')" class="px-2.5 py-1 rounded-full text-[11px] border inline-flex items-center gap-1" style="background:var(--ui-surface);border-color:var(--ui-border);color:var(--ui-ink);">
                      <span class="w-1.5 h-1.5 rounded-full ${String(o.status).toLowerCase().includes('los') ? 'bg-rose-500' : 'bg-amber-500'}"></span>
                      ${esc(o.customer?.fullName || o.name || o.sn)}
                    </button>`
                  )
                  .join('')}
                ${p.affectedOnus.length > 12 ? `<span class="px-2 py-1 text-[11px]" style="color:var(--ui-ink-muted);">+${p.affectedOnus.length - 12} más</span>` : ''}
              </div>
            </div>`
          )
          .join('')
      : `<div class="rounded-2xl p-6 text-center text-xs border border-dashed" style="border-color:var(--ui-border-strong);color:var(--ui-ink-muted);"><i class="ri-shield-check-line text-xl text-emerald-500 block mb-1"></i>No se detectan cortes masivos en puertos PON en este momento.</div>`;

    const signalRows = [...critical, ...warning].slice(0, 50);

    container.innerHTML = `
      <div class="space-y-5">
        <div class="rounded-[24px] p-5 border space-y-3" style="background:var(--ui-surface);border-color:var(--ui-border);box-shadow:var(--ui-shadow-card);">
          <div class="flex items-center justify-between gap-2">
            <div>
              <h3 class="text-base font-bold" style="color:var(--ui-ink);">Detección de Cortes Masivos por Puerto PON</h3>
              <p class="text-xs" style="color:var(--ui-ink-muted);">Agrupa automáticamente puertos con 2 o más ONUs en LOS o Power Fail para notificar a clientes por WhatsApp</p>
            </div>
          </div>
          <div class="space-y-3">${outagesHtml}</div>
        </div>

        <div class="rounded-[24px] p-5 border space-y-3" style="background:var(--ui-surface);border-color:var(--ui-border);box-shadow:var(--ui-shadow-card);">
          <div class="flex items-center justify-between gap-2">
            <div>
              <h3 class="text-base font-bold" style="color:var(--ui-ink);">ONUs con Atenuación / Señal Óptica Degradada</h3>
              <p class="text-xs" style="color:var(--ui-ink-muted);">${critical.length} críticas (&lt; -27.5 dBm) · ${warning.length} en advertencia (-25 a -27.5 dBm)</p>
            </div>
          </div>
          ${
            signalRows.length
              ? `<div class="overflow-x-auto">
                  <table class="w-full text-left text-xs">
                    <thead style="color:var(--ui-ink-muted);border-bottom:1px solid var(--ui-border);">
                      <tr>
                        <th class="py-2 pr-3 font-medium">ONU / Cliente</th>
                        <th class="py-2 pr-3 font-medium">Puerto</th>
                        <th class="py-2 pr-3 font-medium">Señal Rx</th>
                        <th class="py-2 pr-3 font-medium">Zona / ODB</th>
                        <th class="py-2 text-right font-medium">Acción</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${signalRows
                        .map(
                          (o) => `
                          <tr class="border-b" style="border-color:var(--ui-border);">
                            <td class="py-2.5 pr-3">
                              <div class="font-semibold" style="color:var(--ui-ink);">${esc(o.customer?.fullName || o.name || o.sn)}</div>
                              <div class="font-mono text-[10.5px]" style="color:var(--ui-ink-muted);">${esc(o.sn)}</div>
                            </td>
                            <td class="py-2.5 pr-3 font-mono">${esc(o.oltName)} ${esc(o.board)}/${esc(o.port)}:${esc(o.onuId)}</td>
                            <td class="py-2.5 pr-3">${signalBadge(o.rxPower, o.signalQuality, o.signalLabel)}</td>
                            <td class="py-2.5 pr-3">${esc(o.zone)} · ${esc(o.odb)}</td>
                            <td class="py-2.5 text-right">
                              <button type="button" onclick="window.oltModule.openOnuDetail('${esc(o.externalId)}')" class="rounded-full px-3 py-1 text-[11px] font-semibold" style="background:var(--ui-surface-soft);color:var(--ui-ink);">Revisar</button>
                            </td>
                          </tr>`
                        )
                        .join('')}
                    </tbody>
                  </table>
                </div>`
              : `<div class="text-xs py-4 text-center" style="color:var(--ui-ink-muted);">Todas las ONUs tienen potencia óptica dentro de rangos saludables.</div>`
          }
        </div>
      </div>
    `;
  }

  // =========================================================
  // 5. CATÁLOGOS SMARTOLT
  // =========================================================
  function renderCatalogsTab(container) {
    const c = state.catalogs;
    const block = (title, items, renderItem) => `
      <div class="rounded-[22px] p-4 border space-y-2.5" style="background:var(--ui-surface);border-color:var(--ui-border);box-shadow:var(--ui-shadow-card);">
        <div class="flex items-center justify-between">
          <h4 class="text-sm font-bold" style="color:var(--ui-ink);">${esc(title)}</h4>
          <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold tabular-nums" style="background:var(--ui-surface-soft);color:var(--ui-ink-secondary);">${items.length}</span>
        </div>
        <div class="max-h-60 overflow-y-auto space-y-1.5 pr-1">
          ${items.length ? items.map(renderItem).join('') : `<div class="text-xs" style="color:var(--ui-ink-muted);">Sin registros</div>`}
        </div>
      </div>
    `;

    container.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        ${block('Perfiles de Velocidad (Speed Profiles)', c.speedProfiles, (s) => `
          <div class="px-3 py-2 rounded-xl text-xs flex items-center justify-between" style="background:var(--ui-surface-soft);">
            <strong style="color:var(--ui-ink);">${esc(s.name)}</strong>
            <span class="text-[11px] tabular-nums" style="color:var(--ui-ink-muted);">${esc(s.direction || s.type || '')} ${esc(s.speed || '')}</span>
          </div>`)}
        ${block('Zonas de Cobertura', c.zones, (z) => `
          <div class="px-3 py-2 rounded-xl text-xs flex items-center justify-between" style="background:var(--ui-surface-soft);">
            <strong style="color:var(--ui-ink);">${esc(z.name)}</strong>
            <span class="text-[10.5px] font-mono" style="color:var(--ui-ink-muted);">#${esc(z.id)}</span>
          </div>`)}
        ${block('Splitters / Cajas ODB', c.odbs, (o) => `
          <div class="px-3 py-2 rounded-xl text-xs flex items-center justify-between" style="background:var(--ui-surface-soft);">
            <strong style="color:var(--ui-ink);">${esc(o.name)}</strong>
            <span class="text-[11px]" style="color:var(--ui-ink-muted);">${esc(o.zone_name || '')} ${o.nr_of_ports ? `· ${esc(o.nr_of_ports)}p` : ''}</span>
          </div>`)}
        ${block('Tipos de ONU', c.onuTypes, (t) => `
          <div class="px-3 py-2 rounded-xl text-xs flex items-center justify-between" style="background:var(--ui-surface-soft);">
            <strong style="color:var(--ui-ink);">${esc(t.name)}</strong>
            <span class="text-[10.5px] uppercase" style="color:var(--ui-ink-muted);">${esc(t.pon_type || '')}</span>
          </div>`)}
        ${block('Perfiles TR-069', c.tr069Profiles, (p) => `
          <div class="px-3 py-2 rounded-xl text-xs" style="background:var(--ui-surface-soft);color:var(--ui-ink);">${esc(p.name)}</div>`)}
      </div>
    `;
  }

  // =========================================================
  // MODAL DETALLE AVANZADO ONU
  // =========================================================
  async function openOnuDetail(externalId) {
    const modal = document.getElementById('olt-onu-modal');
    const body = document.getElementById('olt-onu-modal-body');
    const title = document.getElementById('olt-onu-modal-title');
    const sub = document.getElementById('olt-onu-modal-sub');
    if (!modal || !body) return;

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    if (title) title.textContent = `ONU ${externalId}`;
    if (sub) sub.textContent = 'Consultando telemetría en vivo desde SmartOLT...';
    body.innerHTML = `<div class="py-10 text-center text-xs" style="color:var(--ui-ink-muted);"><i class="ri-loader-4-line animate-spin text-xl block mb-2"></i>Obteniendo estado, señal y configuración...</div>`;

    try {
      const [lookupRes, advRes] = await Promise.all([
        api(`/api/smartolt/onu/lookup?externalId=${encodeURIComponent(externalId)}&force=1`),
        api(`/api/smartolt/onu/${encodeURIComponent(externalId)}/advanced`).catch(() => ({ fullStatus: '', runningConfig: '', macs: [] })),
      ]);

      const onu = lookupRes.onu;
      if (!onu) {
        body.innerHTML = `<div class="p-4 rounded-2xl bg-rose-500/10 text-rose-500 text-xs">No se encontró la ONU en SmartOLT.</div>`;
        return;
      }

      if (title) title.textContent = `${onu.name || onu.sn}`;
      if (sub) sub.textContent = `${onu.oltName} · ${onu.gponChannel} ${onu.board}/${onu.port}:${onu.onuId} · SN ${onu.sn}`;

      const isDis = String(onu.adminStatus || '').toLowerCase() === 'disabled';
      const ts = Date.now();
      const speedProfiles = state.catalogs.speedProfiles || [];
      const downOpts = speedProfiles.filter((s) => !String(s.direction || '').toLowerCase().includes('upload'));
      const upOpts = speedProfiles.filter((s) => !String(s.direction || '').toLowerCase().includes('download'));
      const customers = Array.isArray(window.currentCustomers) ? window.currentCustomers : [];
      const matchedSummary = state.onus.find((x) => x.externalId === onu.externalId);
      const linkedCustomer = matchedSummary?.customer || null;

      body.innerHTML = `
        <!-- Dark Contrast Hero -->
        <div class="rounded-2xl p-4 space-y-3" style="background:var(--ui-contrast-bg);color:var(--ui-contrast-ink);">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="text-[11px] opacity-70 uppercase tracking-wider">${esc(onu.gponChannel)} · ${esc(onu.onuType)}</div>
              <div class="text-sm font-mono font-bold mt-0.5">SN: ${esc(onu.sn)} · ExtID: ${esc(onu.externalId)}</div>
            </div>
            <div class="flex items-center gap-2">
              ${statusBadge(onu.status, onu.adminStatus)}
              ${onu.distance ? `<span class="text-[11px] opacity-75 tabular-nums">${esc(onu.distance)}</span>` : ''}
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div class="p-3 rounded-xl" style="background:rgba(255,255,255,0.06);">
              <div class="flex justify-between text-[11px] opacity-80"><span>ONU Rx 1490nm</span><span>${esc(onu.signalLabel)}</span></div>
              <div class="text-lg font-bold tabular-nums mt-0.5">${esc(onu.rxPower)}</div>
              <div class="h-1.5 rounded-full bg-white/10 mt-1.5 overflow-hidden"><div class="h-full bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-400" style="width:${sigPct(onu.rxPower)}%"></div></div>
            </div>
            <div class="p-3 rounded-xl" style="background:rgba(255,255,255,0.06);">
              <div class="flex justify-between text-[11px] opacity-80"><span>OLT Rx 1310nm</span><span>Retorno</span></div>
              <div class="text-lg font-bold tabular-nums mt-0.5">${esc(onu.txPower)}</div>
              <div class="h-1.5 rounded-full bg-white/10 mt-1.5 overflow-hidden"><div class="h-full bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-400" style="width:${sigPct(onu.txPower)}%"></div></div>
            </div>
          </div>

          <!-- Botones de Control Remoto -->
          <div class="flex flex-wrap gap-1.5 pt-1">
            <button type="button" onclick="window.oltModule.runAction('${esc(onu.externalId)}','reboot',true)" class="h-8 px-3 rounded-full bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-[11px] font-semibold inline-flex items-center gap-1"><i class="ri-restart-line"></i>Reboot</button>
            <button type="button" onclick="window.oltModule.runAction('${esc(onu.externalId)}','resync',true)" class="h-8 px-3 rounded-full bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 text-[11px] font-semibold inline-flex items-center gap-1"><i class="ri-refresh-line"></i>Resync</button>
            <button type="button" onclick="window.oltModule.runAction('${esc(onu.externalId)}','${isDis ? 'enable' : 'disable'}',true)" class="h-8 px-3 rounded-full ${isDis ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'} text-[11px] font-semibold inline-flex items-center gap-1"><i class="${isDis ? 'ri-wifi-line' : 'ri-wifi-off-line'}"></i>${isDis ? 'Habilitar' : 'Suspender'}</button>
            <button type="button" onclick="window.oltModule.toggleCatv('${esc(onu.externalId)}', ${String(onu.catvStatus).toLowerCase() !== 'enabled'})" class="h-8 px-3 rounded-full bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 text-[11px] font-semibold inline-flex items-center gap-1"><i class="ri-tv-line"></i>CATV: ${esc(onu.catvStatus)}</button>
            <button type="button" onclick="window.oltModule.runAction('${esc(onu.externalId)}','factory_reset',true)" class="h-8 px-3 rounded-full bg-white/10 hover:bg-white/20 text-slate-200 text-[11px] font-semibold inline-flex items-center gap-1"><i class="ri-eraser-line"></i>Factory Reset</button>
            <button type="button" onclick="window.oltModule.runAction('${esc(onu.externalId)}','delete',true)" class="h-8 px-3 rounded-full bg-rose-600/30 hover:bg-rose-600/50 text-rose-200 text-[11px] font-semibold inline-flex items-center gap-1 ml-auto"><i class="ri-delete-bin-line"></i>Desautorizar</button>
          </div>
        </div>

        <!-- Vincular / Ver Cliente CRM -->
        <div class="rounded-2xl p-3.5 border flex flex-wrap items-center justify-between gap-2 text-xs" style="background:var(--ui-surface-soft);border-color:var(--ui-border);">
          ${
            linkedCustomer
              ? `<div class="flex items-center gap-2">
                  <i class="ri-user-check-line text-emerald-500 text-base"></i>
                  <span>Vinculada a <strong>${esc(linkedCustomer.fullName)}</strong> (${esc(linkedCustomer.customerCode)})</span>
                </div>
                <button type="button" onclick="window.oltModule.closeOnuModal(); window.oltModule.openCustomer(${linkedCustomer.id});" class="rounded-full px-3.5 py-1.5 text-[11px] font-semibold" style="background:var(--ui-primary);color:#ffffff;">Abrir Ficha 360°</button>`
              : `<div class="flex flex-wrap items-center gap-2 w-full">
                  <span style="color:var(--ui-ink-muted);">Vincular esta ONU a un cliente CRM:</span>
                  <select id="olt-link-cust-select" class="h-8 px-3 rounded-full border text-xs flex-1 min-w-[180px]" style="background:var(--ui-surface);border-color:var(--ui-border);color:var(--ui-ink);">
                    <option value="">Seleccionar cliente…</option>
                    ${customers.slice(0, 300).map((c) => `<option value="${c.id}">${esc(c.fullName)} (${esc(c.customerCode || c.identification || '')})</option>`).join('')}
                  </select>
                  <button type="button" onclick="window.oltModule.linkOnuToCustomer('${esc(onu.sn || onu.externalId)}')" class="rounded-full px-3.5 py-1.5 text-[11px] font-semibold" style="background:var(--ui-primary);color:#ffffff;">Vincular SN</button>
                </div>`
          }
        </div>

        <!-- Cambiar Speed Profile en la OLT -->
        <div class="rounded-2xl p-4 border space-y-2.5" style="background:var(--ui-surface-soft);border-color:var(--ui-border);">
          <div class="text-xs font-bold" style="color:var(--ui-ink);">Perfiles de Velocidad (Actual: ↓ ${esc(onu.downloadProfile)} / ↑ ${esc(onu.uploadProfile)})</div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <select id="olt-sp-down" class="h-9 px-3 rounded-xl border text-xs" style="background:var(--ui-surface);border-color:var(--ui-border);color:var(--ui-ink);">
              <option value="${esc(onu.downloadProfile)}">Download: ${esc(onu.downloadProfile)}</option>
              ${downOpts.map((p) => `<option value="${esc(p.name)}">${esc(p.name)}</option>`).join('')}
            </select>
            <select id="olt-sp-up" class="h-9 px-3 rounded-xl border text-xs" style="background:var(--ui-surface);border-color:var(--ui-border);color:var(--ui-ink);">
              <option value="${esc(onu.uploadProfile)}">Upload: ${esc(onu.uploadProfile)}</option>
              ${upOpts.map((p) => `<option value="${esc(p.name)}">${esc(p.name)}</option>`).join('')}
            </select>
            <button type="button" onclick="window.oltModule.applySpeedProfile('${esc(onu.externalId)}')" class="h-9 rounded-full text-xs font-semibold" style="background:var(--ui-primary);color:#ffffff;">Aplicar Perfil en OLT</button>
          </div>
        </div>

        <!-- Puertos Ethernet (LAN) con control On/Off -->
        ${
          Array.isArray(onu.ethernetPorts) && onu.ethernetPorts.length
            ? `<div class="rounded-2xl p-4 border space-y-2.5" style="background:var(--ui-surface-soft);border-color:var(--ui-border);">
                <div class="text-xs font-bold" style="color:var(--ui-ink);">Puertos Ethernet LAN</div>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  ${onu.ethernetPorts
                    .map((ep) => {
                      const pName = ep.port || ep.name || 'eth_0/1';
                      const enabled = String(ep.admin_state || '').toLowerCase() === 'enabled';
                      return `
                        <div class="p-2.5 rounded-xl border text-xs flex flex-col justify-between gap-2" style="background:var(--ui-surface);border-color:var(--ui-border);">
                          <div>
                            <strong class="font-mono block" style="color:var(--ui-ink);">${esc(pName)}</strong>
                            <span class="text-[10.5px] ${enabled ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'}">${esc(ep.admin_state || 'Enabled')} · ${esc(ep.mode || 'LAN')}</span>
                          </div>
                          <button type="button" onclick="window.oltModule.toggleEthPort('${esc(onu.externalId)}','${esc(pName)}',${!enabled})" class="rounded-full py-1 text-[10.5px] font-semibold ${enabled ? 'bg-rose-500/15 text-rose-600' : 'bg-emerald-500/15 text-emerald-600'}">${enabled ? 'Apagar' : 'Encender'}</button>
                        </div>`;
                    })
                    .join('')}
                </div>
              </div>`
            : ''
        }

        <!-- Gráficos Tráfico & Señal -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="p-3 rounded-2xl border space-y-2" style="background:var(--ui-surface-soft);border-color:var(--ui-border);">
            <div class="flex items-center justify-between">
              <span class="text-xs font-semibold" style="color:var(--ui-ink);">Tráfico ONU</span>
              <select onchange="document.getElementById('olt-modal-traffic-img').src='/api/smartolt/onu/${encodeURIComponent(onu.externalId)}/graph/traffic?period='+this.value+'&_='+Date.now()" class="text-[11px] px-2 py-0.5 rounded-full border" style="background:var(--ui-surface);border-color:var(--ui-border);color:var(--ui-ink);">
                <option value="hourly">1 hora</option>
                <option value="daily">24 horas</option>
                <option value="weekly">7 días</option>
                <option value="monthly">30 días</option>
              </select>
            </div>
            <img id="olt-modal-traffic-img" src="/api/smartolt/onu/${encodeURIComponent(onu.externalId)}/graph/traffic?period=hourly&_=${ts}" class="w-full rounded-xl bg-slate-950 min-h-[120px] object-contain" onerror="this.parentElement.style.display='none'" />
          </div>
          <div class="p-3 rounded-2xl border space-y-2" style="background:var(--ui-surface-soft);border-color:var(--ui-border);">
            <span class="text-xs font-semibold block" style="color:var(--ui-ink);">Historial de Señal Óptica</span>
            <img src="/api/smartolt/onu/${encodeURIComponent(onu.externalId)}/graph/signal?_=${ts}" class="w-full rounded-xl bg-slate-950 min-h-[120px] object-contain" onerror="this.parentElement.style.display='none'" />
          </div>
        </div>

        <!-- MACs & CLI Full Status / Running Config -->
        ${
          advRes.macs?.length || advRes.fullStatus || advRes.runningConfig
            ? `<div class="rounded-2xl p-4 border space-y-3" style="background:var(--ui-surface-soft);border-color:var(--ui-border);">
                <div class="text-xs font-bold" style="color:var(--ui-ink);">Diagnóstico CLI & MACs Aprendidas</div>
                ${
                  advRes.macs?.length
                    ? `<div class="flex flex-wrap gap-1.5">${advRes.macs.map((m) => `<span class="px-2.5 py-0.5 rounded-full font-mono text-[11px]" style="background:var(--ui-surface);border:1px solid var(--ui-border);color:var(--ui-ink);">${esc(m)}</span>`).join('')}</div>`
                    : ''
                }
                ${
                  advRes.fullStatus
                    ? `<details class="text-xs"><summary class="cursor-pointer font-semibold" style="color:var(--ui-ink-secondary);">Ver Full Status Info (OLT CLI)</summary><pre class="mt-2 p-3 rounded-xl bg-slate-950 text-emerald-300 text-[11px] overflow-x-auto max-h-56">${esc(advRes.fullStatus)}</pre></details>`
                    : ''
                }
                ${
                  advRes.runningConfig
                    ? `<details class="text-xs"><summary class="cursor-pointer font-semibold" style="color:var(--ui-ink-secondary);">Ver Running Config</summary><pre class="mt-2 p-3 rounded-xl bg-slate-950 text-sky-300 text-[11px] overflow-x-auto max-h-56">${esc(advRes.runningConfig)}</pre></details>`
                    : ''
                }
              </div>`
            : ''
        }
      `;
    } catch (err) {
      body.innerHTML = `<div class="p-4 rounded-2xl bg-rose-500/10 text-rose-500 text-xs">${esc(err.message)}</div>`;
    }
  }

  function closeOnuModal() {
    const modal = document.getElementById('olt-onu-modal');
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
  }

  // =========================================================
  // MODAL AUTORIZAR ONU
  // =========================================================
  function openAuthModal(idx) {
    const u = state.unconfigured[idx];
    const modal = document.getElementById('olt-auth-modal');
    const body = document.getElementById('olt-auth-modal-body');
    if (!u || !modal || !body) return;

    const c = state.catalogs;
    const customers = Array.isArray(window.currentCustomers) ? window.currentCustomers : [];

    body.innerHTML = `
      <form id="olt-auth-form" class="space-y-3 text-xs">
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 rounded-2xl" style="background:var(--ui-surface-soft);">
          <div><span class="block text-[10.5px]" style="color:var(--ui-ink-muted);">OLT ID</span><strong class="font-mono">${esc(u.olt_id)}</strong></div>
          <div><span class="block text-[10.5px]" style="color:var(--ui-ink-muted);">Puerto PON</span><strong class="font-mono">${esc(u.board)}/${esc(u.port)}</strong></div>
          <div><span class="block text-[10.5px]" style="color:var(--ui-ink-muted);">Tipo</span><strong class="uppercase">${esc(u.pon_type)}</strong></div>
          <div><span class="block text-[10.5px]" style="color:var(--ui-ink-muted);">Serial SN</span><strong class="font-mono">${esc(u.sn)}</strong></div>
        </div>
        <input type="hidden" name="olt_id" value="${esc(u.olt_id)}" />
        <input type="hidden" name="pon_type" value="${esc(u.pon_type)}" />
        <input type="hidden" name="board" value="${esc(u.board)}" />
        <input type="hidden" name="port" value="${esc(u.port)}" />
        <input type="hidden" name="sn" value="${esc(u.sn)}" />

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-[11px] font-semibold mb-1" style="color:var(--ui-ink-secondary);">Vincular Cliente CRM (Opcional)</label>
            <select name="customerId" onchange="const opt=this.options[this.selectedIndex]; if(opt.dataset.name){const f=document.getElementById('olt-auth-form'); f.name.value=opt.dataset.name; if(opt.dataset.addr) f.address_or_comment.value=opt.dataset.addr;}" class="w-full h-9 px-3 rounded-xl border" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);">
              <option value="">— Sin vincular —</option>
              ${customers.slice(0, 400).map((cu) => `<option value="${cu.id}" data-name="${esc(cu.fullName)}" data-addr="${esc(cu.address || '')}">${esc(cu.fullName)} (${esc(cu.customerCode || '')})</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-[11px] font-semibold mb-1" style="color:var(--ui-ink-secondary);">Nombre en OLT *</label>
            <input type="text" name="name" required placeholder="Nombre del cliente" class="w-full h-9 px-3 rounded-xl border" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);" />
          </div>
          <div>
            <label class="block text-[11px] font-semibold mb-1" style="color:var(--ui-ink-secondary);">Tipo de ONU *</label>
            <select name="onu_type" required class="w-full h-9 px-3 rounded-xl border" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);">
              ${u.onu_type_name ? `<option value="${esc(u.onu_type_name)}">${esc(u.onu_type_name)} (Detectado)</option>` : ''}
              ${c.onuTypes.map((t) => `<option value="${esc(t.name)}">${esc(t.name)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-[11px] font-semibold mb-1" style="color:var(--ui-ink-secondary);">Modo ONU *</label>
            <select name="onu_mode" class="w-full h-9 px-3 rounded-xl border" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);">
              <option value="Routing">Routing</option>
              <option value="Bridging">Bridging</option>
            </select>
          </div>
          <div>
            <label class="block text-[11px] font-semibold mb-1" style="color:var(--ui-ink-secondary);">VLAN *</label>
            <input type="text" name="vlan" required placeholder="Ej. 100" class="w-full h-9 px-3 rounded-xl border" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);" />
          </div>
          <div>
            <label class="block text-[11px] font-semibold mb-1" style="color:var(--ui-ink-secondary);">Zona *</label>
            <select name="zone" required class="w-full h-9 px-3 rounded-xl border" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);">
              <option value="">Seleccionar zona…</option>
              ${c.zones.map((z) => `<option value="${esc(z.name)}">${esc(z.name)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-[11px] font-semibold mb-1" style="color:var(--ui-ink-secondary);">Splitter / ODB</label>
            <select name="odb" class="w-full h-9 px-3 rounded-xl border" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);">
              <option value="">Opcional…</option>
              ${c.odbs.map((o) => `<option value="${esc(o.name)}">${esc(o.name)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-[11px] font-semibold mb-1" style="color:var(--ui-ink-secondary);">Dirección / Comentario</label>
            <input type="text" name="address_or_comment" placeholder="Referencia de instalación" class="w-full h-9 px-3 rounded-xl border" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);" />
          </div>
          <div>
            <label class="block text-[11px] font-semibold mb-1" style="color:var(--ui-ink-secondary);">Perfil Download</label>
            <select name="download_speed_profile_name" class="w-full h-9 px-3 rounded-xl border" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);">
              <option value="">Por defecto SmartOLT</option>
              ${c.speedProfiles.map((p) => `<option value="${esc(p.name)}">${esc(p.name)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-[11px] font-semibold mb-1" style="color:var(--ui-ink-secondary);">Perfil Upload</label>
            <select name="upload_speed_profile_name" class="w-full h-9 px-3 rounded-xl border" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);">
              <option value="">Por defecto SmartOLT</option>
              ${c.speedProfiles.map((p) => `<option value="${esc(p.name)}">${esc(p.name)}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="flex justify-end gap-2 pt-3 border-t" style="border-color:var(--ui-border);">
          <button type="button" onclick="window.oltModule.closeAuthModal()" class="rounded-full px-4 py-2 font-semibold border" style="border-color:var(--ui-border-strong);color:var(--ui-ink);">Cancelar</button>
          <button type="submit" id="olt-auth-submit-btn" class="rounded-full px-5 py-2 font-semibold" style="background:var(--ui-primary);color:#ffffff;">Autorizar en OLT</button>
        </div>
      </form>
    `;

    const form = document.getElementById('olt-auth-form');
    form?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const btn = document.getElementById('olt-auth-submit-btn');
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Autorizando…';
      }
      try {
        const fd = new FormData(form);
        const payload = Object.fromEntries(fd.entries());
        const res = await api('/api/smartolt/authorize', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        toast(res.message || 'ONU autorizada correctamente.', 'success');
        closeAuthModal();
        await load(true);
      } catch (err) {
        toast(err.message, 'error');
        if (btn) {
          btn.disabled = false;
          btn.textContent = 'Autorizar en OLT';
        }
      }
    });

    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  function closeAuthModal() {
    const modal = document.getElementById('olt-auth-modal');
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
  }

  // =========================================================
  // MODAL AVISO MASIVO WHATSAPP (PUENTE OLT -> MENSAJES)
  // =========================================================
  function openNotifyModal(outageIdx) {
    const outage = (state.alerts.ponOutages || [])[outageIdx];
    const modal = document.getElementById('olt-notify-modal');
    const body = document.getElementById('olt-notify-modal-body');
    const sub = document.getElementById('olt-notify-modal-sub');
    if (!outage || !modal || !body) return;

    const notifiable = outage.affectedOnus.filter((x) => x.customer && x.customer.phone);
    if (sub) sub.textContent = `${outage.oltName} · Puerto ${outage.board}/${outage.port} · ${notifiable.length} clientes con teléfono`;

    const defaultMsg =
      outage.type === 'fiber_cut'
        ? `Estimado(a) *{cliente}*,\n\nHemos detectado una interrupción de fibra óptica en su sector (${outage.zones.join(', ') || 'zona de red'}). Nuestro equipo técnico ya se encuentra trabajando para restablecer el servicio lo antes posible.\n\nAgradecemos su comprensión.`
        : `Estimado(a) *{cliente}*,\n\nDetectamos una interrupción de suministro eléctrico en su sector que afecta la conexión de su equipo de internet. Una vez restablecida la energía eléctrica, su servicio volverá automáticamente.`;

    body.innerHTML = `
      <div class="space-y-3 text-xs">
        <div class="p-3 rounded-2xl border max-h-40 overflow-y-auto space-y-1.5" style="background:var(--ui-surface-soft);border-color:var(--ui-border);">
          <div class="font-semibold mb-1" style="color:var(--ui-ink);">Destinatarios (${notifiable.length}):</div>
          ${
            notifiable.length
              ? notifiable
                  .map(
                    (o) => `
                    <label class="flex items-center justify-between gap-2 py-0.5">
                      <span class="inline-flex items-center gap-2">
                        <input type="checkbox" class="js-olt-notify-chk" value="${o.customer.id}" checked />
                        <span style="color:var(--ui-ink);">${esc(o.customer.fullName)}</span>
                      </span>
                      <span class="font-mono text-[11px]" style="color:var(--ui-ink-muted);">${esc(o.customer.phone)}</span>
                    </label>`
                  )
                  .join('')
              : `<div style="color:var(--ui-ink-muted);">No hay clientes vinculados con teléfono registrado en este puerto.</div>`
          }
        </div>
        <div>
          <label class="block text-[11px] font-semibold mb-1" style="color:var(--ui-ink-secondary);">Mensaje WhatsApp (usa {cliente} para personalizar)</label>
          <textarea id="olt-notify-msg" rows="5" class="w-full p-3 rounded-2xl border text-xs" style="background:var(--ui-surface-soft);border-color:var(--ui-border);color:var(--ui-ink);">${esc(defaultMsg)}</textarea>
        </div>
        <div class="flex justify-end gap-2 pt-2 border-t" style="border-color:var(--ui-border);">
          <button type="button" onclick="window.oltModule.closeNotifyModal()" class="rounded-full px-4 py-2 font-semibold border" style="border-color:var(--ui-border-strong);color:var(--ui-ink);">Cancelar</button>
          <button type="button" id="olt-notify-send-btn" ${notifiable.length === 0 ? 'disabled' : ''} onclick="window.oltModule.sendMassNotify()" class="rounded-full px-5 py-2 font-semibold disabled:opacity-40" style="background:#16a34a;color:#ffffff;">
            <i class="ri-whatsapp-line mr-1"></i> Enviar Avisos
          </button>
        </div>
      </div>
    `;

    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  function closeNotifyModal() {
    const modal = document.getElementById('olt-notify-modal');
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
  }

  async function sendMassNotify() {
    const chks = Array.from(document.querySelectorAll('.js-olt-notify-chk:checked'));
    const customerIds = chks.map((c) => Number(c.value)).filter(Boolean);
    const message = document.getElementById('olt-notify-msg')?.value?.trim() || '';
    if (!customerIds.length || !message) {
      toast('Selecciona al menos un cliente y escribe el mensaje.', 'warning');
      return;
    }
    const btn = document.getElementById('olt-notify-send-btn');
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Enviando…';
    }
    try {
      const res = await api('/api/smartolt/alerts/notify-outage', {
        method: 'POST',
        body: JSON.stringify({ customerIds, message }),
      });
      toast(`Avisos enviados: ${res.sent} exitosos${res.failed ? `, ${res.failed} fallidos` : ''}.`, res.sent > 0 ? 'success' : 'warning');
      closeNotifyModal();
    } catch (err) {
      toast(err.message, 'error');
      if (btn) {
        btn.disabled = false;
        btn.textContent = 'Enviar Avisos';
      }
    }
  }

  // =========================================================
  // ACCIONES Y CARGA DE DATOS
  // =========================================================
  function ensureAutoSync() {
    if (state.autoSyncTimer) return;
    state.autoSyncTimer = setInterval(() => {
      const tab = document.getElementById('tab-olt');
      if (!tab || tab.classList.contains('hidden')) return;
      if (document.hidden || state.loading) return;
      // Respetar TTLs del servidor (sin force=1) para evitar HTTP 429 de SmartOLT
      void load(false, true);
    }, 180_000);
  }

  async function load(force = false, silent = false) {
    if (state.loading) return;
    state.loading = true;
    ensureAutoSync();
    const root = document.getElementById('olt-module-root');
    if (!silent && root && !state.onus.length && !state.olts.length) {
      root.innerHTML = `<div class="py-16 text-center text-xs" style="color:var(--ui-ink-muted);"><i class="ri-loader-4-line animate-spin text-2xl block mb-2"></i>Conectando con SmartOLT y cargando telemetría de red…</div>`;
    }
    try {
      const q = force ? '?force=1' : '';
      // Cargar primero OLTs y ONUs (evita saturar SmartOLT con conexiones simultáneas)
      const [oltsRes, onusRes] = await Promise.all([
        api(`/api/smartolt/olts${q}`),
        api(`/api/smartolt/onus${q}`),
      ]);

      if (!oltsRes.enabled && !onusRes.enabled) {
        state.enabled = false;
        state.loading = false;
        renderNotConfigured();
        return;
      }

      // Si hubo degradación transitoria pero ya tenemos datos previos, conservarlos y avisar suavemente
      const warnings = [oltsRes.warning, onusRes.warning].filter(Boolean);
      if (!oltsRes.degraded && Array.isArray(oltsRes.olts)) {
        state.olts = oltsRes.olts;
      }
      if (!onusRes.degraded && Array.isArray(onusRes.onus)) {
        state.onus = onusRes.onus;
        state.stats = onusRes.stats || state.stats;
      }
      if (onusRes.lastSyncedAt || oltsRes.lastSyncedAt) {
        state.lastSyncedAt = onusRes.lastSyncedAt || oltsRes.lastSyncedAt;
      }

      // Luego cargar alertas (reutiliza caché de ONUs), sin autorizar y catálogos
      const [alertsRes, unconfRes, catRes] = await Promise.all([
        api('/api/smartolt/alerts').catch(() => ({ enabled: true, degraded: true, ponOutages: [], criticalSignals: [], warningSignals: [], summary: {} })),
        api(`/api/smartolt/unconfigured${q}`).catch(() => ({ enabled: true, degraded: true, onus: [] })),
        api('/api/smartolt/catalogs').catch(() => ({ degraded: true, catalogs: state.catalogs })),
      ]);

      state.enabled = true;
      state.lastError = warnings.length ? warnings[0] : '';
      if (!unconfRes.degraded && Array.isArray(unconfRes.onus)) {
        state.unconfigured = unconfRes.onus;
      }
      if (!alertsRes.degraded) {
        state.alerts = alertsRes;
      }
      if (!catRes.degraded && catRes.catalogs) {
        state.catalogs = catRes.catalogs;
      }

      // Actualizar badge lateral si hay alertas
      const navBadge = document.getElementById('nav-olt-badge');
      const alertCount = (state.alerts.summary?.outagesCount || 0) + state.unconfigured.length;
      if (navBadge) {
        if (alertCount > 0) {
          navBadge.textContent = String(alertCount);
          navBadge.classList.remove('hidden');
        } else {
          navBadge.classList.add('hidden');
        }
      }

      if (!state.selectedOltId && state.olts.length) {
        state.selectedOltId = state.olts[0].id;
        void loadOltDetails(state.selectedOltId);
      }
      state.loading = false;
      renderShell();
    } catch (err) {
      state.loading = false;
      state.lastError = err.message || 'Error consultando API SmartOLT';
      if (!silent) toast(`Error cargando SmartOLT: ${err.message}`, 'error');
      renderShell();
    }
  }

  async function loadOltDetails(oltId) {
    state.selectedOltId = oltId;
    state.selectedOltDetails = null;
    if (state.subtab === 'overview') renderSubtabBody();
    try {
      const res = await api(`/api/smartolt/olts/${encodeURIComponent(oltId)}/details`);
      state.selectedOltDetails = { cards: res.cards || [], ponPorts: res.ponPorts || [], vlans: res.vlans || [] };
      if (state.subtab === 'overview') renderSubtabBody();
    } catch {
      state.selectedOltDetails = { cards: [], ponPorts: [], vlans: [] };
      if (state.subtab === 'overview') renderSubtabBody();
    }
  }

  async function runAction(externalId, action, reloadModal = false) {
    if (action === 'disable' && !window.confirm('¿Suspender el servicio de esta ONU en SmartOLT?')) return;
    if (action === 'factory_reset' && !window.confirm('¿Restaurar a valores de fábrica esta ONU? El cliente perderá su configuración Wi-Fi.')) return;
    if (action === 'delete' && !window.confirm('¿Desautorizar y eliminar permanentemente esta ONU de la OLT?')) return;

    try {
      const res = await api(`/api/smartolt/onu/${encodeURIComponent(externalId)}/${action}`, { method: 'POST' });
      toast(res.message || 'Comando ejecutado.', 'success');
      if (action === 'delete') {
        closeOnuModal();
        await load(true);
      } else if (reloadModal) {
        setTimeout(() => void openOnuDetail(externalId), 1200);
      }
    } catch (err) {
      toast(err.message, 'error');
    }
  }

  async function toggleCatv(externalId, enable) {
    try {
      const res = await api(`/api/smartolt/onu/${encodeURIComponent(externalId)}/catv`, {
        method: 'POST',
        body: JSON.stringify({ enable }),
      });
      toast(res.message, 'success');
      setTimeout(() => void openOnuDetail(externalId), 800);
    } catch (err) {
      toast(err.message, 'error');
    }
  }

  async function toggleEthPort(externalId, port, enable) {
    try {
      const res = await api(`/api/smartolt/onu/${encodeURIComponent(externalId)}/ethernet-port`, {
        method: 'POST',
        body: JSON.stringify({ port, enable }),
      });
      toast(res.message, 'success');
      setTimeout(() => void openOnuDetail(externalId), 800);
    } catch (err) {
      toast(err.message, 'error');
    }
  }

  async function applySpeedProfile(externalId) {
    const downloadProfile = document.getElementById('olt-sp-down')?.value || '';
    const uploadProfile = document.getElementById('olt-sp-up')?.value || '';
    try {
      const res = await api(`/api/smartolt/onu/${encodeURIComponent(externalId)}/speed-profiles`, {
        method: 'POST',
        body: JSON.stringify({ downloadProfile, uploadProfile }),
      });
      toast(res.message, 'success');
      setTimeout(() => void openOnuDetail(externalId), 1000);
    } catch (err) {
      toast(err.message, 'error');
    }
  }

  async function linkOnuToCustomer(serial) {
    const custId = document.getElementById('olt-link-cust-select')?.value;
    if (!custId) {
      toast('Selecciona un cliente para vincular.', 'warning');
      return;
    }
    try {
      const res = await api(`/api/smartolt/customer/${encodeURIComponent(custId)}/link-onu`, {
        method: 'POST',
        body: JSON.stringify({ serial }),
      });
      toast(res.message || 'ONU vinculada al cliente.', 'success');
      if (typeof window.fetchCustomers === 'function') await window.fetchCustomers();
      await load(false);
      await openOnuDetail(serial);
    } catch (err) {
      toast(err.message, 'error');
    }
  }

  async function runBulk(action) {
    const ids = Array.from(state.selectedExternalIds);
    if (!ids.length) return;
    if (!window.confirm(`¿Ejecutar "${action}" sobre ${ids.length} ONUs seleccionadas?`)) return;
    try {
      const res = await api('/api/smartolt/onus/bulk-action', {
        method: 'POST',
        body: JSON.stringify({ externalIds: ids, action }),
      });
      toast(res.message, 'success');
      state.selectedExternalIds.clear();
      await load(true);
    } catch (err) {
      toast(err.message, 'error');
    }
  }

  window.oltModule = {
    load,
    openSubtab(tab) {
      state.subtab = tab;
      renderShell();
    },
    selectOlt(oltId) {
      void loadOltDetails(oltId);
    },
    filterByPort(oltName, board, port) {
      state.filters.olt = oltName;
      state.filters.search = `${board}/${port}`;
      state.filters.status = 'all';
      state.filters.signal = 'all';
      state.subtab = 'onus';
      state.page = 1;
      renderShell();
    },
    quickFilter(status) {
      state.filters.status = status;
      state.filters.signal = 'all';
      state.subtab = 'onus';
      state.page = 1;
      renderShell();
    },
    quickFilterSignal(signal) {
      state.filters.signal = signal;
      state.filters.status = 'all';
      state.subtab = 'onus';
      state.page = 1;
      renderShell();
    },
    setFilter(key, val) {
      state.filters[key] = val;
      state.page = 1;
      renderSubtabBody();
    },
    setPage(p) {
      state.page = Math.max(1, p);
      renderSubtabBody();
    },
    toggleSelect(extId, checked) {
      if (checked) state.selectedExternalIds.add(extId);
      else state.selectedExternalIds.delete(extId);
      renderSubtabBody();
    },
    toggleSelectPage(checked) {
      const filtered = getFilteredOnus();
      const start = (state.page - 1) * state.pageSize;
      filtered.slice(start, start + state.pageSize).forEach((o) => {
        if (checked) state.selectedExternalIds.add(o.externalId);
        else state.selectedExternalIds.delete(o.externalId);
      });
      renderSubtabBody();
    },
    clearSelection() {
      state.selectedExternalIds.clear();
      renderSubtabBody();
    },
    async refreshUnconfigured() {
      try {
        const r = await api('/api/smartolt/unconfigured');
        state.unconfigured = r.onus || [];
        toast(`Escaneo completado: ${state.unconfigured.length} ONUs sin autorizar.`, 'info');
        renderShell();
      } catch (err) {
        toast(err.message, 'error');
      }
    },
    openOnuDetail,
    closeOnuModal,
    openAuthModal,
    closeAuthModal,
    openNotifyModal,
    closeNotifyModal,
    sendMassNotify,
    runAction,
    toggleCatv,
    toggleEthPort,
    applySpeedProfile,
    linkOnuToCustomer,
    runBulk,
    openCustomer(customerId) {
      if (typeof window.switchTab === 'function') window.switchTab('customers');
      setTimeout(() => {
        if (typeof window.openCustomer360 === 'function') {
          window.openCustomer360(customerId);
        } else if (typeof window.viewCustomerDetails === 'function') {
          window.viewCustomerDetails(customerId);
        }
      }, 180);
    },
  };
})();
