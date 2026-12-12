# Web Uygulaması Yol Haritası

Statik site: sunucu, veritabanı ve derleme adımı yok. Web işi videoları beklemez; gelmeyen
videonun yerinde oynatıcı yer tutucu kart gösterir.

## Adımlar

- [x] **1. Oynanabilir iskelet:** taslak akış `oyun/hikaye.js`'te, seçimde son kare bekler, sıradaki videolar önden yüklenir.
- [x] **2. Üçüncü seçim:** S21'den sonra C3 eklendi; akışta 3 seçim ve 3 son var.
- [x] **3. Yayın:** Cloudflare Workers — `https://jjweb.emreatlihan.workers.dev` (git push = otomatik deploy; yapılandırma `wrangler.toml`'da).
- [ ] **4. Videoları bağla:** gelen her dosyadan sonra `node araclar/zincir-kontrol.js` ve oyunda izleme.
- [x] **5. Arayüz:** başlangıç/son ekranı, Alt Şerit seçim şeridi, kaynak HUD'ı, mobil görünüm, ulaşılan sonlar sayacı.
- [ ] **6. Müzik:** yalnız açılış ekranında çalar (hazır). `oyun/muzik.mp3` lisans kaynağı not edilecek.
- [ ] **7. Son test:** tüm sonlar, telefon, yarışma salonunun ağı; jüri için 60 sn ekran kaydı.

Süre daralırsa 5 ve 6 küçültülür; 2, 3, 4 ve 7 atlanmaz.

## Video ekibinden beklenen

| Konu | Kural |
|---|---|
| Yer ve ad | `oyun/videolar/S10.mp4` (büyük S, küçük `.mp4`; yayında harf farkı dosyayı bulunamaz yapar) |
| Biçim | MP4, H.264, 10 sn, **1280×720**. Tek istisna açılış ekranı videosu `acilis.mp4`: 1920×1080 |
| Hızlı açılış | «Fast start» (moov başta): `ffmpeg -i ham.mp4 -c copy -movflags +faststart S10.mp4` |
| İlk an | Siyah kare ya da karartmayla açılmasın; yoksa geçiş gecikmiş gibi görünür |
| Ses | Efekt ve replik var, **müzik yok** |
| Son an | Duruş anı; seçim sırasında bu kare ekranda kalır |

Taslak akışın videoları: `S10`, `S20`, `S21`, `S22`, `S30`, `S31`. Önce **S10, S20, S30**: bu üçü baştan
sona tam bir yol oluşturur. `S20` iki yerden gelir (S10 ve S21), bir kez üretilir. Güncel eksik listesi: `node araclar/zincir-kontrol.js`.
