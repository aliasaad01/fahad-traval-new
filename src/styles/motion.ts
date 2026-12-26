import type { Transition, Variants } from "framer-motion";

/**
 * Al-Fahad Tourism — Restrained Motion System
 *
 * Guidelines:
 * - Animate compositor-only properties (`transform`, `opacity`) — never width/height/top/left.
 * - Micro-interactions settle quickly (<= 200ms); reveals remain calm and restrained.
 * - Global reduced-motion support is enforced via <MotionConfig reducedMotion="user">
 *   in src/main.tsx and CSS @media (prefers-reduced-motion: reduce) in src/index.css.
 */

export const MOTION_EASE = {
  standard: [0.22, 1, 0.36, 1] as const,
  exit: [0.4, 0, 1, 1] as const,
} as const;

export const MOTION_DURATION = {
  fast: 0.16,
  base: 0.28,
  reveal: 0.48,
  modal: 0.24,
} as const;

export const MOTION_TRANSITION = {
  fast: {
    duration: MOTION_DURATION.fast,
    ease: MOTION_EASE.standard,
  } satisfies Transition,
  base: {
    duration: MOTION_DURATION.base,
    ease: MOTION_EASE.standard,
  } satisfies Transition,
  reveal: {
    duration: MOTION_DURATION.reveal,
    ease: MOTION_EASE.standard,
  } satisfies Transition,
  modalEnter: {
    duration: MOTION_DURATION.modal,
    ease: MOTION_EASE.standard,
  } satisfies Transition,
  modalExit: {
    duration: MOTION_DURATION.fast,
    ease: MOTION_EASE.exit,
  } satisfies Transition,
} as const;

export const MOTION_VIEWPORT = {
  once: true,
  amount: "some",
} as const;

export const FADE_IN_VARIANTS: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: MOTION_TRANSITION.reveal,
  },
};

export const SECTION_REVEAL_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: MOTION_TRANSITION.reveal,
  },
};

export const HERO_ITEM_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: MOTION_TRANSITION.reveal,
  },
};

export const MODAL_BACKDROP_VARIANTS: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: MOTION_TRANSITION.modalEnter,
  },
  exit: {
    opacity: 0,
    transition: MOTION_TRANSITION.modalExit,
  },
};

export const MODAL_PANEL_VARIANTS: Variants = {
  hidden: { opacity: 0, scale: 0.97, y: 12 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: MOTION_TRANSITION.modalEnter,
  },
  exit: {
    opacity: 0,
    scale: 0.98,
    y: 8,
    transition: MOTION_TRANSITION.modalExit,
  },
};
