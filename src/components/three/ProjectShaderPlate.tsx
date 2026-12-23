"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  projectPlateFragmentShader,
  projectPlateVertexShader,
} from "./LiquidChromeShader";

export type PlateMode = "acoustic-chrome" | "converge-nodes" | "lattice-grid";

interface PlatePlaneProps {
  mode: PlateMode;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  ratio: number;
}

function PlatePlane({ mode, pointerRef, ratio }: PlatePlaneProps) {
  const modeNum = mode === "acoustic-chrome" ? 0 : mode === "converge-nodes" ? 1 : 2;

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: projectPlateVertexShader,
        fragmentShader: projectPlateFragmentShader,
        uniforms: {
          uTime: { value: modeNum * 2.4 },
          uPointer: { value: new THREE.Vector2(0.5, 0.5) },
          uMode: { value: modeNum },
          uResolutionRatio: { value: ratio },
        },
      }),
    [modeNum, ratio]
  );

  useEffect(() => {
    return () => material.dispose();
  }, [material]);

  useFrame((_, delta) => {
    material.uniforms.uTime.value += Math.min(delta, 0.05);
    const p = material.uniforms.uPointer.value as THREE.Vector2;
    p.x += (pointerRef.current.x - p.x) * 0.08;
    p.y += (pointerRef.current.y - p.y) * 0.08;
  });

  return (
    <mesh material={material}>
      <planeGeometry args={[2, 2]} />
    </mesh>
  );
}

interface ProjectShaderPlateProps {
  mode: PlateMode;
  className?: string;
}

export default function ProjectShaderPlate({ mode, className }: ProjectShaderPlateProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5 });
  const [inView, setInView] = useState(false);
  const [ratio, setRatio] = useState(1.45);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const updateRatio = () => {
      const rect = el.getBoundingClientRect();
      if (rect.height > 0) setRatio(rect.width / rect.height);
    };
    updateRatio();

    const io = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? false),
      { rootMargin: "100px" }
    );
    io.observe(el);

    const ro = new ResizeObserver(updateRatio);
    ro.observe(el);

    return () => {
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.x = (e.clientX - rect.left) / rect.width;
    pointerRef.current.y = 1 - (e.clientY - rect.top) / rect.height;
  };

  if (contextLost) {
    return <div ref={hostRef} className={className} aria-hidden="true" />;
  }

  return (
    <div
      ref={hostRef}
      className={className}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        pointerRef.current.x = 0.5;
        pointerRef.current.y = 0.5;
      }}
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.35]}
        orthographic
        camera={{ left: -1, right: 1, top: 1, bottom: -1, near: 0.1, far: 10, position: [0, 0, 1] }}
        frameloop={inView ? "always" : "never"}
        gl={{
          alpha: false,
          antialias: false,
          powerPreference: "low-power",
          stencil: false,
          depth: false,
        }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            setContextLost(true);
          });
        }}
      >
        <PlatePlane mode={mode} pointerRef={pointerRef} ratio={ratio} />
      </Canvas>
    </div>
  );
}
