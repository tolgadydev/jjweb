"""Gemini API ile Veo klibi üretir: prompt + ilk kare + (isteğe bağlı) son kare + referanslar.

DURUM: Taslak, gerçek anahtarla henüz denenmedi. Alan adları SDK sürümüne göre değişebilir;
ai.google.dev/gemini-api/docs/video adresinden teyit edin.

Kurulum : pip install google-genai
Anahtar : GEMINI_API_KEY ortam değişkeni (repoya YAZMAYIN)
Örnek   :
  python araclar/veo_uret.py K22 --ilk kareler/F21B.png --son kareler/F22.png \
      --ref karakterler/ekip-referans.png --sure 4
Çıktı   : oyun/videolar/K22.mp4  (prompt: prompts/K22.txt, önce prompt-kur.js çalıştırın)
"""
import argparse
import pathlib
import time

from google import genai
from google.genai import types

KOK = pathlib.Path(__file__).resolve().parent.parent


def gorsel(yol):
    p = KOK / yol
    return types.Image(image_bytes=p.read_bytes(), mime_type="image/png")


def main():
    a = argparse.ArgumentParser()
    a.add_argument("klip")
    a.add_argument("--ilk", help="ilk kare PNG")
    a.add_argument("--son", help="son kare PNG (hub / döngü / birleşme)")
    a.add_argument("--ref", action="append", default=[], help="referans görsel (en fazla 3)")
    a.add_argument("--sure", type=int, default=8, choices=[4, 6, 8])
    a.add_argument("--model", default="veo-3.1-generate-preview")
    a.add_argument("--cozunurluk", default="720p", choices=["720p", "1080p"])
    g = a.parse_args()

    prompt = (KOK / "prompts" / f"{g.klip}.txt").read_text(encoding="utf-8")
    ayar = dict(aspect_ratio="16:9", duration_seconds=g.sure, resolution=g.cozunurluk)
    if g.son:
        ayar["last_frame"] = gorsel(g.son)
    if g.ref:
        ayar["reference_images"] = [
            types.VideoGenerationReferenceImage(image=gorsel(r), reference_type="asset")
            for r in g.ref[:3]
        ]

    istemci = genai.Client()
    is_ = istemci.models.generate_videos(
        model=g.model,
        prompt=prompt,
        image=gorsel(g.ilk) if g.ilk else None,
        config=types.GenerateVideosConfig(**ayar),
    )
    print("Üretim başladı, bekleniyor…")
    while not is_.done:
        time.sleep(10)
        is_ = istemci.operations.get(is_)
        print(".", end="", flush=True)

    video = is_.response.generated_videos[0].video
    istemci.files.download(file=video)
    hedef = KOK / "oyun" / "videolar" / f"{g.klip}.mp4"
    hedef.parent.mkdir(parents=True, exist_ok=True)
    video.save(str(hedef))
    print(f"\nKaydedildi: {hedef}")


if __name__ == "__main__":
    main()
