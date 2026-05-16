import { cn } from "@/lib/cn";

type BadgeTone = "steel" | "cyan" | "copper" | "outline";

const toneClasses: Record<BadgeTone, string> = {
  steel: "border-steel/16 bg-panel/70 text-steel",
  cyan: "border-cyan/30 bg-cyan/10 text-cyan",
  copper: "border-copper/30 bg-copper/10 text-copper",
  outline: "border-steel/25 bg-transparent text-silver",
};

interface BadgeProps {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
  /** Маленькая точка-индикатор слева. */
  dot?: boolean;
}

/** Технический бейдж: моноширинный, заглавные, разрядка. */
export function Badge({ children, tone = "steel", className, dot }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[0.66rem]",
        "uppercase tracking-[0.14em] leading-none",
        toneClasses[tone],
        className,
      )}
    >
      {dot && (
        <span
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            tone === "copper" ? "bg-copper" : "bg-cyan",
          )}
        />
      )}
      {children}
    </span>
  );
}
