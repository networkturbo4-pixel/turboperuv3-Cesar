/**
 * Módulo de Expansión de Red & Obras (Preórdenes -> Ejecución -> Evidencias -> Liquidación)
 * Integrado en /operaciones (public/operaciones.html)
 */
(function () {
  const STATUS_META = {
    preorder: { label: 'Preorden', cls: 'bg-amber-500/15 text-amber-400 border-amber-500/30' },
    approved: { label: 'Aprobada', cls: 'bg-sky-500/15 text-sky-400 border-sky-500/30' },
    rejected: { label: 'Rechazada', cls: 'bg-rose-500/15 text-rose-400 border-rose-500/30' },
    in_execution: { label: 'En Ejecución', cls: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30' },
    pending_audit: { label: 'En Auditoría', cls: 'bg-orange-500/15 text-orange-400 border-orange-500/30' },
    liquidated: { label: 'Liquidada', cls: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' },
  };

  const CABLE_LABELS = {
    adss_12f: 'ADSS 12 Hilos',
    adss_24f: 'ADSS 24 Hilos',
    adss_48f: 'ADSS 48 Hilos',
    drop_1f: 'Drop 1 Hilo',
    drop_2f: 'Drop 2 Hilos',
    other: 'Otro Cable',
  };

  let expansionOrders = [];
  let expansionMetrics = null;
  let availableSpools = [];
  let activeExpansionOrder = null;
  let activeDetailTab = 'summary';
  let draftMaterials = [];

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtMoney(n) {
    return 'S/ ' + (Number(n) || 0).toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function toast(msg) {
    if (typeof window.showToast === 'function') window.showToast(msg);
    else alert(msg);
  }

  function getAuthHeaders() {
    const headers = { 'Content-Type': 'application/json' };
    try {
      const meta = JSON.parse(localStorage.getItem('turbonetwork_auth_meta') || '{}');
      if (meta && meta.token) headers['Authorization'] = 'Bearer ' + meta.token;
      const tenant = localStorage.getItem('turbonetwork_active_tenant');
      if (tenant) headers['x-tenant-id'] = tenant;
    } catch {}
    return headers;
  }

  async function apiFetch(url, opts = {}) {
    const res = await fetch(url, {
      ...opts,
      headers: { ...getAuthHeaders(), ...(opts.headers || {}) },
    });
    const json = await res.json().catch(() => ({ success: false, message: 'Respuesta inválida del servidor.' }));
    if (!res.ok || !json.success) {
      throw new Error(json.message || 'Error en la operación.');
    }
    return json;
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      if (!file) return resolve('');
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('No se pudo leer el archivo.'));
      reader.readAsDataURL(file);
    });
  }

  function getBrowserGps() {
    return new Promise((resolve) => {
      if (!navigator.geolocation) return resolve(null);
      navigator.geolocation.getCurrentPosition(
        (pos) => resolve({ lat: Number(pos.coords.latitude.toFixed(6)), lng: Number(pos.coords.longitude.toFixed(6)) }),
        () => resolve(null),
        { enableHighAccuracy: true, timeout: 4000 }
      );
    });
  }

  async function loadExpansionOrders() {
    try {
      const status = document.getElementById('exp-filter-status')?.value || 'all';
      const search = document.getElementById('exp-search')?.value || '';
      const qs = new URLSearchParams();
      if (status && status !== 'all') qs.set('status', status);
      if (search.trim()) qs.set('search', search.trim());

      const [ordersRes, spoolsRes] = await Promise.all([
        apiFetch('/api/operations/orders' + (qs.toString() ? '?' + qs.toString() : '')),
        apiFetch('/api/inventory/adv/spools').catch(() => ({ data: [] })),
      ]);

      expansionOrders = Array.isArray(ordersRes.data) ? ordersRes.data : [];
      expansionMetrics = ordersRes.metrics || null;
      availableSpools = Array.isArray(spoolsRes.data) ? spoolsRes.data : [];

      renderExpansionMetrics();
      renderExpansionList();
      updateExpansionBadge();
    } catch (err) {
      const listEl = document.getElementById('exp-orders-list');
      if (listEl) {
        listEl.innerHTML = `<div class="ops-card p-3 text-xs text-rose-400">Error cargando expansión: ${esc(err.message)}</div>`;
      }
    }
  }

  function updateExpansionBadge() {
    if (!expansionMetrics) return;
    const active =
      (expansionMetrics.byStatus?.preorder || 0) +
      (expansionMetrics.byStatus?.approved || 0) +
      (expansionMetrics.byStatus?.in_execution || 0) +
      (expansionMetrics.byStatus?.pending_audit || 0);
    const badgeOps = document.getElementById('badge-expansion-active');
    if (badgeOps) badgeOps.textContent = String(active);
    const badgeNav = document.getElementById('nav-operations-badge');
    if (badgeNav) badgeNav.textContent = String(active);
  }

  function renderExpansionMetrics() {
    const box = document.getElementById('exp-metrics-grid');
    if (!box || !expansionMetrics) return;
    const m = expansionMetrics;
    box.innerHTML = `
      <div class="ops-card p-2.5 text-center">
        <div class="text-[10px] text-slate-400 uppercase font-bold">Preórdenes</div>
        <div class="text-base font-extrabold font-mono text-amber-400">${m.byStatus?.preorder || 0}</div>
      </div>
      <div class="ops-card p-2.5 text-center">
        <div class="text-[10px] text-slate-400 uppercase font-bold">Ejecución</div>
        <div class="text-base font-extrabold font-mono text-indigo-400">${(m.byStatus?.in_execution || 0) + (m.byStatus?.pending_audit || 0)}</div>
      </div>
      <div class="ops-card p-2.5 text-center">
        <div class="text-[10px] text-slate-400 uppercase font-bold">Cable Real</div>
        <div class="text-xs font-extrabold font-mono text-cyan-400">${m.totalActualMeters}m</div>
        <div class="text-[9px] text-slate-400 font-mono">Plan: ${m.totalPlannedMeters}m</div>
      </div>
      <div class="ops-card p-2.5 text-center">
        <div class="text-[10px] text-slate-400 uppercase font-bold">Gasto Real</div>
        <div class="text-xs font-extrabold font-mono text-emerald-400">${fmtMoney(m.totalActualCost)}</div>
        <div class="text-[9px] text-slate-400 font-mono">Plan: ${fmtMoney(m.totalPlannedBudget)}</div>
      </div>
    `;
  }

  function renderExpansionList() {
    const box = document.getElementById('exp-orders-list');
    if (!box) return;
    if (!expansionOrders.length) {
      box.innerHTML = `
        <div class="ops-card p-5 text-center space-y-2">
          <i class="ri-git-branch-line text-2xl text-slate-400"></i>
          <p class="text-xs font-bold">No hay preórdenes ni obras de expansión registradas</p>
          <p class="text-[11px] text-slate-400">Crea una preorden con el metraje y materiales estimados para iniciar el flujo con evidencia.</p>
          <button onclick="openNewPreorderModal()" class="px-3 py-1.5 rounded-xl ops-btn-primary text-xs font-bold">
            <i class="ri-add-line"></i> Crear Primera Preorden
          </button>
        </div>
      `;
      return;
    }

    box.innerHTML = expansionOrders
      .map((o) => {
        const st = STATUS_META[o.status] || { label: o.status, cls: 'bg-slate-500/15 text-slate-300 border-slate-500/30' };
        const a = o.audit || {};
        const alertBadge =
          a.alerts && a.alerts.length > 0
            ? `<span class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-rose-500/15 text-rose-400 border border-rose-500/30"><i class="ri-alert-line"></i> ${a.alerts.length} alerta(s)</span>`
            : '';

        return `
          <div class="ops-card p-3 space-y-2 hover:border-blue-500/40 transition cursor-pointer" onclick="openExpansionDetail('${esc(o.id)}')">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <div class="flex items-center gap-1.5 flex-wrap">
                  <span class="font-mono text-[11px] font-extrabold text-blue-400">${esc(o.code)}</span>
                  <span class="px-1.5 py-0.5 rounded text-[10px] font-bold border ${st.cls}">${st.label}</span>
                  ${alertBadge}
                </div>
                <h4 class="text-xs font-extrabold truncate mt-1">${esc(o.title)}</h4>
                <p class="text-[11px] text-slate-400 truncate"><i class="ri-map-pin-line"></i> ${esc(o.zone)} · ${esc(CABLE_LABELS[o.cableType] || o.cableType)}</p>
              </div>
              <i class="ri-arrow-right-s-line text-slate-400 text-lg flex-shrink-0"></i>
            </div>

            <div class="grid grid-cols-3 gap-1.5 text-[10px] font-mono">
              <div class="rounded-lg bg-slate-500/10 p-1.5">
                <span class="text-slate-400 block">Cable (Real/Plan)</span>
                <b>${a.totalCableDispatchedMeters ?? 0}m</b> / ${a.plannedMeters ?? o.plannedCableMeters}m
              </div>
              <div class="rounded-lg bg-slate-500/10 p-1.5">
                <span class="text-slate-400 block">Gasto Real</span>
                <b class="text-emerald-400">${fmtMoney(a.actualTotalCost ?? 0)}</b>
              </div>
              <div class="rounded-lg bg-slate-500/10 p-1.5">
                <span class="text-slate-400 block">Evidencias</span>
                <b>${a.cableRunsCount ?? 0}</b> tramos · <b>${a.sitePhotosCount ?? 0}</b> fotos
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  // ==================== MODAL: NUEVA PREORDEN ====================
  function ensureModalsMounted() {
    if (document.getElementById('exp-preorder-modal')) return;
    const wrapper = document.createElement('div');
    wrapper.innerHTML = `
      <!-- MODAL NUEVA PREORDEN -->
      <div id="exp-preorder-modal" class="hidden fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-3">
        <div class="ops-glass rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden border border-slate-500/20">
          <div class="px-4 py-3 border-b border-slate-500/15 flex items-center justify-between">
            <div class="flex items-center gap-2">
              <i class="ri-file-add-line text-blue-400 text-lg"></i>
              <h3 class="text-sm font-extrabold">Nueva Preorden de Expansión de Red</h3>
            </div>
            <button onclick="closeNewPreorderModal()" class="w-8 h-8 rounded-lg hover:bg-slate-500/15 flex items-center justify-center"><i class="ri-close-line text-lg"></i></button>
          </div>
          <form id="exp-preorder-form" onsubmit="submitNewPreorder(event)" class="p-4 overflow-y-auto space-y-3 text-xs">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label class="block text-[11px] font-bold text-slate-400 mb-1">Nombre del Proyecto / Obra *</label>
                <input id="pre-title" required placeholder="Ej: Expansión Troncal Sector Norte" class="ops-input w-full px-3 py-2 text-xs outline-none">
              </div>
              <div>
                <label class="block text-[11px] font-bold text-slate-400 mb-1">Zona / Sector *</label>
                <input id="pre-zone" required placeholder="Ej: Urb. Las Flores - Mz A-F" class="ops-input w-full px-3 py-2 text-xs outline-none">
              </div>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <div>
                <label class="block text-[11px] font-bold text-slate-400 mb-1">Tipo de Cable</label>
                <select id="pre-cable-type" class="ops-input w-full px-2.5 py-2 text-xs outline-none">
                  <option value="adss_12f">ADSS 12H</option>
                  <option value="adss_24f">ADSS 24H</option>
                  <option value="adss_48f">ADSS 48H</option>
                  <option value="drop_1f">Drop 1H</option>
                  <option value="drop_2f">Drop 2H</option>
                  <option value="other">Otro</option>
                </select>
              </div>
              <div>
                <label class="block text-[11px] font-bold text-slate-400 mb-1">Metros Planificados *</label>
                <input id="pre-meters" type="number" step="0.1" min="1" required value="500" class="ops-input w-full px-2.5 py-2 text-xs font-mono outline-none">
              </div>
              <div>
                <label class="block text-[11px] font-bold text-slate-400 mb-1">Costo Est./m (S/)</label>
                <input id="pre-cable-cost" type="number" step="0.01" min="0" value="1.35" class="ops-input w-full px-2.5 py-2 text-xs font-mono outline-none">
              </div>
              <div>
                <label class="block text-[11px] font-bold text-slate-400 mb-1">Umbral Alerta (%)</label>
                <input id="pre-threshold" type="number" min="1" max="100" value="15" class="ops-input w-full px-2.5 py-2 text-xs font-mono outline-none">
              </div>
            </div>

            <div class="grid grid-cols-3 gap-2">
              <div>
                <label class="block text-[11px] font-bold text-slate-400 mb-1">Cajas NAP Est.</label>
                <input id="pre-naps" type="number" min="0" value="4" class="ops-input w-full px-2.5 py-2 text-xs font-mono outline-none">
              </div>
              <div>
                <label class="block text-[11px] font-bold text-slate-400 mb-1">Postes Est.</label>
                <input id="pre-poles" type="number" min="0" value="12" class="ops-input w-full px-2.5 py-2 text-xs font-mono outline-none">
              </div>
              <div>
                <label class="block text-[11px] font-bold text-slate-400 mb-1">Presupuesto Otros (S/)</label>
                <input id="pre-other-budget" type="number" step="0.01" min="0" value="250" class="ops-input w-full px-2.5 py-2 text-xs font-mono outline-none">
              </div>
            </div>

            <div>
              <label class="block text-[11px] font-bold text-slate-400 mb-1">Descripción técnica / Alcance</label>
              <textarea id="pre-desc" rows="2" placeholder="Detalle de punto troncal de origen, cajas NAP a instalar y observaciones..." class="ops-input w-full px-3 py-2 text-xs outline-none"></textarea>
            </div>

            <!-- Lista de materiales estimados (BOM) -->
            <div class="ops-card p-3 space-y-2">
              <div class="flex items-center justify-between">
                <span class="font-extrabold text-xs">Materiales Estimados (BOM)</span>
                <button type="button" onclick="addDraftMaterialRow()" class="px-2 py-1 rounded-lg bg-blue-500/15 text-blue-400 hover:bg-blue-500 hover:text-white text-[11px] font-bold transition">
                  <i class="ri-add-line"></i> Agregar Material
                </button>
              </div>
              <div id="pre-materials-rows" class="space-y-2"></div>
            </div>

            <div class="flex items-center justify-end gap-2 pt-2 border-t border-slate-500/15">
              <button type="button" onclick="closeNewPreorderModal()" class="px-3 py-2 rounded-xl ops-card text-xs font-bold">Cancelar</button>
              <button type="submit" class="px-4 py-2 rounded-xl ops-btn-primary text-xs font-extrabold">Guardar Preorden</button>
            </div>
          </form>
        </div>
      </div>

      <!-- MODAL DETALLE / EJECUCIÓN / EVIDENCIAS -->
      <div id="exp-detail-modal" class="hidden fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4">
        <div class="ops-glass rounded-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden border border-slate-500/20">
          <div id="exp-detail-header" class="px-4 py-3 border-b border-slate-500/15 flex items-center justify-between gap-2"></div>
          <div id="exp-detail-tabs" class="px-4 pt-2 border-b border-slate-500/15 flex items-center gap-1.5 overflow-x-auto text-xs"></div>
          <div id="exp-detail-body" class="p-4 overflow-y-auto flex-1 space-y-4 text-xs"></div>
        </div>
      </div>
    `;
    document.body.appendChild(wrapper);
  }

  function renderDraftMaterials() {
    const box = document.getElementById('pre-materials-rows');
    if (!box) return;
    if (!draftMaterials.length) {
      box.innerHTML = `<div class="text-[11px] text-slate-400">Sin materiales adicionales aún (ej: Cajas NAP 1x8, Splitters, Herrajes, Retenidas).</div>`;
      return;
    }
    box.innerHTML = draftMaterials
      .map(
        (m, idx) => `
        <div class="grid grid-cols-12 gap-1.5 items-center">
          <input value="${esc(m.name)}" oninput="updateDraftMaterial(${idx}, 'name', this.value)" placeholder="Material (ej: Caja NAP 16P)" class="col-span-5 ops-input px-2 py-1.5 text-xs outline-none">
          <input value="${esc(m.unit)}" oninput="updateDraftMaterial(${idx}, 'unit', this.value)" placeholder="und" class="col-span-2 ops-input px-2 py-1.5 text-xs outline-none">
          <input type="number" step="0.1" min="0" value="${m.plannedQty}" oninput="updateDraftMaterial(${idx}, 'plannedQty', this.value)" placeholder="Cant." class="col-span-2 ops-input px-2 py-1.5 text-xs font-mono outline-none">
          <input type="number" step="0.01" min="0" value="${m.unitCost}" oninput="updateDraftMaterial(${idx}, 'unitCost', this.value)" placeholder="S/ c/u" class="col-span-2 ops-input px-2 py-1.5 text-xs font-mono outline-none">
          <button type="button" onclick="removeDraftMaterial(${idx})" class="col-span-1 text-rose-400 hover:text-rose-300"><i class="ri-delete-bin-line"></i></button>
        </div>
      `
      )
      .join('');
  }

  function openNewPreorderModal() {
    ensureModalsMounted();
    draftMaterials = [
      { name: 'Caja NAP 16 Puertos c/ Splitter 1x8', unit: 'und', plannedQty: 4, unitCost: 95 },
      { name: 'Herraje de Retención ADSS', unit: 'und', plannedQty: 12, unitCost: 14 },
    ];
    renderDraftMaterials();
    document.getElementById('exp-preorder-modal')?.classList.remove('hidden');
  }

  function closeNewPreorderModal() {
    document.getElementById('exp-preorder-modal')?.classList.add('hidden');
  }

  function addDraftMaterialRow() {
    draftMaterials.push({ name: '', unit: 'und', plannedQty: 1, unitCost: 0 });
    renderDraftMaterials();
  }

  function updateDraftMaterial(idx, field, val) {
    if (!draftMaterials[idx]) return;
    draftMaterials[idx][field] = field === 'plannedQty' || field === 'unitCost' ? Number(val) || 0 : val;
  }

  function removeDraftMaterial(idx) {
    draftMaterials.splice(idx, 1);
    renderDraftMaterials();
  }

  async function submitNewPreorder(e) {
    e.preventDefault();
    try {
      const payload = {
        title: document.getElementById('pre-title').value.trim(),
        zone: document.getElementById('pre-zone').value.trim(),
        cableType: document.getElementById('pre-cable-type').value,
        plannedCableMeters: Number(document.getElementById('pre-meters').value),
        estimatedCableUnitCost: Number(document.getElementById('pre-cable-cost').value) || 0,
        varianceThresholdPct: Number(document.getElementById('pre-threshold').value) || 15,
        plannedNapsCount: Number(document.getElementById('pre-naps').value) || 0,
        plannedPolesCount: Number(document.getElementById('pre-poles').value) || 0,
        plannedOtherBudget: Number(document.getElementById('pre-other-budget').value) || 0,
        description: document.getElementById('pre-desc').value.trim(),
        materials: draftMaterials.filter((m) => m.name && m.name.trim()),
      };
      const res = await apiFetch('/api/operations/preorders', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      closeNewPreorderModal();
      toast(`Preorden ${res.data.code} creada correctamente.`);
      await loadExpansionOrders();
      openExpansionDetail(res.data.id);
    } catch (err) {
      toast('Error: ' + err.message);
    }
  }

  // ==================== MODAL: DETALLE Y EJECUCIÓN ====================
  async function openExpansionDetail(orderId, tab) {
    ensureModalsMounted();
    try {
      const res = await apiFetch('/api/operations/orders/' + encodeURIComponent(orderId));
      activeExpansionOrder = res.data;
      if (tab) activeDetailTab = tab;
      renderExpansionDetailModal();
      document.getElementById('exp-detail-modal')?.classList.remove('hidden');
    } catch (err) {
      toast('Error cargando detalle: ' + err.message);
    }
  }

  function closeExpansionDetail() {
    document.getElementById('exp-detail-modal')?.classList.add('hidden');
    activeExpansionOrder = null;
  }

  function switchExpansionDetailTab(tab) {
    activeDetailTab = tab;
    renderExpansionDetailModal();
  }

  function renderExpansionDetailModal() {
    const o = activeExpansionOrder;
    if (!o) return;
    const st = STATUS_META[o.status] || { label: o.status, cls: '' };
    const a = o.audit || {};

    const header = document.getElementById('exp-detail-header');
    header.innerHTML = `
      <div class="min-w-0">
        <div class="flex items-center gap-2 flex-wrap">
          <span class="font-mono text-xs font-extrabold text-blue-400">${esc(o.code)}</span>
          <span class="px-2 py-0.5 rounded text-[10px] font-bold border ${st.cls}">${st.label}</span>
          <span class="text-[11px] text-slate-400">${esc(o.zone)}</span>
        </div>
        <h3 class="text-sm font-extrabold truncate mt-0.5">${esc(o.title)}</h3>
      </div>
      <button onclick="closeExpansionDetail()" class="w-8 h-8 rounded-lg hover:bg-slate-500/15 flex items-center justify-center flex-shrink-0"><i class="ri-close-line text-lg"></i></button>
    `;

    const tabs = [
      { id: 'summary', label: 'Resumen & Auditoría', icon: 'ri-scales-3-line' },
      { id: 'cable', label: `Cable (${o.cableRuns.length})`, icon: 'ri-route-line' },
      { id: 'materials', label: `Materiales (${o.materials.length})`, icon: 'ri-box-3-line' },
      { id: 'expenses', label: `Gastos & MO (${o.expenses.length + o.laborLogs.length})`, icon: 'ri-receipt-line' },
      { id: 'photos', label: `Fotos (${o.siteEvidences.length})`, icon: 'ri-camera-line' },
    ];
    document.getElementById('exp-detail-tabs').innerHTML = tabs
      .map(
        (t) => `
        <button onclick="switchExpansionDetailTab('${t.id}')" class="px-3 py-2 border-b-2 font-bold whitespace-nowrap flex items-center gap-1.5 transition ${
          activeDetailTab === t.id
            ? 'border-blue-500 text-blue-400'
            : 'border-transparent text-slate-400 hover:text-slate-200'
        }">
          <i class="${t.icon}"></i><span>${t.label}</span>
        </button>
      `
      )
      .join('');

    const body = document.getElementById('exp-detail-body');
    const canExecute = o.status === 'in_execution' || o.status === 'pending_audit';

    if (activeDetailTab === 'summary') {
      const alertsHtml =
        a.alerts && a.alerts.length
          ? `<div class="space-y-1.5">
              ${a.alerts
                .map(
                  (al) => `
                <div class="p-2.5 rounded-xl border text-xs flex items-start gap-2 ${
                  al.severity === 'critical'
                    ? 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                    : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                }">
                  <i class="ri-alert-fill text-base mt-0.5"></i>
                  <span>${esc(al.message)}</span>
                </div>
              `
                )
                .join('')}
            </div>`
          : `<div class="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs flex items-center gap-2">
              <i class="ri-shield-check-line text-base"></i> Sin alertas de descuadre detectadas.
            </div>`;

      let workflowActions = '';
      if (o.status === 'preorder') {
        workflowActions = `
          <div class="ops-card p-3 space-y-2">
            <div class="font-extrabold text-xs">Aprobación de Preorden</div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input id="act-approve-crew" placeholder="Cuadrilla sugerida (opcional)" class="ops-input px-2.5 py-2 text-xs outline-none">
              <input id="act-approve-notes" placeholder="Notas de aprobación" class="ops-input px-2.5 py-2 text-xs outline-none">
            </div>
            <div class="flex flex-wrap gap-2">
              <button onclick="doApproveOrder('${esc(o.id)}')" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs"><i class="ri-check-line"></i> Aprobar Preorden</button>
              <button onclick="doRejectOrder('${esc(o.id)}')" class="px-3 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-600 text-rose-400 hover:text-white font-bold text-xs"><i class="ri-close-line"></i> Rechazar</button>
            </div>
          </div>
        `;
      } else if (o.status === 'approved') {
        workflowActions = `
          <div class="ops-card p-3 space-y-2">
            <div class="font-extrabold text-xs">Pasar a Ejecución en Campo</div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input id="act-start-crew" value="${esc(o.assignedCrew || '')}" placeholder="Nombre de Cuadrilla *" class="ops-input px-2.5 py-2 text-xs outline-none">
              <input id="act-start-lead" value="${esc(o.assignedLead || '')}" placeholder="Líder de Cuadrilla" class="ops-input px-2.5 py-2 text-xs outline-none">
            </div>
            <button onclick="doStartExecution('${esc(o.id)}')" class="px-3 py-1.5 rounded-xl ops-btn-primary font-bold text-xs"><i class="ri-play-line"></i> Iniciar Ejecución y Despachar Materiales</button>
          </div>
        `;
      } else if (canExecute) {
        workflowActions = `
          <div class="ops-card p-3 space-y-2">
            <div class="font-extrabold text-xs">Liquidación y Cierre de Obra</div>
            <input id="act-liq-notes" placeholder="Observaciones finales de cierre" class="ops-input w-full px-2.5 py-2 text-xs outline-none">
            ${
              a.hasCriticalAlerts
                ? `<input id="act-liq-override" placeholder="Justificación obligatoria de supervisor por alertas críticas *" class="ops-input w-full px-2.5 py-2 text-xs outline-none border-rose-500/40">`
                : ''
            }
            <button onclick="doLiquidateOrder('${esc(o.id)}')" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs"><i class="ri-checkbox-circle-line"></i> Liquidar y Cerrar Obra</button>
          </div>
        `;
      }

      body.innerHTML = `
        ${alertsHtml}
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <div class="ops-card p-3">
            <div class="text-[10px] uppercase font-bold text-slate-400">Cable Planificado</div>
            <div class="text-lg font-extrabold font-mono">${a.plannedMeters}m</div>
            <div class="text-[10px] text-slate-400">${esc(CABLE_LABELS[o.cableType] || o.cableType)}</div>
          </div>
          <div class="ops-card p-3">
            <div class="text-[10px] uppercase font-bold text-slate-400">Cable Real (Evidenciado)</div>
            <div class="text-lg font-extrabold font-mono text-cyan-400">${a.totalCableDispatchedMeters}m</div>
            <div class="text-[10px] font-mono ${Math.abs(a.metersVariancePct) > o.varianceThresholdPct ? 'text-rose-400' : 'text-emerald-400'}">Desvío: ${a.metersVariancePct > 0 ? '+' : ''}${a.metersVariancePct}% (${a.wasteMeters}m merma)</div>
          </div>
          <div class="ops-card p-3">
            <div class="text-[10px] uppercase font-bold text-slate-400">Presupuesto Plan</div>
            <div class="text-lg font-extrabold font-mono">${fmtMoney(a.plannedTotalBudget)}</div>
            <div class="text-[10px] text-slate-400">Cable + BOM + Otros</div>
          </div>
          <div class="ops-card p-3">
            <div class="text-[10px] uppercase font-bold text-slate-400">Gasto Total Real</div>
            <div class="text-lg font-extrabold font-mono text-emerald-400">${fmtMoney(a.actualTotalCost)}</div>
            <div class="text-[10px] font-mono ${a.costVariancePct > o.varianceThresholdPct ? 'text-rose-400' : 'text-slate-400'}">Desvío: ${a.costVariancePct > 0 ? '+' : ''}${a.costVariancePct}%</div>
          </div>
        </div>

        <div class="ops-card p-3">
          <div class="font-extrabold text-xs mb-2">Desglose del Gasto Real</div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs">
            <div class="p-2 rounded-lg bg-slate-500/10"><span class="text-[10px] text-slate-400 block">Cable</span><b>${fmtMoney(a.actualCableCost)}</b></div>
            <div class="p-2 rounded-lg bg-slate-500/10"><span class="text-[10px] text-slate-400 block">Materiales</span><b>${fmtMoney(a.actualMaterialsCost)}</b></div>
            <div class="p-2 rounded-lg bg-slate-500/10"><span class="text-[10px] text-slate-400 block">Mano de Obra</span><b>${fmtMoney(a.actualLaborCost)}</b></div>
            <div class="p-2 rounded-lg bg-slate-500/10"><span class="text-[10px] text-slate-400 block">Gastos Campo</span><b>${fmtMoney(a.actualExpensesCost)}</b></div>
          </div>
        </div>

        ${workflowActions}

        <div class="ops-card p-3 space-y-1.5">
          <div class="font-extrabold text-xs">Bitácora de Auditoría</div>
          ${(o.timeline || [])
            .slice(0, 12)
            .map(
              (ev) => `
            <div class="text-[11px] flex items-start justify-between gap-2 py-1 border-b border-slate-500/10 last:border-0">
              <div><b class="text-blue-400">${esc(ev.actor)}</b>: ${esc(ev.details || ev.action)}</div>
              <span class="font-mono text-[10px] text-slate-400 whitespace-nowrap">${new Date(ev.timestamp).toLocaleString('es-PE')}</span>
            </div>
          `
            )
            .join('')}
        </div>
      `;
    } else if (activeDetailTab === 'cable') {
      const spoolOptions = availableSpools
        .map((s) => `<option value="${esc(s.lotCode)}">${esc(s.lotCode)} (${esc(s.cableType)} - disp. ${s.remainingMeters}m)</option>`)
        .join('');

      body.innerHTML = `
        ${
          canExecute
            ? `<form onsubmit="submitCableRun(event, '${esc(o.id)}')" class="ops-card p-3 space-y-2.5">
                <div class="font-extrabold text-xs flex items-center gap-1.5"><i class="ri-camera-lens-line text-cyan-400"></i> Registrar Tramo con Evidencia de Chaqueta (Inicio y Fin)</div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div>
                    <label class="block text-[10px] font-bold text-slate-400 mb-1">Código / Lote de Bobina *</label>
                    <input id="run-spool-lot" list="exp-spools-datalist" required placeholder="Ej: BOB-ADSS-004" class="ops-input w-full px-2.5 py-1.5 text-xs font-mono outline-none">
                    <datalist id="exp-spools-datalist">${spoolOptions}</datalist>
                  </div>
                  <div class="sm:col-span-2">
                    <label class="block text-[10px] font-bold text-slate-400 mb-1">Tramo / Sector *</label>
                    <input id="run-segment" required placeholder="Ej: Mufa Troncal P01 -> NAP-04" class="ops-input w-full px-2.5 py-1.5 text-xs outline-none">
                  </div>
                </div>
                <div class="grid grid-cols-3 gap-2">
                  <div>
                    <label class="block text-[10px] font-bold text-slate-400 mb-1">Metraje Chaqueta Inicio (m) *</label>
                    <input id="run-start-mark" type="number" step="0.1" min="0" required placeholder="Ej: 1200" class="ops-input w-full px-2.5 py-1.5 text-xs font-mono outline-none">
                  </div>
                  <div>
                    <label class="block text-[10px] font-bold text-slate-400 mb-1">Metraje Chaqueta Fin (m) *</label>
                    <input id="run-end-mark" type="number" step="0.1" min="0" required placeholder="Ej: 1685" class="ops-input w-full px-2.5 py-1.5 text-xs font-mono outline-none">
                  </div>
                  <div>
                    <label class="block text-[10px] font-bold text-slate-400 mb-1">Merma (m)</label>
                    <input id="run-waste" type="number" step="0.1" min="0" value="0" class="ops-input w-full px-2.5 py-1.5 text-xs font-mono outline-none">
                  </div>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <label class="block text-[10px] font-bold text-slate-400 mb-1">Foto Chaqueta Inicio *</label>
                    <input id="run-start-photo" type="file" accept="image/*" required class="ops-input w-full px-2 py-1.5 text-[11px]">
                  </div>
                  <div>
                    <label class="block text-[10px] font-bold text-slate-400 mb-1">Foto Chaqueta Fin *</label>
                    <input id="run-end-photo" type="file" accept="image/*" required class="ops-input w-full px-2 py-1.5 text-[11px]">
                  </div>
                </div>
                <div class="flex justify-end">
                  <button type="submit" class="px-3.5 py-1.5 rounded-xl ops-btn-primary text-xs font-extrabold">Registrar Tramo con Evidencia</button>
                </div>
              </form>`
            : ''
        }

        <div class="space-y-2">
          ${
            o.cableRuns.length
              ? o.cableRuns
                  .map(
                    (r) => `
                  <div class="ops-card p-3 space-y-2 ${r.hasContinuityAlert ? 'border-rose-500/40' : ''}">
                    <div class="flex items-center justify-between gap-2 flex-wrap">
                      <div>
                        <span class="font-mono font-extrabold text-cyan-400">${esc(r.spoolLotCode)}</span>
                        <span class="font-bold ml-1.5">${esc(r.segmentLabel)}</span>
                      </div>
                      <div class="font-mono text-xs font-extrabold text-emerald-400">${r.calculatedMeters}m (${fmtMoney(r.totalCost)})</div>
                    </div>
                    <div class="text-[11px] font-mono text-slate-400">
                      Chaqueta: <b>${r.startMeterMark}m → ${r.endMeterMark}m</b> · Merma: ${r.wasteMeters}m · Por: ${esc(r.recordedBy)}
                    </div>
                    ${
                      r.hasContinuityAlert
                        ? `<div class="text-[11px] text-rose-400 font-bold"><i class="ri-alert-fill"></i> Salto de secuencia: fin anterior ${r.previousSpoolEndMark}m vs inicio ${r.startMeterMark}m (brecha ${r.continuityGapMeters}m)</div>`
                        : ''
                    }
                    <div class="grid grid-cols-2 gap-2">
                      <a href="${esc(r.startPhotoUrl)}" target="_blank" class="block rounded-lg overflow-hidden border border-slate-500/20">
                        <img src="${esc(r.startPhotoUrl)}" alt="Inicio" class="w-full h-28 object-cover">
                        <div class="px-2 py-1 text-[10px] font-mono bg-black/30">Inicio: ${r.startMeterMark}m</div>
                      </a>
                      <a href="${esc(r.endPhotoUrl)}" target="_blank" class="block rounded-lg overflow-hidden border border-slate-500/20">
                        <img src="${esc(r.endPhotoUrl)}" alt="Fin" class="w-full h-28 object-cover">
                        <div class="px-2 py-1 text-[10px] font-mono bg-black/30">Fin: ${r.endMeterMark}m</div>
                      </a>
                    </div>
                  </div>
                `
                  )
                  .join('')
              : `<div class="ops-card p-4 text-center text-slate-400">Aún no se registran tramos de cableado con foto de metraje.</div>`
          }
        </div>
      `;
    } else if (activeDetailTab === 'materials') {
      body.innerHTML = `
        <div class="space-y-2">
          ${o.materials
            .map(
              (m) => `
            <div class="ops-card p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div class="min-w-0">
                <div class="font-bold text-xs">${esc(m.name)} <span class="text-slate-400 font-normal">(${esc(m.unit)})</span></div>
                <div class="text-[11px] font-mono text-slate-400">
                  Plan: ${m.plannedQty} · Despachado: <b>${m.dispatchedQty}</b> · Devuelto: <b>${m.returnedQty}</b> · Neto: <b class="text-cyan-400">${m.actualUsedQty}</b> × ${fmtMoney(m.unitCost)} = <b class="text-emerald-400">${fmtMoney(m.actualTotal)}</b>
                </div>
              </div>
              ${
                canExecute
                  ? `<div class="flex items-center gap-1.5 flex-shrink-0">
                      <input id="mat-disp-${esc(m.id)}" type="number" step="0.1" min="0" value="${m.dispatchedQty}" title="Despachado" class="ops-input w-16 px-2 py-1 text-xs font-mono">
                      <input id="mat-ret-${esc(m.id)}" type="number" step="0.1" min="0" value="${m.returnedQty}" title="Devuelto" class="ops-input w-16 px-2 py-1 text-xs font-mono">
                      <button onclick="saveMaterialRow('${esc(o.id)}', '${esc(m.id)}')" class="px-2.5 py-1 rounded-lg ops-btn-primary text-[11px] font-bold">Guardar</button>
                    </div>`
                  : ''
              }
            </div>
          `
            )
            .join('')}
        </div>
        ${
          canExecute
            ? `<form onsubmit="addExtraMaterial(event, '${esc(o.id)}')" class="ops-card p-3 space-y-2">
                <div class="font-extrabold text-xs">Agregar Material Adicional en Campo</div>
                <div class="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  <input id="ext-mat-name" required placeholder="Nombre material" class="col-span-2 ops-input px-2.5 py-1.5 text-xs outline-none">
                  <input id="ext-mat-qty" type="number" step="0.1" min="0.1" required placeholder="Despachado" class="ops-input px-2 py-1.5 text-xs font-mono outline-none">
                  <input id="ext-mat-cost" type="number" step="0.01" min="0" required placeholder="Costo S/" class="ops-input px-2 py-1.5 text-xs font-mono outline-none">
                  <button type="submit" class="px-3 py-1.5 rounded-xl ops-btn-primary text-xs font-bold">Agregar</button>
                </div>
              </form>`
            : ''
        }
      `;
    } else if (activeDetailTab === 'expenses') {
      body.innerHTML = `
        ${
          canExecute
            ? `<div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                <form onsubmit="submitFieldExpense(event, '${esc(o.id)}')" class="ops-card p-3 space-y-2">
                  <div class="font-extrabold text-xs">Registrar Gasto con Comprobante</div>
                  <div class="grid grid-cols-2 gap-2">
                    <select id="exp-gto-cat" class="ops-input px-2 py-1.5 text-xs outline-none">
                      <option value="ferreteria">Ferretería menor</option>
                      <option value="alquiler_equipo">Alquiler equipo / grúa</option>
                      <option value="viaticos">Viáticos / Alimentación</option>
                      <option value="transporte">Transporte / Combustible</option>
                      <option value="permisos">Permisos / Derechos</option>
                      <option value="otros">Otros</option>
                    </select>
                    <input id="exp-gto-amount" type="number" step="0.01" min="0.1" required placeholder="Monto S/ *" class="ops-input px-2 py-1.5 text-xs font-mono outline-none">
                  </div>
                  <input id="exp-gto-desc" required placeholder="Descripción del gasto *" class="ops-input w-full px-2.5 py-1.5 text-xs outline-none">
                  <input id="exp-gto-rec" placeholder="N° Boleta / Factura (opcional)" class="ops-input w-full px-2.5 py-1.5 text-xs font-mono outline-none">
                  <input id="exp-gto-photo" type="file" accept="image/*,application/pdf" required class="ops-input w-full px-2 py-1 text-[11px]">
                  <button type="submit" class="w-full py-1.5 rounded-xl ops-btn-primary text-xs font-bold">Guardar Gasto</button>
                </form>

                <form onsubmit="submitLaborLog(event, '${esc(o.id)}')" class="ops-card p-3 space-y-2">
                  <div class="font-extrabold text-xs">Registrar Mano de Obra / Cuadrilla</div>
                  <input id="lab-tech" required placeholder="Nombre técnico / contrata *" class="ops-input w-full px-2.5 py-1.5 text-xs outline-none">
                  <div class="grid grid-cols-3 gap-2">
                    <select id="lab-mode" class="ops-input px-2 py-1.5 text-xs outline-none">
                      <option value="hourly">Por Hora</option>
                      <option value="per_meter">Por Metro</option>
                      <option value="fixed">Monto Fijo</option>
                    </select>
                    <input id="lab-qty" type="number" step="0.1" min="0.1" required placeholder="Cant." class="ops-input px-2 py-1.5 text-xs font-mono outline-none">
                    <input id="lab-rate" type="number" step="0.01" min="0" required placeholder="Tarifa S/" class="ops-input px-2 py-1.5 text-xs font-mono outline-none">
                  </div>
                  <input id="lab-notes" placeholder="Detalle de labor" class="ops-input w-full px-2.5 py-1.5 text-xs outline-none">
                  <button type="submit" class="w-full py-1.5 rounded-xl ops-btn-primary text-xs font-bold">Registrar Mano de Obra</button>
                </form>
              </div>`
            : ''
        }

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div class="ops-card p-3 space-y-2">
            <div class="font-extrabold text-xs">Gastos de Campo (${o.expenses.length})</div>
            ${
              o.expenses.length
                ? o.expenses
                    .map(
                      (g) => `
                  <div class="p-2 rounded-lg bg-slate-500/10 flex items-center justify-between gap-2">
                    <div class="min-w-0">
                      <div class="font-bold text-xs truncate">${esc(g.description)}</div>
                      <div class="text-[10px] text-slate-400">${esc(g.category)} · ${esc(g.receiptNumber || 'Sin N°')}</div>
                    </div>
                    <div class="flex items-center gap-2 flex-shrink-0">
                      <span class="font-mono font-bold text-emerald-400">${fmtMoney(g.amount)}</span>
                      <a href="${esc(g.receiptPhotoUrl)}" target="_blank" class="px-2 py-1 rounded bg-blue-500/15 text-blue-400 text-[10px] font-bold">Ver</a>
                    </div>
                  </div>
                `
                    )
                    .join('')
                : `<div class="text-[11px] text-slate-400">Sin gastos registrados.</div>`
            }
          </div>
          <div class="ops-card p-3 space-y-2">
            <div class="font-extrabold text-xs">Mano de Obra (${o.laborLogs.length})</div>
            ${
              o.laborLogs.length
                ? o.laborLogs
                    .map(
                      (l) => `
                  <div class="p-2 rounded-lg bg-slate-500/10 flex items-center justify-between gap-2">
                    <div class="min-w-0">
                      <div class="font-bold text-xs truncate">${esc(l.technicianName)}</div>
                      <div class="text-[10px] text-slate-400 font-mono">${l.quantity} (${esc(l.mode)}) × ${fmtMoney(l.rate)}</div>
                    </div>
                    <span class="font-mono font-bold text-emerald-400">${fmtMoney(l.totalCost)}</span>
                  </div>
                `
                    )
                    .join('')
                : `<div class="text-[11px] text-slate-400">Sin registros de mano de obra.</div>`
            }
          </div>
        </div>
      `;
    } else if (activeDetailTab === 'photos') {
      body.innerHTML = `
        ${
          canExecute
            ? `<form onsubmit="submitSitePhoto(event, '${esc(o.id)}')" class="ops-card p-3 space-y-2">
                <div class="font-extrabold text-xs">Adjuntar Evidencia Fotográfica Geolocalizada</div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <select id="site-ev-cat" class="ops-input px-2 py-1.5 text-xs outline-none">
                    <option value="nap_box">Caja NAP Instalada</option>
                    <option value="pole">Poste / Herraje / Retenida</option>
                    <option value="reserve_loop">Reserva / Raqueta</option>
                    <option value="splice_closure">Mufa / Empalme</option>
                    <option value="power_meter">Medidor de Potencia (OPM)</option>
                    <option value="other">Otra Evidencia</option>
                  </select>
                  <input id="site-ev-label" required placeholder="Etiqueta (ej: NAP-04 Poste 12)" class="ops-input px-2.5 py-1.5 text-xs outline-none">
                  <input id="site-ev-opm" type="number" step="0.01" placeholder="Potencia dBm (opcional)" class="ops-input px-2.5 py-1.5 text-xs font-mono outline-none">
                </div>
                <div class="flex items-center gap-2">
                  <input id="site-ev-photo" type="file" accept="image/*" required class="ops-input flex-1 px-2 py-1.5 text-[11px]">
                  <button type="submit" class="px-3.5 py-1.5 rounded-xl ops-btn-primary text-xs font-bold">Subir Foto</button>
                </div>
              </form>`
            : ''
        }

        <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          ${
            o.siteEvidences.length
              ? o.siteEvidences
                  .map(
                    (p) => `
                <a href="${esc(p.photoUrl)}" target="_blank" class="ops-card overflow-hidden block group">
                  <img src="${esc(p.photoUrl)}" alt="${esc(p.label)}" class="w-full h-32 object-cover group-hover:scale-105 transition">
                  <div class="p-2 text-[11px]">
                    <div class="font-bold truncate">${esc(p.label)}</div>
                    <div class="text-[10px] text-slate-400 font-mono">${esc(p.category)}${p.opticalPowerDbm !== undefined ? ` · ${p.opticalPowerDbm} dBm` : ''}</div>
                  </div>
                </a>
              `
                  )
                  .join('')
              : `<div class="col-span-full ops-card p-4 text-center text-slate-400">Sin fotos de obra adjuntas aún.</div>`
          }
        </div>
      `;
    }
  }

  // ==================== ACCIONES DE FLUJO ====================
  async function doApproveOrder(id) {
    try {
      const assignedCrew = document.getElementById('act-approve-crew')?.value.trim() || '';
      const approvalNotes = document.getElementById('act-approve-notes')?.value.trim() || '';
      await apiFetch(`/api/operations/orders/${encodeURIComponent(id)}/approve`, {
        method: 'POST',
        body: JSON.stringify({ assignedCrew, approvalNotes }),
      });
      toast('Preorden aprobada.');
      await loadExpansionOrders();
      await openExpansionDetail(id, 'summary');
    } catch (err) {
      toast('Error: ' + err.message);
    }
  }

  async function doRejectOrder(id) {
    const reason = prompt('Motivo del rechazo de la preorden:');
    if (!reason || reason.trim().length < 3) return;
    try {
      await apiFetch(`/api/operations/orders/${encodeURIComponent(id)}/reject`, {
        method: 'POST',
        body: JSON.stringify({ reason: reason.trim() }),
      });
      toast('Preorden rechazada.');
      await loadExpansionOrders();
      await openExpansionDetail(id, 'summary');
    } catch (err) {
      toast('Error: ' + err.message);
    }
  }

  async function doStartExecution(id) {
    try {
      const assignedCrew = document.getElementById('act-start-crew')?.value.trim() || '';
      const assignedLead = document.getElementById('act-start-lead')?.value.trim() || '';
      if (!assignedCrew) return toast('Indique el nombre de la cuadrilla.');
      await apiFetch(`/api/operations/orders/${encodeURIComponent(id)}/start`, {
        method: 'POST',
        body: JSON.stringify({ assignedCrew, assignedLead, autoDispatchPlannedMaterials: true }),
      });
      toast('Ejecución en campo iniciada.');
      await loadExpansionOrders();
      await openExpansionDetail(id, 'cable');
    } catch (err) {
      toast('Error: ' + err.message);
    }
  }

  async function submitCableRun(e, id) {
    e.preventDefault();
    try {
      const startFile = document.getElementById('run-start-photo')?.files?.[0];
      const endFile = document.getElementById('run-end-photo')?.files?.[0];
      const [startPhotoDataUrl, endPhotoDataUrl, gps] = await Promise.all([
        readFileAsDataUrl(startFile),
        readFileAsDataUrl(endFile),
        getBrowserGps(),
      ]);
      const payload = {
        spoolLotCode: document.getElementById('run-spool-lot').value.trim(),
        segmentLabel: document.getElementById('run-segment').value.trim(),
        startMeterMark: Number(document.getElementById('run-start-mark').value),
        endMeterMark: Number(document.getElementById('run-end-mark').value),
        wasteMeters: Number(document.getElementById('run-waste').value) || 0,
        startPhotoDataUrl,
        endPhotoDataUrl,
        startGps: gps || undefined,
        endGps: gps || undefined,
      };
      await apiFetch(`/api/operations/orders/${encodeURIComponent(id)}/cable-runs`, {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      toast('Tramo de cableado registrado con evidencia.');
      await loadExpansionOrders();
      await openExpansionDetail(id, 'cable');
    } catch (err) {
      toast('Error: ' + err.message);
    }
  }

  async function saveMaterialRow(orderId, matId) {
    try {
      const dispatchedQty = Number(document.getElementById('mat-disp-' + matId)?.value) || 0;
      const returnedQty = Number(document.getElementById('mat-ret-' + matId)?.value) || 0;
      await apiFetch(`/api/operations/orders/${encodeURIComponent(orderId)}/materials`, {
        method: 'POST',
        body: JSON.stringify({ materialId: matId, dispatchedQty, returnedQty }),
      });
      toast('Consumo de material actualizado.');
      await loadExpansionOrders();
      await openExpansionDetail(orderId, 'materials');
    } catch (err) {
      toast('Error: ' + err.message);
    }
  }

  async function addExtraMaterial(e, orderId) {
    e.preventDefault();
    try {
      await apiFetch(`/api/operations/orders/${encodeURIComponent(orderId)}/materials`, {
        method: 'POST',
        body: JSON.stringify({
          name: document.getElementById('ext-mat-name').value.trim(),
          dispatchedQty: Number(document.getElementById('ext-mat-qty').value),
          returnedQty: 0,
          unitCost: Number(document.getElementById('ext-mat-cost').value) || 0,
        }),
      });
      toast('Material adicional registrado.');
      await loadExpansionOrders();
      await openExpansionDetail(orderId, 'materials');
    } catch (err) {
      toast('Error: ' + err.message);
    }
  }

  async function submitFieldExpense(e, orderId) {
    e.preventDefault();
    try {
      const file = document.getElementById('exp-gto-photo')?.files?.[0];
      const receiptPhotoDataUrl = await readFileAsDataUrl(file);
      await apiFetch(`/api/operations/orders/${encodeURIComponent(orderId)}/expenses`, {
        method: 'POST',
        body: JSON.stringify({
          category: document.getElementById('exp-gto-cat').value,
          amount: Number(document.getElementById('exp-gto-amount').value),
          description: document.getElementById('exp-gto-desc').value.trim(),
          receiptNumber: document.getElementById('exp-gto-rec').value.trim(),
          receiptPhotoDataUrl,
        }),
      });
      toast('Gasto registrado con comprobante.');
      await loadExpansionOrders();
      await openExpansionDetail(orderId, 'expenses');
    } catch (err) {
      toast('Error: ' + err.message);
    }
  }

  async function submitLaborLog(e, orderId) {
    e.preventDefault();
    try {
      const gps = await getBrowserGps();
      await apiFetch(`/api/operations/orders/${encodeURIComponent(orderId)}/labor`, {
        method: 'POST',
        body: JSON.stringify({
          technicianName: document.getElementById('lab-tech').value.trim(),
          mode: document.getElementById('lab-mode').value,
          quantity: Number(document.getElementById('lab-qty').value),
          rate: Number(document.getElementById('lab-rate').value),
          notes: document.getElementById('lab-notes').value.trim(),
          gpsLat: gps?.lat,
          gpsLng: gps?.lng,
        }),
      });
      toast('Mano de obra registrada.');
      await loadExpansionOrders();
      await openExpansionDetail(orderId, 'expenses');
    } catch (err) {
      toast('Error: ' + err.message);
    }
  }

  async function submitSitePhoto(e, orderId) {
    e.preventDefault();
    try {
      const file = document.getElementById('site-ev-photo')?.files?.[0];
      const [photoDataUrl, gps] = await Promise.all([readFileAsDataUrl(file), getBrowserGps()]);
      const opmVal = document.getElementById('site-ev-opm').value;
      await apiFetch(`/api/operations/orders/${encodeURIComponent(orderId)}/evidences`, {
        method: 'POST',
        body: JSON.stringify({
          category: document.getElementById('site-ev-cat').value,
          label: document.getElementById('site-ev-label').value.trim(),
          photoDataUrl,
          lat: gps?.lat,
          lng: gps?.lng,
          opticalPowerDbm: opmVal !== '' ? Number(opmVal) : undefined,
        }),
      });
      toast('Evidencia fotográfica subida.');
      await loadExpansionOrders();
      await openExpansionDetail(orderId, 'photos');
    } catch (err) {
      toast('Error: ' + err.message);
    }
  }

  async function doLiquidateOrder(id) {
    try {
      const liquidationNotes = document.getElementById('act-liq-notes')?.value.trim() || '';
      const supervisorOverrideReason = document.getElementById('act-liq-override')?.value.trim() || '';
      await apiFetch(`/api/operations/orders/${encodeURIComponent(id)}/liquidate`, {
        method: 'POST',
        body: JSON.stringify({ liquidationNotes, supervisorOverrideReason }),
      });
      toast('Obra liquidada y cerrada correctamente.');
      await loadExpansionOrders();
      await openExpansionDetail(id, 'summary');
    } catch (err) {
      toast('Error: ' + err.message);
    }
  }

  // Exponer funciones globales para handlers inline en operaciones.html
  window.loadExpansionOrders = loadExpansionOrders;
  window.openNewPreorderModal = openNewPreorderModal;
  window.closeNewPreorderModal = closeNewPreorderModal;
  window.addDraftMaterialRow = addDraftMaterialRow;
  window.updateDraftMaterial = updateDraftMaterial;
  window.removeDraftMaterial = removeDraftMaterial;
  window.submitNewPreorder = submitNewPreorder;
  window.openExpansionDetail = openExpansionDetail;
  window.closeExpansionDetail = closeExpansionDetail;
  window.switchExpansionDetailTab = switchExpansionDetailTab;
  window.doApproveOrder = doApproveOrder;
  window.doRejectOrder = doRejectOrder;
  window.doStartExecution = doStartExecution;
  window.submitCableRun = submitCableRun;
  window.saveMaterialRow = saveMaterialRow;
  window.addExtraMaterial = addExtraMaterial;
  window.submitFieldExpense = submitFieldExpense;
  window.submitLaborLog = submitLaborLog;
  window.submitSitePhoto = submitSitePhoto;
  window.doLiquidateOrder = doLiquidateOrder;
})();
