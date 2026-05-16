"use client";

import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { CornerBrackets } from "@/components/ui/GlassPanel";

interface FloatingTechCardProps {
  label: string;
  value: string;
  unit?: string;
  icon?: React.ReactNode;
  className?: string;
}

/** Небольшая «парящая» техническая карточка-показатель. */
export function FloatingTechCard({
  label,
  value,
  unit,
  icon,
  className,
}: FloatingTechCardProps) {
  const reduced = useReducedMotion();

  return (
    <div
      className={cn(
        "glass relative px-4 py-3",
        !reduced && "anim-float",
        className,
      )}
    >
      <CornerBrackets size="h-2 w-2" />
      <div className="flex items-center gap-3">
        {icon && <span className="text-cyan">{icon}</span>}
        <div>
          <div className="font-mono text-[0.56rem] uppercase tracking-[0.16em] text-steel">
            {label}
          </div>
          <div className="text-lg font-semibold leading-tight text-silver">
            {value}
            {unit && <span className="ml-1 text-sm text-cyan">{unit}</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
