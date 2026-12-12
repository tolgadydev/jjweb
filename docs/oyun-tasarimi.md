# Oyun Tasarımı: "KIZAK-1: Noel'e Dönüş" (v4 taslak)

Web tabanlı, video ara sahneli, seçimli hikâye oyunu.

> **Durum:** Aşağıdaki akış taslaktır ve `oyun/hikaye.js` içinde yer tutucularla oynanır; sahne dosyaları henüz yazılmadı.
> Geçişler artık birebir kare zinciriyle değil, son kare referansıyla yapılıyor (`docs/sahne-gecisleri.md`).

## Hikâye özeti

Noel arifesi. KIZAK-1 bir kara deliğin yanında motorlarını kaybeder. Dört astronot (Deniz, Ece,
Bora, Mert) ve gemi kedisi Kozmo, Noel sabahından önce Dünya'ya dönmek zorunda. Son çare:
Kozmo'nun "turbo modu".

## Seçimler oyunu nasıl etkiler (3 yöntem)

**Her olay tek 10 sn video.** Seçim → o seçimin videosu → sonraki seçim.

| Yöntem | Ne demek | Video maliyeti |
|---|---|---|
| **Dallan, birleş** | Seçim farklı bir video oynatır, sonra dallar aynı sonraki seçime bağlanır | Dal başına 1 video |
| **Farklı son** | Seçim farklı bir sona götürür | Son başına 1 video |
| **Durum bayrağı** | Seçim bir değer tutar (zaman, Kozmo'nun güveni…); sonda metin/puan değişir | Video yok |

## Akış grafiği (taslak)

```mermaid
flowchart TD
  S10[S10 Açılış: kara delik, motorlar bozuk] --> C1{C1: Motor öldü. Ne yapalım?}
  C1 -->|Kozmo'yu kullan| S20[S20 Turbo Kedi: tost, gökkuşağı, Dünya]
  C1 -->|Ece tamir etsin| S21[S21 Tamir: motor patlar]
  S20 --> C2{C2: Dünya'ya nasıl ineriz?}
  S21 --> C3{C3: Motor patladı! Şimdi ne yapalım?}
  C3 -->|Kozmo'yu çağır| S20
  C3 -->|Kaçış kapsülüne bin| S22[S22 Kaçış kapsülü] --> SC((SON C: Kapsülde Noel))
  C2 -->|Kozmo yönetsin| S30[S30 Bacadan iniş] --> SA((SON A: Kozmo'nun Noeli))
  C2 -->|Deniz yönetsin| S31[S31 Kuzey Kutbu'na çakılma] --> SB((SON B: Kutupta Noel))
```

Taslaktır; seçimler değişebilir. Her kutu tek 10 sn videodur.

## Seçim tasarımı

- Her seçim noktası **2 seçenek**, **10 sn** süre. Süre dolarsa varsayılan seçilir.
- Seçim sırasında önceki videonun son karesi ekranda bekler.
- Seçimden sonraki video, o son kareyi referans alarak üretilir.

## Teknik çerçeve

- Saf HTML/CSS/JS. Hikâye verisi `oyun/hikaye.js`, oynatıcı `oyun/index.html`.
- Video yoksa oynatıcı yer tutucu kart gösterir; graf videolar olmadan test edilebilir.
- MP4 (H.264), 1280×720. Sahne başına tek 10 sn video.
