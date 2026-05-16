"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

interface AnimatedCounterProps {
  value: number;
  /** Текст до числа. */
  prefix?: string;
  /** Текст после числа. */
  suffix?: string;
  className?: string;
  /** Длительность анимации, сек. */
  duration?: number;
}

/** Счётчик, который отсчитывает значение при появлении во вьюпорте. */
export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  className,
  duration = 1.9,
}: AnimatedCounterProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [animated, setAnimated] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setAnimated(v),
    });
    return () => controls.stop();
  }, [inView, value, duration, reduced]);

  const display = reduced ? value : animated;

  return (
    <span ref={ref} className={className}>
      {prefix}
      {Math.round(display).toLocaleString("ru-RU")}
      {suffix}
    </span>
  );
}
