"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOTION_EASE } from "./config";

let registered = false;

/**
 * Ensures GSAP and ScrollTrigger are registered exactly once on the client,
 * with global motion defaults aligned to the CHROME × HUMAN design system.
 */
export function getGsap() {
  if (typeof window !== "undefined" && !registered) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.defaults({
      ease: MOTION_EASE.gsapChrome,
      overwrite: "auto",
    });
    ScrollTrigger.config({
      ignoreMobileResize: true,
    });
    registered = true;
  }
  return { gsap, ScrollTrigger };
}
