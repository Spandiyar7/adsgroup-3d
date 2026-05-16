"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { CornerBrackets } from "@/components/ui/GlassPanel";

interface CertificateFrameProps {
  src?: string;
  title: string;
  className?: string;
}

/** Рамка сертификата: скан при наличии, иначе технический плейсхолдер документа. */
export function CertificateFrame({ src, title, className }: CertificateFrameProps) {
  const [errored, setErrored] = useState(false);
  const showImage = Boolean(src) && !errored;

  return (
    <div
      className={cn(
        "group relative aspect-[3/4] overflow-hidden border border-steel/12 bg-graphite",
        className,
      )}
    >
      {showImage ? (
        <Image
          src={src as string}
          alt={title}
          fill
          sizes="(max-width: 768px) 50vw, 20vw"
          className="object-cover"
          onError={() => setErrored(true)}
        />
      ) : (
        <div className="absolute inset-0 blueprint-fine">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,transparent_35%,var(--color-ink))]" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-5">
            <svg viewBox="0 0 80 100" className="h-20 text-steel/45">
              <g fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M14 6h38l14 14v74H14z" />
                <path d="M52 6v14h14" />
                <path d="M22 40h36M22 50h36M22 60h24" className="text-steel/35" stroke="currentColor" />
                <circle cx="52" cy="74" r="9" className="text-cyan/70" stroke="currentColor" />
                <path d="M48 84l-3 8 7-4 7 4-3-8" className="text-cyan/70" stroke="currentColor" />
              </g>
            </svg>
            <span className="text-center font-mono text-[0.58rem] uppercase tracking-[0.16em] text-steel/55">
              Документ
            </span>
          </div>
        </div>
      )}
      <CornerBrackets />
    </div>
  );
}
