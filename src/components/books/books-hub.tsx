import Link from "next/link";

import { BookRow } from "@/components/books/book-row";
import { BookThumb } from "@/components/books/book-thumb";
import { CoverImage } from "@/components/cover-image";
import { Pagination } from "@/components/pagination";
import {
  SHELVES,
  authorOf,
  groupBooks,
  hasLivePost,
  originYear,
  pickBookOfWeek,
  pickNewArrivals,
  type ShelfKey,
} from "@/lib/books";
import { cn, formatDate } from "@/lib/utils";
import type { BookSummary, CategoryWithCount, PaginationMeta, PostListItem } from "@/types/content";

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
const kicker = "text-[11px] font-semibold tracking-[0.2em] text-accent uppercase";
const sectionTitle = "font-serif text-2xl font-bold text-ink";

/** Kitap kategorisinin ilk sayfası: kitap keşif merkezi. */
export function BooksHub({
  books,
  posts,
  pagination,
  categories,
  now = new Date(),
}: {
  books: BookSummary[];
  posts: PostListItem[];
  pagination: PaginationMeta;
  categories: CategoryWithCount[];
  now?: Date;
}) {
  const thisYear = now.getFullYear();
  const shelves = groupBooks(books, thisYear);
  const bookOfWeek = pickBookOfWeek(books, now);
  const arrivals = pickNewArrivals(books, thisYear, bookOfWeek?.id ?? null, 4);
  const topNews = posts.slice(0, 3);
  const moreNews = posts.slice(3);

  const filters: { label: string; href: string }[] = [
    { label: "Tümü", href: "#raflar" },
    ...SHELVES.map((s) => ({ label: s.short, href: `#raf-${s.key}` })),
  ];

  return (
    <>
      {/* 1. Kompakt giriş */}
      <header className="border-b border-line pt-8 pb-5">
        <p className={kicker}>Kategori</p>
        <h1 className="mt-2 font-serif text-3xl font-bold sm:text-4xl">Felsefe Kitapları</h1>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted">
          Yeni çıkan uluslararası, yerli ve çeviri felsefe kitapları; tanıtımlar, seçkiler ve temel eserler.
        </p>
        <nav aria-label="Kitap rafları" className="mt-5 -mb-px overflow-x-auto">
          <ul className="flex gap-1 text-sm whitespace-nowrap">
            {filters.map((f) => (
              <li key={f.href}>
                <a
                  href={f.href}
                  className={`inline-block border-b-2 border-transparent px-3 py-2 text-ink-soft transition-colors hover:border-accent hover:text-accent ${focus}`}
                >
                  {f.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* 2. Haftanın Kitabı + Yeni Çıkanlar */}
      <div className="grid gap-10 py-10 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-14">
        {bookOfWeek ? <BookOfWeek book={bookOfWeek} now={now} /> : <div />}

        <section aria-labelledby="yeni-cikanlar">
          <div className="flex items-baseline justify-between border-b-2 border-ink pb-2">
            <h2 id="yeni-cikanlar" className="font-serif text-xl font-bold">
              Yeni Çıkanlar
            </h2>
          </div>
          {arrivals.length === 0 ? (
            <p className="py-4 text-sm text-muted">Henüz kitap kaydı yok.</p>
          ) : (
            <ul className="divide-y divide-line">
              {arrivals.map((b) => (
                <BookRow key={b.id} book={b} />
              ))}
            </ul>
          )}
          <a href="#raflar" className={`mt-3 inline-block text-sm font-medium text-accent hover:underline ${focus}`}>
            Tüm yeni çıkanları gör →
          </a>
        </section>
      </div>

      {/* 3. Kitap Haberleri */}
      {topNews.length > 0 && (
        <section aria-labelledby="kitap-haberleri" className="border-t border-line py-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="kitap-haberleri" className={sectionTitle}>
                Kitap Haberleri
              </h2>
              <p className="mt-1 text-sm text-muted">Yeni yayınlar, seçkiler, söyleşiler ve felsefe yayıncılığından notlar.</p>
            </div>
            <a href="#kitap-haberleri-arsiv" className={`text-sm font-medium text-accent hover:underline ${focus}`}>
              Tüm kitap haberleri →
            </a>
          </div>
          <div className="mt-6 grid gap-8 md:grid-cols-3">
            {topNews.map((p) => (
              <NewsCard key={p.id} post={p} />
            ))}
          </div>
        </section>
      )}

      {/* 4. Rafı Keşfet */}
      <section id="raflar" aria-labelledby="rafi-kesfet" className="scroll-mt-24 border-t border-line py-10">
        <h2 id="rafi-kesfet" className={sectionTitle}>
          Rafı Keşfet
        </h2>
        <ul className="mt-6 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {SHELVES.map((s) => (
            <li key={s.key} className="border-b border-line sm:odd:border-r lg:border-r lg:last:border-r-0">
              <a href={`#raf-${s.key}`} className={`group block h-full p-5 transition-colors hover:bg-surface ${focus}`}>
                <p className="font-serif text-3xl font-bold text-accent">{shelves[s.key].length}</p>
                <p className="mt-1 text-xs tracking-wide text-muted uppercase">kitap</p>
                <h3 className="mt-3 font-serif text-base leading-snug font-bold group-hover:text-accent">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.blurb}</p>
                <span className="mt-3 inline-block text-sm font-medium text-accent">Rafa git →</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* 5. Yerli ve çeviri: iki güçlü ana bölüm */}
      <div className="grid gap-12 border-t border-line py-10 lg:grid-cols-2 lg:gap-14">
        {(["domestic", "translation"] as ShelfKey[]).map((key) => (
          <RowShelf key={key} shelfKey={key} books={shelves[key]} />
        ))}
      </div>

      {/* 6. Uluslararası tam raf */}
      <DetailedShelf shelfKey="international" books={shelves.international} now={now} />

      {/* 7. Önemli kitaplar: sakin, ikincil raf */}
      <section id="raf-classic" aria-labelledby="baslik-classic" className="scroll-mt-24 border-t border-line py-10">
        <ShelfHeading shelfKey="classic" count={shelves.classic.length} quiet />
        {shelves.classic.length === 0 ? (
          <p className="mt-4 text-sm text-muted">Bu rafta henüz kitap yok.</p>
        ) : (
          <Expandable
            items={shelves.classic}
            visible={6}
            listClass="mt-4 grid gap-x-10 divide-y divide-line md:grid-cols-2 md:divide-y-0"
            render={(b) => <BookRow key={b.id} book={b} />}
          />
        )}
      </section>

      {/* 8. Kitap haberleri arşivi */}
      <section id="kitap-haberleri-arsiv" aria-labelledby="baslik-arsiv" className="scroll-mt-24 border-t border-line py-10">
        <h2 id="baslik-arsiv" className={sectionTitle}>
          Tüm Kitap Haberleri
        </h2>
        {moreNews.length > 0 && (
          <ul className="mt-4 divide-y divide-line">
            {moreNews.map((p) => (
              <li key={p.id} className="py-3">
                <Link href={`/haber/${p.slug}`} className={`group flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6 ${focus}`}>
                  <time dateTime={p.publishedAt?.toISOString()} className="shrink-0 text-xs text-muted sm:w-32">
                    {formatDate(p.publishedAt)}
                  </time>
                  <span className="font-serif text-base leading-snug font-bold group-hover:text-accent">{p.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        <Pagination pagination={pagination} basePath="/kategori/yeni-kitaplar" />
      </section>

      {/* 9. Öteki bölümler: ikincil ve sakin */}
      <nav aria-label="Sitenin öteki bölümleri" className="border-t border-line py-8">
        <p className="text-xs font-semibold tracking-widest text-muted uppercase">Öteki bölümler</p>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {categories
            .filter((c) => c.slug !== "yeni-kitaplar")
            .map((c) => (
              <li key={c.id}>
                <Link href={`/kategori/${c.slug}`} className={`text-ink-soft hover:text-accent ${focus}`}>
                  {c.name}
                </Link>
              </li>
            ))}
        </ul>
      </nav>
    </>
  );
}

function BookOfWeek({ book, now }: { book: BookSummary; now: Date }) {
  const author = authorOf(book);
  const live = hasLivePost(book, now);
  const facts: [string, string | null][] = [
    ["Yayınevi", book.publisher],
    ["Dil", book.language],
    ["Yıl", book.year ? String(book.year) : null],
    ["Çeviri", book.translator],
  ];
  return (
    <section aria-labelledby="haftanin-kitabi" className="self-start border border-line bg-surface p-5 sm:p-7">
      <p className={kicker} id="haftanin-kitabi">
        Haftanın Kitabı
      </p>
      <div className="mt-4 flex gap-5 sm:gap-7">
        <BookThumb book={book} size="lg" priority />
        <div className="min-w-0 flex-1">
          <h3 className="font-serif text-2xl leading-tight font-bold sm:text-3xl">{book.title}</h3>
          {book.originalTitle && book.originalTitle !== book.title && (
            <p className="mt-1 text-sm text-muted italic">{book.originalTitle}</p>
          )}
          {author && <p className="mt-2 text-base text-ink-soft">{author}</p>}
          <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
            {facts
              .filter(([, v]) => v)
              .map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-ink">{v}</dd>
                </div>
              ))}
          </dl>
          {book.description && <p className="mt-4 line-clamp-3 text-base leading-relaxed text-ink-soft">{book.description}</p>}
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              href={`/kitap/${book.slug}`}
              className={`inline-block bg-ink px-4 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-accent ${focus}`}
            >
              Kitabı incele
            </Link>
            {live && book.post && (
              <Link href={`/haber/${book.post.slug}`} className={`text-sm font-medium text-accent hover:underline ${focus}`}>
                Tanıtım yazısını oku →
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function NewsCard({ post }: { post: PostListItem }) {
  return (
    <article className="group flex flex-col">
      {post.coverImage && (
        <Link href={`/haber/${post.slug}`} tabIndex={-1} aria-hidden className="relative block aspect-[16/9] overflow-hidden border border-line bg-surface">
          <CoverImage src={post.coverImage} sizes="(max-width: 768px) 100vw, 33vw" />
        </Link>
      )}
      <time dateTime={post.publishedAt?.toISOString()} className={cn("text-xs text-muted", post.coverImage && "mt-3")}>
        {formatDate(post.publishedAt)}
      </time>
      <h3 className="mt-1.5 font-serif text-lg leading-snug font-bold">
        <Link href={`/haber/${post.slug}`} className={`hover:text-accent ${focus}`}>
          {post.title}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{post.summary}</p>
      <Link href={`/haber/${post.slug}`} className={`mt-2 text-sm font-medium text-accent hover:underline ${focus}`} aria-label={`Oku: ${post.title}`}>
        Oku →
      </Link>
    </article>
  );
}

function ShelfHeading({ shelfKey, count, quiet }: { shelfKey: ShelfKey; count: number; quiet?: boolean }) {
  const s = SHELVES.find((x) => x.key === shelfKey)!;
  return (
    <div className={cn("border-b pb-2", quiet ? "border-line" : "border-ink border-b-2")}>
      <div className="flex items-baseline justify-between gap-3">
        <h2 id={`baslik-${shelfKey}`} className={cn("font-serif font-bold", quiet ? "text-lg text-ink-soft" : "text-xl")}>
          {s.title}
        </h2>
        <span className="shrink-0 text-xs text-muted">{count} kitap</span>
      </div>
      <p className="mt-0.5 text-xs text-muted">{s.blurb}</p>
    </div>
  );
}

/** İlk birkaç kayıt görünür; gerisi "Tümünü gör" ile açılır (JavaScript gerektirmez). */
function Expandable({
  items,
  visible,
  listClass,
  render,
  moreLabel = "Tümünü gör",
}: {
  items: BookSummary[];
  visible: number;
  listClass: string;
  render: (b: BookSummary) => React.ReactNode;
  moreLabel?: string;
}) {
  const head = items.slice(0, visible);
  const rest = items.slice(visible);
  return (
    <>
      <ul className={listClass}>{head.map(render)}</ul>
      {rest.length > 0 && (
        <details className="group/more mt-2">
          <summary className={`cursor-pointer list-none py-2 text-sm font-medium text-accent hover:underline ${focus}`}>
            <span className="group-open/more:hidden">
              {moreLabel} ({items.length}) →
            </span>
            <span className="hidden group-open/more:inline">Daha az göster ↑</span>
          </summary>
          <ul className={listClass}>{rest.map(render)}</ul>
        </details>
      )}
    </>
  );
}

function RowShelf({ shelfKey, books }: { shelfKey: ShelfKey; books: BookSummary[] }) {
  return (
    <section id={`raf-${shelfKey}`} aria-labelledby={`baslik-${shelfKey}`} className="scroll-mt-24">
      <ShelfHeading shelfKey={shelfKey} count={books.length} />
      {books.length === 0 ? (
        <p className="mt-4 text-sm text-muted">Bu rafta henüz kitap yok.</p>
      ) : (
        <Expandable items={books} visible={4} listClass="divide-y divide-line" render={(b) => <BookRow key={b.id} book={b} note />} />
      )}
    </section>
  );
}

function DetailedShelf({ shelfKey, books, now }: { shelfKey: ShelfKey; books: BookSummary[]; now: Date }) {
  let lastYear: number | null | undefined;
  const render = (b: BookSummary) => {
    const y = originYear(b);
    const showYear = y !== lastYear;
    lastYear = y;
    return <BookRecord key={b.id} book={b} year={showYear ? y : undefined} now={now} />;
  };
  return (
    <section id={`raf-${shelfKey}`} aria-labelledby={`baslik-${shelfKey}`} className="scroll-mt-24 border-t border-line py-10">
      <ShelfHeading shelfKey={shelfKey} count={books.length} />
      {books.length === 0 ? (
        <p className="mt-4 text-sm text-muted">Bu rafta henüz kitap yok.</p>
      ) : (
        <Expandable items={books} visible={6} listClass="max-w-4xl" render={render} moreLabel="Daha fazla göster" />
      )}
    </section>
  );
}

function BookRecord({ book, year, now }: { book: BookSummary; year?: number | null; now: Date }) {
  const author = authorOf(book);
  const meta = [book.publisher, book.language].filter(Boolean).join(" · ");
  return (
    <li className="list-none">
      {year !== undefined && (
        <div className="mt-6 mb-1 flex items-center gap-3" aria-hidden>
          <span className="font-serif text-lg font-bold text-accent">{year ?? "Tarihsiz"}</span>
          <span className="h-px flex-1 bg-line" />
        </div>
      )}
      <article className="flex gap-5 border-b border-line py-5">
        <BookThumb book={book} size="md" />
        <div className="min-w-0 flex-1">
          <h3 className="font-serif text-lg leading-snug font-bold">
            <Link href={`/kitap/${book.slug}`} className={`hover:text-accent ${focus}`}>
              {book.title}
            </Link>
          </h3>
          {book.originalTitle && book.originalTitle !== book.title && <p className="mt-0.5 text-sm text-muted italic">{book.originalTitle}</p>}
          {author && <p className="mt-1 text-sm text-ink-soft">{author}</p>}
          <p className="mt-1 text-xs text-muted">
            {meta}
            {book.year ? `${meta ? " · " : ""}${book.year}` : ""}
            {book.translator ? ` · Çeviri: ${book.translator}` : ""}
          </p>
          {book.description && <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-soft">{book.description}</p>}
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs">
            {hasLivePost(book, now) && book.post && (
              <Link href={`/haber/${book.post.slug}`} className={`text-accent hover:underline ${focus}`}>
                Tanıtım yazısı →
              </Link>
            )}
            {book.link && (
              <a href={book.link} target="_blank" rel="noopener noreferrer" className={`text-muted hover:text-accent hover:underline ${focus}`}>
                Yayıncı / kitapçı sayfası ↗<span className="sr-only"> (yeni sekmede açılır)</span>
              </a>
            )}
          </div>
        </div>
      </article>
    </li>
  );
}
