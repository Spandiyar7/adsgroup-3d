import { catalog } from "@/data/catalog";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { CatalogCard } from "@/components/catalog/CatalogCard";
import { CTAButton } from "@/components/ui/CTAButton";
import { ParallaxBlueprintLayer } from "@/components/motion/ParallaxBlueprintLayer";

/** Превью каталога: все 15 категорий продукции. */
export function CatalogPreview() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      <ParallaxBlueprintLayer variant="blueprint-fine" />

      <div className="shell relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle
            index="02"
            eyebrow="Каталог продукции"
            title={
              <>
                15 категорий{" "}
                <span className="text-cyan">ONE PLUS и IVANCI</span>
              </>
            }
            description="Трубы PEX-a, фитинги, коллекторы и арматура для инженерных систем жилых, коммерческих и промышленных объектов."
          />
          <CTAButton href="/catalog" variant="outline">
            Весь каталог
          </CTAButton>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {catalog.map((category, i) => (
            <SectionReveal key={category.id} delay={(i % 3) * 0.06}>
              <CatalogCard category={category} index={i} />
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
