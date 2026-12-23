"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useDeviceCapability } from "@/lib/motion/useDeviceCapability";

interface MagneticLinkProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Framer Motion GPU-only magnetic wrapper for primary CTAs and links.
 * Strictly inert on touch devices or when reduced motion is enabled.
 */
export function MagneticLink({
  children,
  className,
  strength = 0.22,
}: MagneticLinkProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { finePointer, reducedMotion } = useDeviceCapability();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!finePointer || reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: springX, y: springY, display: "inline-flex" }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {children}
    </motion.div>
  );
}
