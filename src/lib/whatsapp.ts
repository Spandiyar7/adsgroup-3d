import { siteConfig } from "@/config/site";

/** Сообщение по умолчанию для WhatsApp. */
export const DEFAULT_WHATSAPP_MESSAGE =
  "Здравствуйте! Хочу получить консультацию по продукции ADS Group.";

/** Данные заявки — общий формат для WhatsApp и e-mail. */
export interface QuoteData {
  name?: string;
  phone?: string;
  email?: string;
  company?: string;
  objectType?: string;
  products?: string;
  comment?: string;
}

/** Базовая ссылка на WhatsApp с произвольным текстом. */
export function whatsappLink(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Ссылка на WhatsApp с привязкой к конкретному товару/категории. */
export function whatsappProductLink(name: string): string {
  return whatsappLink(
    `Здравствуйте! Интересует: ${name}. Подскажите наличие, цену и условия поставки.`,
  );
}

/** Собирает структурированный список строк заявки. */
export function quoteLines(d: QuoteData): string[] {
  return [
    d.name ? `Имя: ${d.name}` : null,
    d.phone ? `Телефон: ${d.phone}` : null,
    d.email ? `Email: ${d.email}` : null,
    d.company ? `Компания: ${d.company}` : null,
    d.objectType ? `Тип объекта: ${d.objectType}` : null,
    d.products ? `Что нужно подобрать: ${d.products}` : null,
    d.comment ? `Комментарий: ${d.comment}` : null,
  ].filter((v): v is string => Boolean(v));
}

/** Ссылка на WhatsApp с данными заявки из формы. */
export function whatsappQuoteLink(d: QuoteData): string {
  const message = [
    "Здравствуйте! Заявка с сайта ADS Group.",
    "",
    ...quoteLines(d),
  ].join("\n");
  return whatsappLink(message);
}
