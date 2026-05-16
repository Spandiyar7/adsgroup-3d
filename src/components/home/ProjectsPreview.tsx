import { projects } from "@/data/projects";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { CTAButton } from "@/components/ui/CTAButton";

/** Превью портфолио объектов. */
export function ProjectsPreview() {
  const preview = projects.slice(0, 6);

  return (
    <section className="relative border-y border-steel/10 bg-navy/40 py-20 lg:py-28">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle
            index="05"
            eyebrow="Проекты"
            title={
              <>
                Реализованные <span className="text-cyan">объекты</span>
              </>
            }
            description="Жилые комплексы, общественные и спортивные здания, гостиницы и образовательные объекты."
          />
          <CTAButton href="/projects" variant="outline">
            Все проекты
          </CTAButton>
        </div>

        <div className="mt-12 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {preview.map((project, i) => (
            <SectionReveal key={project.id} delay={(i % 3) * 0.06}>
              <ProjectCard project={project} index={i} />
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
