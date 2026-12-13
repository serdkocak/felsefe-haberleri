import type { Metadata } from "next";

import { CategoryView } from "@/components/pages/category-view";
import { getCategories, getCategoryBySlug } from "@/lib/queries";

// Sayfa önceden üretilir ve CDN'den sunulur; ziyaretler sunucuyu ve veritabanını
// çalıştırmaz. Tarihe bağlı bölümler (yaklaşan etkinlikler, ödül takvimi) için
// günde bir kez arka planda yenilenir.
export const revalidate = 10800;

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((category) => ({ slug: category.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return { title: "Bölüm bulunamadı" };

  return {
    title: category.name,
    description: category.description ?? undefined,
    alternates: { canonical: `/kategori/${slug}` },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  return <CategoryView slug={slug} currentPage={1} />;
}
