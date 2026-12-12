// Hikâye grafiği — oynatıcının (oyun/index.html) okuduğu tek veri kaynağı.
// Şema ve "sahne/soru ekleme" adımları: docs/oyun-tasarimi.md
// Kare kimlikleri (giris/cikis/kare) video üretimi içindir (docs/sahne-gecisleri.md);
// videosu henüz üretilmemiş sahnelerde boş bırakılabilir.
//
// NOT: Aşağıdaki graf, mekaniği gösteren ÖRNEK grafdır. Gerçek sorular/şıklar
// ekip sağladıkça bu düğümlerin yerine yazılır.
window.HIKAYE = {
  baslik: "KIZAK-1: Noel'e Dönüş",
  tanim: "24 Aralık 2026 gece. Aurora-26 istasyonunun üç kritik sistemi çöktü ve istasyon bir kara deliğe doğru sürükleniyor. 6 saatin var: enerjiyi, oksijeni, zamanı ve yedek parçaları doğru harcayıp ekibi KIZAK-1 ile Noel sabahı Dünya'ya ulaştır.",
  baslangic: 'S01',
  // Oyuncunun yönettiği kaynaklar (hackathon senaryosu). zaman = dakika cinsinden kalan süre.
  durum: { enerji: 60, oksijen: 100, zaman: 360, parca: 3 },
  // Oyundaki toplam son sayısı (plan: 5 — docs/oyun-tasarimi.md "Sonlar").
  sonSayisi: 5,
  dugumler: {
    // --- Açılış ---
    S01: {
      tur: 'klip', video: 'videolar/K01.mp4',
      baslik: 'Alarm: Aurora-26', sonraki: 'C01',
    },
    C01: {
      tur: 'secim',
      soru: 'Üç kritik sistem aynı anda çöktü: güç, yaşam destek, yönelim. Hangi panelden başlıyoruz?',
      sure: 15, varsayilan: 0,
      secenekler: [
        { metin: '⚡ Güç dağıtım paneline git', hedef: 'S02', etki: { zaman: -20 } },
        { metin: '🫁 Yaşam destek filtresini kontrol et', hedef: 'S03', etki: { zaman: -15 } },
        { metin: '🛰 Yönelim konsolunu baştan aç', hedef: 'S04', etki: { zaman: -10 } },
      ],
    },
    S02: { tur: 'klip', video: 'videolar/K02.mp4', baslik: 'Güç dağıtım: kısa devre', sonraki: 'C02' },
    S03: { tur: 'klip', video: 'videolar/K03.mp4', baslik: 'Yaşam destek: tıkalı filtre', sonraki: 'C02' },
    S04: { tur: 'klip', video: 'videolar/K04.mp4', baslik: 'Yönelim: jiroskop kayması', sonraki: 'C02' },
    C02: {
      tur: 'secim',
      soru: 'Panellerin yarısı yeşile döndü. KIZAK-1 kalkışa hazırlanırken bir yedek parça harcamaya değer mi?',
      sure: 15, varsayilan: 1,
      secenekler: [
        { metin: '🔧 Yedek röleyi ana hatta tak', kosul: { parca: 1 }, etki: { parca: -1, enerji: 25, zaman: -40 }, hedef: 'S05' },
        { metin: '⚙️ Panelleri elle kalibre et — parça harcamadan', etki: { enerji: 10, oksijen: -5, zaman: -60 }, hedef: 'S05' },
        { metin: '🌙 İstasyonu güçsüz kipte bırak, enerjiyi kalkışa sakla', etki: { enerji: -10, zaman: -15 }, hedef: 'S05' },
      ],
    },
    S05: { tur: 'klip', video: 'videolar/K05.mp4', baslik: 'KIZAK-1 kenetlendi', sonraki: 'C03' },
    C03: {
      tur: 'secim',
      soru: 'Kara deliğin çekimi güçleniyor. Kalkış riskini şimdi alıyor musun?',
      sure: 12, varsayilan: 0,
      secenekler: [
        { metin: "🚀 Hemen kalkış — Noel sabahı Dünya'dayız", etki: { zaman: -30 }, hedef: 'SON1' },
        { metin: '🧪 Önce bir tur daha sistem kontrolü', etki: { zaman: -60 }, hedef: 'SON2' },
        { metin: '🏠 İstasyonda sabahlamayı deneyin', hedef: 'SON3' },
      ],
    },
    // --- Sonlar (demo: 3 tanesi örneklendi; plan 5 son — docs/oyun-tasarimi.md) ---
    SON1: { tur: 'son', sonNo: 1, video: 'videolar/K91.mp4', baslik: "Noel'e Yetiştiler", metin: 'KIZAK-1 tam güçle fırladı. Noel sabahı, ekip ailelerine kavuştu — Kozmo turbo moduna gerek kalmadı. Bu kez.' },
    SON2: { tur: 'son', sonNo: 2, video: 'videolar/K92.mp4', baslik: 'Buruk Varış', metin: 'Kontroller hayat kurtardı ama zaman yetmedi. Dünya’ya Noel’den bir gün sonra döndüler; pasta bitmiş, ışıklar sönmüştü. Birlikte güldüler — en azından hepsi buradaydı.' },
    SON3: { tur: 'son', sonNo: 3, video: 'videolar/K93.mp4', baslik: "Aurora-26'da Noel", metin: 'Kalkışı ertelediler. İstasyonda sabaha karşı küçük bir Noel kutladılar: kutuyu Kozmo açtı. Kızak yarın denenecek — bu son değil, ertelenmiş bir umut.' },
  },
};
