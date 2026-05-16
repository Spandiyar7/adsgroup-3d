import { siteConfig } from "@/config/site";
import { quoteLines, type QuoteData } from "@/lib/whatsapp";

/** Базовая ссылка mailto на основной адрес компании. */
export function mailtoLink(subject: string, body: string): string {
  return `mailto:${siteConfig.emails[0]}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}

/** Ссылка mailto с данными заявки из формы. */
export function mailtoQuote(d: QuoteData): string {
  const body = [
    "Здравствуйте!",
    "",
    "Заявка с сайта ADS Group:",
    "",
    ...quoteLines(d),
  ].join("\n");
  return mailtoLink("Заявка с сайта ADS Group", body);
}

/** Ссылка mailto с привязкой к товару/категории. */
export function mailtoProduct(name: string): string {
  return mailtoLink(
    `Запрос по продукции: ${name}`,
    `Здравствуйте! Интересует: ${name}. Подскажите наличие, цену и условия поставки.`,
  );
}
