"use client";

import { createContext, useContext, useEffect, useState } from "react";

/**
 * Глобальное состояние скролла и указателя.
 * Читается в 3D-сцене внутри useFrame без ре-рендеров React.
 */
export const scrollState = {
  /** Прогресс скролла страницы 0..1. */
  progress: 0,
  /** Скорость скролла (дельта прогресса за кадр). */
  velocity: 0,
  /** Нормализованная позиция курсора -1..1. */
  pointerX: 0,
  pointerY: 0,
};

export interface ScrollStage {
  id: string;
  index: string;
  name: string;
}

/** Стадии scroll-сценария главной страницы. */
export const STAGES: ScrollStage[] = [
  { id: "hero", index: "01", name: "Инженерная система" },
  { id: "stats", index: "02", name: "Показатели" },
  { id: "catalog", index: "03", name: "Каталог продукции" },
  { id: "systems", index: "04", name: "Инженерные сети" },
  { id: "technology", index: "05", name: "Технология PEX-a" },
  { id: "projects", index: "06", name: "Объекты" },
  { id: "docs", index: "07", name: "Документация" },
  { id: "contact", index: "08", name: "Заявка и контакты" },
];

const StageContext = createContext(0);

/** Индекс активной стадии скролла (0..7). */
export function useStageIndex(): number {
  return useContext(StageContext);
}

/** Провайдер: отслеживает скролл и курсор, вычисляет активную стадию. */
export function ScrollProgressProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    let raf = 0;
    let last = 0;

    const update = () => {
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      scrollState.velocity = progress - last;
      last = progress;
      scrollState.progress = progress;
      const idx = Math.min(
        STAGES.length - 1,
        Math.floor(progress * STAGES.length),
      );
      setStage((current) => (current === idx ? current : idx));
      raf = 0;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onPointer = (e: PointerEvent) => {
      scrollState.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      scrollState.pointerY = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onPointer);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <StageContext.Provider value={stage}>{children}</StageContext.Provider>
  );
}
