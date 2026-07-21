# Paradox Mobile Detailing — Design System

Luxury, owner-operated mobile detailing. Matte black + polished gold. Feels like a
high-end automotive brand: restrained, precise, premium.

## Color

- `--pmd-black`: #0a0a0a (matte black page background)
- `--pmd-panel`: #121110 (slightly raised panels/cards)
- `--pmd-panel-2`: #171512 (secondary panels)
- `--pmd-border`: rgba(197, 160, 89, 0.28) (gold hairline borders)
- `--pmd-gold`: #c5a059 (base polished gold — text, headers)
- `--pmd-gold-bright`: #e7c983 (highlight gold)
- `--pmd-gold-deep`: #9a7735 (shadow gold)
- Gold gradient for headers/CTAs: linear-gradient(135deg,#e7c983,#c5a059 45%,#9a7735)
- Text muted: #b8b0a2 (warm off-white body text on black)
- Body text: #e9e4da

Rule: gold is used for headers, borders, prices, and CTAs. Body copy stays warm
off-white for readability. No other accent colors.

## Typography

- Display / headers: "Cormorant Garamond" (elegant high-contrast serif) — big, light weight
- Labels / nav / buttons: "Poppins" uppercase with wide letter-spacing
- Body: "Poppins", generous line-height (1.7)

## Layout

- Fixed top nav bar: logo top-left, centered nav links, gold "Call" button top-right.
- Full-width sections with max-w-6xl inner container, generous vertical padding (py-24).
- Section headers: small gold uppercase eyebrow + large serif title + gold underline rule.
- Cards: matte panel background, gold hairline border, subtle inner glow on hover.
- Floating gold phone button fixed bottom-right, always visible, subtle pulse.

## Components

- Price rows: label left, gold price right, hairline divider between rows.
- Service-area chips: bordered gold pills in a responsive grid.
- Rules box: bordered panel above the form, each rule with a gold marker.
- Form: dark inputs with gold focus ring, gold submit button.

## Motion

- One orchestrated page load: staggered fade-up reveals per section (Motion library).
- Hover: gold border brighten + slight lift on cards and buttons.
- Floating phone button: gentle pulse ring.
