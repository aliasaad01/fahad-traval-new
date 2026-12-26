import type { ApprovedDestinationId } from "@/src/types";

/**
 * Al-Fahad Tourism — Local Asset-Path Conventions
 *
 * Defines consistent root-relative paths matching public/images/.
 * These helpers describe WHERE future approved images must be placed;
 * they are NOT assigned to records until the actual image files exist.
 *
 * Expected directory structure (public/images/):
 *   destinations/{destinationSlug}/cover.webp
 *   packages/{packageSlug}/cover.webp
 *   packages/{packageSlug}/gallery-01.webp
 *   packages/{packageSlug}/gallery-02.webp
 */

export const ASSET_DIRS = {
  destinations: "/images/destinations",
  packages: "/images/packages",
  favicon: "/favicon",
} as const;

export type SupportedImageExtension = "webp" | "avif" | "jpg" | "png";

/**
 * Expected path for an approved destination card cover image.
 */
export function getDestinationCoverPath(
  destinationSlug: ApprovedDestinationId,
  ext: SupportedImageExtension = "webp",
): string {
  return `${ASSET_DIRS.destinations}/${destinationSlug}/cover.${ext}`;
}

/**
 * Expected path for an approved package main cover image.
 */
export function getPackageCoverPath(
  packageSlug: string,
  ext: SupportedImageExtension = "webp",
): string {
  return `${ASSET_DIRS.packages}/${packageSlug}/cover.${ext}`;
}

/**
 * Expected path for an approved package gallery image (1-indexed, Western digits).
 */
export function getPackageGalleryPath(
  packageSlug: string,
  index: number,
  ext: SupportedImageExtension = "webp",
): string {
  const safeIndex = String(Math.max(1, Math.floor(index))).padStart(2, "0");
  return `${ASSET_DIRS.packages}/${packageSlug}/gallery-${safeIndex}.${ext}`;
}
