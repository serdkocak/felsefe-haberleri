import Link from "next/link";

import { BookThumb } from "@/components/books/book-thumb";
import { authorOf } from "@/lib/books";
import type { BookSummary } from "@/types/content";

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** Kompakt kitap satırı: satırın tamamı kitap sayfasına bağlantıdır. */
export function BookRow({ book, note }: { book: BookSummary; note?: boolean }) {
  const author = authorOf(book);
  const meta = [book.publisher, book.language].filter(Boolean).join(" · ");
  return (
    <li>
      <Link
        href={`/kitap/${book.slug}`}
        className={`group flex min-h-[44px] items-start gap-4 rounded-sm py-3 transition-colors hover:bg-surface ${focus}`}
      >
        <BookThumb book={book} />
        <div className="min-w-0 flex-1">
          <p className="font-serif text-base leading-snug font-bold text-ink group-hover:text-accent">{book.title}</p>
          {author && <p className="mt-0.5 text-sm text-ink-soft">{author}</p>}
          <p className="mt-1 text-xs text-muted">
            {meta}
            {book.year ? `${meta ? " · " : ""}${book.year}` : ""}
          </p>
          {note && book.description && <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted">{book.description}</p>}
        </div>
      </Link>
    </li>
  );
}
