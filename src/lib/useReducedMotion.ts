"use client";

import { useSyncExternalStore } from "react";
import { useQaStore } from "@/lib/qa";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(callback: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

/** Системная настройка «уменьшить движение». */
function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}

/**
 * true — анимации интерфейса нужно отключить.
 * Учитывает системную настройку и QA-режим (?motion=off, ?qa=1).
 */
export function useReducedMotion(): boolean {
  const prefersReduced = usePrefersReducedMotion();
  const motionOff = useQaStore((s) => s.motionOff);
  return prefersReduced || motionOff;
}

/** true — 3D-сцену нужно заморозить в стоп-кадре (?scene=freeze, ?qa=1). */
export function useSceneFreeze(): boolean {
  return useQaStore((s) => s.freeze);
}
