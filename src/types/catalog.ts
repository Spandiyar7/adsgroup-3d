/** Тип процедурной 3D-модели, который рендерится для категории. */
export type ModelKind = "pipe" | "fitting" | "manifold" | "valve";

/** Группа каталога — используется для фильтрации. */
export type CatalogGroup =
  | "pipes"
  | "fittings"
  | "manifolds"
  | "valves"
  | "systems";

export interface CategorySpec {
  label: string;
  value: string;
}

export interface Category {
  /** Уникальный идентификатор. */
  id: string;
  /** URL-сегмент: /catalog/[slug]. */
  slug: string;
  /** Полное название категории. */
  title: string;
  /** Короткое название для карточек и навигации. */
  shortTitle: string;
  /** Краткое описание (карточки, превью). */
  description: string;
  /** Развёрнутое описание (страница категории). */
  longDescription: string;
  /** Бренд / линейка продукции. */
  brand: string;
  /** Группа каталога для фильтров. */
  group: CatalogGroup;
  /** Человекочитаемое название группы. */
  groupLabel: string;
  /** Инженерные системы, к которым относится категория. */
  system: string[];
  /** Области применения. */
  applications: string[];
  /** Путь к фото в /public/products (если есть). */
  image?: string;
  /** Путь к GLB-модели в /public/models (если есть). */
  model?: string;
  /** Тип процедурной модели — fallback, когда GLB отсутствует. */
  modelKind: ModelKind;
  /** Ключевые преимущества. */
  features: string[];
  /** Технические характеристики. */
  specs: CategorySpec[];
  /** ID связанных документов из data/documents.ts. */
  documents: string[];
  /** Подпись основной кнопки действия. */
  ctaLabel: string;
}
