"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import { scrollState } from "@/components/motion/ScrollProgressProvider";
import {
  HERO_FITTINGS,
  HERO_MANIFOLD,
  HERO_VALVES,
  PipeNetwork,
} from "./PipeNetwork";
import { ManifoldModel } from "./ManifoldModel";
import { FittingModel } from "./FittingModel";
import { ValveModel } from "./ValveModel";
import type { Vec3 } from "./PipeSegment";

interface Part {
  id: string;
  node: React.ReactNode;
  /** Направление разлёта при «взрыв-схеме». */
  offset: Vec3;
}

const FITTING_OFFSETS: Record<string, Vec3> = {
  f1: [-0.75, -0.55, 0.95],
  f2: [0.2, -0.7, 1.15],
  f3: [0.75, -0.55, 0.95],
  f4: [-1.15, 0.7, 0.85],
};
const VALVE_OFFSETS: Record<string, Vec3> = {
  v1: [-1.35, -0.5, 0.7],
  v2: [1.35, -0.5, 0.7],
};

interface ExplodedAssemblyProps {
  paused?: boolean;
}

/**
 * Геройская сборка с анимацией взрыв-схемы.
 * На загрузке детали собираются; при скролле слегка расходятся.
 */
export function ExplodedAssembly({ paused = false }: ExplodedAssemblyProps) {
  const groupRefs = useRef<(THREE.Group | null)[]>([]);
  const intro = useRef(1);

  const parts = useMemo<Part[]>(() => {
    return [
      { id: "pipes", node: <PipeNetwork />, offset: [0, 0, -0.55] },
      {
        id: "manifold",
        node: (
          <group position={HERO_MANIFOLD.position}>
            <ManifoldModel outlets={HERO_MANIFOLD.outlets} />
          </group>
        ),
        offset: [0, 1.05, 0.25],
      },
      ...HERO_FITTINGS.map((f) => ({
        id: f.id,
        node: (
          <group position={f.position} rotation={f.rotation} scale={f.scale}>
            <FittingModel variant={f.variant} />
          </group>
        ),
        offset: FITTING_OFFSETS[f.id] ?? ([0, 0, 1] as Vec3),
      })),
      ...HERO_VALVES.map((v) => ({
        id: v.id,
        node: (
          <group position={v.position} rotation={v.rotation} scale={v.scale}>
            <ValveModel open={0.55} />
          </group>
        ),
        offset: VALVE_OFFSETS[v.id] ?? ([0, 0, 1] as Vec3),
      })),
    ];
  }, []);

  useFrame((_, delta) => {
    let explode: number;
    if (paused) {
      intro.current = 0;
      explode = 0;
    } else {
      intro.current = THREE.MathUtils.damp(intro.current, 0, 1.5, delta);
      const scrollExplode = Math.min(scrollState.progress * 2.2, 1) * 0.5;
      explode = Math.max(intro.current, scrollExplode);
      if (explode < 0.0015) explode = 0;
    }
    for (let i = 0; i < parts.length; i++) {
      const g = groupRefs.current[i];
      if (!g) continue;
      const o = parts[i].offset;
      g.position.set(o[0] * explode, o[1] * explode, o[2] * explode);
    }
  });

  const content = (
    <group>
      {parts.map((p, i) => (
        <group
          key={p.id}
          ref={(el) => {
            groupRefs.current[i] = el;
          }}
        >
          {p.node}
        </group>
      ))}
    </group>
  );

  if (paused) return content;

  return (
    <Float
      speed={1.1}
      rotationIntensity={0.2}
      floatIntensity={0.5}
      floatingRange={[-0.06, 0.06]}
    >
      {content}
    </Float>
  );
}
