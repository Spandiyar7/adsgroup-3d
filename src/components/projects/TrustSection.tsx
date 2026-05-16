import { Check } from "lucide-react";
import { trust2022 } from "@/data/projects";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

interface TrustSectionProps {
  index?: string;
}

/** Блок «Нам доверяют» — объекты 2022 года. */
export function TrustSection({ index }: TrustSectionProps) {
  return (
    <div>
      <SectionTitle
        index={index}
        eyebrow="Нам доверяют"
        title="Объекты 2022 года"
        description="Жилые комплексы и здания, укомплектованные инженерными системами ADS Group."
      />
      <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {trust2022.map((name, i) => (
          <SectionReveal key={name} delay={(i % 4) * 0.06}>
            <div className="glass flex items-center gap-3 px-4 py-3.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-cyan/35 text-cyan">
                <Check size={13} strokeWidth={3} />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm text-silver">{name}</p>
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-steel">
                  2022
                </p>
              </div>
            </div>
          </SectionReveal>
        ))}
      </div>
    </div>
  );
}
