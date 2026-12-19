import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { BookThumb } from "@/components/books/book-thumb";
import { Container } from "@/components/container";
import { SHELVES, authorOf, hasLivePost, shelfOf } from "@/lib/books";
import { getAllBookSlugs, getBookBySlug } from "@/lib/queries";
import { formatDate } from "@/lib/utils";

// Kitap sayfaları derleme sırasında üretilir; içerik yalnızca yeni yayınla değişir.
export const revalidate = false;

export async function generateStaticParams() {
  const slugs = await getAllBookSlugs();
  return slugs.map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const book = await getBookBySlug(slug);
  if (!book) return { title: "Kitap bulunamadı" };
  const author = authorOf(book);
  return {
    title: author ? `${book.title} — ${author}` : book.title,
    description: book.description ?? undefined,
    alternates: { canonical: `/kitap/${slug}` },
  };
}

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export default async function BookPage({ params }: Props) {
  const { slug } = await params;
  const book = await getBookBySlug(slug);
  if (!book) notFound();

  const now = new Date();
  const author = authorOf(book);
  const shelf = SHELVES.find((s) => s.key === shelfOf(book, now.getFullYear()))!;
  const facts: [string, string | null][] = [
    ["Yazar", author],
    ["Özgün adı", book.originalTitle && book.originalTitle !== book.title ? book.originalTitle : null],
    ["Yayınevi", book.publisher],
    ["Dil", book.language],
    ["Çeviri", book.translator],
    ["Bu baskı", book.year ? String(book.year) : null],
    ["İlk baskı", book.originalYear && book.originalYear !== book.year ? String(book.originalYear) : null],
  ];

  return (
    <Container size="default">
      <nav aria-label="Konum" className="pt-8 text-sm text-muted">
        <Link href="/kategori/yeni-kitaplar" className={`hover:text-accent ${focus}`}>
          Felsefe Kitapları
        </Link>
        <span aria-hidden> / </span>
        <Link href={`/kategori/yeni-kitaplar#raf-${shelf.key}`} className={`hover:text-accent ${focus}`}>
          {shelf.short}
        </Link>
      </nav>

      <article className="grid gap-8 border-b border-line py-8 sm:grid-cols-[176px_minmax(0,1fr)] sm:gap-10">
        <BookThumb book={book} size="lg" priority className="mx-auto sm:mx-0" />
        <div className="min-w-0 max-w-2xl">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-accent uppercase">{shelf.title}</p>
          <h1 className="mt-2 font-serif text-3xl leading-tight font-bold sm:text-4xl">{book.title}</h1>
          <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-5 gap-y-1.5 text-sm">
            {facts
              .filter(([, v]) => v)
              .map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-ink">
                    {k === "Yazar" && !book.author && book.philosopher ? (
                      <Link href={`/filozof/${book.philosopher.slug}`} className={`text-accent hover:underline ${focus}`}>
                        {v}
                      </Link>
                    ) : (
                      v
                    )}
                  </dd>
                </div>
              ))}
          </dl>
          {book.description && <p className="mt-6 text-base leading-relaxed text-ink-soft">{book.description}</p>}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
            {hasLivePost(book, now) && book.post && (
              <Link
                href={`/haber/${book.post.slug}`}
                className={`inline-block bg-ink px-4 py-2.5 font-semibold text-paper transition-colors hover:bg-accent ${focus}`}
              >
                Tanıtım yazısını oku{book.post.publishedAt ? ` · ${formatDate(book.post.publishedAt)}` : ""}
              </Link>
            )}
            {book.link && (
              <a href={book.link} target="_blank" rel="noopener noreferrer" className={`text-accent hover:underline ${focus}`}>
                Yayıncı / kitapçı sayfası ↗<span className="sr-only"> (yeni sekmede açılır)</span>
              </a>
            )}
          </div>
        </div>
      </article>

      <p className="py-8 text-sm">
        <Link href={`/kategori/yeni-kitaplar#raf-${shelf.key}`} className={`text-accent hover:underline ${focus}`}>
          ← {shelf.title}
        </Link>
      </p>
    </Container>
  );
}
