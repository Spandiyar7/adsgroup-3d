import type { TechDoc } from "@/types/document";

/**
 * Технические документы.
 * `available: false` — файл-заглушка. Чтобы подключить реальный PDF:
 * 1. Положите файл в /public/docs
 * 2. Укажите путь в `file` и установите `available: true`.
 */
export const documents: TechDoc[] = [
  {
    id: "stable-passport",
    title: "STABLE — шаровые краны",
    kind: "passport",
    kindLabel: "Паспорт",
    description: "Паспорт изделия на шаровые краны STABLE.",
    file: undefined,
    available: false,
  },
  {
    id: "superior-passport",
    title: "SUPERIOR — шаровые краны",
    kind: "passport",
    kindLabel: "Паспорт",
    description: "Паспорт изделия на шаровые краны SUPERIOR.",
    file: undefined,
    available: false,
  },
  {
    id: "manifold-passport",
    title: "Паспорт на коллекторы",
    kind: "passport",
    kindLabel: "Паспорт",
    description: "Паспорт на коллекторы из нержавеющей стали.",
    file: undefined,
    available: false,
  },
  {
    id: "test-protocol",
    title: "Протокол определительных испытаний № 34-MX07-23",
    kind: "protocol",
    kindLabel: "Протокол испытаний",
    description:
      "Протокол определительных испытаний продукции на соответствие техническим требованиям.",
    file: undefined,
    available: false,
  },
  {
    id: "declaration",
    title: "Декларация о соответствии",
    kind: "declaration",
    kindLabel: "Декларация",
    description:
      "Декларация о соответствии продукции установленным требованиям.",
    file: undefined,
    available: false,
  },
];

/** Документ по идентификатору. */
export function getDocument(id: string): TechDoc | undefined {
  return documents.find((d) => d.id === id);
}
