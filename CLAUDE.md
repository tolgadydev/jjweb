# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Proje: jjweb (Jingle Web Jam 2026)

Seçimli, video ara sahneli web oyunu: **"MEOW-26: Noel'e Dönüş"**. Yarışma: 12 Aralık 2026,
TED Üniversitesi (`docs/yarisma.md`). Videoları Gemini (Veo) üretir. Claude'un işi
**tutarlılık**: karakterler değişmesin, sahneler arası geçiş kopmasın.

## Önce oku

| Dosya | Ne için |
|---|---|
| `karakterler/ekip.md` | **Tek doğru kaynak.** Karakter, araç ve mekân DNA blokları; ekran düzeni |
| `docs/sahne-gecisleri.md` | Kare zinciri, hub karesi, birleşme, ses ve QC kuralları |
| `docs/yol-haritasi.md` | Web işinin sırası ve video ekibine teslim kuralları |
| `docs/oyun-tasarimi.md` | Hikâye grafiği, sonlar, seçim tasarımı |
| `docs/video-pipeline.md` | Claude + Veo üretim hattı, prompt şablonu |
| `sahneler/*.md` | Sahne vuruşları, klipler, Veo promptları |
| `oyun/hikaye.js` | Oynatıcının okuduğu graf |

## Altın kurallar

1. **Karakter metnini asla yeniden yazma.** Promptlarda yalnız `{{DENIZ}}`, `{{STYLE}}` gibi yer
   tutucular kullan; `node araclar/prompt-kur.js <sahne.md>` bunları `ekip.md`'den birebir doldurur.
   Karakter değişecekse önce `ekip.md` güncellenir, sonra tüm promptlar yeniden kurulur.
2. **Promptta yalnız stil + karakterler.** Gemi, kabin, uzay tarifi yazılmaz. Veo'ya referans:
   `karakterler/ekip-referans.png` + önceki sahnenin son karesi. Arka plan birebir olmak zorunda
   değil; sahneler arası hafif kopukluk kabul (`docs/sahne-gecisleri.md`).
3. **Bir sahne = bir olay = tek 10 sn video.** Parçaya bölünmez. Son an bir duruş anı; son karesi
   `kareler/Sxx-son.png` olarak alınır ve sonraki sahneye ref 2 olur.
4. **Videoda müzik yok** (`NO MUSIC`). Sahne müziği ve efektler oynatıcıda ayrı
   katman olarak eklenir (`docs/sesler.md`).
5. **Ekran yönü:** ön çekimde soldan sağa Mert (arka), Bora, Ece, Deniz; Kozmo sağ alt.
6. **Telifli varlık yok.** `referans/` içindeki ilham görselleri üretime girmez (`docs/yarisma.md`).
7. Her graf değişikliğinden sonra `node araclar/zincir-kontrol.js` çalıştır, hata 0 olmalı.
8. Dil: dokümanlar ve replikler Türkçe; Veo promptlarının gövdesi İngilizce (replikler Türkçe kalır).
9. Commit ve push yalnız kullanıcı açıkça isterse.

## Geliştirme komutları

Derleme, paket yöneticisi, linter ve test paketi yok; saf HTML/CSS/JS. Tek otomatik denetim zincir kontrolüdür.

| İş | Komut |
|---|---|
| Oyunu çalıştır | `oyun/index.html` dosyasını tarayıcıda aç (sunucu gerekmez); `?debug` eklenirse yol ve "Videoyu atla" düğmesi görünür |
| Grafı denetle | `node araclar/zincir-kontrol.js` (hata varsa çıkış kodu 1) |
| Tek sahnenin promptunu kur | `node araclar/prompt-kur.js sahneler/Sxx-ad.md` (bilinmeyen `{{AD}}` varsa çıkış kodu 2) |
| Son kareyi al (ffmpeg gerekir) | `.\araclar\son-kare.ps1 oyun\videolar\Sxx.mp4 kareler\Sxx-son.png` |

`araclar/veo_uret.py` denenmemiş taslaktır ve yalnız 4/6/8 sn üretir; 10 sn kuralına uymaz.

## Mimari

İki ayrı hat var, `Sxx` sahne kimliğiyle birleşirler:

- **Üretim:** `karakterler/ekip.md` + `sahneler/Sxx-*.md` → `prompt-kur.js` → `prompts/Sxx.txt` →
  Veo → `oyun/videolar/Sxx.mp4` → `son-kare.ps1` → `kareler/Sxx-son.png` (sonraki sahnenin ref 2'si).
- **Oyun:** `oyun/hikaye.js` (`window.HIKAYE`: `baslangic` + `durum` + `dugumler`; `sonSayisi`
  = sonların üst sınırı, hepsi yazılmamış olabilir) → `oyun/index.html`.
  Aynı dosyayı `zincir-kontrol.js` de Node'da okur; bu yüzden tarayıcı API'si kullanmamalı.

`prompt-kur.js`, `ekip.md`'deki dil etiketi olmayan kod bloklarını ilk büyük harfli kelimesiyle
(`STYLE:`, `DENIZ:`) adlandırır. Blok biçimini bozma; ad yalnız A-Z olabilir.

### Düğüm türleri (`hikaye.js`)

| `tur` | Alanlar |
|---|---|
| `klip` | `video`, `sure` (sn), `sonraki`, isteğe bağlı `baslik` |
| `secim` | `soru`, `secenekler: [{metin, hedef, etki?, kosul?, kilit?}]`, `sure` (sn), `varsayilan` (seçenek indeksi), isteğe bağlı `bekleme` (döngü videosu) |
| `son` | `baslik`, `metin`, isteğe bağlı `sonNo` (video oynatmaz; son sahnesi için önüne `klip` koy) |

`etki` kaynakları değiştirir (`{enerji, oksijen, zaman, parca}`), `kosul` karşılanmayan şıkkı
kilitli gösterir. `kilit: 'Yakında'` videosu gelmemiş şık içindir: hedef yazılmaz, video gelince `kilit` silinip
`hedef` eklenir. Şık sayısı genelde 3, en fazla 6 (denetleyici 6'dan fazlasını hata sayar).

Video yolları `oyun/` klasörüne görelidir. Dosyalar ekibin verdiği adla durur (`videolar/motor_ariza.mp4`);
düğüm kimliğiyle eşleşme yalnız `hikaye.js`'teki `video` alanındadır.

### Oynatıcı

- Hazır video havuzu (`havuz`): olası her sonraki video kendi gizli `<video>` öğesinde yüklü bekler, seçimde
  yeniden yüklenmeden başlatılıp görünür yapılır. `tut()` gereksizleri bırakır. Tıklama ile geçiş arasına bekleme ekleme.
- Video yoksa ya da 20 sn içinde yüklenmezse `sure` kadar yer tutucu çizilir; graf videosuz denenebilir.
- Seçimde önceki videonun son karesi ekranda kalır (`bekleme` varsa o döner).
- Seçim şeridi **Alt Şerit / Noel** stilidir (alttan yükselen bant + şeffaf altın çerçeveli kartlar + kar yağışı; karar:
  `docs/secim-ekrani-onizleme.html`); 1–6 tuşları şık seçer.
- Kaynaklar ekranda gösterilmez; `etki` dahili durumu değiştirir, `kosul` kilitleri şık üstünde gerekçeyle görünür.
- "Baştan oyna" kaynakları başa alır.
- Ses katmanları: videonun sesi + sahne müziği (`muzik`) + efektler (`efektler`, videonun `currentTime`'ına bağlı); alanlar ve
  lisans tablosu `docs/sesler.md`. `<audio>` ile çalar; Web Audio'ya çevirme, `file://` ile açılınca dosyalar okunamaz.
- Klavyeyle tam kullanım (fare gerekmez): başlangıçta Enter/1 = BAŞLA, şıklar 1–6, son ekranında
  1/Enter = baştan oyna, M = müziği aç/kapat, C = altyazı aç/kapat. Gizli sahne: son ekranında "KOZMO" yazılır
  (bulunduğu `localStorage meow26-gizli`'de; sayaç son ekranında 0/1–1/1).
- Açılış müziği (`oyun/muzik.mp3`) yalnız açılış ekranında çalar, BAŞLA ile biter. Tarayıcı engellerse ilk tıklamada başlar;
  `acilis.mp4` sessiz oynar.
- Son ekranındaki «Ulaşılan sonlar: x / toplam» `localStorage`'da (`meow26-sonlar`) tutulur; toplam `hikaye.js`'teki `son` düğümlerinden sayılır.

### Eski doküman

- `docs/video-pipeline.md` eski `Kxx`/`Fxx` adlarını, kare zincirini ve `{{SHIP}}` gibi artık
  olmayan blokları içerir. Çelişkide `docs/sahne-gecisleri.md` ve `ekip.md` geçerlidir.

## Sohbet komutları

- **«[Sxx] promptunu üret»**: sahne dosyasındaki ```` ```veo Sxx```` bloğunu yaz ya da güncelle
  (yalnız yer tutucularla), sonra `node araclar/prompt-kur.js` çalıştır ve `prompts/Sxx.txt` yolunu ver.
  Hangi referansların (ekip görseli + önceki sahnenin son karesi) verileceğini de yaz.
- **«yeni sahne: …»**: `sahneler/_sablon.md` ile yeni dosya aç. Vuruş tablosu ve Veo blokları olsun. `oyun/hikaye.js`'e düğümleri ekle, zincir kontrolü çalıştır.
- **«[Sxx] QC yap»**: `kareler/` içindeki ilk/son kare PNG'lerine ve videodan çıkarılmış ara karelere
  bak, `docs/sahne-gecisleri.md` «Kalite kontrol» listesini tek tek işaretle, sorunlu maddeye düzeltilmiş prompt öner.
- **«zinciri kontrol et»**: `node araclar/zincir-kontrol.js` çalıştır ve sonucu özetle.

## Klasörler

```
karakterler/   ekip.md, ekip-referans.png (ekip görseli)
sahneler/      _sablon.md, Sxx-*.md
prompts/       prompt-kur.js çıktısı (Sxx.txt). Elle düzenleme yok
kareler/       Sxx-son.png sahne son kareleri (sonraki sahneye referans)
oyun/          index.html (oynatıcı), hikaye.js (graf), videolar/Sxx.mp4
araclar/       prompt-kur.js, zincir-kontrol.js, son-kare.ps1, veo_uret.py
docs/          yarışma, tasarım, geçişler, video hattı, yol haritası, arayüz önerileri
referans/      yalnız ilham (telifli olabilir, yayınlanmaz)
```
