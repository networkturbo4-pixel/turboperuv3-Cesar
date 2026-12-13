/**
 * Facturalo API v3 — Centro Completo SUNAT & Explorador de 19 Módulos / 113 Endpoints
 * Documentación oficial: https://docs.facturalo.pe
 */
(function () {
  if (window.FacturaloV3) return;

  const state = {
    catalog: null,
    status: null,
    activeTab: "documentos",
    activeModuleId: "documentos",
    selectedEndpoint: null,
    localDocs: [],
    webhookLogs: [],
  };

  function getTenantId() {
    try {
      if (typeof activeTenantId !== "undefined" && activeTenantId) return activeTenantId;
      return localStorage.getItem("turbonetwork_active_tenant") || "turbonetwork";
    } catch (_) {
      return "turbonetwork";
    }
  }

  function getHeaders(extra) {
    const h = Object.assign({ "Content-Type": "application/json", "x-tenant-id": getTenantId() }, extra || {});
    return h;
  }

  function toast(msg, type) {
    if (typeof window.showToast === "function") {
      window.showToast(msg, type || "info");
    } else {
      console.log("[FacturaloV3]", type || "info", msg);
    }
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  async function apiJson(url, opts) {
    const res = await fetch(url, Object.assign({ headers: getHeaders() }, opts || {}));
    const ct = res.headers.get("content-type") || "";
    if (ct.includes("application/pdf") || ct.includes("text/plain") || ct.includes("application/octet-stream") || ct.includes("application/zip")) {
      const blob = await res.blob();
      return { ok: res.ok, status: res.status, binary: blob, contentType: ct };
    }
    const data = await res.json().catch(() => null);
    return { ok: res.ok, status: res.status, data };
  }

  function ensureModal() {
    let modal = document.getElementById("facturalo-v3-studio-modal");
    if (modal) return modal;

    modal = document.createElement("div");
    modal.id = "facturalo-v3-studio-modal";
    modal.className = "fixed inset-0 z-[180] hidden items-center justify-center bg-slate-950/70 backdrop-blur-sm p-3 sm:p-5";
    modal.innerHTML = `
      <div class="w-full max-w-6xl max-h-[92vh] rounded-2xl bg-white dark:bg-[#11141c] border border-slate-200 dark:border-white/10 shadow-2xl flex flex-col overflow-hidden">
        <!-- Header -->
        <div class="px-5 py-4 border-b border-slate-200 dark:border-white/10 flex items-center justify-between gap-3 bg-slate-50/80 dark:bg-[#161a24]">
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-10 h-10 rounded-xl dynamic-primary-subtle border flex items-center justify-center flex-shrink-0">
              <i class="ri-government-line text-lg"></i>
            </div>
            <div class="min-w-0">
              <div class="flex items-center gap-2 flex-wrap">
                <h3 class="text-base font-bold text-slate-900 dark:text-white truncate">Facturalo API v3 — Centro SUNAT & ERP</h3>
                <span id="fv3-env-badge" class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-200 dark:bg-white/10 text-slate-700 dark:text-slate-300">Cargando...</span>
                <span id="fv3-count-badge" class="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">19 módulos · 113 endpoints</span>
              </div>
              <p class="text-xs text-slate-500 dark:text-slate-400 truncate">Emisión CPE (Factura/Boleta/NC/ND), GRE, Consultas RENIEC/SUNAT/MTC, SIRE (RVIE/RCE), Cajas, Cobranza, Inventario PLE y Webhooks.</p>
            </div>
          </div>
          <div class="flex items-center gap-2 flex-shrink-0">
            <a href="https://docs.facturalo.pe" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 inline-flex items-center gap-1.5">
              <i class="ri-book-open-line"></i><span>docs.facturalo.pe</span>
            </a>
            <button type="button" onclick="window.FacturaloV3.close()" class="w-9 h-9 rounded-lg border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5">
              <i class="ri-close-line text-lg"></i>
            </button>
          </div>
        </div>

        <!-- Tabs -->
        <div class="px-5 pt-3 border-b border-slate-200 dark:border-white/10 flex items-center gap-1.5 overflow-x-auto bg-white dark:bg-[#11141c]" id="fv3-tabs-bar">
          <button type="button" data-fv3-tab="documentos" onclick="window.FacturaloV3.setTab('documentos')" class="fv3-tab px-3.5 py-2 text-xs font-semibold rounded-t-lg border-b-2 transition-colors whitespace-nowrap">Comprobantes SUNAT</button>
          <button type="button" data-fv3-tab="guias" onclick="window.FacturaloV3.setTab('guias')" class="fv3-tab px-3.5 py-2 text-xs font-semibold rounded-t-lg border-b-2 transition-colors whitespace-nowrap">Guías de Remisión (GRE)</button>
          <button type="button" data-fv3-tab="consultas" onclick="window.FacturaloV3.setTab('consultas')" class="fv3-tab px-3.5 py-2 text-xs font-semibold rounded-t-lg border-b-2 transition-colors whitespace-nowrap">Consultas RENIEC / SUNAT / MTC</button>
          <button type="button" data-fv3-tab="explorer" onclick="window.FacturaloV3.setTab('explorer')" class="fv3-tab px-3.5 py-2 text-xs font-semibold rounded-t-lg border-b-2 transition-colors whitespace-nowrap">Todos los Módulos (SIRE, Cajas, ERP)</button>
          <button type="button" data-fv3-tab="webhooks" onclick="window.FacturaloV3.setTab('webhooks')" class="fv3-tab px-3.5 py-2 text-xs font-semibold rounded-t-lg border-b-2 transition-colors whitespace-nowrap">Webhooks & Logs</button>
        </div>

        <!-- Body -->
        <div id="fv3-body" class="flex-1 min-h-0 overflow-y-auto p-5 bg-slate-50/50 dark:bg-[#0c0f16]"></div>
      </div>
    `;
    modal.addEventListener("click", (e) => {
      if (e.target === modal) window.FacturaloV3.close();
    });
    document.body.appendChild(modal);
    return modal;
  }

  function updateTabStyles() {
    document.querySelectorAll("#fv3-tabs-bar .fv3-tab").forEach((btn) => {
      const isAct = btn.getAttribute("data-fv3-tab") === state.activeTab;
      btn.className = isAct
        ? "fv3-tab px-3.5 py-2 text-xs font-semibold rounded-t-lg border-b-2 dynamic-primary-border dynamic-primary-text whitespace-nowrap"
        : "fv3-tab px-3.5 py-2 text-xs font-semibold rounded-t-lg border-b-2 border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white whitespace-nowrap";
    });
  }

  function renderBody() {
    updateTabStyles();
    const body = document.getElementById("fv3-body");
    if (!body) return;

    if (state.activeTab === "documentos") renderDocumentosTab(body);
    else if (state.activeTab === "guias") renderGuiasTab(body);
    else if (state.activeTab === "consultas") renderConsultasTab(body);
    else if (state.activeTab === "explorer") renderExplorerTab(body);
    else if (state.activeTab === "webhooks") renderWebhooksTab(body);
  }

  // ============================================================
  // TAB 1: COMPROBANTES SUNAT (Factura, Boleta, NC, ND, Anular)
  // ============================================================
  function renderDocumentosTab(container) {
    const series = (state.status && state.status.series) || { factura: "F001", boleta: "B001", notaCredito: "FC01", notaDebito: "FD01" };
    const today = new Date().toISOString().slice(0, 10);

    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div class="lg:col-span-7 pro-card p-5 rounded-xl space-y-4">
          <div class="flex items-center justify-between">
            <h4 class="text-sm font-bold text-slate-900 dark:text-white">Emitir / Validar Comprobante Electrónico</h4>
            <span class="text-[11px] font-mono text-slate-500">POST /documentos/enviar</span>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label class="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">Tipo</label>
              <select id="fv3-doc-tipo" onchange="window.FacturaloV3.onTipoDocChange()" class="w-full h-9 rounded-lg px-2.5 text-xs">
                <option value="03">03 - Boleta</option>
                <option value="01">01 - Factura</option>
                <option value="07">07 - Nota Crédito</option>
                <option value="08">08 - Nota Débito</option>
              </select>
            </div>
            <div>
              <label class="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">Serie</label>
              <input id="fv3-doc-serie" type="text" value="${escapeHtml(series.boleta)}" class="w-full h-9 rounded-lg px-3 text-xs font-mono uppercase">
            </div>
            <div>
              <label class="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">Moneda</label>
              <select id="fv3-doc-moneda" class="w-full h-9 rounded-lg px-2.5 text-xs">
                <option value="PEN">PEN (S/)</option>
                <option value="USD">USD ($)</option>
              </select>
            </div>
            <div>
              <label class="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">Fecha Emisión</label>
              <input id="fv3-doc-fecha" type="date" value="${today}" class="w-full h-9 rounded-lg px-2.5 text-xs">
            </div>
          </div>

          <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/10 space-y-3">
            <div class="text-xs font-semibold text-slate-700 dark:text-slate-200">Datos del Cliente (Autocompletado DNI / RUC)</div>
            <div class="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
              <div class="sm:col-span-4 flex gap-1.5">
                <input id="fv3-cli-doc" type="text" placeholder="DNI (8) o RUC (11)" class="flex-1 h-9 rounded-lg px-3 text-xs font-mono">
                <button type="button" onclick="window.FacturaloV3.lookupCliente()" class="px-2.5 h-9 rounded-lg border border-slate-200 dark:border-white/10 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-white/10" title="Consultar DNI/RUC en vivo">
                  <i class="ri-search-line"></i>
                </button>
              </div>
              <div class="sm:col-span-8">
                <input id="fv3-cli-nombre" type="text" placeholder="Nombre completo o Razón Social" class="w-full h-9 rounded-lg px-3 text-xs">
              </div>
              <div class="sm:col-span-7">
                <input id="fv3-cli-dir" type="text" placeholder="Dirección fiscal (opcional)" class="w-full h-9 rounded-lg px-3 text-xs">
              </div>
              <div class="sm:col-span-5">
                <input id="fv3-cli-email" type="email" placeholder="Correo para envío PDF (opcional)" class="w-full h-9 rounded-lg px-3 text-xs">
              </div>
            </div>
          </div>

          <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/10 space-y-3">
            <div class="text-xs font-semibold text-slate-700 dark:text-slate-200">Ítem / Servicio (IGV automático 18%)</div>
            <div class="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
              <div class="sm:col-span-6">
                <input id="fv3-item-desc" type="text" value="Servicio de Internet Fibra Óptica" placeholder="Descripción del bien o servicio" class="w-full h-9 rounded-lg px-3 text-xs">
              </div>
              <div class="sm:col-span-2">
                <input id="fv3-item-cant" type="number" min="1" step="1" value="1" placeholder="Cant." class="w-full h-9 rounded-lg px-2.5 text-xs font-mono">
              </div>
              <div class="sm:col-span-4">
                <input id="fv3-item-precio" type="number" min="0.01" step="0.01" value="80.00" placeholder="Precio Unit. (inc. IGV)" class="w-full h-9 rounded-lg px-3 text-xs font-mono">
              </div>
            </div>
          </div>

          <div class="flex items-center justify-end gap-2 pt-2">
            <button type="button" onclick="window.FacturaloV3.submitDocumento(true)" class="tn-btn tn-btn-secondary text-xs">
              <i class="ri-shield-check-line mr-1"></i>Validar sin Emitir
            </button>
            <button type="button" onclick="window.FacturaloV3.submitDocumento(false)" class="tn-btn tn-btn-primary text-xs">
              <i class="ri-send-plane-2-line mr-1"></i>Emitir a SUNAT
            </button>
          </div>
          <pre id="fv3-doc-result" class="hidden p-3 rounded-lg bg-slate-900 text-emerald-300 text-[11px] font-mono overflow-x-auto max-h-56"></pre>
        </div>

        <div class="lg:col-span-5 pro-card p-5 rounded-xl flex flex-col gap-3">
          <div class="flex items-center justify-between">
            <h4 class="text-sm font-bold text-slate-900 dark:text-white">Comprobantes Emitidos</h4>
            <button type="button" onclick="window.FacturaloV3.refreshDocs()" class="text-xs dynamic-primary-text hover:underline inline-flex items-center gap-1">
              <i class="ri-refresh-line"></i>Actualizar
            </button>
          </div>
          <div id="fv3-docs-list" class="space-y-2 overflow-y-auto max-h-[420px]">
            ${renderLocalDocsList()}
          </div>
        </div>
      </div>
    `;
  }

  function renderLocalDocsList() {
    if (!state.localDocs || state.localDocs.length === 0) {
      return `<div class="p-6 text-center text-xs text-slate-500 border border-dashed border-slate-200 dark:border-white/10 rounded-xl">Aún no se han emitido comprobantes desde TurboNetwork.</div>`;
    }
    return state.localDocs.map((d) => `
      <div class="p-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.02] space-y-1.5">
        <div class="flex items-center justify-between gap-2">
          <span class="text-xs font-bold font-mono text-slate-900 dark:text-white">${escapeHtml(d.numeroCompleto || d.facturaloId || d.id)}</span>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${/ACEPT/i.test(d.estadoSunat || "") ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" : /ANUL/i.test(d.estadoSunat || "") ? "bg-rose-500/15 text-rose-600" : "bg-amber-500/15 text-amber-600"}">${escapeHtml(d.estadoSunat || "ENVIADO")}</span>
        </div>
        <div class="text-[11px] text-slate-600 dark:text-slate-400 truncate">${escapeHtml(d.clienteNombre || "Cliente")} (${escapeHtml(d.clienteDocumento || "-")})</div>
        <div class="flex items-center justify-between text-[11px] text-slate-500">
          <span class="font-mono">${escapeHtml(d.moneda || "PEN")} ${Number(d.total || 0).toFixed(2)}</span>
          <div class="flex items-center gap-2">
            ${d.pdfUrl ? `<a href="${escapeHtml(d.pdfUrl)}" target="_blank" class="text-rose-500 hover:underline font-semibold">PDF</a>` : ""}
            ${d.xmlUrl ? `<a href="${escapeHtml(d.xmlUrl)}" target="_blank" class="text-blue-500 hover:underline font-semibold">XML</a>` : ""}
            ${d.cdrUrl ? `<a href="${escapeHtml(d.cdrUrl)}" target="_blank" class="text-emerald-500 hover:underline font-semibold">CDR</a>` : ""}
          </div>
        </div>
      </div>
    `).join("");
  }

  // ============================================================
  // TAB 2: GUÍAS DE REMISIÓN ELECTRÓNICA (GRE)
  // ============================================================
  function renderGuiasTab(container) {
    const sampleGuia = JSON.stringify({
      guia: {
        tipoDocumento: "09",
        serie: (state.status && state.status.series && state.status.series.guia) || "T001",
        fechaEmision: new Date().toISOString().slice(0, 10),
        motivoTraslado: "01",
        modalidadTraslado: "02",
        fechaInicioTraslado: new Date().toISOString().slice(0, 10),
        pesoTotal: 12.5,
        unidadPeso: "KGM",
        destinatario: { tipoDocumento: "6", numeroDocumento: "20100047218", nombre: "EMPRESA DESTINO S.A.C." },
        puntoPartida: { ubigeo: "150101", direccion: "AV. PRINCIPAL 123, LIMA" },
        puntoLlegada: { ubigeo: "150131", direccion: "AV. DESTINO 456, SAN ISIDRO" },
        items: [{ codigo: "EQ-ONT", descripcion: "Router ONT Wi-Fi 6 Dual Band", unidad: "NIU", cantidad: 5 }]
      }
    }, null, 2);

    container.innerHTML = `
      <div class="pro-card p-5 rounded-xl space-y-4">
        <div class="flex items-center justify-between flex-wrap gap-2">
          <div>
            <h4 class="text-sm font-bold text-slate-900 dark:text-white">Guías de Remisión Electrónica (Remitente 09 / Transportista 31)</h4>
            <p class="text-xs text-slate-500">Emite, valida o consulta el ticket SUNAT directamente contra Facturalo API v3.</p>
          </div>
          <span class="text-[11px] font-mono text-slate-500">POST /guias/enviar</span>
        </div>
        <textarea id="fv3-guia-json" rows="14" class="w-full rounded-xl p-3.5 text-xs font-mono bg-slate-950 text-sky-300 border border-slate-800">${escapeHtml(sampleGuia)}</textarea>
        <div class="flex items-center justify-end gap-2">
          <button type="button" onclick="window.FacturaloV3.submitGuia(true)" class="tn-btn tn-btn-secondary text-xs">Validar Guía</button>
          <button type="button" onclick="window.FacturaloV3.submitGuia(false)" class="tn-btn tn-btn-primary text-xs">Emitir Guía a SUNAT</button>
        </div>
        <pre id="fv3-guia-result" class="hidden p-3 rounded-lg bg-slate-900 text-emerald-300 text-[11px] font-mono overflow-x-auto max-h-64"></pre>
      </div>
    `;
  }

  // ============================================================
  // TAB 3: CONSULTAS EN VIVO (DNI, RUC, TC, PLACA, SOAT, LICENCIA)
  // ============================================================
  function renderConsultasTab(container) {
    container.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div class="pro-card p-4 rounded-xl space-y-2.5">
          <div class="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2"><i class="ri-user-search-line dynamic-primary-text"></i>Consulta DNI (RENIEC)</div>
          <div class="flex gap-2">
            <input id="fv3-q-dni" type="text" maxlength="8" placeholder="8 dígitos (ej: 27427864)" class="flex-1 h-9 rounded-lg px-3 text-xs font-mono">
            <button type="button" onclick="window.FacturaloV3.runConsulta('dni')" class="tn-btn tn-btn-primary h-9 text-xs">Buscar</button>
          </div>
        </div>

        <div class="pro-card p-4 rounded-xl space-y-2.5">
          <div class="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2"><i class="ri-building-line dynamic-primary-text"></i>Consulta RUC (SUNAT)</div>
          <div class="flex gap-2">
            <input id="fv3-q-ruc" type="text" maxlength="11" placeholder="11 dígitos (ej: 20552103816)" class="flex-1 h-9 rounded-lg px-3 text-xs font-mono">
            <button type="button" onclick="window.FacturaloV3.runConsulta('ruc')" class="tn-btn tn-btn-primary h-9 text-xs">Buscar</button>
          </div>
          <div class="flex gap-1.5">
            <button type="button" onclick="window.FacturaloV3.runConsulta('ruc-anexos')" class="flex-1 py-1 rounded-md border border-slate-200 dark:border-white/10 text-[11px] hover:bg-slate-100 dark:hover:bg-white/5">Ver Anexos</button>
            <button type="button" onclick="window.FacturaloV3.runConsulta('ruc-rep')" class="flex-1 py-1 rounded-md border border-slate-200 dark:border-white/10 text-[11px] hover:bg-slate-100 dark:hover:bg-white/5">Representantes</button>
          </div>
        </div>

        <div class="pro-card p-4 rounded-xl space-y-2.5">
          <div class="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2"><i class="ri-exchange-dollar-line dynamic-primary-text"></i>Tipo de Cambio (SBS / SUNAT)</div>
          <div class="flex gap-2">
            <input id="fv3-q-tc-fecha" type="date" value="${new Date().toISOString().slice(0, 10)}" class="flex-1 h-9 rounded-lg px-3 text-xs font-mono">
            <button type="button" onclick="window.FacturaloV3.runConsulta('tc')" class="tn-btn tn-btn-primary h-9 text-xs">Consultar</button>
          </div>
        </div>

        <div class="pro-card p-4 rounded-xl space-y-2.5">
          <div class="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2"><i class="ri-car-line dynamic-primary-text"></i>Placa Vehicular (SUNARP)</div>
          <div class="flex gap-2">
            <input id="fv3-q-placa" type="text" placeholder="Ej: F3H792" class="flex-1 h-9 rounded-lg px-3 text-xs font-mono uppercase">
            <button type="button" onclick="window.FacturaloV3.runConsulta('placa')" class="tn-btn tn-btn-primary h-9 text-xs">Placa</button>
            <button type="button" onclick="window.FacturaloV3.runConsulta('soat')" class="tn-btn tn-btn-secondary h-9 text-xs">SOAT</button>
          </div>
        </div>

        <div class="pro-card p-4 rounded-xl space-y-2.5">
          <div class="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2"><i class="ri-id-card-line dynamic-primary-text"></i>Licencia de Conducir (MTC)</div>
          <div class="flex gap-2">
            <input id="fv3-q-licencia" type="text" maxlength="8" placeholder="DNI del conductor" class="flex-1 h-9 rounded-lg px-3 text-xs font-mono">
            <button type="button" onclick="window.FacturaloV3.runConsulta('licencia')" class="tn-btn tn-btn-primary h-9 text-xs">Consultar</button>
          </div>
        </div>
      </div>

      <div class="mt-4 pro-card p-4 rounded-xl">
        <div class="text-xs font-semibold text-slate-600 dark:text-slate-300 mb-2">Respuesta en vivo de Facturalo API v3</div>
        <pre id="fv3-consulta-result" class="p-3.5 rounded-lg bg-slate-950 text-emerald-300 text-[11px] font-mono overflow-x-auto max-h-72">Ejecuta cualquier consulta arriba para ver la respuesta JSON...</pre>
      </div>
    `;
  }

  // ============================================================
  // TAB 4: EXPLORADOR COMPLETO DE 19 MÓDULOS / 113 ENDPOINTS
  // ============================================================
  function renderExplorerTab(container) {
    const modules = (state.catalog && state.catalog.modules) || [];
    const currentMod = modules.find((m) => m.id === state.activeModuleId) || modules[0];
    if (!state.selectedEndpoint && currentMod && currentMod.endpoints.length) {
      state.selectedEndpoint = currentMod.endpoints[0];
    }
    const ep = state.selectedEndpoint;

    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <!-- Sidebar Módulos -->
        <div class="lg:col-span-4 space-y-2 max-h-[520px] overflow-y-auto pr-1">
          ${modules.map((m) => `
            <button type="button" onclick="window.FacturaloV3.selectModule('${m.id}')" class="w-full text-left p-3 rounded-xl border transition-colors ${m.id === (currentMod && currentMod.id) ? "dynamic-primary-border dynamic-primary-subtle" : "border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.02] hover:bg-slate-50 dark:hover:bg-white/5"}">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2"><i class="${m.icon}"></i>${escapeHtml(m.name)}</span>
                <span class="px-1.5 py-0.5 rounded-md text-[10px] font-mono bg-slate-200/70 dark:bg-white/10">${m.endpoints.length}</span>
              </div>
              <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">${escapeHtml(m.description)}</p>
            </button>
          `).join("")}
        </div>

        <!-- Endpoints + Runner -->
        <div class="lg:col-span-8 space-y-4">
          <div class="pro-card p-4 rounded-xl space-y-2">
            <div class="text-xs font-bold text-slate-900 dark:text-white">${escapeHtml(currentMod ? currentMod.name : "Endpoints")}</div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
              ${(currentMod ? currentMod.endpoints : []).map((e) => {
                const mColor = e.method === "GET" ? "bg-emerald-500/15 text-emerald-600" : e.method === "POST" ? "bg-blue-500/15 text-blue-600" : e.method === "DELETE" ? "bg-rose-500/15 text-rose-600" : "bg-amber-500/15 text-amber-600";
                const isSel = ep && ep.id === e.id;
                return `
                  <button type="button" onclick="window.FacturaloV3.selectEndpoint('${e.id}')" class="text-left p-2.5 rounded-lg border transition-colors ${isSel ? "dynamic-primary-border dynamic-primary-subtle" : "border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5"}">
                    <div class="flex items-center gap-1.5">
                      <span class="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold ${mColor}">${e.method}</span>
                      <span class="text-[11px] font-mono truncate text-slate-800 dark:text-slate-200">${escapeHtml(e.path)}</span>
                    </div>
                    <div class="text-[11px] text-slate-500 dark:text-slate-400 mt-1 truncate">${escapeHtml(e.summary)}</div>
                  </button>
                `;
              }).join("")}
            </div>
          </div>

          ${ep ? `
          <div class="pro-card p-4 rounded-xl space-y-3">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <div class="text-xs font-bold text-slate-900 dark:text-white">${escapeHtml(ep.summary)}</div>
              <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300">Token: ${ep.tokenType === "account" ? "user_sk_ (Cuenta)" : "sk_test_ / sk_live_"}</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-12 gap-2">
              <div class="sm:col-span-2">
                <input id="fv3-exp-method" type="text" readonly value="${ep.method}" class="w-full h-9 rounded-lg px-2.5 text-xs font-mono font-bold text-center">
              </div>
              <div class="sm:col-span-7">
                <input id="fv3-exp-path" type="text" value="${escapeHtml(ep.path)}" class="w-full h-9 rounded-lg px-3 text-xs font-mono" placeholder="/ruta/{parametro}">
              </div>
              <div class="sm:col-span-3">
                <button type="button" onclick="window.FacturaloV3.runExplorerEndpoint()" class="w-full tn-btn tn-btn-primary h-9 text-xs">
                  <i class="ri-play-fill mr-1"></i>Ejecutar
                </button>
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input id="fv3-exp-query" type="text" placeholder="Query string opcional (ej: page=1&perPage=20)" class="w-full h-9 rounded-lg px-3 text-xs font-mono">
              <input id="fv3-exp-idem" type="text" placeholder="Idempotency-Key opcional" class="w-full h-9 rounded-lg px-3 text-xs font-mono">
            </div>
            ${ep.method !== "GET" && ep.method !== "DELETE" ? `
              <textarea id="fv3-exp-body" rows="6" placeholder='{"clave": "valor"}' class="w-full rounded-lg p-3 text-xs font-mono bg-slate-950 text-sky-300 border border-slate-800">{}</textarea>
            ` : ""}
            <pre id="fv3-exp-result" class="p-3 rounded-lg bg-slate-950 text-emerald-300 text-[11px] font-mono overflow-x-auto max-h-60">Listo para ejecutar ${ep.method} ${escapeHtml(ep.path)}...</pre>
          </div>
          ` : ""}
        </div>
      </div>
    `;
  }

  // ============================================================
  // TAB 5: WEBHOOKS & AUDITORÍA
  // ============================================================
  function renderWebhooksTab(container) {
    const whUrl = (state.status && state.status.webhookReceiverUrl) || `${location.origin}/api/webhooks/facturalo/${getTenantId()}`;
    container.innerHTML = `
      <div class="space-y-4">
        <div class="pro-card p-5 rounded-xl space-y-3">
          <h4 class="text-sm font-bold text-slate-900 dark:text-white">Receptor de Webhooks Facturalo (HMAC-SHA256)</h4>
          <p class="text-xs text-slate-500">Registra esta URL en tu consola de Facturalo (Desarrolladores &gt; Webhooks) para recibir en tiempo real <code>documento.sunat.respuesta</code>, <code>documento.anulado</code>, <code>guia.sunat.respuesta</code> y más.</p>
          <div class="flex items-center gap-2">
            <input id="fv3-wh-url" type="text" readonly value="${escapeHtml(whUrl)}" class="flex-1 h-9 rounded-lg px-3 text-xs font-mono">
            <button type="button" onclick="navigator.clipboard?.writeText(document.getElementById('fv3-wh-url').value); window.showToast?.('URL de Webhook copiada', 'success')" class="tn-btn tn-btn-secondary h-9 text-xs">Copiar URL</button>
          </div>
        </div>

        <div class="pro-card p-5 rounded-xl space-y-3">
          <div class="flex items-center justify-between">
            <h4 class="text-sm font-bold text-slate-900 dark:text-white">Últimos Webhooks Recibidos (${state.webhookLogs.length})</h4>
            <button type="button" onclick="window.FacturaloV3.refreshWebhooks()" class="text-xs dynamic-primary-text hover:underline">Actualizar</button>
          </div>
          <div class="space-y-2 max-h-80 overflow-y-auto">
            ${state.webhookLogs.length === 0
              ? `<div class="p-6 text-center text-xs text-slate-500 border border-dashed border-slate-200 dark:border-white/10 rounded-xl">Aún no se han recibido eventos webhook de Facturalo.</div>`
              : state.webhookLogs.map((l) => `
                <div class="p-3 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.02] text-xs space-y-1">
                  <div class="flex items-center justify-between">
                    <span class="font-mono font-bold text-slate-900 dark:text-white">${escapeHtml(l.event)}</span>
                    <span class="text-[10px] font-mono text-slate-500">${escapeHtml(l.receivedAt)}</span>
                  </div>
                  <pre class="text-[10px] font-mono text-slate-500 overflow-x-auto max-h-24">${escapeHtml(JSON.stringify(l.payload, null, 2))}</pre>
                </div>
              `).join("")
            }
          </div>
        </div>
      </div>
    `;
  }

  // ============================================================
  // ACCIONES PÚBLICAS
  // ============================================================
  window.FacturaloV3 = {
    async open(initialTab) {
      const modal = ensureModal();
      modal.classList.remove("hidden");
      modal.classList.add("flex");
      if (initialTab) state.activeTab = initialTab;

      const [stRes, catRes, docsRes, whRes] = await Promise.all([
        apiJson(`/api/facturalo/status?tenantId=${encodeURIComponent(getTenantId())}`),
        state.catalog ? Promise.resolve({ ok: true, data: state.catalog }) : apiJson("/api/facturalo/catalog"),
        apiJson(`/api/facturalo/local-documents?tenantId=${encodeURIComponent(getTenantId())}`),
        apiJson(`/api/facturalo/webhooks/logs?tenantId=${encodeURIComponent(getTenantId())}`),
      ]);

      if (stRes.ok && stRes.data && stRes.data.data) state.status = stRes.data.data;
      if (catRes.ok && catRes.data) state.catalog = catRes.data;
      if (docsRes.ok && docsRes.data) state.localDocs = docsRes.data.data || [];
      if (whRes.ok && whRes.data) state.webhookLogs = whRes.data.data || [];

      const envBadge = document.getElementById("fv3-env-badge");
      if (envBadge && state.status) {
        const env = state.status.environment;
        envBadge.textContent = env === "live" ? "Producción (sk_live)" : env === "demo" ? "Demo SUNAT (sk_test)" : env === "account" ? "Cuenta (user_sk)" : "Sin Token";
        envBadge.className = env === "live"
          ? "px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
          : env === "demo"
            ? "px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/20"
            : "px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-200 dark:bg-white/10 text-slate-600 dark:text-slate-300";
      }

      renderBody();
    },

    close() {
      const modal = document.getElementById("facturalo-v3-studio-modal");
      if (modal) {
        modal.classList.add("hidden");
        modal.classList.remove("flex");
      }
    },

    setTab(tab) {
      state.activeTab = tab;
      renderBody();
    },

    selectModule(modId) {
      state.activeModuleId = modId;
      const mod = (state.catalog && state.catalog.modules || []).find((m) => m.id === modId);
      state.selectedEndpoint = mod && mod.endpoints[0] ? mod.endpoints[0] : null;
      renderBody();
    },

    selectEndpoint(epId) {
      for (const m of (state.catalog && state.catalog.modules || [])) {
        const found = m.endpoints.find((e) => e.id === epId);
        if (found) {
          state.selectedEndpoint = found;
          break;
        }
      }
      renderBody();
    },

    onTipoDocChange() {
      const tipo = document.getElementById("fv3-doc-tipo")?.value || "03";
      const serieEl = document.getElementById("fv3-doc-serie");
      const s = (state.status && state.status.series) || {};
      if (serieEl) {
        serieEl.value = tipo === "01" ? (s.factura || "F001") : tipo === "07" ? (s.notaCredito || "FC01") : tipo === "08" ? (s.notaDebito || "FD01") : (s.boleta || "B001");
      }
    },

    async lookupCliente() {
      const doc = (document.getElementById("fv3-cli-doc")?.value || "").replace(/\D/g, "");
      if (doc.length !== 8 && doc.length !== 11) {
        toast("Ingresa un DNI (8 dígitos) o RUC (11 dígitos)", "warning");
        return;
      }
      const url = doc.length === 11
        ? `/api/facturalo/consulta/ruc/${doc}?tenantId=${encodeURIComponent(getTenantId())}`
        : `/api/facturalo/consulta/dni/${doc}?tenantId=${encodeURIComponent(getTenantId())}`;
      const res = await apiJson(url);
      if (res.ok && res.data && res.data.data) {
        const d = res.data.data;
        const name = d.razonSocial || d.nombreCompleto || d.nombre || [d.nombres, d.apellidoPaterno, d.apellidoMaterno].filter(Boolean).join(" ");
        const dir = d.direccion || d.direccionCompleta || "";
        if (name) document.getElementById("fv3-cli-nombre").value = name;
        if (dir) document.getElementById("fv3-cli-dir").value = dir;
        toast("Datos completados desde Facturalo API", "success");
      } else {
        toast((res.data && res.data.message) || "No se encontró el documento", "error");
      }
    },

    async submitDocumento(onlyValidate) {
      const tipo = document.getElementById("fv3-doc-tipo")?.value || "03";
      const serie = (document.getElementById("fv3-doc-serie")?.value || "B001").trim().toUpperCase();
      const moneda = document.getElementById("fv3-doc-moneda")?.value || "PEN";
      const fechaEmision = document.getElementById("fv3-doc-fecha")?.value || new Date().toISOString().slice(0, 10);
      const cliDoc = (document.getElementById("fv3-cli-doc")?.value || "00000000").replace(/\D/g, "");
      const cliNombre = (document.getElementById("fv3-cli-nombre")?.value || "CLIENTES VARIOS").trim();
      const cliDir = (document.getElementById("fv3-cli-dir")?.value || "").trim();
      const cliEmail = (document.getElementById("fv3-cli-email")?.value || "").trim();
      const desc = (document.getElementById("fv3-item-desc")?.value || "Servicio").trim();
      const cant = Number(document.getElementById("fv3-item-cant")?.value || 1);
      const precio = Number(document.getElementById("fv3-item-precio")?.value || 0);

      const payload = {
        documento: {
          tipoDocumento: tipo,
          serie,
          fechaEmision,
          moneda,
          formaPago: "Contado",
          cliente: {
            tipoDocumento: cliDoc.length === 11 ? "6" : cliDoc.length === 8 ? "1" : "0",
            numeroDocumento: cliDoc || "00000000",
            nombre: cliNombre,
            direccion: cliDir || undefined,
            email: cliEmail || undefined,
          },
          items: [{ codigo: "ITEM-01", descripcion: desc, unidad: "ZZ", cantidad: cant, precioUnitario: precio, afectacionIgv: "10" }],
        },
      };

      const endpoint = onlyValidate ? "/api/facturalo/documentos/validar" : "/api/facturalo/documentos/enviar";
      const res = await apiJson(`${endpoint}?tenantId=${encodeURIComponent(getTenantId())}`, {
        method: "POST",
        body: JSON.stringify(payload),
      });
      const out = document.getElementById("fv3-doc-result");
      if (out) {
        out.classList.remove("hidden");
        out.textContent = JSON.stringify(res.data || res, null, 2);
      }
      if (res.ok) {
        toast(onlyValidate ? "Documento validado correctamente" : "Comprobante enviado a SUNAT vía Facturalo", "success");
        if (!onlyValidate) await this.refreshDocs();
      } else {
        toast((res.data && res.data.message) || "Error en Facturalo API", "error");
      }
    },

    async refreshDocs() {
      const r = await apiJson(`/api/facturalo/local-documents?tenantId=${encodeURIComponent(getTenantId())}`);
      if (r.ok && r.data) {
        state.localDocs = r.data.data || [];
        const el = document.getElementById("fv3-docs-list");
        if (el) el.innerHTML = renderLocalDocsList();
      }
    },

    async submitGuia(onlyValidate) {
      const raw = document.getElementById("fv3-guia-json")?.value || "{}";
      let body;
      try { body = JSON.parse(raw); } catch (e) { toast("JSON inválido: " + e.message, "error"); return; }
      const url = onlyValidate ? "/api/facturalo/guias/validar" : "/api/facturalo/guias/enviar";
      const res = await apiJson(`${url}?tenantId=${encodeURIComponent(getTenantId())}`, { method: "POST", body: JSON.stringify(body) });
      const out = document.getElementById("fv3-guia-result");
      if (out) { out.classList.remove("hidden"); out.textContent = JSON.stringify(res.data || res, null, 2); }
      toast(res.ok ? (onlyValidate ? "Guía válida" : "Guía enviada a SUNAT") : ((res.data && res.data.message) || "Error al procesar guía"), res.ok ? "success" : "error");
    },

    async runConsulta(kind) {
      const t = encodeURIComponent(getTenantId());
      let url = "";
      if (kind === "dni") url = `/api/facturalo/consulta/dni/${encodeURIComponent(document.getElementById("fv3-q-dni")?.value || "")}?tenantId=${t}`;
      else if (kind === "ruc") url = `/api/facturalo/consulta/ruc/${encodeURIComponent(document.getElementById("fv3-q-ruc")?.value || "")}?tenantId=${t}`;
      else if (kind === "ruc-anexos") url = `/api/facturalo/consulta/ruc/${encodeURIComponent(document.getElementById("fv3-q-ruc")?.value || "")}/anexos?tenantId=${t}`;
      else if (kind === "ruc-rep") url = `/api/facturalo/consulta/ruc/${encodeURIComponent(document.getElementById("fv3-q-ruc")?.value || "")}/representantes?tenantId=${t}`;
      else if (kind === "tc") url = `/api/facturalo/consulta/tipo-cambio?fecha=${encodeURIComponent(document.getElementById("fv3-q-tc-fecha")?.value || "")}&tenantId=${t}`;
      else if (kind === "placa") url = `/api/facturalo/consulta/placa/${encodeURIComponent(document.getElementById("fv3-q-placa")?.value || "")}?tenantId=${t}`;
      else if (kind === "soat") url = `/api/facturalo/consulta/placa/${encodeURIComponent(document.getElementById("fv3-q-placa")?.value || "")}/soat?tenantId=${t}`;
      else if (kind === "licencia") url = `/api/facturalo/consulta/licencia/${encodeURIComponent(document.getElementById("fv3-q-licencia")?.value || "")}?tenantId=${t}`;

      const out = document.getElementById("fv3-consulta-result");
      if (out) out.textContent = "Consultando Facturalo API v3...";
      const res = await apiJson(url);
      if (out) out.textContent = JSON.stringify(res.data || res, null, 2);
      if (!res.ok) toast((res.data && res.data.message) || "Error en la consulta", "error");
    },

    async runExplorerEndpoint() {
      const method = (document.getElementById("fv3-exp-method")?.value || "GET").toUpperCase();
      const rawPath = (document.getElementById("fv3-exp-path")?.value || "").trim().replace(/^\/+/, "");
      const qs = (document.getElementById("fv3-exp-query")?.value || "").trim().replace(/^\?/, "");
      const idem = (document.getElementById("fv3-exp-idem")?.value || "").trim();
      const bodyEl = document.getElementById("fv3-exp-body");
      const out = document.getElementById("fv3-exp-result");

      if (/\{[^}]+\}/.test(rawPath)) {
        toast("Reemplaza los parámetros entre llaves {param} en la ruta antes de ejecutar", "warning");
        return;
      }

      let body = undefined;
      if (bodyEl && method !== "GET" && method !== "DELETE") {
        try { body = JSON.stringify(JSON.parse(bodyEl.value || "{}")); } catch (e) { toast("JSON inválido en el cuerpo", "error"); return; }
      }

      const url = `/api/facturalo/v3/${rawPath}?tenantId=${encodeURIComponent(getTenantId())}${qs ? "&" + qs : ""}`;
      const extraHeaders = idem ? { "Idempotency-Key": idem } : {};
      if (out) out.textContent = `Ejecutando ${method} /${rawPath}...`;

      const res = await apiJson(url, { method, headers: getHeaders(extraHeaders), body });
      if (res.binary) {
        const dlUrl = URL.createObjectURL(res.binary);
        const a = document.createElement("a");
        a.href = dlUrl;
        a.download = rawPath.split("/").pop() || "facturalo-export";
        a.click();
        if (out) out.textContent = `Archivo descargado (${res.contentType}, ${res.binary.size} bytes).`;
        toast("Archivo descargado correctamente", "success");
        return;
      }
      if (out) out.textContent = JSON.stringify(res.data || res, null, 2);
    },

    async refreshWebhooks() {
      const r = await apiJson(`/api/facturalo/webhooks/logs?tenantId=${encodeURIComponent(getTenantId())}`);
      if (r.ok && r.data) {
        state.webhookLogs = r.data.data || [];
        renderBody();
      }
    },

    async emitFromInvoice(invoiceId, tipoDocumento) {
      const res = await apiJson(`/api/facturalo/invoices/${encodeURIComponent(invoiceId)}/emit?tenantId=${encodeURIComponent(getTenantId())}`, {
        method: "POST",
        body: JSON.stringify({ tipoDocumento: tipoDocumento || undefined }),
      });
      if (res.ok) {
        toast("Comprobante SUNAT emitido correctamente vía Facturalo", "success");
      } else {
        toast((res.data && res.data.message) || "No se pudo emitir el comprobante SUNAT", "error");
      }
      return res;
    },
  };
})();
