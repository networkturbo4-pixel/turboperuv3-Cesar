# DESIGN.md — TurboNetwork Omnichannel Messages (PC & Mobile)

Design system derived from [`VoltAgent/awesome-design-md`](https://github.com/voltagent/awesome-design-md) combining **Vercel Geist** (Light Mode), **Linear** (Dark Mode), and **Apple Fluid Interfaces** (Mobile Gestures & Motion).

## 1. Visual Philosophy
- **Quiet luxury & hairline precision**: 1px hairlines (`#ebebeb` light / `#23252a` dark) replace heavy shadows and noisy borders.
- **Aligned 3-column desktop grid**: Sidebar (`324px`) · Chat Canvas (`1fr`) · CRM Right Panel (`328px`) sharing a unified `56px` top header baseline.
- **Selective chromatic accent**: `--brand-primary` is reserved for active controls, primary CTAs, unread dots, and outgoing message bubbles—never decorative clutter.
- **App-native mobile shell**: `100dvh` full-bleed layout, frosted translucent headers (`backdrop-filter: blur(20px)`), 90%/10% composer bar, and edge-to-edge iOS bottom sheet for the CRM Panel.

## 2. Color Tokens

### Light Mode (Vercel-inspired)
- Canvas: `#fafafa`
- Surface 1 (Panels / Cards): `#ffffff`
- Surface 2 (Subtle / Rails / Hover): `#f5f5f5`
- Hairline: `#ebebeb`
- Hairline Strong: `#d4d4d8`
- Ink Primary: `#171717`
- Ink Secondary: `#4d4d4d`
- Ink Muted: `#737373`

### Dark Mode (Linear-inspired)
- Canvas: `#0b0c0e`
- Surface 1 (Panels): `#0f1011`
- Surface 2 (Elevated / Rails): `#141516`
- Surface 3 (Cards / Incoming bubbles): `#18191a`
- Hairline: `#23252a`
- Hairline Strong: `#34343a`
- Ink Primary: `#f7f8f8`
- Ink Secondary: `#d0d6e0`
- Ink Muted: `#8a8f98`
- Semantic Success: `#27a644`

## 3. Typography & Rhythm
- Font stack: `Inter, -apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif`
- Optical tracking: `-0.02em` on titles/names, `0` on body copy (`14px`, line-height `1.45`), `0.03em` on uppercase micro-eyebrows (`11px`).
- Tabular figures (`font-variant-numeric: tabular-nums`) on all timestamps, counters, phone numbers, and receipt amounts.
- Radii: `8px` controls, `12px` cards/inputs, `16px` bubbles/popovers, `22px` mobile bottom sheet, `9999px` pills & avatars.
