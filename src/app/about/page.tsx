import type { Metadata } from "next";
import {
  ShieldCheck,
  Award,
  Boxes,
  LifeBuoy,
  Wrench,
  Truck,
  ClipboardCheck,
  Droplets,
  Flame,
  Waves,
} from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { stats } from "@/data/stats";
import { PageHero } from "@/components/layout/PageHero";
import { PageCTA } from "@/components/layout/PageCTA";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import { CertificateFrame } from "@/components/frames/CertificateFrame";

export const metadata: Metadata = pageMetadata({
  title: "О компании",
  description:
    "ADS Group с 2002 года развивается в строительном бизнесе Казахстана: оптово-розничная дистрибуция инженерной сантехники и монтаж инженерных сетей.",
  path: "/about",
});

const DIRECTIONS = [
  { icon: Boxes, text: "Оптово-розничная дистрибуция" },
  { icon: Truck, text: "Поставки на жилые, коммерческие и промышленные объекты" },
  { icon: Wrench, text: "Работа с монтажными организациями" },
  { icon: ClipboardCheck, text: "Работа с проектными организациями" },
  { icon: Flame, text: "Монтаж систем отопления" },
  { icon: Droplets, text: "Монтаж систем водоснабжения" },
  { icon: Waves, text: "Монтаж систем канализации" },
  { icon: LifeBuoy, text: "Сопровождение объектов до ввода в эксплуатацию" },
];

const TIMELINE = [
  {
    year: "2002",
    title: "Начало работы",
    text: "ADS Group начала развитие в сфере строительного бизнеса Казахстана.",
  },
  {
    year: "Этап",
    title: "Дистрибуция",
    text: "Развитие оптово-розничной торговли инженерной сантехникой.",
  },
  {
    year: "Этап",
    title: "Поставки на объекты",
    text: "Комплектация жилых, коммерческих и промышленных объектов.",
  },
  {
    year: "Этап",
    title: "Работа с организациями",
    text: "Сотрудничество с проектными и монтажными организациями.",
  },
  {
    year: "Сегодня",
    title: "Полный цикл",
    text: "Поставка, комплектация и монтаж инженерных систем под ключ.",
  },
];

const VALUES = [
  { icon: ShieldCheck, title: "Безопасность", text: "Сертифицированная продукция и надёжные соединения." },
  { icon: Award, title: "Качество", text: "Проверенные бренды ONE PLUS и IVANCI." },
  { icon: Boxes, title: "Комплектация", text: "Подбор позиций под спецификацию объекта." },
  { icon: LifeBuoy, title: "Сопровождение", text: "От документального оформления до ввода в эксплуатацию." },
  { icon: Wrench, title: "Монтаж", text: "Отопление, водоснабжение и канализация." },
];

const CERTIFICATES = [
  "Паспорт изделия",
  "Протокол испытаний",
  "Декларация соответствия",
  "Паспорт на коллекторы",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="О компании"
        title={
          <>
            Инженерная компания{" "}
            <span className="text-cyan">с 2002 года</span>
          </>
        }
        description="ADS Group занимается оптово-розничной торговлей инженерной сантехникой и монтажом инженерных сетей в Казахстане."
        breadcrumb={[{ label: "Главная", href: "/" }, { label: "О компании" }]}
      />

      {/* История */}
      <section className="py-14 lg:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
          <SectionReveal>
            <SectionTitle eyebrow="Профиль" title="О компании ADS Group" />
            <div className="mt-5 flex flex-col gap-4 text-pretty leading-relaxed text-steel">
              <p>
                ТОО «ADS Group» начала развитие в сфере строительного бизнеса с
                2002 года и занимает свою нишу на рынке Казахстана. Компания
                занимается оптово-розничной торговлей инженерной сантехникой и
                монтажом инженерных сетей.
              </p>
              <p>
                ADS Group комплектует жилые, коммерческие и промышленные
                объекты, работает с монтажными и проектными организациями и
                сопровождает поставки на всех этапах — от документального
                оформления до ввода объекта в эксплуатацию. Компания
                поддерживает наличие продукции на складе и помогает с подбором
                под спецификацию.
              </p>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.12}>
            <GlassPanel corners className="h-full p-6 lg:p-7">
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-steel">
                Коротко
              </p>
              <dl className="mt-5 flex flex-col">
                {[
                  ["Год основания", "2002"],
                  ["Регион работы", "Казахстан, Астана"],
                  ["Профиль", "Инженерная сантехника"],
                  ["Бренды", "ONE PLUS · IVANCI"],
                  ["Услуги", "Поставка · комплектация · монтаж"],
                ].map(([k, v]) => (
                  <div
                    key={k}
                    className="flex items-baseline justify-between gap-4 border-b border-steel/10 py-3 last:border-b-0"
                  >
                    <dt className="font-mono text-[0.66rem] uppercase tracking-[0.1em] text-steel">
                      {k}
                    </dt>
                    <dd className="text-right text-sm font-medium text-silver">
                      {v}
                    </dd>
                  </div>
                ))}
              </dl>
            </GlassPanel>
          </SectionReveal>
        </div>
      </section>

      {/* Направления */}
      <section className="border-y border-steel/10 bg-navy/40 py-14 lg:py-20">
        <div className="shell">
          <SectionTitle
            eyebrow="Направления"
            title="Чем занимается ADS Group"
          />
          <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {DIRECTIONS.map((dir, i) => {
              const Icon = dir.icon;
              return (
                <SectionReveal key={dir.text} delay={(i % 4) * 0.05}>
                  <div className="glass flex h-full items-start gap-3 p-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-steel/15 text-cyan">
                      <Icon size={16} strokeWidth={1.8} />
                    </span>
                    <p className="text-sm leading-snug text-silver">
                      {dir.text}
                    </p>
                  </div>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Таймлайн */}
      <section className="py-14 lg:py-20">
        <div className="shell">
          <SectionTitle
            eyebrow="История"
            title="Путь компании с 2002 года"
          />
          <div className="mt-10 flex flex-col">
            {TIMELINE.map((item, i) => (
              <SectionReveal key={item.title} delay={i * 0.06}>
                <div className="flex gap-5 pb-9 last:pb-0">
                  <div className="flex flex-col items-center">
                    <span className="flex h-3.5 w-3.5 shrink-0 rotate-45 items-center justify-center border border-cyan bg-cyan/20" />
                    {i < TIMELINE.length - 1 && (
                      <span className="mt-1 w-px flex-1 bg-steel/15" />
                    )}
                  </div>
                  <div className="-mt-1 pb-2">
                    <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-cyan">
                      {item.year}
                    </span>
                    <h3 className="mt-1 text-lg font-semibold tracking-tight text-silver">
                      {item.title}
                    </h3>
                    <p className="mt-1 max-w-xl text-sm leading-relaxed text-steel">
                      {item.text}
                    </p>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Показатели */}
      <section className="border-y border-steel/10 bg-navy/40 py-14 lg:py-20">
        <div className="shell">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <SectionReveal key={stat.id} delay={i * 0.07}>
                <GlassPanel corners className="h-full p-6">
                  <div className="text-4xl font-semibold tracking-tight text-cyan">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="mt-2 text-sm text-steel">{stat.label}</p>
                </GlassPanel>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Ценности */}
      <section className="py-14 lg:py-20">
        <div className="shell">
          <SectionTitle eyebrow="Ценности" title="Принципы работы" />
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((value, i) => {
              const Icon = value.icon;
              return (
                <SectionReveal key={value.title} delay={(i % 3) * 0.06}>
                  <GlassPanel corners className="h-full p-6">
                    <span className="flex h-11 w-11 items-center justify-center border border-steel/15 text-cyan">
                      <Icon size={19} strokeWidth={1.7} />
                    </span>
                    <h3 className="mt-4 text-base font-semibold tracking-tight text-silver">
                      {value.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-steel">
                      {value.text}
                    </p>
                  </GlassPanel>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Сертификаты */}
      <section className="border-t border-steel/10 bg-navy/40 py-14 lg:py-20">
        <div className="shell">
          <SectionTitle
            eyebrow="Документы"
            title="Сертификаты и паспорта"
            description="Продукция сопровождается технической документацией. Сканы добавляются в папку /public/certificates."
          />
          <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {CERTIFICATES.map((title, i) => (
              <SectionReveal key={title} delay={(i % 4) * 0.06}>
                <CertificateFrame title={title} />
                <p className="mt-2 text-center text-xs text-steel">{title}</p>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <PageCTA />
    </>
  );
}
