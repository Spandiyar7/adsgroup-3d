"use client";

import { FileText } from "lucide-react";
import { cn } from "@/lib/cn";

interface TechnicalDocumentFrameProps {
  kindLabel: string;
  available: boolean;
  className?: string;
}

/** Визуальная рамка документа с анимированной технической обводкой. */
export function TechnicalDocumentFrame({
  kindLabel,
  available,
  className,
}: TechnicalDocumentFrameProps) {
  return (
    <div
      className={cn(
        "relative flex aspect-[4/3] items-center justify-center overflow-hidden border border-steel/12 bg-graphite",
        className,
      )}
    >
      <div className="absolute inset-0 blueprint-fine opacity-70" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,var(--color-ink))]" />

      {/* анимированная техническая обводка */}
      <div className="pointer-events-none absolute inset-2 overflow-hidden border border-steel/10">
        <div className="shimmer-line absolute -inset-y-2 left-0 w-1/4 bg-gradient-to-r from-transparent via-cyan/15 to-transparent" />
      </div>

      <div className="relative flex flex-col items-center gap-3">
        <div className="relative flex h-16 w-16 items-center justify-center border border-steel/15 bg-panel/70">
          <FileText size={26} className="text-cyan" strokeWidth={1.6} />
          <span className="absolute -left-px -top-px h-2 w-2 border-l border-t border-cyan/60" />
          <span className="absolute -bottom-px -right-px h-2 w-2 border-b border-r border-cyan/60" />
        </div>
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-steel">
          {kindLabel}
        </span>
        <span
          className={cn(
            "font-mono text-[0.56rem] uppercase tracking-[0.14em]",
            available ? "text-success" : "text-warning/80",
          )}
        >
          {available ? "PDF · доступен" : "PDF · по запросу"}
        </span>
      </div>
    </div>
  );
}
