"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion/config";
import styles from "./RoboticTechCore.module.css";

/**
 * Large 3D floating robotic tech core built purely with CSS geometric shapes,
 * perspective transforms, brushed metallic silver surfaces, and glowing red
 * accents. Gently bobs vertically and rotates slowly in 3D space with zero
 * WebGL overhead or React re-renders during pointer interaction.
 */
export function RoboticTechCore() {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || prefersReducedMotion()) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 16;
      targetY = -(e.clientY / window.innerHeight - 0.5) * 14;
    };

    const tick = () => {
      curX += (targetX - curX) * 0.055;
      curY += (targetY - curY) * 0.055;
      stage.style.setProperty("--tilt-x", `${curY.toFixed(2)}deg`);
      stage.style.setProperty("--tilt-y", `${curX.toFixed(2)}deg`);
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div ref={stageRef} className={styles.stage} aria-hidden="true">
      {/* Subtle atmospheric red halo behind the robotic core */}
      <div className={styles.backGlow} />

      {/* Grounded reflection ring pulsing softly in sync with the bobbing core */}
      <div className={styles.floorShadow} />

      {/* Mouse-reactive perspective tilt plane */}
      <div className={styles.tiltPlane}>
        {/* Gentle vertical bobbing container */}
        <div className={styles.bobRig}>
          {/* Slow 3D rotating orbital & chassis assembly */}
          <div className={styles.assembly}>
            {/* Concentric metallic silver orbital gimbal rings */}
            <div className={`${styles.ring} ${styles.ringOuter}`}>
              <span className={`${styles.ringNode} ${styles.nodeTop}`} />
              <span className={`${styles.ringNode} ${styles.nodeBottom}`} />
            </div>

            <div className={`${styles.ring} ${styles.ringMid}`}>
              <span className={`${styles.ringNodeRed} ${styles.nodeLeft}`} />
              <span className={`${styles.ringNodeRed} ${styles.nodeRight}`} />
            </div>

            <div className={`${styles.ring} ${styles.ringInner}`} />

            {/* Outer 3D metallic silver robotic cube shell */}
            <div className={styles.shell}>
              <div className={`${styles.face} ${styles.front}`}>
                <span className={styles.faceBracket} />
                <span className={styles.faceCoreCutout} />
                <span className={styles.faceLed} />
              </div>
              <div className={`${styles.face} ${styles.back}`}>
                <span className={styles.faceBracket} />
                <span className={styles.faceCoreCutout} />
                <span className={styles.faceLed} />
              </div>
              <div className={`${styles.face} ${styles.right}`}>
                <span className={styles.faceVent} />
                <span className={styles.faceLedSide} />
              </div>
              <div className={`${styles.face} ${styles.left}`}>
                <span className={styles.faceVent} />
                <span className={styles.faceLedSide} />
              </div>
              <div className={`${styles.face} ${styles.top}`}>
                <span className={styles.facePlate} />
              </div>
              <div className={`${styles.face} ${styles.bottom}`}>
                <span className={styles.facePlate} />
              </div>
            </div>

            {/* Counter-rotating inner armored octa-frame cube */}
            <div className={styles.innerFrame}>
              <div className={`${styles.innerFace} ${styles.iFront}`} />
              <div className={`${styles.innerFace} ${styles.iBack}`} />
              <div className={`${styles.innerFace} ${styles.iRight}`} />
              <div className={`${styles.innerFace} ${styles.iLeft}`} />
              <div className={`${styles.innerFace} ${styles.iTop}`} />
              <div className={`${styles.innerFace} ${styles.iBottom}`} />
            </div>

            {/* Incandescent glowing red robotic heart core */}
            <div className={styles.energyCore}>
              <span className={styles.energyCoreHalo} />
              <span className={styles.energyCoreSphere} />
              <span className={styles.energyCoreCrossH} />
              <span className={styles.energyCoreCrossV} />
            </div>

            {/* Floating metallic satellite armor fins */}
            <div className={`${styles.satellite} ${styles.satA}`} />
            <div className={`${styles.satellite} ${styles.satB}`} />
            <div className={`${styles.satellite} ${styles.satC}`} />
            <div className={`${styles.satellite} ${styles.satD}`} />
          </div>
        </div>
      </div>
    </div>
  );
}
