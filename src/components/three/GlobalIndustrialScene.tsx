"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import { SceneFallback } from "./SceneFallback";

const GlobalSceneCanvas = dynamic(() => import("./GlobalSceneCanvas"), {
  ssr: false,
  loading: () => null,
});

let webglCache: boolean | null = null;
function detectWebGL(): boolean {
  if (webglCache !== null) return webglCache;
  try {
    const canvas = document.createElement("canvas");
    webglCache = Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl")),
    );
  } catch {
    webglCache = false;
  }
  return webglCache;
}
const subscribeNoop = () => () => {};

/**
 * Глобальная 3D-сцена главной страницы — единый canvas, закреплённый
 * за контентом. Камера ведётся скроллом через 8 стадий.
 */
export function GlobalIndustrialScene() {
  const webgl = useSyncExternalStore(subscribeNoop, detectWebGL, () => true);

  return (
    <div className="pointer-events-none fixed inset-0">
      {webgl ? <GlobalSceneCanvas /> : <SceneFallback />}
    </div>
  );
}
