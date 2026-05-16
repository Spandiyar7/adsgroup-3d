import { cn } from "@/lib/cn";

interface SectionTitleProps {
  /** Технический индекс раздела, например «02». */
  index?: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}

/** Заголовок раздела: индекс + eyebrow + заголовок + описание. */
export function SectionTitle({
  index,
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionTitleProps) {
  return (
    <div
      className={cn(
        align === "center" && "mx-auto text-center",
        align === "center" ? "max-w-2xl" : "max-w-3xl",
        className,
      )}
    >
      <div
        className={cn(
          "eyebrow",
          align === "center" && "justify-center",
        )}
      >
        {index && <span className="text-cyan">{index}</span>}
        <span className="h-px w-8 bg-steel/30" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="mt-4 text-balance text-3xl font-semibold leading-[1.08] tracking-tight text-silver sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-pretty text-[0.95rem] leading-relaxed text-steel sm:text-base",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
