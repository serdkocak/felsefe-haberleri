import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { HomeView } from "@/components/pages/home-view";
import { parsePageParam } from "@/lib/utils";

// Sayfa önceden üretilir ve CDN'den sunulur; ziyaretler sunucuyu ve veritabanını
// çalıştırmaz. Tarihe bağlı bölümler (yaklaşan etkinlikler, ödül takvimi) için
// günde bir kez arka planda yenilenir.
export const revalidate = 10800;

/** Arşiv sayfaları ilk ziyarette üretilir, sonra önbellekten sunulur. */
export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ page: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page } = await params;
  return { title: `Son Haberler — Sayfa ${page}`, alternates: { canonical: `/sayfa/${page}` } };
}

export default async function HomeArchivePage({ params }: Props) {
  const { page } = await params;
  const currentPage = parsePageParam(page);
  if (!currentPage) notFound();
  if (currentPage === 1) redirect("/");

  return <HomeView currentPage={currentPage} />;
}
