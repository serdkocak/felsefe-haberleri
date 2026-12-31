/**
 * Ödül takvimi — "Ödüller" bölümünün üstünde gösterilen zaman çizelgesi.
 *
 * Her kayıt bir ödül anıdır: duyuru, kısa liste, tören ya da atölye.
 * `date` sıralama ve durum (geçmiş / yaklaşan / ileri tarih) hesaplaması için
 * kullanılır; `precision: "month"` yalnızca ayı bilinen tarihlerde gün gösterimini
 * gizler. `href` varsa kayıt ilgili habere bağlanır.
 *
 * Kural: Yalnızca birincil kaynaktan doğrulanmış tarihler eklenir. Tarihi
 * kesinleşmemiş törenler listeye alınmaz.
 */
export type AwardEntry = {
  /** ISO tarih (YYYY-MM-DD). */
  date: string;
  precision?: "day" | "month";
  /** Ödülün adı. */
  award: string;
  /** Kazanan / aday / açıklanacak. */
  laureate: string;
  /** Anın türü: duyuru, tören, kısa liste, atölye, açıklanacak. */
  kind: "Duyuru" | "Tören" | "Kısa liste" | "Atölye" | "Açıklanacak" | "Yarışma";
  /** Kısa not: alan, tutar, yer. */
  note?: string;
  /** İlgili haberin yolu. */
  href?: string;
};

export const awardsCalendar: AwardEntry[] = [
  { date: "2026-03-01", precision: "month", award: "Rolf Schock Ödülü (Mantık ve Felsefe)", laureate: "Bas van Fraassen", kind: "Duyuru", note: "İsveç Kraliyet Bilimler Akademisi · 600 bin SEK", href: "/haber/rolf-schock-odulu-2026-bas-van-fraassen" },
  { date: "2026-03-01", precision: "month", award: "Holberg Ödülü", laureate: "Lyndal Roper", kind: "Duyuru", note: "Bergen · tören haziranda yapıldı", href: "/haber/holberg-odulu-2026-lyndal-roper" },
  { date: "2026-04-01", precision: "month", award: "Berggruen Felsefe ve Kültür Ödülü (2025)", laureate: "Michael Sandel", kind: "Tören", note: "Cambridge, Massachusetts · ödül Ekim 2025'te açıklandı", href: "/haber/berggruen-odulu-michael-sandel" },
  { date: "2026-06-12", award: "Feltrinelli ve Lincei Ödülleri", laureate: "Wang Hui · Roberto Esposito · Marcello Ienca", kind: "Tören", note: "Accademia dei Lincei, Roma", href: "/haber/felsefe-odulleri-kasim-2026-nagel-buchak-lincei" },
  { date: "2026-07-23", award: "Fields Madalyası", laureate: "Deng, Pardon, Tsimerman, Wang", kind: "Tören", note: "ICM 2026, Philadelphia", href: "/haber/fields-madalyasi-2026-deng-pardon-tsimerman-wang" },
  { date: "2026-08-25", award: "Lebowitz Felsefi Başarı Ödülü", laureate: "Felipe De Brigard ve Sarah Robins", kind: "Duyuru", note: "APA & Phi Beta Kappa · kişi başı 25 bin dolar", href: "/haber/lebowitz-odulu-2026-de-brigard-robins" },
  { date: "2026-09-01", precision: "month", award: "Tractatus Deneme Ödülü", laureate: "Maria-Sibylla Lotter", kind: "Duyuru", note: "Philosophicum Lech · 25 bin avro", href: "/haber/tractatus-odulu-2026-maria-sibylla-lotter-opfer" },
  { date: "2026-09-01", precision: "month", award: "Karl Jaspers Ödülü", laureate: "Seyla Benhabib", kind: "Duyuru", note: "Heidelberg", href: "/haber/karl-jaspers-odulu-2026-seyla-benhabib" },
  { date: "2026-09-01", precision: "month", award: "NASSP Kitap Ödülü", laureate: "Ladelle McWhorter", kind: "Duyuru", note: "Unbecoming Persons", href: "/haber/nassp-kitap-odulu-2026-mcwhorter-unbecoming-persons" },
  { date: "2026-09-01", precision: "month", award: "Balzan Ödülü", laureate: "Elena Esposito", kind: "Duyuru", note: "Yapay iletişim", href: "/haber/elena-esposito-balzan-odulu-yapay-iletisim" },
  { date: "2026-09-14", award: "Lakatos Ödülü", laureate: "John D. Norton", kind: "Duyuru", note: "LSE · bilim felsefesi · 10 bin sterlin", href: "/haber/oduller-lakatos-2026-norton-prix-lyceen-vuille" },
  { date: "2026-09-22", award: "John W. Kluge Ödülü", laureate: "Martha C. Nussbaum", kind: "Duyuru", note: "ABD Kongre Kütüphanesi · 500 bin dolar", href: "/haber/felsefe-odulleri-sonbahar-2026-kluge-nussbaum-leibniz-vetter-dixsaut-olimpiyat" },
  { date: "2026-09-30", award: "Hannah Arendt Siyasi Düşünce Ödülü", laureate: "Lea Ypi", kind: "Duyuru", note: "Bremen · 10 bin avro", href: "/haber/lea-ypi-hannah-arendt-odulu-2026" },
  { date: "2026-10-01", precision: "month", award: "MacArthur Fellowship", laureate: "Felipe De Brigard", kind: "Duyuru", note: "800 bin dolar", href: "/haber/felipe-de-brigard-macarthur-fellow-2026-hafiza-hayal-gucu" },
  { date: "2026-10-01", precision: "month", award: "Dennett Ödülü", laureate: "Nicholas Humphrey", kind: "Duyuru", note: "ICCS · 10 bin dolar · tören Roma'da", href: "/haber/oduller-leverhulme-2026-dennett-humphrey-silverman-adams" },
  { date: "2026-10-01", precision: "month", award: "Hugh J. Silverman Kitap Ödülü", laureate: "V. Joshua Adams", kind: "Duyuru", note: "Felsefe ve edebiyat", href: "/haber/oduller-leverhulme-2026-dennett-humphrey-silverman-adams" },
  { date: "2026-10-21", award: "Philip Leverhulme Ödülleri (Felsefe)", laureate: "Josh Milburn, Katharine Jenkins", kind: "Duyuru", note: "100 bin sterlin", href: "/haber/oduller-leverhulme-2026-dennett-humphrey-silverman-adams" },
  { date: "2026-11-03", award: "Prix lycéen du livre de philosophie", laureate: "Antoine Vuille", kind: "Tören", note: "Paris, Bibliothèque nationale de France", href: "/haber/oduller-lakatos-2026-norton-prix-lyceen-vuille" },
  { date: "2026-11-04", award: "Nayef Al-Rodhan Ödülü", laureate: "Pinotti · Turello · Owen (kısa liste)", kind: "Açıklanacak", note: "Royal Institute of Philosophy", href: "/haber/nayef-al-rodhan-odulu-2026-uzun-liste" },
  { date: "2026-11-06", award: "Barry Ödülü (AASL)", laureate: "Lara Buchak", kind: "Duyuru", note: "Karar kuramı · 50 bin dolar", href: "/haber/felsefe-odulleri-kasim-2026-nagel-buchak-lincei" },
  { date: "2026-11-10", award: "Kyoto Ödülü (Sanat ve Felsefe)", laureate: "Laurie Anderson", kind: "Tören", note: "Kyoto", href: "/haber/kyoto-odulu-2026-laurie-anderson" },
  { date: "2026-11-17", award: "Du Châtelet Fizik Felsefesi Ödülü", laureate: "Qiu Lin", kind: "Atölye", note: "Duke Üniversitesi", href: "/haber/oduller-du-chatelet-2026-qiu-lin-psa-bilim-felsefesi-irk-odulu" },
  { date: "2026-11-17", award: "Berggruen Felsefe ve Kültür Ödülü", laureate: "Thomas Nagel", kind: "Duyuru", note: "1 milyon dolar · tören 2027 ilkbaharı, New York", href: "/haber/thomas-nagel-2026-berggruen-odulu-yarasa-bilinc" },
  { date: "2026-11-19", award: "PSA Bilim Felsefesi ve Irk Ödülü", laureate: "Açıklanacak", kind: "Açıklanacak", note: "PSA2026, San Diego, 19-22 Kasım", href: "/haber/oduller-du-chatelet-2026-qiu-lin-psa-bilim-felsefesi-irk-odulu" },
  { date: "2026-12-06", award: "31. Türkiye Felsefe Olimpiyadı", laureate: "Lise öğrencileri", kind: "Yarışma", note: "Türkiye Felsefe Kurumu · 11 ilde çevrim içi", href: "/etkinlik/turkiye-felsefe-olimpiyadi-31-2026" },
  { date: "2026-12-10", award: "Hannah Arendt Siyasi Düşünce Ödülü", laureate: "Lea Ypi", kind: "Tören", note: "Bremen", href: "/haber/lea-ypi-hannah-arendt-odulu-2026" },
  { date: "2026-12-11", award: "Sanders Erken Modern Felsefe Ödülü", laureate: "Daniel Klugman", kind: "Duyuru", note: "Marc Sanders Vakfı · Princeton doktora öğrencisi" },
  { date: "2026-12-17", award: "APA Güz 2026 Ödülleri (AI2050 ve diğerleri)", laureate: "William D'Alessandro · Anil Seth", kind: "Duyuru", note: "Amerikan Felsefe Derneği · AI2050 ödülleri 10 bin dolar", href: "/haber/apa-guz-2026-odulleri-yapay-zeka-felsefesi" },
  { date: "2026-12-22", award: "Humboldt Araştırma Profesörlüğü (ilk dönem)", laureate: "Peter J. Graham · Julia Staffel", kind: "Duyuru", note: "Alexander von Humboldt Vakfı · beş yılda 1,5 milyon avro", href: "/haber/humboldt-arastirma-profesorlugu-2026-peter-graham-julia-staffel" },
  { date: "2027-01-04", award: "Lebowitz Ödülü (APA · Phi Beta Kappa)", laureate: "Son başvuru (uzatıldı)", kind: "Yarışma", note: "Karşıt görüşlü iki filozofa · kişi başı 25 bin dolar", href: "/haber/felsefe-dunyasinin-takvimi-aralik-2026-2027" },
  { date: "2027-01-31", award: "Sanders Din Felsefesi Ödülü", laureate: "Son başvuru", kind: "Yarışma", note: "Makale yarışması · 5.000 dolar · Oxford Studies yayını", href: "/haber/felsefe-yarisma-odul-takvimi-sanders-din-felsefesi-lebowitz-2027" },
  { date: "2027-02-28", precision: "month", award: "Sanders Zihin Felsefesi Ödülleri (geleneksel ve yapay zekâ destekli)", laureate: "Son başvuru (Şubat sonu)", kind: "Yarışma", note: "Marc Sanders Vakfı · her biri 20 bin dolar · Analytic Philosophy'de açık erişim", href: "/haber/sanders-vakfi-yapay-zeka-destekli-zihin-felsefesi-odulu-2027" },
];
