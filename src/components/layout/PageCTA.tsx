import { whatsappLink } from "@/lib/whatsapp";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { CTAButton } from "@/components/ui/CTAButton";
import { SectionReveal } from "@/components/motion/SectionReveal";

interface PageCTAProps {
  title?: string;
  text?: string;
}

/** Финальный CTA-блок внутренних страниц. */
export function PageCTA({
  title = "Готовы укомплектовать объект?",
  text = "Оставьте заявку — подберём продукцию под спецификацию и подготовим коммерческое предложение.",
}: PageCTAProps) {
  return (
    <section className="py-16 lg:py-24">
      <div className="shell">
        <SectionReveal>
          <GlassPanel corners className="grain relative overflow-hidden p-8 lg:p-12">
            <div className="relative flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-silver lg:text-3xl">
                  {title}
                </h2>
                <p className="mt-2 max-w-xl text-sm text-steel">{text}</p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <CTAButton href="/contacts" variant="accent">
                  Оставить заявку
                </CTAButton>
                <CTAButton href={whatsappLink()} external variant="outline">
                  WhatsApp
                </CTAButton>
              </div>
            </div>
          </GlassPanel>
        </SectionReveal>
      </div>
    </section>
  );
}
