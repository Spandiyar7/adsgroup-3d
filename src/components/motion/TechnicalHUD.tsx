"use client";

import { STAGES, useStageIndex } from "./ScrollProgressProvider";
import { cn } from "@/lib/cn";

/** Фиксированный технический HUD: активная стадия scroll-сценария. */
export function TechnicalHUD() {
  const index = useStageIndex();
  const stage = STAGES[index] ?? STAGES[0];

  return (
    <div className="pointer-events-none fixed bottom-5 left-5 z-30 hidden select-none md:block">
      <div className="glass flex items-center gap-3 px-3.5 py-2.5">
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-cyan">
          Стадия {stage.index}
        </span>
        <span className="h-3 w-px bg-steel/20" />
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-steel">
          {stage.name}
        </span>
      </div>
      <div className="mt-1.5 flex gap-1">
        {STAGES.map((s, i) => (
          <span
            key={s.id}
            className={cn(
              "h-0.5 w-5 transition-colors duration-500",
              i <= index ? "bg-cyan" : "bg-steel/20",
            )}
          />
        ))}
      </div>
    </div>
  );
}
