/**
 * Gestos fluidos móviles estilo iOS/Apple (Pointer Events 1:1 + rubber-banding + momentum projection).
 * - Deslizar desde el borde izquierdo del chat → vuelve a la lista de conversaciones.
 * - Deslizar hacia abajo en el drawer lateral / bottom-sheet móvil → cierra suavemente.
 * - Popover de herramientas (⋯) anclado a su botón disparador con cierre por click fuera o Escape.
 */

function rubberband(overshoot: number, dimension: number, constant = 0.55): number {
  return (overshoot * dimension * constant) / (dimension + constant * Math.abs(overshoot));
}

function projectMomentum(velocityPxPerSec: number, decelerationRate = 0.992): number {
  return ((velocityPxPerSec / 1000) * decelerationRate) / (1 - decelerationRate);
}

function vibrateLight(): void {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(10);
    }
  } catch {
    // ignorar en navegadores sin soporte
  }
}

export function bindHeaderOverflowMenu(): void {
  const btn = document.getElementById('btn-chat-header-more');
  const pop = document.getElementById('chat-header-more-popover');
  if (!btn || !pop) return;

  const closeMenu = () => {
    pop.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
  };

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const willOpen = !pop.classList.contains('is-open');
    if (willOpen) {
      pop.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
    } else {
      closeMenu();
    }
  });

  pop.addEventListener('click', () => {
    closeMenu();
  });

  const onDocClick = (e: MouseEvent) => {
    if (!pop.classList.contains('is-open')) return;
    if (!pop.contains(e.target as Node) && e.target !== btn && !btn.contains(e.target as Node)) {
      closeMenu();
    }
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && pop.classList.contains('is-open')) {
      closeMenu();
    }
  };

  document.addEventListener('click', onDocClick);
  document.addEventListener('keydown', onKeyDown);
}

/**
 * Gesto Edge-Swipe-Back 1:1 en móvil: deslizar desde el borde izquierdo del chat
 * arrastra el panel de conversación con el dedo y vuelve a la lista al superar el umbral o velocidad.
 */
export function bindMobileEdgeSwipeBack(onBackToList: () => void): void {
  if (typeof window === 'undefined' || window.innerWidth > 960) return;

  const chatPane = document.querySelector<HTMLElement>('.chat-main-area, .inbox-chat-pane');
  if (!chatPane || chatPane.dataset.edgeSwipeBound === '1') return;
  chatPane.dataset.edgeSwipeBound = '1';

  let tracking = false;
  let startX = 0;
  let startY = 0;
  let lastX = 0;
  let lastTs = 0;
  let velocityX = 0;
  let lockedHorizontal = false;
  let hapticFired = false;

  const resetPane = (animate = true) => {
    chatPane.style.transition = animate
      ? 'transform 260ms cubic-bezier(0.32, 0.72, 0, 1), opacity 260ms ease'
      : 'none';
    chatPane.style.transform = '';
    chatPane.style.opacity = '';
    chatPane.classList.remove('is-edge-dragging');
  };

  chatPane.addEventListener(
    'touchstart',
    (e: TouchEvent) => {
      if (window.innerWidth > 960 || e.touches.length !== 1) return;
      const touch = e.touches[0];
      // Solo activar si el dedo empieza cerca del borde izquierdo (<= 34px)
      if (touch.clientX > 34) return;
      tracking = true;
      lockedHorizontal = false;
      hapticFired = false;
      startX = touch.clientX;
      startY = touch.clientY;
      lastX = startX;
      lastTs = performance.now();
      velocityX = 0;
      chatPane.style.transition = 'none';
    },
    { passive: true }
  );

  chatPane.addEventListener(
    'touchmove',
    (e: TouchEvent) => {
      if (!tracking || e.touches.length !== 1) return;
      const touch = e.touches[0];
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;

      if (!lockedHorizontal) {
        if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 10) {
          tracking = false;
          resetPane(false);
          return;
        }
        if (dx > 10 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          lockedHorizontal = true;
          chatPane.classList.add('is-edge-dragging');
        } else {
          return;
        }
      }

      const now = performance.now();
      const dt = Math.max(1, now - lastTs);
      velocityX = ((touch.clientX - lastX) / dt) * 1000;
      lastX = touch.clientX;
      lastTs = now;

      const clampedDx = Math.max(0, dx);
      const width = Math.max(280, chatPane.clientWidth || window.innerWidth);
      const displayDx =
        clampedDx > width * 0.85
          ? width * 0.85 + rubberband(clampedDx - width * 0.85, width)
          : clampedDx;

      if (!hapticFired && displayDx > width * 0.28) {
        hapticFired = true;
        vibrateLight();
      }

      chatPane.style.transform = `translate3d(${displayDx}px, 0, 0)`;
    },
    { passive: true }
  );

  const finishSwipe = () => {
    if (!tracking) return;
    tracking = false;
    if (!lockedHorizontal) {
      resetPane(false);
      return;
    }
    const width = Math.max(280, chatPane.clientWidth || window.innerWidth);
    const currentDx = Math.max(0, lastX - startX);
    const projected = currentDx + projectMomentum(velocityX, 0.99);

    if (projected > width * 0.34 || velocityX > 520) {
      chatPane.style.transition = 'transform 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 200ms ease';
      chatPane.style.transform = `translate3d(${width}px, 0, 0)`;
      chatPane.style.opacity = '0.6';
      window.setTimeout(() => {
        resetPane(false);
        onBackToList();
      }, 210);
    } else {
      resetPane(true);
    }
  };

  chatPane.addEventListener('touchend', finishSwipe, { passive: true });
  chatPane.addEventListener('touchcancel', () => {
    tracking = false;
    resetPane(true);
  }, { passive: true });
}

/**
 * Gesto Swipe-Down 1:1 en el panel lateral / bottom-sheet móvil para cerrarlo con el dedo.
 */
export function bindMobileDrawerSwipeDismiss(onDismiss: () => void): void {
  if (typeof window === 'undefined' || window.innerWidth > 960) return;

  const drawer = document.querySelector<HTMLElement>('.chat-side-drawer, .inbox-side-drawer');
  if (!drawer || drawer.dataset.sheetSwipeBound === '1') return;
  drawer.dataset.sheetSwipeBound = '1';

  let dragging = false;
  let startY = 0;
  let lastY = 0;
  let lastTs = 0;
  let velocityY = 0;

  drawer.addEventListener(
    'touchstart',
    (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      const rect = drawer.getBoundingClientRect();
      const touch = e.touches[0];
      // Solo activar desde la zona superior (cabecera / tirador del sheet)
      if (touch.clientY - rect.top > 72) return;
      dragging = true;
      startY = touch.clientY;
      lastY = startY;
      lastTs = performance.now();
      velocityY = 0;
      drawer.style.transition = 'none';
    },
    { passive: true }
  );

  drawer.addEventListener(
    'touchmove',
    (e: TouchEvent) => {
      if (!dragging || e.touches.length !== 1) return;
      const touch = e.touches[0];
      const dy = touch.clientY - startY;
      const now = performance.now();
      const dt = Math.max(1, now - lastTs);
      velocityY = ((touch.clientY - lastY) / dt) * 1000;
      lastY = touch.clientY;
      lastTs = now;

      const h = Math.max(240, drawer.clientHeight || 400);
      const displayDy = dy < 0 ? rubberband(dy, h, 0.25) : dy;
      drawer.style.transform = `translate3d(0, ${displayDy}px, 0)`;
    },
    { passive: true }
  );

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    const dy = lastY - startY;
    const projected = dy + projectMomentum(velocityY, 0.99);
    if (projected > 110 || velocityY > 540) {
      vibrateLight();
      drawer.style.transition = 'transform 220ms cubic-bezier(0.32, 0.72, 0, 1)';
      drawer.style.transform = 'translate3d(0, 100%, 0)';
      window.setTimeout(() => {
        drawer.style.transition = '';
        drawer.style.transform = '';
        onDismiss();
      }, 210);
    } else {
      drawer.style.transition = 'transform 260ms cubic-bezier(0.32, 0.72, 0, 1)';
      drawer.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  drawer.addEventListener('touchend', endDrag, { passive: true });
  drawer.addEventListener('touchcancel', () => {
    dragging = false;
    drawer.style.transition = 'transform 240ms cubic-bezier(0.32, 0.72, 0, 1)';
    drawer.style.transform = '';
  }, { passive: true });
}
