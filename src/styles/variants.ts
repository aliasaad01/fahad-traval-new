/**
 * Al-Fahad Tourism — Reusable Component Style Foundations
 *
 * Pure class-name recipes built exclusively on centralized design tokens from
 * src/index.css. No actual UI components or homepage sections are rendered here.
 *
 * RTL & Accessibility Notes:
 * - Uses logical properties (ps/pe/ms/me/text-start/text-end) only.
 * - Ensures >=44px mobile touch height and single-line controls where appropriate.
 * - Single-elevation card depth (hairline border OR shadow — never cluttered stacks).
 * - Zero thick left/right accent stripes.
 */

export const SECTION_STYLES = {
  base: "relative w-full py-14 md:py-20 lg:py-[6.5rem]",
  compact: "relative w-full py-10 md:py-14 lg:py-18",
  canvas: "bg-canvas text-ink",
  surface: "bg-surface text-ink",
  muted: "bg-surface-muted text-ink",
  dark: "bg-surface-dark text-ink-inverse",
  dividerTop: "border-t border-border-subtle",
  dividerBottom: "border-b border-border-subtle",
} as const;

export const CONTAINER_STYLES = {
  narrow: "mx-auto w-full max-w-(--container-narrow) px-4 sm:px-6 lg:px-8",
  content: "mx-auto w-full max-w-(--container-content) px-4 sm:px-6 lg:px-8",
  wide: "mx-auto w-full max-w-(--container-wide) px-4 sm:px-6 lg:px-8",
  header:
    "mx-auto w-full max-w-(--container-header) px-4 sm:px-6 lg:px-10 xl:px-12",
} as const;

export const TYPOGRAPHY_STYLES = {
  display: "font-display text-display font-bold text-ink",
  sectionHeading: "font-display text-section font-bold text-ink",
  subsectionHeading: "font-display text-subsection font-semibold text-ink",
  cardHeading: "font-display text-card font-semibold text-ink",
  bodyLg: "text-body-lg font-normal text-ink-secondary max-w-[65ch]",
  body: "text-body font-normal text-ink-secondary max-w-[65ch]",
  label: "text-label font-medium text-ink",
  caption: "text-caption font-normal text-ink-muted",
  metaRow: "flex flex-wrap items-center gap-2 text-caption text-ink-muted",
  eyebrow: "text-caption font-semibold text-brand-primary",
  numeric: "numeric-western tabular-nums",
} as const;

const BUTTON_BASE =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-control font-medium transition-[background-color,color,border-color,box-shadow,transform] duration-[var(--duration-fast)] ease-[var(--ease-standard)] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:pointer-events-none disabled:opacity-50 cursor-pointer";

export const BUTTON_SIZES = {
  sm: "min-h-10 px-4 py-2 text-caption",
  md: "min-h-11 px-5 py-2.5 text-label",
  lg: "min-h-12 px-7 py-3 text-body",
  icon: "h-11 w-11 p-0",
} as const;

export const BUTTON_VARIANTS = {
  primary: `${BUTTON_BASE} bg-brand-primary text-brand-contrast hover:bg-brand-primary-hover active:bg-brand-primary-active`,
  secondary: `${BUTTON_BASE} bg-canvas text-brand-primary border border-border-strong hover:bg-brand-primary-soft hover:border-brand-primary`,
  headerPill:
    "inline-flex min-h-10 lg:min-h-11 items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-full bg-brand-primary px-4 xl:px-5 2xl:px-6 py-2 text-[13px] xl:text-caption font-semibold text-ink-inverse transition-[background-color,transform] duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:bg-brand-primary-hover active:bg-brand-primary-active active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus cursor-pointer",
  whatsapp: `${BUTTON_BASE} bg-whatsapp text-white hover:bg-whatsapp-hover`,
  ghost: `${BUTTON_BASE} bg-transparent text-ink hover:bg-surface-muted`,
  inverse: `${BUTTON_BASE} bg-brand-contrast text-brand-primary hover:bg-surface-muted`,
  goldOnDark: `${BUTTON_BASE} bg-brand-gold text-brand-black hover:bg-brand-gold-hover`,
} as const;

export const LINK_VARIANTS = {
  nav: "relative inline-flex items-center whitespace-nowrap shrink-0 text-label font-medium text-ink-secondary transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus",
  inline:
    "inline-flex items-center gap-1.5 font-medium text-brand-secondary underline decoration-brand-secondary/35 underline-offset-4 transition-colors duration-[var(--duration-fast)] hover:text-brand-primary hover:decoration-brand-primary",
  subtle:
    "inline-flex items-center gap-1.5 text-label text-ink-muted transition-colors duration-[var(--duration-fast)] hover:text-ink",
  inverse:
    "inline-flex items-center gap-1.5 text-label text-ink-inverse-muted transition-colors duration-[var(--duration-fast)] hover:text-ink-inverse",
} as const;

export const CARD_VARIANTS = {
  /** Single-elevation bordered card on white/light surfaces */
  bordered:
    "overflow-hidden rounded-card border border-border bg-surface-elevated transition-[border-color,transform] duration-[var(--duration-base)] ease-[var(--ease-standard)]",
  /** Single-elevation soft-shadow interactive card (no competing thick border) */
  elevated:
    "overflow-hidden rounded-card bg-surface-elevated shadow-card transition-[box-shadow,transform] duration-[var(--duration-base)] ease-[var(--ease-standard)] hover:-translate-y-0.5 hover:shadow-card-hover",
  /** Subtle unbordered tonal surface panel */
  tonal: "overflow-hidden rounded-card bg-surface text-ink",
  /** Dark surface feature frame */
  dark: "overflow-hidden rounded-card border border-border-dark bg-surface-dark-elevated text-ink-inverse",
} as const;

/**
 * Quiet metadata & controlled status indicators.
 * Per anti-clutter discipline, default static metadata should stay unboxed inline
 * text (`inlineMeta`); reserve boxed badges strictly for meaningful statuses.
 */
export const BADGE_VARIANTS = {
  inlineMeta: "inline-flex items-center gap-1.5 text-caption text-ink-muted",
  neutral:
    "inline-flex items-center gap-1 whitespace-nowrap rounded-md bg-surface-muted px-2.5 py-1 text-micro font-medium text-ink-secondary",
  brand:
    "inline-flex items-center gap-1 whitespace-nowrap rounded-md bg-brand-primary-soft px-2.5 py-1 text-micro font-medium text-brand-primary",
  gold: "inline-flex items-center gap-1 whitespace-nowrap rounded-md bg-brand-gold-soft px-2.5 py-1 text-micro font-medium text-brand-gold-ink",
  warning:
    "inline-flex items-center gap-1 whitespace-nowrap rounded-md bg-warning-soft px-2.5 py-1 text-micro font-medium text-warning",
  danger:
    "inline-flex items-center gap-1 whitespace-nowrap rounded-md bg-danger-soft px-2.5 py-1 text-micro font-medium text-danger",
} as const;

export const INPUT_STYLES = {
  label: "mb-1.5 block text-start text-label font-medium text-ink",
  field:
    "min-h-11 w-full rounded-control border border-border-strong bg-canvas px-4 py-2.5 text-start text-body text-ink placeholder:text-ink-subtle transition-[border-color,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:border-brand-secondary focus:border-brand-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/20 disabled:cursor-not-allowed disabled:bg-surface-muted disabled:opacity-65",
  helper: "mt-1.5 text-start text-caption text-ink-muted",
  error: "mt-1.5 text-start text-caption text-danger",
} as const;

export const SCRIM_STYLES = {
  bottom: "bg-gradient-to-t from-scrim-strong via-scrim-soft to-transparent",
  full: "bg-scrim-strong/75",
} as const;
