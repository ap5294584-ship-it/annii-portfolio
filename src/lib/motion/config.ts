/**
 * Centralized animation system timing, easing, and capability configuration.
 * Shared across GSAP timelines, Framer Motion variants, SplitType reveals,
 * and Anime.js micro-choreography so every motion feels coordinated.
 */

export const MOTION_TIMING = {
  /** Micro-interactions (hover, cursor state, button ticks) */
  micro: 0.22,
  /** UI transitions (nav underline, drawers, tab switches) */
  ui: 0.42,
  /** Standard editorial section reveals */
  reveal: 0.85,
  /** Hero typographic choreography */
  hero: 0.95,
  /** Slow atmospheric drifts & shader transitions */
  ambient: 1.4,
} as const;

export const MOTION_STAGGER = {
  char: 0.018,
  word: 0.036,
  line: 0.085,
  item: 0.065,
  panel: 0.1,
} as const;

export const MOTION_EASE = {
  /** Primary cinematic deceleration curve (Framer Motion bezier tuple) */
  chrome: [0.22, 1, 0.36, 1] as const,
  /** Sharper precision curve for UI controls */
  precision: [0.16, 1, 0.3, 1] as const,
  /** GSAP string eases matching the same physical feel */
  gsapChrome: "power3.out",
  gsapPrecision: "expo.out",
  gsapScrub: "none",
} as const;

export const SCROLL_CONFIG = {
  lenisDuration: 1.15,
  lenisLerp: 0.085,
  wheelMultiplier: 0.95,
  touchMultiplier: 1.2,
  navOffset: -84,
} as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.18,
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

let cachedWebGL: boolean | null = null;

export function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  if (cachedWebGL !== null) return cachedWebGL;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    cachedWebGL = Boolean(window.WebGLRenderingContext && gl);
    // Immediately release the probe context so browser slot budget stays clean
    const loseExt = gl?.getExtension("WEBGL_lose_context");
    loseExt?.loseContext();
  } catch {
    cachedWebGL = false;
  }
  return cachedWebGL;
}

export function isLowPowerDevice(): boolean {
  if (typeof window === "undefined") return false;
  const nav = navigator as Navigator & { deviceMemory?: number };
  const cores = nav.hardwareConcurrency ?? 4;
  const memory = nav.deviceMemory ?? 4;
  return cores <= 2 || memory <= 2;
}
