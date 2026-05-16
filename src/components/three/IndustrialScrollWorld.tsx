"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ExplodedAssembly } from "./ExplodedAssembly";
import { FlowParticles } from "./FlowParticles";
import { PexPipeCrossSection } from "./PexPipeCrossSection";
import { scrollState } from "@/components/motion/ScrollProgressProvider";

interface BuildingDef {
  x: number;
  w: number;
  h: number;
  z: number;
}

/** Силуэты зданий — фон стадии «Объекты». */
const BUILDINGS: BuildingDef[] = [
  { x: -14, w: 2.4, h: 6, z: 0 },
  { x: -10.5, w: 2, h: 9, z: -3 },
  { x: -7, w: 2.6, h: 4.5, z: 0 },
  { x: -3.4, w: 2, h: 7, z: -3 },
  { x: 0, w: 2.8, h: 5, z: 0 },
  { x: 3.6, w: 2, h: 8.6, z: -3 },
  { x: 7, w: 2.4, h: 4, z: 0 },
  { x: 10.6, w: 2.2, h: 6.6, z: -3 },
  { x: 14, w: 2.6, h: 9.6, z: 0 },
];

function Buildings() {
  return (
    <group position={[0, -2.1, -16]}>
      {BUILDINGS.map((b, i) => (
        <mesh key={i} position={[b.x, b.h / 2, b.z]}>
          <boxGeometry args={[b.w, b.h, 2.4]} />
          <meshStandardMaterial
            color="#0c1722"
            metalness={0.55}
            roughness={0.62}
            envMapIntensity={0.7}
          />
        </mesh>
      ))}
    </group>
  );
}

interface IndustrialScrollWorldProps {
  paused?: boolean;
}

/**
 * Содержимое глобальной 3D-сцены.
 * Главная сборка, срез трубы (появляется по скроллу) и силуэты объектов.
 */
export function IndustrialScrollWorld({
  paused = false,
}: IndustrialScrollWorldProps) {
  const crossRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    const cross = crossRef.current;
    if (!cross) return;
    const p = scrollState.progress;
    const target = p > 0.46 && p < 0.83 ? 1 : 0.0001;
    const next = THREE.MathUtils.damp(cross.scale.x, target, 6, delta);
    cross.scale.setScalar(next);
    if (!paused) cross.rotation.y += delta * 0.16;
  });

  return (
    <group>
      {/* стадии 1–4: главная инженерная сборка */}
      <ExplodedAssembly paused={paused} />

      {/* стадия 5: срез трубы PEX-a */}
      <group ref={crossRef} position={[7.5, 0.3, -2]} scale={0.0001}>
        <PexPipeCrossSection scale={1.45} />
      </group>

      {/* стадия 6: силуэты объектов */}
      <Buildings />

      {/* поток теплоносителя */}
      <FlowParticles paused={paused} />
    </group>
  );
}
