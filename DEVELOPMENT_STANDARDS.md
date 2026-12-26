# Al-Fahad Tourism (الفهد للسياحة) — Development Standards

Permanent engineering and design standards for all homepage sections, components, and future implementation phases.

## 1. Official Brand Naming

- **Official Arabic Brand Name:** `الفهد للسياحة`
- **English Brand Identity:** `Al-Fahad Tourism`
- **Single Source of Truth:** Always import `SITE_CONFIG.brand.nameAr`, `OFFICIAL_BRAND_NAME_AR`, or `FOOTER_BRAND_CONFIG` from `src/data/siteContent.ts` (re-exported via `src/data/index.ts`).
- Do **not** hardcode brand-name strings or alternate Arabic variations (such as `فهد ترافل`) in visible UI, components, SEO metadata, or copy.
- Keep the supplied logo image (`/assets/aistudio/favicon_15bf2e85.png`), domain, project folder, package IDs, and technical identifiers unchanged.

## 2. Global Mobile-First Workflow (Mandatory)

Every new section, layout, and component must be authored mobile-first:

1. Start from the smallest supported mobile viewport (`360px`).
2. Define mobile layout, spacing, stacking, and typography as the unprefixed base styles.
3. Add tablet enhancements progressively (`sm:`, `md:`).
4. Add laptop/desktop enhancements last (`lg:`, `xl:`, `2xl:`).
5. Never design desktop-first and shrink it afterward.

### Baseline Test Widths

Verify every new section and change across all six baseline widths in this order:

| Viewport                  | Width    | Focus                                              |
| ------------------------- | -------- | -------------------------------------------------- |
| Small mobile              | `360px`  | Tightest layout, text wrapping, zero overflow      |
| Standard mobile           | `390px`  | Balanced spacing, readable Arabic copy, CTA sizing |
| Tablet                    | `768px`  | Progressive grid/spacing upgrades                  |
| Laptop / tablet landscape | `1024px` | Desktop header row, horizontal proportions         |
| Desktop                   | `1440px` | Comfortable max-widths, visual rhythm              |
| Large desktop             | `1792px` | Header span and centered content balance           |

### Responsive & RTL Quality Requirements

- **Zero horizontal overflow** at every baseline width.
- **Readable Arabic typography** using `IBM Plex Sans Arabic`, Western digits (`0123456789`), and `SAR / ر.س` currency formatting.
- **Strict RTL layout** (`dir="rtl"`, `lang="ar"`) using logical Tailwind properties (`ps-*`, `pe-*`, `ms-*`, `me-*`, `text-start`, `text-end`).
- **Comfortable touch targets** (`>= 44px` minimum interactive height/width on mobile).
- **No overlapping floating elements** (account for the fixed bottom-right WhatsApp action on narrow screens).
- **Usable navigation** on both mobile drawer (`< lg`) and single-row desktop bar (`lg+`).
- **Adaptive controls and cards** that stack or resize naturally on narrow screens without clipping or cramped text.

## 3. Motion & Reduced-Motion Standards

- Respect `prefers-reduced-motion: reduce` globally (`<MotionConfig reducedMotion="user">` in `src/main.tsx`, CSS media rule in `src/index.css`, and `useReducedMotion()` inside custom SVG/vector animations).
- Keep entrance animations lightweight, vector-based, and single-play (no continuous idle loops).
- Reserve fixed wrapper dimensions around animated graphics to prevent layout shift (CLS).
- Prefer compositor-friendly transforms and opacity transitions; avoid animating layout properties (`width`, `height`, `top`, `left`).
