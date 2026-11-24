import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { TagView } from "@/components/pages/tag-view";
import { getTagBySlug } from "@/lib/queries";
import { parsePageParam } from "@/lib/utils";

// Sayfa derleme sırasında bir kez üretilir ve CDN'den sunulur; ziyaretler sunucuyu
// ve veritabanını çalıştırmaz. İçerik yalnızca yeni yayınla değişir.
export const revalidate = false;

/** Arşiv sayfaları ilk ziyarette üretilir, sonra önbellekten sunulur. */
export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ slug: string; page: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, page } = await params;
  const tag = await getTagBySlug(slug);
  return { title: tag ? `${tag.name} etiketi — Sayfa ${page}` : "Etiket bulunamadı" };
}

export default async function TagArchivePage({ params }: Props) {
  const { slug, page } = await params;
  const currentPage = parsePageParam(page);
  if (!currentPage) notFound();
  if (currentPage === 1) redirect(`/etiket/${slug}`);

  return <TagView slug={slug} currentPage={currentPage} />;
}
