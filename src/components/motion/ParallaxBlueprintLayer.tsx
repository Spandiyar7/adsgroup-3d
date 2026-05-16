"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/useReducedMotion";

interface ParallaxBlueprintLayerProps {
  className?: string;
  /** Класс сетки: blueprint | blueprint-fine. */
  variant?: "blueprint" | "blueprint-fine";
}

/** Фоновый слой чертёжной сетки с лёгким параллаксом по скроллу. */
export function ParallaxBlueprintLayer({
  className,
  variant = "blueprint",
}: ParallaxBlueprintLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <motion.div
        className={cn("absolute -inset-[18%]", variant)}
        style={reduced ? undefined : { y }}
      />
      {/* радиальное затухание сетки к краям */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,var(--color-ink)_92%)]" />
    </div>
  );
}
