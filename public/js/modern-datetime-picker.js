/**
 * Material Design 3 — Modern Date, Time & Month Picker (Monochrome High-Contrast)
 * Automatically upgrades all <input type="date">, <input type="time">, and <input type="month">
 * while preserving native value formats (YYYY-MM-DD, HH:MM, YYYY-MM) and dispatching input/change events.
 */
(function () {
  if (window.__tnM3DateTimePickerInit) return;
  window.__tnM3DateTimePickerInit = true;

  const MONTHS_ES = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];
  const MONTHS_SHORT = [
    'Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun',
    'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'
  ];
  const DAYS_SHORT = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
  const WEEKDAYS_SHORT = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  let activeInput = null;
  let overlayEl = null;
  let popoverEl = null;
  let state = {};

  const pad2 = (n) => String(n).padStart(2, '0');

  function getTodayLocal() {
    const d = new Date();
    return { y: d.getFullYear(), m: d.getMonth(), d: d.getDate() };
  }

  function parseDateValue(val) {
    if (!val || !/^\d{4}-\d{2}-\d{2}$/.test(val)) return null;
    const [y, m, d] = val.split('-').map(Number);
    return { y, m: m - 1, d };
  }

  function parseMonthValue(val) {
    if (!val || !/^\d{4}-\d{2}$/.test(val)) return null;
    const [y, m] = val.split('-').map(Number);
    return { y, m: m - 1 };
  }

  function parseTimeValue(val) {
    if (!val || !/^\d{2}:\d{2}/.test(val)) return null;
    const [h, m] = val.split(':').map(Number);
    return { h: Math.min(23, Math.max(0, h)), m: Math.min(59, Math.max(0, m)) };
  }

  function commitValue(input, val) {
    if (!input) return;
    const prev = input.value;
    input.value = val;
    if (prev !== val) {
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }

  function closePicker() {
    if (overlayEl) {
      overlayEl.remove();
      overlayEl = null;
      popoverEl = null;
    }
    if (activeInput) {
      activeInput.classList.remove('m3-picker-open');
      activeInput = null;
    }
    document.removeEventListener('keydown', onGlobalKeyDown, true);
    window.removeEventListener('resize', positionPopover);
  }

  function onGlobalKeyDown(e) {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      closePicker();
    }
  }

  function positionPopover() {
    if (!popoverEl || !activeInput) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    if (vw < 640) {
      popoverEl.style.left = '50%';
      popoverEl.style.top = '50%';
      popoverEl.style.transform = 'translate(-50%, -50%)';
      return;
    }

    popoverEl.style.transform = 'none';
    const rect = activeInput.getBoundingClientRect();
    const popRect = popoverEl.getBoundingClientRect();
    const popW = popRect.width || 312;
    const popH = popRect.height || 390;

    let left = rect.left;
    if (left + popW > vw - 12) left = Math.max(12, vw - popW - 12);
    if (left < 12) left = 12;

    let top = rect.bottom + 6;
    if (top + popH > vh - 12) {
      const above = rect.top - popH - 6;
      top = above >= 12 ? above : Math.max(12, vh - popH - 12);
    }

    popoverEl.style.left = `${Math.round(left)}px`;
    popoverEl.style.top = `${Math.round(top)}px`;
  }

  // ============================================================================
  // MATERIAL 3 DATE PICKER
  // ============================================================================
  function renderDatePicker() {
    if (!popoverEl) return;
    const today = getTodayLocal();
    const { viewY, viewM, sel, yearMode } = state;

    let headerDateText = 'Sin fecha';
    if (sel) {
      const dt = new Date(sel.y, sel.m, sel.d);
      headerDateText = `${WEEKDAYS_SHORT[dt.getDay()]}, ${sel.d} ${MONTHS_SHORT[sel.m].toLowerCase()} ${sel.y}`;
    }

    let bodyHtml = '';
    if (yearMode) {
      const startY = viewY - 7;
      let yearsHtml = '';
      for (let y = startY; y < startY + 15; y++) {
        const isSel = y === viewY;
        yearsHtml += `<button type="button" class="m3-year-btn ${isSel ? 'is-selected' : ''}" data-year="${y}">${y}</button>`;
      }
      bodyHtml = `<div class="m3-years-grid">${yearsHtml}</div>`;
    } else {
      const firstDay = new Date(viewY, viewM, 1).getDay();
      const daysInMonth = new Date(viewY, viewM + 1, 0).getDate();
      const prevMonthDays = new Date(viewY, viewM, 0).getDate();

      let cells = '';
      for (let i = firstDay - 1; i >= 0; i--) {
        cells += `<span class="m3-day-cell is-outside">${prevMonthDays - i}</span>`;
      }
      for (let d = 1; d <= daysInMonth; d++) {
        const isToday = viewY === today.y && viewM === today.m && d === today.d;
        const isSel = sel && viewY === sel.y && viewM === sel.m && d === sel.d;
        cells += `<button type="button" class="m3-day-cell ${isToday ? 'is-today' : ''} ${isSel ? 'is-selected' : ''}" data-day="${d}">${d}</button>`;
      }
      const totalCells = firstDay + daysInMonth;
      const trailing = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);
      for (let t = 1; t <= trailing; t++) {
        cells += `<span class="m3-day-cell is-outside">${t}</span>`;
      }

      bodyHtml = `
        <div class="m3-weekdays">
          ${DAYS_SHORT.map((w) => `<span>${w}</span>`).join('')}
        </div>
        <div class="m3-days-grid">${cells}</div>
      `;
    }

    popoverEl.innerHTML = `
      <div class="m3-header">
        <div class="m3-eyebrow">Seleccionar fecha</div>
        <div class="m3-title">${headerDateText}</div>
      </div>
      <div class="m3-nav">
        <button type="button" class="m3-month-toggle" data-action="toggle-year">
          <span>${MONTHS_ES[viewM]} ${viewY}</span>
          <svg class="w-3.5 h-3.5 transition-transform ${yearMode ? 'rotate-180' : ''}" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"></polyline></svg>
        </button>
        <div class="m3-nav-arrows">
          <button type="button" class="m3-nav-btn" data-action="prev" aria-label="Anterior">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"></polyline></svg>
          </button>
          <button type="button" class="m3-nav-btn" data-action="next" aria-label="Siguiente">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </button>
        </div>
      </div>
      <div class="m3-body">${bodyHtml}</div>
      <div class="m3-footer">
        <div class="flex items-center gap-1">
          <button type="button" class="m3-text-btn" data-action="clear">Borrar</button>
          <button type="button" class="m3-text-btn" data-action="today">Hoy</button>
        </div>
        <div class="flex items-center gap-1.5">
          <button type="button" class="m3-btn-cancel" data-action="cancel">Cancelar</button>
          <button type="button" class="m3-btn-ok" data-action="ok">Aceptar</button>
        </div>
      </div>
    `;

    popoverEl.onclick = (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      const action = btn.dataset.action;
      if (btn.dataset.day) {
        state.sel = { y: state.viewY, m: state.viewM, d: Number(btn.dataset.day) };
        commitValue(activeInput, `${state.sel.y}-${pad2(state.sel.m + 1)}-${pad2(state.sel.d)}`);
        closePicker();
        return;
      }
      if (btn.dataset.year) {
        state.viewY = Number(btn.dataset.year);
        state.yearMode = false;
        renderDatePicker();
        return;
      }
      if (action === 'toggle-year') {
        state.yearMode = !state.yearMode;
        renderDatePicker();
      } else if (action === 'prev') {
        if (state.yearMode) {
          state.viewY -= 15;
        } else {
          state.viewM -= 1;
          if (state.viewM < 0) { state.viewM = 11; state.viewY -= 1; }
        }
        renderDatePicker();
      } else if (action === 'next') {
        if (state.yearMode) {
          state.viewY += 15;
        } else {
          state.viewM += 1;
          if (state.viewM > 11) { state.viewM = 0; state.viewY += 1; }
        }
        renderDatePicker();
      } else if (action === 'today') {
        const t = getTodayLocal();
        state.sel = { ...t };
        state.viewY = t.y;
        state.viewM = t.m;
        commitValue(activeInput, `${t.y}-${pad2(t.m + 1)}-${pad2(t.d)}`);
        closePicker();
      } else if (action === 'clear') {
        commitValue(activeInput, '');
        closePicker();
      } else if (action === 'cancel') {
        closePicker();
      } else if (action === 'ok') {
        if (state.sel) {
          commitValue(activeInput, `${state.sel.y}-${pad2(state.sel.m + 1)}-${pad2(state.sel.d)}`);
        }
        closePicker();
      }
    };
  }

  // ============================================================================
  // MATERIAL 3 MONTH PICKER
  // ============================================================================
  function renderMonthPicker() {
    if (!popoverEl) return;
    const { viewY, sel } = state;
    const today = getTodayLocal();

    let gridHtml = '';
    for (let m = 0; m < 12; m++) {
      const isSel = sel && sel.y === viewY && sel.m === m;
      const isCurr = today.y === viewY && today.m === m;
      gridHtml += `<button type="button" class="m3-month-cell ${isCurr ? 'is-today' : ''} ${isSel ? 'is-selected' : ''}" data-month="${m}">${MONTHS_SHORT[m]}</button>`;
    }

    popoverEl.innerHTML = `
      <div class="m3-header">
        <div class="m3-eyebrow">Seleccionar periodo</div>
        <div class="m3-title">${sel ? `${MONTHS_ES[sel.m]} ${sel.y}` : `${viewY}`}</div>
      </div>
      <div class="m3-nav">
        <button type="button" class="m3-nav-btn" data-action="prev-year" aria-label="Año anterior">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"></polyline></svg>
        </button>
        <span class="text-sm font-semibold text-[var(--mono-ink)] font-mono">${viewY}</span>
        <button type="button" class="m3-nav-btn" data-action="next-year" aria-label="Año siguiente">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"></polyline></svg>
        </button>
      </div>
      <div class="m3-body">
        <div class="m3-months-grid">${gridHtml}</div>
      </div>
      <div class="m3-footer">
        <button type="button" class="m3-text-btn" data-action="this-month">Mes actual</button>
        <button type="button" class="m3-btn-cancel" data-action="cancel">Cancelar</button>
      </div>
    `;

    popoverEl.onclick = (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      if (btn.dataset.month !== undefined) {
        const m = Number(btn.dataset.month);
        commitValue(activeInput, `${state.viewY}-${pad2(m + 1)}`);
        closePicker();
        return;
      }
      const action = btn.dataset.action;
      if (action === 'prev-year') { state.viewY -= 1; renderMonthPicker(); }
      else if (action === 'next-year') { state.viewY += 1; renderMonthPicker(); }
      else if (action === 'this-month') {
        const t = getTodayLocal();
        commitValue(activeInput, `${t.y}-${pad2(t.m + 1)}`);
        closePicker();
      } else if (action === 'cancel') {
        closePicker();
      }
    };
  }

  // ============================================================================
  // MATERIAL 3 INTERACTIVE CLOCK DIAL TIME PICKER (24H)
  // ============================================================================
  function renderTimePicker() {
    if (!popoverEl) return;
    const { h, m, mode } = state; // mode: 'hour' | 'minute'
    const cx = 112;
    const cy = 112;
    const outerR = 86;
    const innerR = 54;

    let itemsHtml = '';
    let handAngle = 0;
    let handLen = outerR;

    if (mode === 'hour') {
      const isInner = h >= 12;
      const idx = h % 12;
      handAngle = idx * 30;
      handLen = isInner ? innerR : outerR;

      // Outer ring: 00..11
      for (let i = 0; i < 12; i++) {
        const rad = ((i * 30) - 90) * (Math.PI / 180);
        const x = cx + outerR * Math.cos(rad);
        const y = cy + outerR * Math.sin(rad);
        const isSel = h === i;
        itemsHtml += `<button type="button" class="m3-clock-num ${isSel ? 'is-selected' : ''}" data-hour="${i}" style="left:${x}px;top:${y}px">${pad2(i)}</button>`;
      }
      // Inner ring: 12..23
      for (let i = 12; i < 24; i++) {
        const rad = (((i - 12) * 30) - 90) * (Math.PI / 180);
        const x = cx + innerR * Math.cos(rad);
        const y = cy + innerR * Math.sin(rad);
        const isSel = h === i;
        itemsHtml += `<button type="button" class="m3-clock-num is-inner ${isSel ? 'is-selected' : ''}" data-hour="${i}" style="left:${x}px;top:${y}px">${pad2(i)}</button>`;
      }
    } else {
      handAngle = m * 6;
      handLen = outerR;
      for (let i = 0; i < 12; i++) {
        const val = i * 5;
        const rad = ((i * 30) - 90) * (Math.PI / 180);
        const x = cx + outerR * Math.cos(rad);
        const y = cy + outerR * Math.sin(rad);
        const isSel = m === val;
        itemsHtml += `<button type="button" class="m3-clock-num ${isSel ? 'is-selected' : ''}" data-min="${val}" style="left:${x}px;top:${y}px">${pad2(val)}</button>`;
      }
    }

    const presets = ['08:00', '08:30', '09:00', '13:00', '17:00', '18:00'];

    popoverEl.innerHTML = `
      <div class="m3-header">
        <div class="m3-eyebrow">Seleccionar hora</div>
        <div class="m3-time-display">
          <button type="button" class="m3-time-box ${mode === 'hour' ? 'is-active' : ''}" data-action="mode-hour">${pad2(h)}</button>
          <span class="m3-time-colon">:</span>
          <button type="button" class="m3-time-box ${mode === 'minute' ? 'is-active' : ''}" data-action="mode-minute">${pad2(m)}</button>
        </div>
      </div>
      <div class="m3-body flex flex-col items-center gap-3">
        <div class="m3-clock-face" id="m3-clock-face">
          <div class="m3-clock-center"></div>
          <div class="m3-clock-hand" style="height:${handLen}px;transform:translate(-50%,-100%) rotate(${handAngle}deg)">
            <span class="m3-clock-tip"></span>
          </div>
          ${itemsHtml}
        </div>
        <div class="m3-time-presets">
          ${presets.map((p) => `<button type="button" class="m3-preset-chip ${`${pad2(h)}:${pad2(m)}` === p ? 'is-active' : ''}" data-preset="${p}">${p}</button>`).join('')}
        </div>
      </div>
      <div class="m3-footer">
        <button type="button" class="m3-text-btn" data-action="now">Ahora</button>
        <div class="flex items-center gap-1.5">
          <button type="button" class="m3-btn-cancel" data-action="cancel">Cancelar</button>
          <button type="button" class="m3-btn-ok" data-action="ok">Aceptar</button>
        </div>
      </div>
    `;

    // Interactive click/drag on clock face
    const face = popoverEl.querySelector('#m3-clock-face');
    if (face) {
      let dragging = false;
      const updateFromPointer = (ev, autoAdvance) => {
        const rect = face.getBoundingClientRect();
        const clientX = ev.touches ? ev.touches[0].clientX : ev.clientX;
        const clientY = ev.touches ? ev.touches[0].clientY : ev.clientY;
        const dx = clientX - (rect.left + rect.width / 2);
        const dy = clientY - (rect.top + rect.height / 2);
        const dist = Math.hypot(dx, dy);
        let deg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
        if (deg < 0) deg += 360;

        if (state.mode === 'hour') {
          const step = Math.round(deg / 30) % 12;
          const isInner = dist < 70;
          state.h = isInner ? step + 12 : step;
          if (autoAdvance) state.mode = 'minute';
        } else {
          state.m = Math.round(deg / 6) % 60;
        }
        renderTimePicker();
      };

      face.addEventListener('pointerdown', (ev) => {
        if (ev.target.closest('button')) return;
        dragging = true;
        face.setPointerCapture?.(ev.pointerId);
        updateFromPointer(ev, false);
      });
      face.addEventListener('pointermove', (ev) => {
        if (!dragging) return;
        updateFromPointer(ev, false);
      });
      face.addEventListener('pointerup', (ev) => {
        if (!dragging) return;
        dragging = false;
        if (state.mode === 'hour') {
          state.mode = 'minute';
          renderTimePicker();
        }
      });
    }

    popoverEl.onclick = (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      if (btn.dataset.hour !== undefined) {
        state.h = Number(btn.dataset.hour);
        state.mode = 'minute';
        renderTimePicker();
        return;
      }
      if (btn.dataset.min !== undefined) {
        state.m = Number(btn.dataset.min);
        renderTimePicker();
        return;
      }
      if (btn.dataset.preset) {
        const parsed = parseTimeValue(btn.dataset.preset);
        if (parsed) {
          commitValue(activeInput, `${pad2(parsed.h)}:${pad2(parsed.m)}`);
          closePicker();
        }
        return;
      }
      const action = btn.dataset.action;
      if (action === 'mode-hour') { state.mode = 'hour'; renderTimePicker(); }
      else if (action === 'mode-minute') { state.mode = 'minute'; renderTimePicker(); }
      else if (action === 'now') {
        const now = new Date();
        commitValue(activeInput, `${pad2(now.getHours())}:${pad2(now.getMinutes())}`);
        closePicker();
      } else if (action === 'cancel') {
        closePicker();
      } else if (action === 'ok') {
        commitValue(activeInput, `${pad2(state.h)}:${pad2(state.m)}`);
        closePicker();
      }
    };
  }

  function openPickerFor(input) {
    if (!input || input.disabled || input.readOnly) return;
    const type = (input.getAttribute('type') || '').toLowerCase();
    if (!['date', 'time', 'month'].includes(type)) return;

    closePicker();
    activeInput = input;
    activeInput.classList.add('m3-picker-open');

    overlayEl = document.createElement('div');
    overlayEl.className = 'm3-picker-overlay';
    overlayEl.addEventListener('mousedown', (e) => {
      if (e.target === overlayEl) closePicker();
    });

    popoverEl = document.createElement('div');
    popoverEl.className = 'm3-picker-popover';
    popoverEl.setAttribute('role', 'dialog');
    popoverEl.setAttribute('aria-modal', 'true');
    overlayEl.appendChild(popoverEl);
    document.body.appendChild(overlayEl);

    if (type === 'date') {
      const parsed = parseDateValue(input.value);
      const today = getTodayLocal();
      state = {
        viewY: parsed ? parsed.y : today.y,
        viewM: parsed ? parsed.m : today.m,
        sel: parsed ? { ...parsed } : null,
        yearMode: false
      };
      renderDatePicker();
    } else if (type === 'month') {
      const parsed = parseMonthValue(input.value);
      const today = getTodayLocal();
      state = {
        viewY: parsed ? parsed.y : today.y,
        sel: parsed ? { ...parsed } : null
      };
      renderMonthPicker();
    } else if (type === 'time') {
      const parsed = parseTimeValue(input.value);
      const now = new Date();
      state = {
        h: parsed ? parsed.h : now.getHours(),
        m: parsed ? parsed.m : now.getMinutes(),
        mode: 'hour'
      };
      renderTimePicker();
    }

    positionPopover();
    document.addEventListener('keydown', onGlobalKeyDown, true);
    window.addEventListener('resize', positionPopover);
  }

  // Intercept click/mousedown on date/time/month inputs to open our Material 3 picker instead of native popup
  document.addEventListener('mousedown', (e) => {
    const input = e.target.closest('input[type="date"], input[type="time"], input[type="month"]');
    if (!input || input.disabled || input.readOnly || input.dataset.nativePicker === 'true') return;
    e.preventDefault();
    openPickerFor(input);
  }, true);

  document.addEventListener('click', (e) => {
    const input = e.target.closest('input[type="date"], input[type="time"], input[type="month"]');
    if (!input || input.disabled || input.readOnly || input.dataset.nativePicker === 'true') return;
    e.preventDefault();
    if (!overlayEl) openPickerFor(input);
  }, true);

  window.openModernDateTimePicker = openPickerFor;
  window.closeModernDateTimePicker = closePicker;
})();
