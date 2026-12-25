import { motion, useReducedMotion } from 'framer-motion';
import { FEATURED_BENEFITS_CONTENT, SECTION_IDS } from '@/src/data/siteContent';
import { MOTION_EASE, MOTION_VIEWPORT } from '@/src/styles';

/**
 * Editorial curved green underline echoing the Hero's curved headline arc.
 * Draws smoothly once when scrolled into view unless reduced motion is preferred.
 */
function GreenCurvedUnderline({
  reducedMotion,
  className,
}: {
  reducedMotion: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 280 20"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className ?? 'pointer-events-none block h-3 w-full sm:h-3.5'}
    >
      <motion.path
        d="M5 15C74 4 206 4 275 14"
        stroke="currentColor"
        strokeWidth="4.2"
        strokeLinecap="round"
        initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={MOTION_VIEWPORT}
        transition={
          reducedMotion
            ? { duration: 0 }
            : {
                pathLength: {
                  duration: 0.65,
                  delay: 0.16,
                  ease: MOTION_EASE.standard,
                },
                opacity: { duration: 0.12, delay: 0.16 },
              }
        }
      />
    </svg>
  );
}

/**
 * Editorial Featured Benefits & Promotional section.
 * Placed directly after the Hero and before the package discovery section.
 * Built strictly mobile-first (360px base -> sm/md/lg/xl/2xl progressive enhancements).
 */
export function FeaturedBenefits() {
  const shouldReduceMotion = Boolean(useReducedMotion());

  const revealProps = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          whileInView: { opacity: 1, y: 0 },
          viewport: MOTION_VIEWPORT,
          transition: {
            duration: 0.45,
            delay,
            ease: MOTION_EASE.standard,
          },
        };

  return (
    <section
      id={SECTION_IDS.benefits}
      aria-labelledby="featured-benefits-heading"
      className="relative w-full overflow-x-clip bg-canvas py-16 text-ink sm:py-20 md:py-24 lg:py-28 xl:py-32"
    >
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
        {/* Large Arabic Editorial Title */}
        <motion.h2
          id="featured-benefits-heading"
          {...revealProps(0)}
          className="font-display text-[clamp(1.875rem,3.4vw+0.85rem,3.5rem)] font-bold leading-[1.32] text-ink"
        >
          <span>{FEATURED_BENEFITS_CONTENT.headingPrefixAr} </span>
          <span className="relative inline-block whitespace-nowrap text-brand-primary">
            <span>{FEATURED_BENEFITS_CONTENT.headingHighlightAr}</span>
            <span className="mt-0.5 block text-brand-primary sm:mt-1">
              <GreenCurvedUnderline reducedMotion={shouldReduceMotion} />
            </span>
          </span>
        </motion.h2>

        {/* Vertically Arranged Key Benefits List (editorial typography, no cards/icon clutter) */}
        <ul className="mt-10 flex w-full flex-col items-center gap-5 sm:mt-12 sm:gap-6 md:mt-14 md:gap-7">
          {FEATURED_BENEFITS_CONTENT.items.map((item, index) => (
            <motion.li
              key={item.id}
              {...revealProps(Math.min(index * 0.06 + 0.08, 0.36))}
              className="max-w-[26ch] text-[clamp(1.2rem,1.95vw+0.7rem,2.125rem)] font-bold leading-[1.55] text-ink sm:max-w-[34ch]"
            >
              {item.prefixAr ? <span>{item.prefixAr} </span> : null}
              <span className="box-decoration-clone rounded-xs bg-brand-primary-soft px-2 py-0.5 text-brand-primary underline decoration-brand-primary/50 decoration-2 underline-offset-[6px] sm:px-2.5 sm:decoration-[3px] sm:underline-offset-[8px]">
                {item.highlightAr}
              </span>
              {item.suffixAr ? <span> {item.suffixAr}</span> : null}
            </motion.li>
          ))}
        </ul>

        {/* Restrained Editorial Divider */}
        <motion.div
          aria-hidden="true"
          {...revealProps(0.18)}
          className="my-12 h-px w-20 bg-brand-primary/35 sm:my-16 sm:w-28 md:my-20"
        />

        {/* Large Secondary Promotional Headline */}
        <motion.div
          {...revealProps(0.12)}
          className="flex w-full max-w-3xl flex-col items-center"
        >
          <p className="m-0 font-display text-[clamp(1.625rem,3vw+0.75rem,3.25rem)] font-bold leading-[1.38] text-ink">
            <span className="block">{FEATURED_BENEFITS_CONTENT.promoLine1Ar}</span>
            <span className="mt-1.5 block sm:mt-2">
              <span>{FEATURED_BENEFITS_CONTENT.promoLine2PrefixAr} </span>
              <span className="relative inline-block whitespace-nowrap text-brand-primary">
                <span>{FEATURED_BENEFITS_CONTENT.promoLine2HighlightAr}</span>
                <span className="mt-0.5 block text-brand-primary sm:mt-1">
                  <GreenCurvedUnderline reducedMotion={shouldReduceMotion} />
                </span>
              </span>
            </span>
          </p>

          <p className="mt-6 max-w-[44ch] text-[clamp(1rem,0.6vw+0.82rem,1.25rem)] font-medium leading-[1.7] text-ink-secondary sm:mt-8">
            {FEATURED_BENEFITS_CONTENT.promoNoteAr}
          </p>

          {/* Quiet scope clarification keeping benefit statements non-promissory until confirmed */}
          <p className="mt-8 max-w-[54ch] text-caption font-normal leading-relaxed text-ink-muted sm:mt-10">
            {FEATURED_BENEFITS_CONTENT.scopeNoteAr}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
