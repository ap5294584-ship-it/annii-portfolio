"use client";

import { useEffect, useRef, useState } from "react";
import { useDeviceCapability } from "@/lib/motion/useDeviceCapability";
import styles from "./CustomCursor.module.css";

const TRAIL_COUNT = 5;

/**
 * Minimal metallic-silver & vibrant-red reticle cursor with a subtle 5-node
 * fading pointer trail. Active strictly on fine-pointer desktops when reduced
 * motion is off; zero React re-renders during mouse movement.
 */
export function CustomCursor() {
  const { mounted, finePointer, reducedMotion } = useDeviceCapability();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [label, setLabel] = useState<string>("");
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  const enabled = mounted && finePointer && !reducedMotion;

  useEffect(() => {
    if (!enabled) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    const trail = Array.from({ length: TRAIL_COUNT }, () => ({ x: -100, y: -100 }));
    let rafId = 0;

    const handleMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest<HTMLElement>(
        "[data-cursor], a, button, [role='button']"
      );

      if (interactive) {
        setActive(true);
        setLabel(interactive.dataset.cursor ?? "");
      } else {
        setActive(false);
        setLabel("");
      }
    };

    const handleLeave = () => setVisible(false);

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      // Chained spring trail following the pointer smoothly
      for (let i = 0; i < TRAIL_COUNT; i++) {
        const leaderX = i === 0 ? mouseX : trail[i - 1].x;
        const leaderY = i === 0 ? mouseY : trail[i - 1].y;
        const ease = 0.28 - i * 0.025;
        trail[i].x += (leaderX - trail[i].x) * ease;
        trail[i].y += (leaderY - trail[i].y) * ease;
        const node = trailRefs.current[i];
        if (node) {
          node.style.transform = `translate3d(${trail[i].x}px, ${trail[i].y}px, 0)`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("pointerleave", handleLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerleave", handleLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      className={`custom-cursor-layer ${styles.layer} ${visible ? styles.visible : ""}`}
      aria-hidden="true"
    >
      {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            trailRefs.current[i] = el;
          }}
          className={styles.trailDot}
          style={{
            width: `${Math.max(2, 5 - i * 0.6)}px`,
            height: `${Math.max(2, 5 - i * 0.6)}px`,
            opacity: 0.38 - i * 0.068,
            backgroundColor: i % 2 === 0 ? "#ff2a3c" : "#cfd4da",
          }}
        />
      ))}
      <div
        ref={ringRef}
        className={`${styles.ring} ${active ? styles.active : ""} ${label ? styles.labeled : ""}`}
      >
        {label ? <span className={styles.label}>{label}</span> : null}
      </div>
      <div ref={dotRef} className={`${styles.dot} ${active ? styles.dotHidden : ""}`} />
    </div>
  );
}
