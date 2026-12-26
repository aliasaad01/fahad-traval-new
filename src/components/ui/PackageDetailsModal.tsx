import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Building2,
  CalendarDays,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Route,
  Users,
  X,
} from "lucide-react";
import { PackageGallery } from "./PackageGallery";
import {
  PACKAGE_LISTING_CONTENT,
  PACKAGE_MODAL_COPY,
} from "@/src/data/siteContent";
import {
  buildPackageInquiryMessage,
  buildWhatsAppUrl,
  formatDurationAr,
  formatNightCountAr,
  formatNumber,
  formatPackageTravelersAr,
  formatSarPrice,
  formatStopsCountAr,
} from "@/src/lib/format";
import {
  MODAL_BACKDROP_VARIANTS,
  MODAL_PANEL_VARIANTS,
} from "@/src/styles/motion";
import type { PackageItem } from "@/src/types";

export interface PackageDetailsModalProps {
  pkg: PackageItem | null;
  onClose: () => void;
  /** Optional ref to the exact trigger button so focus returns reliably on close */
  returnFocusRef?: React.RefObject<HTMLElement | null>;
}

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

/**
 * Accessible, mobile-first Package Details Modal for الفهد للسياحة.
 * - Opens over the homepage without navigation or reload.
 * - Locks body scroll, traps Tab/Shift+Tab focus, handles Escape and backdrop click.
 * - Restores focus to the exact Details trigger button on close.
 * - Renders only verified source-backed fields; hides empty sections and null prices.
 */
export function PackageDetailsModal({
  pkg,
  onClose,
  returnFocusRef,
}: PackageDetailsModalProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const hadOpenPackageRef = useRef(false);
  const onCloseRef = useRef(onClose);

  onCloseRef.current = onClose;

  // Body scroll lock, Escape dismissal, initial focus, and Tab/Shift+Tab focus trap
  useEffect(() => {
    if (!pkg) {
      if (hadOpenPackageRef.current) {
        hadOpenPackageRef.current = false;
        const triggerEl = returnFocusRef?.current;
        if (triggerEl && typeof triggerEl.focus === "function") {
          window.requestAnimationFrame(() => {
            triggerEl.focus();
          });
        }
      }
      return;
    }

    hadOpenPackageRef.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusRaf = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== "Tab") return;

      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter(
        (el) => el.getClientRects().length > 0 || el === document.activeElement,
      );

      if (focusable.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (!active || active === first || !dialog.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else {
        if (!active || active === last || !dialog.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusRaf);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [pkg, returnFocusRef]);

  const formattedPrice = pkg ? formatSarPrice(pkg.priceAmount) : null;
  const whatsappUrl = pkg
    ? buildWhatsAppUrl(buildPackageInquiryMessage(pkg.title))
    : null;
  const trimmedHotelInfo = pkg?.hotelInfoAr?.trim() ?? "";
  const trimmedSummary = pkg?.summary?.trim() ?? "";

  return (
    <AnimatePresence>
      {pkg && (
        <motion.div
          key="package-modal-backdrop"
          variants={shouldReduceMotion ? undefined : MODAL_BACKDROP_VARIANTS}
          initial={shouldReduceMotion ? false : "hidden"}
          animate="visible"
          exit={shouldReduceMotion ? undefined : "exit"}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center overscroll-contain bg-surface-dark/55 backdrop-blur-[2px] sm:items-center sm:p-5 lg:p-6"
        >
          <motion.div
            key={`package-modal-panel-${pkg.id}`}
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="package-modal-title"
            tabIndex={-1}
            variants={shouldReduceMotion ? undefined : MODAL_PANEL_VARIANTS}
            initial={shouldReduceMotion ? false : "hidden"}
            animate="visible"
            exit={shouldReduceMotion ? undefined : "exit"}
            onClick={(event) => event.stopPropagation()}
            className="flex h-[100dvh] w-full flex-col overflow-hidden bg-canvas text-ink shadow-modal outline-none sm:h-auto sm:max-h-[90dvh] sm:max-w-3xl sm:rounded-modal lg:max-w-5xl"
          >
            {/* Sticky Modal Header */}
            <header className="flex shrink-0 items-start justify-between gap-4 border-b border-border-subtle bg-canvas px-5 py-4 sm:px-7 sm:py-5">
              <div className="min-w-0 flex-1">
                <p className="m-0 text-sm font-semibold text-brand-primary">
                  {pkg.countryNameAr}
                </p>
                <h2
                  id="package-modal-title"
                  className="mt-1 font-display text-[1.2rem] font-bold leading-snug text-ink sm:text-[1.45rem]"
                >
                  {pkg.title}
                </h2>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={PACKAGE_MODAL_COPY.closeLabelAr}
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-ink transition-[background-color,border-color,color,transform] duration-[var(--duration-fast)] hover:border-border-strong hover:bg-surface-muted active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </header>

            {/* Scrollable Content Body */}
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-7 sm:py-6">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,1fr)] lg:items-start lg:gap-8">
                {/* Media Column */}
                <div className="flex flex-col gap-4">
                  <PackageGallery
                    key={pkg.id}
                    images={pkg.galleryImages}
                    fallbackImage={pkg.cardImage}
                    title={pkg.title}
                  />

                  {/* Price — rendered ONLY when a confirmed price exists */}
                  {formattedPrice && (
                    <div className="flex items-baseline justify-between gap-4 rounded-media border border-brand-primary/20 bg-brand-primary-soft/60 px-4 py-3.5">
                      <span className="text-sm font-semibold text-ink-secondary">
                        {PACKAGE_MODAL_COPY.priceLabelAr}
                      </span>
                      <span className="numeric-western font-display text-[1.35rem] font-bold text-brand-primary">
                        {`ابتداءً من ${formattedPrice}`}
                      </span>
                    </div>
                  )}
                </div>

                {/* Details Column */}
                <div className="flex min-w-0 flex-col gap-6">
                  {/* Compact Summary Metadata */}
                  <dl className="m-0 grid grid-cols-2 gap-2.5 sm:gap-3">
                    <div className="min-w-0 rounded-media border border-border-subtle bg-surface p-3 sm:p-3.5">
                      <dt className="flex items-center gap-1.5 text-caption font-medium text-ink-muted">
                        <CalendarDays
                          className="h-3.5 w-3.5 shrink-0 text-brand-primary"
                          aria-hidden="true"
                        />
                        <span>{PACKAGE_MODAL_COPY.durationLabelAr}</span>
                      </dt>
                      <dd className="m-0 mt-1 text-sm font-semibold leading-snug text-ink">
                        {formatDurationAr(pkg.durationDays, pkg.durationNights)}
                      </dd>
                    </div>

                    <div className="min-w-0 rounded-media border border-border-subtle bg-surface p-3 sm:p-3.5">
                      <dt className="flex items-center gap-1.5 text-caption font-medium text-ink-muted">
                        <Users
                          className="h-3.5 w-3.5 shrink-0 text-brand-primary"
                          aria-hidden="true"
                        />
                        <span>{PACKAGE_MODAL_COPY.travelersLabelAr}</span>
                      </dt>
                      <dd className="m-0 mt-1 text-sm font-semibold leading-snug text-ink">
                        {formatPackageTravelersAr(pkg.travelerCount)}
                      </dd>
                    </div>

                    <div className="min-w-0 rounded-media border border-border-subtle bg-surface p-3 sm:p-3.5">
                      <dt className="flex items-center gap-1.5 text-caption font-medium text-ink-muted">
                        <MapPin
                          className="h-3.5 w-3.5 shrink-0 text-brand-primary"
                          aria-hidden="true"
                        />
                        <span>{PACKAGE_MODAL_COPY.destinationLabelAr}</span>
                      </dt>
                      <dd className="m-0 mt-1 text-sm font-semibold leading-snug text-ink">
                        {pkg.countryNameAr}
                      </dd>
                    </div>

                    {pkg.route.length > 0 && (
                      <div className="min-w-0 rounded-media border border-border-subtle bg-surface p-3 sm:p-3.5">
                        <dt className="flex items-center gap-1.5 text-caption font-medium text-ink-muted">
                          <Route
                            className="h-3.5 w-3.5 shrink-0 text-brand-primary"
                            aria-hidden="true"
                          />
                          <span>{PACKAGE_MODAL_COPY.stopsLabelAr}</span>
                        </dt>
                        <dd className="m-0 mt-1 text-sm font-semibold leading-snug text-ink">
                          {formatStopsCountAr(pkg.route.length)}
                        </dd>
                      </div>
                    )}
                  </dl>

                  {/* Full Original Description */}
                  {trimmedSummary && (
                    <section aria-labelledby="modal-description-heading">
                      <h3
                        id="modal-description-heading"
                        className="font-display text-base font-bold text-ink"
                      >
                        {PACKAGE_MODAL_COPY.descriptionHeadingAr}
                      </h3>
                      <p className="m-0 mt-2 text-[0.9375rem] leading-[1.85] text-ink-secondary">
                        {trimmedSummary}
                      </p>
                    </section>
                  )}

                  {/* Ordered Itinerary */}
                  {pkg.route.length > 0 && (
                    <section aria-labelledby="modal-itinerary-heading">
                      <h3
                        id="modal-itinerary-heading"
                        className="font-display text-base font-bold text-ink"
                      >
                        {PACKAGE_MODAL_COPY.itineraryHeadingAr}
                      </h3>
                      <ol className="m-0 mt-3 flex list-none flex-col gap-2.5 p-0">
                        {pkg.route.map((stop, index) => (
                          <li
                            key={`${stop.locationAr}-${index}`}
                            className="flex items-start justify-between gap-3 rounded-media border border-border-subtle bg-surface/75 px-3.5 py-2.5"
                          >
                            <div className="flex min-w-0 items-start gap-3">
                              <span
                                className="numeric-western inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-primary-soft text-caption font-bold text-brand-primary"
                                aria-hidden="true"
                              >
                                {formatNumber(index + 1)}
                              </span>
                              <div className="min-w-0">
                                <p className="m-0 text-sm font-semibold text-ink">
                                  {stop.locationAr}
                                </p>
                                {stop.note && (
                                  <p className="m-0 mt-0.5 text-caption text-ink-muted">
                                    {stop.note}
                                  </p>
                                )}
                              </div>
                            </div>
                            <span className="shrink-0 whitespace-nowrap rounded-full bg-canvas px-2.5 py-0.5 text-caption font-semibold text-ink-secondary ring-1 ring-border">
                              {formatNightCountAr(stop.nights)}
                            </span>
                          </li>
                        ))}
                      </ol>
                    </section>
                  )}

                  {/* Accommodation / Hotels — strictly source-backed */}
                  {trimmedHotelInfo && (
                    <section aria-labelledby="modal-hotels-heading">
                      <h3
                        id="modal-hotels-heading"
                        className="font-display text-base font-bold text-ink"
                      >
                        {PACKAGE_MODAL_COPY.hotelsHeadingAr}
                      </h3>
                      <div className="mt-2.5 flex items-start gap-3 rounded-media border border-border bg-surface p-4">
                        <Building2
                          className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary"
                          aria-hidden="true"
                        />
                        <p className="m-0 text-[0.9375rem] leading-relaxed text-ink-secondary">
                          {trimmedHotelInfo}
                        </p>
                      </div>
                    </section>
                  )}

                  {/* Included Services */}
                  {pkg.includedItems.length > 0 && (
                    <section aria-labelledby="modal-included-heading">
                      <h3
                        id="modal-included-heading"
                        className="font-display text-base font-bold text-ink"
                      >
                        {PACKAGE_MODAL_COPY.includedHeadingAr}
                      </h3>
                      <ul className="m-0 mt-3 grid list-none grid-cols-1 gap-2 p-0 sm:grid-cols-2 lg:grid-cols-1">
                        {pkg.includedItems.map((item, index) => (
                          <li
                            key={`${item}-${index}`}
                            className="flex items-start gap-2.5 text-[0.9375rem] leading-relaxed text-ink-secondary"
                          >
                            <CheckCircle2
                              className="mt-1 h-4 w-4 shrink-0 text-brand-primary"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}
                </div>
              </div>
            </div>

            {/* Sticky Bottom Action Bar (safe-area aware on mobile) */}
            <footer className="shrink-0 border-t border-border-subtle bg-canvas px-5 py-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] sm:px-7 sm:py-4">
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-control bg-whatsapp px-6 py-3 text-body font-bold text-white transition-[background-color,transform] duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:bg-whatsapp-hover active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:w-auto sm:min-w-[18rem]"
                >
                  <MessageCircle
                    className="h-5 w-5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{PACKAGE_MODAL_COPY.whatsappCtaLabelAr}</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  title={PACKAGE_LISTING_CONTENT.whatsappPendingLabelAr}
                  className="inline-flex min-h-12 w-full cursor-not-allowed items-center justify-center gap-2 rounded-control border border-border bg-surface-muted px-6 py-3 text-body font-bold text-ink-subtle sm:w-auto sm:min-w-[18rem]"
                >
                  <MessageCircle
                    className="h-5 w-5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{PACKAGE_MODAL_COPY.whatsappCtaLabelAr}</span>
                </button>
              )}
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
