import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Building2,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Compass,
  Info,
  MapPin,
  MessageCircle,
  Route,
  Sparkles,
  Users,
  X,
  XCircle,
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

interface DetailListSectionProps {
  id: string;
  title: string;
  items: string[];
  icon: React.ReactNode;
  variant?: "default" | "muted";
}

function DetailListSection({
  id,
  title,
  items,
  icon,
  variant = "default",
}: DetailListSectionProps) {
  if (items.length === 0) return null;

  return (
    <section aria-labelledby={id}>
      <div className="mb-4 flex items-center gap-2">
        <span className="h-6 w-1 rounded-full bg-brand-primary" />
        <h3 id={id} className="font-display text-lg font-bold text-ink">
          {title}
        </h3>
      </div>

      <ul className="m-0 grid list-none grid-cols-1 gap-2.5 p-0 sm:grid-cols-2 lg:grid-cols-1">
        {items.map((item, index) => (
          <li
            key={`${item}-${index}`}
            className={`flex items-start gap-3 rounded-media border p-3 ${
              variant === "muted"
                ? "border-border-subtle bg-surface-muted/70"
                : "border-border-subtle bg-surface/80"
            }`}
          >
            {icon}
            <span className="text-sm leading-relaxed text-ink-secondary">
              {item}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function formatTravelDate(date: string): string {
  const parsedDate = new Date(`${date}T12:00:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }

  return new Intl.DateTimeFormat("ar-SA", {
    day: "numeric",
    month: "long",
    year: "numeric",
    calendar: "gregory",
  }).format(parsedDate);
}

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

  useEffect(() => {
    if (!pkg) {
      if (hadOpenPackageRef.current) {
        hadOpenPackageRef.current = false;
        const triggerEl = returnFocusRef?.current;

        if (triggerEl && typeof triggerEl.focus === "function") {
          window.requestAnimationFrame(() => triggerEl.focus());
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
        (element) =>
          element.getClientRects().length > 0 ||
          element === document.activeElement,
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
      } else if (!active || active === last || !dialog.contains(active)) {
        event.preventDefault();
        first.focus();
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

  const destinationHighlights = pkg
    ? Array.from(new Set(pkg.route.map((stop) => stop.locationAr)))
    : [];

  const packageHighlights = pkg ? (pkg.highlights?.filter(Boolean) ?? []) : [];

  const sightseeingTours = pkg
    ? (pkg.sightseeingTours?.filter(Boolean) ?? [])
    : [];

  const travelNotes = pkg ? (pkg.travelNotes?.filter(Boolean) ?? []) : [];

  const excludedItems = pkg ? (pkg.excludedItems?.filter(Boolean) ?? []) : [];

  const departureDate = pkg?.departureDate
    ? formatTravelDate(pkg.departureDate)
    : null;

  const returnDate = pkg?.returnDate ? formatTravelDate(pkg.returnDate) : null;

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
          className="fixed inset-0 z-50 flex items-end justify-center overscroll-contain bg-surface-dark/65 backdrop-blur-sm sm:items-center sm:p-5 lg:p-6"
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
            className="flex h-[100dvh] w-full flex-col overflow-hidden bg-canvas text-ink shadow-modal outline-none sm:h-auto sm:max-h-[92dvh] sm:max-w-3xl sm:rounded-modal lg:max-w-6xl"
          >
            {/* Header */}
            <header className="relative flex shrink-0 items-start justify-between gap-4 overflow-hidden border-b border-border-subtle bg-surface px-5 py-5 sm:px-8 sm:py-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-10 -top-20 h-44 w-44 rounded-full bg-brand-primary/10 blur-3xl"
              />

              <div className="relative min-w-0 flex-1">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-primary/15 bg-brand-primary-soft px-3 py-1 text-xs font-bold text-brand-primary">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {pkg.countryNameAr}
                  </span>

                  <span className="text-xs font-medium text-ink-muted">
                    الفهد للسياحة
                  </span>
                </div>

                <h2
                  id="package-modal-title"
                  className="font-display text-xl font-bold leading-relaxed text-ink sm:text-2xl"
                >
                  {pkg.title}
                </h2>

                <p className="mt-1 text-sm text-ink-muted">
                  تفاصيل رحلتك ومعلومات العرض
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={PACKAGE_MODAL_COPY.closeLabelAr}
                className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-canvas text-ink transition-colors hover:border-brand-primary/30 hover:bg-brand-primary-soft hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </header>

            {/* Scrollable Content */}
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-8 sm:py-7">
              <div className="grid grid-cols-1 gap-7 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-9">
                {/* Media and Price */}
                <div className="flex min-w-0 flex-col gap-5">
                  <div className="overflow-hidden rounded-modal border border-border-subtle bg-surface shadow-card">
                    <PackageGallery
                      key={pkg.id}
                      images={pkg.galleryImages}
                      fallbackImage={pkg.cardImage}
                      title={pkg.title}
                    />
                  </div>

                  {formattedPrice && (
                    <div className="relative overflow-hidden rounded-modal border border-brand-primary/20 bg-brand-primary-soft p-5 sm:p-6">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -left-8 -top-12 h-36 w-36 rounded-full bg-brand-primary/10 blur-2xl"
                      />

                      <div className="relative flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-sm font-semibold text-ink-secondary">
                            {PACKAGE_MODAL_COPY.priceLabelAr}
                          </p>
                          <p className="mt-1 text-xs text-ink-muted">
                            السعر الابتدائي للعرض
                          </p>
                        </div>

                        <div className="text-left">
                          <p className="numeric-western font-display text-2xl font-bold text-brand-primary sm:text-3xl">
                            {formattedPrice}
                          </p>
                          <p className="mt-1 text-xs text-ink-muted">
                            للشخصين حسب تفاصيل العرض
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Quick information */}
                  <div className="rounded-modal border border-border-subtle bg-surface p-4 sm:p-5">
                    <h3 className="mb-4 font-display text-base font-bold text-ink">
                      معلومات الرحلة
                    </h3>

                    <dl className="m-0 grid grid-cols-2 gap-3">
                      <div className="rounded-media border border-border-subtle bg-canvas p-3.5">
                        <dt className="flex items-center gap-2 text-xs font-medium text-ink-muted">
                          <CalendarDays
                            className="h-4 w-4 text-brand-primary"
                            aria-hidden="true"
                          />
                          مدة الرحلة
                        </dt>
                        <dd className="m-0 mt-2 text-sm font-bold text-ink">
                          {formatDurationAr(
                            pkg.durationDays,
                            pkg.durationNights,
                          )}
                        </dd>
                      </div>

                      <div className="rounded-media border border-border-subtle bg-canvas p-3.5">
                        <dt className="flex items-center gap-2 text-xs font-medium text-ink-muted">
                          <Users
                            className="h-4 w-4 text-brand-primary"
                            aria-hidden="true"
                          />
                          عدد المسافرين
                        </dt>
                        <dd className="m-0 mt-2 text-sm font-bold text-ink">
                          {formatPackageTravelersAr(pkg.travelerCount)}
                        </dd>
                      </div>

                      <div className="rounded-media border border-border-subtle bg-canvas p-3.5">
                        <dt className="flex items-center gap-2 text-xs font-medium text-ink-muted">
                          <MapPin
                            className="h-4 w-4 text-brand-primary"
                            aria-hidden="true"
                          />
                          الوجهة
                        </dt>
                        <dd className="m-0 mt-2 text-sm font-bold text-ink">
                          {pkg.countryNameAr}
                        </dd>
                      </div>

                      <div className="rounded-media border border-border-subtle bg-canvas p-3.5">
                        <dt className="flex items-center gap-2 text-xs font-medium text-ink-muted">
                          <Route
                            className="h-4 w-4 text-brand-primary"
                            aria-hidden="true"
                          />
                          محطات الرحلة
                        </dt>
                        <dd className="m-0 mt-2 text-sm font-bold text-ink">
                          {formatStopsCountAr(pkg.route.length)}
                        </dd>
                      </div>

                      {departureDate && (
                        <div className="rounded-media border border-brand-primary/15 bg-brand-primary-soft/50 p-3.5">
                          <dt className="flex items-center gap-2 text-xs font-medium text-ink-muted">
                            <CalendarDays
                              className="h-4 w-4 text-brand-primary"
                              aria-hidden="true"
                            />
                            تاريخ المغادرة
                          </dt>
                          <dd className="m-0 mt-2 text-sm font-bold leading-relaxed text-ink">
                            {departureDate}
                          </dd>
                        </div>
                      )}

                      {returnDate && (
                        <div className="rounded-media border border-brand-primary/15 bg-brand-primary-soft/50 p-3.5">
                          <dt className="flex items-center gap-2 text-xs font-medium text-ink-muted">
                            <CalendarDays
                              className="h-4 w-4 text-brand-primary"
                              aria-hidden="true"
                            />
                            تاريخ العودة
                          </dt>
                          <dd className="m-0 mt-2 text-sm font-bold leading-relaxed text-ink">
                            {returnDate}
                          </dd>
                        </div>
                      )}
                    </dl>
                  </div>

                  {/* Destination highlights */}
                  {destinationHighlights.length > 0 && (
                    <DetailListSection
                      id="modal-destinations-heading"
                      title="أبرز محطات الرحلة"
                      items={destinationHighlights}
                      icon={
                        <MapPin
                          className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary"
                          aria-hidden="true"
                        />
                      }
                    />
                  )}
                </div>

                {/* Details */}
                <div className="flex min-w-0 flex-col gap-7">
                  {/* Description */}
                  {trimmedSummary && (
                    <section aria-labelledby="modal-description-heading">
                      <div className="mb-3 flex items-center gap-2">
                        <span className="h-6 w-1 rounded-full bg-brand-primary" />
                        <h3
                          id="modal-description-heading"
                          className="font-display text-lg font-bold text-ink"
                        >
                          {PACKAGE_MODAL_COPY.descriptionHeadingAr}
                        </h3>
                      </div>

                      <p className="m-0 text-[0.9375rem] leading-[2] text-ink-secondary">
                        {trimmedSummary}
                      </p>
                    </section>
                  )}

                  {/* Route Timeline and Nights */}
                  {pkg.route.length > 0 && (
                    <section aria-labelledby="modal-itinerary-heading">
                      <div className="mb-4 flex items-center gap-2">
                        <span className="h-6 w-1 rounded-full bg-brand-primary" />
                        <h3
                          id="modal-itinerary-heading"
                          className="font-display text-lg font-bold text-ink"
                        >
                          توزيع الليالي
                        </h3>
                      </div>

                      <ol className="m-0 list-none space-y-3 p-0">
                        {pkg.route.map((stop, index) => (
                          <li
                            key={`${stop.locationAr}-${index}`}
                            className="relative flex items-center gap-3 rounded-media border border-border-subtle bg-surface p-3.5"
                          >
                            <span className="numeric-western inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-primary text-sm font-bold text-white shadow-xs">
                              {formatNumber(index + 1)}
                            </span>

                            <div className="min-w-0 flex-1">
                              <p className="m-0 text-sm font-bold text-ink">
                                {stop.locationAr}
                              </p>

                              {stop.note && (
                                <p className="m-0 mt-1 text-xs leading-relaxed text-ink-muted">
                                  {stop.note}
                                </p>
                              )}
                            </div>

                            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-canvas px-3 py-1.5 text-xs font-semibold text-ink-secondary">
                              <Clock3
                                className="h-3.5 w-3.5 text-brand-primary"
                                aria-hidden="true"
                              />
                              {formatNightCountAr(stop.nights)}
                            </span>
                          </li>
                        ))}
                      </ol>
                    </section>
                  )}

                  {/* Hotels */}
                  {trimmedHotelInfo && (
                    <section aria-labelledby="modal-hotels-heading">
                      <div className="mb-3 flex items-center gap-2">
                        <span className="h-6 w-1 rounded-full bg-brand-primary" />
                        <h3
                          id="modal-hotels-heading"
                          className="font-display text-lg font-bold text-ink"
                        >
                          الإقامة والفنادق
                        </h3>
                      </div>

                      <div className="flex items-start gap-3 rounded-modal border border-border-subtle bg-surface p-4">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary-soft text-brand-primary">
                          <Building2 className="h-5 w-5" aria-hidden="true" />
                        </span>

                        <p className="m-0 text-sm leading-[1.9] text-ink-secondary">
                          {trimmedHotelInfo}
                        </p>
                      </div>
                    </section>
                  )}

                  {/* Package Highlights */}
                  {packageHighlights.length > 0 && (
                    <DetailListSection
                      id="modal-highlights-heading"
                      title="أبرز مميزات الرحلة"
                      items={packageHighlights}
                      icon={
                        <Sparkles
                          className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary"
                          aria-hidden="true"
                        />
                      }
                    />
                  )}

                  {/* Included Services */}
                  <DetailListSection
                    id="modal-included-heading"
                    title="العرض يشمل"
                    items={pkg.includedItems}
                    icon={
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary"
                        aria-hidden="true"
                      />
                    }
                  />

                  {/* Sightseeing Tours */}
                  <section aria-labelledby="modal-tours-heading">
                    <div className="mb-3 flex items-center gap-2">
                      <span className="h-6 w-1 rounded-full bg-brand-primary" />
                      <h3
                        id="modal-tours-heading"
                        className="font-display text-lg font-bold text-ink"
                      >
                        الجولات السياحية
                      </h3>
                    </div>

                    {sightseeingTours.length > 0 ? (
                      <ul className="m-0 list-none space-y-2 p-0">
                        {sightseeingTours.map((tour, index) => (
                          <li
                            key={`${tour}-${index}`}
                            className="flex items-start gap-3 rounded-media border border-border-subtle bg-surface p-3"
                          >
                            <Compass
                              className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary"
                              aria-hidden="true"
                            />
                            <span className="text-sm leading-relaxed text-ink-secondary">
                              {tour}
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="flex items-start gap-3 rounded-modal border border-border-subtle bg-surface p-4">
                        <Compass
                          className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary"
                          aria-hidden="true"
                        />
                        <p className="m-0 text-sm leading-[1.9] text-ink-secondary">
                          الجولات السياحية مشمولة حسب تفاصيل العرض. يتم توضيح
                          أسماء الأماكن والبرنامج اليومي عند تأكيد الحجز.
                        </p>
                      </div>
                    )}
                  </section>

                  {/* Excluded Services */}
                  <section aria-labelledby="modal-excluded-heading">
                    <div className="mb-3 flex items-center gap-2">
                      <span className="h-6 w-1 rounded-full bg-brand-primary" />
                      <h3
                        id="modal-excluded-heading"
                        className="font-display text-lg font-bold text-ink"
                      >
                        العرض لا يشمل
                      </h3>
                    </div>

                    {excludedItems.length > 0 ? (
                      <ul className="m-0 list-none space-y-2 p-0">
                        {excludedItems.map((item, index) => (
                          <li
                            key={`${item}-${index}`}
                            className="flex items-start gap-3 rounded-media border border-border-subtle bg-surface-muted/70 p-3"
                          >
                            <XCircle
                              className="mt-0.5 h-5 w-5 shrink-0 text-ink-muted"
                              aria-hidden="true"
                            />
                            <span className="text-sm leading-relaxed text-ink-secondary">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="flex items-start gap-3 rounded-modal border border-border-subtle bg-surface-muted/70 p-4">
                        <Info
                          className="mt-0.5 h-5 w-5 shrink-0 text-ink-muted"
                          aria-hidden="true"
                        />
                        <p className="m-0 text-sm leading-[1.9] text-ink-secondary">
                          تفاصيل الخدمات غير المشمولة غير محددة في بيانات العرض
                          الحالية، وسيتم توضيحها قبل تأكيد الحجز.
                        </p>
                      </div>
                    )}
                  </section>

                  {/* Travel Notes */}
                  {travelNotes.length > 0 && (
                    <DetailListSection
                      id="modal-travel-notes-heading"
                      title="ملاحظات مهمة"
                      items={travelNotes}
                      variant="muted"
                      icon={
                        <Info
                          className="mt-0.5 h-5 w-5 shrink-0 text-ink-muted"
                          aria-hidden="true"
                        />
                      }
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Fixed WhatsApp Action */}
            <footer className="shrink-0 border-t border-border-subtle bg-canvas px-5 py-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] sm:px-8 sm:py-4">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="hidden text-xs text-ink-muted sm:block">
                  عندك استفسار عن العرض؟ تواصل معنا مباشرة.
                </p>

                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-control bg-whatsapp px-6 py-3 text-body font-bold text-white transition-[background-color,transform] duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:bg-whatsapp-hover active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:w-auto sm:min-w-[19rem]"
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
                    className="inline-flex min-h-12 w-full cursor-not-allowed items-center justify-center gap-2 rounded-control border border-border bg-surface-muted px-6 py-3 text-body font-bold text-ink-subtle sm:w-auto sm:min-w-[19rem]"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    <span>{PACKAGE_MODAL_COPY.whatsappCtaLabelAr}</span>
                  </button>
                )}
              </div>
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
