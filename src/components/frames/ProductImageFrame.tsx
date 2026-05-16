"use client";

import Image from "next/image";
import { useState } from "react";
import type { ModelKind } from "@/types/catalog";
import { cn } from "@/lib/cn";
import { CornerBrackets } from "@/components/ui/GlassPanel";

const kindLabel: Record<ModelKind, string> = {
  pipe: "Труба",
  fitting: "Фитинг",
  manifold: "Коллектор",
  valve: "Арматура",
};

/** Линейная CAD-схема изделия для плейсхолдера. */
function Schematic({ kind }: { kind: ModelKind }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg viewBox="0 0 200 120" className="h-full w-full text-steel/45">
      {kind === "pipe" && (
        <g {...common}>
          <circle cx="44" cy="60" r="26" />
          <circle cx="44" cy="60" r="17" />
          <circle cx="44" cy="60" r="9" className="text-cyan/70" stroke="currentColor" />
          <rect x="86" y="46" width="92" height="28" rx="4" />
          <line x1="86" y1="40" x2="178" y2="40" className="text-cyan/60" stroke="currentColor" />
          <line x1="86" y1="36" x2="86" y2="44" />
          <line x1="178" y1="36" x2="178" y2="44" />
        </g>
      )}
      {kind === "fitting" && (
        <g {...common}>
          <rect x="58" y="48" width="84" height="24" rx="5" />
          <rect x="88" y="20" width="24" height="30" rx="4" />
          <line x1="58" y1="60" x2="40" y2="60" />
          <line x1="142" y1="60" x2="160" y2="60" />
          <circle cx="100" cy="60" r="5" className="text-cyan/70" stroke="currentColor" />
          <path d="M70 48v24M130 48v24" />
        </g>
      )}
      {kind === "manifold" && (
        <g {...common}>
          <rect x="30" y="42" width="140" height="20" rx="6" />
          <path d="M52 62v22M86 62v22M120 62v22M154 62v22" />
          <circle cx="52" cy="90" r="6" />
          <circle cx="86" cy="90" r="6" />
          <circle cx="120" cy="90" r="6" className="text-cyan/70" stroke="currentColor" />
          <circle cx="154" cy="90" r="6" />
          <line x1="30" y1="52" x2="16" y2="52" />
        </g>
      )}
      {kind === "valve" && (
        <g {...common}>
          <circle cx="100" cy="64" r="22" />
          <rect x="40" y="56" width="22" height="16" rx="3" />
          <rect x="138" y="56" width="22" height="16" rx="3" />
          <line x1="62" y1="64" x2="78" y2="64" />
          <line x1="122" y1="64" x2="138" y2="64" />
          <path d="M100 42V20M88 24h24" className="text-copper/80" stroke="currentColor" />
          <circle cx="100" cy="64" r="7" className="text-cyan/70" stroke="currentColor" />
        </g>
      )}
    </svg>
  );
}

interface ProductImageFrameProps {
  src?: string;
  alt: string;
  kind?: ModelKind;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

/** Рамка изображения товара: фото при наличии, иначе техническая схема. */
export function ProductImageFrame({
  src,
  alt,
  kind = "fitting",
  className,
  priority,
  sizes = "(max-width: 768px) 100vw, 33vw",
}: ProductImageFrameProps) {
  const [errored, setErrored] = useState(false);
  const showImage = Boolean(src) && !errored;

  return (
    <div
      className={cn(
        "group relative overflow-hidden border border-steel/12 bg-graphite",
        className,
      )}
    >
      {showImage ? (
        <Image
          src={src as string}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-[900ms] group-hover:scale-[1.06]"
          onError={() => setErrored(true)}
        />
      ) : (
        <div className="absolute inset-0 blueprint-fine">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,transparent_30%,var(--color-ink)_95%)]" />
          <div className="absolute inset-0 flex items-center justify-center p-8">
            <div className="w-3/5 max-w-[220px]">
              <Schematic kind={kind} />
            </div>
          </div>
        </div>
      )}

      {/* техническая обводка и подписи */}
      <CornerBrackets />
      <span className="pointer-events-none absolute left-3 top-3 z-10 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-steel/80">
        {kindLabel[kind]}
      </span>
      <span className="pointer-events-none absolute bottom-3 right-3 z-10 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-steel/45">
        ADS · OP
      </span>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </div>
  );
}
