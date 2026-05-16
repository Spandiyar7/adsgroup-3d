import { cn } from "@/lib/cn";

/** CAD-уголки по углам панели. */
export function CornerBrackets({
  className = "border-cyan/55",
  size = "h-3 w-3",
}: {
  className?: string;
  size?: string;
}) {
  return (
    <>
      <span
        className={cn("pointer-events-none absolute left-0 top-0 border-l border-t", size, className)}
      />
      <span
        className={cn("pointer-events-none absolute right-0 top-0 border-r border-t", size, className)}
      />
      <span
        className={cn("pointer-events-none absolute bottom-0 left-0 border-b border-l", size, className)}
      />
      <span
        className={cn("pointer-events-none absolute bottom-0 right-0 border-b border-r", size, className)}
      />
    </>
  );
}

interface GlassPanelProps {
  children: React.ReactNode;
  className?: string;
  /** Показать CAD-уголки. */
  corners?: boolean;
  as?: "div" | "article" | "section" | "li";
}

/** Стеклянная техническая панель. */
export function GlassPanel({
  children,
  className,
  corners = false,
  as: Tag = "div",
}: GlassPanelProps) {
  return (
    <Tag className={cn("glass relative", className)}>
      {corners && <CornerBrackets />}
      {children}
    </Tag>
  );
}
