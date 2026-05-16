"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/useReducedMotion";

interface TechnicalLineRevealProps {
  className?: string;
  /** Подпись слева от линии (моноширинная). */
  label?: string;
}

/** Тонкая техническая линия-разделитель, «прочерчивается» при появлении. */
export function TechnicalLineReveal({
  className,
  label,
}: TechnicalLineRevealProps) {
  const reduced = useReducedMotion();

  return (
    <div className={cn("flex items-center gap-3", className)}>
      {label && (
        <span className="shrink-0 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-steel">
          {label}
        </span>
      )}
      <div className="relative h-px flex-1 overflow-hidden bg-steel/12">
        <motion.div
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-cyan/0 via-cyan to-cyan/0"
          initial={reduced ? { width: "100%" } : { width: "0%" }}
          whileInView={{ width: "100%" }}
          viewport={{ once: true, amount: 1 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
      <span className="h-1.5 w-1.5 shrink-0 rotate-45 border border-cyan/60" />
    </div>
  );
}
