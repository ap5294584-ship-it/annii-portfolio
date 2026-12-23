"use client";

import { useEffect } from "react";
import { prefersReducedMotion } from "./config";

/**
 * Native IntersectionObserver Scroll Animation System.
 * Watches every `[data-scroll-enter]` element across the document and applies
 * `.is-visible` when it enters the viewport, animating GPU-friendly transform
 * and opacity with staggered delays and unobsering once revealed.
 */
export function ScrollAnimationSystem() {
  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-scroll-enter]")
    );
    if (targets.length === 0) return;

    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    // Assign lightweight sibling stagger delays automatically inside grids/lists
    targets.forEach((el) => {
      const parent = el.parentElement;
      if (!parent) return;
      const siblingIndex = Array.from(
        parent.querySelectorAll<HTMLElement>(":scope > [data-scroll-enter]")
      ).indexOf(el);
      if (siblingIndex > 0) {
        const delayMs = Math.min(siblingIndex * 70, 350);
        el.style.setProperty("--reveal-delay", `${delayMs}ms`);
      }
    });

    // Enable CSS hidden pre-state only once JS IntersectionObserver is active
    // so SSR/no-JS visitors always see 100% of content cleanly.
    document.documentElement.classList.add("io-reveal-ready");

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.classList.add("is-visible");
          obs.unobserve(el);
        });
      },
      {
        root: null,
        rootMargin: "0px 0px -8% 0px",
        threshold: 0.08,
      }
    );

    targets.forEach((el) => observer.observe(el));

    // Safety sweep: reveal anything already above the fold immediately
    requestAnimationFrame(() => {
      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
          el.classList.add("is-visible");
          observer.unobserve(el);
        }
      });
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return null;
}
