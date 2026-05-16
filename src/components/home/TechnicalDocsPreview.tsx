import { documents } from "@/data/documents";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { DocumentCard } from "@/components/docs/DocumentCard";
import { CTAButton } from "@/components/ui/CTAButton";

/** Превью технической документации. */
export function TechnicalDocsPreview() {
  return (
    <section className="relative py-20 lg:py-28">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle
            index="06"
            eyebrow="Документация"
            title={
              <>
                Технические <span className="text-cyan">документы</span>
              </>
            }
            description="Паспорта изделий, протоколы испытаний и декларации соответствия на продукцию."
          />
          <CTAButton href="/technical-info" variant="outline">
            Вся документация
          </CTAButton>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {documents.map((doc, i) => (
            <SectionReveal key={doc.id} delay={(i % 3) * 0.06}>
              <DocumentCard doc={doc} />
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
