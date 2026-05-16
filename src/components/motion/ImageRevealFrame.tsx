"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/useReducedMotion";

interface ImageRevealFrameProps {
  children: React.ReactNode;
  className?: string;
}

/** Раскрытие контента «шторкой» при появлении во вьюпорте. */
export function ImageRevealFrame({ children, className }: ImageRevealFrameProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={cn("relative overflow-hidden", className)}>{children}</div>;
  }

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <motion.div
        initial={{ scale: 1.12, opacity: 0.4 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
      {/* шторка раскрытия */}
      <motion.div
        aria-hidden
        className="absolute inset-0 z-10 origin-right bg-graphite"
        initial={{ scaleX: 1 }}
        whileInView={{ scaleX: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: [0.85, 0, 0.15, 1] }}
      />
    </div>
  );
}
