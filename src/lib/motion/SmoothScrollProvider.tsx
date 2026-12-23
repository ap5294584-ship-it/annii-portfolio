"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Lenis from "lenis";
import { getGsap } from "./gsap";
import { SCROLL_CONFIG, prefersReducedMotion } from "./config";

interface ScrollContextValue {
  scrollTo: (target: string | number, options?: { offset?: number; immediate?: boolean }) => void;
  pause: () => void;
  resume: () => void;
  activeSection: string;
}

const ScrollContext = createContext<ScrollContextValue>({
  scrollTo: () => {},
  pause: () => {},
  resume: () => {},
  activeSection: "hero",
});

export function useSmoothScroll() {
  return useContext(ScrollContext);
}

const OBSERVED_SECTIONS = ["hero", "about", "skills", "projects", "education", "contact"];

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const { gsap, ScrollTrigger } = getGsap();
    const reduced = prefersReducedMotion();

    // Restore manual/browser scroll smoothly on navigation
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "auto";
    }

    const updateProgressVar = (ratio: number) => {
      const clamped = Math.max(0.015, Math.min(1, ratio));
      document.documentElement.style.setProperty("--scroll-progress", clamped.toFixed(4));
    };
    updateProgressVar(0.015);

    let lenis: Lenis | null = null;
    let rafCallback: ((time: number) => void) | null = null;

    if (!reduced) {
      lenis = new Lenis({
        duration: SCROLL_CONFIG.lenisDuration,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: SCROLL_CONFIG.wheelMultiplier,
        touchMultiplier: SCROLL_CONFIG.touchMultiplier,
        syncTouch: false,
      });

      lenisRef.current = lenis;

      // Update CSS variable directly instead of React setState for zero scroll re-renders
      lenis.on("scroll", (e: { progress: number }) => {
        ScrollTrigger.update();
        updateProgressVar(e.progress ?? 0);
      });

      // Single unified RAF loop owned by GSAP ticker
      rafCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0);
    } else {
      const onNativeScroll = () => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        updateProgressVar(max > 0 ? window.scrollY / max : 0);
      };
      window.addEventListener("scroll", onNativeScroll, { passive: true });
      return () => {
        window.removeEventListener("scroll", onNativeScroll);
      };
    }

    // Track active section cleanly via IntersectionObserver
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-28% 0px -42% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    OBSERVED_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    // Respect initial URL hash after mount
    const hash = window.location.hash;
    if (hash && hash.length > 1) {
      const el = document.querySelector(hash);
      if (el instanceof HTMLElement) {
        requestAnimationFrame(() => {
          lenis?.scrollTo(el, { offset: SCROLL_CONFIG.navOffset, immediate: true });
        });
      }
    }

    return () => {
      observer.disconnect();
      if (rafCallback) {
        gsap.ticker.remove(rafCallback);
      }
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback(
    (target: string | number, options?: { offset?: number; immediate?: boolean }) => {
      const offset = options?.offset ?? SCROLL_CONFIG.navOffset;
      const immediate = options?.immediate ?? prefersReducedMotion();

      if (lenisRef.current) {
        if (typeof target === "number") {
          lenisRef.current.scrollTo(target, { immediate });
          return;
        }
        const el =
          target === "#top" || target === "#hero"
            ? document.getElementById("hero")
            : document.querySelector(target);
        if (el instanceof HTMLElement) {
          lenisRef.current.scrollTo(el, {
            offset: target === "#hero" || target === "#top" ? 0 : offset,
            immediate,
          });
        }
        return;
      }

      if (typeof target === "number") {
        window.scrollTo({ top: target, behavior: immediate ? "auto" : "smooth" });
        return;
      }
      const el =
        target === "#top" || target === "#hero"
          ? document.getElementById("hero")
          : document.querySelector(target);
      if (el instanceof HTMLElement) {
        const y = el.getBoundingClientRect().top + window.scrollY + (target === "#hero" ? 0 : offset);
        window.scrollTo({ top: Math.max(0, y), behavior: immediate ? "auto" : "smooth" });
      }
    },
    []
  );

  const pause = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const resume = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  const value = useMemo(
    () => ({ scrollTo, pause, resume, activeSection }),
    [scrollTo, pause, resume, activeSection]
  );

  return <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>;
}
