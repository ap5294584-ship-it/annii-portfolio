"use client";

import { useEffect, useRef } from "react";
import { animate, createDrawable, stagger } from "animejs";
import { prefersReducedMotion } from "@/lib/motion/config";

interface TelemetryIndexProps {
  /** Compact decorative SVG waveform/tick line drawn by Anime.js v5 */
  variant?: "ticks" | "orbit";
  className?: string;
}

/**
 * Selective Anime.js v5 micro-choreography strictly on isolated inline SVG
 * technical indicators (never sharing DOM targets with GSAP or Framer Motion).
 */
export function TelemetryIndex({ variant = "ticks", className }: TelemetryIndexProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl || prefersReducedMotion()) return;

    let played = false;
    let currentAnim: ReturnType<typeof animate> | null = null;

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || played) return;
        played = true;

        const paths = svgEl.querySelectorAll<SVGGeometryElement>(".anime-draw");
        if (paths.length === 0) return;

        currentAnim = animate(createDrawable(paths), {
          draw: ["0 0", "0 1"],
          ease: "inOutQuart",
          duration: 780,
          delay: stagger(65),
        });
      },
      { threshold: 0.2 }
    );

    io.observe(svgEl);

    return () => {
      io.disconnect();
      currentAnim?.pause?.();
    };
  }, []);

  if (variant === "orbit") {
    return (
      <svg
        ref={svgRef}
        className={className}
        width="44"
        height="44"
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
      >
        <circle
          className="anime-draw"
          cx="22"
          cy="22"
          r="19"
          stroke="rgba(200,205,210,0.34)"
          strokeWidth="0.9"
        />
        <ellipse
          className="anime-draw"
          cx="22"
          cy="22"
          rx="19"
          ry="7.5"
          transform="rotate(-24 22 22)"
          stroke="#FF2A3C"
          strokeOpacity="0.65"
          strokeWidth="0.9"
        />
        <circle cx="22" cy="22" r="2.2" fill="#F5F5F5" />
      </svg>
    );
  }

  return (
    <svg
      ref={svgRef}
      className={className}
      width="86"
      height="16"
      viewBox="0 0 86 16"
      fill="none"
      aria-hidden="true"
    >
      <path className="anime-draw" d="M1 12V4" stroke="#FF2A3C" strokeWidth="1.2" />
      <path className="anime-draw" d="M11 10V6" stroke="rgba(200,205,210,0.4)" strokeWidth="1" />
      <path className="anime-draw" d="M21 13V3" stroke="rgba(200,205,210,0.65)" strokeWidth="1" />
      <path className="anime-draw" d="M31 9V7" stroke="rgba(200,205,210,0.35)" strokeWidth="1" />
      <path className="anime-draw" d="M41 14V2" stroke="rgba(245,245,245,0.75)" strokeWidth="1.1" />
      <path className="anime-draw" d="M51 11V5" stroke="rgba(200,205,210,0.45)" strokeWidth="1" />
      <path className="anime-draw" d="M61 13V3" stroke="#B81224" strokeOpacity="0.82" strokeWidth="1" />
      <path className="anime-draw" d="M71 10V6" stroke="rgba(200,205,210,0.35)" strokeWidth="1" />
      <path className="anime-draw" d="M81 12V4" stroke="rgba(200,205,210,0.55)" strokeWidth="1" />
    </svg>
  );
}
