import type { Metadata } from "next";

import { TagView } from "@/components/pages/tag-view";
import { getTagBySlug, getTags } from "@/lib/queries";

// Sayfa derleme sırasında bir kez üretilir ve CDN'den sunulur; ziyaretler sunucuyu
// ve veritabanını çalıştırmaz. İçerik yalnızca yeni yayınla değişir.
export const revalidate = false;

export async function generateStaticParams() {
  const tags = await getTags(500);
  return tags.map((tag) => ({ slug: tag.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tag = await getTagBySlug(slug);
  return {
    title: tag ? `${tag.name} etiketi` : "Etiket bulunamadı",
    alternates: { canonical: `/etiket/${slug}` },
  };
}

export default async function TagPage({ params }: Props) {
  const { slug } = await params;
  return <TagView slug={slug} currentPage={1} />;
}
