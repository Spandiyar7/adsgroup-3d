"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, OrbitControls, useGLTF } from "@react-three/drei";
import type { ModelKind } from "@/types/catalog";
import { SceneLights } from "./SceneLights";
import { FittingModel } from "./FittingModel";
import { ManifoldModel } from "./ManifoldModel";
import { ValveModel } from "./ValveModel";
import { PipeSegment } from "./PipeSegment";
import { useReducedMotion, useSceneFreeze } from "@/lib/useReducedMotion";

/** Процедурная модель по типу категории (fallback при отсутствии GLB). */
function ProceduralModel({ kind }: { kind: ModelKind }) {
  if (kind === "manifold") return <ManifoldModel outlets={4} />;
  if (kind === "valve") return <ValveModel open={0.5} />;
  if (kind === "pipe")
    return (
      <PipeSegment
        points={[
          [-1.5, -0.15, 0],
          [-0.5, 0.1, 0],
          [0.5, 0.1, 0],
          [1.5, -0.15, 0],
        ]}
        radius={0.3}
        color="#e7edf1"
      />
    );
  return <FittingModel variant="tee" />;
}

/**
 * Загрузка реальной GLB-модели.
 * Активируется, если в data/catalog.ts у категории задан путь `model`.
 */
function GLBModel({ path }: { path: string }) {
  const { scene } = useGLTF(path);
  return <primitive object={scene} />;
}

const KIND_SETTINGS: Record<
  ModelKind,
  { scale: number; z: number; y: number }
> = {
  pipe: { scale: 1.3, z: 5.4, y: 0.05 },
  fitting: { scale: 1.7, z: 5.2, y: 0 },
  manifold: { scale: 0.82, z: 6.8, y: 0.25 },
  valve: { scale: 1.5, z: 5.2, y: 0.05 },
};

interface ProductModelViewerProps {
  kind: ModelKind;
  /** Путь к GLB-модели в /public/models (если есть). */
  modelPath?: string;
}

/** Интерактивный просмотрщик модели изделия для страниц каталога. */
export default function ProductModelViewer({
  kind,
  modelPath,
}: ProductModelViewerProps) {
  const reduced = useReducedMotion();
  const freeze = useSceneFreeze();
  const paused = reduced || freeze;
  const s = KIND_SETTINGS[kind];

  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0, s.y + 0.5, s.z], fov: 40 }}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
    >
      <Suspense fallback={null}>
        <SceneLights />
        <group scale={s.scale} position={[0, s.y, 0]}>
          {modelPath ? (
            <GLBModel path={modelPath} />
          ) : (
            <ProceduralModel kind={kind} />
          )}
        </group>
        <ContactShadows
          position={[0, -1.5, 0]}
          opacity={0.5}
          scale={11}
          blur={2.7}
          far={3.4}
          color="#000000"
        />
      </Suspense>
      <OrbitControls
        enabled={!paused}
        enableZoom={false}
        enablePan={false}
        autoRotate={!paused}
        autoRotateSpeed={0.85}
        minPolarAngle={Math.PI * 0.22}
        maxPolarAngle={Math.PI * 0.62}
      />
    </Canvas>
  );
}
