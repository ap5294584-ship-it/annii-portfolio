"use client";

import { useEffect, type RefObject } from "react";
import SplitType from "split-type";
import { getGsap } from "./gsap";
import {
  MOTION_EASE,
  MOTION_STAGGER,
  MOTION_TIMING,
  prefersReducedMotion,
} from "./config";

interface SplitRevealOptions {
  mode?: "lines" | "words" | "chars";
  triggerOnScroll?: boolean;
  delay?: number;
  duration?: number;
  yPercent?: number;
}

/**
 * Orchestrates masked SplitType + GSAP text reveals with proper font-load
 * timing, ScrollTrigger cleanup, and SplitType revert() on unmount.
 * Never alters hero LCP visibility on frame 0 if mode is gentle translate.
 */
export function useSplitReveal(
  ref: RefObject<HTMLElement | null>,
  {
    mode = "words",
    triggerOnScroll = true,
    delay = 0,
    duration = MOTION_TIMING.reveal,
    yPercent = 105,
  }: SplitRevealOptions = {}
) {
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    let cancelled = false;
    let split: SplitType | null = null;
    let ctx: ReturnType<ReturnType<typeof getGsap>["gsap"]["context"]> | null = null;

    const run = async () => {
      try {
        if ("fonts" in document) {
          await document.fonts.ready;
        }
      } catch {
        // Ignore font readiness rejection in legacy engines
      }
      if (cancelled || !ref.current) return;

      const { gsap } = getGsap();
      split = new SplitType(ref.current, {
        types: mode === "chars" ? "words,chars" : mode === "words" ? "lines,words" : "lines",
        tagName: "span",
      });

      const targets =
        mode === "chars"
          ? split.chars
          : mode === "words"
          ? split.words
          : split.lines;

      if (!targets || targets.length === 0) return;

      // Wrap targets cleanly for masked clip reveal without layout shift
      if (mode === "lines" && split.lines) {
        split.lines.forEach((line) => {
          const wrapper = document.createElement("span");
          wrapper.className = "split-mask";
          line.parentNode?.insertBefore(wrapper, line);
          wrapper.appendChild(line);
        });
      }

      const stagger =
        mode === "chars"
          ? MOTION_STAGGER.char
          : mode === "words"
          ? MOTION_STAGGER.word
          : MOTION_STAGGER.line;

      ctx = gsap.context(() => {
        gsap.from(targets, {
          yPercent,
          opacity: 0,
          duration,
          stagger,
          delay,
          ease: MOTION_EASE.gsapPrecision,
          clearProps: "transform,opacity",
          ...(triggerOnScroll
            ? {
                scrollTrigger: {
                  trigger: el,
                  start: "top 86%",
                  once: true,
                },
              }
            : {}),
        });
      }, el);
    };

    run();

    return () => {
      cancelled = true;
      ctx?.revert();
      split?.revert();
    };
  }, [ref, mode, triggerOnScroll, delay, duration, yPercent]);
}
