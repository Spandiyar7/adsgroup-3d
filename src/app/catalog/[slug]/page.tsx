import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { catalog, getCategory, getRelatedCategories } from "@/data/catalog";
import { getDocument } from "@/data/documents";
import type { TechDoc } from "@/types/document";
import { pageMetadata } from "@/lib/seo";
import { CategoryDetail } from "@/components/catalog/CategoryDetail";

/** Статическая генерация всех страниц категорий. */
export function generateStaticParams() {
  return catalog.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) {
    return { title: "Категория не найдена" };
  }
  return pageMetadata({
    title: category.title,
    description: category.description,
    path: `/catalog/${category.slug}`,
  });
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const related = getRelatedCategories(slug, 3);
  const docs = category.documents
    .map(getDocument)
    .filter((doc): doc is TechDoc => doc !== undefined);

  return <CategoryDetail category={category} related={related} docs={docs} />;
}
