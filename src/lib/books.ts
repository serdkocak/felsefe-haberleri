import type { BookSummary } from "@/types/content";

/** "Yeni" sayılacak azami yaş (yıl). Ölçüt ilk baskının yılıdır, eldeki baskının değil. */
export const NEW_WINDOW_YEARS = 3;

export type ShelfKey = "international" | "domestic" | "translation" | "classic";

export const SHELVES: { key: ShelfKey; title: string; short: string; blurb: string }[] = [
  { key: "international", title: "Yeni Çıkan Uluslararası Felsefe Kitapları", short: "Uluslararası", blurb: "Son üç yılda yabancı dillerde yayımlanan kitaplar." },
  { key: "domestic", title: "Türkiye'de Yeni Çıkan Felsefe Kitapları", short: "Yerli", blurb: "Son üç yılda Türkçe yazılmış telif kitaplar." },
  { key: "translation", title: "Yeni Çıkan Çeviri Felsefe Kitapları", short: "Çeviri", blurb: "Aslı son üç yılda yayımlanmış ve Türkçeye çevrilmiş kitaplar." },
  { key: "classic", title: "Önemli Felsefe Kitapları", short: "Temel eserler", blurb: "İlk baskısı üç yıldan eski temel eserler, yeni baskı ve çeviriler." },
];

/** Sıralama ve yaş hesabında esas alınan yıl: ilk baskı, yoksa eldeki baskı. */
export function originYear(book: BookSummary): number | null {
  return book.originalYear ?? book.year ?? null;
}

export function isTurkish(book: BookSummary): boolean {
  return (book.language ?? "").toLocaleLowerCase("tr-TR").startsWith("türk");
}

export function isTranslation(book: BookSummary): boolean {
  if (book.translator) return true;
  return Boolean(book.originalTitle && book.originalTitle.trim() !== book.title.trim());
}

export function shelfOf(book: BookSummary, thisYear: number): ShelfKey {
  const y = originYear(book);
  if (y === null || y < thisYear - NEW_WINDOW_YEARS) return "classic";
  if (!isTurkish(book)) return "international";
  return isTranslation(book) ? "translation" : "domestic";
}

/** Raf içi sıralama: ilk baskı yılı, sonra tanıtım tarihi (yeniden eskiye). */
export function byRecency(a: BookSummary, b: BookSummary): number {
  const ya = originYear(a) ?? -1;
  const yb = originYear(b) ?? -1;
  if (yb !== ya) return yb - ya;
  return addedAt(b) - addedAt(a);
}

/** Kitabın sitede ne zaman yer aldığı: tanıtım haberinin tarihi, yoksa kaydın oluşturulma tarihi. */
export function addedAt(book: BookSummary): number {
  return book.post?.publishedAt?.getTime() ?? book.createdAt?.getTime() ?? 0;
}

/** Yazar: kayıttaki yazar alanı, yoksa bağlı filozof. Uydurma yapılmaz; ikisi de yoksa boş döner. */
export function authorOf(book: BookSummary): string | null {
  return book.author ?? book.philosopher?.name ?? null;
}

/** Tanıtım haberi yayında mı? (İleri tarihli haberlere bağlantı verilmez.) */
export function hasLivePost(book: BookSummary, now: Date): boolean {
  return Boolean(book.post?.publishedAt && book.post.publishedAt.getTime() <= now.getTime());
}

export function groupBooks(books: BookSummary[], thisYear: number): Record<ShelfKey, BookSummary[]> {
  const out: Record<ShelfKey, BookSummary[]> = { international: [], domestic: [], translation: [], classic: [] };
  for (const book of books) out[shelfOf(book, thisYear)].push(book);
  for (const key of Object.keys(out) as ShelfKey[]) out[key].sort(byRecency);
  return out;
}

/**
 * Haftanın Kitabı: önce elle işaretlenen (`bookOfWeek`) kayıt; yoksa geçici olarak
 * tanıtım yazısı yayında olan en güncel kitap.
 */
export function pickBookOfWeek(books: BookSummary[], now: Date): BookSummary | null {
  const chosen = books.filter((b) => b.bookOfWeek).sort((a, b) => addedAt(b) - addedAt(a));
  if (chosen[0]) return chosen[0];
  const withPost = books.filter((b) => hasLivePost(b, now)).sort((a, b) => addedAt(b) - addedAt(a));
  return withPost[0] ?? null;
}

/** Yeni çıkanlar: son eklenenlerden, yeni rafları sırayla dolaşarak dengeli bir seçim. */
export function pickNewArrivals(books: BookSummary[], thisYear: number, exclude: string | null, take = 4): BookSummary[] {
  const queues: Record<ShelfKey, BookSummary[]> = { international: [], domestic: [], translation: [], classic: [] };
  for (const b of [...books].sort((a, c) => addedAt(c) - addedAt(a))) {
    if (b.id === exclude) continue;
    queues[shelfOf(b, thisYear)].push(b);
  }
  const order: ShelfKey[] = ["international", "translation", "domestic"];
  const picked: BookSummary[] = [];
  while (picked.length < take && order.some((k) => queues[k].length > 0)) {
    for (const k of order) {
      const next = queues[k].shift();
      if (next && picked.length < take) picked.push(next);
    }
  }
  // Yeni raflar yetmezse temel eserlerden tamamla.
  while (picked.length < take && queues.classic.length > 0) picked.push(queues.classic.shift()!);
  return picked;
}

/** Kapak yoksa kitabın adından sırt rengi ve baş harfleri üretir. */
const SPINE_PALETTE = [
  "from-[#8f4b2e] to-[#5e2f1c]",
  "from-[#2f4858] to-[#1b2b35]",
  "from-[#6b5b3e] to-[#3d3322]",
  "from-[#4a5d4a] to-[#2b3a2b]",
  "from-[#5b3a5e] to-[#352137]",
  "from-[#7a6a2f] to-[#4a4019]",
  "from-[#3b5a6b] to-[#203642]",
  "from-[#7a3b3b] to-[#4a2222]",
];

export function spineFor(title: string): string {
  let hash = 0;
  for (const ch of title) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return SPINE_PALETTE[hash % SPINE_PALETTE.length];
}

export function initials(title: string): string {
  const words = title
    .replace(/[.,:;!?'"()\-–—]/g, "")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !/^(ve|ile|bir|the|and|of|de|du|la|le|der|die|das|un|une|üzerine|için)$/i.test(w));
  return words.slice(0, 2).map((w) => w[0]?.toLocaleUpperCase("tr-TR") ?? "").join("");
}
