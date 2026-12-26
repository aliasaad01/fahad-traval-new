import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { Star } from "lucide-react";

interface Review {
  id: number;
  name: string;
  rating: 4 | 5;
  text: string;
}

const REVIEWS: Review[] = [
  {
    id: 1,
    name: "ابو محمد",
    rating: 5,
    text: "كانت تجربة حلوة، ترتيب الرحلة كان واضح والتواصل معهم سهل. انبسطنا بالرحلة وإن شاء الله مو آخر مرة.",
  },
  {
    id: 2,
    name: "نورة احمد",
    rating: 4,
    text: "تعاملهم كان لطيف، وساعدونا نختار البكج المناسب. كل التفاصيل كانت واضحة من البداية.",
  },
  {
    id: 3,
    name: "عبدالله سالم",
    rating: 5,
    text: "الحجز كان سهل وما احتجنا نتابع كثير. البرنامج كان مرتب واستمتعنا بوقتنا.",
  },
  {
    id: 4,
    name: "سارة mm",
    rating: 4,
    text: "رحلتنا كانت جميلة، والفنادق مثل ما اتفقنا عليها. شكراً على سهولة التعامل والمتابعة.",
  },
  {
    id: 5,
    name: "خالد خالد",
    rating: 5,
    text: "التعامل من البداية كان واضح ومريح، وساعدونا في اختيار الوجهة المناسبة لنا.",
  },
  {
    id: 6,
    name: "ريم العلي",
    rating: 4,
    text: "كانت رحلة حلوة والتنظيم بشكل عام جيد. حبيت إن التواصل كان سهل لما احتجنا نستفسر.",
  },
];

const AUTO_SPEED = 32;
const RESUME_DELAY = 1400;

export function CustomerReviews() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const resumeAtRef = useRef(0);
  const draggingRef = useRef(false);
  const draggedRef = useRef(false);
  const dragStartRef = useRef({ x: 0, scrollLeft: 0 });

  const shouldReduceMotion = Boolean(useReducedMotion());

  const pauseTemporarily = () => {
    resumeAtRef.current = performance.now() + RESUME_DELAY;
  };

  useEffect(() => {
    const track = trackRef.current;

    if (!track || shouldReduceMotion || REVIEWS.length < 2) return;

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
        // الحركة بعكس اتجاه سلايدر البكجات
        track.scrollLeft -= (AUTO_SPEED * delta) / 1000;

        if (track.scrollLeft <= 0) {
          track.scrollLeft += halfWidth;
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

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;

    pauseTemporarily();

    if (event.pointerType === "mouse") {
      draggingRef.current = true;
      draggedRef.current = false;

      dragStartRef.current = {
        x: event.clientX,
        scrollLeft: track.scrollLeft,
      };

      track.setPointerCapture(event.pointerId);
    }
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
    if (draggingRef.current) {
      draggingRef.current = false;

      window.setTimeout(() => {
        draggedRef.current = false;
      }, 100);
    }

    pauseTemporarily();
  };

  const renderReview = (review: Review, duplicate = false) => (
    <article
      key={`${duplicate ? "duplicate-" : ""}${review.id}`}
      aria-hidden={duplicate ? true : undefined}
      className="flex w-[270px] shrink-0 flex-col rounded-xl border border-border/60 bg-white p-5 text-right shadow-sm sm:w-[290px] lg:w-[310px]"
      dir="rtl"
    >
      <div className="mb-4 flex items-center gap-3">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary text-lg font-bold text-white"
          aria-hidden="true"
        >
          {review.name.charAt(0)}
        </div>

        <div className="min-w-0">
          <h3 className="font-display text-sm font-bold text-gray-900">
            {review.name}
          </h3>
          <p className="mt-0.5 text-xs text-gray-500">عميل لدى الفهد للسياحة</p>
        </div>
      </div>

      <div
        className="mb-3 flex items-center gap-0.5"
        aria-label={`تقييم ${review.rating} من 5`}
        dir="ltr"
      >
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            className={`h-4 w-4 ${
              index < review.rating
                ? "fill-amber-400 text-amber-400"
                : "fill-gray-200 text-gray-200"
            }`}
            aria-hidden="true"
          />
        ))}
      </div>

      <p className="text-sm leading-7 text-gray-700">{review.text}</p>
    </article>
  );

  return (
    <section
      id="customer-reviews"
      aria-labelledby="customer-reviews-heading"
      className="w-full overflow-hidden bg-brand-primary py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto mb-8 max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="mb-2 text-sm font-semibold text-white/75">
          نماذج توضيحية
        </p>

        <h2
          id="customer-reviews-heading"
          className="font-display text-section font-bold leading-tight text-white"
        >
          آراء عملائنا
        </h2>

        <p className="mt-3 text-sm text-white/80">
          تجارب وانطباعات عن السفر معنا
        </p>
      </div>

      <div
        ref={trackRef}
        dir="ltr"
        className="flex w-full cursor-grab gap-4 overflow-x-auto px-4 pb-4 active:cursor-grabbing sm:gap-5 sm:px-6"
        style={{
          scrollbarWidth: "none",
          touchAction: "pan-x",
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onLostPointerCapture={handlePointerUp}
        onWheel={pauseTemporarily}
        onKeyDown={pauseTemporarily}
      >
        {REVIEWS.map((review) => renderReview(review))}
        {REVIEWS.map((review) => renderReview(review, true))}
      </div>

      <p className="mt-3 text-center text-xs text-white/70 sm:hidden">
        اسحب لمشاهدة باقي الآراء
      </p>
    </section>
  );
}
