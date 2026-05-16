import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { PageCTA } from "@/components/layout/PageCTA";
import { ProjectsGrid } from "@/components/projects/ProjectsGrid";
import { TrustSection } from "@/components/projects/TrustSection";

export const metadata: Metadata = pageMetadata({
  title: "Проекты и объекты",
  description:
    "Объекты ADS Group: жилые комплексы, общественные и спортивные здания, гостиницы и образовательные учреждения, укомплектованные инженерными системами.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Проекты"
        title={
          <>
            Объекты, которым мы{" "}
            <span className="text-cyan">поставили системы</span>
          </>
        }
        description="Жилые комплексы, общественные и спортивные здания, гостиницы и образовательные учреждения, укомплектованные инженерными системами ADS Group."
        breadcrumb={[{ label: "Главная", href: "/" }, { label: "Проекты" }]}
      />

      <section className="py-14 lg:py-20">
        <div className="shell">
          <ProjectsGrid projects={projects} />
        </div>
      </section>

      <section className="border-t border-steel/10 bg-navy/40 py-16 lg:py-24">
        <div className="shell">
          <TrustSection />
        </div>
      </section>

      <PageCTA
        title="Планируете новый объект?"
        text="Обсудим комплектацию инженерных систем под ваш проект и сроки."
      />
    </>
  );
}
