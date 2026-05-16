"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { scrollState } from "@/components/motion/ScrollProgressProvider";

interface Keyframe {
  p: number;
  pos: [number, number, number];
  look: [number, number, number];
}

/**
 * Кадры камеры по прогрессу скролла — 8-стадийное путешествие:
 * герой → коллектор → шоурум → сеть → срез трубы → объекты → возврат.
 */
const KEYFRAMES: Keyframe[] = [
  { p: 0.0, pos: [0.4, 0.7, 9.6], look: [0, 0.1, 0] },
  { p: 0.13, pos: [-2.4, 1.5, 5.7], look: [-0.7, 0.3, 0] },
  { p: 0.3, pos: [3.7, 0.5, 5.6], look: [0.3, -0.3, 0] },
  { p: 0.45, pos: [0.1, 3.4, 6.7], look: [0, -0.7, 0] },
  { p: 0.6, pos: [5.6, 1.0, 2.5], look: [7.4, 0.2, -2] },
  { p: 0.72, pos: [8.0, 0.5, 0.5], look: [7.5, 0.2, -2.6] },
  { p: 0.86, pos: [1.4, 4.6, 15.5], look: [0, -0.9, -7] },
  { p: 1.0, pos: [0.4, 1.0, 10], look: [0, 0.1, 0] },
];

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

interface IndustrialCameraRigProps {
  paused?: boolean;
}

/** Камера, ведомая скроллом. Плавная, без резких движений. */
export function IndustrialCameraRig({ paused = false }: IndustrialCameraRigProps) {
  const { camera } = useThree();
  const lookTarget = useRef(new THREE.Vector3(0, 0, 0));
  const targetPos = useRef(new THREE.Vector3());
  const targetLook = useRef(new THREE.Vector3());

  useFrame((_, delta) => {
    const p = scrollState.progress;

    let a = KEYFRAMES[0];
    let b = KEYFRAMES[KEYFRAMES.length - 1];
    for (let i = 0; i < KEYFRAMES.length - 1; i++) {
      if (p >= KEYFRAMES[i].p && p <= KEYFRAMES[i + 1].p) {
        a = KEYFRAMES[i];
        b = KEYFRAMES[i + 1];
        break;
      }
    }
    const span = b.p - a.p || 1;
    let t = Math.min(Math.max((p - a.p) / span, 0), 1);
    t = t * t * (3 - 2 * t); // smoothstep

    const parallax = paused ? 0 : 1;
    targetPos.current.set(
      lerp(a.pos[0], b.pos[0], t) + scrollState.pointerX * 0.5 * parallax,
      lerp(a.pos[1], b.pos[1], t) + scrollState.pointerY * 0.35 * parallax,
      lerp(a.pos[2], b.pos[2], t),
    );
    targetLook.current.set(
      lerp(a.look[0], b.look[0], t),
      lerp(a.look[1], b.look[1], t),
      lerp(a.look[2], b.look[2], t),
    );

    if (paused) {
      camera.position.copy(targetPos.current);
      lookTarget.current.copy(targetLook.current);
    } else {
      const k = 1 - Math.pow(0.0009, delta);
      camera.position.lerp(targetPos.current, k);
      lookTarget.current.lerp(targetLook.current, k);
    }
    camera.lookAt(lookTarget.current);
  });

  return null;
}
