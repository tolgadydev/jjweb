# Sahne sesleri: müzik ve efekt katmanları

Sesler videoya gömülmez; oyun onları videonun üstüne çalar. Dosyalar `oyun/sesler/` klasörüne konur
(MP3, boşluksuz ve Türkçe karaktersiz ad), hangi sahnede çalacakları `oyun/hikaye.js`'e yazılır.
Dosyası olmayan ses atlanır, oyun normal sürer.

```js
S31: {
  tur: 'klip', baslik: 'Mavi kablo', video: 'videolar/mavi_kesme.mp4', sure: 10, sonraki: 'SON_MAVI',
  muzik: { ses: 'sesler/gerilim.mp3', seviye: 0.15 },
  efektler: [
    { ses: 'sesler/kablo-kes.mp3', an: 3.2, seviye: 0.6 },
    { ses: 'sesler/alarm.mp3',     an: 5.0, seviye: 0.4 },
  ],
},
```

| Alan | Nerede | Anlamı |
|---|---|---|
| `muzik` | klip, seçim, son | Dosya yolu ya da `{ ses, seviye }` (varsayılan 0.15). **Yazılmazsa** çalan müzik sürer, `null` susturur. Aynı dosya kesilmeden devam eder, farklısına 1 sn'de yumuşak geçilir |
| `efektler` | yalnız klip | `an`: videonun kaçıncı saniyesi. `seviye` varsayılanı 0.5. Sahne bitince başlamış efekt kesilmez, bu yüzden kısa olsun |
| `videoSesi` | yalnız klip | Videonun kendi sesi, varsayılan 1 (konuşma ve efekt birlikte kısılır) |
| `secimSesi` | en üstte, `sonSayisi` yanında | `{ ses, seviye }`: şık seçilince çalar (süre dolunca çalmaz) |

Seviyeler 0 ile 1 arasındadır. Değişiklikten sonra `node araclar/zincir-kontrol.js` çalıştır; eksik dosyaları da listeler.

## Kaynak ve lisans

Her dosya için bir satır; yarışma kuralı gereği lisanssız ses eklenmez.

| Dosya | Kaynak / yapan | Lisans |
|---|---|---|
| `muzik.mp3` (açılış) | Dosya etiketi: "Jingle Bells", USAF Band of Mid America | Etikette "Free"; indirildiği adres eklenecek |
| `sesler/portal.mp3` (S24) | Ekipten gelen WhatsApp ses kaydı, 20. saniyeden sonrası | Ekip kullanım izni olduğunu bildirdi (12.12.2026); izin veren ve kaynak eklenecek |
| `sesler/nyan-cat.mp3` (S33) | Dosya etiketi: "Nyan Cat! [Official]", NyanCat, YouTube `2yJgwwDcgV8` | Ekip kullanım izni olduğunu bildirdi (12.12.2026); izin veren eklenecek |
