"use client";

import { Environment, Lightformer } from "@react-three/drei";

/**
 * Кинематографический промышленный свет.
 * Процедурное окружение собрано из Lightformer — без внешних HDR-файлов.
 */
export function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.32} color="#9fb4c4" />
      {/* ключевой свет */}
      <directionalLight position={[5, 7, 4]} intensity={1.45} color="#eef4f8" />
      {/* холодный контровой */}
      <directionalLight position={[-6, 2, -3]} intensity={0.8} color="#22d3ee" />
      {/* тёплый акцент (медь) */}
      <pointLight position={[3.5, -2.5, 3.5]} intensity={22} distance={16} color="#f97316" />

      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={3}
          position={[0, 4, 3]}
          scale={[9, 4, 1]}
          color="#e4edf3"
        />
        <Lightformer
          form="rect"
          intensity={2.1}
          position={[-5, 1, 2]}
          rotation-y={Math.PI / 3}
          scale={[3, 5, 1]}
          color="#22d3ee"
        />
        <Lightformer
          form="rect"
          intensity={1.7}
          position={[5, 0, 2]}
          rotation-y={-Math.PI / 3}
          scale={[3, 4, 1]}
          color="#3b82f6"
        />
        <Lightformer
          form="circle"
          intensity={2.6}
          position={[0, 5, -5]}
          scale={6}
          color="#ffffff"
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          position={[2.5, -3.5, 2]}
          scale={[5, 2, 1]}
          color="#f97316"
        />
      </Environment>
    </>
  );
}
