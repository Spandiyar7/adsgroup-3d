export type DocKind =
  | "passport"
  | "certificate"
  | "protocol"
  | "declaration"
  | "manual";

export interface TechDoc {
  id: string;
  /** Название документа. */
  title: string;
  /** Тип документа. */
  kind: DocKind;
  /** Человекочитаемое название типа. */
  kindLabel: string;
  /** Краткое пояснение. */
  description: string;
  /** Путь к PDF в /public/docs. Если undefined — документ-заглушка. */
  file?: string;
  /** Доступен ли реальный файл для скачивания. */
  available: boolean;
}
