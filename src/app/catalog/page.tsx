import type { Metadata } from "next";
import { catalog } from "@/data/catalog";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { PageCTA } from "@/components/layout/PageCTA";
import { CatalogGrid } from "@/components/catalog/CatalogGrid";

export const metadata: Metadata = pageMetadata({
  title: "Каталог продукции",
  description:
    "Каталог инженерной сантехники ADS Group: трубы PEX-a, фитинги, коллекторы и запорная арматура ONE PLUS и IVANCI.",
  path: "/catalog",
});

export default function CatalogPage() {
  return (
    <>
      <PageHero
        eyebrow="Каталог продукции"
        title={
          <>
            Каталог <span className="text-cyan">продукции</span>
          </>
        }
        description="15 категорий продукции ONE PLUS и IVANCI: трубы PEX-a, фитинги, коллекторы и арматура для инженерных систем жилых, коммерческих и промышленных объектов."
        breadcrumb={[{ label: "Главная", href: "/" }, { label: "Каталог" }]}
      />

      <section className="py-14 lg:py-20">
        <div className="shell">
          <CatalogGrid categories={catalog} />
        </div>
      </section>

      <PageCTA />
    </>
  );
}
