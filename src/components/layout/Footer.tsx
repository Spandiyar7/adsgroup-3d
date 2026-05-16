import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { navLinks } from "@/data/navigation";
import { catalog } from "@/data/catalog";
import { telHref } from "@/lib/formatPhone";
import { whatsappLink } from "@/lib/whatsapp";
import { CTAButton } from "@/components/ui/CTAButton";
import { Logo } from "./Header";

function FooterTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-steel">
      {children}
    </h3>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-1.5 text-sm text-steel transition-colors hover:text-silver"
    >
      <span className="h-px w-0 bg-cyan transition-all duration-300 group-hover:w-3" />
      {children}
    </Link>
  );
}

/** Подвал сайта: бренд, навигация, каталог, контакты. */
export function Footer() {
  const year = new Date().getFullYear();
  const footerCatalog = catalog.slice(0, 6);

  return (
    <footer className="relative z-20 overflow-hidden border-t border-steel/12 bg-navy">
      <div className="absolute inset-0 blueprint opacity-40" aria-hidden />
      <div
        className="pointer-events-none absolute -bottom-10 right-0 select-none text-[18vw] font-bold leading-none tracking-tighter text-silver/[0.03]"
        aria-hidden
      >
        ADS GROUP
      </div>

      <div className="shell relative">
        <div className="grid gap-10 py-14 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr] lg:gap-10 lg:py-16">
          {/* Бренд */}
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-steel">
              Поставка инженерной сантехники и монтаж инженерных сетей для
              жилых, коммерческих и промышленных объектов в Казахстане.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <CTAButton href="/contacts" size="md" variant="accent">
                Оставить заявку
              </CTAButton>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 border border-steel/20 px-5 text-sm text-silver transition-colors hover:border-cyan hover:text-cyan"
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Каталог */}
          <div className="flex flex-col gap-3.5">
            <FooterTitle>Каталог</FooterTitle>
            {footerCatalog.map((category) => (
              <FooterLink key={category.id} href={`/catalog/${category.slug}`}>
                {category.shortTitle}
              </FooterLink>
            ))}
            <Link
              href="/catalog"
              className="mt-1 inline-flex items-center gap-1 text-sm text-cyan transition-colors hover:text-silver"
            >
              Весь каталог <ArrowUpRight size={14} />
            </Link>
          </div>

          {/* Навигация */}
          <div className="flex flex-col gap-3.5">
            <FooterTitle>Компания</FooterTitle>
            {navLinks.map((link) => (
              <FooterLink key={link.href} href={link.href}>
                {link.label}
              </FooterLink>
            ))}
          </div>

          {/* Контакты */}
          <div>
            <FooterTitle>Контакты</FooterTitle>
            <div className="mt-4 flex flex-col gap-3 text-sm">
              <p className="flex items-start gap-2.5 text-steel">
                <MapPin size={15} className="mt-0.5 shrink-0 text-cyan" />
                {siteConfig.address}
              </p>
              {siteConfig.phones.map((phone) => (
                <a
                  key={phone}
                  href={telHref(phone)}
                  className="flex items-center gap-2.5 text-steel transition-colors hover:text-silver"
                >
                  <Phone size={15} className="shrink-0 text-cyan" />
                  {phone}
                </a>
              ))}
              {siteConfig.emails.map((email) => (
                <a
                  key={email}
                  href={`mailto:${email}`}
                  className="flex items-center gap-2.5 text-steel transition-colors hover:text-silver"
                >
                  <Mail size={15} className="shrink-0 text-cyan" />
                  {email}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-steel/10 py-6 text-xs text-steel md:flex-row md:items-center md:justify-between">
          <span>
            © {year} {siteConfig.legalName}. Все права защищены.
          </span>
          <span className="font-mono uppercase tracking-[0.12em]">
            {siteConfig.mainActivity}
          </span>
        </div>
      </div>
    </footer>
  );
}
