import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getDisplayablePackages } from "@/src/data";
import type { PackageItem } from "@/src/types";

interface PackageSliderProps {
  onSelectPackage?: (
    pkg: PackageItem,
    triggerEl?: HTMLButtonElement | null,
  ) => void;
}

const PACKAGES = getDisplayablePackages();

export function PackageSlider({ onSelectPackage }: PackageSliderProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const dragStartRef = useRef({ x: 0, scrollLeft: 0 });
  const draggedRef = useRef(false);

  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const shouldReduceMotion = Boolean(useReducedMotion());

  useEffect(() => {
    const track = trackRef.current;
    if (!track || shouldReduceMotion || PACKAGES.length < 2) return;

    const speed = 28; // pixels per second

    const animate = (time: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = time;
      }

      const delta = Math.min(time - lastTimeRef.current, 40);
      lastTimeRef.current = time;

      if (!pausedRef.current && !draggingRef.current) {
        const halfWidth = track.scrollWidth / 2;

        if (halfWidth > 0) {
          track.scrollLeft += (speed * delta) / 1000;

          if (track.scrollLeft >= halfWidth) {
            track.scrollLeft -= halfWidth;
          }
        }
      }

      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);

    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
      lastTimeRef.current = null;
    };
  }, [shouldReduceMotion]);

  const pause = () => {
    pausedRef.current = true;
    setIsPaused(true);
  };

  const resume = () => {
    if (draggingRef.current) return;
    pausedRef.current = false;
    setIsPaused(false);
  };

  const scrollByCard = (direction: "next" | "previous") => {
    const track = trackRef.current;
    if (!track) return;

    const amount = Math.max(track.clientWidth * 0.7, 240);

    track.scrollBy({
      left: direction === "next" ? amount : -amount,
      behavior: shouldReduceMotion ? "instant" : "smooth",
    });
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;

    const track = trackRef.current;
    if (!track) return;

    draggingRef.current = true;
    draggedRef.current = false;
    dragStartRef.current = {
      x: event.clientX,
      scrollLeft: track.scrollLeft,
    };

    track.setPointerCapture(event.pointerId);
    setIsDragging(true);
    pause();
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || !draggingRef.current) return;

    const distance = event.clientX - dragStartRef.current.x;

    if (Math.abs(distance) > 5) {
      draggedRef.current = true;
    }

    track.scrollLeft = dragStartRef.current.scrollLeft - distance;
  };

  const handlePointerUp = () => {
    if (!draggingRef.current) return;

    draggingRef.current = false;
    setIsDragging(false);

    window.setTimeout(() => {
      draggedRef.current = false;
    }, 0);

    resume();
  };

  const handlePackageClick = (
    event: React.MouseEvent<HTMLButtonElement>,
    pkg: PackageItem,
  ) => {
    if (draggedRef.current) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    onSelectPackage?.(pkg, event.currentTarget);
  };

  const renderPackage = (
    pkg: PackageItem,
    index: number,
    duplicate = false,
  ) => (
    <button
      key={`${duplicate ? "duplicate-" : ""}${pkg.id}-${index}`}
      type="button"
      tabIndex={duplicate ? -1 : 0}
      aria-hidden={duplicate ? true : undefined}
      onClick={(event) => handlePackageClick(event, pkg)}
      className="group w-[230px] shrink-0 overflow-hidden rounded-card border border-border bg-canvas text-right shadow-xs transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus sm:w-[270px] lg:w-[300px]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-muted">
        {pkg.cardImage ? (
          <img
            src={pkg.cardImage.src}
            alt={pkg.cardImage.alt}
            width={pkg.cardImage.width}
            height={pkg.cardImage.height}
            loading="lazy"
            draggable={false}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full bg-surface-muted" aria-hidden="true" />
        )}
      </div>

      <div className="flex min-h-[76px] items-center justify-center px-4 py-4">
        <h3 className="font-display text-base font-bold leading-relaxed text-ink transition-colors group-hover:text-brand-primary sm:text-lg">
          {pkg.title}
        </h3>
      </div>
    </button>
  );

  return (
    <section
      id="package-slider"
      aria-labelledby="package-slider-heading"
      className="w-full overflow-hidden bg-surface py-16 sm:py-20 lg:py-24"
      onMouseEnter={pause}
      onMouseLeave={resume}
      onFocusCapture={pause}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          resume();
        }
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4 sm:mb-10">
          <div>
            <p className="mb-2 text-sm font-semibold text-brand-primary">
              رحلتك القادمة تبدأ من هنا
            </p>
            <h2
              id="package-slider-heading"
              className="font-display text-section font-bold leading-tight text-ink"
            >
              اختر رحلتك القادمة
            </h2>
          </div>

          <div className="hidden shrink-0 items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => scrollByCard("previous")}
              aria-label="عرض البكجات السابقة"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-canvas text-brand-primary transition-colors hover:bg-brand-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => scrollByCard("next")}
              aria-label="عرض البكجات التالية"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-canvas text-brand-primary transition-colors hover:bg-brand-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        dir="ltr"
        className={`flex w-full gap-4 overflow-x-auto px-4 pb-4 sm:gap-5 sm:px-6 lg:px-8 ${
          isDragging ? "cursor-grabbing select-none" : "cursor-grab"
        }`}
        style={{
          scrollbarWidth: "none",
          touchAction: "pan-x",
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onLostPointerCapture={handlePointerUp}
        onWheel={pause}
        onScroll={() => {
          if (shouldReduceMotion) return;
        }}
      >
        {PACKAGES.map((pkg, index) => renderPackage(pkg, index))}
        {PACKAGES.map((pkg, index) => renderPackage(pkg, index, true))}
      </div>

      <div className="mt-3 text-center text-xs text-ink-muted sm:hidden">
        اسحب لاكتشاف باقي البكجات
      </div>

      <span className="sr-only" aria-live="polite">
        {isPaused ? "تم إيقاف حركة البكجات مؤقتاً" : "عرض البكجات"}
      </span>
    </section>
  );
}
