import { getPostFeed } from "@/lib/queries";
import { SITE_NAME, SITE_URL, xmlEscape } from "@/lib/seo";

/** RSS beslemesi: son 40 haber. İçerik yalnızca yeni yayınla değişir. */
export const revalidate = 10800;

export async function GET() {
  let items = "";
  let lastBuild = new Date();

  try {
    const posts = await getPostFeed(40);
    if (posts[0]?.publishedAt) lastBuild = posts[0].publishedAt;

    items = posts
      .map(
        (post) => `    <item>
      <title>${xmlEscape(post.title)}</title>
      <link>${SITE_URL}/haber/${xmlEscape(post.slug)}</link>
      <guid isPermaLink="true">${SITE_URL}/haber/${xmlEscape(post.slug)}</guid>
      <category>${xmlEscape(post.category.name)}</category>
      ${post.publishedAt ? `<pubDate>${post.publishedAt.toUTCString()}</pubDate>` : ""}
      <description>${xmlEscape(post.summary)}</description>
    </item>`,
      )
      .join("\n");
  } catch (error) {
    console.warn("[rss] veritabanı okunamadı:", error);
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xmlEscape(SITE_NAME)}</title>
    <link>${SITE_URL}</link>
    <description>Türkiye'den ve dünyadan güncel felsefe haberleri, çağdaş filozoflar, kitaplar, konferanslar ve ödüller.</description>
    <language>tr</language>
    <lastBuildDate>${lastBuild.toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
