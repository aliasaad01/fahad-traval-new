import { motion, useReducedMotion } from 'framer-motion';
import { HERO_CONTENT, SECTION_IDS } from '@/src/data/siteContent';
import { CONTAINER_STYLES, HERO_ITEM_VARIANTS, MOTION_EASE } from '@/src/styles';

function handleAnchorClick(
  event: React.MouseEvent<HTMLAnchorElement>,
  href: `#${string}`
): void {
  const target = document.getElementById(href.slice(1));
  if (target) {
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function TravelPlaneIcon() {
  const shouldReduceMotion = useReducedMotion();

  const drawStroke = (delay: number, duration: number, hasFill = true) => ({
    initial: shouldReduceMotion
      ? false
      : {
          pathLength: 0,
          strokeOpacity: 0,
          ...(hasFill ? { fillOpacity: 0 } : {}),
        },
    animate: {
      pathLength: 1,
      strokeOpacity: 1,
      ...(hasFill ? { fillOpacity: 1 } : {}),
    },
    transition: shouldReduceMotion
      ? { duration: 0 }
      : {
          pathLength: {
            duration,
            delay,
            ease: MOTION_EASE.standard,
          },
          strokeOpacity: {
            duration: 0.08,
            delay,
            ease: 'linear' as const,
          },
          ...(hasFill
            ? {
                fillOpacity: {
                  duration: 0.3,
                  delay: delay + duration * 0.68,
                  ease: MOTION_EASE.standard,
                },
              }
            : {}),
        },
  });

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="h-14 w-14 overflow-visible sm:h-16 sm:w-16"
    >
      {/* Subtle one-shot flight trail that fades out after takeoff settles */}
      {!shouldReduceMotion && (
        <motion.path
          d="M56 54c-4.4-3-8.1-6.2-11.2-9.6"
          stroke="#ffffff"
          strokeWidth="1.6"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: [0, 1, 1], opacity: [0, 0.5, 0] }}
          transition={{
            duration: 0.92,
            delay: 0.72,
            times: [0, 0.45, 1],
            ease: MOTION_EASE.standard,
          }}
        />
      )}

      {/* Smooth takeoff lift that glides into the resting position above the headline */}
      <motion.g
        initial={
          shouldReduceMotion
            ? false
            : { x: 6, y: 7, rotate: 4, scale: 0.95 }
        }
        animate={{ x: 0, y: 0, rotate: 0, scale: 1 }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : {
                x: {
                  duration: 0.72,
                  delay: 0.76,
                  ease: MOTION_EASE.standard,
                },
                y: {
                  duration: 0.72,
                  delay: 0.76,
                  ease: MOTION_EASE.standard,
                },
                rotate: {
                  duration: 0.72,
                  delay: 0.76,
                  ease: MOTION_EASE.standard,
                },
                scale: {
                  duration: 0.72,
                  delay: 0.76,
                  ease: MOTION_EASE.standard,
                },
              }
        }
        style={{ transformOrigin: '32px 32px', transformBox: 'view-box' }}
      >
        <g transform="rotate(-12 32 32)">
          {/* Fuselage */}
          <motion.path
            d="M14 14c2.4-2.4 6.5-2.1 9.2.6l24.5 24.5c2.7 2.7 3 6.8.6 9.2s-6.5 2.1-9.2-.6L14.6 23.2c-2.7-2.7-3-6.8-.6-9.2Z"
            fill="#ffffff"
            stroke="#0d1c08"
            strokeWidth="2.6"
            strokeLinejoin="round"
            {...drawStroke(0.06, 0.56)}
          />
          {/* Upper-right wing */}
          <motion.path
            d="M27.5 25.5 46.5 14c1.8-1 4 .2 4.1 2.3l.1 3.4-16 14.5"
            fill="#d9ece6"
            stroke="#0d1c08"
            strokeWidth="2.6"
            strokeLinejoin="round"
            {...drawStroke(0.24, 0.44)}
          />
          {/* Lower-left wing */}
          <motion.path
            d="M24 30 12 48.5c-1.1 1.7.1 4 2.2 4.1l3.5.1L32.5 37"
            fill="#d9ece6"
            stroke="#0d1c08"
            strokeWidth="2.6"
            strokeLinejoin="round"
            {...drawStroke(0.32, 0.44)}
          />
          {/* Tail fin accent (subtle Fahad gold) */}
          <motion.path
            d="M41.5 41.5 51.5 37l2.5 2.5-6.2 7.2Z"
            fill="#c8ab6f"
            stroke="#0d1c08"
            strokeWidth="2.2"
            strokeLinejoin="round"
            {...drawStroke(0.46, 0.34)}
          />
          {/* Cockpit window highlight */}
          <motion.path
            d="M18.5 18.5c1.6-1.2 3.8-1 5 .4"
            stroke="#217660"
            strokeWidth="2.6"
            strokeLinecap="round"
            {...drawStroke(0.62, 0.24, false)}
          />
        </g>
      </motion.g>
    </svg>
  );
}

function HeadlineUnderlineArc() {
  return (
    <svg
      viewBox="0 0 420 26"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="mx-auto mt-1 h-4 w-[94%] max-w-[440px] sm:mt-2 sm:h-6"
    >
      <path
        d="M6 21C112 4 308 4 414 20"
        stroke="#ffffff"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Hero() {
  return (
    <section
      id={SECTION_IDS.hero}
      aria-labelledby="hero-heading"
      className="relative flex min-h-[min(calc(100dvh-64px),760px)] w-full items-center justify-center bg-brand-primary lg:min-h-[min(calc(100dvh-73px),760px)]"
    >
      <div
        className={`${CONTAINER_STYLES.content} flex flex-col items-center justify-center py-14 text-center sm:py-16 lg:py-20`}
      >
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.08,
                ease: MOTION_EASE.standard,
              },
            },
          }}
          className="flex w-full max-w-3xl flex-col items-center"
        >
          {/* Fixed-size centered slot prevents layout shift during drawing & takeoff */}
          <div className="mb-5 flex h-14 w-14 items-center justify-center sm:mb-7 sm:h-16 sm:w-16">
            <TravelPlaneIcon />
          </div>

          {/* Centered two-line bold white headline with subtle curved arc */}
          <motion.h1
            id="hero-heading"
            variants={HERO_ITEM_VARIANTS}
            className="font-display text-display font-bold leading-[1.18] text-ink-inverse"
          >
            <span className="inline-block">
              <span>{HERO_CONTENT.headlineLine1Ar}</span>
              <HeadlineUnderlineArc />
            </span>
            <span className="mt-1 block sm:mt-2">
              {HERO_CONTENT.headlineLine2Ar}
            </span>
          </motion.h1>

          {/* Centered concise supporting copy with subtle reference-matched highlight tint */}
          <motion.p
            variants={HERO_ITEM_VARIANTS}
            className="mt-7 max-w-[40ch] text-body-lg font-medium text-ink-inverse sm:mt-9"
          >
            <span className="box-decoration-clone rounded-xs bg-brand-highlight px-3 py-1">
              {HERO_CONTENT.descriptionAr}
            </span>
          </motion.p>

          {/* Two centered sharp-edged white-bordered outline CTAs */}
          <motion.div
            variants={HERO_ITEM_VARIANTS}
            className="mt-10 flex w-full flex-wrap items-center justify-center gap-4 sm:mt-12 sm:gap-6"
          >
            <a
              href={HERO_CONTENT.primaryCta.href}
              onClick={(e) => handleAnchorClick(e, HERO_CONTENT.primaryCta.href)}
              className="inline-flex min-h-[60px] w-full max-w-[260px] items-center justify-center whitespace-nowrap rounded-none border-[3px] border-ink-inverse bg-transparent px-7 py-3.5 text-base font-bold text-ink-inverse transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:bg-ink-inverse hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink-inverse sm:min-h-[66px] sm:w-auto sm:min-w-[235px] sm:px-9"
            >
              {HERO_CONTENT.primaryCta.labelAr}
            </a>

            <a
              href={HERO_CONTENT.secondaryCta.href}
              onClick={(e) => handleAnchorClick(e, HERO_CONTENT.secondaryCta.href)}
              className="inline-flex min-h-[60px] w-full max-w-[260px] items-center justify-center whitespace-nowrap rounded-none border-[3px] border-ink-inverse bg-transparent px-7 py-3.5 text-base font-bold text-ink-inverse transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:bg-ink-inverse hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink-inverse sm:min-h-[66px] sm:w-auto sm:min-w-[235px] sm:px-9"
            >
              {HERO_CONTENT.secondaryCta.labelAr}
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
