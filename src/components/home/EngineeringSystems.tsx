import {
  Flame,
  Droplets,
  Waves,
  Thermometer,
  Gauge,
  Layers,
  Building2,
  Factory,
  type LucideIcon,
} from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SectionReveal } from "@/components/motion/SectionReveal";

interface SystemItem {
  icon: LucideIcon;
  title: string;
  text: string;
}

const SYSTEMS: SystemItem[] = [
  { icon: Flame, title: "Отопление", text: "Монтаж систем отопления под объект" },
  { icon: Droplets, title: "Водоснабжение", text: "Горячее и холодное водоснабжение" },
  { icon: Waves, title: "Канализация", text: "Монтаж систем канализации" },
  { icon: Thermometer, title: "Тёплые полы", text: "Контуры водяного тёплого пола" },
  { icon: Gauge, title: "Радиаторное подключение", text: "Подключение радиаторов отопления" },
  { icon: Layers, title: "Коллекторные узлы", text: "Сборка и комплектация узлов" },
  { icon: Building2, title: "Объекты ЖКХ", text: "Инженерные системы для ЖКХ" },
  { icon: Factory, title: "Промышленные объекты", text: "Сети промышленных зданий" },
];

/** Анимированная схема трубопровода. */
function PipelineDiagram() {
  return (
    <div className="relative overflow-hidden border-y border-steel/10 bg-ink/50">
      <svg
        viewBox="0 0 1200 110"
        preserveAspectRatio="xMidYMid meet"
        className="h-20 w-full"
        aria-hidden
      >
        <g fill="none" strokeLinecap="round">
          <path d="M30 62 H1170" stroke="#243646" strokeWidth="11" />
          <path d="M600 62 V20" stroke="#243646" strokeWidth="9" />
          <path d="M30 62 H1170" stroke="#22d3ee" strokeWidth="2.6" className="anim-flow" />
          <path d="M600 62 V20" stroke="#22d3ee" strokeWidth="2.2" className="anim-flow" />
          {[210, 980].map((x) => (
            <circle key={x} cx={x} cy="62" r="9" stroke="#3a5566" strokeWidth="2" />
          ))}
          <polygon
            points="600,44 618,54 618,72 600,82 582,72 582,54"
            stroke="#c9a878"
            strokeWidth="2"
          />
          <g>
            <circle cx="980" cy="62" r="14" stroke="#aeb8c0" strokeWidth="2" />
            <path d="M980 62l11-11M970 51h22" stroke="#e8732a" strokeWidth="2.4" />
          </g>
          <circle cx="600" cy="20" r="6" stroke="#22d3ee" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

/** Раздел инженерных систем компании. */
export function EngineeringSystems() {
  return (
    <section className="relative border-y border-steel/10 bg-navy/40 py-20 lg:py-28">
      <div className="shell">
        <SectionTitle
          index="03"
          eyebrow="Инженерные системы"
          title={
            <>
              Поставляем и монтируем{" "}
              <span className="text-cyan">инженерные сети</span>
            </>
          }
          description="ADS Group комплектует и монтирует системы отопления, водоснабжения и канализации для объектов любого назначения."
        />
      </div>

      <div className="mt-12">
        <PipelineDiagram />
      </div>

      <div className="shell">
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SYSTEMS.map((system, i) => {
            const Icon = system.icon;
            return (
              <SectionReveal key={system.title} delay={(i % 4) * 0.06}>
                <div className="glass group flex h-full flex-col gap-3 p-5 transition-colors hover:border-cyan/35">
                  <span className="flex h-11 w-11 items-center justify-center border border-steel/15 text-cyan transition-colors group-hover:border-cyan/40">
                    <Icon size={20} strokeWidth={1.7} />
                  </span>
                  <h3 className="text-[0.98rem] font-semibold tracking-tight text-silver">
                    {system.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-steel">
                    {system.text}
                  </p>
                </div>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
