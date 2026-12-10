---
name: warm-editorial-saas-ui
description: >-
  Rediseña interfaces SaaS, módulos, modals, toasts, botones, tablas responsive,
  pestañas, cards y formularios aplicando la arquitectura visual Editorial SaaS
  (inspirada en la referencia Renewright) conectada dinámicamente a la paleta
  de colores y tipografía definidas en Configuración & Marca del sistema
  (--brand-primary, --brand-accent, --bg-light, --bg-dark, --surface-light,
  --surface-dark), con soporte coherente para modo claro y modo oscuro.
---

# Warm Editorial SaaS UI — Skill de Rediseño Adaptativo

Esta skill define el sistema de diseño completo para rediseñar de manera consistente toda la interfaz del sistema: shell/sidebar, cabeceras, KPI cards, dark feature cards, pestañas, botones, tablas 100% responsive (sin scroll horizontal en móvil), formularios, modals y toasts.

**Regla fundamental de color**: **Nunca hardcodear una paleta fija** que ignore la configuración del sistema. Todos los tokens visuales se enlazan a las variables CSS inyectadas dinámicamente por el módulo de **Configuración & Marca** (`applyBranding`), usando la paleta cálida de la referencia únicamente como fallback si aún no hay configuración cargada.

---

## 1. Sistema de Tokens Dinámicos (Conectados a Configuración & Marca)

Todos los componentes deben consumir `--ui-*`, que heredan en vivo de `--brand-primary`, `--brand-accent`, `--bg-light`, `--surface-light`, `--bg-dark` y `--surface-dark`:

```css
:root {
  /* Superficies dinámicas (Modo Claro desde Configuración) */
  --ui-canvas: var(--bg-light, #f4f2ee);
  --ui-surface: var(--surface-light, #ffffff);
  --ui-surface-soft: var(--surface-light-subtle, #f7f5f0);
  --ui-surface-hover: color-mix(in srgb, var(--ui-surface-soft) 82%, var(--ui-ink) 6%);
  --ui-highlight: rgba(var(--brand-accent-rgb, 232, 122, 62), 0.11);

  /* Color Primario y Acento dinámicos desde Configuración */
  --ui-primary: var(--brand-primary, #1c1917);
  --ui-primary-rgb: var(--brand-primary-rgb, 28, 25, 23);
  --ui-primary-ink: #ffffff;
  --ui-accent: var(--brand-accent, #e87a3e);
  --ui-accent-rgb: var(--brand-accent-rgb, 232, 122, 62);
  --ui-accent-soft: rgba(var(--brand-accent-rgb, 232, 122, 62), 0.14);

  /* Contraste oscuro para Feature Cards y elementos de alto impacto */
  --ui-contrast-bg: #1c1917;
  --ui-contrast-ink: #faf8f5;

  /* Tipografía */
  --ui-ink: #18181b;
  --ui-ink-secondary: #52525b;
  --ui-ink-muted: #71717a;
  --ui-ink-subtle: #a1a1aa;

  /* Bordes y sombras */
  --ui-border: var(--border-light, rgba(24, 24, 27, 0.08));
  --ui-border-strong: rgba(24, 24, 27, 0.15);
  --ui-shadow-card: 0 2px 10px -2px rgba(24, 24, 27, 0.05);
  --ui-shadow-float: 0 18px 40px -12px rgba(24, 24, 27, 0.18);

  /* Estados Semánticos */
  --ui-success: #15803d;
  --ui-success-soft: rgba(21, 128, 61, 0.12);
  --ui-warning: #b45309;
  --ui-warning-soft: rgba(180, 83, 9, 0.12);
  --ui-danger: #be123c;
  --ui-danger-soft: rgba(190, 18, 60, 0.12);
}

html.dark {
  /* Superficies dinámicas (Modo Oscuro desde Configuración) */
  --ui-canvas: var(--bg-dark, #12100e);
  --ui-surface: var(--surface-dark, #1b1815);
  --ui-surface-soft: var(--surface-dark-subtle, #24201c);
  --ui-surface-hover: rgba(255, 255, 255, 0.07);
  --ui-highlight: rgba(var(--brand-accent-rgb, 232, 122, 62), 0.16);

  --ui-contrast-bg: color-mix(in srgb, var(--ui-surface) 88%, #000000 12%);
  --ui-contrast-ink: #fafafa;

  --ui-ink: #fafafa;
  --ui-ink-secondary: #d4d4d8;
  --ui-ink-muted: #a1a1aa;
  --ui-ink-subtle: #71717a;

  --ui-border: var(--border-dark, rgba(255, 255, 255, 0.09));
  --ui-border-strong: rgba(255, 255, 255, 0.16);
  --ui-shadow-card: 0 2px 12px -2px rgba(0, 0, 0, 0.35);
  --ui-shadow-float: 0 20px 44px -10px rgba(0, 0, 0, 0.65);

  --ui-success: #4ade80;
  --ui-success-soft: rgba(74, 222, 128, 0.15);
  --ui-warning: #fbbf24;
  --ui-warning-soft: rgba(251, 191, 36, 0.15);
  --ui-danger: #fb7185;
  --ui-danger-soft: rgba(251, 113, 133, 0.15);
}
```

### Reglas de Adaptación a Configuración
- **Respetar siempre** `primaryColor`, `accentColor`, `lightBgColor`, `darkBgColor`, `fontFamily`, `fontSizeScale` y `themeMode` guardados en Configuración & Marca.
- **No usar** colores estáticos en botones primarios, tabs activos, pills del sidebar, barras de progreso ni filas destacadas: usar `var(--ui-primary)`, `var(--ui-accent)` y `var(--ui-highlight)`.
- **Contraste garantizado**: cuando un texto va sobre `var(--ui-primary)` o `var(--ui-accent)`, usar texto blanco `#ffffff` con contraste verificado; cuando va sobre `var(--ui-surface)`, usar `var(--ui-ink)`.
- **Nunca** combinar `bg-white` estático con texto claro en dark mode: usar siempre `var(--ui-surface)` y `var(--ui-ink)`.

---

## 2. Tipografía y Espaciado

- **Fuente**: `Plus Jakarta Sans` (o `Inter`) para interfaz, con `font-variant-numeric: tabular-nums` en KPIs, fechas, precios y contadores.
- **Jerarquía**:
  - Título de módulo: `22px–26px`, `font-weight: 700`, `letter-spacing: -0.025em`, `white-space: nowrap` en desktop.
  - Subtítulo / breadcrumb superior: `12px`, `color: var(--ui-ink-muted)`.
  - Títulos de sección en sidebar: `10px`, `uppercase`, `letter-spacing: 0.08em`, `font-weight: 700`, `color: var(--ui-ink-subtle)`.
  - Números KPI: `26px–30px`, `font-weight: 700`, `tabular-nums`, acompañados de micro-contexto con punto de color (`• 342 activos`).
- **Radios consistentes**:
  - Cards principales y modals: `22px–24px` (`1.5rem`)
  - Cards KPI / internas: `18px–20px` (`1.25rem`)
  - Inputs de formulario: `14px–16px` (`1rem`)
  - Botones, tabs, badges, toasts y buscadores: `9999px` (pill completo)

---

## 3. Shell del Sistema (Sidebar + Header)

### Sidebar Izquierdo
- Integrado sobre `--ui-canvas` (sin bordes gruesos que corten la vista).
- Bloque superior con marca + saludo limpio (`Hola, <Nombre>`) y subtítulo de empresa/rol.
- **Ítem activo**: pill de color primario (`background: var(--ui-primary); color: var(--ui-primary-ink); border-radius: 9999px;`) con badge circular de acento (`var(--ui-accent)`) a la derecha.
- **Ítems inactivos**: sin fondo, texto `--ui-ink-secondary`, hover `--ui-surface-hover`, contadores en pills circulares sutiles.
- En móvil (`< 1024px`): drawer deslizable suave con backdrop borroso.

### Cabecera de Módulo (2 Filas Ordenadas — Nunca se rompe)
Para evitar títulos partidos o pestañas cortadas:
- **Fila 1**: Izquierda con título (`whitespace-nowrap`), badge contador (`whitespace-nowrap`) y acción secundaria; derecha con selector de contexto (empresa/almacén), botón primario pill espresso y acciones circulares (notificaciones, tema, perfil).
- **Fila 2** (cuando el módulo tiene subpestañas): barra dedicada `flex-wrap` con todas las pestañas pill con holgura.

---

## 4. Componentes del Sistema

### 4.1 Botones
- **Primario**: Pill de color primario (`rounded-full px-4 py-2 text-xs font-semibold`), `background: var(--ui-primary)`, `color: var(--ui-primary-ink)`, `active:scale-[0.97]`.
- **Secundario**: Pill blanco/superficie (`rounded-full px-4 py-2 text-xs font-semibold`), `background: var(--ui-surface)`, `border: 1px solid var(--ui-border-strong)`, `color: var(--ui-ink)`.
- **Acento / Alerta**: Pill de color acento (`background: var(--ui-accent); color: #ffffff`) solo para una acción destacada.
- **Icon Button**: Circular `36px × 36px` (`rounded-full`), fondo `--ui-surface` o `--ui-surface-soft`, borde `--ui-border`.

### 4.2 Cards
- **KPI Card**: `background: var(--ui-surface); border: 1px solid var(--ui-border); border-radius: 1.25rem; padding: 1rem 1.15rem;`. Etiqueta arriba (`12px muted`), valor grande abajo a la izquierda + micro-estado con punto de color al costado.
- **Content Card**: `background: var(--ui-surface); border: 1px solid var(--ui-border); border-radius: 1.5rem; padding: 1.25rem; box-shadow: var(--ui-shadow-card);`.
- **Dark Contrast Feature Card** (para paneles de seguimiento, pasos críticos o resúmenes destacados):
  - Superficie de alto contraste (`background: var(--ui-contrast-bg); color: var(--ui-contrast-ink); border: 1px solid rgba(255,255,255,0.08)`).
  - Stepper horizontal usando `var(--ui-accent)`.
  - Filas internas en `rgba(255, 255, 255, 0.06)` con `border-radius: 1rem`.
  - CTA inferior pill blanco sólido (`#FFFFFF` con texto `#18181b`).

### 4.3 Pestañas (Tabs & Filter Pills)
- Contenedor limpio con `gap: 0.4rem` y `flex-wrap`.
- **Tab activa**: pill primaria (`background: var(--ui-primary); color: var(--ui-primary-ink)`).
- **Tab inactiva**: pill suave (`background: var(--ui-surface-soft); color: var(--ui-ink-secondary)`), hover `--ui-surface-hover`.
- Incluir contador integrado (`Pendientes 5`) con `opacity: 0.75` y `tabular-nums`.

### 4.4 Tablas y Responsive (Sin Scroll Horizontal en Móvil)
- **Desktop**:
  - Cabecera `<thead>` minimalista: `11px`, `font-weight: 500`, `color: var(--ui-ink-muted)`, sin fondo pesado, borde inferior `1px solid var(--ui-border)`.
  - Filas con `padding: 0.85rem 0.75rem`, avatar circular con iniciales en tonos pastel cálidos, texto principal semibold + subtexto muted debajo.
  - Fila seleccionada o con alerta: `background: var(--ui-highlight); border-radius: 1rem;`.
  - Barra contextual inferior dentro de la tabla para el ítem seleccionado con botón pill de acción rápida (`Abrir detalle >`).
- **Móvil (`< 768px`)**:
  - **Prohibido** dejar tablas anchas cortadas con scroll horizontal incómodo.
  - Transformar cada `<tr>` en una **card vertical** (`display: block; background: var(--ui-surface); border: 1px solid var(--ui-border); border-radius: 1.15rem; padding: 0.9rem; margin-bottom: 0.75rem;`), ocultando `<thead>` y mostrando cada celda con su etiqueta (`data-label`) a la izquierda y el valor a la derecha (`display: flex; justify-content: space-between;`).

### 4.5 Formularios e Inputs
- **Buscador**: Pill completo (`border-radius: 9999px`), fondo `--ui-surface-soft`, borde `--ui-border`, icono lupa a la izquierda, botón limpiar `×` a la derecha, focus con borde `var(--ui-primary)`.
- **Inputs / Textareas / Selects**:
  - `border-radius: 0.95rem`, `background: var(--ui-surface-soft)`, `border: 1px solid var(--ui-border)`, `color: var(--ui-ink)`, `padding: 0.65rem 0.9rem`, `font-size: 0.8rem`.
  - Focus: `background: var(--ui-surface); border-color: var(--ui-primary);`.
  - Labels siempre arriba en `11px font-semibold color: var(--ui-ink-secondary)`.
- **Selects con muchas opciones**: preferir buscador combobox personalizado (`.tn-picker-menu`) en lugar de `<select>` nativo que se desborde en móvil.

### 4.6 Modals (Diálogos y Bottom Sheets)
- **Backdrop**: `rgba(28, 25, 23, 0.48)` con `backdrop-filter: blur(6px)`.
- **Contenedor**: `background: var(--ui-surface); border: 1px solid var(--ui-border); border-radius: 1.5rem; box-shadow: var(--ui-shadow-float);`.
- **Estructura**:
  1. Header con título + subtítulo + botón cerrar circular (`36px × 36px` en `--ui-surface-soft`).
  2. Body scrollable (`max-height: 75dvh`) con espaciado generoso (`gap: 1rem`).
  3. Footer con borde superior `--ui-border`, botón secundario pill (Cancelar) y botón primario pill espresso (Guardar / Confirmar).
- **Responsive móvil**: se ancla abajo como bottom-sheet (`border-radius: 1.75rem 1.75rem 0 0; width: 100%; max-height: 90dvh;`).

### 4.7 Toasts (Notificaciones)
- Siempre tipo **pill flotante** (`border-radius: 9999px`), centrado arriba o abajo-derecha, `z-index: 9999`, animación suave de entrada (`translateY(-8px) → 0`).
- **Light mode**: fondo `#1C1917`, texto `#FAF8F5`.
- **Dark mode**: fondo `#FAF8F5`, texto `#1C1917` (usar `!important` si Tailwind colisiona, para garantizar legibilidad absoluta).
- Incluye un punto indicador de `8px` (`--ui-success`, `--ui-warning`, `--ui-danger`) y texto conciso de 1 línea.

---

## 4.8 Craft & Polish (Principios de Composición y Micro-interacción)

Inspirado en las mejores prácticas de `benjitaylor/skills`:
- **Radio concéntrico (Nested Radii)**: Cuando un elemento va dentro de una tarjeta con padding, respeta `radio_interno = radio_externo - padding` (ej. card `24px` con padding `12px` → bloque interno `12px–14px`).
- **Alto ratio señal/ruido**: Cada KPI muestra **1 cifra protagonista** (`tabular-nums`) + **1 micro-contexto** con punto de color (`• 12 pendientes`). Evitar etiquetas redundantes, gradientes decorativos o bordes dobles.
- **Bento equilibrado**: En dashboards, agrupar bloques en grillas limpias (`12 cols` en desktop, `1 col` en móvil) alternando superficies claras (`--ui-surface`) con **un solo bloque de alto contraste** (`--ui-contrast-bg`) como ancla visual.
- **Micro-interacciones táctiles**:
  - Curva estándar: `cubic-bezier(0.22, 1, 0.36, 1)` (`160ms–220ms`).
  - Feedback al presionar botones pill y cards clicables: `transform: scale(0.97)`.
  - Transiciones solo en `transform`, `opacity`, `background-color` y `border-color`.
- **Anti-clutter**: En tablas y listas, priorizar nombre + subtexto compacto en la primera columna, alinear números a la derecha o con `tabular-nums`, y ocultar acciones secundarias hasta el hover o menú limpio.

---

## 5. Procedimiento al Aplicar esta Skill a un Módulo o al Sistema

Cuando el usuario pida aplicar esta skill para rediseñar el sistema o un módulo específico:

1. **Inyectar tokens base** (`:root` y `html.dark`) en la hoja de estilos principal (`src/styles/input.css` o `<style>` del portal) sin romper la lógica ni los IDs JavaScript existentes.
2. **Migrar por capas ordenadas**:
   - Paso 1: Canvas, Sidebar y Header de 2 filas (garantizar que nada se parta ni se corte).
   - Paso 2: KPI cards, Content cards y Dark Espresso Feature Cards.
   - Paso 3: Botones pill, Tabs pill y Badges semánticos cálidos.
   - Paso 4: Tablas con filas limpias, highlight cálido y transformación responsive a cards en móvil.
   - Paso 5: Formularios, buscadores pill, Modals y Toasts con contraste garantizado en light y dark mode.
3. **Verificación obligatoria**:
   - Recompilar CSS (`npm run build:css` si el proyecto usa Tailwind).
   - Comprobar que **ningún ID de DOM ni evento `onclick`/`onchange`/`onsubmit`** fue alterado.
   - Validar contraste en **Modo Claro y Modo Oscuro** (especialmente cabeceras, toasts, cajas internas y desplegables).
   - Validar que en **móvil (`375px`)** no exista scroll horizontal en tablas ni desborde de selects.
