import Link from "next/link";
import type { ReactNode } from "react";
import { initials, spineFor } from "@/lib/books";

/**
 * Haber gövdesinde kullanılan özel görsel blokları.
 *
 * Yazarlar Markdown içinde çitli kod bloğu açarak bu blokları kullanır.
 * Her satır bir kayıttır; alanlar "|" ile ayrılır, boş alan bırakılabilir.
 *
 *   ```portreler
 *   Ad Soyad | 1929–2026 | görsel adresi | /haber/... | kısa not
 *   ```
 *
 *   ```kitaplar
 *   Kitap adı | Yazar | Yayınevi · tarih | kapak görseli | /haber/...
 *   ```
 *
 * Görsel alanı boşsa zarif bir yer tutucu (baş harfler / renkli sırt) çizilir;
 * böylece kapak ya da portre sonradan eklenene kadar düzen bozulmaz.
 */

type Row = string[];

function parseRows(source: string): Row[] {
  return source
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && !line.startsWith("#"))
    .map((line) => line.split("|").map((cell) => cell.trim()));
}

function MaybeLink({ href, children, className }: { href?: string; children: ReactNode; className?: string }) {
  if (!href) return <div className={className}>{children}</div>;
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

function personInitials(name: string): string {
  const parts = name.replace(/[.,]/g, "").split(/\s+/).filter(Boolean);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toLocaleUpperCase("tr-TR");
}

export function PortraitGrid({ source }: { source: string }) {
  const rows = parseRows(source);
  return (
    <div className="not-prose my-8 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-4">
      {rows.map(([name = "", years = "", image = "", href = "", note = ""], i) => (
        <MaybeLink
          key={`${name}-${i}`}
          href={href || undefined}
          className="group flex flex-col items-center text-center"
        >
          <span className="relative block aspect-[4/5] w-full overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--accent-soft)]">
            {image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={image}
                alt={name}
                loading="lazy"
                className="h-full w-full object-cover grayscale transition duration-300 group-hover:grayscale-0"
              />
            ) : (
              <span
                aria-hidden="true"
                className="flex h-full w-full items-center justify-center font-serif text-4xl text-[var(--accent)]"
              >
                {personInitials(name)}
              </span>
            )}
          </span>
          <span className="mt-3 block font-serif text-base font-semibold leading-snug text-[var(--ink)] group-hover:text-[var(--accent)]">
            {name}
          </span>
          {years ? (
            <span className="mt-0.5 block text-sm tabular-nums tracking-wide text-[var(--muted)]">{years}</span>
          ) : null}
          {note ? <span className="mt-1 block text-xs leading-snug text-[var(--muted)]">{note}</span> : null}
        </MaybeLink>
      ))}
    </div>
  );
}

export function BookCoverGrid({ source }: { source: string }) {
  const rows = parseRows(source);
  return (
    <div className="not-prose my-8 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-4">
      {rows.map(([title = "", author = "", meta = "", image = "", href = ""], i) => (
        <MaybeLink key={`${title}-${i}`} href={href || undefined} className="group flex flex-col">
          <span className="relative block aspect-[2/3] w-full overflow-hidden rounded-md border border-[var(--line)] shadow-sm transition group-hover:-translate-y-0.5 group-hover:shadow-md">
            {image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={image} alt={`${title} kapağı`} loading="lazy" className="h-full w-full object-cover" />
            ) : (
              <span
                aria-hidden="true"
                className="flex h-full w-full flex-col justify-between p-3 text-white"
                style={{ background: spineFor(title) }}
              >
                <span className="font-serif text-3xl opacity-80">{initials(title)}</span>
                <span className="font-serif text-sm font-semibold leading-snug">{title}</span>
              </span>
            )}
          </span>
          <span className="mt-2 block font-serif text-sm font-semibold leading-snug text-[var(--ink)] group-hover:text-[var(--accent)]">
            {title}
          </span>
          {author ? <span className="block text-xs text-[var(--ink-soft)]">{author}</span> : null}
          {meta ? <span className="block text-xs text-[var(--muted)]">{meta}</span> : null}
        </MaybeLink>
      ))}
    </div>
  );
}

/** Başlığı (title) olan görseller altyazılı çizilir: ![alt](adres "altyazı") */
export function CaptionedImage({ src, alt, title }: { src?: string; alt?: string; title?: string }) {
  if (!src) return null;
  if (!title) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt ?? ""} loading="lazy" className="rounded-lg" />;
  }
  return (
    <span className="my-8 block">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt ?? ""} loading="lazy" className="my-0 w-full rounded-lg" />
      <span className="mt-2 block text-center text-sm italic text-[var(--muted)]">{title}</span>
    </span>
  );
}
