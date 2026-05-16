import { HeroContent } from "./HeroContent";
import { HeroStats } from "./HeroStats";
import { TechnicalCallouts } from "@/components/three/TechnicalCallouts";

/**
 * Геройская секция — стадия 1 глобальной 3D-сцены.
 * Сама сцена живёт в фоне (GlobalIndustrialScene); здесь только контент.
 */
export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden">
      {/* скрим для читаемости текста поверх 3D-сцены */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent lg:via-ink/25"
      />
      {/* технические выноски поверх сцены */}
      <TechnicalCallouts />

      <div className="shell relative z-10 pb-52 pt-32 md:pb-44">
        <HeroContent />
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10">
        <HeroStats />
      </div>
    </section>
  );
}
