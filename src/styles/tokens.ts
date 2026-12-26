/**
 * Al-Fahad Tourism — Centralized TypeScript Design Tokens
 *
 * Mirrors CSS custom properties declared in src/index.css (@theme).
 */

export const BRAND_TOKENS = {
  /** VERIFIED from public/assets/aistudio/favicon_15bf2e85.png */
  logoBlack: "#000000",
  /** VERIFIED from public/assets/aistudio/favicon_15bf2e85.png */
  logoGold: "#c8ab6f",
  /** VERIFIED from public/assets/aistudio/image_5d86b75b.png — Hero solid green */
  primaryGreen: "#217660",
  /** VERIFIED from public/assets/aistudio/image_5d86b75b.png — Header green text */
  secondaryGreen: "#248069",
  /** ADJUSTED for WCAG AA (5.20:1) from reference hero highlight */
  highlightGreen: "#187a6b",
  /** VERIFIED from public/assets/aistudio/image_5d86b75b.png — Header dark CTA pill */
  headerPillDark: "#0d1c08",
  /** VERIFIED from public/assets/aistudio/image_5d86b75b.png — Floating WA circle */
  whatsappFloatGreen: "#2db742",
  /** VERIFIED from public/assets/aistudio/image_5d86b75b.png — Floating WA label box */
  whatsappLabelBg: "#f5f7f9",
} as const;

export const BREAKPOINT_PX = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1440,
} as const;

export const LAYOUT_TOKENS = {
  narrowMaxWidth: "45rem",
  containerMaxWidth: "80rem",
  wideMaxWidth: "90rem",
  headerMaxWidth: "112rem",
  headerHeightPx: 73,
  headerAnchorOffsetPx: 80,
  minTouchTargetPx: 44,
  maxMobileStickyViewportRatio: 0.15,
} as const;

export const TYPOGRAPHY_TOKENS = {
  fontFamily:
    '"IBM Plex Sans Arabic", system-ui, -apple-system, "Segoe UI", Tahoma, Arial, sans-serif',
  numeralSystem: "western-0123456789",
  weights: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
} as const;

export const RADIUS_TOKENS = {
  control: "0.75rem",
  media: "0.875rem",
  card: "1.125rem",
  modal: "1.5rem",
  full: "9999px",
} as const;

export const Z_INDEX_TOKENS = {
  base: 0,
  sticky: 20,
  floatingAction: 30,
  mobileMenu: 40,
  modalBackdrop: 50,
  modalContent: 60,
} as const;

export const TOKEN_VERIFICATION_MAP = {
  verified: [
    "logoBlack (#000000) — Al-Fahad Tourism logo",
    "logoGold (#c8ab6f) — Al-Fahad Tourism logo",
    "primaryGreen (#217660) — reference screenshot hero background",
    "secondaryGreen (#248069) — reference screenshot header link green",
    "headerPillDark (#0d1c08) — reference screenshot header CTA pill",
    "headerHeight (73px) — reference screenshot white top bar",
    "whatsappFloatGreen (#2db742) — reference screenshot floating button",
    "whatsappLabelBg (#f5f7f9) — reference screenshot floating label box",
    "direction (rtl), language (ar), digits (0123456789), currency (SAR / ر.س)",
  ],
  approximated: [
    "highlightGreen (#187a6b) — darkened from sampled #1e9a89 for WCAG AA 5.20:1 contrast",
    "typeface (IBM Plex Sans Arabic, SIL OFL)",
    "responsive spacing, fluid typography clamps, and shadow scale",
  ],
} as const;
