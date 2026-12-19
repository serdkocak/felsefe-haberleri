import Image from "next/image";

import { initials, spineFor } from "@/lib/books";
import { cn } from "@/lib/utils";
import type { BookSummary } from "@/types/content";

const SIZES = {
  sm: { box: "w-14", px: "56px", initials: "text-base" },
  md: { box: "w-24", px: "96px", initials: "text-2xl" },
  lg: { box: "w-28 sm:w-40", px: "176px", initials: "text-4xl" },
} as const;

/**
 * Kitap kapağı küçük resmi. Tutarlı 2:3 oran, kapak kırpılmaz (`object-contain`),
 * varsayılan olarak tembel yüklenir. Kapak yoksa kitabın adından türetilen bir "sırt" gösterilir.
 */
export function BookThumb({
  book,
  size = "sm",
  priority = false,
  className,
}: {
  book: BookSummary;
  size?: keyof typeof SIZES;
  priority?: boolean;
  className?: string;
}) {
  const s = SIZES[size];
  return (
    <div className={cn("relative aspect-[2/3] shrink-0 overflow-hidden rounded-sm border border-line bg-paper", s.box, className)}>
      {book.coverImage ? (
        <Image
          src={book.coverImage}
          alt={`${book.title} kitabının kapağı`}
          fill
          sizes={s.px}
          priority={priority}
          loading={priority ? undefined : "lazy"}
          className="object-contain"
        />
      ) : (
        <div
          className={cn("flex h-full w-full flex-col justify-between bg-gradient-to-b p-1.5 text-paper", spineFor(book.title))}
          aria-hidden
        >
          <span className="text-[8px] tracking-[0.2em] uppercase opacity-80">{book.year ?? ""}</span>
          <span className={cn("font-serif leading-none font-bold", s.initials)}>{initials(book.title)}</span>
          <span className="line-clamp-3 text-[8px] leading-tight opacity-90">{size === "sm" ? "" : book.title}</span>
        </div>
      )}
    </div>
  );
}
