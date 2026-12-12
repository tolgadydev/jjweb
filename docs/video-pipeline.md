# Video Üretim Hattı: Claude + Gemini (Veo)

**Fikir:** Videoyu Gemini'nin video modeli **Veo** üretir. **Claude** ise yönetmen ve süreklilik
sorumlusudur: karakter kartını korur, promptları kartlardan birebir kurar, referans görselleri
kodla üretir, kare zincirini takip eder ve çıkan videoları kontrol eder.

## İki yol, hangisi ne zaman

| | **A) Veo videosu** | **B) Claude kod-render (kodla çizim)** |
|---|---|---|
| Görünüş | Sinematik, kamera hareketli, doğal ses efektleri | Temiz pixel-art, oyun içi ara sahne gibi |
| Karakter tutarlılığı | Referans + DNA ile **yüksek ama garanti değil** (her üretim biraz farklı olabilir) | **%100**: aynı kod aynı sprite'ı çizer |
| Geçiş kopukluğu | Kare zinciri ile çözülür (bkz. `sahne-gecisleri.md`) | Yok: tek motor, tek zaman çizelgesi |
| Hız | Klip başına dakikalar + tekrar denemeler | Sahne başına bir Claude oturumu, anında düzenleme |
| Etkileşim | Yalnız seçim noktalarında | Her an (tıklanabilir nesneler, mini oyun) |
| Dosya boyutu | MB'larca MP4 | Birkaç on KB HTML/JS |

**Önerimiz (hackathon için):** Oyunun omurgası **B** (kesin tutarlılık, hızlı iterasyon).
Vurucu 2–3 an (sonlar gibi) **A** ile, B'den alınan karelerden üretilir. B'nin
çıktıları (ekip kartı, sahne kareleri) A'ya hem referans hem giriş/çıkış karesi olur. İki yol
birbirini besler.

## Claude'un rolü: tutarlılık katmanı

1. **Karakter İncili:** `karakterler/ekip.md`. Promptlardaki her karakter metni buradaki DNA
   bloğunun birebir kopyasıdır. Claude promptu elle değil, bloklardan **birleştirerek** kurar.
2. **Referans görselleri:** Claude karakterleri kodla çizer (eski yöntem; artık ekip görseli kullanıcıdan gelir). Aynı sprite her seferinde piksel piksel aynıdır. Veo'ya "ingredient / reference
   image" olarak bu verilir.
3. **Kare zinciri:** Her klibin giriş ve çıkış karesi tanımlıdır (`sahneler/*.md`). Claude bir
   sonraki klibin promptunu yazarken ilk kareyi önceki klibin son karesinden verir.
4. **Kalite kontrol:** Üretilen videodan kareler çıkarılır (`araclar/son-kare.ps1`). Claude bu
   PNG'leri görür ve karakter kartıyla karşılaştırır: kişi sayısı, saç, renkler, gözlük, ekran
   yönü, müzik olup olmadığı. Sorun varsa düzeltilmiş prompt önerir.
5. **Sahne yazımı:** Yeni sahneler `sahneler/_sablon.md` ile yazılır. Vuruşlar, replikler,
   zamanlama ve klip bölümleri hep aynı biçimdedir.

## Veo'nun bizim için önemli özellikleri

> Model adları ve parametreler hızlı değişiyor. Kullanmadan önce Google AI Studio ya da
> `ai.google.dev/gemini-api/docs/video` üzerinden teyit edin.

- **Model:** Veo 3.1 (Gemini API'de `veo-3.1-generate-preview`, hızlı sürümü `veo-3.1-fast-generate-preview`).
- **Süre:** bizim kullandığımız araçta tek üretim **10 sn**. Sahneler ≤ 10 sn'lik kliplere bölünür.
- **Çözünürlük / oran:** 16:9; sahneler 720p, yalnız açılış ekranı videosu (`acilis.mp4`) 1080p.
- **İlk kare (image-to-video):** kare zincirinin temeli.
- **İlk + son kare:** hub karesi, bekleme döngüsü (ilk = son) ve birleşme karesi için.
- **Referans görseller (en fazla 3):** ref 1 = ekip görseli (5 karakter tek görselde),
  ref 2 = önceki sahnenin son karesi.
- **Uzatma (extend):** Veo ile üretilmiş bir klibi devam ettirir. Uzun tek planlar için.
- **Ses:** Veo ses de üretir. Biz müziği kapatıp yalnız efekt ve diyalog isteriz.
- **Arayüz alternatifi:** Kod yazmadan denemek için Google **Flow** ya da Gemini uygulaması
  (Frames to video, Ingredients to video).

## Adım adım (bir klip)

1. `sahneler/Sxx-*.md` içinden klibi seç (örn. K41).
2. Claude'a: **«K41 promptunu üret»**. Claude stil DNA'sı, ilgili karakter ve mekân DNA'ları,
   eylem ve kamera ile `NO MUSIC` satırını birleştirir ve sahne dosyasına yazar.
3. Giriş karesi `kareler/F40.png` hazır mı kontrol et. Yoksa önceki klibin son karesini çıkar.
4. Veo'da üret (UI'da ya da `araclar/veo_uret.py` ile):
   - ilk kare = `kareler/F40.png`
   - (varsa) son kare = `kareler/F41.png`
   - referans 1 = `karakterler/ekip-referans.png`, referans 2-3 = önceki sahnenin son kare(leri)
5. Çıkan videoyu `oyun/videolar/K41.mp4` olarak kaydet.
6. `araclar/son-kare.ps1 oyun/videolar/K41.mp4 kareler/F41.png` ile çıkış karesini al.
7. Claude'a: **«K41 QC yap»**. Kontrol listesinden geçmezse prompt düzeltilip tekrar üretilir.
8. `oyun/hikaye.js` içinde K41'in `video` alanı güncellenir. Oynatıcıda zincir test edilir.

## Prompt şablonu (v4: sade)

Promptta yalnız stil + karakter + gemi/uzay DNA'sı ve kısa bir eylem olur. Gerisini görseller taşır
(`sahne-gecisleri.md` §8).

```
{{STYLE}}

CHARACTERS (reference image 1 shows the exact crew):
{{CREW}}
{{DENIZ}} {{ECE}} {{BORA}} {{MERT}} {{KOZMO}}   (yalnız sahnede olanlar)

SETTING: {{SHIP}} / {{COCKPIT}} / {{SPACE}} / {{EARTH}}
CONTINUITY: the ship, cabin and space look exactly as in reference images 2-3 (previous scene).

SHOT: {kamera, ekran sırası}
ACTION: {3-4 kısa cümle, en fazla 3 zaman damgası}
DIALOGUE (Turkish): {en fazla 2-3 kısa replik}
END FRAME: {duruş anı}
AUDIO: sound effects only: {...}. NO MUSIC.
AVOID: extra people, changing faces or hair, realistic style, on-screen text.
```

## Araç kurulumu

- **ffmpeg** (kare çıkarma için, bu makinede yok): `winget install Gyan.FFmpeg`
- **Python + Gemini SDK** (isteğe bağlı API yolu): `pip install google-genai`, sonra ortam
  değişkeni `GEMINI_API_KEY`. Anahtar repoya **asla** yazılmaz.
