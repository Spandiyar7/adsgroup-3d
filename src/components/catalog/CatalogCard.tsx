"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import type { Category } from "@/types/catalog";
import { whatsappProductLink } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";
import { DepthCard } from "@/components/motion/DepthCard";
import { ProductImageFrame } from "@/components/frames/ProductImageFrame";

interface CatalogCardProps {
  category: Category;
  index?: number;
}

/** Карточка категории каталога с тех-рамкой и наклоном по курсору. */
export function CatalogCard({ category, index }: CatalogCardProps) {
  return (
    <DepthCard intensity={5} className="h-full">
      <article className="glass group relative flex h-full flex-col">
        {/* CAD-уголки */}
        <span className="pointer-events-none absolute left-0 top-0 z-10 h-3 w-3 border-l border-t border-cyan/0 transition-colors duration-300 group-hover:border-cyan/70" />
        <span className="pointer-events-none absolute bottom-0 right-0 z-10 h-3 w-3 border-b border-r border-cyan/0 transition-colors duration-300 group-hover:border-cyan/70" />

        <ProductImageFrame
          src={category.image}
          alt={category.title}
          kind={category.modelKind}
          className="aspect-[4/3] w-full border-0 border-b border-steel/10"
        />

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-cyan">
              {category.groupLabel}
            </span>
            {typeof index === "number" && (
              <span className="font-mono text-[0.62rem] text-steel/60">
                {String(index + 1).padStart(2, "0")}
              </span>
            )}
          </div>

          <h3 className="mt-2.5 text-[1.05rem] font-semibold leading-snug tracking-tight text-silver">
            <Link
              href={`/catalog/${category.slug}`}
              className="transition-colors before:absolute before:inset-0 before:z-[5] hover:text-cyan"
            >
              {category.title}
            </Link>
          </h3>

          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-steel">
            {category.description}
          </p>

          <div className="mt-auto flex items-center justify-between gap-3 border-t border-steel/10 pt-4">
            <span className="inline-flex items-center gap-1.5 text-sm text-silver transition-colors group-hover:text-cyan">
              Подробнее
              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </span>
            <a
              href={whatsappProductLink(category.title)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Оставить заявку: ${category.title}`}
              className={cn(
                "relative z-10 flex h-9 w-9 items-center justify-center",
                "border border-steel/15 text-steel transition-colors",
                "hover:border-cyan hover:text-cyan",
              )}
            >
              <MessageCircle size={15} />
            </a>
          </div>
        </div>
      </article>
    </DepthCard>
  );
}
