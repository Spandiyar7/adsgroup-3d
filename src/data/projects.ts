import type { Project, ProjectCategory } from "@/types/project";

/**
 * Реализованные объекты ADS Group.
 * Чтобы добавить фото — положите файл в /public/projects и укажите путь в `image`.
 */
export const projects: Project[] = [
  {
    id: "arnau-3",
    name: "ЖК «Арнау-3»",
    category: "residential",
    categoryLabel: "Жилой комплекс",
    city: "Астана",
    scope: "Поставка и монтаж инженерных систем",
    image: "/projects/arnau-3.jpg",
  },
  {
    id: "esil-police",
    name: "Здание управления полиции района Есиль",
    category: "public",
    categoryLabel: "Общественное здание",
    city: "Астана",
    scope: "Поставка инженерной сантехники и комплектация объекта",
    image: "/projects/esil-police.jpg",
  },
  {
    id: "kff-building",
    name: "Здание Казахстанской федерации футбола",
    category: "sport",
    categoryLabel: "Спортивный объект",
    city: "Астана",
    scope: "Поставка и монтаж инженерных сетей",
    image: "/projects/kff-building.jpg",
  },
  {
    id: "korkem-3",
    name: "ЖК «Коркем-3»",
    category: "residential",
    categoryLabel: "Жилой комплекс",
    city: "Астана",
    scope: "Поставка и монтаж инженерных систем",
    image: "/projects/korkem-3.jpg",
  },
  {
    id: "premier-palace",
    name: "ЖК «Premier Palace»",
    category: "residential",
    categoryLabel: "Жилой комплекс",
    city: "Астана",
    scope: "Поставка и монтаж инженерных систем",
    image: "/projects/premier-palace.jpg",
  },
  {
    id: "school-89",
    name: "Школа-лицей №89",
    category: "education",
    categoryLabel: "Образование",
    city: "Астана",
    scope: "Поставка инженерной сантехники и комплектация объекта",
    image: "/projects/school-89.jpg",
  },
  {
    id: "hampton-turkestan",
    name: "Hampton by Hilton Turkestan",
    category: "hospitality",
    categoryLabel: "Гостиница",
    city: "Туркестан",
    scope: "Поставка и монтаж инженерных систем",
    image: "/projects/hampton-turkestan.jpg",
  },
  {
    id: "turkestan-gov",
    name: "Здание территориальных органов в г. Туркестан",
    category: "public",
    categoryLabel: "Общественное здание",
    city: "Туркестан",
    scope: "Поставка инженерной сантехники и комплектация объекта",
  },
  {
    id: "fire-depot",
    name: "Специализированное пожарное депо",
    category: "public",
    categoryLabel: "Общественное здание",
    city: "Астана",
    scope: "Поставка и монтаж инженерных сетей",
  },
  {
    id: "expo-2017",
    name: "Expo 2017 Astana",
    category: "public",
    categoryLabel: "Выставочный объект",
    city: "Астана",
    year: "2017",
    scope: "Поставка инженерной сантехники на объект",
    image: "/projects/expo-2017.jpg",
  },
  {
    id: "kurmet-astana",
    name: "ЖК «Курмет», г. Астана",
    category: "residential",
    categoryLabel: "Жилой комплекс",
    city: "Астана",
    scope: "Поставка и монтаж инженерных систем",
  },
];

/** Объекты 2022 года — раздел «Нам доверяют». */
export const trust2022: string[] = [
  "ЖК «Жетісу Лепсі»",
  "ЖК «Gulder»",
  "ЖК «Асылым премиум»",
  "ЖК «Asyl Tay»",
  "ЖК «Рахмет»",
  "ЖК «Daryn»",
  "ЖК «Курмет»",
  "ЖК «Инжу Ансар»",
];

export interface ProjectFilter {
  value: ProjectCategory | "all";
  label: string;
}

/** Фильтры по типу объекта. */
export const projectFilters: ProjectFilter[] = [
  { value: "all", label: "Все объекты" },
  { value: "residential", label: "Жилые комплексы" },
  { value: "public", label: "Общественные" },
  { value: "education", label: "Образование" },
  { value: "sport", label: "Спортивные" },
  { value: "hospitality", label: "Гостиницы" },
];
