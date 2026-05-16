"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import {
  Check,
  ChevronRight,
  MessageCircle,
  Mail,
  Layers,
} from "lucide-react";
import type { Category } from "@/types/catalog";
import type { TechDoc } from "@/types/document";
import { whatsappProductLink } from "@/lib/whatsapp";
import { mailtoProduct } from "@/lib/mailto";
import { CTAButton } from "@/components/ui/CTAButton";
import { Badge } from "@/components/ui/Badge";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { TechnicalLineReveal } from "@/components/motion/TechnicalLineReveal";
import { IndustrialGlassFrame } from "@/components/frames/IndustrialGlassFrame";
import { SpecsTable } from "./SpecsTable";
import { RelatedCategories } from "./RelatedCategories";
import { DocumentCard } from "@/components/docs/DocumentCard";

const ProductModelViewer = dynamic(
  () => import("@/components/three/ProductModelViewer"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full items-center justify-center">
        <span className="anim-pulse-soft font-mono text-xs uppercase tracking-[0.16em] text-steel/60">
          Загрузка 3D-модели
        </span>
      </div>
    ),
  },
);

interface CategoryDetailProps {
  category: Category;
  related: Category[];
  docs: TechDoc[];
}

/** Полное содержимое страницы категории каталога. */
export function CategoryDetail({ category, related, docs }: CategoryDetailProps) {
  return (
    <div className="pb-24 pt-28 lg:pt-32">
      <div className="shell">
        {/* Хлебные крошки */}
        <nav className="flex flex-wrap items-center gap-1.5 text-xs text-steel">
          <Link href="/" className="transition-colors hover:text-cyan">
            Главная
          </Link>
          <ChevronRight size={12} />
          <Link href="/catalog" className="transition-colors hover:text-cyan">
            Каталог
          </Link>
          <ChevronRight size={12} />
          <span className="text-silver">{category.shortTitle}</span>
        </nav>

        {/* Верхний блок */}
        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-12">
          <SectionReveal>
            <Badge tone="cyan" dot>
              {category.groupLabel} · {category.brand}
            </Badge>
            <h1 className="mt-4 text-balance text-3xl font-semibold leading-[1.1] tracking-tight text-silver sm:text-4xl lg:text-[2.7rem]">
              {category.title}
            </h1>
            <p className="mt-5 text-pretty leading-relaxed text-steel">
              {category.longDescription}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {category.system.map((sys) => (
                <Badge key={sys} tone="steel">
                  {sys}
                </Badge>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <CTAButton
                href={whatsappProductLink(category.title)}
                external
                variant="accent"
                icon={<MessageCircle size={16} />}
              >
                {category.ctaLabel}
              </CTAButton>
              <CTAButton
                href={mailtoProduct(category.title)}
                external
                variant="outline"
                icon={<Mail size={16} />}
              >
                Запрос на e-mail
              </CTAButton>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <IndustrialGlassFrame
              label={`3D-модель · ${category.groupLabel}`}
              meta="Перетащите для вращения"
              className="h-full"
              contentClassName="h-[360px] lg:h-[440px]"
            >
              <div className="h-full w-full">
                <ProductModelViewer
                  kind={category.modelKind}
                  modelPath={category.model}
                />
              </div>
            </IndustrialGlassFrame>
          </SectionReveal>
        </div>

        {/* Преимущества */}
        <SectionReveal className="mt-16">
          <TechnicalLineReveal label="Преимущества" />
          <div className="mt-6 grid gap-px overflow-hidden border border-steel/12 sm:grid-cols-2">
            {category.features.map((feature) => (
              <div
                key={feature}
                className="flex items-start gap-3 bg-panel/40 p-5"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-cyan/40 text-cyan">
                  <Check size={12} strokeWidth={3} />
                </span>
                <span className="text-sm leading-relaxed text-silver">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </SectionReveal>

        {/* Характеристики + применение */}
        <div className="mt-16 grid gap-10 lg:grid-cols-2 lg:gap-12">
          <SectionReveal>
            <TechnicalLineReveal label="Характеристики" />
            <div className="mt-5">
              <SpecsTable specs={category.specs} />
            </div>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <TechnicalLineReveal label="Применение" />
            <GlassPanel corners className="mt-5 p-6">
              <ul className="flex flex-col gap-3">
                {category.applications.map((app) => (
                  <li key={app} className="flex items-center gap-3 text-sm text-silver">
                    <Layers size={15} className="shrink-0 text-cyan" />
                    {app}
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-steel/10 pt-4 text-xs leading-relaxed text-steel">
                Подберём позиции под спецификацию объекта и подготовим
                коммерческое предложение.
              </p>
            </GlassPanel>
          </SectionReveal>
        </div>

        {/* Документы */}
        {docs.length > 0 && (
          <SectionReveal className="mt-16">
            <TechnicalLineReveal label="Документация" />
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {docs.map((doc) => (
                <DocumentCard key={doc.id} doc={doc} />
              ))}
            </div>
          </SectionReveal>
        )}

        {/* Смежные категории */}
        {related.length > 0 && (
          <SectionReveal className="mt-16">
            <TechnicalLineReveal label="Смежные категории" />
            <div className="mt-6">
              <RelatedCategories categories={related} />
            </div>
          </SectionReveal>
        )}

        {/* CTA */}
        <SectionReveal className="mt-16">
          <GlassPanel corners className="grain relative overflow-hidden p-8 lg:p-10">
            <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-silver">
                  Нужна эта позиция под объект?
                </h2>
                <p className="mt-2 max-w-lg text-sm text-steel">
                  Оставьте заявку — уточним наличие, цену и условия поставки,
                  подберём комплектацию под вашу спецификацию.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <CTAButton
                  href={whatsappProductLink(category.title)}
                  external
                  variant="accent"
                >
                  Оставить заявку
                </CTAButton>
                <CTAButton href="/catalog" variant="outline">
                  Весь каталог
                </CTAButton>
              </div>
            </div>
          </GlassPanel>
        </SectionReveal>
      </div>
    </div>
  );
}
