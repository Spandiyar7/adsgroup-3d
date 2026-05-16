import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const DEFAULT_TITLE =
  "ADS Group — инженерная сантехника в Астане | Трубы PEX-a, фитинги, коллекторы";

export const DEFAULT_DESCRIPTION =
  "ADS Group поставляет инженерную сантехнику, трубы PEX-a, фитинги, коллекторы и арматуру для жилых, коммерческих и промышленных объектов в Казахстане.";

interface PageMetaInput {
  title: string;
  description: string;
  /** Путь без домена, например «/catalog». */
  path?: string;
}

/** Формирует Metadata страницы с canonical и Open Graph. */
export function pageMetadata({
  title,
  description,
  path,
}: PageMetaInput): Metadata {
  const url = path ? `${siteConfig.siteUrl}${path}` : siteConfig.siteUrl;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.brandName,
      locale: "ru_RU",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

/** Organization JSON-LD. */
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.legalName,
  alternateName: siteConfig.brandName,
  url: siteConfig.siteUrl,
  description: siteConfig.mainActivity,
  email: siteConfig.emails[0],
  telephone: siteConfig.phones[0],
  address: {
    "@type": "PostalAddress",
    streetAddress: "ул. Калба, 16",
    addressLocality: siteConfig.city,
    addressCountry: "KZ",
  },
  areaServed: "KZ",
};

/** LocalBusiness JSON-LD. */
export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: siteConfig.brandName,
  image: `${siteConfig.siteUrl}/opengraph-image`,
  url: siteConfig.siteUrl,
  telephone: siteConfig.phones[0],
  email: siteConfig.emails[0],
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "ул. Калба, 16",
    addressLocality: siteConfig.city,
    addressCountry: "KZ",
  },
};

/** BreadcrumbList JSON-LD. */
export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.siteUrl}${item.path}`,
    })),
  };
}

/** Product/category JSON-LD. */
export function productSchema(input: {
  name: string;
  description: string;
  path: string;
  brand: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: input.name,
    description: input.description,
    url: `${siteConfig.siteUrl}${input.path}`,
    brand: { "@type": "Brand", name: input.brand },
    category: "Инженерная сантехника",
  };
}
