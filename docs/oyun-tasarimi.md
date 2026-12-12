# Oyun Tasarımı: "KIZAK-1: Noel'e Dönüş" (v5)

Web tabanlı, video ara sahneli, seçimli hikâye oyunu. Bu sürümde hackathon senaryosu işlendi;
Veo promptları ayrı hatta üretilir (`docs/video-pipeline.md` — sahne dosyalarındaki ```` ```veo ````
blokları), videolar repoya `oyun/videolar/` altına konur.

## Senaryo (hackathon duyurusu işlenmiş)

24 Aralık 2026 gecesi, **Aurora-26** uzay istasyonu. Dört astronot (Deniz, Ece, Bora, Mert) ve
gemi kedisi Kozmo, Noel'i aileleriyle geçirmek için Dünya'ya dönmeye hazırlanırken üç kritik
sistemde arıza oluşur: **⚡ güç dağıtım**, **🫁 yaşam destek**, **🛰 yönelim**. Üstelik istasyon
bir kara deliğin çekim alanına sürüklenmektedir. Noel sabahına kalan süre: **6 saat**.

Ekibin dönüş aracı istasyonun kurtarma kızakları: **KIZAK-1**. Oyuncu, sınırlı kaynakları
yöneterek sistemleri onarır ve ekibi eve götürür — ya da götüremez.

## Kaynaklar (oyun içi durum)

`oyun/hikaye.js` içinde `durum` ile başlar; seçimlerin `etki`sı ile değişir. HUD'da gösterilir.

| Alan | Anlam | Başlangıç |
|---|---|---|
| `enerji` | Güç sisteminde kullanılabilir yük (%) | 60 |
| `oksijen` | Yaşam destek rezervi (%) | 100 |
| `zaman` | Kalan süre (dakika) — 6 saat | 360 |
| `parca` | Yedek parça sayısı | 3 |

- Etki: `etki: { parca: -1, enerji: 25, zaman: -40 }` (zaman aşağı sayılır).
- Koşul: `kosul: { parca: 1 }` → kaynağı yetersizse şık kilitli, gerekçesi yazılı gösterilir.
- Kaynaklar 0'ın altına inmez.

## Oyun döngüsü

1. Sahne videosu oynar (tek klip, ~10 sn; `NO MUSIC`).
2. Video **son karede durur**; üzerine hafif şeffaf **koyu cam panel** açılır: soru + 1–6 şık.
   Her soruda 6 şık olmak zorunda değil; **en fazla 6**. Panel asla düz beyaz zemin değildir
   (tema değişkenleri: `oyun/index.html` içinde `--cam*`).
3. Oyuncu tıklar ya da **1–6** tuşlarına basar. Opsiyonel `sure` verilirse panelde geri sayım
   çalışır; süre dolunca `varsayilan` şık seçilir (varsayılan şık kilitliyse ilk açık şık).
4. Seçimin `etki`sı duruma işlenir; HUD güncellenir.
5. Panel açıkken hedef videolar **arka planda ön yüklenir** (temel double buffer; derin yükleme
   şeması ayrı bir dokümanda netleşecek — oynatıcıda `onYukle` işlevi tek giriş noktası).
6. Seçilen dalın videosu oynar; döngü sürer. `tur: 'son'` düğümüne varınca son ekranı açılır.

Video dosyası henüz repoda yoksa oynatıcı yer tutucu kart gösterir ve graf videolarsız
oynatılabilir kalır.

## Seçimler oyunu nasıl etkiler (3 yöntem)

| Yöntem | Ne demek | Video maliyeti |
|---|---|---|
| **Dallan, birleş** | Seçim farklı video oynatır, dallar aynı sonraki soruya bağlanır (demo: `C01`) | Dal başına 1 video |
| **Farklı son** | Seçim farklı sona götürür (demo: `C03`) | Son başına 1 video |
| **Durum (etki/kosul)** | Seçim kaynakları değiştirir; kilitli şık, son ekranındaki özet ve son seçimi etkiler | Video yok |

## Sonlar (plan: 5)

Yarışma kontrol listesi en az 3 son istiyor; biz **5 son** planlıyoruz. Taslak isimlendirme
(içerik ekibi netleştirir); demo grafında ilk 3'ü örneklidir (`SON1`–`SON3`):

1. **Noel'e Yetiştiler** — her şey zamanında; en iyi son.
2. **Buruk Varış** — kurtuldular ama Noel'i kaçırdılar.
3. **Aurora-26'da Noel** — istasyonda mahsur kaldılar; yine de birlikte.
4. **Kara deliğe doğru…** — kaynaklar tükendi.
5. **(twist son)** — içerik ekibi karar verir; örn. Kozmo'nun turbo modu tam zamanında.

## Graf şeması

`oyun/hikaye.js` tek veri kaynağıdır; oynatıcı (`oyun/index.html`) buradan okur.

```js
S01: { tur: 'klip', video: 'videolar/K01.mp4', baslik: '…', giris: 'F01A', cikis: 'F01B', sonraki: 'C01' },
C01: { tur: 'secim', kare: 'F01B', soru: '…', sure: 15, varsayilan: 0,
  secenekler: [ { metin: '…', hedef: 'S02', etki: {…}, kosul: {…} } ] },
SON1: { tur: 'son', sonNo: 1, video: 'videolar/K91.mp4', baslik: '…', metin: '…' },
```

- `klip` = tek 10 sn video (`oyun/videolar/Kxx.mp4`), `secim` = soru düğümü, `son` = son ekranı.
- Kare kimlikleri (`giris`/`cikis`/`kare`) video üretimi içindir (`docs/sahne-gecisleri.md`);
  videosu henüz üretilmemiş sahnelerde boş bırakılabilir.
- Şu an graf, mekaniği gösteren **ÖRNEK** grafdır; gerçek sorular/şıklar ekibe geldikçe
  düğümlerin yerine yazılır.

```mermaid
flowchart TD
  S01[S01 Alarm: Aurora-26] --> C01{C01 Hangi panel?}
  C01 -->|Güç| S02[S02 Kısa devre]
  C01 -->|Yaşam destek| S03[S03 Filtre]
  C01 -->|Yönelim| S04[S04 Jiroskop]
  S02 --> C02{C02 Parça harca mı?}
  S03 --> C02
  S04 --> C02
  C02 --> S05[S05 KIZAK-1 hazır] --> C03{C03 Kalkış?}
  C03 -->|Hemen| SON1((SON 1))
  C03 -->|Kontrol| SON2((SON 2))
  C03 -->|İstasyonda| SON3((SON 3))
```

## Sahne / soru ekleme

1. `oyun/hikaye.js`'e düğümü ekle (yukarıdaki şema; `klip` + gerekirse `secim`/`son`).
2. Video dosyasını `oyun/videolar/Kxx.mp4` olarak repoya koy (Veo çıktısı;
   üretim hattı: `docs/video-pipeline.md`, son kare alma: `docs/sahne-gecisleri.md`).
3. `node araclar/zincir-kontrol.js` çalıştır — **hata 0** olmalı (uyarı normal: eksik video vb.).

## Teknik çerçeve

- Saf HTML/CSS/JS, kurulum yok (GitHub Pages / Netlify'da açılır).
  Veri `oyun/hikaye.js`, oynatıcı `oyun/index.html`.
- Arayüz dili Türkçe; panel stili koyu cam, klavye desteği 1–6.
- Müzik oyunun tek ses katmanıdır: opsiyonel `oyun/muzik.mp3` (varsa sağ altta düğme çıkar);
  videolar sessiz üretilir (`NO MUSIC`).
- MP4 (H.264), 1280×720, sahne başına tek video.
- Yarışma kontrol listesi için: `docs/yarisma.md` (en az 3 son, 3 seçim noktası — biz 5 / çok).
