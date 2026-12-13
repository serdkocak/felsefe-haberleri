import { getPostFeed } from "@/lib/queries";
import { SITE_NAME, SITE_URL, xmlEscape } from "@/lib/seo";

/**
 * Google Haberler site haritası: yalnızca son iki günün haberleri (Google'ın kuralı).
 * Günde dört kez yenilenir; her istekte veritabanına gidilmez.
 */
export const revalidate = 21600;

const TWO_DAYS = 2 * 24 * 60 * 60 * 1000;

export async function GET() {
  let items = "";

  try {
    const posts = await getPostFeed(200);
    const since = Date.now() - TWO_DAYS;

    items = posts
      .filter((post) => post.publishedAt && post.publishedAt.getTime() >= since)
      .map(
        (post) => `  <url>
    <loc>${SITE_URL}/haber/${xmlEscape(post.slug)}</loc>
    <news:news>
      <news:publication>
        <news:name>${xmlEscape(SITE_NAME)}</news:name>
        <news:language>tr</news:language>
      </news:publication>
      <news:publication_date>${post.publishedAt!.toISOString()}</news:publication_date>
      <news:title>${xmlEscape(post.title)}</news:title>
    </news:news>
  </url>`,
      )
      .join("\n");
  } catch (error) {
    console.warn("[news-sitemap] veritabanı okunamadı:", error);
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${items}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=21600, stale-while-revalidate=86400",
    },
  });
}
