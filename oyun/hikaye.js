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
  baslik: "MEOW-26: Noel'e Dönüş",
  tanim: "24 Aralık 2026 gece, Aurora-26 istasyonu. Ekibin Noel sabahı Dünya'ya yetişmesi için tek şansı: MEOW-26. Geri sayım başladı — 6 saat.",
  baslangic: 'S10',
  durum: { enerji: 60, oksijen: 100, zaman: 360, parca: 3 },
  sonSayisi: 5,
  // Altyazılar (İngilizce) — videolardaki replikler. t: başlangıç (sn), d: süre (sn).
  // Video yolları anahtar; aynı videoyu paylaşan ikiz düğümler (S30/S30B vb.) otomatik alır.
  altyazilar: {
    'videolar/baslangic.mp4': [
      { t: 0, d: 3, s: "We'll be home in the morning." },
      { t: 3, d: 3.5, s: "Just in time for Christmas." },
    ],
    'videolar/ilk_ariza.mp4': [
      { t: 0, d: 3.3, s: "The systems have locked up. I can't see the fault." },
      { t: 3.4, d: 3.5, s: "Three possibilities: power, life support, or navigation." },
      { t: 7, d: 1.4, s: "Which one do we go to?" },
    ],
    'videolar/motor_ariza.mp4': [
      { t: 0, d: 4.5, s: "The cables have short-circuited." },
      { t: 4.7, d: 2, s: "We have to cut one of them." },
      { t: 6.7, d: 1.4, s: "Which one?" },
      { t: 8.1, d: 1.5, s: "Red, or blue?" },
    ],
    'videolar/mavi_kesme.mp4': [
      { t: 0, d: 2, s: "Woohoo! The engine is fixed!" },
      { t: 2, d: 2, s: "An alarm — again?!" },
      { t: 4, d: 3.5, s: "Oxygen is dropping. The life support unit has failed." },
    ],
    'videolar/kirmizi-kesme.mp4': [
      { t: 0, d: 2.5, s: "We cut the wrong cable! What do we do now?" },
    ],
    'videolar/nyan-cat.mp4': [
      { t: 0, d: 1.8, s: "I've got an idea." },
      { t: 1.8, d: 2, s: "We're using Kozmo." },
    ],
    'videolar/yasam_ariza.mp4': [
      { t: 0, d: 4, s: "[shouting] THE PUMP'S OVERHEATING — THE FILTER'S CLOGGED!" },
      { t: 4, d: 2, s: "We could run the pump at full power and flush the filters," },
      { t: 6, d: 2, s: "or switch to the spare filter and hold out for a while." },
      { t: 8, d: 1.4, s: "What do we do?" },
    ],
    'videolar/yedek-filtre.mp4': [
      { t: 0, d: 2, s: "Air's back to normal. That'll hold for now." },
      { t: 2, d: 1.2, s: "Woohoo!" },
      { t: 5, d: 2, s: "An alarm AGAIN?! Enough already!" },
    ],
    'videolar/yasam-yuksek-basinc.mp4': [
      { t: 0, d: 4, s: "The oxygen level is dropping." },
      { t: 6, d: 3, s: "What do we do now?" },
    ],
    'videolar/rick_morty.mp4': [
      { t: 0, d: 4.5, s: "I know this portal!" },
      { t: 5, d: 1.5, s: "Are you sure?" },
    ],
    'videolar/yonelim-sorunu.mp4': [
      { t: 0, d: 1.6, s: "The main gyroscope is broken." },
      { t: 1.6, d: 1.8, s: "We could fall into the black hole." },
      { t: 3.4, d: 2.5, s: "We could fire the thrusters full-power in reverse," },
      { t: 5.9, d: 2.6, s: "or switch off the autopilot and calculate by hand." },
      { t: 8.6, d: 1.4, s: "What do we do?" },
    ],
    'videolar/yonelim-dogru.mp4': [
      { t: 0, d: 2, s: "We're saved!" },
      { t: 2, d: 2, s: "All systems are working." },
      { t: 4, d: 2.5, s: "When do you think we'll get home?" },
    ],
    'videolar/yonelim-dogru-son-sahne.mp4': [
      { t: 0, d: 3.3, s: "Three hours — three solutions." },
      { t: 3.3, d: 3.3, s: "We're making it for Christmas." },
      { t: 6.6, d: 3.3, s: "And there it is — our home." },
    ],
    'videolar/kapanis.mp4': [
      { t: 0, d: 5, s: "Woohoo! We made it home for Christmas!" },
      { t: 5, d: 5, s: "Merry Christmas!" },
    ],
    'videolar/yonelim-manuel.mp4': [
      { t: 0, d: 3.4, s: "I'm almost done with the calculations..." },
      { t: 3.4, d: 1.3, s: "Change our course — now!" },
      { t: 4.7, d: 2.1, s: "No — watch out for the cat!" },
      { t: 6.8, d: 1.8, s: "Oh no, the system's broken!" },
    ],
    'videolar/yonelim-manuel-son-sahne.mp4': [
      { t: 0, d: 6, s: "Ho-ho-ho! Santa! We'll be home by morning!" },
      { t: 6, d: 4, s: "Ho-ho-ho!" },
    ],
    // imposter.mp4: replik yok — ifşa metni SON_IMPOSTER son ekranında (TR + EN).
  },
  dugumler: {
    S10: { tur: 'klip', baslik: 'Başlangıç', video: 'videolar/baslangic.mp4', sure: 10, sonraki: 'S20' },
    S20: { tur: 'klip', baslik: 'İlk arıza', video: 'videolar/ilk_ariza.mp4', sure: 10, sonraki: 'C1' },
    C1: {
      tur: 'secim', soru: 'Önce hangi arızaya bakalım?', sure: 10, varsayilan: 0,
      // Tasarım: başta 2 şık — Yönelim hep SON arıza (başarısızsa kara delik + Noel Baba, başarılıysa dünya).
      secenekler: [
        { metin: 'Motor Arızası', hedef: 'S30', etki: { zaman: -30 } },
        { metin: 'Yaşam Ünitesi Arızası', hedef: 'S21B', etki: { zaman: -30 } },
      ],
    },
    // --- Arıza aşamaları: aynı VİDEOLAR her iki sıra dalında oynar; devam bağlantıları
    //     sıraya göre değiştiği için a/b sonekli ikiz düğümler kullanılır (video paylaşımı bedava).
    //     Sıra 1: Motor -> Yaşam -> Yönelim | Sıra 2: Yaşam -> Motor -> Yönelim (Yönelim hep son). ---
    S30: { tur: 'klip', baslik: 'Motor arızası', video: 'videolar/motor_ariza.mp4', sure: 10, sonraki: 'C2' },
    C2: {
      tur: 'secim', soru: 'Hangi kabloyu keselim?', sure: 10, varsayilan: 0,
      secenekler: [
        { metin: 'Mavi', hedef: 'S31', etki: { zaman: -10 } },       // doğru: sonra Yaşam aşaması
        { metin: 'Kırmızı', hedef: 'S32', etki: { zaman: -10 } },    // yanlış: Turbo Kedi sonuna gider
      ],
    },
    S31: { tur: 'klip', baslik: 'Mavi kablo — motor düzeldi', video: 'videolar/mavi_kesme.mp4', sure: 10, sonraki: 'S21A' },
    S21A: { tur: 'klip', baslik: 'Yaşam ünitesi: arıza', video: 'videolar/yasam_ariza.mp4', sure: 10, sonraki: 'C4A' },
    C4A: {
      tur: 'secim', soru: 'Yaşam ünitesinde basınç yükseliyor. Ne yapalım?', sure: 10, varsayilan: 0,
      secenekler: [
        { metin: '🔧 Ana vanayı kapat, yedek filtreye geçiş yap', hedef: 'S22A', etki: { zaman: -20 } },
        { metin: '⚙️ Yedek pompayı tam güçte çalıştır, sistemi zorla', hedef: 'S23', etki: { zaman: -15 } },
      ],
    },
    S22A: { tur: 'klip', baslik: 'Yedek filtre takıldı', video: 'videolar/yedek-filtre.mp4', sure: 10, sonraki: 'S41' },
    S23: { tur: 'klip', baslik: 'Yüksek basınç — yanlış hamle', video: 'videolar/yasam-yuksek-basinc.mp4', sure: 10, sonraki: 'S24' },
    S24: { tur: 'klip', baslik: 'Rick and Morty', video: 'videolar/rick_morty.mp4', sure: 10, sonraki: 'SON_RICK',
      efektler: [{ ses: 'sesler/portal.mp3', an: 0, seviye: 0.35 }] },   // portal 1,0. sn'de açılır; ses 1 sn önce girer, son ekranında biter
    SON_RICK: { tur: 'son', sonNo: 5, baslik: 'Rick and Morty', metin: 'Basınç kontrolsüz büyüdü ve kabin bir portala dönüştü. Rick ile Morty gemiye düştü: "Bizi takip etme!" — ve MEOW-26 boyutlar arasında kayboldu. Noel bu kez başka bir evrende kutuluyor.' },
    S32: { tur: 'klip', baslik: 'Kırmızı kablo', video: 'videolar/kirmizi-kesme.mp4', sure: 10, sonraki: 'S33' },
    S33: { tur: 'klip', baslik: 'Turbo Kedi', video: 'videolar/nyan-cat.mp4', sure: 10, sonraki: 'SON_KEDI',
      efektler: [{ ses: 'sesler/nyan-cat.mp3', an: 5, seviye: 0.7 }] },   // son ekranında da sürer, "Baştan oyna" ile kısılır
    SON_KEDI: { tur: 'son', sonNo: 2, baslik: "Kozmo'nun Noeli", metin: "Motor patladı ama Kozmo turbo moda geçti. Ekip gökkuşağının peşinde Dünya'ya ulaştı." },
    S21B: { tur: 'klip', baslik: 'Yaşam ünitesi: arıza', video: 'videolar/yasam_ariza.mp4', sure: 10, sonraki: 'C4B' },
    C4B: {
      tur: 'secim', soru: 'Yaşam ünitesinde basınç yükseliyor. Ne yapalım?', sure: 10, varsayilan: 0,
      secenekler: [
        { metin: '🔧 Ana vanayı kapat, yedek filtreye geçiş yap', hedef: 'S22B', etki: { zaman: -20 } },
        { metin: '⚙️ Yedek pompayı tam güçte çalıştır, sistemi zorla', hedef: 'S23', etki: { zaman: -15 } },
      ],
    },
    S22B: { tur: 'klip', baslik: 'Yedek filtre takıldı', video: 'videolar/yedek-filtre.mp4', sure: 10, sonraki: 'S30B' },
    S30B: { tur: 'klip', baslik: 'Motor arızası', video: 'videolar/motor_ariza.mp4', sure: 10, sonraki: 'C2B' },
    C2B: {
      tur: 'secim', soru: 'Hangi kabloyu keselim?', sure: 10, varsayilan: 0,
      secenekler: [
        { metin: 'Mavi', hedef: 'S31B', etki: { zaman: -10 } },
        { metin: 'Kırmızı', hedef: 'S32', etki: { zaman: -10 } },
      ],
    },
    S31B: { tur: 'klip', baslik: 'Mavi kablo — motor düzeldi', video: 'videolar/mavi_kesme.mp4', sure: 10, sonraki: 'S41' },
    S41: { tur: 'klip', baslik: 'Yönelim: sorun', video: 'videolar/yonelim-sorunu.mp4', sure: 10, sonraki: 'C5' },
    C5: {
      tur: 'secim', soru: 'Yönelimi kurtarmanın son şansı. Ne yapalım?', sure: 10, varsayilan: 0,
      secenekler: [
        { metin: '🚀 İticileri tam güçte ters yöne ateşle', hedef: 'S42', etki: { zaman: -30 } },
        { metin: '🧮 Otopilotu kapat, elle hesapla', hedef: 'S44', etki: { zaman: -30 } },
      ],
    },
    S42: { tur: 'klip', baslik: 'İticiler ters yönde — kurtulduk', video: 'videolar/yonelim-dogru.mp4', sure: 10, sonraki: 'S43' },
    S43: { tur: 'klip', baslik: 'Dünya yolunda', video: 'videolar/yonelim-dogru-son-sahne.mp4', sure: 10, sonraki: 'SANS1' },
    SANS1: {
      tur: 'sans',
      // %70 kapanış (dünya dönüşü), %30 gizli son: imposter. Oynatıcı rastgele seçer.
      sans: [
        { o: 70, hedef: 'S45' },
        { o: 30, hedef: 'S45B' },
      ],
    },
    S45: { tur: 'klip', baslik: 'Kapanış', video: 'videolar/kapanis.mp4', sure: 10, sonraki: 'SON_DUNYA' },
    S45B: { tur: 'klip', baslik: 'Gizli son: imposter', video: 'videolar/imposter.mp4', sure: 10, sonraki: 'SON_IMPOSTER' },
    SON_DUNYA: { tur: 'son', sonNo: 3, baslik: "Dünya'ya dönüş başarılı", metin: 'İticiler tam gücüyle ters yöne itti ve MEOW-26 kara deliğin çekiminden sıyrıldı. Sabahın ilk ışığında Dünya görünürken herkes yerine oturdu: Noel sabahı, tam vaktinde. Kozmo mağrur bir kuyruk salladı.' },
    S44: { tur: 'klip', baslik: 'Otopilot kapalı — manuel kontrol', video: 'videolar/yonelim-manuel.mp4', sure: 10, sonraki: 'S46' },
    S46: { tur: 'klip', baslik: 'Manuel kontrol yetmedi', video: 'videolar/yonelim-manuel-son-sahne.mp4', sure: 10, sonraki: 'SON_KARA' },
    SON_KARA: { tur: 'son', sonNo: 4, baslik: 'Kara delik… Noel Baba kurtardı!', metin: 'Elle hesap yetmedi; MEOW-26 kara deliğe çekildi. "Bitti" derken gökten bir kızak süzüldü: Noel Baba! "Hop hop, böyle de sevilir!" Ekip Noeli kızakta, Dünya yolunda kutladı.' },
    // Gizli son (%30 ihtimalle SANS1'den): ulaşıldığında sayaç 1/1 olur. sonNo'suz — son sayacına dahil değil.
    SON_IMPOSTER: { tur: 'son', gizli: true, baslik: 'Kozmo was an impostor', metin: 'Tüm sorunları şeytani kedi Kozmo çıkarıyordu!', metinEn: 'The evil cat Kozmo was behind every malfunction!' },
  },
};
