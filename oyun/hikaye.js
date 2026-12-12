// Hikâye grafiği (docs/oyun-tasarimi.md). Alanlar: CLAUDE.md «Düğüm türleri».
// Video dosyası yoksa oynatıcı yer tutucu kart gösterir.
// durum: oyuncunun yönettiği kaynaklar (hackathon senaryosu); zaman dakika cinsinden kalan süre.
// sonSayisi: sonların ÜST SINIRI (en fazla 5). Hepsi yazılmamış olabilir (boş kalabilir);
// oynatıcı ekranda gerçek son sayısını gösterir.
//
// Akış şu an yer tutucu sorularla oynanır; sahne dosyaları yazıldıkça sorular/şıklar zenginleşir.
window.HIKAYE = {
  baslik: "KIZAK-1: Noel'e Dönüş",
  tanim: "24 Aralık 2026 gece. Aurora-26 istasyonunun üç kritik sistemi çöktü ve istasyon bir kara deliğe doğru sürükleniyor. Ekibin dönüş aracı KIZAK-1 — motorları öldü. 6 saatin var: kaynakları doğru harcayıp ekibi Noel sabahı Dünya'ya ulaştır.",
  baslangic: 'S10',
  durum: { enerji: 60, oksijen: 100, zaman: 360, parca: 3 },
  sonSayisi: 5,
  dugumler: {
    S10: { tur: 'klip', baslik: 'Açılış: kara delik, motorlar bozuk', video: 'videolar/S10.mp4', sure: 10, sonraki: 'C1' },
    C1: {
      tur: 'secim', soru: 'Motor öldü. Ne yapalım?', sure: 10, varsayilan: 0,
      secenekler: [
        { metin: "Kozmo'yu kullan", hedef: 'S20', etki: { zaman: -10, oksijen: -5 } },
        { metin: 'Ece tamir etsin', hedef: 'S21', kosul: { parca: 1 }, etki: { parca: -1, zaman: -20 } },
      ],
    },
    S20: { tur: 'klip', baslik: 'Turbo Kedi: tost, gökkuşağı, Dünya', video: 'videolar/S20.mp4', sure: 10, sonraki: 'C2' },
    S21: { tur: 'klip', baslik: 'Tamir: motor patlar', video: 'videolar/S21.mp4', sure: 10, sonraki: 'C3' },
    C3: {
      tur: 'secim', soru: 'Motor patladı! Şimdi ne yapalım?', sure: 10, varsayilan: 0,
      secenekler: [
        { metin: "Kozmo'yu çağır", hedef: 'S20', etki: { zaman: -15 } },
        { metin: 'Kaçış kapsülüne bin', hedef: 'S22', etki: { zaman: -10 } },
      ],
    },
    S22: { tur: 'klip', baslik: 'Kaçış kapsülü', video: 'videolar/S22.mp4', sure: 10, sonraki: 'SC' },
    C2: {
      tur: 'secim', soru: "Dünya'ya nasıl ineriz?", sure: 10, varsayilan: 0,
      secenekler: [
        { metin: 'Kozmo yönetsin', hedef: 'S30', etki: { zaman: -10 } },
        { metin: 'Deniz yönetsin', hedef: 'S31', etki: { zaman: -15, oksijen: -10 } },
      ],
    },
    S30: { tur: 'klip', baslik: 'Bacadan iniş', video: 'videolar/S30.mp4', sure: 10, sonraki: 'SA' },
    S31: { tur: 'klip', baslik: "Kuzey Kutbu'na çakılma", video: 'videolar/S31.mp4', sure: 10, sonraki: 'SB' },
    SA: { tur: 'son', sonNo: 1, baslik: "Kozmo'nun Noeli", metin: 'Ekip bacadan indi ve Noel sabahına yetişti.' },
    SB: { tur: 'son', sonNo: 2, baslik: 'Kutupta Noel', metin: "Ekip Kuzey Kutbu'na çakıldı ama Noel'i birlikte kutluyor." },
    SC: { tur: 'son', sonNo: 3, baslik: 'Kapsülde Noel', metin: "KIZAK-1 kara deliğe sürüklendi. Ekip kurtuldu ama Noel'i kapsülde, yolda karşılıyor." },
  },
};
