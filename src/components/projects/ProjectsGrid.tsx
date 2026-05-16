"use client";

import { useMemo, useState } from "react";
import type { Project, ProjectCategory } from "@/types/project";
import { projectFilters } from "@/data/projects";
import { cn } from "@/lib/cn";
import { ProjectCard } from "./ProjectCard";
import { SectionReveal } from "@/components/motion/SectionReveal";

interface ProjectsGridProps {
  projects: Project[];
}

/** Сетка объектов портфолио с фильтром по типу. */
export function ProjectsGrid({ projects }: ProjectsGridProps) {
  const [filter, setFilter] = useState<ProjectCategory | "all">("all");

  const filtered = useMemo(
    () =>
      filter === "all"
        ? projects
        : projects.filter((p) => p.category === filter),
    [projects, filter],
  );

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {projectFilters.map((f) => (
          <button
            key={f.value}
            type="button"
            onClick={() => setFilter(f.value)}
            className={cn(
              "rounded-none border px-3.5 py-2 text-xs transition-colors",
              filter === f.value
                ? "border-cyan bg-cyan/12 text-cyan"
                : "border-steel/15 text-steel hover:border-steel/35 hover:text-silver",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, i) => (
            <SectionReveal key={project.id} delay={(i % 6) * 0.05}>
              <ProjectCard
                project={project}
                index={projects.indexOf(project)}
              />
            </SectionReveal>
          ))}
        </div>
      ) : (
        <p className="glass px-6 py-16 text-center text-sm text-steel">
          По выбранному типу объектов пока нет.
        </p>
      )}
    </div>
  );
}
