import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "primary"
  | "accent"
  | "outline"
  | "ghost"
  | "copper";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-medium tracking-tight " +
  "transition-all duration-300 select-none rounded-none disabled:opacity-50 " +
  "disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-cyan";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-silver text-ink hover:bg-white",
  accent: "bg-cyan text-ink hover:brightness-110 glow-cyan",
  outline:
    "border border-steel/25 text-silver hover:border-cyan hover:text-cyan bg-transparent",
  ghost: "text-steel hover:text-silver bg-transparent",
  copper: "bg-copper text-ink hover:brightness-110",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-xs",
  md: "h-11 px-6 text-sm",
  lg: "h-14 px-8 text-[0.95rem]",
};

/** Возвращает классы стиля кнопки — для ссылок, стилизованных под кнопку. */
export function buttonVariants({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}): string {
  return cn(base, variantClasses[variant], sizeClasses[size], className);
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonVariants({ variant, size, className })}
      {...props}
    />
  );
}
