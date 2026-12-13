import type { Metadata } from "next";

import { HomeView } from "@/components/pages/home-view";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Sayfa önceden üretilir ve CDN'den sunulur; ziyaretler sunucuyu ve veritabanını
// çalıştırmaz. Tarihe bağlı bölümler (yaklaşan etkinlikler, ödül takvimi) için
// günde bir kez arka planda yenilenir.
export const revalidate = 10800;

export default function HomePage() {
  return <HomeView currentPage={1} />;
}
