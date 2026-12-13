/** Arama motorları için ortak yardımcılar. */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
export const SITE_NAME = "Felsefe Haberleri";

/** Göreli yolu tam adrese çevirir; zaten tam adresse dokunmaz. */
export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}

/** JSON-LD gövdesini <script> içine güvenle gömülecek metne çevirir. */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** XML metin düğümleri ve öznitelikleri için kaçış. */
export function xmlEscape(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/** Yayıncı kimliği: haber yapısal verisinde ve site genelinde kullanılır. */
export const publisherLd = {
  "@type": "NewsMediaOrganization",
  "@id": `${SITE_URL}/#yayinci`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: `${SITE_URL}/icon-512.png`, width: 512, height: 512 },
};
