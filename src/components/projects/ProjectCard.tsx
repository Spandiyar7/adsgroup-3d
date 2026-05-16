"use client";

import { useState } from "react";
import { MapPin, Calendar, MessageCircle } from "lucide-react";
import type { Project } from "@/types/project";
import { whatsappLink } from "@/lib/whatsapp";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { CTAButton } from "@/components/ui/CTAButton";
import { ProjectImageFrame } from "@/components/frames/ProjectImageFrame";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

/** Карточка объекта портфолио. По клику открывает детальное модальное окно. */
export function ProjectCard({ project, index }: ProjectCardProps) {
  const [open, setOpen] = useState(false);
  const idx =
    typeof index === "number"
      ? String(index + 1).padStart(2, "0")
      : undefined;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group block w-full text-left"
      >
        <ProjectImageFrame
          src={project.image}
          alt={project.name}
          index={idx}
          className="aspect-[4/3] w-full"
        />
        <div className="mt-3.5">
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-cyan">
            {project.categoryLabel}
          </span>
          <h3 className="mt-1.5 text-[1.02rem] font-semibold leading-snug tracking-tight text-silver transition-colors group-hover:text-cyan">
            {project.name}
          </h3>
          <div className="mt-2 flex items-center gap-3 text-xs text-steel">
            <span className="flex items-center gap-1">
              <MapPin size={12} className="text-steel/70" />
              {project.city}
            </span>
            {project.year && (
              <span className="flex items-center gap-1">
                <Calendar size={12} className="text-steel/70" />
                {project.year}
              </span>
            )}
          </div>
        </div>
      </button>

      <Modal open={open} onClose={() => setOpen(false)} title={project.name}>
        <div className="p-5 sm:p-7">
          <ProjectImageFrame
            src={project.image}
            alt={project.name}
            className="aspect-[16/9] w-full"
          />
          <div className="mt-5 flex flex-wrap gap-2">
            <Badge tone="cyan">{project.categoryLabel}</Badge>
            <Badge tone="steel">{project.city}</Badge>
            {project.year && <Badge tone="steel">{project.year}</Badge>}
          </div>
          <h3 className="mt-4 text-xl font-semibold tracking-tight text-silver">
            {project.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-steel">
            {project.scope}. ADS Group обеспечила поставку и комплектацию
            инженерных систем на объекте.
          </p>
          <div className="mt-6">
            <CTAButton
              href={whatsappLink(
                `Здравствуйте! Интересует реализация инженерных систем по объекту, похожему на «${project.name}».`,
              )}
              external
              variant="accent"
              icon={<MessageCircle size={16} />}
            >
              Обсудить похожий объект
            </CTAButton>
          </div>
        </div>
      </Modal>
    </>
  );
}
