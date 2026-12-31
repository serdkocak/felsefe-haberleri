import Link from "next/link";
import ReactMarkdown from "react-markdown";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { BookCoverGrid, CaptionedImage, PortraitGrid } from "./markdown-blocks";

/**
 * Markdown gövde çizici (sunucu bileşeni).
 * - remark-gfm      : tablo, görev listesi, otomatik bağlantı
 * - rehype-slug     : başlıklara id ekler (içindekiler/derin bağlantı)
 * - rehype-autolink : başlığa tıklanabilir çapa ekler
 */
export function Markdown({ content }: { content: string }) {
  return (
    <div className="prose prose-philo max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[
          rehypeSlug,
          [
            rehypeAutolinkHeadings,
            {
              behavior: "append",
              properties: { className: ["heading-anchor"], ariaHidden: true, tabIndex: -1 },
              content: { type: "text", value: "#" },
            },
          ],
        ]}
        components={{
          // ```portreler / ```kitaplar blokları görsel ızgara olarak çizilir.
          pre: ({ node, children, ...props }) => {
            const code = node?.children?.[0];
            if (code && code.type === "element" && code.tagName === "code") {
              const cls = code.properties?.className;
              const lang = Array.isArray(cls) ? cls.map(String).join(" ") : String(cls ?? "");
              const text = code.children
                .map((c) => (c.type === "text" ? c.value : ""))
                .join("");
              if (lang.includes("language-portreler")) return <PortraitGrid source={text} />;
              if (lang.includes("language-kitaplar")) return <BookCoverGrid source={text} />;
            }
            return <pre {...props}>{children}</pre>;
          },
          img: ({ src, alt, title }) => (
            <CaptionedImage src={typeof src === "string" ? src : undefined} alt={alt} title={title} />
          ),
          // Site içi bağlantılarda istemci tarafı geçiş kullan.
          a: ({ href, children, ...props }) => {
            const target = href ?? "#";
            if (target.startsWith("/")) {
              return (
                <Link href={target} {...props}>
                  {children}
                </Link>
              );
            }
            return (
              <a href={target} target="_blank" rel="noopener noreferrer" {...props}>
                {children}
              </a>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
