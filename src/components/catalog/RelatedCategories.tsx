import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Category } from "@/types/catalog";

interface RelatedCategoriesProps {
  categories: Category[];
}

/** Блок «Смежные категории» на странице категории. */
export function RelatedCategories({ categories }: RelatedCategoriesProps) {
  if (categories.length === 0) return null;

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {categories.map((category) => (
        <Link
          key={category.id}
          href={`/catalog/${category.slug}`}
          className="glass group flex flex-col gap-3 p-5 transition-colors hover:border-cyan/40"
        >
          <div className="flex items-start justify-between">
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-cyan">
              {category.groupLabel}
            </span>
            <ArrowUpRight
              size={16}
              className="text-steel transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan"
            />
          </div>
          <span className="text-sm font-medium leading-snug text-silver group-hover:text-cyan">
            {category.shortTitle}
          </span>
        </Link>
      ))}
    </div>
  );
}
