# CLAUDE.md: jjweb (Jingle Web Jam 2026)

Seçimli, video ara sahneli web oyunu: **"KIZAK-1: Noel'e Dönüş"**. Yarışma: 12 Aralık 2026,
TED Üniversitesi (`docs/yarisma.md`). Videoları Gemini (Veo) üretir. Claude'un işi
**tutarlılık**: karakterler değişmesin, sahneler arası geçiş kopmasın.

## Önce oku

| Dosya | Ne için |
|---|---|
| `karakterler/ekip.md` | **Tek doğru kaynak.** Karakter, araç ve mekân DNA blokları; ekran düzeni |
| `docs/sahne-gecisleri.md` | Kare zinciri, hub karesi, birleşme, ses ve QC kuralları |
| `docs/oyun-tasarimi.md` | Hikâye grafiği, sonlar, seçim tasarımı |
| `docs/video-pipeline.md` | Claude + Veo üretim hattı, prompt şablonu |
| `sahneler/*.md` | Sahne vuruşları, klipler, Veo promptları |
| `oyun/hikaye.js` | Oynatıcının okuduğu graf (kare kimlikleri dahil) |

## Altın kurallar

1. **Karakter metnini asla yeniden yazma.** Promptlarda yalnız `{{DENIZ}}`, `{{STYLE}}` gibi yer
   tutucular kullan; `node araclar/prompt-kur.js <sahne.md>` bunları `ekip.md`'den birebir doldurur.
   Karakter değişecekse önce `ekip.md` güncellenir, sonra tüm promptlar yeniden kurulur.
2. **Promptta yalnız stil + karakterler.** Gemi, kabin, uzay tarifi yazılmaz. Veo'ya referans:
   `karakterler/ekip-referans.png` + önceki sahnenin son karesi. Arka plan birebir olmak zorunda
   değil; sahneler arası hafif kopukluk kabul (`docs/sahne-gecisleri.md`).
3. **Bir sahne = bir olay = tek 10 sn video.** Parçaya bölünmez. Son an bir duruş anı; son karesi
   `kareler/Sxx-son.png` olarak alınır ve sonraki sahneye ref 2 olur.
4. **Videoda müzik yok** (`NO MUSIC`). Müzik oyunda tek katman olarak çalar.
5. **Ekran yönü:** ön çekimde soldan sağa Mert (arka), Deniz, Ece, Bora; Kozmo sağ alt.
6. **Telifli varlık yok.** `referans/` içindeki ilham görselleri üretime girmez (`docs/yarisma.md`).
7. Her graf değişikliğinden sonra `node araclar/zincir-kontrol.js` çalıştır, hata 0 olmalı.
8. Dil: dokümanlar ve replikler Türkçe; Veo promptlarının gövdesi İngilizce (replikler Türkçe kalır).
9. Commit ve push yalnız kullanıcı açıkça isterse.

## Komutlar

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
oyun/          index.html (oynatıcı), hikaye.js (graf), videolar/Kxx.mp4
araclar/       prompt-kur.js, zincir-kontrol.js, son-kare.ps1, veo_uret.py
docs/          yarışma, tasarım, geçişler, video hattı
referans/      yalnız ilham (telifli olabilir, yayınlanmaz)
```
