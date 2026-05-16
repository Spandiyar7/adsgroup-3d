import type { Metadata } from "next";
import { Boxes, Store, Truck, Users, Info } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { telHref } from "@/lib/formatPhone";
import { PageHero } from "@/components/layout/PageHero";
import { MapPanel } from "@/components/layout/MapPanel";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { RequestForm } from "@/components/forms/RequestForm";

export const metadata: Metadata = pageMetadata({
  title: "Где купить",
  description:
    "Где купить продукцию ADS Group: оптовая дистрибуция, розница и поставка инженерной сантехники на объекты в Казахстане.",
  path: "/where-to-buy",
});

const WAYS = [
  {
    icon: Boxes,
    title: "Оптовая дистрибуция",
    text: "Поставка инженерной сантехники оптом со склада компании.",
  },
  {
    icon: Store,
    title: "Розничная продажа",
    text: "Продукция ONE PLUS и IVANCI доступна в розницу.",
  },
  {
    icon: Truck,
    title: "Поставка на объекты",
    text: "Комплектация жилых, коммерческих и промышленных объектов.",
  },
  {
    icon: Users,
    title: "Подрядчикам и проектировщикам",
    text: "Работа с монтажными и проектными организациями.",
  },
];

export default function WhereToBuyPage() {
  return (
    <>
      <PageHero
        eyebrow="Где купить"
        title={
          <>
            Купить продукцию <span className="text-cyan">ADS Group</span>
          </>
        }
        description="ADS Group поставляет инженерную сантехнику оптом и в розницу, а также комплектует объекты напрямую."
        breadcrumb={[{ label: "Главная", href: "/" }, { label: "Где купить" }]}
      />

      <section className="py-14 lg:py-20">
        <div className="shell">
          <SectionTitle
            eyebrow="Способы покупки"
            title="Как приобрести продукцию"
          />
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WAYS.map((way, i) => {
              const Icon = way.icon;
              return (
                <SectionReveal key={way.title} delay={(i % 4) * 0.06}>
                  <GlassPanel corners className="h-full p-5">
                    <span className="flex h-11 w-11 items-center justify-center border border-steel/15 text-cyan">
                      <Icon size={19} strokeWidth={1.7} />
                    </span>
                    <h3 className="mt-4 text-[0.98rem] font-semibold tracking-tight text-silver">
                      {way.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-steel">
                      {way.text}
                    </p>
                  </GlassPanel>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-steel/10 bg-navy/40 py-14 lg:py-20">
        <div className="shell grid gap-8 lg:grid-cols-2 lg:gap-12">
          <SectionReveal>
            <SectionTitle eyebrow="Города и регионы" title="Точки продаж" />
            <p className="mt-4 text-sm leading-relaxed text-steel">
              Основной офис и склад ADS Group расположены в Астане. Поставка
              осуществляется на объекты по Казахстану.
            </p>
            <div className="mt-6">
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-steel">
                Город / регион
              </span>
              <select
                disabled
                aria-label="Выбор города (в разработке)"
                className="mt-2 h-11 w-full max-w-xs cursor-not-allowed rounded-none border border-steel/15 bg-panel/40 px-3.5 text-sm text-steel/60"
              >
                <option>Астана</option>
              </select>
            </div>
            <div className="glass mt-6 flex items-start gap-3 p-4">
              <Info size={16} className="mt-0.5 shrink-0 text-cyan" />
              <p className="text-xs leading-relaxed text-steel">
                Карта дилеров и точек продаж уточняется. Данные дилерской сети
                будут добавлены из реальных данных компании.
              </p>
            </div>
            <div className="mt-6 flex flex-col gap-1.5 border-t border-steel/10 pt-5 text-sm">
              <p className="text-steel">{siteConfig.address}</p>
              {siteConfig.phones.map((phone) => (
                <a
                  key={phone}
                  href={telHref(phone)}
                  className="text-silver transition-colors hover:text-cyan"
                >
                  {phone}
                </a>
              ))}
            </div>
          </SectionReveal>

          <SectionReveal delay={0.12}>
            <MapPanel className="h-full" />
          </SectionReveal>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="shell grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
          <SectionReveal>
            <SectionTitle
              eyebrow="Заявка"
              title="Запросить условия поставки"
              description="Оставьте заявку — менеджер свяжется с вами, уточнит спецификацию и условия поставки на объект."
            />
          </SectionReveal>
          <SectionReveal delay={0.12}>
            <GlassPanel corners className="p-6 lg:p-8">
              <RequestForm />
            </GlassPanel>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
