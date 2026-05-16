"use client";

import { useMemo } from "react";
import * as THREE from "three";

export type Vec3 = [number, number, number];

interface PipeSegmentProps {
  /** Опорные точки осевой линии трубы. */
  points: Vec3[];
  radius?: number;
  color?: string;
  /** Скруглённые сферические заглушки на концах. */
  caps?: boolean;
  tubularSegments?: number;
}

/**
 * Сегмент трубы: TubeGeometry вдоль сплайна Catmull-Rom.
 * Материал — глянцевый полимер PEX-a (clearcoat).
 */
export function PipeSegment({
  points,
  radius = 0.16,
  color = "#e2e8ee",
  caps = true,
  tubularSegments = 96,
}: PipeSegmentProps) {
  const { geometry, ends } = useMemo(() => {
    const vectors = points.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
    const curve = new THREE.CatmullRomCurve3(vectors);
    const geo = new THREE.TubeGeometry(curve, tubularSegments, radius, 26, false);
    return {
      geometry: geo,
      ends: [vectors[0], vectors[vectors.length - 1]] as const,
    };
  }, [points, radius, tubularSegments]);

  return (
    <group>
      <mesh geometry={geometry}>
        <meshPhysicalMaterial
          color={color}
          metalness={0.14}
          roughness={0.28}
          clearcoat={1}
          clearcoatRoughness={0.22}
          envMapIntensity={1.15}
        />
      </mesh>
      {caps &&
        ends.map((p, i) => (
          <mesh key={i} position={p}>
            <sphereGeometry args={[radius * 1.04, 20, 20]} />
            <meshPhysicalMaterial
              color={color}
              metalness={0.14}
              roughness={0.28}
              clearcoat={1}
              clearcoatRoughness={0.22}
              envMapIntensity={1.15}
            />
          </mesh>
        ))}
    </group>
  );
}
