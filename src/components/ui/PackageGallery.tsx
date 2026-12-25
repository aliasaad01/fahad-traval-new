import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PACKAGE_MODAL_COPY } from '@/src/data/siteContent';
import { formatNumber } from '@/src/lib/format';
import { MOTION_EASE } from '@/src/styles/motion';
import type { MediaAsset } from '@/src/types';

export interface PackageGalleryProps {
  images: readonly MediaAsset[];
  fallbackImage?: MediaAsset | null;
  title: string;
}

const SWIPE_THRESHOLD_PX = 40;

/**
 * Reusable, accessible, mobile-first 4:3 image gallery for PackageDetailsModal.
 * - Deduplicates images by `src` and falls back to `fallbackImage` when empty.
 * - Hides prev/next arrows, counter, and thumbnails when only 0 or 1 unique image exists.
 * - Supports pointer swipe, keyboard ArrowLeft/ArrowRight (RTL-aware), and clickable thumbnails.
 */
export function PackageGallery({
  images,
  fallbackImage = null,
  title,
}: PackageGalleryProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const pointerStartXRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const uniqueImages = useMemo<MediaAsset[]>(() => {
    const sourceList =
      images.length > 0 ? images : fallbackImage ? [fallbackImage] : [];
    const seen = new Set<string>();
    const result: MediaAsset[] = [];

    for (const img of sourceList) {
      const normalizedSrc = img?.src?.trim();
      if (!normalizedSrc || seen.has(normalizedSrc)) continue;
      seen.add(normalizedSrc);
      result.push({ ...img, src: normalizedSrc });
    }

    return result;
  }, [images, fallbackImage]);

  const total = uniqueImages.length;
  const hasMultiple = total > 1;
  const safeIndex = total > 0 ? Math.min(activeIndex, total - 1) : 0;
  const currentImage = total > 0 ? uniqueImages[safeIndex] : null;

  const goNext = () => {
    if (!hasMultiple) return;
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const goPrev = () => {
    if (!hasMultiple) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!hasMultiple) return;
    // RTL orientation: ArrowLeft moves forward (next), ArrowRight moves backward (prev)
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goNext();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goPrev();
    }
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!hasMultiple) return;
    pointerStartXRef.current = event.clientX;
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!hasMultiple || pointerStartXRef.current === null) return;
    const deltaX = event.clientX - pointerStartXRef.current;
    pointerStartXRef.current = null;

    if (Math.abs(deltaX) < SWIPE_THRESHOLD_PX) return;

    // RTL swipe direction: dragging toward the right (positive deltaX) reveals the next slide
    if (deltaX > 0) {
      goNext();
    } else {
      goPrev();
    }
  };

  const handlePointerCancel = () => {
    pointerStartXRef.current = null;
  };

  if (!currentImage) {
    return (
      <div
        className="aspect-[4/3] w-full rounded-media bg-surface-muted"
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      className="flex w-full flex-col gap-3"
      role={hasMultiple ? 'region' : undefined}
      aria-roledescription={hasMultiple ? 'carousel' : undefined}
      aria-label={hasMultiple ? `${PACKAGE_MODAL_COPY.galleryAriaLabelAr} — ${title}` : undefined}
      tabIndex={hasMultiple ? 0 : undefined}
      onKeyDown={handleKeyDown}
    >
      {/* Main 4:3 Image Frame */}
      <div
        className="relative aspect-[4/3] w-full overflow-hidden rounded-media border border-border-subtle bg-surface-muted select-none touch-pan-y"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={currentImage.src}
            src={currentImage.src}
            alt={currentImage.alt || title}
            width={currentImage.width}
            height={currentImage.height}
            draggable={false}
            initial={shouldReduceMotion ? false : { opacity: 0.45 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0.45 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.18, ease: MOTION_EASE.standard }}
            className="h-full w-full object-cover"
          />
        </AnimatePresence>

        {/* Controls & Counter — rendered ONLY when more than 1 unique image exists */}
        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label={PACKAGE_MODAL_COPY.prevImageLabelAr}
              className="absolute start-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-canvas/90 text-ink shadow-xs backdrop-blur-[2px] transition-[background-color,transform] duration-[var(--duration-fast)] hover:bg-canvas active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label={PACKAGE_MODAL_COPY.nextImageLabelAr}
              className="absolute end-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-canvas/90 text-ink shadow-xs backdrop-blur-[2px] transition-[background-color,transform] duration-[var(--duration-fast)] hover:bg-canvas active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <span
              className="numeric-western pointer-events-none absolute bottom-3 end-3 inline-flex items-center rounded-full bg-surface-dark/75 px-3 py-1 text-caption font-semibold text-ink-inverse backdrop-blur-[2px]"
              aria-live="polite"
            >
              {`${formatNumber(safeIndex + 1)} / ${formatNumber(total)}`}
            </span>
          </>
        )}
      </div>

      {/* Clickable Thumbnail Strip — rendered ONLY when more than 1 unique image exists */}
      {hasMultiple && (
        <div
          className="flex gap-2 overflow-x-auto pb-1"
          aria-label={PACKAGE_MODAL_COPY.galleryAriaLabelAr}
        >
          {uniqueImages.map((img, index) => {
            const isActive = index === safeIndex;
            return (
              <button
                key={img.src}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-current={isActive ? 'true' : undefined}
                aria-label={`${PACKAGE_MODAL_COPY.thumbnailLabelPrefixAr} ${formatNumber(index + 1)}`}
                className={`relative aspect-[4/3] w-20 shrink-0 cursor-pointer overflow-hidden rounded-control border transition-[border-color,box-shadow,opacity] duration-[var(--duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:w-24 ${
                  isActive
                    ? 'border-brand-primary opacity-100 ring-2 ring-brand-primary/25'
                    : 'border-border opacity-70 hover:opacity-100'
                }`}
              >
                <img
                  src={img.src}
                  alt={img.alt || title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
