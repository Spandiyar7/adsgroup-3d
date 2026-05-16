"use client";

import { motion } from "framer-motion";
import type { CategorySpec } from "@/types/catalog";
import {
  SpecsTableReveal,
  specRowVariants,
} from "@/components/motion/SpecsTableReveal";

interface SpecsTableProps {
  specs: CategorySpec[];
}

/** Таблица технических характеристик с каскадным появлением строк. */
export function SpecsTable({ specs }: SpecsTableProps) {
  return (
    <SpecsTableReveal className="flex flex-col">
      {specs.map((spec, i) => (
        <motion.div
          key={`${spec.label}-${i}`}
          variants={specRowVariants}
          className="flex items-baseline justify-between gap-5 border-b border-steel/10 py-3.5"
        >
          <span className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-steel">
            {spec.label}
          </span>
          <span className="text-right text-sm font-medium text-silver">
            {spec.value}
          </span>
        </motion.div>
      ))}
    </SpecsTableReveal>
  );
}
