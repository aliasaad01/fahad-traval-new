import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle, PackageSearch, RotateCcw } from 'lucide-react';
import { PackageCard, PackageFilters } from '@/src/components/ui';
import { getDisplayablePackages, getSortedDestinations } from '@/src/data';
import { PACKAGE_LISTING_CONTENT, SECTION_IDS } from '@/src/data/siteContent';
import { buildWhatsAppUrl, normalizeArabicSearch } from '@/src/lib/format';
import { CONTAINER_STYLES, MOTION_EASE, MOTION_VIEWPORT } from '@/src/styles';
import type { ApprovedDestinationId, Destination, PackageItem } from '@/src/types';

export interface PackageListingProps {
  /** Controlled selection callback opening the package details modal */
  onSelectPackage?: (pkg: PackageItem, triggerEl?: HTMLButtonElement | null) => void;
  /** Currently selected package ID */
  selectedPackageId?: string | null;
}

const APPROVED_DESTINATIONS: readonly Destination[] = getSortedDestinations();
const DESTINATION_MAP = new Map<ApprovedDestinationId, Destination>(
  APPROVED_DESTINATIONS.map((dest) => [dest.id, dest])
);

const ALL_PACKAGES: readonly PackageItem[] = getDisplayablePackages();

function matchesPackageQuery(pkg: PackageItem, normalizedQuery: string): boolean {
  if (!normalizedQuery) return true;

  const destinationEn = DESTINATION_MAP.get(pkg.countryId)?.nameEn ?? '';
  const routeText = pkg.route.map((stop) => stop.locationAr).join(' ');
  const haystack = [pkg.title, pkg.countryNameAr, destinationEn, routeText]
    .map(normalizeArabicSearch)
    .join(' ');

  if (haystack.includes(normalizedQuery)) return true;
  if (normalizedQuery === 'تايلاند' && haystack.includes('تايلند')) return true;
  if (normalizedQuery === 'تايلند' && haystack.includes('تايلاند')) return true;

  return false;
}

/**
 * Package Listing Section — directly after Featured Benefits.
 * - "كل الوجهات" displays all 6 real source-backed package records.
 * - Country filter supports exactly the 9 approved destinations.
 * - Destinations without packages (المالديف، روسيا، البوسنة، موريشيوس) display a
 *   clean Arabic empty-state message with a WhatsApp contact action (never a
 *   destination image card substitute).
 * - Combined AND search across package title, destination, cities, and route.
 * - Mobile-first grid: 1 col (360/390px) -> 2 cols (768px) -> 3 cols (1024px+).
 */
export function PackageListing({
  onSelectPackage,
  selectedPackageId = null,
}: PackageListingProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountryId, setSelectedCountryId] = useState<ApprovedDestinationId | 'all'>('all');

  const normalizedQuery = useMemo(() => normalizeArabicSearch(searchQuery), [searchQuery]);
  const hasActiveFilters = normalizedQuery.length > 0 || selectedCountryId !== 'all';

  const filteredPackages = useMemo(() => {
    return ALL_PACKAGES.filter((pkg) => {
      const matchesCountry =
        selectedCountryId === 'all' || pkg.countryId === selectedCountryId;
      if (!matchesCountry) return false;
      return matchesPackageQuery(pkg, normalizedQuery);
    });
  }, [normalizedQuery, selectedCountryId]);

  const selectedDestination =
    selectedCountryId === 'all' ? null : DESTINATION_MAP.get(selectedCountryId) ?? null;

  const emptyStateWhatsAppUrl = buildWhatsAppUrl(
    selectedDestination
      ? `${PACKAGE_LISTING_CONTENT.destinationInquiryPrefillPrefixAr} ${selectedDestination.nameAr}`
      : 'مرحباً، أرغب بالاستفسار عن العروض السياحية المتاحة.'
  );

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCountryId('all');
  };

  const revealProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 14 },
        whileInView: { opacity: 1, y: 0 },
        viewport: MOTION_VIEWPORT,
        transition: { duration: 0.42, ease: MOTION_EASE.standard },
      };

  return (
    <section
      id={SECTION_IDS.packages}
      aria-labelledby="packages-heading"
      className="relative w-full overflow-x-clip border-t border-border-subtle bg-surface pt-16 pb-28 text-ink sm:pt-20 sm:pb-32 md:pt-24 md:pb-36 lg:pt-28 lg:pb-36"
    >
      <div className={CONTAINER_STYLES.content}>
        {/* Section Heading */}
        <motion.div
          {...revealProps}
          className="mx-auto flex max-w-2xl flex-col items-center text-center"
        >
          <h2
            id="packages-heading"
            className="font-display text-section font-bold leading-[1.3] text-ink"
          >
            <span>{PACKAGE_LISTING_CONTENT.headingPrefixAr} </span>
            <span className="text-brand-primary">
              {PACKAGE_LISTING_CONTENT.headingHighlightAr}
            </span>
          </h2>
          <p className="mt-3 max-w-[48ch] text-body-lg text-ink-secondary sm:mt-4">
            {PACKAGE_LISTING_CONTENT.subtitleAr}
          </p>
        </motion.div>

        {/* Search & 9 Approved Destination Filter Chips */}
        <div className="mt-8 sm:mt-10">
          <PackageFilters
            destinations={APPROVED_DESTINATIONS}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCountryId={selectedCountryId}
            onCountryChange={setSelectedCountryId}
            onReset={handleResetFilters}
            resultCount={filteredPackages.length}
            hasActiveFilters={hasActiveFilters}
          />
        </div>

        {/* Package Grid (6 real cards under "كل الوجهات") or Clear Empty State */}
        <div className="mt-8 sm:mt-10">
          {filteredPackages.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
              {filteredPackages.map((pkg) => (
                <PackageCard
                  key={pkg.id}
                  pkg={pkg}
                  onSelectPackage={onSelectPackage}
                  isSelected={selectedPackageId === pkg.id}
                />
              ))}
            </div>
          ) : (
            <div className="mx-auto flex max-w-xl flex-col items-center rounded-card border border-border bg-canvas px-6 py-12 text-center shadow-xs sm:py-14">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-primary-soft text-brand-primary">
                <PackageSearch className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-subsection font-bold text-ink">
                {selectedDestination && normalizedQuery.length === 0
                  ? `لا توجد باقات حالياً لوجهة ${selectedDestination.nameAr}`
                  : PACKAGE_LISTING_CONTENT.emptyFilteredTitleAr}
              </h3>
              <p className="mt-2.5 max-w-[42ch] text-body leading-relaxed text-ink-secondary">
                {selectedDestination && normalizedQuery.length === 0
                  ? PACKAGE_LISTING_CONTENT.destinationInquiryBodyAr
                  : PACKAGE_LISTING_CONTENT.emptyFilteredBodyAr}
              </p>

              <div className="mt-6 flex w-full flex-col items-center justify-center gap-2.5 sm:w-auto sm:flex-row">
                {emptyStateWhatsAppUrl ? (
                  <a
                    href={emptyStateWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-control bg-whatsapp px-5 py-2.5 text-label font-semibold text-white transition-colors hover:bg-whatsapp-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:w-auto"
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
                    className="inline-flex min-h-11 w-full cursor-not-allowed items-center justify-center gap-2 whitespace-nowrap rounded-control border border-border bg-surface-muted px-5 py-2.5 text-label font-semibold text-ink-subtle sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{PACKAGE_LISTING_CONTENT.whatsappCtaLabelAr}</span>
                  </button>
                )}

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-control border border-brand-primary bg-canvas px-5 py-2.5 text-label font-semibold text-brand-primary transition-colors hover:bg-brand-primary hover:text-ink-inverse focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:w-auto"
                  >
                    <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{PACKAGE_LISTING_CONTENT.resetFiltersLabelAr}</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
