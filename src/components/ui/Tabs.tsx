"use client";

import { cn } from "@/lib/cn";

export interface TabItem {
  value: string;
  label: string;
  count?: number;
}

interface TabsProps {
  items: TabItem[];
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
}

/** Горизонтальный набор технических вкладок (управляемый). */
export function Tabs({ items, value, onValueChange, className }: TabsProps) {
  return (
    <div
      role="tablist"
      className={cn(
        "flex flex-wrap gap-1.5 border-b border-steel/12",
        className,
      )}
    >
      {items.map((item) => {
        const active = item.value === value;
        return (
          <button
            key={item.value}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onValueChange(item.value)}
            className={cn(
              "relative -mb-px inline-flex items-center gap-2 border-b-2 px-4 py-3",
              "font-mono text-[0.7rem] uppercase tracking-[0.13em] transition-colors duration-200",
              active
                ? "border-cyan text-silver"
                : "border-transparent text-steel hover:text-silver",
            )}
          >
            {item.label}
            {typeof item.count === "number" && (
              <span
                className={cn(
                  "rounded-none px-1.5 py-0.5 text-[0.6rem]",
                  active ? "bg-cyan/15 text-cyan" : "bg-steel/10 text-steel",
                )}
              >
                {item.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
