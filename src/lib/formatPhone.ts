/** Превращает телефон в href для ссылки `tel:` (только цифры и +). */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

/** Отображаемый формат телефона. Телефоны в siteConfig уже отформатированы. */
export function formatPhone(phone: string): string {
  return phone.trim();
}
