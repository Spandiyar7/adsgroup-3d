import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  breadcrumb?: Crumb[];
}

/** Заголовочный блок внутренних страниц. */
export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-steel/10 pb-14 pt-32 lg:pb-20 lg:pt-40">
      <div className="absolute inset-0 blueprint" aria-hidden />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_0%,color-mix(in_srgb,var(--color-blueprint)_18%,transparent),transparent_55%)]"
        aria-hidden
      />
      <div className="shell relative">
        {breadcrumb && breadcrumb.length > 0 && (
          <nav className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-steel">
            {breadcrumb.map((crumb, i) => (
              <span key={crumb.label} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight size={12} />}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="transition-colors hover:text-cyan"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-silver">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="eyebrow">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
          <span>{eyebrow}</span>
        </div>

        <h1 className="mt-4 max-w-4xl text-balance text-4xl font-semibold leading-[1.06] tracking-tight text-silver sm:text-5xl lg:text-6xl">
          {title}
        </h1>

        {description && (
          <p className="mt-5 max-w-2xl text-pretty leading-relaxed text-steel">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
