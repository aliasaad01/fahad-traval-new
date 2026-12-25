import type {
  ApprovedDestinationId,
  DataValidationIssue,
  DataValidationResult,
  Destination,
  PackageItem,
} from '@/src/types';

const APPROVED_DESTINATION_IDS: readonly ApprovedDestinationId[] = [
  'georgia',
  'azerbaijan',
  'maldives',
  'sri-lanka',
  'turkey',
  'thailand',
  'russia',
  'bosnia',
  'mauritius',
];

const APPROVED_ID_SET = new Set<string>(APPROVED_DESTINATION_IDS);

/**
 * Checks whether a package has enough approved information and imagery to be
 * published publicly as a complete offer.
 */
export function isPackageEligibleForPublicDisplay(pkg: PackageItem): boolean {
  return (
    pkg.isPublished &&
    pkg.dataStatus === 'confirmed' &&
    pkg.cardImage !== null &&
    pkg.cardImage.src.trim().length > 0 &&
    pkg.title.trim().length > 0 &&
    pkg.durationDays >= 1 &&
    pkg.durationNights >= 0 &&
    pkg.travelerCount >= 1
  );
}

/**
 * Checks whether a package also includes a confirmed positive SAR price.
 */
export function isPackageCompleteOffer(pkg: PackageItem): boolean {
  return (
    isPackageEligibleForPublicDisplay(pkg) &&
    pkg.priceAmount !== null &&
    Number.isFinite(pkg.priceAmount) &&
    pkg.priceAmount > 0 &&
    pkg.currency === 'SAR'
  );
}

/**
 * Validates destination and package catalogue integrity rules.
 * Errors flag broken references, duplicates, invalid durations, or unsafe publication.
 * Warnings surface missing non-blocking fields pending owner confirmation (price, images, review notes).
 */
export function validateCatalogue(
  destinations: readonly Destination[],
  packages: readonly PackageItem[]
): DataValidationResult {
  const issues: DataValidationIssue[] = [];

  // 1. Validate approved destination scope & uniqueness
  if (destinations.length !== APPROVED_DESTINATION_IDS.length) {
    issues.push({
      severity: 'error',
      scope: 'catalogue',
      recordId: 'destinations',
      field: 'length',
      message: `Expected exactly ${APPROVED_DESTINATION_IDS.length} approved destinations, found ${destinations.length}.`,
    });
  }

  const destinationMap = new Map<ApprovedDestinationId, Destination>();
  const destSlugs = new Set<string>();
  const destSortOrders = new Set<number>();

  for (const dest of destinations) {
    if (!APPROVED_ID_SET.has(dest.id)) {
      issues.push({
        severity: 'error',
        scope: 'destination',
        recordId: dest.id,
        field: 'id',
        message: `Destination ID "${dest.id}" is outside the 9 approved destinations.`,
      });
    }
    if (destinationMap.has(dest.id)) {
      issues.push({
        severity: 'error',
        scope: 'destination',
        recordId: dest.id,
        field: 'id',
        message: `Duplicate destination ID "${dest.id}".`,
      });
    } else {
      destinationMap.set(dest.id, dest);
    }

    if (destSlugs.has(dest.slug)) {
      issues.push({
        severity: 'error',
        scope: 'destination',
        recordId: dest.id,
        field: 'slug',
        message: `Duplicate destination slug "${dest.slug}".`,
      });
    }
    destSlugs.add(dest.slug);

    if (destSortOrders.has(dest.sortOrder)) {
      issues.push({
        severity: 'error',
        scope: 'destination',
        recordId: dest.id,
        field: 'sortOrder',
        message: `Duplicate destination sortOrder ${dest.sortOrder}.`,
      });
    }
    destSortOrders.add(dest.sortOrder);

    if (!dest.nameAr.trim() || !dest.nameEn.trim()) {
      issues.push({
        severity: 'error',
        scope: 'destination',
        recordId: dest.id,
        field: 'name',
        message: 'Destination must include both Arabic and English names.',
      });
    }

    if (dest.isPublished && dest.cardImage === null) {
      issues.push({
        severity: 'error',
        scope: 'destination',
        recordId: dest.id,
        field: 'cardImage',
        message: 'Published destination is missing approved cardImage.',
      });
    } else if (dest.cardImage === null) {
      issues.push({
        severity: 'warning',
        scope: 'destination',
        recordId: dest.id,
        field: 'cardImage',
        message: 'Destination card image is pending approval.',
      });
    }
  }

  // 2. Validate packages
  const pkgIds = new Set<string>();
  const pkgSlugs = new Set<string>();
  const pkgSortOrders = new Set<number>();
  const destinationPackageCounts = new Map<ApprovedDestinationId, number>();

  for (const dest of destinations) {
    destinationPackageCounts.set(dest.id, 0);
  }

  for (const pkg of packages) {
    if (pkgIds.has(pkg.id)) {
      issues.push({
        severity: 'error',
        scope: 'package',
        recordId: pkg.id,
        field: 'id',
        message: `Duplicate package ID "${pkg.id}".`,
      });
    }
    pkgIds.add(pkg.id);

    if (pkgSlugs.has(pkg.slug)) {
      issues.push({
        severity: 'error',
        scope: 'package',
        recordId: pkg.id,
        field: 'slug',
        message: `Duplicate package slug "${pkg.slug}".`,
      });
    }
    pkgSlugs.add(pkg.slug);

    if (pkgSortOrders.has(pkg.sortOrder)) {
      issues.push({
        severity: 'error',
        scope: 'package',
        recordId: pkg.id,
        field: 'sortOrder',
        message: `Duplicate package sortOrder ${pkg.sortOrder}.`,
      });
    }
    pkgSortOrders.add(pkg.sortOrder);

    const linkedDestination = destinationMap.get(pkg.countryId);
    if (!linkedDestination) {
      issues.push({
        severity: 'error',
        scope: 'package',
        recordId: pkg.id,
        field: 'countryId',
        message: `Package references unknown destination ID "${pkg.countryId}".`,
      });
    } else {
      destinationPackageCounts.set(
        pkg.countryId,
        (destinationPackageCounts.get(pkg.countryId) ?? 0) + 1
      );
      if (pkg.countryNameAr !== linkedDestination.nameAr) {
        issues.push({
          severity: 'error',
          scope: 'package',
          recordId: pkg.id,
          field: 'countryNameAr',
          message: `Package countryNameAr "${pkg.countryNameAr}" does not match destination "${linkedDestination.nameAr}".`,
        });
      }
    }

    if (pkg.currency !== 'SAR') {
      issues.push({
        severity: 'error',
        scope: 'package',
        recordId: pkg.id,
        field: 'currency',
        message: `Invalid currency "${pkg.currency}"; expected "SAR".`,
      });
    }

    if (
      !Number.isInteger(pkg.durationDays) ||
      pkg.durationDays < 1 ||
      !Number.isInteger(pkg.durationNights) ||
      pkg.durationNights < 0 ||
      pkg.durationDays !== pkg.durationNights + 1
    ) {
      issues.push({
        severity: 'error',
        scope: 'package',
        recordId: pkg.id,
        field: 'duration',
        message: `Invalid duration (${pkg.durationDays} days / ${pkg.durationNights} nights).`,
      });
    }

    if (!Number.isInteger(pkg.travelerCount) || pkg.travelerCount < 1) {
      issues.push({
        severity: 'error',
        scope: 'package',
        recordId: pkg.id,
        field: 'travelerCount',
        message: `Invalid travelerCount ${pkg.travelerCount}.`,
      });
    }

    if (pkg.route.length > 0) {
      const routeNights = pkg.route.reduce((sum, stop) => sum + stop.nights, 0);
      if (routeNights !== pkg.durationNights) {
        issues.push({
          severity: 'error',
          scope: 'package',
          recordId: pkg.id,
          field: 'route',
          message: `Route nights sum (${routeNights}) does not equal durationNights (${pkg.durationNights}).`,
        });
      }
    }

    if (pkg.priceAmount !== null) {
      if (!Number.isFinite(pkg.priceAmount) || pkg.priceAmount <= 0) {
        issues.push({
          severity: 'error',
          scope: 'package',
          recordId: pkg.id,
          field: 'priceAmount',
          message: `Price must be null or a positive finite number (got ${pkg.priceAmount}).`,
        });
      }
    } else {
      issues.push({
        severity: 'warning',
        scope: 'package',
        recordId: pkg.id,
        field: 'priceAmount',
        message: 'Confirmed SAR price is not yet supplied (kept null).',
      });
    }

    if (pkg.cardImage === null) {
      issues.push({
        severity: 'warning',
        scope: 'package',
        recordId: pkg.id,
        field: 'cardImage',
        message: 'Approved package cover image is pending.',
      });
    }

    if (pkg.dataStatus === 'needs-review') {
      issues.push({
        severity: 'warning',
        scope: 'package',
        recordId: pkg.id,
        field: 'dataStatus',
        message: pkg.reviewNote ?? 'Package requires owner review before publishing.',
      });
    }

    // Publication safety gate
    if (pkg.isPublished && !isPackageEligibleForPublicDisplay(pkg)) {
      issues.push({
        severity: 'error',
        scope: 'package',
        recordId: pkg.id,
        field: 'isPublished',
        message:
          'Package cannot be published while status is not confirmed or approved cover imagery is missing.',
      });
    }
  }

  const errors = issues.filter((issue) => issue.severity === 'error');
  const warnings = issues.filter((issue) => issue.severity === 'warning');
  const destinationsWithoutPackages = destinations
    .filter((dest) => (destinationPackageCounts.get(dest.id) ?? 0) === 0)
    .map((dest) => dest.id);

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
    summary: {
      destinationCount: destinations.length,
      publishedDestinationCount: destinations.filter((d) => d.isPublished).length,
      packageCount: packages.length,
      publishedPackageCount: packages.filter(isPackageEligibleForPublicDisplay).length,
      destinationsWithoutPackages,
    },
  };
}
