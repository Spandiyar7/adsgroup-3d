"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { SceneLights } from "./SceneLights";
import { BlueprintGrid } from "./BlueprintGrid";
import { IndustrialScrollWorld } from "./IndustrialScrollWorld";
import { IndustrialCameraRig } from "./IndustrialCameraRig";
import { useReducedMotion, useSceneFreeze } from "@/lib/useReducedMotion";

/**
 * R3F-canvas глобальной сцены. Загружается динамически (ssr: false).
 * В QA/reduced-motion `paused` останавливает всё движение — камера встаёт
 * в кадр стадии, частицы и вращения замирают (сцена визуально заморожена).
 */
export default function GlobalSceneCanvas() {
  const reduced = useReducedMotion();
  const freeze = useSceneFreeze();
  const paused = reduced || freeze;

  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      camera={{ position: [0.4, 0.7, 9.6], fov: 38 }}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
    >
      <fog attach="fog" args={["#070d14", 13, 44]} />
      <Suspense fallback={null}>
        <SceneLights />
        <BlueprintGrid />
        <IndustrialScrollWorld paused={paused} />
        <ContactShadows
          position={[0, -2.05, 0]}
          opacity={0.42}
          scale={28}
          blur={3}
          far={6}
          color="#000000"
        />
      </Suspense>
      <IndustrialCameraRig paused={paused} />
    </Canvas>
  );
}
