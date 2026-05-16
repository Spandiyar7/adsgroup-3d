import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { telHref } from "@/lib/formatPhone";
import { whatsappLink } from "@/lib/whatsapp";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { CornerBrackets } from "@/components/ui/GlassPanel";
import { CTAButton } from "@/components/ui/CTAButton";

/** Стилизованная техническая «карта» расположения компании. */
function MapPlaceholder() {
  return (
    <div className="glass relative h-full min-h-[340px] overflow-hidden">
      <CornerBrackets className="border-cyan/45" />
      <div className="absolute inset-0 blueprint-fine" />
      <svg
        viewBox="0 0 400 320"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden
      >
        <g stroke="#22344333" strokeWidth="14" fill="none">
          <path d="M-20 90H420M-20 210H420M120 -20V340M280 -20V340" />
        </g>
        <g stroke="#2b6f86" strokeWidth="2" fill="none" opacity="0.5">
          <path d="M-20 90H420M-20 210H420M120 -20V340M280 -20V340" />
        </g>
        {/* маршрут */}
        <path
          d="M40 300C40 240 120 230 120 210C120 170 280 190 280 130"
          stroke="#22d3ee"
          strokeWidth="2.4"
          fill="none"
          className="anim-flow"
        />
        {/* точка назначения */}
        <g>
          <circle cx="280" cy="130" r="22" fill="none" stroke="#22d3ee" strokeWidth="1.4" className="anim-pulse-soft" />
          <circle cx="280" cy="130" r="11" fill="#0d1822" stroke="#22d3ee" strokeWidth="1.6" />
          <circle cx="280" cy="130" r="3.4" fill="#22d3ee" />
        </g>
      </svg>
      <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 border-t border-steel/10 bg-ink/75 p-4 backdrop-blur-sm">
        <MapPin size={16} className="shrink-0 text-cyan" />
        <div>
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-steel">
            {siteConfig.city}, Казахстан
          </p>
          <p className="text-sm text-silver">{siteConfig.address}</p>
        </div>
      </div>
    </div>
  );
}

/** Финальный раздел контактов на главной. */
export function ContactsCTA() {
  return (
    <section className="relative py-20 lg:py-28">
      <div className="shell">
        <SectionTitle
          index="09"
          eyebrow="Контакты"
          title={
            <>
              Свяжитесь <span className="text-cyan">с ADS Group</span>
            </>
          }
          description="Поможем подобрать продукцию, рассчитать комплектацию и организовать поставку на объект."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <SectionReveal>
            <div className="glass flex h-full flex-col p-6 lg:p-8">
              <div className="flex items-start gap-3 border-b border-steel/10 pb-5">
                <MapPin size={18} className="mt-0.5 shrink-0 text-cyan" />
                <div>
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-steel">
                    Адрес
                  </p>
                  <p className="mt-1 text-sm text-silver">
                    {siteConfig.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-b border-steel/10 py-5">
                <Phone size={18} className="mt-0.5 shrink-0 text-cyan" />
                <div>
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-steel">
                    Телефоны
                  </p>
                  <div className="mt-1 flex flex-col gap-1">
                    {siteConfig.phones.map((phone) => (
                      <a
                        key={phone}
                        href={telHref(phone)}
                        className="text-sm text-silver transition-colors hover:text-cyan"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 py-5">
                <Mail size={18} className="mt-0.5 shrink-0 text-cyan" />
                <div>
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-steel">
                    E-mail
                  </p>
                  <div className="mt-1 flex flex-col gap-1">
                    {siteConfig.emails.map((email) => (
                      <a
                        key={email}
                        href={`mailto:${email}`}
                        className="text-sm text-silver transition-colors hover:text-cyan"
                      >
                        {email}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-auto flex flex-wrap gap-3 pt-2">
                <CTAButton
                  href={whatsappLink()}
                  external
                  variant="accent"
                  icon={<MessageCircle size={16} />}
                >
                  Написать в WhatsApp
                </CTAButton>
                <CTAButton href="/contacts" variant="outline">
                  Все контакты
                </CTAButton>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.12}>
            <MapPlaceholder />
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
