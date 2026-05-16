"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

interface CalloutDef {
  id: string;
  label: string;
  sub: string;
}

const CALLOUTS: CalloutDef[] = [
  { id: "pex", label: "PEX-a", sub: "сшитый полиэтилен" },
  { id: "evoh", label: "EVOH-барьер", sub: "защита от кислорода" },
  { id: "opp", label: "OP PPSU", sub: "система фитингов" },
  { id: "manifold", label: "Коллектор", sub: "нержавеющая сталь" },
  { id: "valve", label: "Краны IVANCI", sub: "запорная арматура" },
];

const EASE = [0.16, 1, 0.3, 1] as const;

/** HTML-выноски поверх 3D-сцены — техническая аннотация как в CAD. */
export function TechnicalCallouts() {
  const reduced = useReducedMotion();

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute right-4 top-1/2 z-10 hidden -translate-y-1/2 flex-col gap-3.5 lg:right-8 lg:flex"
    >
      {CALLOUTS.map((def, i) => (
        <motion.div
          key={def.id}
          className="flex items-center gap-2.5"
          initial={reduced ? false : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 1 + i * 0.16, ease: EASE }}
        >
          <span className="h-2 w-2 shrink-0 rotate-45 border border-cyan/80 bg-cyan/20" />
          <span className="h-px w-10 shrink-0 bg-gradient-to-r from-cyan/0 to-cyan/70" />
          <span className="glass flex w-[148px] flex-col px-2.5 py-1.5">
            <span className="font-mono text-[0.66rem] uppercase tracking-[0.13em] text-silver">
              {def.label}
            </span>
            <span className="text-[0.62rem] text-steel">{def.sub}</span>
          </span>
        </motion.div>
      ))}
    </div>
  );
}
