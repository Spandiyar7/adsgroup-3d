import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { catalog } from "@/data/catalog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.siteUrl;
  const now = new Date();

  const staticRoutes = [
    "",
    "/catalog",
    "/projects",
    "/technical-info",
    "/where-to-buy",
    "/about",
    "/contacts",
  ];

  const pages: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));

  const categories: MetadataRoute.Sitemap = catalog.map((category) => ({
    url: `${base}/catalog/${category.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...pages, ...categories];
}
