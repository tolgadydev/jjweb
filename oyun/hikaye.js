// Hikâye grafiği (docs/oyun-tasarimi.md). Alanlar: CLAUDE.md «Düğüm türleri».
// Video dosyası yoksa oynatıcı yer tutucu kart gösterir.
// durum: oyuncunun yönettiği kaynaklar (hackathon senaryosu); zaman dakika cinsinden kalan süre.
// sonSayisi: sonların ÜST SINIRI (en fazla 5). Hepsi yazılmamış olabilir (boş kalabilir);
// oynatıcı ekranda gerçek son sayısını gösterir.
// kilit: henüz videosu olmayan şık; hedef yazılmaz, oynatıcı gerekçesiyle kilitli gösterir.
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
    S21: { tur: 'klip', baslik: 'Yaşam ünitesi: arıza', video: 'videolar/yasam_ariza.mp4', sure: 10, sonraki: 'C4' },
    C4: {
      tur: 'secim', soru: 'Yaşam ünitesinde basınç yükseliyor. Ne yapalım?', sure: 10, varsayilan: 1,
      secenekler: [
        { metin: '⏳ Basıncın kendi kendine düşmesini bekle', hedef: 'S23', etki: { zaman: -15 } },
        { metin: '🔧 Yedek filtreyi tak', hedef: 'S22', etki: { zaman: -20 } },
        { metin: '🌫️ Kirli filtreyi temizleyip yeniden dene', hedef: 'S23', etki: { zaman: -15 } },
      ],
    },
    S23: { tur: 'klip', baslik: 'Yüksek basınç — yanlış hamle', video: 'videolar/yasam-yuksek-basinc.mp4', sure: 10, sonraki: 'S24' },
    S24: { tur: 'klip', baslik: 'Rick and Morty', video: 'videolar/rick_morty.mp4', sure: 10, sonraki: 'SON_RICK' },
    SON_RICK: { tur: 'son', sonNo: 5, baslik: 'Rick and Morty', metin: 'Basınç kontrolsüz büyüdü ve kabin bir portala dönüştü. Rick ile Morty gemiye düştü: "Bizi takip etme!" — ve KIZAK-1 boyutlar arasında kayboldu. Noel bu kez başka bir evrende kutuluyor.' },
    S22: { tur: 'klip', baslik: 'Yedek filtre takıldı', video: 'videolar/yedek-filtre.mp4', sure: 10, sonraki: 'S41' },
    S41: { tur: 'klip', baslik: 'Yönelim: sorun', video: 'videolar/yonelim-sorunu.mp4', sure: 10, sonraki: 'SON_YAKINDA' },
    SON_YAKINDA: { tur: 'son', baslik: 'Devam ediyor…', metin: 'Yönelim sahnesinin son videoları yapılıyor — kara delik/Noel Baba ve dünya dönüşü burada eklenecek.' },
    // Gizli sahne: graf'tan ERİŞİLMEZ; son ekranında "KOZMO" yazılınca oynatıcı özel olarak açar
    // (oyun/index.html). Videosu: videolar/gizli-sahne.mp4 (yapılıyor). sonraki alanı hiç kullanılmaz,
    // yalnız zincir-kontrol zorunluluğu için var.
    GIZLI_KOZMO: { tur: 'klip', gizli: true, baslik: 'Gizli sahne', video: 'videolar/gizli-sahne.mp4', sure: 10, sonraki: 'S20' },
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
