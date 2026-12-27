/**
 * Al-Fahad Tourism — Core Domain & Configuration Types
 * Matches PROJECT_SPECIFICATION.md v1.0.
 */

export type ApprovedDestinationId =
  | "georgia"
  | "azerbaijan"
  | "maldives"
  | "sri-lanka"
  | "turkey"
  | "thailand"
  | "russia"
  | "bosnia"
  | "mauritius";

export type CurrencyCode = "SAR";

export type DataStatus = "confirmed" | "needs-review" | "pending";

export interface MediaAsset {
  /** Local root-relative path (e.g. /images/packages/...) */
  src: string;
  /** Descriptive Arabic alt text */
  alt: string;
  width?: number;
  height?: number;
}

export interface Destination {
  id: ApprovedDestinationId;
  slug: ApprovedDestinationId;
  nameAr: string;
  nameEn: string;
  /** Null until approved destination-specific image is provided */
  cardImage: MediaAsset | null;
  /** Optional short Arabic description — omit in UI if null */
  summary: string | null;
  /** Display order within destination browsing & filter controls */
  sortOrder: number;
  /** True only when destination imagery and copy are approved for display */
  isPublished: boolean;
}

export interface PackageRouteStop {
  locationAr: string;
  nights: number;
  note?: string;
}

export interface PackageItem {
  id: string;
  slug: string;
  title: string;
  countryId: ApprovedDestinationId;
  countryNameAr: string;
  durationDays: number;
  durationNights: number;
  travelerCount: number;
  /** Optional — omit price in UI when null */
  priceAmount: number | null;
  currency: CurrencyCode;

  /** Optional fixed departure date in ISO format: YYYY-MM-DD */
  departureDate?: string;
  /** Optional fixed return date in ISO format: YYYY-MM-DD */
  returnDate?: string;

  route: PackageRouteStop[];

  /** Full source Arabic description shown inside the details popup */
  summary: string | null;
  /** Short scannable card excerpt derived from source description, ending with '...' */
  cardExcerptAr?: string | null;
  /** Source-stated hotel summary (never infer unverified stay mappings) */
  hotelInfoAr?: string | null;
  /** Structured inclusion bullets derived strictly from source description */
  includedItems: string[];
  /** Main trip advantages, only when supported by confirmed package information */
  highlights?: string[];
  /** Specific sightseeing tours and activities confirmed in the package source */
  sightseeingTours?: string[];
  /** Main attractions or landmarks explicitly associated with the itinerary */
  destinationHighlights?: string[];
  /** Items explicitly stated as excluded from the package */
  excludedItems?: string[];
  /** Additional travel conditions or details requiring customer attention */
  travelNotes?: string[];
  /** Optional note flagging items requiring owner review before publishing */
  reviewNote?: string;
  /** Null until approved package-specific cover image is provided */
  cardImage: MediaAsset | null;
  /** Empty until approved package-specific gallery images are provided */
  galleryImages: MediaAsset[];
  /** Display order in package listings and carousels */
  sortOrder: number;
  isFeatured: boolean;
  /** Must remain false while required information or approved imagery is missing */
  isPublished: boolean;
  dataStatus: DataStatus;
}

export interface DataValidationIssue {
  severity: "error" | "warning";
  scope: "destination" | "package" | "catalogue";
  recordId: string;
  field: string;
  message: string;
}

export interface DataValidationResult {
  isValid: boolean;
  errors: DataValidationIssue[];
  warnings: DataValidationIssue[];
  summary: {
    destinationCount: number;
    publishedDestinationCount: number;
    packageCount: number;
    publishedPackageCount: number;
    destinationsWithoutPackages: ApprovedDestinationId[];
  };
}

export interface CurrencyConfig {
  code: CurrencyCode;
  symbolAr: "ر.س";
  locale: "en-US";
}

export interface ContactConfig {
  /** Verified E.164 WhatsApp number without '+' — null until confirmed */
  whatsappNumber: string | null;
  /** Optional verified full wa.me URL — null until confirmed */
  whatsappBaseUrl: string | null;
}

export interface BrandConfig {
  nameEn: string;
  nameAr: string;
  logoPath: string;
  logoAltAr: string;
}

export interface NavLinkItem {
  id: string;
  labelAr: string;
  href: `#${string}`;
}

export interface HeroContent {
  headlineLine1Ar: string;
  headlineLine2Ar: string;
  descriptionAr: string;
  primaryCta: {
    labelAr: string;
    href: `#${string}`;
  };
  secondaryCta: {
    labelAr: string;
    href: `#${string}`;
  };
}

export interface BenefitHighlightItem {
  id: string;
  /** Optional text appearing before the highlighted phrase */
  prefixAr?: string;
  /** Primary emphasized Arabic phrase receiving the green accent treatment */
  highlightAr: string;
  /** Optional text appearing after the highlighted phrase */
  suffixAr?: string;
  /** Business confirmation flag — keep false until formally approved */
  isConfirmed: boolean;
  /** Editorial review note for owner confirmation before publication */
  reviewNote: string;
}

export interface FeaturedBenefitsContent {
  headingPrefixAr: string;
  headingHighlightAr: string;
  items: readonly BenefitHighlightItem[];
  promoLine1Ar: string;
  promoLine2PrefixAr: string;
  promoLine2HighlightAr: string;
  promoNoteAr: string;
  /** Quiet clarification noting inclusions depend on the selected confirmed program */
  scopeNoteAr: string;
}

export interface PackageListingContent {
  headingPrefixAr: string;
  headingHighlightAr: string;
  subtitleAr: string;
  searchLabelAr: string;
  searchPlaceholderAr: string;
  searchClearLabelAr: string;
  countryFilterAriaLabelAr: string;
  allCountriesLabelAr: string;
  resetFiltersLabelAr: string;
  resultsCountPrefixAr: string;
  detailsCtaLabelAr: string;
  whatsappCtaLabelAr: string;
  whatsappPendingLabelAr: string;
  whatsappPrefillPrefixAr: string;
  destinationInquiryBodyAr: string;
  destinationInquiryPrefillPrefixAr: string;
  emptyPublishedTitleAr: string;
  emptyPublishedBodyAr: string;
  emptyFilteredTitleAr: string;
  emptyFilteredBodyAr: string;
}

export interface BrandStatementContent {
  /** Accessible section label for assistive technology */
  ariaLabelAr: string;
  /** Ordered editorial statement phrases — preserve exact wording */
  phrases: readonly [string, string, string];
}

export interface SiteConfig {
  brand: BrandConfig;
  lang: "ar";
  dir: "rtl";
  digitSystem: "western";
  currency: CurrencyConfig;
  contact: ContactConfig;
}

export interface TrackingConfig {
  gtmContainerId: string | null;
  ga4MeasurementId: string | null;
  tiktokPixelId: string | null;
  searchConsoleVerification: string | null;
}

export interface SeoConfig {
  siteName: string;
  siteNameAr: string;
  lang: "ar";
  dir: "rtl";
  locale: "ar_SA";
  defaultTitle: string;
  defaultDescription: string;
  canonicalUrl: string | null;
  faviconPath: string;
  ogImagePath: string | null;
  themeColor: string;
  tracking: TrackingConfig;
}
