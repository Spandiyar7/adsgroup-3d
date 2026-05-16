"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, SearchX } from "lucide-react";
import type { Category, CatalogGroup } from "@/types/catalog";
import { cn } from "@/lib/cn";
import { CatalogFilters } from "./CatalogFilters";
import { CatalogCard } from "./CatalogCard";
import { SectionReveal } from "@/components/motion/SectionReveal";

type SortMode = "default" | "az" | "za";

interface CatalogGridProps {
  categories: Category[];
}

/** Каталог с поиском, фильтрами и сортировкой. */
export function CatalogGrid({ categories }: CatalogGridProps) {
  const [search, setSearch] = useState("");
  const [group, setGroup] = useState<CatalogGroup | "all">("all");
  const [brand, setBrand] = useState("all");
  const [system, setSystem] = useState("all");
  const [sort, setSort] = useState<SortMode>("default");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const activeCount =
    (group !== "all" ? 1 : 0) +
    (brand !== "all" ? 1 : 0) +
    (system !== "all" ? 1 : 0) +
    (search.trim() ? 1 : 0);

  const filtered = useMemo(() => {
    let list = categories.filter((c) => {
      if (group !== "all" && c.group !== group) return false;
      if (brand !== "all" && c.brand !== brand) return false;
      if (system !== "all" && !c.system.includes(system)) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        const haystack = `${c.title} ${c.description} ${c.brand}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
    if (sort === "az") {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title, "ru"));
    } else if (sort === "za") {
      list = [...list].sort((a, b) => b.title.localeCompare(a.title, "ru"));
    }
    return list;
  }, [categories, group, brand, system, search, sort]);

  function reset() {
    setSearch("");
    setGroup("all");
    setBrand("all");
    setSystem("all");
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[270px_1fr]">
      <aside className={cn("lg:block", filtersOpen ? "block" : "hidden")}>
        <div className="glass p-5 lg:sticky lg:top-28">
          <CatalogFilters
            search={search}
            onSearch={setSearch}
            group={group}
            onGroup={setGroup}
            brand={brand}
            onBrand={setBrand}
            system={system}
            onSystem={setSystem}
            onReset={reset}
            activeCount={activeCount}
          />
        </div>
      </aside>

      <div>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-steel">
            Найдено категорий:{" "}
            <span className="font-medium text-silver">{filtered.length}</span>
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setFiltersOpen((o) => !o)}
              className="inline-flex h-10 items-center gap-2 border border-steel/15 px-3.5 text-xs text-silver transition-colors hover:border-cyan lg:hidden"
            >
              <SlidersHorizontal size={14} />
              Фильтры
              {activeCount > 0 && (
                <span className="text-cyan">({activeCount})</span>
              )}
            </button>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortMode)}
              aria-label="Сортировка"
              className="h-10 rounded-none border border-steel/15 bg-panel/50 px-3 text-xs text-silver outline-none focus:border-cyan"
            >
              <option value="default">По каталогу</option>
              <option value="az">Название: А–Я</option>
              <option value="za">Название: Я–А</option>
            </select>
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((category, i) => (
              <SectionReveal key={category.id} delay={(i % 9) * 0.05}>
                <CatalogCard
                  category={category}
                  index={categories.indexOf(category)}
                />
              </SectionReveal>
            ))}
          </div>
        ) : (
          <div className="glass flex flex-col items-center gap-4 px-6 py-20 text-center">
            <SearchX size={32} className="text-steel/60" />
            <div>
              <p className="text-silver">Ничего не найдено</p>
              <p className="mt-1 text-sm text-steel">
                Измените параметры поиска или сбросьте фильтры.
              </p>
            </div>
            <button
              type="button"
              onClick={reset}
              className="border border-steel/20 px-5 py-2.5 text-sm text-silver transition-colors hover:border-cyan hover:text-cyan"
            >
              Сбросить фильтры
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
