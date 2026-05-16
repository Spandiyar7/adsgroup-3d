export type ProjectCategory =
  | "residential"
  | "public"
  | "sport"
  | "hospitality"
  | "education"
  | "industrial";

export interface Project {
  id: string;
  /** Название объекта. */
  name: string;
  /** Категория объекта для фильтрации. */
  category: ProjectCategory;
  /** Человекочитаемое название категории. */
  categoryLabel: string;
  /** Город. */
  city: string;
  /** Год (если известен). */
  year?: string;
  /** Объём работ / роль ADS Group на объекте. */
  scope: string;
  /** Путь к фото в /public/projects (если есть). */
  image?: string;
}
