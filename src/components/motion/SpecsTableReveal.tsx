"use client";

import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** Вариант анимации одной строки характеристик. */
export const specRowVariants: Variants = {
  hidden: { opacity: 0, x: -14 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

interface SpecsTableRevealProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Контейнер для каскадного появления строк.
 * Дочерние элементы должны использовать `variants={specRowVariants}`.
 */
export function SpecsTableReveal({ children, className }: SpecsTableRevealProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={{ show: { transition: { staggerChildren: 0.08 } } }}
    >
      {children}
    </motion.div>
  );
}
