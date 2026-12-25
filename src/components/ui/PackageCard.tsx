import { CalendarDays, MapPin, MessageCircle, Users } from 'lucide-react';
import { PACKAGE_LISTING_CONTENT } from '@/src/data/siteContent';
import {
  buildPackageInquiryMessage,
  buildWhatsAppUrl,
  formatDurationAr,
  formatPackageTravelersAr,
  formatRouteSummaryAr,
  formatSarPrice,
} from '@/src/lib/format';
import type { PackageItem } from '@/src/types';

export interface PackageCardProps {
  pkg: PackageItem;
  /** Controlled callback opening the package details modal with trigger element for focus restoration */
  onSelectPackage?: (pkg: PackageItem, triggerEl?: HTMLButtonElement | null) => void;
  /** Subtle focus ring when currently selected */
  isSelected?: boolean;
}

/**
 * Final simplified package card following the exact 8-step information hierarchy:
 * 1. Large destination-specific photograph (clean neutral placeholder with no text if null).
 * 2. Country name.
 * 3. Exact package name from backages.txt.
 * 4. Trip duration (days and nights, Western digits).
 * 5. Number of travelers.
 * 6. Cities included in the itinerary in the original order.
 * 7. Short excerpt from the source description ending with an ellipsis (...).
 * 8. Two side-by-side action buttons: Details (التفاصيل) & WhatsApp (واتساب).
 *
 * Zero Demo / Preview / promotional badges, zero duplicate metadata, zero invented prices.
 */
export function PackageCard({
  pkg,
  onSelectPackage,
  isSelected = false,
}: PackageCardProps) {
  const durationLabel = formatDurationAr(pkg.durationDays, pkg.durationNights);
  const travelersLabel = formatPackageTravelersAr(pkg.travelerCount);
  const routeSummary = formatRouteSummaryAr(pkg.route);
  const excerpt = pkg.cardExcerptAr ?? pkg.summary;
  const whatsappUrl = buildWhatsAppUrl(buildPackageInquiryMessage(pkg.title));

  return (
    <article
      className={`group flex h-full min-w-0 flex-col overflow-hidden rounded-card border bg-canvas shadow-xs transition-[border-color,box-shadow,transform] duration-[var(--duration-base)] ease-[var(--ease-standard)] hover:-translate-y-0.5 hover:border-brand-primary/35 hover:shadow-card ${
        isSelected ? 'border-brand-primary ring-2 ring-brand-primary/20' : 'border-border'
      }`}
    >
      {/* 1. Large Destination-Specific Photograph (4:3, clean — no overlays or labels) */}
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-surface-muted">
        {pkg.cardImage ? (
          <img
            src={pkg.cardImage.src}
            alt={pkg.cardImage.alt}
            width={pkg.cardImage.width}
            height={pkg.cardImage.height}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[var(--duration-slow)] ease-[var(--ease-standard)] group-hover:scale-[1.03]"
          />
        ) : (
          /* Deliberately blank neutral placeholder without any text label */
          <div className="h-full w-full bg-surface-muted" aria-hidden="true" />
        )}
      </div>

      {/* Card Body — calm spacing & readable Arabic typography */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {/* 2. Country Name */}
        <p className="m-0 text-sm font-semibold text-brand-primary">
          {pkg.countryNameAr}
        </p>

        {/* 3. Exact Package Name */}
        <h3 className="mt-1.5 font-display text-[1.125rem] font-bold leading-snug text-ink sm:text-[1.2rem]">
          {pkg.title}
        </h3>

        {/* 4. Trip Duration · 5. Traveler Count · 6. Cities / Route */}
        <div className="mt-4 flex flex-col gap-2.5 text-[0.9375rem] text-ink-secondary">
          <div className="flex items-center gap-2">
            <CalendarDays
              className="h-4 w-4 shrink-0 text-brand-primary"
              aria-hidden="true"
            />
            <span className="font-medium leading-snug">{durationLabel}</span>
          </div>

          <div className="flex items-center gap-2">
            <Users
              className="h-4 w-4 shrink-0 text-brand-primary"
              aria-hidden="true"
            />
            <span className="font-medium leading-snug">{travelersLabel}</span>
          </div>

          {routeSummary && (
            <div className="flex items-start gap-2">
              <MapPin
                className="mt-1 h-4 w-4 shrink-0 text-brand-primary"
                aria-hidden="true"
              />
              <span className="font-medium leading-[1.75] text-ink/90">{routeSummary}</span>
            </div>
          )}
        </div>

        {/* 7. Short Excerpt from Original Description (ending with ...) */}
        {excerpt && (
          <p className="m-0 mt-4 text-[0.9375rem] leading-[1.8] text-ink-secondary">
            {excerpt}
          </p>
        )}

        {/* Starting price (owner-supplied, editable per package record) */}
        {pkg.priceAmount !== null && (
          <p className="m-0 mt-4 font-semibold text-brand-primary">
            {`ابتداءً من ${formatSarPrice(pkg.priceAmount)}`}
          </p>
        )}

        {/* 8. Two Distinct Action Buttons Side-by-Side (equal width & aligned height) */}
        <div className="mt-auto pt-5">
          <div className="grid grid-cols-2 gap-2.5 border-t border-border-subtle pt-4">
            <button
              type="button"
              onClick={(event) => onSelectPackage?.(pkg, event.currentTarget)}
              className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center whitespace-nowrap rounded-control bg-brand-primary px-3 py-2.5 text-body font-semibold text-ink-inverse transition-[background-color,transform] duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:bg-brand-primary-hover active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:px-4"
            >
              {PACKAGE_LISTING_CONTENT.detailsCtaLabelAr}
            </button>

            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${PACKAGE_LISTING_CONTENT.whatsappCtaLabelAr} — ${pkg.title}`}
                className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-control bg-whatsapp px-3 py-2.5 text-body font-semibold text-white transition-[background-color,transform] duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:bg-whatsapp-hover active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:px-4"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{PACKAGE_LISTING_CONTENT.whatsappCtaLabelAr}</span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                aria-disabled="true"
                title={PACKAGE_LISTING_CONTENT.whatsappPendingLabelAr}
                aria-label={`${PACKAGE_LISTING_CONTENT.whatsappCtaLabelAr} — ${PACKAGE_LISTING_CONTENT.whatsappPendingLabelAr}`}
                className="inline-flex min-h-11 w-full cursor-not-allowed items-center justify-center gap-1.5 whitespace-nowrap rounded-control border border-border bg-surface-muted px-3 py-2.5 text-body font-semibold text-ink-subtle sm:px-4"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{PACKAGE_LISTING_CONTENT.whatsappCtaLabelAr}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
