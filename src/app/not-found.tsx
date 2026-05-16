import Link from "next/link";
import { buttonVariants } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 text-center">
      <div className="absolute inset-0 blueprint" aria-hidden />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--color-blueprint)_16%,transparent),transparent_60%)]"
        aria-hidden
      />
      <div className="relative">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.24em] text-cyan">
          Ошибка · 404
        </p>
        <p className="mt-6 text-[7rem] font-bold leading-none tracking-tight text-silver sm:text-[9rem]">
          404
        </p>
        <h1 className="mt-2 text-xl font-semibold text-silver">
          Страница не найдена
        </h1>
        <p className="mx-auto mt-2 max-w-sm text-sm text-steel">
          Возможно, страница была перемещена или удалена. Вернитесь на главную
          или перейдите в каталог продукции.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className={buttonVariants({ variant: "accent" })}>
            На главную
          </Link>
          <Link
            href="/catalog"
            className={buttonVariants({ variant: "outline" })}
          >
            В каталог
          </Link>
        </div>
      </div>
    </section>
  );
}
