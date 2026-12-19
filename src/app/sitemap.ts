import type { MetadataRoute } from "next";

import { getAllBookSlugs, getAllPhilosopherSlugs, getCategories, getPostFeed } from "@/lib/queries";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/**
 * Dinamik site haritası — haber, bölüm ve filozof adresleri veritabanından üretilir.
 *
 * Harita günde bir kez yeniden üretilir (ISR); her tarayıcı isteğinde veritabanına
 * gidilmez. Veritabanına ulaşılamazsa aşağıdaki sabit harita döner.
 *
 * Veritabanına ulaşılamazsa yalnızca sabit sayfaları içeren küçük bir harita döner.
 */
export const revalidate = 10800;

/** Veritabanından bağımsız, her zaman geçerli sayfalar. */
const staticEntries: MetadataRoute.Sitemap = [
  { url: siteUrl, changeFrequency: "hourly", priority: 1 },
  { url: `${siteUrl}/filozoflar`, changeFrequency: "weekly", priority: 0.6 },
  { url: `${siteUrl}/kitaplar`, changeFrequency: "weekly", priority: 0.6 },
  { url: `${siteUrl}/konferanslar`, changeFrequency: "daily", priority: 0.7 },
  { url: `${siteUrl}/hakkinda`, changeFrequency: "yearly", priority: 0.3 },
  { url: `${siteUrl}/iletisim`, changeFrequency: "yearly", priority: 0.3 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  try {
    const [posts, philosopherSlugs, categories, bookSlugs] = await Promise.all([
      getPostFeed(),
      getAllPhilosopherSlugs(),
      getCategories(),
      getAllBookSlugs(),
    ]);

    return [
      ...staticEntries,
      ...categories.map((category) => ({
        url: `${siteUrl}/kategori/${category.slug}`,
        changeFrequency: "daily" as const,
        priority: 0.7,
      })),
      ...philosopherSlugs.map((slug) => ({
        url: `${siteUrl}/filozof/${slug}`,
        changeFrequency: "weekly" as const,
        priority: 0.6,
      })),
      ...bookSlugs.map((slug) => ({
        url: `${siteUrl}/kitap/${slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.5,
      })),
      ...posts.map((post) => ({
        url: `${siteUrl}/haber/${post.slug}`,
        lastModified: post.publishedAt ?? undefined,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
    ];
  } catch (error) {
    console.warn("[sitemap] veritabanı okunamadı, sabit harita döndürüldü:", error);
    return staticEntries;
  }
}
