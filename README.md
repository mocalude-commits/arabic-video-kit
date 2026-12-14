# arabic-video-kit

Arabic-first video production toolkit: Remotion motion graphics, RTL typography rules, diacritized Arabic TTS, and a documentary template.

Four pieces, all proven by running them on real Arabic audio and video, plus the rules that keep Arabic text from breaking.

## What's inside

| Path | What it is |
| --- | --- |
| [`motion-graphics/`](motion-graphics/SKILL.md) | Build a motion graphic mp4 by writing code that a real browser renders frame by frame (Remotion 4 + Chrome), then encode with ffmpeg. Kinetic typography, animated posters, logo idents, data cards, per-word motion. Includes verified commands, timings and layout traps. |
| [`arabic-tts/`](arabic-tts/SKILL.md) | Arabic voiceover with `edge-tts` that pronounces the intended word: hand diacritization, an automated letter-level check, the list of words that need it, a respelling fallback, and the free voices, rate and pause settings that work. |
| [`madarek-reason-chain/`](madarek-reason-chain/SKILL.md) | Build a vertical Arabic explainer short as a chain of failed attempts: result in the title, assumption up front, one new element per scene, measured timing (7-11 steps, 11-12 s each) and visual specs (isometric, one shadow, one white Arabic word at 6.5-7% of frame height). |
| [`documentary-template/`](documentary-template/README.md) | A 1920x1080 / 24fps Remotion documentary: title, image (Ken Burns), stat and end cards, RTL subtitles and an optional voiceover track, all driven by one episode data file. |

## Who it's for

Anyone producing Arabic video with code instead of a timeline editor: freelancers and small studios making service ads, explainers, documentary episodes, shorts and reels. No Remotion experience needed to use the templates; you do need Node and Chrome.

## Start here

```bash
git clone https://github.com/mocalude-commits/arabic-video-kit.git
cd arabic-video-kit
```

Motion graphics: read `motion-graphics/SKILL.md`, then `motion-graphics/references/remotion-composition.md` for a skeleton you can paste.

Voiceover:

```bash
python3 -m pip install edge-tts
cd arabic-tts
python3 scripts/check_diacritics.py original.txt diacritized.txt   # must pass before any synthesis
scripts/build_vo.sh sentences.txt vo.mp3 ar-EG-ShakirNeural -10% 500
```

Documentary:

```bash
cd documentary-template
npm install
npx remotion still  src/index.ts Documentary out/still.png --frame=120 --browser-executable=/usr/bin/google-chrome
npx remotion render src/index.ts Documentary out/ep.mp4  --concurrency=1 --browser-executable=/usr/bin/google-chrome
```

Render a still first and look at it. A full render costs about ten times what a still costs.

## The Arabic problems this solves

- **ffmpeg `drawtext` cannot draw Arabic.** It renders every letter as a tofu box: no harfbuzz shaping, no bidi reordering. Render Arabic text in a real browser (Chrome / Remotion), or in PIL when Pillow is built with raqm.
- **The usual PIL recipe reverses your text.** With a raqm-enabled Pillow, `arabic_reshaper` + `python-bidi` double-processes the string and the words come out mirrored. Pass the raw Arabic string.
- **Font coverage is not obvious.** `Noto Kufi Arabic` has no Arabic Presentation Forms-B, so it is tofu under any reshaper (it is fine in a browser). `Noto Sans Arabic` has no Latin lowercase, so `1080x1920` renders as boxes: use DejaVu for Latin lines.
- **RTL is a layout decision, not a string operation.** Set `dir="rtl"` and let the browser shape and order the text. Never reverse or reshape strings in code.
- **Arabic subtitles need alignment, not just transcription.** A small speech model garbles Arabic text; align a correct transcript against the model's timings instead of trusting the words it heard.
- **Unvocalized Arabic gets read wrong.** `edge-tts` picks a wrong reading on ambiguous words when they carry no harakat. Diacritize by hand, then compare the diacritized text with the original letter by letter: an automatic diacritizer produced wrong words, and the letter check is what catches them.
- **Line length breaks Arabic headlines.** A three-word Arabic headline at 108px does not fit 1080px wide; two lines at 104px does.

## Status

All three pieces are verified by running them: the motion graphics and the documentary template by rendering output and inspecting frames, the voiceover by synthesizing real Arabic audio and checking the text it came from. Music and B-roll are not included; licensed assets are your job.

## License

MIT. See [LICENSE](LICENSE).
