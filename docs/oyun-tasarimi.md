# Oyun Tasarımı: "MEOW-26: Noel'e Dönüş" (v5)

Web tabanlı, video ara sahneli, seçimli hikâye oyunu. Bu sürümde hackathon senaryosu işlendi;
Veo promptları ayrı hatta üretilir (`docs/video-pipeline.md` — eski adları içerir, çelişkide
`docs/sahne-gecisleri.md` geçerlidir). Web işinin sırası ve video ekibine teslim kuralları:
`docs/yarisma.md` + `docs/yol-haritasi.md`.

> **Durum:** Akış `oyun/hikaye.js` içinde yer tutucularla oynanır; sahne dosyaları henüz
> yazılmadı. Geçişler son kare referansıyla yapılır (`docs/sahne-gecisleri.md`); birebir kare
> zinciri yoktur, kare kimlikleri alanları kaldırıldı.

## Senaryo (hackathon duyurusu işlenmiş)

24 Aralık 2026 gecesi, **Aurora-26** uzay istasyonu. Dört astronot (Bora, Ece, Deniz, Mert) ve
gemi kedisi Kozmo, Noel'i aileleriyle geçirmek için Dünya'ya dönmeye hazırlanırken üç kritik
sistemde arıza oluşur: **⚡ güç dağıtım**, **🫁 yaşam destek**, **🛰 yönelim**. Üstelik istasyon
bir kara deliğin çekim alanına sürüklenmektedir. Noel sabahına kalan süre: **6 saat**.

Ekibin dönüş aracı istasyonun kurtarma kızakları: **MEOW-26**. Oyuncu, sınırlı kaynakları
yöneterek sistemleri onarır ve ekibi eve götürür — ya da götüremez.

## Kaynaklar (oyun içi durum)

`oyun/hikaye.js` içinde `durum` ile başlar; seçimlerin `etki`sı ile değişir. Kaynaklar ekranda
gösterilmez; `kosul`u karşılanmayan şık, gerekçesiyle kilitli görünür.

| Alan | Anlam | Başlangıç |
|---|---|---|
| `enerji` | Güç sisteminde kullanılabilir yük (%) | 60 |
| `oksijen` | Yaşam destek rezervi (%) | 100 |
| `zaman` | Kalan süre (dakika) — 6 saat | 360 |
| `parca` | Yedek parça sayısı | 3 |

- Etki: `etki: { parca: -1, enerji: 25, zaman: -40 }` (zaman aşağı sayılır).
- Koşul: `kosul: { parca: 1 }` → kaynağı yetersizse şık kilitli, gerekçesi yazılı gösterilir.
- Kaynaklar 0'ın altına inmez; "Baştan oyna" başlangıç değerlerine döner.

## Oyun döngüsü

1. Sahne videosu oynar (tek klip, ~10 sn; `NO MUSIC`).
2. Video **son karede durur**; üzerine **Alt Şerit** açılır: alttan yükselen koyu bantta soru +
   yatay şık kartları. Şık sayısı genelde **3**, en fazla **6**; her soruda aynı olmak zorunda
   değil. Panel asla düz beyaz zemin değildir (stil kararı: `docs/secim-ekrani-onizleme.html` — Noel teması).
3. Oyuncu tıklar ya da **1–6** tuşlarına basar. Panelde geri sayım (`sure`) çalışır; süre dolunca
   `varsayilan` şık seçilir (varsayılan kilitliyse ilk açık şık).
4. Seçimin `etki`sı duruma işlenir.
5. Seçim beklerken olası **her sonraki video havuzda önden yüklenir**: her aday kendi gizli
   `<video>` öğesinde bekler, seçilince yeniden yüklenmeden başlar; `tut()` gereksizleri bırakır.
   (Double buffer; tıklama ile geçiş arasına bekleme eklenmez.)
6. Seçilen dalın videosu oynar; döngü sürer. `tur: 'son'` düğümüne varınca son ekranı açılır:
   başlık, metin ve «Ulaşılan sonlar: x / toplam» sayacı (`localStorage`,
   `meow26-sonlar`).

Video dosyası yoksa ya da 20 sn içinde yüklenmezse oynatıcı `sure` kadar yer tutucu kart çizer;
graf videolarsız oynatılabilir (`?debug` ile "Videoyu atla" ve yol görünür).

## Seçimler oyunu nasıl etkiler (3 yöntem)

| Yöntem | Ne demek | Video maliyeti |
|---|---|---|
| **Dallan, birleş** | Seçim farklı video oynatır, dallar aynı sonraki soruya bağlanır  | Dal başına 1 video |
| **Farklı son** | Seçim farklı sona götürür (`C2`) | Son başına 1 video |
| **Durum (etki/kosul)** | Seçim kaynakları değiştirir; kilitli şık ve son seçimi etkiler | Video yok |

## Sonlar (üst sınır 5)

`sonSayisi` sonların **üst sınırıdır (5)**; hepsi yazılmamış olabilir (boş kalabilir). Yarışma
kontrol listesi en az **3** son ister — şu an 2 tanesi yazılı: `SON_KEDI` (Nyan Cat başarısızlığı),
`SON_RICK` (Rick and Marty başarısızlığı). **Tasarım:** Yönelim hep son arıza; son adımın sonucu
sonları belirler. Plan:

3. **Dünya'ya dönüş başarılı** — yönelim başarıyla düzeltilirse (video yapılıyor).
4. **Kara delik — Noel Baba kurtarır** — yönelim başarısızsa; yalnız son adımda (video yapılıyor).
5. **Rick and Marty** — taslak başarısızlık sonu (ekip netleştirir).

**Gizli sahne:** son ekranında "KOZMO" yazılırsa oynar; son ekranındaki sayaç 0/1–1/1
(`localStorage meow26-gizli`). Videosu: `videolar/gizli-sahne.mp4` (yapılıyor).

## Graf şeması

`oyun/hikaye.js` tek veri kaynağıdır; oynatıcı (`oyun/index.html`) ve `araclar/zincir-kontrol.js`
buradan okur. Düğümler `window.HIKAYE.dugumler` **altına** yazılır.

```js
window.HIKAYE = {
  baslik: "MEOW-26: Noel'e Dönüş",
  tanim: 'Başlangıç ekranındaki kısa açıklama.',
  baslangic: 'S10',
  durum: { enerji: 60, oksijen: 100, zaman: 360, parca: 3 },
  sonSayisi: 5,   // sonların üst sınırı
  dugumler: {
    S10: { tur: 'klip', video: 'videolar/S10.mp4', sure: 10, baslik: '…', sonraki: 'C1' },
    C1:  { tur: 'secim', soru: '…', sure: 10, varsayilan: 0,
           secenekler: [ { metin: '…', hedef: 'S20', etki: { zaman: -10 }, kosul: { parca: 1 } } ] },
    SA:  { tur: 'son', sonNo: 1, baslik: '…', metin: '…' },
  },
};
```

- `klip` = tek 10 sn video (`oyun/videolar/Sxx.mp4`), `secim` = soru düğümü, `son` = son ekranı
  (video oynatmaz; son sahnesi gerekiyorsa önüne `klip` koy). Alan tablosu: CLAUDE.md.
- İki dal aynı sahneye bağlanıyorsa o sahne **bir kez** üretilir (`docs/sahne-gecisleri.md`).

```mermaid
flowchart TD
  S10[S10 Başlangıç] --> S20[S20 İlk arıza] --> C1{C1: Önce hangi arızaya bakalım? — 2 şık}
  C1 -->|Motor| S30[S30 Motor arızası] --> C2{C2: Hangi kabloyu keselim?}
  C1 -->|Yaşam| S21B[S21 Yaşam arızası] --> C4B{C4B: Basınç yükseliyor. Ne yapalım?}
  C2 -->|Mavi — doğru| S31[S31 Mavi kablo] --> S21A[S21 Yaşam arızası] --> C4A{C4A: Basınç yükseliyor}
  C2 -->|Kırmızı| S32[S32 Kırmızı kablo] --> S33[S33 Turbo Kedi] --> SK((SON_KEDI))
  C4B -->|Ana vanayı kapat — doğru| S22B[S22 Yedek filtre] --> S30B[S30 Motor arızası] --> C2B{C2B: Hangi kablo?}
  C2B -->|Mavi — doğru| S31B[S31 Mavi kablo] --> S41[S41 Yönelim sorunu]
  C4A -->|Ana vanayı kapat — doğru| S22A[S22 Yedek filtre] --> S41
  C4A & C4B -->|Pompa tam güç — yanlış| S23[S23 Yüksek basınç] --> S24[S24 Rick and Morty] --> SR((SON_RICK))
  S41 --> SY((SON_YAKINDA: devamı yapılıyor — kara delik/Noel Baba ya da dünya dönüşü))
```

## Sahne / soru ekleme

1. `oyun/hikaye.js`'te `dugumler` içine düğümü ekle (yukarıdaki şema; `klip` + gerekirse
   `secim`/`son`).
2. Video dosyasını `oyun/videolar/Sxx.mp4` olarak repoya koy (Veo çıktısı; biçim ve faststart
   kuralları: `docs/yol-haritasi.md` tablosu; son kare alma: `docs/sahne-gecisleri.md`).
3. `node araclar/zincir-kontrol.js` çalıştır — **hata 0** olmalı (uyarı normal: eksik video vb.).

## Teknik çerçeve

- Saf HTML/CSS/JS, kurulum yok (GitHub Pages / Netlify'da açılır).
  Veri `oyun/hikaye.js`, oynatıcı `oyun/index.html`. `hikaye.js` Node'da da okunur;
  tarayıcı API'si kullanmamalı.
- Arayüz dili Türkçe; seçim şeridi Alt Şerit stili (koyu cam; `docs/arayuz-onerileri.html`'de
  4 stil karşılaştırıldı, bu seçildi). Klavye: 1–6 şık seçimi.
- Sahne müziği ve efektler ayrı katmandır (`docs/sesler.md`). Açılış müziği yalnız açılışta çalar:
  opsiyonel `oyun/muzik.mp3` (varsa altta düğme çıkar); videolar müziksiz üretilir (`NO MUSIC`),
  efekt ve replikleri kalır.
- Altyazılar: videolardaki repliklerin İngilizcesi klip oynarken altta gösterilir.
  Veri `hikaye.js` içinde `altyazilar` haritasıdır (video yolu → `{t: başlangıç sn, d: süre, s: metin}`);
  klip bitince gizlenir, **C** tuşu aç/kapat yapar.
- Ulaşılan sonlar `localStorage`'da tutulur (`meow26-sonlar`); depolama kapalıysa yalnız
  oturum içinde sayılır.
- MP4 (H.264), sahne başına tek 10 sn video, 1280×720 (yalnız `acilis.mp4` 1920×1080). Yarışma kontrol listesi:
  `docs/yarisma.md` (en az 3 son, 3 seçim noktası — şu an 2 seçim + 2 son; kalanı yeni dallarla gelecek, üst sınır 5).
