# Karakter Kartları: KIZAK-1 mürettebatı (v4)

> **Tek doğru kaynak budur.** Promptlar karakter, gemi ve uzay tanımını bu dosyadaki **DNA
> bloklarından kelimesi kelimesine** alır (`{{AD}}` yer tutucusu + `node araclar/prompt-kur.js`).
>
> **Kural: promptta yalnız stil ve karakterler.** Gemi, kabin, uzay gibi arka plan tarifleri
> promptlara yazılmaz; arka plan önceki sahnenin son karesinden gelir ve birebir aynı olması
> beklenmez (bkz. `docs/sahne-gecisleri.md`).
>
> Görsel referans: `karakterler/ekip-referans.png` (kullanıcının v4 ekip görseli). Veo'ya her
> klipte **referans 1** olarak verilir.

## Ortak stil DNA'sı

```
STYLE: detailed HD pixel art animation with soft painterly shading, glowing light and rim light,
exactly the art style of reference image 1. No photorealism, no 3D render, no film grain.
NO MUSIC in the audio: only sound effects and short Turkish dialogue.
```

## Ekip (referans görseldeki gibi)

| Kod | Ad | Rol | Görünüş | Görseldeki yeri |
|---|---|---|---|---|
| BRA | Bora | Pilot, kaptan | Açık ten, kısa dağınık kahverengi saç, sakalsız, köşeli çene | Ön sol |
| ECE | Ece | İletişim / mühendis | Açık ten, kâküllü kısa siyah küt saç, mikrofonlu gri kulaklık | Orta |
| DNZ | Deniz | Bilim insanı | Esmer ten, koyu kahve saç tek uzun örgü, ciddi bakış | Sağ |
| MRT | Mert | Teknisyen | Açık ten, kısa düzgün sarı saç, mavi göz | Arka sol |
| KZM | Kozmo | Gemi kedisi | Turuncu tekir, yeşil göz, beyaz ağız ve göğüs | Sağ alt köşe |

Ortak kıyafet: herkes **aynı beyaz-gri şişkin uzay giysisinde**, şeffaf yuvarlak cam fanus kask.
Renk ayrımı giysiden değil **saç ve yüzden** gelir.

### DNA blokları (promptlara aynen girer)

```
CREW: exactly four astronauts (Deniz, Ece, Bora, Mert) and one orange tabby cat (Kozmo), exactly as
in reference image 1. Never add or remove anyone. All four wear the same puffy white-grey
spacesuit and a clear round glass bubble helmet; faces clearly visible. Characters are large in frame.
```
```
BORA: young man, light skin, short messy brown hair, clean-shaven, strong jaw.
```
```
ECE: young woman, light skin, short black bob haircut with bangs, grey headset with a small microphone.
```
```
DENIZ: young woman, brown skin, dark brown hair in one long braid over the shoulder, serious look.
```
```
MERT: young man, light skin, short neat blond hair, blue eyes.
```
```
KOZMO: orange tabby cat, green eyes, white muzzle and chest. Never speaks.
```

## Ekran düzeni (referans görselden)

- **Ön çekim:** soldan sağa **Mert (arka), Bora (ön), Ece (orta), Deniz**, Kozmo sağ alt köşede.
- **Arka çekim:** ayna sırası: **Deniz, Ece, Bora, Mert**.

## Kişilik ve replik tonu

- **Bora:** kısa, emin cümleler. "Tutunun!" / "Söylemiştim!"
- **Ece:** soru soran, gerçekçi. "Emin misin?!"
- **Deniz:** sayılarla konuşur. "Motor sıfır. Yakıt sıfır."
- **Mert:** çılgın fikirlerin adamı. "Yuhuuu!"
- **Kozmo:** konuşmaz; esner, kuyruk sallar, kritik anda kahraman olur.
