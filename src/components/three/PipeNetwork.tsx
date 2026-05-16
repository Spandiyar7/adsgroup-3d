"use client";

import { PipeSegment, type Vec3 } from "./PipeSegment";

export interface PipeDef {
  id: string;
  points: Vec3[];
  radius: number;
  color: string;
}

/** Осевые линии труб геройской сборки. Используются и для потока частиц. */
export const HERO_PIPES: PipeDef[] = [
  {
    id: "p1",
    radius: 0.15,
    color: "#e3e9ee",
    points: [
      [-0.99, -0.42, 0],
      [-1.08, -1.0, 0.12],
      [-1.55, -1.45, 0.28],
      [-2.4, -1.55, 0.42],
    ],
  },
  {
    id: "p2",
    radius: 0.15,
    color: "#dde6ec",
    points: [
      [0.33, -0.42, 0],
      [0.3, -1.05, 0.16],
      [0.46, -1.7, 0.36],
      [0.56, -2.25, 0.5],
    ],
  },
  {
    id: "p3",
    radius: 0.15,
    color: "#e3e9ee",
    points: [
      [0.99, -0.42, 0],
      [1.06, -1.0, -0.05],
      [1.55, -1.4, 0.06],
      [2.4, -1.55, 0.32],
    ],
  },
  {
    id: "p4",
    radius: 0.165,
    color: "#e7edf1",
    points: [
      [-3.0, 1.8, -0.35],
      [-2.45, 1.2, -0.12],
      [-2.0, 0.78, 0],
      [-1.62, 0.5, 0],
    ],
  },
  {
    id: "p5",
    radius: 0.165,
    color: "#e7edf1",
    points: [
      [1.62, 0.5, 0],
      [2.05, 0.85, 0.1],
      [2.4, 1.5, 0.25],
      [2.55, 2.1, 0.3],
    ],
  },
];

/** Размещение коллектора в геройской сборке. */
export const HERO_MANIFOLD = {
  position: [0, 0.45, 0] as Vec3,
  outlets: 4,
};

/** Размещение фитингов в геройской сборке. */
export const HERO_FITTINGS: {
  id: string;
  position: Vec3;
  rotation: Vec3;
  scale: number;
  variant: "coupling" | "tee";
}[] = [
  { id: "f1", position: [-0.99, -0.42, 0], rotation: [0, 0, Math.PI / 2], scale: 0.6, variant: "coupling" },
  { id: "f2", position: [0.33, -0.42, 0], rotation: [0, 0, Math.PI / 2], scale: 0.6, variant: "coupling" },
  { id: "f3", position: [0.99, -0.42, 0], rotation: [0, 0, Math.PI / 2], scale: 0.6, variant: "coupling" },
  { id: "f4", position: [-2.0, 0.78, 0], rotation: [0, 0, -0.62], scale: 0.7, variant: "tee" },
];

/** Размещение кранов в геройской сборке. */
export const HERO_VALVES: { id: string; position: Vec3; rotation: Vec3; scale: number }[] = [
  { id: "v1", position: [-2.62, -1.56, 0.42], rotation: [0, 0.4, -0.1], scale: 0.74 },
  { id: "v2", position: [2.62, -1.56, 0.32], rotation: [0, -0.4, 0.1], scale: 0.74 },
];

/** Сеть труб PEX-a — каркас геройской сборки. */
export function PipeNetwork() {
  return (
    <group>
      {HERO_PIPES.map((pipe) => (
        <PipeSegment
          key={pipe.id}
          points={pipe.points}
          radius={pipe.radius}
          color={pipe.color}
        />
      ))}
    </group>
  );
}
