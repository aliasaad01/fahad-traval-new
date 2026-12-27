import { useEffect, useRef } from "react";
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
const AUTO_SPEED = 32;
const RESUME_DELAY = 1400;
const DRAG_THRESHOLD = 6;

export function PackageSlider({ onSelectPackage }: PackageSliderProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const resumeAtRef = useRef(0);
  const draggingRef = useRef(false);
  const draggedRef = useRef(false);
  const pointerIdRef = useRef<number | null>(null);
  const dragStartRef = useRef({ x: 0, scrollLeft: 0 });

  const shouldReduceMotion = Boolean(useReducedMotion());

  const pauseTemporarily = () => {
    resumeAtRef.current = performance.now() + RESUME_DELAY;
  };

  useEffect(() => {
    const track = trackRef.current;

    if (!track || shouldReduceMotion || PACKAGES.length < 2) return;

    const animate = (time: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = time;
      }

      const delta = Math.min(time - lastTimeRef.current, 40);
      lastTimeRef.current = time;

      const halfWidth = track.scrollWidth / 2;

      if (
        !draggingRef.current &&
        time >= resumeAtRef.current &&
        halfWidth > 0
      ) {
        track.scrollLeft += (AUTO_SPEED * delta) / 1000;

        if (track.scrollLeft >= halfWidth) {
          track.scrollLeft -= halfWidth;
        } else if (track.scrollLeft < 0) {
          track.scrollLeft += halfWidth;
        }
      }

      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);

    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }

      lastTimeRef.current = null;
    };
  }, [shouldReduceMotion]);

  const scrollByCard = (direction: "next" | "previous") => {
    const track = trackRef.current;
    if (!track) return;

    pauseTemporarily();

    const amount = Math.max(track.clientWidth * 0.65, 240);

    track.scrollBy({
      left: direction === "next" ? amount : -amount,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;

    pauseTemporarily();

    if (event.pointerType !== "mouse" || event.button !== 0) return;

    draggingRef.current = true;
    draggedRef.current = false;
    pointerIdRef.current = event.pointerId;

    dragStartRef.current = {
      x: event.clientX,
      scrollLeft: track.scrollLeft,
    };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;

    if (
      !track ||
      !draggingRef.current ||
      pointerIdRef.current !== event.pointerId
    ) {
      return;
    }

    const distance = event.clientX - dragStartRef.current.x;

    if (Math.abs(distance) > DRAG_THRESHOLD && !draggedRef.current) {
      draggedRef.current = true;

      if (!track.hasPointerCapture(event.pointerId)) {
        track.setPointerCapture(event.pointerId);
      }
    }

    if (draggedRef.current) {
      track.scrollLeft = dragStartRef.current.scrollLeft - distance;
    }
  };

  const finishPointerInteraction = (
    event?: React.PointerEvent<HTMLDivElement>,
  ) => {
    if (
      event &&
      pointerIdRef.current !== null &&
      event.pointerId !== pointerIdRef.current
    ) {
      return;
    }

    if (!draggingRef.current) return;

    draggingRef.current = false;
    pointerIdRef.current = null;

    pauseTemporarily();

    if (draggedRef.current) {
      window.setTimeout(() => {
        draggedRef.current = false;
      }, 150);
    }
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

    pauseTemporarily();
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
      className="group m-0 flex w-[230px] shrink-0 flex-col appearance-none overflow-hidden rounded-card border border-border bg-canvas p-0 text-right leading-none shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus sm:w-[270px] lg:w-[300px]"
    >
      <span className="relative m-0 block aspect-[4/3] w-full shrink-0 overflow-hidden bg-surface-muted p-0 leading-none">
        {pkg.cardImage ? (
          <img
            src={pkg.cardImage.src}
            alt={pkg.cardImage.alt}
            width={pkg.cardImage.width}
            height={pkg.cardImage.height}
            loading="lazy"
            draggable={false}
            className="absolute inset-0 m-0 block h-full w-full max-w-none object-cover p-0 transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <span
            className="absolute inset-0 block bg-surface-muted"
            aria-hidden="true"
          />
        )}
      </span>

      <span className="flex min-h-[76px] w-full items-center justify-center px-4 py-4 leading-normal">
        <span className="font-display text-base font-bold leading-relaxed text-ink transition-colors group-hover:text-brand-primary sm:text-lg">
          {pkg.title}
        </span>
      </span>
    </button>
  );

  return (
    <section
      id="package-slider"
      aria-labelledby="package-slider-heading"
      className="w-full overflow-hidden bg-surface py-16 sm:py-20 lg:py-24"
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
        className="flex w-full cursor-grab gap-4 overflow-x-auto px-4 pb-4 active:cursor-grabbing sm:gap-5 sm:px-6 lg:px-8"
        style={{
          scrollbarWidth: "none",
          touchAction: "pan-x",
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishPointerInteraction}
        onPointerCancel={finishPointerInteraction}
        onLostPointerCapture={finishPointerInteraction}
        onWheel={pauseTemporarily}
        onKeyDown={pauseTemporarily}
      >
        {PACKAGES.map((pkg, index) => renderPackage(pkg, index))}
        {PACKAGES.map((pkg, index) => renderPackage(pkg, index, true))}
      </div>

      <div className="mt-3 text-center text-xs text-ink-muted sm:hidden">
        اسحب لاكتشاف باقي البكجات
      </div>
    </section>
  );
}
