"use client";

import { useRef } from "react";
import { useSplitReveal } from "@/lib/motion/useSplitReveal";

interface SplitHeadlineProps {
  id?: string;
  as?: "h1" | "h2" | "h3" | "p";
  mode?: "lines" | "words" | "chars";
  className?: string;
  children: string;
  triggerOnScroll?: boolean;
  delay?: number;
}

/**
 * Client leaf applying SplitType + GSAP masked reveals strictly on headings
 * without converting surrounding server sections into client components.
 */
export function SplitHeadline({
  id,
  as = "h2",
  mode = "words",
  className,
  children,
  triggerOnScroll = true,
  delay = 0,
}: SplitHeadlineProps) {
  const ref = useRef<HTMLElement>(null);
  useSplitReveal(ref, { mode, triggerOnScroll, delay });

  const Tag = as;
  return (
    <Tag id={id} ref={ref as never} className={className} aria-label={children}>
      {children}
    </Tag>
  );
}
