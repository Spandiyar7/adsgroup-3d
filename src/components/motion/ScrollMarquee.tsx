"use client";

import { cn } from "@/lib/cn";

interface ScrollMarqueeProps {
  items: string[];
  className?: string;
  /** Разделитель между элементами. */
  separator?: React.ReactNode;
}

/** Бесконечная горизонтальная лента (CSS-анимация, замирает в QA-режиме). */
export function ScrollMarquee({
  items,
  className,
  separator,
}: ScrollMarqueeProps) {
  const sep = separator ?? (
    <span className="mx-6 inline-block h-1.5 w-1.5 rotate-45 border border-cyan/60" />
  );

  const track = (
    <div className="flex shrink-0 items-center">
      {items.map((item, i) => (
        <span key={i} className="flex items-center">
          <span className="font-mono text-[0.78rem] uppercase tracking-[0.2em] text-steel">
            {item}
          </span>
          {sep}
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={cn(
        "relative flex overflow-hidden border-y border-steel/10 py-4",
        className,
      )}
    >
      <div className="anim-marquee flex min-w-max">
        {track}
        {track}
      </div>
      {/* затухание по краям */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink to-transparent" />
    </div>
  );
}
