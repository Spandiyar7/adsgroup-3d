"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useQaStore } from "@/lib/qa";

let lenisInstance: Lenis | null = null;

/** Текущий экземпляр Lenis (если плавный скролл включён). */
export function getLenis(): Lenis | null {
  return lenisInstance;
}

/**
 * Провайдер плавного скролла.
 * Инициализирует Lenis + GSAP ScrollTrigger.
 * Отключает Lenis при системной настройке reduced-motion и в QA-режиме.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    // Считываем QA-параметры из URL до инициализации скролла.
    useQaStore.getState().sync();
    const { motionOff } = useQaStore.getState();

    gsap.registerPlugin(ScrollTrigger);

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (motionOff || prefersReduced) {
      // Нативный скролл без Lenis.
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
    });
    lenisInstance = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);

  // Сброс позиции скролла при переходе между страницами.
  useEffect(() => {
    if (lenisInstance) {
      lenisInstance.scrollTo(0, { immediate: true });
    } else if (typeof window !== "undefined") {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return children;
}
