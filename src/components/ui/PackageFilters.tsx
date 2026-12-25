import { RotateCcw, Search, X } from 'lucide-react';
import { PACKAGE_LISTING_CONTENT } from '@/src/data/siteContent';
import { formatPackageCountAr } from '@/src/lib/format';
import type { ApprovedDestinationId, Destination } from '@/src/types';

export interface PackageFiltersProps {
  destinations: readonly Destination[];
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCountryId: ApprovedDestinationId | 'all';
  onCountryChange: (countryId: ApprovedDestinationId | 'all') => void;
  onReset: () => void;
  resultCount: number;
  hasActiveFilters: boolean;
}

/**
 * Reusable mobile-first search & 9-destination filter toolbar.
 * - Full-width search input on mobile, refined row on tablet/desktop.
 * - Horizontally scrollable country chips on narrow screens (zero page overflow).
 * - Displays ONLY the 9 approved destinations passed in from the centralized registry.
 */
export function PackageFilters({
  destinations,
  searchQuery,
  onSearchChange,
  selectedCountryId,
  onCountryChange,
  onReset,
  resultCount,
  hasActiveFilters,
}: PackageFiltersProps) {
  const searchInputId = 'packages-search-input';

  return (
    <div className="flex w-full flex-col gap-4 rounded-card border border-border bg-canvas p-4 shadow-xs sm:gap-5 sm:p-5 lg:p-6">
      {/* Row 1: Search Input + Result Count / Reset Action */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-md lg:max-w-lg">
          <label htmlFor={searchInputId} className="sr-only">
            {PACKAGE_LISTING_CONTENT.searchLabelAr}
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 start-3.5 h-5 w-5 -translate-y-1/2 text-ink-subtle"
            aria-hidden="true"
          />
          <input
            id={searchInputId}
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder={PACKAGE_LISTING_CONTENT.searchPlaceholderAr}
            autoComplete="off"
            className="min-h-11 w-full rounded-control border border-border-strong bg-surface/60 ps-11 pe-11 py-2.5 text-start text-body text-ink placeholder:text-ink-subtle transition-[border-color,background-color,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:border-brand-secondary focus:border-brand-primary focus:bg-canvas focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/20 [&::-webkit-search-cancel-button]:hidden"
          />
          {searchQuery.trim().length > 0 && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label={PACKAGE_LISTING_CONTENT.searchClearLabelAr}
              className="absolute top-1/2 end-1.5 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-focus"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
          <output
            htmlFor={searchInputId}
            aria-live="polite"
            className="text-caption font-semibold text-ink-secondary"
          >
            {formatPackageCountAr(resultCount)}
          </output>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-control border border-border-strong bg-canvas px-3.5 py-2 text-caption font-semibold text-ink-secondary transition-colors duration-[var(--duration-fast)] hover:border-brand-primary hover:bg-brand-primary-soft hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{PACKAGE_LISTING_CONTENT.resetFiltersLabelAr}</span>
            </button>
          )}
        </div>
      </div>

      {/* Row 2: Approved 9-Destination Filter Chips (scrollable strip on mobile, wrap on sm+) */}
      <div
        role="group"
        aria-label={PACKAGE_LISTING_CONTENT.countryFilterAriaLabelAr}
        className="-mx-4 flex scroll-px-4 flex-nowrap items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
      >
        <button
          type="button"
          onClick={() => onCountryChange('all')}
          aria-pressed={selectedCountryId === 'all'}
          className={`inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-full border px-4 py-2 text-caption font-semibold transition-[background-color,border-color,color] duration-[var(--duration-fast)] ease-[var(--ease-standard)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:min-h-10 ${
            selectedCountryId === 'all'
              ? 'border-brand-primary bg-brand-primary text-ink-inverse'
              : 'border-border bg-surface text-ink-secondary hover:border-brand-primary/50 hover:bg-brand-primary-soft hover:text-brand-primary'
          }`}
        >
          {PACKAGE_LISTING_CONTENT.allCountriesLabelAr}
        </button>

        {destinations.map((destination) => {
          const isActive = selectedCountryId === destination.id;
          return (
            <button
              key={destination.id}
              type="button"
              onClick={() => onCountryChange(destination.id)}
              aria-pressed={isActive}
              className={`inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-full border px-4 py-2 text-caption font-semibold transition-[background-color,border-color,color] duration-[var(--duration-fast)] ease-[var(--ease-standard)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:min-h-10 ${
                isActive
                  ? 'border-brand-primary bg-brand-primary text-ink-inverse'
                  : 'border-border bg-surface text-ink-secondary hover:border-brand-primary/50 hover:bg-brand-primary-soft hover:text-brand-primary'
              }`}
            >
              {destination.nameAr}
            </button>
          );
        })}
      </div>
    </div>
  );
}
