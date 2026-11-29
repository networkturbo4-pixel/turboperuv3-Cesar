# TurboNetwork — Design System & Engineering Rules

> **Before building or changing any UI in this repository, read `DESIGN.md`.**
> Every new module, view, modal, table, or companion app (`public/*.html`, `src/styles/input.css`, `public/assets/*.css`) must follow these tokens and rules.

---

## Direction

- **Product:** All-in-one operational platform for Internet Service Providers (ISP/WISP) managing subscribers, FTTH coverage, billing, inventory, field crews, HR attendance, and omnichannel messaging.
- **Character:** Precise, technical, calm.
- **World:** Network Operations Center (NOC) and optical telemetry instrumentation — low-saturation graphite/ink neutrals that stay comfortable over long shifts, while real data carries the visual weight.
- **Moments:** (1) Tabular telemetry figures (shift timers, balances, IPs, network metrics, charts) set in crisp monospace; (2) live operational surfaces (FTTH maps, omnichannel inbox, shift timeline) framed by quiet chrome.
- **Signature:** Technical console discipline — `Inter` + `JetBrains Mono` with `tabular-nums`, subtle keycaps (`Ctrl+K`, `Ctrl+B`), and live status dots reserved strictly for real-time connected telemetry.

---

## Color & Surfaces

### Neutral Ramp (Graphite / Ink)

Use a single low-saturation neutral ramp. Never mix arbitrary slate/gray/black shades across cards and panels.

| Role | Dark Token | Dark Value | Light Token | Light Value |
| --- | --- | --- | --- | --- |
| Deepest surface (sidebar) | `--tn-bg-sidebar` | `#0b0d11` | `--tn-bg-sidebar` | `#f3f5f8` |
| Page canvas | `--tn-bg-canvas` | `#0e1015` | `--tn-bg-canvas` | `#f7f8fa` |
| Card / panel | `--tn-bg-surface` | `#14171f` | `--tn-bg-surface` | `#ffffff` |
| Raised / input / active row | `--tn-bg-elevated` | `#1c202b` | `--tn-bg-elevated` | `#eef1f5` |
| Subtle hover | `--tn-bg-hover` | `rgba(238, 240, 245, 0.05)` | `--tn-bg-hover` | `rgba(15, 23, 42, 0.04)` |
| Hairline border | `--tn-border` | `rgba(238, 240, 245, 0.08)` | `--tn-border` | `rgba(15, 23, 42, 0.08)` |
| Strong border | `--tn-border-strong` | `rgba(238, 240, 245, 0.14)` | `--tn-border-strong` | `rgba(15, 23, 42, 0.15)` |
| Primary text | `--tn-text-primary` | `#eef0f5` | `--tn-text-primary` | `#111827` |
| Secondary text | `--tn-text-secondary` | `#a1a8b8` | `--tn-text-secondary` | `#4b5565` |
| Muted text / icons | `--tn-text-muted` | `#747c8f` | `--tn-text-muted` | `#6b7280` |

### Accent & Semantics

- **Brand accent (`--brand-primary`):** Configurable per tenant (default `#2563eb`). Use sparingly: primary button, active navigation indicator, focus ring, and key active metric. Never paint entire cards or multi-hue gradients with it.
- **Semantic colors (muted to sit inside the ramp):**
  - Positive / Online: `#34d399` (dark) / `#059669` (light)
  - Warning / Pending: `#fbbf24` (dark) / `#d97706` (light)
  - Negative / Error: `#f87171` (dark) / `#dc2626` (light)
- **Banned patterns:**
  - Never use hue-to-hue gradients (`bg-gradient-to-br from-blue-600 to-indigo-600`, purple/pink washes, gradient text).
  - Never use colored glows (`shadow-[0_0_...]`, `drop-shadow` on icons/tabs, neon borders).
  - Never add heavy `box-shadow` on hover to static non-clickable `.pro-card` containers.
  - Never use purple (`bg-purple-*`, `text-purple-*`) as generic decoration.

---

## Typography

- **Single unified font:** `Space Grotesk`, system-ui fallback — used across all interface text, headings, labels, tables, badges, and numeric figures.
- **Numbers:** Always apply `font-variant-numeric: tabular-nums` (`tabular-nums`) and a single consistent decimal/currency format per table or stat group.
- **Weights:** Use `400` (regular), `500` (medium), and `600` (semibold), with `700` only for rare emphasis. Build hierarchy from size and text role color.
- **Sentence case everywhere:** Never use `uppercase tracking-wider` on navigation section headers, table headers, card labels, or badges.
- **Optical tracking:**
  - Display / Page title (`20px–28px`): `-0.02em`, line-height `1.2`.
  - Body / UI (`13px–14px`): `0`, line-height `1.45`.
  - Meta / Small (`12px`): `0` to `+0.01em`, never negative tracking.
<!-- 2026-11-28: "tambien añadiremos una sola tipografia que sera space grotesk" -->

---

## Spacing, Layout & Radii

- **4px grid:** All margins, paddings, gaps, and heights sit on multiples of `4px` (`4, 8, 12, 16, 20, 24, 32`). Avoid arbitrary pixel values like `text-[9.5px]`, `mt-[13px]`, `p-1.5` where standard scale tokens apply.
- **Shell proportions:**
  - Desktop sidebar: `256px` expanded (`72px` collapsed).
  - Sticky contextual topbar: `56px` tall (`backdrop-filter: blur(16px) saturate(160%)`), visible on both desktop (breadcrumb, `Ctrl+K` search trigger, density toggle, theme toggle) and mobile.
  - Main content container: fluid up to `1600px` centered with `24px–32px` desktop padding (`16px` mobile).
- **Navigation density:** Sidebar rows `36px` tall, `2px` gap between rows, `20px` above section labels and `6px` below. No decorative text pills (`Base`, `Stock`, `Apps`, `FTTH`) on nav items — only real dynamic counters (e.g. unread mail/messages) in quiet muted mono text.
- **Nested radii:**
  - Keycaps, tags, small badges: `6px`
  - Buttons, inputs, nav rows: `8px`–`10px`
  - Cards (`.pro-card`): `12px`–`14px`
  - Modals / panels / bottom sheets: `16px`–`20px`
  - Inner radius = outer radius − padding (minimum `4px`).

---

## Icons (Regla Global Estricta: Cero Emoticones)

- **Nunca usar emoticones Unicode (`🚀`, `⚡`, `🏢`, `⚠️`, `✅`, `📦`, `🚗`, `📅`, etc.) como iconos de interfaz** en HTML, templates JS, botones, badges, `<option>`, toasts o etiquetas. (Única excepción: el selector de reacciones/emojis de mensajería del chat).
- **Librería oficial ligera:** **RemixIcon** (`/assets/remixicon/remixicon.css`, alojada localmente a 0ms offline) mediante `<i class="ri-..." aria-hidden="true"></i>`, o SVG lineal con `stroke-width="1.75"`.
- Icons inherit their parent text role (`secondary` or `muted`), never arbitrary rainbow tile backgrounds on every quick action.
- Fixed icon container (`20px` × `20px`) with `10px` gap to label so every column aligns.
<!-- 2026-11-28: "eliminar todos los emoticones que se usen como icono en el sistema y reemplazarlo por iconos de una libreria ligera y que sea una regla general global" -->

## Modals (Regla Global 90vh Adaptable + 6 Estilos)

- **Dimensiones globales adaptables:** Todos los modales del sistema (`.fixed[id*="modal"] > .pro-card`) usan en escritorio/tablet `width: min(90vw, 90vh)`, `max-width: min(90vw, 90vh)`, `max-height: 90dvh` y `overflow-y: auto`; en móvil (`< 768px`) se transforman automáticamente en *bottom-sheet* (`100%` ancho, `max-height: 92dvh`, `env(safe-area-inset-bottom)`).
- **6 estilos configurables globales** (clase en `<html>`: `tn-modal-style-*`): `classic`, `glass`, `minimal`, `accent-top`, `elevated`, `bordered`.
- **6 estilos configurables para Toast, Modal de Confirmación y Notificaciones** (definidos fuera de `@layer` en `src/styles/input.css` para evitar purgado de Tailwind).
<!-- 2026-11-28: "estilos de modals y configuración global de 90vh de ancho de los modals y adaptable a cualquier tamaño de pantalla" -->

---

## Motion & Interaction (Apple Design + Emil Kowalski)

- **Easing tokens:**
  - `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)` — entrances, exits, popovers, button press.
  - `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)` — mobile bottom sheets and drawers.
- **Durations:**
  - Button press / hover / toggles: `120ms–160ms`
  - Popovers / dropdowns / tooltips: `160ms–200ms` (exit faster than enter)
  - Modals / drawers: `220ms–280ms`
  - Keyboard-triggered actions (`Ctrl+K`, `Ctrl+B`, Escape): `0ms` or instant state swap.
- **Physicality & rules:**
  - Pressable controls scale to `0.97` on `:active` (`transition: transform 100ms var(--ease-out)`).
  - Never animate from `scale(0)`; start entrances at `scale(0.96)` + `opacity: 0`.
  - Popovers scale from their trigger (`transform-origin`), modals stay centered (`transform-origin: center`).
  - Never use `transition: all` or `transition-all`. Explicitly transition `background-color`, `border-color`, `color`, `opacity`, `transform`.
  - Gate all hover elevation/transform effects inside `@media (hover: hover) and (pointer: fine)`.
  - Never use `animate-pulse` or `animate-ping` on static labels or non-live indicators.
  - Honor `@media (prefers-reduced-motion: reduce)` and `@media (prefers-reduced-transparency: reduce)`.

---

## UI Resilience (`break-ui`)

Every list, table, card, and header must survive worst-case production data:

- **Flex/Grid overflow:** Put `min-width: 0` on every flex/grid column holding text (`minmax(0, 1fr)` in CSS Grid).
- **Fixed-size boxes:** Put `flex-shrink: 0` on avatars, icons, badges, checkboxes, and trailing action buttons.
- **Unbreakable strings (emails, URLs, long tokens):** Use `overflow-wrap: anywhere`, never `word-break: break-all` (which breaks normal words mid-syllable).
- **Badges & status pills:** Always `white-space: nowrap; flex-shrink: 0`.
- **Numbers & amounts:** Never truncate numbers, balances, IPs, or dates. Always `tabular-nums` and `white-space: nowrap`.
- **Truncated text:** Pair `truncate` (`text-overflow: ellipsis`) with a `title` attribute or detail view so full content remains accessible.
- **Avatars & media:** Always `object-fit: cover` with an `onerror` fallback to `window.SAFE_DEFAULT_AVATAR`.
- **Tables:** Distinct visual states for header, body row, hover row, selected row, and `:focus-visible`.
