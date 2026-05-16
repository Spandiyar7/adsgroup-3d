"use client";

import { Search, RotateCcw } from "lucide-react";
import {
  catalogGroups,
  catalogBrands,
  catalogSystems,
} from "@/data/catalog";
import type { CatalogGroup } from "@/types/catalog";
import { cn } from "@/lib/cn";

function Pill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-none border px-3 py-1.5 text-xs transition-colors",
        active
          ? "border-cyan bg-cyan/12 text-cyan"
          : "border-steel/15 text-steel hover:border-steel/35 hover:text-silver",
      )}
    >
      {children}
    </button>
  );
}

function FilterGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2.5">
      <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-steel/70">
        {title}
      </span>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

interface CatalogFiltersProps {
  search: string;
  onSearch: (value: string) => void;
  group: CatalogGroup | "all";
  onGroup: (value: CatalogGroup | "all") => void;
  brand: string;
  onBrand: (value: string) => void;
  system: string;
  onSystem: (value: string) => void;
  onReset: () => void;
  activeCount: number;
}

/** Панель фильтров каталога: поиск + тип, бренд, система. */
export function CatalogFilters({
  search,
  onSearch,
  group,
  onGroup,
  brand,
  onBrand,
  system,
  onSystem,
  onReset,
  activeCount,
}: CatalogFiltersProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="relative">
        <Search
          size={15}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-steel"
        />
        <input
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Поиск по каталогу"
          className="w-full rounded-none border border-steel/15 bg-panel/50 py-2.5 pl-9 pr-3 text-sm text-silver outline-none transition-colors placeholder:text-steel/45 focus:border-cyan"
        />
      </div>

      <FilterGroup title="Тип">
        <Pill active={group === "all"} onClick={() => onGroup("all")}>
          Все
        </Pill>
        {catalogGroups.map((g) => (
          <Pill
            key={g.value}
            active={group === g.value}
            onClick={() => onGroup(g.value)}
          >
            {g.label}
          </Pill>
        ))}
      </FilterGroup>

      <FilterGroup title="Бренд">
        <Pill active={brand === "all"} onClick={() => onBrand("all")}>
          Все
        </Pill>
        {catalogBrands.map((b) => (
          <Pill key={b} active={brand === b} onClick={() => onBrand(b)}>
            {b}
          </Pill>
        ))}
      </FilterGroup>

      <FilterGroup title="Система">
        <Pill active={system === "all"} onClick={() => onSystem("all")}>
          Все
        </Pill>
        {catalogSystems.map((s) => (
          <Pill key={s} active={system === s} onClick={() => onSystem(s)}>
            {s}
          </Pill>
        ))}
      </FilterGroup>

      {activeCount > 0 && (
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 self-start text-xs text-steel transition-colors hover:text-cyan"
        >
          <RotateCcw size={13} />
          Сбросить фильтры ({activeCount})
        </button>
      )}
    </div>
  );
}
