import type { Metadata } from "next";
import Link from "next/link";
import { Gauge, ExternalLink } from "lucide-react";
import { catalog } from "@/data/catalog";
import { documents } from "@/data/documents";
import { projects } from "@/data/projects";
import { CatalogCard } from "@/components/catalog/CatalogCard";
import { DocumentCard } from "@/components/docs/DocumentCard";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { RequestForm } from "@/components/forms/RequestForm";
import { SceneFallback } from "@/components/three/SceneFallback";
import { FloatingTechCard } from "@/components/hero/FloatingTechCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CTAButton } from "@/components/ui/CTAButton";
import { GlassPanel } from "@/components/ui/GlassPanel";

export const metadata: Metadata = {
  title: "Visual QA",
  description: "Режим визуальной проверки компонентов и сцен ADS Group.",
  robots: { index: false, follow: false },
};

const QA_MODES = [
  {
    url: "/",
    code: "обычный режим",
    desc: "Полные анимации, плавный скролл Lenis, 3D-сцена активна.",
  },
  {
    url: "/?qa=1",
    code: "?qa=1",
    desc: "Анимации заморожены, 3D-сцена в стоп-кадре, Lenis отключён.",
  },
  {
    url: "/?motion=off",
    code: "?motion=off",
    desc: "Анимации интерфейса отключены, используется нативный скролл.",
  },
  {
    url: "/?scene=freeze",
    code: "?scene=freeze",
    desc: "3D-сцена остановлена в кадре для скриншота.",
  },
];

function QaItem({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="mb-3 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-cyan">
        {label}
      </p>
      <div className="border border-steel/12 bg-panel/30 p-5">{children}</div>
    </div>
  );
}

export default function VisualQAPage() {
  return (
    <section className="pb-24 pt-32 lg:pt-40">
      <div className="shell">
        <div className="eyebrow">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
          <span>Внутренняя страница · noindex</span>
        </div>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-silver lg:text-5xl">
          Visual QA
        </h1>
        <p className="mt-4 max-w-2xl leading-relaxed text-steel">
          Страница визуальной проверки. Анимированные WebGL-страницы трудно
          инспектировать — используйте query-параметры ниже, чтобы заморозить
          анимации и сцену для скриншотов.
        </p>

        {/* QA-режимы */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {QA_MODES.map((mode) => (
            <a
              key={mode.url}
              href={mode.url}
              className="glass group flex items-start justify-between gap-4 p-5 transition-colors hover:border-cyan/40"
            >
              <div>
                <code className="font-mono text-sm text-cyan">{mode.code}</code>
                <p className="mt-1.5 text-sm leading-relaxed text-steel">
                  {mode.desc}
                </p>
              </div>
              <ExternalLink
                size={16}
                className="mt-1 shrink-0 text-steel transition-colors group-hover:text-cyan"
              />
            </a>
          ))}
        </div>

        <p className="mt-6 text-sm text-steel">
          Проверка адаптива: откройте страницу и измените ширину окна — десктоп
          ≥ 1024px, планшет 768–1023px, мобильный &lt; 768px. Инструкции — в
          файле{" "}
          <span className="font-mono text-steel/80">README_VISUAL_QA.md</span>.
        </p>

        {/* Превью компонентов */}
        <div className="mt-14 flex flex-col gap-10">
          <h2 className="text-2xl font-semibold tracking-tight text-silver">
            Превью компонентов
          </h2>

          <QaItem label="Каталожная карточка">
            <div className="max-w-sm">
              <CatalogCard category={catalog[0]} index={0} />
            </div>
          </QaItem>

          <QaItem label="Карточка объекта">
            <div className="max-w-sm">
              <ProjectCard project={projects[0]} index={0} />
            </div>
          </QaItem>

          <QaItem label="Карточка документа">
            <div className="max-w-sm">
              <DocumentCard doc={documents[0]} />
            </div>
          </QaItem>

          <QaItem label="3D — статичный fallback сцены">
            <div className="h-[320px]">
              <SceneFallback />
            </div>
            <p className="mt-3 text-xs text-steel">
              Живой 3D-просмотрщик модели — на страницах категорий каталога
              (например, /catalog/{catalog[0].slug}).
            </p>
          </QaItem>

          <QaItem label="Плавающая тех-карта">
            <FloatingTechCard
              label="Рабочее давление"
              value="10"
              unit="бар"
              icon={<Gauge size={18} />}
            />
          </QaItem>

          <QaItem label="Кнопки и бейджи">
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary">Primary</Button>
              <Button variant="accent">Accent</Button>
              <Button variant="outline">Outline</Button>
              <CTAButton href="/catalog" variant="accent">
                CTA
              </CTAButton>
              <Badge tone="cyan" dot>
                PEX-a
              </Badge>
              <Badge tone="copper">IVANCI</Badge>
            </div>
          </QaItem>

          <QaItem label="Форма заявки">
            <GlassPanel corners className="max-w-2xl p-6">
              <RequestForm />
            </GlassPanel>
          </QaItem>
        </div>

        <div className="mt-14">
          <Link
            href="/"
            className="text-sm text-cyan transition-colors hover:text-silver"
          >
            ← Вернуться на сайт
          </Link>
        </div>
      </div>
    </section>
  );
}
