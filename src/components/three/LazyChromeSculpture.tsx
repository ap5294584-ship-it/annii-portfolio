"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useDeviceCapability } from "@/lib/motion/useDeviceCapability";

const ChromeSculpture = dynamic(() => import("./ChromeSculpture"), {
  ssr: false,
  loading: () => null,
});

interface LazyChromeSculptureProps {
  variant?: "hero" | "contact";
  className?: string;
}

/**
 * Dynamically imports the Three.js liquid-chrome sculpture only on capable
 * desktop browsers once near the viewport and idle, rendering a crisp pure-CSS
 * reflective chrome sphere immediately on frame 0 (and permanently on mobile
 * or reduced-motion setups).
 */
export function LazyChromeSculpture({
  variant = "hero",
  className,
}: LazyChromeSculptureProps) {
  const { mounted, canRunHeavy3D } = useDeviceCapability({ probeWebGL: true });
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [readyToMount3D, setReadyToMount3D] = useState(false);

  useEffect(() => {
    if (!mounted || !canRunHeavy3D) return;
    const el = sentinelRef.current;
    if (!el) return;

    let idleId: number | undefined;
    let timeoutId: number | undefined;

    const scheduleMount = () => {
      const start = () => {
        const win = window as Window & {
          requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
          cancelIdleCallback?: (id: number) => void;
        };
        if (typeof win.requestIdleCallback === "function") {
          idleId = win.requestIdleCallback(() => setReadyToMount3D(true), {
            timeout: variant === "hero" ? 2000 : 1200,
          });
        } else {
          timeoutId = window.setTimeout(
            () => setReadyToMount3D(true),
            variant === "hero" ? 650 : 200
          );
        }
      };

      if (variant === "hero" && document.readyState !== "complete") {
        const onLoad = () => {
          timeoutId = window.setTimeout(start, 250);
        };
        window.addEventListener("load", onLoad, { once: true });
        cleanupLoad = () => window.removeEventListener("load", onLoad);
      } else {
        start();
      }
    };

    let cleanupLoad: (() => void) | undefined;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          scheduleMount();
          io.disconnect();
        }
      },
      { rootMargin: variant === "hero" ? "0px" : "240px" }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cleanupLoad?.();
      const win = window as Window & { cancelIdleCallback?: (id: number) => void };
      if (idleId !== undefined && typeof win.cancelIdleCallback === "function") {
        win.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, [mounted, canRunHeavy3D, variant]);

  return (
    <div
      ref={sentinelRef}
      className={className}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "grid",
        placeItems: "center",
        pointerEvents: "none",
      }}
      aria-hidden="true"
    >
      {/* Frame-0 CSS reflective chrome orb fallback — zero layout shift */}
      {!readyToMount3D ? (
        <div
          className="chrome-sphere-fallback"
          style={{
            width: variant === "hero" ? "60%" : "56%",
            aspectRatio: "1",
          }}
        />
      ) : (
        <ChromeSculpture variant={variant} className={className} />
      )}
    </div>
  );
}
