---
trigger: always_on
description: Regla global de diseño UI Monocromático de Alto Contraste + Material 3 para todo el sistema administrativo de TurboNetwork (excluyendo apartados independientes y bandejas de mensajería/correo).
---

# Regla Global de Diseño UI — TurboNetwork Admin (Monocromático Alto Contraste + Material 3)

Aplica este sistema de diseño de forma obligatoria a **todos los módulos del panel administrativo principal** (`public/index.html`, `body.tn-mono-admin`): Resumen, Clientes, Facturación, OLT, MikroTik, Mapas, Planes, Configuración, Sistema, RRHH, Inventario, Mochila Técnica, Operaciones y Actas.

## Alcance y Exclusiones (NO tocar apartados)
- **SIEMPRE aplicar** a los módulos principales del panel administrativo (`section[id^="tab-"]:not(#tab-messages):not(#tab-mail)`), modals, modals de confirmación, offcanvas, tablas, formularios, selectores y pickers de fecha/hora.
- **NUNCA aplicar** a los apartados independientes ni bandejas dedicadas:
  - Apartados independientes: `public/almacen.html`, `public/operaciones.html`, `public/portal.html`, `public/tech.html`, `public/chat.html`, `public/track.html`, `public/wallboard.html`, `public/call.html`, `public/scan.html`.
  - Bandejas embebidas con CSS dedicado: `#tab-messages` (`omnichannel-inbox.css`) y `#tab-mail` (`mail-inbox.css`).

## Reglas Visuales Obligatorias

1. **Contrastes dinámicos del sistema (Claro y Oscuro):**
   - Nunca hardcodear fondos oscuros azulados (`#14171f`) ni marrones aislados en componentes nuevos; usar siempre los tokens globales `--mono-surface`, `--mono-surface-subtle`, `--mono-surface-hover`, `--mono-border`, `--mono-border-strong`, `--mono-ink`, `--mono-ink-secondary`, `--mono-ink-muted`, conectados dinámicamente a `--surface-light`, `--surface-dark`, `--surface-light-subtle`, `--surface-dark-subtle`, `--tn-border*` y `--tn-text-*`.

2. **Geometría y Bordes:**
   - Cards, tablas contenedoras, modals y offcanvas: `border-radius: 12px` (`14px` en offcanvas), borde `1px solid var(--mono-border)` sin sombras pesadas.
   - Botones, inputs, selects, pestañas y elementos interactivos: `border-radius: 8px`.
   - Badges y chips: `border-radius: 6px`.
   - **Firma visual de estado activo y foco:** Borde sólido de `1.5px` en color de tinta (`var(--mono-ink)`) sobre pestañas activas, inputs/selects enfocados y tarjetas destacadas (sin resplandor azul).

3. **Jerarquía de Botones (4 niveles):**
   - **Primario:** Fondo `var(--mono-primary-bg)` con texto `var(--mono-primary-fg)` (negro sólido + blanco en claro; blanco sólido + oscuro en oscuro).
   - **Outline / Secundario:** Fondo `var(--mono-surface)` con borde `1px solid var(--mono-border-strong)` y texto `var(--mono-ink)`.
   - **Sutil:** Fondo `var(--mono-surface-subtle)` con borde `1px solid var(--mono-border)`.
   - **Peligro / Destructivo:** Fondo `var(--mono-danger-bg)` con texto `var(--mono-danger-fg)`.

4. **Semántica Contenida:**
   - El 90% de la interfaz debe permanecer monocromática; reservar verde, ámbar y rojo exclusivamente para estados semánticos (éxito, advertencia, error/peligro) y métricas financieras clave.

5. **Barras limpias + Offcanvas para filtros y herramientas:**
   - Mantener las barras superiores de módulo en **1 sola fila limpia** (buscador / periodo + máximo 2 acciones principales: `Herramientas & Filtros` en outline + 1 CTA primario).
   - Agrupar filtros secundarios, exportaciones y utilidades dentro de un **Offcanvas** (`.tn-pc-offcanvas`) con altura completa adaptable (`calc(100dvh - 16px)` en escritorio, `min-height: 78dvh` en móvil) y footer en `var(--mono-surface-subtle)`.

6. **Modals, Confirmaciones, Selectores y Fechas/Horas:**
   - Prohibido usar `window.confirm()` nativo; usar siempre `await confirmMonoModal({ title, message, confirmText, cancelText, danger })` o `openStyledConfirmModal(...)`.
   - Todos los `input[type="date"]`, `input[type="time"]` e `input[type="month"]` utilizan el selector Material Design 3 (`public/js/modern-datetime-picker.js`).
   - Todos los `select` usan chevron monocromático personalizado y `<option>` tematizados.
