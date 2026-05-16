import { Check } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { GlassPanel } from "@/components/ui/GlassPanel";

const PROPERTIES = [
  "Трёхмерная сшитая молекулярная структура",
  "Стойкость к высокой температуре и давлению",
  "Гибкость и удобство монтажа в стяжке",
  "Стойкость к царапинам и морозу",
  "Эффект молекулярной памяти материала",
  "Безопасный монтаж и сертифицированное качество",
];

const LAYERS = [
  {
    color: "#e7edf1",
    name: "Внешний слой PEX-a",
    note: "Прочность, гибкость и молекулярная память",
  },
  {
    color: "#f97316",
    name: "Кислородный барьер EVOH",
    note: "Защита системы от диффузии кислорода",
  },
  {
    color: "#cdd8e0",
    name: "Внутренний слой",
    note: "Гладкая стенка трубопровода",
  },
  {
    color: "#22d3ee",
    name: "Поток теплоносителя",
    note: "Горячее и холодное водоснабжение, отопление",
  },
];

const SPECS = [
  { label: "Срок службы", value: "до 50 лет" },
  { label: "Рабочая температура", value: "90 °C" },
  { label: "Аварийная температура", value: "110 °C" },
  { label: "Рабочее давление", value: "10 бар при 90 °C" },
];

/**
 * Раздел технологии PEX-a — стадия 5 scroll-сценария.
 * 3D-срез трубы показывается в глобальной сцене позади контента.
 */
export function TechnologySection() {
  return (
    <section className="relative py-20 lg:py-28">
      <div className="shell">
        <SectionTitle
          index="04"
          eyebrow="Технология PEX-a"
          title={
            <>
              Сшитый полиэтилен PEX-a —{" "}
              <span className="text-cyan">современное поколение трубопроводов</span>
            </>
          }
          description="Срез трубы PEX-a показан в 3D-сцене позади раздела — со слоями материала, кислородным барьером EVOH и потоком теплоносителя."
        />

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <SectionReveal>
            <p className="text-pretty leading-relaxed text-steel">
              Трёхмерная сшитая структура придаёт трубам PEX-a прочность,
              гибкость и эффект молекулярной памяти. Материал устойчив к
              перепадам температуры и давления и сохраняет характеристики на
              протяжении всего срока службы.
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {PROPERTIES.map((prop) => (
                <li key={prop} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-cyan/40 text-cyan">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span className="text-sm leading-relaxed text-silver">
                    {prop}
                  </span>
                </li>
              ))}
            </ul>
          </SectionReveal>

          <SectionReveal delay={0.12}>
            <GlassPanel corners className="p-6 lg:p-7">
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-steel">
                Строение трубы PEX-a
              </p>
              <ul className="mt-5 flex flex-col">
                {LAYERS.map((layer) => (
                  <li
                    key={layer.name}
                    className="flex items-start gap-3.5 border-b border-steel/10 py-4 last:border-b-0"
                  >
                    <span
                      className="mt-1 h-3.5 w-3.5 shrink-0 rounded-full border border-white/15"
                      style={{ backgroundColor: layer.color }}
                    />
                    <div>
                      <p className="text-sm font-medium text-silver">
                        {layer.name}
                      </p>
                      <p className="mt-0.5 text-xs leading-snug text-steel">
                        {layer.note}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </GlassPanel>
          </SectionReveal>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SPECS.map((spec, i) => (
            <SectionReveal key={spec.label} delay={i * 0.07}>
              <GlassPanel corners className="h-full p-5">
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-steel">
                  {spec.label}
                </p>
                <p className="mt-2 text-xl font-semibold tracking-tight text-cyan">
                  {spec.value}
                </p>
              </GlassPanel>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
