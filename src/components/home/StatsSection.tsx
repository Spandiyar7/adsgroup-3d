import { stats } from "@/data/stats";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import { CornerBrackets } from "@/components/ui/GlassPanel";

/** Раздел ключевых показателей с анимированными счётчиками. */
export function StatsSection() {
  return (
    <section className="relative border-t border-steel/10 py-20 lg:py-28">
      <div className="shell">
        <SectionTitle
          index="01"
          eyebrow="Показатели"
          title={
            <>
              ADS Group <span className="text-cyan">в цифрах</span>
            </>
          }
          description="Опыт работы на рынке Казахстана и объём реализованных поставок инженерной сантехники."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <SectionReveal key={stat.id} delay={i * 0.08}>
              <div className="glass relative h-full overflow-hidden p-6">
                <CornerBrackets />
                <span
                  aria-hidden
                  className="absolute -right-1 -top-4 select-none text-7xl font-bold leading-none text-silver/[0.04]"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="relative">
                  <span className="font-mono text-[0.62rem] tracking-[0.12em] text-cyan">
                    / {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="mt-3 text-4xl font-semibold tracking-tight text-silver lg:text-5xl">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="mt-2 text-sm leading-snug text-steel">
                    {stat.label}
                  </p>
                  <p className="mt-4 border-t border-steel/10 pt-3 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-steel/70">
                    {stat.note}
                  </p>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
