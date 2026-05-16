import { Badge } from "@/components/ui/Badge";
import { CTAButton } from "@/components/ui/CTAButton";
import { MagneticButton } from "@/components/motion/MagneticButton";

const BADGES = [
  "PEX-a системы",
  "Поставка на объекты",
  "Монтаж инженерных сетей",
  "Тех. документация",
];

/**
 * Текстовый блок геройской секции.
 * Появление — на CSS (.rise-up), не зависит от гидратации JS.
 */
export function HeroContent() {
  return (
    <div className="max-w-2xl">
      <div
        className="eyebrow rise-up"
        style={{ animationDelay: "0.05s" }}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-cyan anim-pulse-soft" />
        <span>ADS Group · Астана · с 2002 года</span>
      </div>

      <h1
        className="rise-up mt-5 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-silver sm:text-5xl lg:text-[3.7rem]"
        style={{ animationDelay: "0.15s" }}
      >
        Инженерная сантехника для объектов{" "}
        <span className="text-cyan">любого масштаба</span>
      </h1>

      <p
        className="rise-up mt-5 max-w-xl text-pretty text-[0.98rem] leading-relaxed text-steel sm:text-lg"
        style={{ animationDelay: "0.28s" }}
      >
        ADS Group поставляет трубы PEX-a, фитинги, коллекторы и арматуру, а также
        выполняет комплектацию и монтаж инженерных систем для жилых, коммерческих
        и промышленных объектов.
      </p>

      <div
        className="rise-up mt-8 flex flex-wrap items-center gap-3"
        style={{ animationDelay: "0.4s" }}
      >
        <MagneticButton>
          <CTAButton href="/catalog" variant="accent" size="lg">
            Смотреть каталог
          </CTAButton>
        </MagneticButton>
        <CTAButton href="/contacts" variant="outline" size="lg">
          Оставить заявку
        </CTAButton>
      </div>

      <div
        className="rise-up mt-9 flex flex-wrap gap-2"
        style={{ animationDelay: "0.52s" }}
      >
        {BADGES.map((badge) => (
          <Badge key={badge} tone="steel" dot>
            {badge}
          </Badge>
        ))}
      </div>
    </div>
  );
}
