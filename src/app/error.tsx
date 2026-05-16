"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { buttonVariants } from "@/components/ui/Button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 text-center">
      <div className="absolute inset-0 blueprint" aria-hidden />
      <div className="relative">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.24em] text-copper">
          Системная ошибка
        </p>
        <h1 className="mt-5 text-3xl font-semibold tracking-tight text-silver sm:text-4xl">
          Что-то пошло не так
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-steel">
          Произошла ошибка при загрузке страницы. Попробуйте обновить или
          вернуться на главную.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className={buttonVariants({ variant: "accent" })}
          >
            <RotateCcw size={16} />
            Попробовать снова
          </button>
          <Link href="/" className={buttonVariants({ variant: "outline" })}>
            На главную
          </Link>
        </div>
      </div>
    </section>
  );
}
