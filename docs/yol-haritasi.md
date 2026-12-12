# Web Uygulaması Yol Haritası

Statik site: sunucu, veritabanı ve derleme adımı yok. Web işi videoları beklemez; gelmeyen
videonun yerinde oynatıcı yer tutucu kart gösterir.

## Adımlar

- [x] **1. Oynanabilir iskelet:** taslak akış `oyun/hikaye.js`'te, seçimde son kare bekler, sıradaki videolar önden yüklenir.
- [ ] **2. Akış:** motor arızası dalı hazır (2 seçim, 2 son). Yaşam dalının arıza sahnesi bağlandı (`yasam-yuksek-basinc.mp4`); kendi alt seçimleri bekleniyor. **Yönelim hep son arıza** — başarısızlıkta kara delik + Noel Baba, başarıda dünya dönüşü (videolar yapılıyor); yarışma listesi en az 3 seçim ve 3 son istiyor.
- [x] **3. Yayın:** Cloudflare Workers — `https://jjweb.emreatlihan.workers.dev` (git push = otomatik deploy; yapılandırma `wrangler.toml`'da).
- [ ] **4. Videoları bağla:** motor dalının 6 videosu bağlı. Gelen her dosyadan sonra `node araclar/zincir-kontrol.js` ve oyunda izleme.
- [x] **5. Arayüz:** başlangıç/son ekranı, Alt Şerit seçim şeridi, mobil görünüm, ulaşılan sonlar sayacı.
- [ ] **6. Müzik ve efektler:** açılış müziği ve sahne ses katmanları hazır (`docs/sesler.md`); sahne sesleri bekleniyor. `oyun/muzik.mp3` lisans kaynağı not edilecek.
- [ ] **7. Son test:** tüm sonlar, telefon, yarışma salonunun ağı; jüri için 60 sn ekran kaydı.

Süre daralırsa 5 ve 6 küçültülür; 2, 3, 4 ve 7 atlanmaz.

## Video ekibinden beklenen

| Konu | Kural |
|---|---|
| Yer ve ad | `oyun/videolar/` klasörü (yayında yalnız `oyun/` görünür). Ad küçük harf, boşluksuz ve Türkçe karaktersiz: `motor_ariza.mp4` |
| Biçim | MP4, H.264, 10 sn, **1280×720**. Tek istisna açılış ekranı videosu `acilis.mp4`: 1920×1080 |
| Hızlı açılış | «Fast start» (moov başta): `ffmpeg -i ham.mp4 -c copy -movflags +faststart S10.mp4` |
| İlk an | Siyah kare ya da karartmayla açılmasın; yoksa geçiş gecikmiş gibi görünür |
| Ses | Efekt ve replik var, **müzik yok** |
| Son an | Duruş anı; seçim sırasında bu kare ekranda kalır |

Bağlı videolar: `baslangic`, `ilk_ariza`, `motor_ariza`, `mavi_kesme`, `kirmizi-kesme`, `nyan-cat`.
Beklenen: **yaşam ünitesi** ve **yönelim** arızası dallarının videoları.
