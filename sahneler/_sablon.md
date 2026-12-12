# Sxx: {Sahne adı}

> **Bir sahne = bir olay = tek 10 sn video.** Parçaya bölünmez.

| Alan | Değer |
|---|---|
| Graf yeri | {önceki seçim / sahne} → **bu sahne** → {sonraki seçim / son} |
| Süre | 10 sn (tek video) |
| Referanslar | ref 1 `karakterler/ekip-referans.png` · ref 2 önceki videonun son karesi `kareler/Fxx.png` |
| Çıkış karesi | `kareler/Sxx-son.png` (sonraki sahneye ref 2 olur) |

## Vuruşlar

| sn | Ne olur | Replik | Ses |
|---|---|---|---|
| 0 | … | | |

## Prompt

```veo Sxx
{{STYLE}}

CHARACTERS (reference image 1 shows the exact crew):
{{CREW}}
{{DENIZ}}

CONTINUITY: reference image 2 is where the previous scene ended; start from there.
ACTION (10 seconds): {zaman damgalı 4-5 kısa cümle}
DIALOGUE (Turkish): {en fazla 2-3 kısa replik}
END FRAME: {duruş anı}
AUDIO: sound effects only: … NO MUSIC.
AVOID: extra people, changing faces or hair, realistic style, on-screen text.
```

> `{{AD}}` yer tutucuları `node araclar/prompt-kur.js` ile `karakterler/ekip.md`'deki DNA
> bloklarıyla **birebir** doldurulur ve `prompts/Sxx.txt` dosyasına yazılır. Elle doldurmayın.
