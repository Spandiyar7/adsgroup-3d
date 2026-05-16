import type { Metadata } from "next";
import { MapPin, Phone, Mail, MessageCircle, Clock } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { telHref } from "@/lib/formatPhone";
import { whatsappLink } from "@/lib/whatsapp";
import { PageHero } from "@/components/layout/PageHero";
import { MapPanel } from "@/components/layout/MapPanel";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { CTAButton } from "@/components/ui/CTAButton";
import { RequestForm } from "@/components/forms/RequestForm";

export const metadata: Metadata = pageMetadata({
  title: "Контакты",
  description:
    "Контакты ADS Group: адрес в Астане, телефоны, e-mail и WhatsApp. Поставка инженерной сантехники и монтаж инженерных сетей.",
  path: "/contacts",
});

function ContactRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 border-b border-steel/10 py-5 last:border-b-0">
      <span className="mt-0.5 shrink-0 text-cyan">{icon}</span>
      <div>
        <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-steel">
          {label}
        </p>
        <div className="mt-1.5 flex flex-col gap-1">{children}</div>
      </div>
    </div>
  );
}

export default function ContactsPage() {
  return (
    <>
      <PageHero
        eyebrow="Контакты"
        title={
          <>
            Свяжитесь <span className="text-cyan">с ADS Group</span>
          </>
        }
        description="Поможем подобрать продукцию, рассчитать комплектацию и организовать поставку на объект."
        breadcrumb={[{ label: "Главная", href: "/" }, { label: "Контакты" }]}
      />

      <section className="py-14 lg:py-20">
        <div className="shell grid gap-6 lg:grid-cols-2">
          <SectionReveal>
            <GlassPanel corners className="flex h-full flex-col p-6 lg:p-8">
              <ContactRow icon={<MapPin size={18} />} label="Адрес">
                <p className="text-sm text-silver">{siteConfig.address}</p>
              </ContactRow>
              <ContactRow icon={<Phone size={18} />} label="Телефоны">
                {siteConfig.phones.map((phone) => (
                  <a
                    key={phone}
                    href={telHref(phone)}
                    className="text-sm text-silver transition-colors hover:text-cyan"
                  >
                    {phone}
                  </a>
                ))}
              </ContactRow>
              <ContactRow icon={<Mail size={18} />} label="E-mail">
                {siteConfig.emails.map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className="text-sm text-silver transition-colors hover:text-cyan"
                  >
                    {email}
                  </a>
                ))}
              </ContactRow>
              <ContactRow icon={<Clock size={18} />} label="Режим работы">
                <p className="text-sm text-silver">
                  Пн–Сб, по согласованию с менеджером
                </p>
              </ContactRow>

              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                <CTAButton
                  href={whatsappLink()}
                  external
                  variant="accent"
                  icon={<MessageCircle size={16} />}
                >
                  Написать в WhatsApp
                </CTAButton>
                <CTAButton
                  href={telHref(siteConfig.phones[0])}
                  external
                  variant="outline"
                  icon={<Phone size={16} />}
                >
                  Позвонить
                </CTAButton>
              </div>
            </GlassPanel>
          </SectionReveal>

          <SectionReveal delay={0.12}>
            <MapPanel className="h-full min-h-[420px]" />
          </SectionReveal>
        </div>
      </section>

      <section className="border-t border-steel/10 bg-navy/40 py-14 lg:py-20">
        <div className="shell grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
          <SectionReveal>
            <SectionTitle
              eyebrow="Заявка"
              title="Оставьте заявку"
              description="Менеджер свяжется с вами, уточнит спецификацию объекта и подготовит предложение по комплектации."
            />
          </SectionReveal>
          <SectionReveal delay={0.12}>
            <GlassPanel corners className="p-6 lg:p-8">
              <RequestForm />
            </GlassPanel>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
