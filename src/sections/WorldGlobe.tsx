import { motion, useReducedMotion } from 'framer-motion';
import { WORLD_GLOBE_CONTENT } from '@/src/data/siteContent';
import { MOTION_EASE, MOTION_VIEWPORT } from '@/src/styles';

const GLOBE_VIEW_BOX = '0 0 200 200';
const GLOBE_CX = 100;
const GLOBE_CY = 100;
const GLOBE_R = 70;

const GLOBE_PATHS = [
  `M${GLOBE_CX},${GLOBE_CY - GLOBE_R}A${GLOBE_R},${GLOBE_R} 0 1,1 ${GLOBE_CX},${GLOBE_CY + GLOBE_R}A${GLOBE_R},${GLOBE_R} 0 1,1 ${GLOBE_CX},${GLOBE_CY - GLOBE_R}`,
  `M${GLOBE_CX - GLOBE_R},${GLOBE_CY}C${GLOBE_CX - GLOBE_R},${GLOBE_CY + 40} ${GLOBE_CX + GLOBE_R},${GLOBE_CY + 40} ${GLOBE_CX + GLOBE_R},${GLOBE_CY}C${GLOBE_CX + GLOBE_R},${GLOBE_CY - 40} ${GLOBE_CX - GLOBE_R},${GLOBE_CY - 40} ${GLOBE_CX - GLOBE_R},${GLOBE_CY}`,
  `M${GLOBE_CX},${GLOBE_CY - GLOBE_R}C${GLOBE_CX + 40},${GLOBE_CY - GLOBE_R} ${GLOBE_CX + 40},${GLOBE_CY + GLOBE_R} ${GLOBE_CX},${GLOBE_CY + GLOBE_R}C${GLOBE_CX - 40},${GLOBE_CY + GLOBE_R} ${GLOBE_CX - 40},${GLOBE_CY - GLOBE_R} ${GLOBE_CX},${GLOBE_CY - GLOBE_R}`,
  `M${GLOBE_CX - 45},${GLOBE_CY - 25}C${GLOBE_CX - 15},${GLOBE_CY} ${GLOBE_CX + 15},${GLOBE_CY} ${GLOBE_CX + 45},${GLOBE_CY + 25}C${GLOBE_CX + 65},${GLOBE_CY + 45} ${GLOBE_CX + 45},${GLOBE_CY + 65} ${GLOBE_CX},${GLOBE_CY + 65}`,
  `M${GLOBE_CX + 45},${GLOBE_CY - 25}C${GLOBE_CX + 15},${GLOBE_CY} ${GLOBE_CX - 15},${GLOBE_CY} ${GLOBE_CX - 45},${GLOBE_CY + 25}C${GLOBE_CX - 65},${GLOBE_CY + 45} ${GLOBE_CX - 45},${GLOBE_CY + 65} ${GLOBE_CX},${GLOBE_CY + 65}`,
  `M${GLOBE_CX - 35},${GLOBE_CY - 15}C${GLOBE_CX - 25},${GLOBE_CY - 25} ${GLOBE_CX - 15},${GLOBE_CY - 15} ${GLOBE_CX - 20},${GLOBE_CY - 5}`,
  `M${GLOBE_CX + 25},${GLOBE_CY + 15}C${GLOBE_CX + 35},${GLOBE_CY + 25} ${GLOBE_CX + 25},${GLOBE_CY + 35} ${GLOBE_CX + 15},${GLOBE_CY + 45}`,
];

const GLOBE_VARIANTS = {
  hidden: { pathLength: 0 },
  visible: { pathLength: 1 },
};

export function WorldGlobe() {
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <section
      id="world-globe"
      aria-label={WORLD_GLOBE_CONTENT.ariaLabelAr}
      className="relative w-full overflow-hidden bg-brand-primary py-20 text-ink-inverse sm:py-28 lg:py-40"
    >
      <div className="mx-auto w-full max-w-(--container-wide) px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="mx-auto w-48 h-48 sm:w-64 sm:h-64 lg:w-80 lg:h-80">
            <svg
              viewBox={GLOBE_VIEW_BOX}
              className="w-full h-full"
              aria-hidden="true"
              focusable="false"
            >
              {GLOBE_PATHS.map((path, index) => (
                <motion.path
                  key={index}
                  d={path}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  {...(shouldReduceMotion
                    ? { pathLength: 1 }
                    : {
                        variants: GLOBE_VARIANTS,
                        initial: 'hidden',
                        animate: 'hidden',
                        whileInView: 'visible',
                        viewport: MOTION_VIEWPORT,
                        transition: {
                          duration: 1.6,
                          delay: index * 0.12,
                          ease: MOTION_EASE.standard,
                        },
                      }
                  )}
                />
              ))}
            </svg>
          </div>

          <motion.h1
            {...(shouldReduceMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 14 },
                  animate: { opacity: 1, y: 0 },
                  transition: {
                    duration: 0.6,
                    delay: 0.8,
                    ease: MOTION_EASE.standard,
                  },
                })}
            className="font-display text-[clamp(2.25rem,8vw,3.75rem)] font-bold leading-[1.25] text-ink-inverse sm:text-[clamp(3rem,10vw,4.75rem)] mb-6 sm:mb-8"
          >
            {WORLD_GLOBE_CONTENT.headlineAr}
          </motion.h1>

          <motion.p
            {...(shouldReduceMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 14 },
                  animate: { opacity: 1, y: 0 },
                  transition: {
                    duration: 0.6,
                    delay: 1.1,
                    ease: MOTION_EASE.standard,
                  },
                })}
            className="mt-4 max-w-[48ch] text-[clamp(1.125rem,2.5vw,1.5rem)] font-medium text-ink-inverse/90 leading-[1.7] sm:mt-6 sm:text-[clamp(1.25rem,3vw,1.75rem)]"
          >
            {WORLD_GLOBE_CONTENT.supportingLineAr}
          </motion.p>

          <motion.p
            {...(shouldReduceMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 14 },
                  animate: { opacity: 1, y: 0 },
                  transition: {
                    duration: 0.6,
                    delay: 1.4,
                    ease: MOTION_EASE.standard,
                  },
                })}
            className="mt-6 max-w-[44ch] text-[clamp(1rem,2vw,1.375rem)] text-ink-inverse/70 leading-[1.75] sm:mt-8"
          >
            {WORLD_GLOBE_CONTENT.secondaryLineAr}
          </motion.p>
        </div>
      </div>
    </section>
  );
}