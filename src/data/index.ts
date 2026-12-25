import type { ApprovedDestinationId, Destination, PackageItem } from '@/src/types';
import { isPackageEligibleForPublicDisplay } from '@/src/lib/dataValidation';
import { DESTINATIONS } from './destinations';
import { PACKAGES } from './packages';

export { DESTINATIONS } from './destinations';
export { PACKAGES } from './packages';
export {
  BRAND_STATEMENT_CONTENT,
  FEATURED_BENEFITS_CONTENT,
  FOOTER_BRAND_CONFIG,
  OFFICIAL_BRAND_NAME_AR,
  PACKAGE_LISTING_CONTENT,
  PACKAGE_MODAL_COPY,
  SITE_CONFIG,
  WORLD_GLOBE_CONTENT,
} from './siteContent';
export {
  ASSET_DIRS,
  getDestinationCoverPath,
  getPackageCoverPath,
  getPackageGalleryPath,
} from './assetPaths';

export function getSortedDestinations(): Destination[] {
  return [...DESTINATIONS].sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getDestinationById(id: ApprovedDestinationId): Destination | undefined {
  return DESTINATIONS.find((dest) => dest.id === id);
}

export function getDestinationAnchorId(slug: ApprovedDestinationId): string {
  return `destination-${slug}`;
}

export function getPublishedDestinations(): Destination[] {
  return getSortedDestinations().filter((dest) => dest.isPublished && dest.cardImage !== null);
}

export function getSortedPackages(): PackageItem[] {
  return [...PACKAGES].sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getPackagesByDestination(
  destinationId: ApprovedDestinationId,
  options?: { publishedOnly?: boolean }
): PackageItem[] {
  const list = getSortedPackages().filter((pkg) => pkg.countryId === destinationId);
  return options?.publishedOnly ? list.filter(isPackageEligibleForPublicDisplay) : list;
}

export function getPublishedPackages(): PackageItem[] {
  return getSortedPackages().filter(isPackageEligibleForPublicDisplay);
}

/**
 * Returns all approved, complete source-backed package records for display in
 * the package listing (including records retaining internal `needs-review` notes
 * such as Thailand's hotel-to-stay mapping). Rejects records outside the 9
 * approved destinations or missing required structural fields.
 */
export function getDisplayablePackages(): PackageItem[] {
  const approvedIds = new Set(DESTINATIONS.map((d) => d.id));
  return getSortedPackages().filter(
    (pkg) =>
      approvedIds.has(pkg.countryId) &&
      pkg.title.trim().length > 0 &&
      pkg.durationDays >= 1 &&
      pkg.durationNights >= 0 &&
      pkg.travelerCount >= 1
  );
}

export function getFeaturedPackages(): PackageItem[] {
  return getPublishedPackages().filter((pkg) => pkg.isFeatured);
}

export function getDestinationPackageCount(
  destinationId: ApprovedDestinationId,
  options?: { publishedOnly?: boolean }
): number {
  return getPackagesByDestination(destinationId, options).length;
}
