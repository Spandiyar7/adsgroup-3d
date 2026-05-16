"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

interface SectionRevealProps {
  children: React.ReactNode;
  className?: string;
  /** Задержка появления, сек. */
  delay?: number;
  /** Смещение по Y, px. */
  y?: number;
  as?: "div" | "section" | "li" | "article";
}

const EASE = [0.16, 1, 0.3, 1] as const;

/** Появление блока при попадании во вьюпорт. */
export function SectionReveal({
  children,
  className,
  delay = 0,
  y = 28,
  as = "div",
}: SectionRevealProps) {
  const reduced = useReducedMotion();

  const MotionTag =
    as === "section"
      ? motion.section
      : as === "li"
        ? motion.li
        : as === "article"
          ? motion.article
          : motion.div;

  if (reduced) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </MotionTag>
  );
}
