// src/components/three/AmbientCanvas.tsx
"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";

// Deterministic PRNG: keeps the starfield stable and keeps render pure
// (no Math.random() during render).
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function SpaceScene() {
  const pointsRef = useRef<THREE.Points>(null);
  const ringOneRef = useRef<THREE.Mesh>(null);
  const ringTwoRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const count = 1100;

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const purple = new THREE.Color("#8b5cf6");
    const blue = new THREE.Color("#3b82f6");
    const silver = new THREE.Color("#d4d4d8");
    const random = mulberry32(2026);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (random() - 0.5) * 24;
      pos[i * 3 + 1] = (random() - 0.5) * 18;
      pos[i * 3 + 2] = (random() - 0.5) * 16;

      const r = random();
      const c = r < 0.42 ? purple : r < 0.78 ? blue : silver;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return [pos, col];
  }, []);

  useFrame(({ clock, mouse }) => {
    const t = clock.getElapsedTime();

    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.022 + mouse.x * 0.06;
      pointsRef.current.rotation.x = Math.sin(t * 0.03) * 0.05 + mouse.y * 0.04;
    }
    if (ringOneRef.current) {
      ringOneRef.current.rotation.z = t * 0.12;
      ringOneRef.current.rotation.x = 1.15 + mouse.y * 0.12;
      ringOneRef.current.rotation.y = mouse.x * 0.12;
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z = -t * 0.09;
      ringTwoRef.current.rotation.y = 0.65 + mouse.x * 0.1;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.08;
      coreRef.current.rotation.x = t * 0.05;
    }
  });

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[colors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.04}
          vertexColors
          transparent
          opacity={0.75}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Subtle 3D orbital rings positioned behind hero right */}
      <group position={[2.2, 0.2, -3.5]}>
        <mesh ref={ringOneRef}>
          <torusGeometry args={[2.5, 0.012, 16, 120]} />
          <meshBasicMaterial color="#8b5cf6" transparent opacity={0.28} />
        </mesh>
        <mesh ref={ringTwoRef}>
          <torusGeometry args={[3.15, 0.009, 16, 120]} />
          <meshBasicMaterial color="#3b82f6" transparent opacity={0.2} />
        </mesh>
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.35, 1]} />
          <meshBasicMaterial
            color="#a78bfa"
            wireframe
            transparent
            opacity={0.08}
          />
        </mesh>
      </group>
    </group>
  );
}

export default function AmbientCanvas() {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,rgba(139,92,246,0.16),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(59,130,246,0.12),transparent_55%)]"
      />
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <SpaceScene />
      </Canvas>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_24%,rgba(139,92,246,0.18),transparent_42%),radial-gradient(circle_at_20%_78%,rgba(59,130,246,0.13),transparent_45%)]" />
    </div>
  );
}
