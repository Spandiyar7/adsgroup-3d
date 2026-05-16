/**
 * Единый источник данных о компании.
 * Все контакты берутся ОТСЮДА — не дублируйте телефоны и адреса в компонентах.
 */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://adsgroup.kz";

export const siteConfig = {
  brandName: "ADS Group",
  legalName: "ТОО «ADS Group»",
  city: "Астана",
  address: "РК, г. Астана, ул. Калба, 16",
  emails: ["info@adsgroup.kz", "ads_group2020@mail.ru"],
  phones: ["+7 777 533 34 40", "+7 701 524 00 83", "+7 777 533 34 41"],
  whatsapp: "7775333440",
  siteUrl,
  mainActivity: "Инженерная сантехника, поставка и монтаж инженерных сетей",
} as const;

export type SiteConfig = typeof siteConfig;
