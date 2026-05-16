import type { Metadata } from "next";
import { Info } from "lucide-react";
import { documents } from "@/data/documents";
import { pageMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";
import { PageHero } from "@/components/layout/PageHero";
import { PageCTA } from "@/components/layout/PageCTA";
import { DocumentsGrid } from "@/components/docs/DocumentsGrid";

export const metadata: Metadata = pageMetadata({
  title: "Техническая информация",
  description:
    "Технические документы ADS Group: паспорта изделий, протоколы испытаний и декларации соответствия на инженерную сантехнику.",
  path: "/technical-info",
});

export default function TechnicalInfoPage() {
  return (
    <>
      <PageHero
        eyebrow="Тех. информация"
        title={
          <>
            Техническая <span className="text-cyan">документация</span>
          </>
        }
        description="Паспорта изделий, протоколы испытаний и декларации соответствия на продукцию ONE PLUS и IVANCI."
        breadcrumb={[
          { label: "Главная", href: "/" },
          { label: "Тех. информация" },
        ]}
      />

      <section className="py-14 lg:py-20">
        <div className="shell">
          <DocumentsGrid documents={documents} />

          <div className="glass mt-10 flex items-start gap-3.5 p-5">
            <Info size={18} className="mt-0.5 shrink-0 text-cyan" />
            <p className="text-sm leading-relaxed text-steel">
              Часть документов предоставляется по запросу. Чтобы получить
              паспорт, протокол испытаний или декларацию соответствия —{" "}
              <a
                href={whatsappLink(
                  "Здравствуйте! Прошу прислать техническую документацию ADS Group.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan underline-offset-4 hover:underline"
              >
                напишите в WhatsApp
              </a>{" "}
              или оставьте заявку. Файлы PDF подключаются в папке{" "}
              <span className="font-mono text-steel/80">/public/docs</span>.
            </p>
          </div>
        </div>
      </section>

      <PageCTA
        title="Нужен документ или консультация?"
        text="Подготовим техническую документацию и поможем подобрать продукцию под объект."
      />
    </>
  );
}
