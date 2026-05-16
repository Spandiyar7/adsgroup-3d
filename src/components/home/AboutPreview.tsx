import { ShieldCheck, Award, Boxes, LifeBuoy, Wrench } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { CTAButton } from "@/components/ui/CTAButton";
import { GlassPanel } from "@/components/ui/GlassPanel";

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Безопасность",
    text: "Сертифицированная продукция и надёжные соединения",
  },
  {
    icon: Award,
    title: "Качество",
    text: "Проверенные бренды ONE PLUS и IVANCI",
  },
  {
    icon: Boxes,
    title: "Комплектация",
    text: "Подбор позиций под спецификацию объекта",
  },
  {
    icon: LifeBuoy,
    title: "Сопровождение",
    text: "От документального оформления до ввода в эксплуатацию",
  },
  {
    icon: Wrench,
    title: "Монтаж",
    text: "Отопление, водоснабжение и канализация",
  },
];

/** Превью раздела «О компании». */
export function AboutPreview() {
  return (
    <section className="relative py-20 lg:py-28">
      <div className="shell">
        <SectionTitle
          index="07"
          eyebrow="О компании"
          title={
            <>
              Инженерная компания{" "}
              <span className="text-cyan">с 2002 года</span>
            </>
          }
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <SectionReveal>
            <p className="text-pretty leading-relaxed text-steel">
              ADS Group занимается поставкой инженерной сантехники и монтажом
              инженерных сетей для жилых, коммерческих и промышленных объектов.
              Компания работает с монтажными и проектными организациями,
              комплектует объекты и сопровождает поставки на всех этапах.
            </p>
            <div className="mt-7 flex items-center gap-5 border-y border-steel/10 py-5">
              <span className="text-4xl font-semibold tracking-tight text-cyan">
                20+
              </span>
              <span className="text-sm leading-snug text-steel">
                лет развития в строительном бизнесе
                <br />
                на рынке Казахстана
              </span>
            </div>
            <div className="mt-7">
              <CTAButton href="/about" variant="accent">
                Подробнее о компании
              </CTAButton>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.12}>
            <GlassPanel corners className="p-6 lg:p-7">
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-steel">
                Ценности компании
              </p>
              <ul className="mt-5 flex flex-col">
                {VALUES.map((value) => {
                  const Icon = value.icon;
                  return (
                    <li
                      key={value.title}
                      className="flex items-start gap-4 border-b border-steel/10 py-4 last:border-b-0"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-steel/15 text-cyan">
                        <Icon size={16} strokeWidth={1.8} />
                      </span>
                      <div>
                        <p className="text-sm font-medium text-silver">
                          {value.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-snug text-steel">
                          {value.text}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </GlassPanel>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
