# MEOW-26: Back for Christmas

A choice-driven web game with AI-generated video cutscenes, built in a single day for
**Jingle Web Jam 2026** (GDG on Campus TED University, December 12, 2026 — theme: *SPACE! Mission · Christmas Rescue*).

**▶ Play it:** https://jjweb.emreatlihan.workers.dev

## The story

December 24, 2026. On board the **Aurora-26** space station, four astronauts — Bora, Ece, Deniz and Mert —
and Kozmo, the ship's cat, are getting ready to fly home for Christmas. Then three critical systems fail at once:
**power distribution**, **life support** and **orientation**. On top of that, the station is drifting into the
pull of a black hole, and there are only six hours left until Christmas morning.

Your job is to repair the station and get the crew home on the MEOW-26 rescue sled. Every decision matters:
wrong calls end the mission early, and the right ones lead to different endings, including a hidden one.

## Features

- **Branching story:** each scene ends on a choice, and the choices lead to multiple endings.
- **Video cutscenes:** every scene is a short clip generated with Google's Veo model. Each clip starts from the
  last frame of the previous one, so the story flows without visible jumps between branches.
- **Seamless transitions:** while you are choosing, every possible next clip is preloaded in the background,
  so the next video starts instantly.
- **Timed decisions:** each choice has a countdown. If time runs out, a default option is picked for you.
- **Hidden resources:** energy, oxygen, time and spare parts change with your choices and can lock options.
- **Story map:** a flowchart of the path you took, so you can jump back to an earlier decision.
- **Endings tracker:** the game remembers which endings you have reached (stored in `localStorage`).
- **Sound and subtitles:** scene music, sound effects and English subtitles for the dialogue.
- **Full keyboard support.**

## Controls

| Key | Action |
|---|---|
| `Enter` / `1` | Start the game |
| `1`–`6` | Pick a choice |
| `C` | Toggle subtitles |
| `M` | Toggle music on the start screen |
| `Enter` | Play again on the ending screen |

## Running locally

No build step and no dependencies are needed. Clone the repository and open `oyun/index.html` in a modern
browser (Chrome or Edge recommended):

```bash
git clone https://github.com/tolgadydev/jjweb.git
cd jjweb
```

If your browser blocks local video playback, serve the folder instead:

```bash
npx serve oyun
```

Add `?debug` to the URL to show a "skip video" button and the current path through the story.

## How it was made

The game is plain HTML, CSS and JavaScript. The whole story graph (scenes, choices, effects and endings) lives
in a single data file, `oyun/hikaye.js`, which the player reads at runtime.

The video pipeline works like this:

1. Characters, the ship and the locations are defined once as fixed description blocks (`karakterler/ekip.md`).
2. Each scene is written beat by beat, with its entry and exit frames defined (`sahneler/`).
3. Video prompts are assembled automatically from these blocks, so no one describes a character by hand twice.
4. Each Veo clip is generated from the previous clip's last frame plus a reference image of the crew, which keeps
   the characters consistent across scenes.

Helper scripts in `araclar/`:

| Script | Purpose |
|---|---|
| `prompt-kur.js` | Builds a Veo prompt from a scene file |
| `zincir-kontrol.js` | Checks the story graph for broken links and missing videos |
| `son-kare.ps1` | Extracts the last frame of a clip with ffmpeg |
| `veo_uret.py` | Generates a clip through the Gemini API (needs a `GEMINI_API_KEY` environment variable) |

Design notes are in `docs/` (in Turkish).

## Deployment

The site is deployed on **Cloudflare Workers** as static assets. `wrangler.toml` serves the `oyun/` folder,
and every push to `main` deploys automatically.

## Tech stack

HTML · CSS · JavaScript · Google Veo 3.1 (Gemini API) · ffmpeg · Cloudflare Workers

## Team

- **Emre Atlıhan** — [@emreatlihan](https://github.com/emreatlihan)
- **Tolga Duy** — [@tolgadydev](https://github.com/tolgadydev)
- **Sirat Gunaydın** 
- **Sencer Ozturk** — [@SencerOzturk](https://github.com/SencerOzturk)

Originally developed in [emreatlihan/jjweb](https://github.com/emreatlihan/jjweb).
