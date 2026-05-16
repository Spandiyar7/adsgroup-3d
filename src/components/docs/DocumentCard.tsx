import { Download, MessageCircle } from "lucide-react";
import type { TechDoc } from "@/types/document";
import { whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";
import { CornerBrackets } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";
import { TechnicalDocumentFrame } from "@/components/frames/TechnicalDocumentFrame";

interface DocumentCardProps {
  doc: TechDoc;
}

/** Карточка технического документа: рамка, тип, скачивание или запрос. */
export function DocumentCard({ doc }: DocumentCardProps) {
  const canDownload = doc.available && Boolean(doc.file);

  return (
    <article className="glass group relative flex flex-col">
      <CornerBrackets className="border-steel/20 transition-colors group-hover:border-cyan/60" />

      <TechnicalDocumentFrame
        kindLabel={doc.kindLabel}
        available={doc.available}
        className="border-0 border-b border-steel/10"
      />

      <div className="flex flex-1 flex-col p-5">
        <Badge tone="cyan">{doc.kindLabel}</Badge>
        <h3 className="mt-3 text-[1rem] font-semibold leading-snug tracking-tight text-silver">
          {doc.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-steel">
          {doc.description}
        </p>

        <div className="mt-auto pt-4">
          {canDownload ? (
            <a
              href={doc.file}
              download
              className={cn(
                "flex h-11 w-full items-center justify-center gap-2 border border-cyan",
                "bg-cyan/10 text-sm text-cyan transition-colors hover:bg-cyan hover:text-ink",
              )}
            >
              <Download size={15} />
              Скачать PDF
            </a>
          ) : (
            <a
              href={whatsappLink(
                `Здравствуйте! Прошу прислать документ: «${doc.title}».`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "flex h-11 w-full items-center justify-center gap-2 border border-steel/20",
                "text-sm text-silver transition-colors hover:border-cyan hover:text-cyan",
              )}
            >
              <MessageCircle size={15} />
              Запросить документ
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
