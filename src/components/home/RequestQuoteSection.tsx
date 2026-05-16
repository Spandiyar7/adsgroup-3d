import { Boxes, Truck, LifeBuoy, MessageCircle, FileDown } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { RequestForm } from "@/components/forms/RequestForm";

const POINTS = [
  { icon: Boxes, text: "Подбор позиций по спецификации проекта" },
  { icon: Truck, text: "Поставка на жилые, коммерческие и промышленные объекты" },
  { icon: LifeBuoy, text: "Сопровождение поставки и монтажа на всех этапах" },
];

const PRICE_MESSAGE =
  "Здравствуйте! Пришлите, пожалуйста, актуальный прайс-лист ADS Group.";

/** Раздел заявки на комплектацию объекта. */
export function RequestQuoteSection() {
  return (
    <section
      id="request"
      className="relative scroll-mt-24 border-y border-steel/10 bg-navy/40 py-20 lg:py-28"
    >
      <div className="shell grid gap-10 lg:grid-cols-2 lg:gap-14">
        <SectionReveal>
          <SectionTitle
            index="08"
            eyebrow="Заявка"
            title="Нужна комплектация объекта?"
            description="Оставьте заявку — менеджер свяжется с вами, уточнит спецификацию и подготовит предложение."
          />
          <ul className="mt-8 flex flex-col gap-4">
            {POINTS.map((point) => {
              const Icon = point.icon;
              return (
                <li key={point.text} className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-steel/15 text-cyan">
                    <Icon size={17} strokeWidth={1.8} />
                  </span>
                  <span className="pt-2 text-sm leading-relaxed text-silver">
                    {point.text}
                  </span>
                </li>
              );
            })}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappLink(PRICE_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 border border-steel/20 px-5 text-sm text-silver transition-colors hover:border-cyan hover:text-cyan"
            >
              <FileDown size={16} />
              Скачать прайс
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 border border-steel/20 px-5 text-sm text-silver transition-colors hover:border-cyan hover:text-cyan"
            >
              <MessageCircle size={16} />
              Написать в WhatsApp
            </a>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.12}>
          <GlassPanel corners className="p-6 lg:p-8">
            <RequestForm />
          </GlassPanel>
        </SectionReveal>
      </div>
    </section>
  );
}
