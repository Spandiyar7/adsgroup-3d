import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

type CTAVariant = "accent" | "outline" | "solid";
type CTASize = "md" | "lg";

const variantClasses: Record<CTAVariant, string> = {
  accent:
    "bg-cyan text-ink hover:text-ink border border-cyan glow-cyan",
  solid: "bg-silver text-ink border border-silver hover:bg-white",
  outline:
    "bg-transparent text-silver border border-steel/25 hover:border-cyan hover:text-cyan",
};

const sizeClasses: Record<CTASize, string> = {
  md: "h-12 px-6 text-sm",
  lg: "h-14 px-8 text-[0.95rem]",
};

interface CTAButtonProps {
  children: React.ReactNode;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  variant?: CTAVariant;
  size?: CTASize;
  className?: string;
  icon?: React.ReactNode;
  ariaLabel?: string;
}

/** Премиальная кнопка-призыв с CAD-уголками и стрелкой. */
export function CTAButton({
  children,
  href,
  external,
  onClick,
  variant = "accent",
  size = "md",
  className,
  icon,
  ariaLabel,
}: CTAButtonProps) {
  const classes = cn(
    "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden",
    "rounded-none font-medium tracking-tight transition-all duration-300",
    "focus-visible:outline-2 focus-visible:outline-cyan",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );

  const inner = (
    <>
      {/* световой блик при наведении */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-white/15 opacity-0 transition-all duration-500 group-hover:left-[120%] group-hover:opacity-100"
      />
      {/* CAD-уголки */}
      <span
        aria-hidden
        className="pointer-events-none absolute left-1 top-1 h-2 w-2 border-l border-t border-current opacity-40"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-1 right-1 h-2 w-2 border-b border-r border-current opacity-40"
      />
      <span className="relative z-10">{children}</span>
      <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">
        {icon ?? <ArrowRight size={16} strokeWidth={2.2} />}
      </span>
    </>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          className={classes}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} aria-label={ariaLabel} className={classes}>
        {inner}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={classes}
    >
      {inner}
    </button>
  );
}
