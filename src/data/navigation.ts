export interface NavLink {
  href: string;
  label: string;
}

/** Основная навигация сайта. */
export const navLinks: NavLink[] = [
  { href: "/catalog", label: "Каталог" },
  { href: "/projects", label: "Проекты" },
  { href: "/technical-info", label: "Тех. информация" },
  { href: "/where-to-buy", label: "Где купить" },
  { href: "/about", label: "О компании" },
  { href: "/contacts", label: "Контакты" },
];
