"use client";

import { useEffect, useState } from "react";
import {
  detectWebGLSupport,
  isLowPowerDevice,
  prefersReducedMotion,
} from "./config";

export interface DeviceCapability {
  mounted: boolean;
  reducedMotion: boolean;
  webgl: boolean;
  lowPower: boolean;
  canRunHeavy3D: boolean;
  finePointer: boolean;
}

const DEFAULT_CAPABILITY: DeviceCapability = {
  mounted: false,
  reducedMotion: false,
  webgl: false,
  lowPower: false,
  canRunHeavy3D: false,
  finePointer: false,
};

/**
 * Reports motion, pointer, and WebGL capabilities after hydration
 * without causing SSR/CSR mismatches.
 */
export function useDeviceCapability(options: { probeWebGL?: boolean } = {}): DeviceCapability {
  const { probeWebGL = false } = options;
  const [cap, setCap] = useState<DeviceCapability>(DEFAULT_CAPABILITY);

  useEffect(() => {
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqPointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const mqDesktop = window.matchMedia("(min-width: 768px)");
    const lowPower = isLowPowerDevice();

    const update = () => {
      const reducedMotion = prefersReducedMotion();
      const finePointer = mqPointer.matches;
      const isDesktop = mqDesktop.matches;
      const webgl =
        probeWebGL && isDesktop && !reducedMotion && !lowPower
          ? detectWebGLSupport()
          : false;
      setCap({
        mounted: true,
        reducedMotion,
        webgl,
        lowPower,
        finePointer,
        canRunHeavy3D: webgl && isDesktop && !reducedMotion && !lowPower,
      });
    };

    update();
    mqMotion.addEventListener("change", update);
    mqPointer.addEventListener("change", update);
    mqDesktop.addEventListener("change", update);
    return () => {
      mqMotion.removeEventListener("change", update);
      mqPointer.removeEventListener("change", update);
      mqDesktop.removeEventListener("change", update);
    };
  }, [probeWebGL]);

  return cap;
}
