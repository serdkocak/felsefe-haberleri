import { HomeView } from "@/components/pages/home-view";

// Sayfa önceden üretilir ve CDN'den sunulur; ziyaretler sunucuyu ve veritabanını
// çalıştırmaz. Tarihe bağlı bölümler (yaklaşan etkinlikler, ödül takvimi) için
// günde bir kez arka planda yenilenir.
export const revalidate = 86400;

export default function HomePage() {
  return <HomeView currentPage={1} />;
}
