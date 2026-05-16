"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { HERO_PIPES } from "./PipeNetwork";

const PER_PIPE = 14;

const CURVES = HERO_PIPES.map(
  (pipe) =>
    new THREE.CatmullRomCurve3(
      pipe.points.map((p) => new THREE.Vector3(p[0], p[1], p[2])),
    ),
);

interface Particle {
  curve: number;
  t: number;
  speed: number;
}

/** Детерминированное распределение частиц по трубам (без Math.random). */
function buildParticles(): Particle[] {
  const list: Particle[] = [];
  for (let ci = 0; ci < CURVES.length; ci++) {
    for (let i = 0; i < PER_PIPE; i++) {
      list.push({
        curve: ci,
        t: (i / PER_PIPE + ci * 0.137) % 1,
        speed: 0.034 + ((i * 7 + ci * 5) % 13) * 0.005,
      });
    }
  }
  return list;
}

interface FlowParticlesProps {
  /** Поток заморожен. */
  paused?: boolean;
}

/** Частицы тепло-/водопотока, движущиеся вдоль осей труб. */
export function FlowParticles({ paused = false }: FlowParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);
  // Мутабельное состояние частиц — изменяется только внутри useFrame.
  const particlesRef = useRef<Particle[]>(buildParticles());
  const scratch = useRef(new THREE.Vector3());

  // Начальные позиции вычисляются независимо (детерминированно), без чтения ref.
  const positions = useMemo(() => {
    const particles = buildParticles();
    const arr = new Float32Array(particles.length * 3);
    const v = new THREE.Vector3();
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      CURVES[p.curve].getPoint(p.t, v);
      arr[i * 3] = v.x;
      arr[i * 3 + 1] = v.y;
      arr[i * 3 + 2] = v.z;
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    const geo = pointsRef.current?.geometry;
    if (!geo) return;
    const particles = particlesRef.current;
    const arr = geo.attributes.position.array as Float32Array;
    const v = scratch.current;
    const dt = Math.min(delta, 0.05);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (!paused) p.t = (p.t + p.speed * dt) % 1;
      CURVES[p.curve].getPoint(p.t, v);
      arr[i * 3] = v.x;
      arr[i * 3 + 1] = v.y;
      arr[i * 3 + 2] = v.z;
    }
    geo.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.092}
        color="#6fe9ff"
        transparent
        opacity={0.92}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
