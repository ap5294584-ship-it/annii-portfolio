"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useDeviceCapability } from "@/lib/motion/useDeviceCapability";
import type { PlateMode } from "./ProjectShaderPlate";

const ProjectShaderPlate = dynamic(() => import("./ProjectShaderPlate"), {
  ssr: false,
  loading: () => null,
});

interface LazyProjectShaderPlateProps {
  mode: PlateMode;
  className?: string;
}

/**
 * Defers loading the Three.js shader plate bundle until the project section
 * approaches the viewport, with graceful static CSS fallback.
 */
export function LazyProjectShaderPlate({
  mode,
  className,
}: LazyProjectShaderPlateProps) {
  const { mounted, canRunHeavy3D } = useDeviceCapability({ probeWebGL: true });
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [nearViewport, setNearViewport] = useState(false);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setNearViewport(true);
          io.disconnect();
        }
      },
      { rootMargin: "320px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={sentinelRef} className={className} aria-hidden="true">
      {mounted && canRunHeavy3D && nearViewport ? (
        <ProjectShaderPlate mode={mode} className={className} />
      ) : null}
    </div>
  );
}
