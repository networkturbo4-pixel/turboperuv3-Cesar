/**
 * Material Design 3 Controls para Formulario de Actas de Instalación (#tab-actas)
 * - Calendario M3 moderno (Date Picker)
 * - Selector de Hora M3 moderno (Time Picker)
 * - Desplegables M3 modernos para todos los <select> del formulario
 * Soporte completo de alto contraste para Modo Claro y Modo Oscuro.
 */
(function () {
  if (window.__actaM3ControlsInit) return;
  window.__actaM3ControlsInit = true;

  const MONTHS_ES = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
  ];
  const DAYS_ES = ["Do", "Lu", "Ma", "Mi", "Ju", "Vi", "Sa"];

  let activePopover = null;
  let activeAnchor = null;

  function isDark() {
    return document.documentElement.classList.contains("dark");
  }

  function closePopover() {
    if (activePopover) {
      activePopover.remove();
      activePopover = null;
      activeAnchor = null;
    }
  }

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function triggerChange(el) {
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function positionPopover(pop, anchor, minWidth) {
    document.body.appendChild(pop);
    const rect = anchor.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const width = Math.max(minWidth || 280, Math.min(rect.width, 360));
    pop.style.width = `${Math.min(width, vw - 20)}px`;

    const popRect = pop.getBoundingClientRect();
    let top = rect.bottom + 8;
    if (top + popRect.height > vh - 12 && rect.top - popRect.height - 8 > 10) {
      top = rect.top - popRect.height - 8;
    }
    let left = rect.left;
    if (left + popRect.width > vw - 12) {
      left = Math.max(10, vw - popRect.width - 12);
    }
    pop.style.top = `${Math.max(10, top)}px`;
    pop.style.left = `${Math.max(10, left)}px`;
  }

  function createPopoverShell() {
    const pop = document.createElement("div");
    pop.className = "m3-acta-popover fixed z-[310] rounded-[24px] p-4 shadow-2xl border select-none";
    if (isDark()) {
      pop.style.background = "var(--surface-dark, #16161a)";
      pop.style.borderColor = "var(--border-dark, rgba(255,255,255,0.14))";
      pop.style.color = "#f8fafc";
      pop.style.boxShadow = "0 20px 50px rgba(0,0,0,0.65)";
    } else {
      pop.style.background = "var(--surface-light, #ffffff)";
      pop.style.borderColor = "var(--border-light, rgba(15,23,42,0.14))";
      pop.style.color = "#0f172a";
      pop.style.boxShadow = "0 18px 44px rgba(15,23,42,0.16)";
    }
    pop.addEventListener("mousedown", (e) => e.stopPropagation());
    pop.addEventListener("click", (e) => e.stopPropagation());
    return pop;
  }

  // =========================================================================
  // 1. CALENDARIO M3 MODERNO (DATE PICKER)
  // =========================================================================
  function openM3DatePicker(input) {
    if (activeAnchor === input) {
      closePopover();
      return;
    }
    closePopover();
    activeAnchor = input;

    const today = new Date();
    let selected = null;
    if (/^\d{4}-\d{2}-\d{2}$/.test(input.value || "")) {
      const [y, m, d] = input.value.split("-").map(Number);
      selected = new Date(y, m - 1, d);
    }
    let viewYear = selected ? selected.getFullYear() : today.getFullYear();
    let viewMonth = selected ? selected.getMonth() : today.getMonth();

    const pop = createPopoverShell();
    activePopover = pop;

    const render = () => {
      const dark = isDark();
      const subtleBg = dark ? "rgba(255,255,255,0.07)" : "#f1f5f9";
      const mutedTxt = dark ? "#94a3b8" : "#64748b";
      const firstDay = new Date(viewYear, viewMonth, 1).getDay();
      const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

      let cellsHtml = "";
      for (let i = 0; i < firstDay; i++) {
        cellsHtml += `<div></div>`;
      }
      for (let d = 1; d <= daysInMonth; d++) {
        const isToday = d === today.getDate() && viewMonth === today.getMonth() && viewYear === today.getFullYear();
        const isSel = selected && d === selected.getDate() && viewMonth === selected.getMonth() && viewYear === selected.getFullYear();
        const style = isSel
          ? `background:var(--brand-primary,#2563eb);color:#ffffff;font-weight:700;`
          : isToday
            ? `border:1.5px solid var(--brand-primary,#2563eb);color:${dark ? "#ffffff" : "#0f172a"};font-weight:700;`
            : `color:${dark ? "#e2e8f0" : "#1e293b"};`;
        cellsHtml += `
          <button type="button" data-day="${d}"
            class="h-9 w-9 mx-auto rounded-full text-xs flex items-center justify-center transition hover:opacity-90"
            style="${style}">${d}</button>`;
      }

      pop.innerHTML = `
        <div class="flex items-center justify-between gap-2 mb-3">
          <button type="button" data-nav="-1" class="w-9 h-9 rounded-full flex items-center justify-center transition" style="background:${subtleBg}">
            <i class="ri-arrow-left-s-line text-lg"></i>
          </button>
          <div class="text-sm font-bold tracking-tight">${MONTHS_ES[viewMonth]} ${viewYear}</div>
          <button type="button" data-nav="1" class="w-9 h-9 rounded-full flex items-center justify-center transition" style="background:${subtleBg}">
            <i class="ri-arrow-right-s-line text-lg"></i>
          </button>
        </div>
        <div class="grid grid-cols-7 gap-1 text-center mb-1.5">
          ${DAYS_ES.map((d) => `<div class="text-[11px] font-semibold" style="color:${mutedTxt}">${d}</div>`).join("")}
        </div>
        <div class="grid grid-cols-7 gap-1 text-center">${cellsHtml}</div>
        <div class="flex items-center justify-between gap-2 mt-3.5 pt-3" style="border-top:1px solid ${dark ? "rgba(255,255,255,0.10)" : "rgba(15,23,42,0.08)"}">
          <div class="flex items-center gap-1.5">
            <button type="button" data-quick="today" class="px-3 py-1.5 rounded-full text-xs font-semibold" style="background:rgba(var(--brand-primary-rgb,37,99,235),0.16);color:${dark ? "#ffffff" : "var(--brand-primary,#2563eb)"}">Hoy</button>
            <button type="button" data-quick="yesterday" class="px-3 py-1.5 rounded-full text-xs font-semibold" style="background:${subtleBg}">Ayer</button>
          </div>
          <button type="button" data-quick="clear" class="px-3 py-1.5 rounded-full text-xs font-semibold" style="color:${mutedTxt}">Limpiar</button>
        </div>
      `;

      pop.querySelectorAll("[data-nav]").forEach((b) => {
        b.onclick = () => {
          viewMonth += Number(b.getAttribute("data-nav"));
          if (viewMonth < 0) { viewMonth = 11; viewYear--; }
          if (viewMonth > 11) { viewMonth = 0; viewYear++; }
          render();
        };
      });
      pop.querySelectorAll("[data-day]").forEach((b) => {
        b.onclick = () => {
          const day = Number(b.getAttribute("data-day"));
          input.value = `${viewYear}-${pad2(viewMonth + 1)}-${pad2(day)}`;
          triggerChange(input);
          closePopover();
        };
      });
      pop.querySelector("[data-quick='today']").onclick = () => {
        const t = new Date();
        input.value = `${t.getFullYear()}-${pad2(t.getMonth() + 1)}-${pad2(t.getDate())}`;
        triggerChange(input);
        closePopover();
      };
      pop.querySelector("[data-quick='yesterday']").onclick = () => {
        const y = new Date(Date.now() - 86400000);
        input.value = `${y.getFullYear()}-${pad2(y.getMonth() + 1)}-${pad2(y.getDate())}`;
        triggerChange(input);
        closePopover();
      };
      pop.querySelector("[data-quick='clear']").onclick = () => {
        input.value = "";
        triggerChange(input);
        closePopover();
      };
    };

    render();
    positionPopover(pop, input, 304);
  }

  // =========================================================================
  // 2. SELECTOR DE HORA M3 MODERNO (TIME PICKER)
  // =========================================================================
  function openM3TimePicker(input) {
    if (activeAnchor === input) {
      closePopover();
      return;
    }
    closePopover();
    activeAnchor = input;

    const now = new Date();
    let hour = now.getHours();
    let minute = now.getMinutes();
    if (/^\d{2}:\d{2}/.test(input.value || "")) {
      const [h, m] = input.value.split(":").map(Number);
      if (!isNaN(h)) hour = h;
      if (!isNaN(m)) minute = m;
    }

    const pop = createPopoverShell();
    activePopover = pop;

    const render = () => {
      const dark = isDark();
      const subtleBg = dark ? "rgba(255,255,255,0.07)" : "#f1f5f9";
      const mutedTxt = dark ? "#94a3b8" : "#64748b";

      const hoursHtml = Array.from({ length: 24 }, (_, h) => {
        const act = h === hour;
        return `<button type="button" data-h="${h}" class="h-8 rounded-xl text-xs font-mono font-semibold transition" style="${act ? "background:var(--brand-primary,#2563eb);color:#ffffff;" : `background:${subtleBg};color:${dark ? "#e2e8f0" : "#1e293b"};`}">${pad2(h)}</button>`;
      }).join("");

      const mins = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];
      const minsHtml = mins.map((m) => {
        const act = m === minute;
        return `<button type="button" data-m="${m}" class="h-8 rounded-xl text-xs font-mono font-semibold transition" style="${act ? "background:var(--brand-primary,#2563eb);color:#ffffff;" : `background:${subtleBg};color:${dark ? "#e2e8f0" : "#1e293b"};`}">${pad2(m)}</button>`;
      }).join("");

      pop.innerHTML = `
        <div class="flex items-center justify-between gap-2 mb-3">
          <div class="text-xs font-bold uppercase tracking-wider" style="color:${mutedTxt}">Seleccionar hora</div>
          <div class="px-3 py-1 rounded-full text-base font-mono font-bold tabular-nums" style="background:rgba(var(--brand-primary-rgb,37,99,235),0.15);color:${dark ? "#ffffff" : "var(--brand-primary,#2563eb)"}">${pad2(hour)}:${pad2(minute)}</div>
        </div>
        <div class="space-y-3">
          <div>
            <div class="text-[11px] font-semibold mb-1.5" style="color:${mutedTxt}">Hora (00–23)</div>
            <div class="grid grid-cols-6 gap-1.5">${hoursHtml}</div>
          </div>
          <div>
            <div class="text-[11px] font-semibold mb-1.5" style="color:${mutedTxt}">Minutos</div>
            <div class="grid grid-cols-6 gap-1.5">${minsHtml}</div>
          </div>
        </div>
        <div class="flex items-center justify-between gap-2 mt-3.5 pt-3" style="border-top:1px solid ${dark ? "rgba(255,255,255,0.10)" : "rgba(15,23,42,0.08)"}">
          <div class="flex items-center gap-1.5">
            <button type="button" data-tquick="now" class="px-3 py-1.5 rounded-full text-xs font-semibold" style="background:${subtleBg}">Ahora</button>
            <button type="button" data-tquick="plus30" class="px-3 py-1.5 rounded-full text-xs font-semibold" style="background:${subtleBg}">+30m</button>
          </div>
          <button type="button" data-tquick="apply" class="px-4 py-1.5 rounded-full text-xs font-bold text-white" style="background:var(--brand-primary,#2563eb)">Aplicar</button>
        </div>
      `;

      pop.querySelectorAll("[data-h]").forEach((b) => {
        b.onclick = () => { hour = Number(b.getAttribute("data-h")); render(); };
      });
      pop.querySelectorAll("[data-m]").forEach((b) => {
        b.onclick = () => { minute = Number(b.getAttribute("data-m")); render(); };
      });
      pop.querySelector("[data-tquick='now']").onclick = () => {
        const n = new Date();
        input.value = `${pad2(n.getHours())}:${pad2(n.getMinutes())}`;
        triggerChange(input);
        closePopover();
      };
      pop.querySelector("[data-tquick='plus30']").onclick = () => {
        const d = new Date(2000, 0, 1, hour, minute + 30);
        hour = d.getHours();
        minute = d.getMinutes();
        input.value = `${pad2(hour)}:${pad2(minute)}`;
        triggerChange(input);
        closePopover();
      };
      pop.querySelector("[data-tquick='apply']").onclick = () => {
        input.value = `${pad2(hour)}:${pad2(minute)}`;
        triggerChange(input);
        closePopover();
      };
    };

    render();
    positionPopover(pop, input, 310);
  }

  // =========================================================================
  // 3. DESPLEGABLES M3 MODERNOS PARA TODOS LOS <select> DE #tab-actas
  // =========================================================================
  function openM3SelectMenu(selectEl, triggerBtn) {
    if (activeAnchor === triggerBtn) {
      closePopover();
      return;
    }
    closePopover();
    activeAnchor = triggerBtn;

    const pop = createPopoverShell();
    pop.style.padding = "10px";
    activePopover = pop;

    const options = Array.from(selectEl.options || []);
    const showSearch = options.length > 6;
    let filterText = "";

    const render = () => {
      const dark = isDark();
      const subtleBg = dark ? "rgba(255,255,255,0.07)" : "#f1f5f9";
      const mutedTxt = dark ? "#94a3b8" : "#64748b";
      const q = filterText.trim().toLowerCase();
      const filtered = options.filter((o) => !q || (o.textContent || "").toLowerCase().includes(q));

      const itemsHtml = filtered.length
        ? filtered.map((o) => {
            const isSel = o.value === selectEl.value;
            return `
              <button type="button" data-val="${encodeURIComponent(o.value)}"
                class="w-full text-left px-3 py-2.5 rounded-xl text-xs font-medium flex items-center justify-between gap-2 transition"
                style="${isSel ? `background:rgba(var(--brand-primary-rgb,37,99,235),${dark ? "0.28" : "0.14"});color:${dark ? "#ffffff" : "var(--brand-primary,#1d4ed8)"};font-weight:700;` : `color:${dark ? "#f1f5f9" : "#0f172a"};`}">
                <span class="truncate">${o.textContent || ""}</span>
                ${isSel ? `<i class="ri-check-line text-sm flex-shrink-0"></i>` : ""}
              </button>`;
          }).join("")
        : `<div class="px-3 py-4 text-center text-xs" style="color:${mutedTxt}">Sin resultados</div>`;

      pop.innerHTML = `
        ${showSearch ? `
          <div class="mb-2">
            <input type="text" data-m3-sel-search value="${filterText.replace(/"/g, "&quot;")}" placeholder="Buscar opción..."
              class="w-full px-3 py-2 rounded-xl text-xs outline-none"
              style="background:${subtleBg};color:${dark ? "#f8fafc" : "#0f172a"};border:1px solid ${dark ? "rgba(255,255,255,0.12)" : "rgba(15,23,42,0.12)"}" />
          </div>
        ` : ""}
        <div class="max-h-64 overflow-y-auto space-y-0.5 pr-0.5">${itemsHtml}</div>
      `;

      const sInp = pop.querySelector("[data-m3-sel-search]");
      if (sInp) {
        sInp.focus();
        sInp.setSelectionRange(sInp.value.length, sInp.value.length);
        sInp.oninput = (ev) => {
          filterText = ev.target.value;
          render();
        };
      }

      pop.querySelectorAll("[data-val]").forEach((btn) => {
        btn.onclick = () => {
          selectEl.value = decodeURIComponent(btn.getAttribute("data-val"));
          triggerChange(selectEl);
          syncSelectTriggerLabel(selectEl, triggerBtn);
          closePopover();
        };
      });
    };

    render();
    positionPopover(pop, triggerBtn, Math.max(240, triggerBtn.getBoundingClientRect().width));
  }

  function syncSelectTriggerLabel(selectEl, triggerBtn) {
    const labelSpan = triggerBtn.querySelector("[data-m3-sel-label]");
    if (!labelSpan) return;
    const opt = selectEl.options && selectEl.selectedIndex >= 0 ? selectEl.options[selectEl.selectedIndex] : null;
    labelSpan.textContent = opt ? opt.textContent : "Seleccionar...";
  }

  function enhanceSelect(selectEl) {
    if (!selectEl || selectEl.dataset.m3Enhanced === "1") return;
    selectEl.dataset.m3Enhanced = "1";
    selectEl.classList.add("sr-only");
    selectEl.style.position = "absolute";
    selectEl.style.opacity = "0";
    selectEl.style.pointerEvents = "none";
    selectEl.style.width = "1px";
    selectEl.style.height = "1px";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "m3-select-trigger w-full px-3.5 py-2.5 rounded-2xl text-left text-[13px] font-medium flex items-center justify-between gap-2 transition";
    btn.style.minHeight = "44px";
    btn.innerHTML = `<span data-m3-sel-label class="truncate"></span><i class="ri-arrow-down-s-line text-base opacity-75 flex-shrink-0"></i>`;

    selectEl.parentNode.insertBefore(btn, selectEl.nextSibling);
    syncSelectTriggerLabel(selectEl, btn);

    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      openM3SelectMenu(selectEl, btn);
    });

    selectEl.addEventListener("change", () => syncSelectTriggerLabel(selectEl, btn));

    // Observar cambios dinámicos en las opciones (Planes, Técnicos, etc.)
    const obs = new MutationObserver(() => syncSelectTriggerLabel(selectEl, btn));
    obs.observe(selectEl, { childList: true, subtree: true, attributes: true });
    // Sincronizar también al cambiar .value por JS periódicamente si cambia
    setInterval(() => {
      if (document.body.contains(selectEl)) syncSelectTriggerLabel(selectEl, btn);
    }, 900);
  }

  function enhanceDateTimeInput(input) {
    if (!input || input.dataset.m3DtEnhanced === "1") return;
    input.dataset.m3DtEnhanced = "1";
    // Bloquear el popup nativo en mousedown sin abrir todavía; abrir/cerrar únicamente en click
    input.addEventListener("mousedown", (e) => {
      e.preventDefault();
      e.stopPropagation();
    });
    input.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (input.type === "date") openM3DatePicker(input);
      else if (input.type === "time") openM3TimePicker(input);
    });
  }

  function scanAndEnhanceActas() {
    const root = document.getElementById("tab-actas");
    if (!root) return;
    root.querySelectorAll('input[type="date"], input[type="time"]').forEach(enhanceDateTimeInput);
    root.querySelectorAll("select").forEach(enhanceSelect);
  }

  document.addEventListener("click", closePopover);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closePopover(); });
  window.addEventListener("resize", closePopover);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", scanAndEnhanceActas);
  } else {
    scanAndEnhanceActas();
  }

  // Re-escanear cuando se agreguen selects dinámicos (ej. filas de equipos/materiales)
  const domObs = new MutationObserver(() => scanAndEnhanceActas());
  const tryObserve = () => {
    const root = document.getElementById("tab-actas");
    if (root) domObs.observe(root, { childList: true, subtree: true });
    else setTimeout(tryObserve, 800);
  };
  tryObserve();
})();
