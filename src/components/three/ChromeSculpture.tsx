"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  liquidChromeFragmentShader,
  liquidChromeVertexShader,
} from "./LiquidChromeShader";

interface SceneProps {
  variant: "hero" | "contact";
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

function LiquidChromeCore({ variant, pointerRef }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);

  const shaderMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: liquidChromeVertexShader,
        fragmentShader: liquidChromeFragmentShader,
        uniforms: {
          uTime: { value: 0 },
          uDistortion: { value: variant === "hero" ? 0.22 : 0.28 },
          uPointer: { value: new THREE.Vector2(0, 0) },
        },
        toneMapped: true,
      }),
    [variant]
  );

  // Subtle floating metallic dust positions generated deterministically
  const particleGeometry = useMemo(() => {
    const count = variant === "hero" ? 72 : 48;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.05 + ((i * 19) % 10) * 0.09;
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [variant]);

  useEffect(() => {
    return () => {
      shaderMaterial.dispose();
      particleGeometry.dispose();
    };
  }, [shaderMaterial, particleGeometry]);

  useFrame((state, delta) => {
    const clampedDelta = Math.min(delta, 0.05);
    shaderMaterial.uniforms.uTime.value += clampedDelta;

    const p = shaderMaterial.uniforms.uPointer.value as THREE.Vector2;
    p.x += (pointerRef.current.x - p.x) * 0.055;
    p.y += (pointerRef.current.y - p.y) * 0.055;

    if (groupRef.current) {
      groupRef.current.rotation.y += clampedDelta * 0.14;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        p.y * 0.22,
        0.05
      );
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.65) * 0.08;
    }

    if (ringARef.current) {
      ringARef.current.rotation.z += clampedDelta * 0.12;
      ringARef.current.rotation.x = Math.PI * 0.36 + p.y * 0.14;
    }

    if (ringBRef.current) {
      ringBRef.current.rotation.z -= clampedDelta * 0.09;
      ringBRef.current.rotation.y = Math.PI * 0.2 + p.x * 0.18;
    }

    if (pointsRef.current) {
      pointsRef.current.rotation.y -= clampedDelta * 0.035;
    }
  });

  const sphereRadius = variant === "hero" ? 1.48 : 1.32;

  return (
    <group ref={groupRef}>
      <mesh material={shaderMaterial}>
        {/* detail=14 (~2,250 vertices, pole-free icosphere) keeps shaders silky-fast */}
        <icosahedronGeometry args={[sphereRadius, 14]} />
      </mesh>

      {/* Precision metallic orbital rings */}
      <mesh ref={ringARef} rotation={[Math.PI * 0.36, 0.2, 0]}>
        <torusGeometry args={[sphereRadius * 1.34, 0.009, 10, 96]} />
        <meshBasicMaterial color="#c8cdd2" transparent opacity={0.34} />
      </mesh>

      <mesh ref={ringBRef} rotation={[Math.PI * 0.6, Math.PI * 0.2, 0.4]}>
        <torusGeometry args={[sphereRadius * 1.56, 0.006, 10, 96]} />
        <meshBasicMaterial
          color={variant === "hero" ? "#ff2a3c" : "#b81224"}
          transparent
          opacity={0.28}
        />
      </mesh>

      {/* Subtle orbiting silver particles */}
      <points ref={pointsRef} geometry={particleGeometry}>
        <pointsMaterial
          color="#dfe3e8"
          size={0.022}
          transparent
          opacity={0.48}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}

interface ChromeSculptureProps {
  variant?: "hero" | "contact";
  className?: string;
}

export default function ChromeSculpture({
  variant = "hero",
  className,
}: ChromeSculptureProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [inView, setInView] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? false);
      },
      { rootMargin: "120px" }
    );
    io.observe(el);

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  if (contextLost) {
    return (
      <div
        ref={hostRef}
        className={className}
        style={{
          display: "grid",
          placeItems: "center",
        }}
        aria-hidden="true"
      >
        <div
          className="chrome-sphere-fallback"
          style={{ width: "68%", aspectRatio: "1" }}
        />
      </div>
    );
  }

  return (
    <div ref={hostRef} className={className} aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.2], fov: 40 }}
        frameloop={inView ? "always" : "never"}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
          stencil: false,
          depth: true,
        }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            setContextLost(true);
          });
        }}
      >
        <LiquidChromeCore variant={variant} pointerRef={pointerRef} />
      </Canvas>
    </div>
  );
}
