# Sahne Geçişleri

## Yöntem (sade)

**Bir sahne = bir olay = tek 10 sn video.** Örnek: oyuncu "Kozmo'yu kullan" seçer → tek video:
kediyi alırlar, sırtına tost bağlarlar, gökkuşağı iziyle Dünya'ya uçarlar. Parçaya bölünmez.

Birebir kare zinciri yok. Her video şöyle üretilir:

| Veo'ya | Ne |
|---|---|
| Prompt | `{{STYLE}}` + karakter DNA blokları + kısa eylem. Gemi, kabin, uzay tarifi **yazılmaz**. |
| Referans 1 | `karakterler/ekip-referans.png` (karakterler hep aynı kalsın) |
| Referans 2 | Önceki videonun **tek bir son karesi** (`kareler/Sxx-son.png`). İlk sahnede yok. |

Arka plan (gemi, uzay, kabin) önceki karede ne varsa ondan esinlenir; **birebir aynı olması
beklenmez**. Sahneler arasında hafif kopukluk kabul edilir. Öncelik: **karakterler değişmesin**.

Son kare alma: `araclar/son-kare.ps1 oyun/videolar/Sxx.mp4 kareler/Sxx-son.png`.

## Seçimler ve birleşme

- Bir seçimden çıkan bütün dallar, seçimden önceki videonun son karesini referans alır.
- İki dal aynı sahneye bağlanıyorsa o sahne **bir kez** üretilir; referans olarak dallardan
  birinin son karesi verilir. Diğer dalda küçük kopukluk olur, kabul.
- Seçim beklerken video donmasın: seçimden önceki videonun son karesi ekranda bekler
  (ya da kısa bir bekleme döngüsü üretilir).

## Ses

- **Videoda müzik yok** (`NO MUSIC`, stil DNA'sında var). Videonun kendi efekt ve replikleri kalır;
  sahne müziği ve ek efektler oyunda ayrı katman olarak çalar (`docs/sesler.md`).

## Görsel kurallar

| Konu | Kural |
|---|---|
| Karakterler | Ekip görseliyle aynı yüz ve saç. Herkes aynı beyaz-gri uzay giysisi, cam fanus kask. |
| Ekran yönü | Ön çekimde soldan sağa Mert (arka), Bora, Ece, Deniz; Kozmo sağ alt. |
| Ölçek | Karakterler büyük (belden yukarı ya da omuz üstü). |
| Süre | Her video **10 sn**, tek parça. Son an bir duruş anı olsun (sonraki sahneye referans olacak). |

## Kalite kontrol (her klip için)

- [ ] Ekip 4 + 1 kedi mi? Yüzler ve saçlar ekip görseliyle aynı mı?
- [ ] Videoda müzik var mı? (Olmamalı.)
- [ ] Süre 10 sn mi, tek parça mı? Son kare bir duruş anı mı?
