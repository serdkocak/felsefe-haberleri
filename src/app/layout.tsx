import type { Metadata, Viewport } from "next";

import { Analytics } from "@/components/analytics";
import { Footer } from "@/components/footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import { ThinkerBanner } from "@/components/thinker-banner";
import { sans, serif } from "@/lib/fonts";
import { SITE_NAME, SITE_URL, jsonLd, publisherLd } from "@/lib/seo";

import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Felsefe Haberleri — Güncel felsefe haberleri, filozoflar, kitaplar ve etkinlikler",
    template: "%s — Felsefe Haberleri",
  },
  description:
    "Felsefe haberleri: Türkiye'den ve dünyadan güncel felsefe gündemi, çağdaş filozoflar, yeni felsefe kitapları, konferanslar, ödüller ve felsefe tarihinde bugün.",
  applicationName: "Felsefe Haberleri",
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: "Felsefe Haberleri",
  },
  // Paylaşım görseli, sekme ve uygulama simgeleri src/app altındaki dosyalardan
  // kendiliğinden bağlanır: opengraph-image.png, icon.png, apple-icon.png, favicon.ico
  twitter: { card: "summary_large_image" },
};

/** Mobil tarayıcı çubuğunun rengi — logonun laciverti ve kağıt tonu. */
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf7f2" },
    { media: "(prefers-color-scheme: dark)", color: "#1f4354" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: next-themes tema sınıfını istemcide eklediği için gerekli.
    <html lang="tr" suppressHydrationWarning className={`${sans.variable} ${serif.variable}`}>
      <head>
        <Analytics />
        <link rel="alternate" type="application/rss+xml" title="Felsefe Haberleri" href="/rss.xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd({
              "@context": "https://schema.org",
              "@graph": [
                publisherLd,
                {
                  "@type": "WebSite",
                  "@id": `${SITE_URL}/#site`,
                  url: SITE_URL,
                  name: SITE_NAME,
                  alternateName: "felsefehaberleri.com",
                  inLanguage: "tr-TR",
                  publisher: { "@id": `${SITE_URL}/#yayinci` },
                },
              ],
            }),
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <ThinkerBanner />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
