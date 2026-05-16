"use client";

import { useMemo, useState } from "react";
import type { TechDoc, DocKind } from "@/types/document";
import { Tabs, type TabItem } from "@/components/ui/Tabs";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { DocumentCard } from "./DocumentCard";

const KIND_LABELS: Record<DocKind, string> = {
  passport: "Паспорта",
  certificate: "Сертификаты",
  protocol: "Протоколы",
  declaration: "Декларации",
  manual: "Инструкции",
};

interface DocumentsGridProps {
  documents: TechDoc[];
}

/** Сетка технических документов с вкладками по типу. */
export function DocumentsGrid({ documents }: DocumentsGridProps) {
  const [tab, setTab] = useState("all");

  const tabItems = useMemo<TabItem[]>(() => {
    const kinds = Array.from(new Set(documents.map((d) => d.kind)));
    return [
      { value: "all", label: "Все", count: documents.length },
      ...kinds.map((kind) => ({
        value: kind,
        label: KIND_LABELS[kind],
        count: documents.filter((d) => d.kind === kind).length,
      })),
    ];
  }, [documents]);

  const filtered = useMemo(
    () => (tab === "all" ? documents : documents.filter((d) => d.kind === tab)),
    [documents, tab],
  );

  return (
    <div>
      <Tabs
        items={tabItems}
        value={tab}
        onValueChange={setTab}
        className="mb-8"
      />
      {filtered.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((doc, i) => (
            <SectionReveal key={doc.id} delay={(i % 6) * 0.05}>
              <DocumentCard doc={doc} />
            </SectionReveal>
          ))}
        </div>
      ) : (
        <p className="glass px-6 py-16 text-center text-sm text-steel">
          Документы этого типа появятся позже.
        </p>
      )}
    </div>
  );
}
