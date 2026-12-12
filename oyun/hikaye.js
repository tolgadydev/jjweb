// Hikâye grafiği (docs/oyun-tasarimi.md taslağı). Alanlar: CLAUDE.md «Düğüm türleri».
// Video dosyası yoksa oynatıcı yer tutucu kart gösterir.
window.HIKAYE = {
  baslangic: 'S10',
  dugumler: {
    S10: { tur: 'klip', baslik: 'Açılış: kara delik, motorlar bozuk', video: 'videolar/S10.mp4', sure: 10, sonraki: 'C1' },
    C1: {
      tur: 'secim', soru: 'Motor öldü. Ne yapalım?', sure: 10, varsayilan: 0,
      secenekler: [
        { metin: "Kozmo'yu kullan", hedef: 'S20' },
        { metin: 'Ece tamir etsin', hedef: 'S21' },
      ],
    },
    S20: { tur: 'klip', baslik: 'Turbo Kedi: tost, gökkuşağı, Dünya', video: 'videolar/S20.mp4', sure: 10, sonraki: 'C2' },
    S21: { tur: 'klip', baslik: 'Tamir: motor patlar', video: 'videolar/S21.mp4', sure: 10, sonraki: 'C3' },
    C3: {
      tur: 'secim', soru: 'Motor patladı! Şimdi ne yapalım?', sure: 10, varsayilan: 0,
      secenekler: [
        { metin: "Kozmo'yu çağır", hedef: 'S20' },
        { metin: 'Kaçış kapsülüne bin', hedef: 'S22' },
      ],
    },
    S22: { tur: 'klip', baslik: 'Kaçış kapsülü', video: 'videolar/S22.mp4', sure: 10, sonraki: 'SC' },
    C2: {
      tur: 'secim', soru: "Dünya'ya nasıl ineriz?", sure: 10, varsayilan: 0,
      secenekler: [
        { metin: 'Kozmo yönetsin', hedef: 'S30' },
        { metin: 'Deniz yönetsin', hedef: 'S31' },
      ],
    },
    S30: { tur: 'klip', baslik: 'Bacadan iniş', video: 'videolar/S30.mp4', sure: 10, sonraki: 'SA' },
    S31: { tur: 'klip', baslik: "Kuzey Kutbu'na çakılma", video: 'videolar/S31.mp4', sure: 10, sonraki: 'SB' },
    SA: { tur: 'son', baslik: "Kozmo'nun Noeli", metin: 'Ekip bacadan indi ve Noel sabahına yetişti.' },
    SB: { tur: 'son', baslik: 'Kutupta Noel', metin: "Ekip Kuzey Kutbu'na çakıldı ama Noel'i birlikte kutluyor." },
    SC: { tur: 'son', baslik: 'Kapsülde Noel', metin: "KIZAK-1 kara deliğe sürüklendi. Ekip kurtuldu ama Noel'i kapsülde, yolda karşılıyor." },
  },
};
