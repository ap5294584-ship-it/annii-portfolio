import type { Variants, Transition } from "framer-motion";
import { MOTION_EASE, MOTION_STAGGER, MOTION_TIMING } from "./config";

/**
 * Reusable Framer Motion variants.
 * Rule: Framer Motion handles React UI state, hover interactions, overlays,
 * and mount/unmount transitions. GSAP owns scroll-linked timelines & SplitType.
 * Never assign both engines to the same DOM element.
 */

export const chromeTransition: Transition = {
  duration: MOTION_TIMING.ui,
  ease: MOTION_EASE.chrome,
};

export const precisionTransition: Transition = {
  duration: MOTION_TIMING.micro,
  ease: MOTION_EASE.precision,
};

export const navMenuOverlayVariants: Variants = {
  hidden: {
    opacity: 0,
    clipPath: "inset(0% 0% 100% 0%)",
  },
  visible: {
    opacity: 1,
    clipPath: "inset(0% 0% 0% 0%)",
    transition: {
      duration: 0.55,
      ease: MOTION_EASE.chrome,
    },
  },
  exit: {
    opacity: 0,
    clipPath: "inset(0% 0% 100% 0%)",
    transition: {
      duration: 0.36,
      ease: MOTION_EASE.precision,
    },
  },
};

export const navMenuListVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: MOTION_STAGGER.item,
      delayChildren: 0.14,
    },
  },
  exit: {
    transition: {
      staggerChildren: 0.03,
      staggerDirection: -1,
    },
  },
};

export const navMenuItemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: MOTION_EASE.chrome,
    },
  },
  exit: {
    opacity: 0,
    y: 12,
    transition: {
      duration: 0.22,
      ease: MOTION_EASE.precision,
    },
  },
};

export const subtleFadeVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_TIMING.ui,
      ease: MOTION_EASE.chrome,
    },
  },
};

export const drawerExpandVariants: Variants = {
  collapsed: {
    height: 0,
    opacity: 0,
    transition: { duration: 0.32, ease: MOTION_EASE.precision },
  },
  expanded: {
    height: "auto",
    opacity: 1,
    transition: { duration: 0.44, ease: MOTION_EASE.chrome },
  },
};
