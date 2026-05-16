import { cn } from "@/lib/cn";
import { CornerBrackets } from "@/components/ui/GlassPanel";

interface IndustrialGlassFrameProps {
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
  /** Моноширинная подпись в верхней панели. */
  label?: string;
  /** Подпись справа в верхней панели. */
  meta?: string;
  /** Бегущая линия-сканер. */
  scanline?: boolean;
}

/** Универсальная стеклянная техническая рамка с верхней панелью-«считывателем». */
export function IndustrialGlassFrame({
  children,
  className,
  contentClassName,
  label,
  meta,
  scanline = false,
}: IndustrialGlassFrameProps) {
  return (
    <div className={cn("glass relative", className)}>
      <CornerBrackets />

      {(label || meta) && (
        <div className="flex items-center justify-between border-b border-steel/10 px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan/70" />
              <span className="h-1.5 w-1.5 rounded-full bg-steel/30" />
              <span className="h-1.5 w-1.5 rounded-full bg-steel/30" />
            </span>
            {label && (
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-steel">
                {label}
              </span>
            )}
          </div>
          {meta && (
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-steel/55">
              {meta}
            </span>
          )}
        </div>
      )}

      <div className={cn("relative overflow-hidden", contentClassName)}>
        {scanline && (
          <div className="anim-spin-slow pointer-events-none absolute -inset-1/4 bg-[conic-gradient(from_0deg,transparent_70%,color-mix(in_srgb,var(--color-cyan)_12%,transparent))]" />
        )}
        <div className="relative">{children}</div>
      </div>
    </div>
  );
}
