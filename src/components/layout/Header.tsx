"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { navLinks } from "@/data/navigation";
import { whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";
import { CTAButton } from "@/components/ui/CTAButton";
import { MobileMenu } from "./MobileMenu";

/** Логотип ADS Group: гранёный знак-фитинг + текстовый знак. */
export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden className="shrink-0">
        <polygon
          points="16,3 27,9.5 27,22.5 16,29 5,22.5 5,9.5"
          fill="none"
          stroke="#22d3ee"
          strokeWidth="1.6"
        />
        <polygon
          points="16,9 21.5,12.2 21.5,19.8 16,23 10.5,19.8 10.5,12.2"
          fill="none"
          stroke="#b8c2cc"
          strokeWidth="1.4"
        />
        <circle cx="16" cy="16" r="2.4" fill="#22d3ee" />
      </svg>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="text-[0.95rem] font-semibold tracking-[0.06em] text-silver">
            ADS GROUP
          </span>
          <span className="font-mono text-[0.54rem] uppercase tracking-[0.22em] text-steel">
            Engineering systems
          </span>
        </span>
      )}
    </span>
  );
}

/** Шапка сайта: фиксированная, стеклянная при скролле. */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "glass border-b border-steel/10"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="shell flex h-16 items-center justify-between lg:h-20">
        <Link href="/" aria-label="ADS Group — на главную">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => {
            const active =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(`${link.href}/`));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative py-1 text-sm transition-colors",
                  active ? "text-silver" : "text-steel hover:text-silver",
                )}
              >
                {link.label}
                {active && (
                  <span className="absolute -bottom-0.5 left-0 h-px w-full bg-cyan" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={whatsappLink(
              "Здравствуйте! Пришлите, пожалуйста, актуальный прайс-лист ADS Group.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-steel transition-colors hover:text-cyan"
          >
            Скачать прайс
          </a>
          <CTAButton href="/contacts" size="md" variant="accent">
            Оставить заявку
          </CTAButton>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Открыть меню"
          className="flex h-10 w-10 items-center justify-center border border-steel/15 text-silver lg:hidden"
        >
          <Menu size={20} />
        </button>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
