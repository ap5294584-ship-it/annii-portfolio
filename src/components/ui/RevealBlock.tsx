"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { getGsap } from "@/lib/motion/gsap";
import {
  MOTION_EASE,
  MOTION_TIMING,
  prefersReducedMotion,
} from "@/lib/motion/config";

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  id?: string;
}

/**
 * GSAP ScrollTrigger reveal block using GPU-friendly transform & opacity only.
 * Never hides SSR content permanently — reduced-motion users see everything directly.
 */
export function RevealBlock({
  children,
  className,
  delay = 0,
  y = 26,
  id,
}: RevealBlockProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from(el, {
        y,
        opacity: 0,
        duration: MOTION_TIMING.reveal,
        delay,
        ease: MOTION_EASE.gsapChrome,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [delay, y]);

  return (
    <div ref={ref} id={id} className={className}>
      {children}
    </div>
  );
}
