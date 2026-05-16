import { GlobalIndustrialScene } from "@/components/three/GlobalIndustrialScene";
import { TechnicalHUD } from "@/components/motion/TechnicalHUD";
import { Hero } from "@/components/hero/Hero";
import { StatsSection } from "@/components/home/StatsSection";
import { CatalogPreview } from "@/components/home/CatalogPreview";
import { EngineeringSystems } from "@/components/home/EngineeringSystems";
import { TechnologySection } from "@/components/home/TechnologySection";
import { ProjectsPreview } from "@/components/home/ProjectsPreview";
import { TechnicalDocsPreview } from "@/components/home/TechnicalDocsPreview";
import { AboutPreview } from "@/components/home/AboutPreview";
import { RequestQuoteSection } from "@/components/home/RequestQuoteSection";
import { ContactsCTA } from "@/components/home/ContactsCTA";

export default function HomePage() {
  return (
    <div className="relative">
      {/* Единая 3D-сцена, закреплённая за всем контентом главной. */}
      <GlobalIndustrialScene />
      {/* Скрим для читаемости контента поверх движущейся 3D-сцены. */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[1] bg-ink/42"
      />
      {/* Технический HUD с активной стадией скролла. */}
      <TechnicalHUD />

      {/* Контент скроллится поверх 3D-сцены. */}
      <div className="relative z-10">
        <Hero />
        <StatsSection />
        <CatalogPreview />
        <EngineeringSystems />
        <TechnologySection />
        <ProjectsPreview />
        <TechnicalDocsPreview />
        <AboutPreview />
        <RequestQuoteSection />
        <ContactsCTA />
      </div>
    </div>
  );
}
