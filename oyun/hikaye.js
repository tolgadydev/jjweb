// Hikâye grafiği (docs/oyun-tasarimi.md). Alanlar: CLAUDE.md «Düğüm türleri».
// Video dosyası yoksa oynatıcı yer tutucu kart gösterir.
// durum: oyuncunun yönettiği kaynaklar (hackathon senaryosu); zaman dakika cinsinden kalan süre.
// sonSayisi: sonların ÜST SINIRI (en fazla 5). Hepsi yazılmamış olabilir (boş kalabilir);
// oynatıcı ekranda gerçek son sayısını gösterir.
// kilit: henüz videosu olmayan şık; hedef yazılmaz, oynatıcı gerekçesiyle kilitli gösterir.
// Ses katmanları (isteğe bağlı, ayrıntı: docs/sesler.md):
//   muzik: 'sesler/gerilim.mp3' ya da { ses, seviye }; yazılmazsa çalan sürer, null susturur
//   efektler: [{ ses: 'sesler/kablo-kes.mp3', an: 3.2, seviye: 0.6 }]  (yalnız klip; an = videonun saniyesi)
//   videoSesi: 0.8 (yalnız klip)   ·   en üstte secimSesi: { ses, seviye } = şıkka tıklama sesi
window.HIKAYE = {
  baslik: "KIZAK-1: Noel'e Dönüş",
  tanim: "24 Aralık 2026 gece, Aurora-26 istasyonu. Ekibin Noel sabahı Dünya'ya yetişmesi için tek şansı: KIZAK-1. Geri sayım başladı — 6 saat.",
  baslangic: 'S10',
  durum: { enerji: 60, oksijen: 100, zaman: 360, parca: 3 },
  sonSayisi: 5,
  dugumler: {
    S10: { tur: 'klip', baslik: 'Başlangıç', video: 'videolar/baslangic.mp4', sure: 10, sonraki: 'S20' },
    S20: { tur: 'klip', baslik: 'İlk arıza', video: 'videolar/ilk_ariza.mp4', sure: 10, sonraki: 'C1' },
    C1: {
      tur: 'secim', soru: 'Önce hangi arızaya bakalım?', sure: 10, varsayilan: 0,
      // Tasarım: başta 2 şık — Yönelim hep SON arıza (başarısızsa kara delik + Noel Baba, başarılıysa dünya).
      secenekler: [
        { metin: 'Motor Arızası', hedef: 'S30', etki: { zaman: -30 } },
        { metin: 'Yaşam Ünitesi Arızası', hedef: 'S21', etki: { zaman: -30 } },
      ],
    },
    S21: { tur: 'klip', baslik: 'Yaşam ünitesi: yüksek basınç', video: 'videolar/yasam-yuksek-basinc.mp4', sure: 10, sonraki: 'C4' },
    C4: {
      tur: 'secim', soru: 'Yaşam ünitesi dengelendi. Sıradaki arıza hangisi?', sure: 10, varsayilan: 0,
      // GEÇİCİ: yaşam dalının kendi başarı/başarısızlık alt seçimleri gelince bu soru değişecek.
      secenekler: [
        { metin: 'Motor Arızası', hedef: 'S30', etki: { zaman: -30 } },
        { metin: 'Yönelim Arızası', kilit: 'Yakında' },   // hep sonda; kara delik/Noel Baba + dünya dönüşü videoları yapılıyor
      ],
    },
    S30: { tur: 'klip', baslik: 'Motor arızası', video: 'videolar/motor_ariza.mp4', sure: 10, sonraki: 'C2' },
    C2: {
      tur: 'secim', soru: 'Hangi kabloyu keselim?', sure: 10, varsayilan: 0,
      secenekler: [
        { metin: 'Mavi', hedef: 'S31', etki: { zaman: -10 } },
        { metin: 'Kırmızı', hedef: 'S32', etki: { zaman: -10 } },
      ],
    },
    S31: { tur: 'klip', baslik: 'Mavi kablo', video: 'videolar/mavi_kesme.mp4', sure: 10, sonraki: 'SON_MAVI' },
    S32: { tur: 'klip', baslik: 'Kırmızı kablo', video: 'videolar/kirmizi-kesme.mp4', sure: 10, sonraki: 'S33' },
    S33: { tur: 'klip', baslik: 'Turbo Kedi', video: 'videolar/nyan-cat.mp4', sure: 10, sonraki: 'SON_KEDI' },
    SON_MAVI: { tur: 'son', sonNo: 1, baslik: 'Alarm susmadı', metin: 'Mavi kablo alarmı tetikledi, motor çalışmadı. Ekip Noel gecesini gemide geçiriyor.' },
    SON_KEDI: { tur: 'son', sonNo: 2, baslik: "Kozmo'nun Noeli", metin: "Motor patladı ama Kozmo turbo moda geçti. Ekip gökkuşağının peşinde Dünya'ya ulaştı." },
  },
};
