import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { CategoryView } from "@/components/pages/category-view";
import { getCategoryBySlug } from "@/lib/queries";
import { parsePageParam } from "@/lib/utils";

// Sayfa önceden üretilir ve CDN'den sunulur; ziyaretler sunucuyu ve veritabanını
// çalıştırmaz. Tarihe bağlı bölümler (yaklaşan etkinlikler, ödül takvimi) için
// günde bir kez arka planda yenilenir.
export const revalidate = 10800;

/** Arşiv sayfaları ilk ziyarette üretilir, sonra önbellekten sunulur. */
export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ slug: string; page: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, page } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return { title: "Bölüm bulunamadı" };

  return {
    title: `${category.name} — Sayfa ${page}`,
    alternates: { canonical: `/kategori/${slug}/sayfa/${page}` },
  };
}

export default async function CategoryArchivePage({ params }: Props) {
  const { slug, page } = await params;
  const currentPage = parsePageParam(page);
  if (!currentPage) notFound();
  if (currentPage === 1) redirect(`/kategori/${slug}`);

  return <CategoryView slug={slug} currentPage={currentPage} />;
}
