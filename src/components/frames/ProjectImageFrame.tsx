"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { CornerBrackets } from "@/components/ui/GlassPanel";

interface ProjectImageFrameProps {
  src?: string;
  alt: string;
  className?: string;
  /** Технический индекс объекта, например «04». */
  index?: string;
  sizes?: string;
}

/** Рамка фото объекта: фото при наличии, иначе архитектурный плейсхолдер. */
export function ProjectImageFrame({
  src,
  alt,
  className,
  index,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: ProjectImageFrameProps) {
  const [errored, setErrored] = useState(false);
  const showImage = Boolean(src) && !errored;

  return (
    <div
      className={cn(
        "group relative overflow-hidden border border-steel/12 bg-navy",
        className,
      )}
    >
      {showImage ? (
        <Image
          src={src as string}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-[900ms] group-hover:scale-[1.06]"
          onError={() => setErrored(true)}
        />
      ) : (
        <div className="absolute inset-0 blueprint">
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_30%,var(--color-ink))]" />
          {/* архитектурный силуэт */}
          <svg
            viewBox="0 0 320 200"
            preserveAspectRatio="xMidYMax meet"
            className="absolute inset-x-0 bottom-0 h-2/3 w-full text-steel/30"
          >
            <g fill="none" stroke="currentColor" strokeWidth="1.3">
              <rect x="40" y="70" width="58" height="130" />
              <rect x="110" y="34" width="74" height="166" />
              <rect x="196" y="92" width="48" height="108" />
              <rect x="252" y="58" width="40" height="142" />
              <path
                d="M118 50h14M118 66h14M118 82h14M118 98h14M118 114h14M150 50h14M150 66h14M150 82h14M150 98h14M150 114h14"
                className="text-cyan/40"
                stroke="currentColor"
              />
              <path d="M48 86h42M48 104h42M48 122h42M48 140h42M48 158h42" />
            </g>
          </svg>
        </div>
      )}

      <CornerBrackets className="border-cyan/40" />
      {index && (
        <span className="pointer-events-none absolute left-3 top-3 z-10 font-mono text-[0.62rem] tracking-[0.16em] text-cyan/80">
          {index}
        </span>
      )}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
    </div>
  );
}
