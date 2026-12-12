# KIZAK-1: Noel'e Dönüş

**Jingle Web Jam 2026** (GDG on Campus TED Üniversitesi, 12 Aralık 2026) için seçimli,
video ara sahneli web oyunu. Dört astronot ve gemi kedisi Kozmo, Noel sabahından önce
Dünya'ya dönmeye çalışıyor. Oyuncunun kararları 3 farklı sona götürüyor.

## Hemen dene

| Ne | Nasıl |
|---|---|
| **Oyun iskeleti** (seçimler + yer tutucu klipler) | `oyun/index.html` dosyasını tarayıcıda aç |
| Veo promptlarını kur | `node araclar/prompt-kur.js sahneler/Sxx-….md` |
| Hikâye grafını ve eksik videoları denetle | `node araclar/zincir-kontrol.js` |

## Nasıl çalışıyoruz

1. Karakterler, araç ve mekânlar `karakterler/ekip.md` içinde **DNA blokları** olarak sabit.
2. Sahneler `sahneler/*.md` içinde vuruş vuruş yazılıyor. Her klibin giriş ve çıkış karesi tanımlı.
3. Promptlar yer tutuculardan **otomatik** kuruluyor, kimse karakteri elle yeniden tarif etmiyor.
4. Veo'ya her klipte: önceki klibin son karesi (ilk kare) + ekip kartı (referans) veriliyor.
5. Seçim noktaları hub karesinde buluşuyor. Bu yüzden dallar arası geçişte atlama olmuyor.

Ayrıntı: `docs/video-pipeline.md`, `docs/sahne-gecisleri.md`, `docs/oyun-tasarimi.md`.
Claude ile çalışma kuralları ve komutlar: `CLAUDE.md`.

## Gereksinimler

- Modern tarayıcı (Chrome / Edge önerilir; WebM kaydı için)
- Node.js (araç betikleri)
- ffmpeg (kare çıkarma): `winget install Gyan.FFmpeg`
- İsteğe bağlı: `pip install google-genai` + `GEMINI_API_KEY` (Veo'yu API'den çağırmak için)
