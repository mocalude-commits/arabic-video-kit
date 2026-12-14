# arabic-video-kit

Arabic-first video production toolkit: Remotion motion graphics, RTL typography rules, diacritized Arabic TTS, and a documentary template.

Two working pieces, both proven by rendering real Arabic video, plus the rules that keep Arabic text from breaking.

## What's inside

| Path | What it is |
| --- | --- |
| [`motion-graphics/`](motion-graphics/SKILL.md) | Build a motion graphic mp4 by writing code that a real browser renders frame by frame (Remotion 4 + Chrome), then encode with ffmpeg. Kinetic typography, animated posters, logo idents, data cards, per-word motion. Includes verified commands, timings and layout traps. |
| [`documentary-template/`](documentary-template/README.md) | A 1920x1080 / 24fps Remotion documentary: title, image (Ken Burns), stat and end cards, RTL subtitles and an optional voiceover track, all driven by one episode data file. |

## Who it's for

Anyone producing Arabic video with code instead of a timeline editor: freelancers and small studios making service ads, explainers, documentary episodes, shorts and reels. No Remotion experience needed to use the templates; you do need Node and Chrome.

## Start here

```bash
git clone https://github.com/mocalude-commits/arabic-video-kit.git
cd arabic-video-kit
```

Motion graphics: read `motion-graphics/SKILL.md`, then `motion-graphics/references/remotion-composition.md` for a skeleton you can paste.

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
- **Line length breaks Arabic headlines.** A three-word Arabic headline at 108px does not fit 1080px wide; two lines at 104px does.

## Status

Both pieces are verified by rendering output and inspecting frames. Arabic TTS guidance is not in the repo yet. Music and B-roll are not included; licensed assets are your job.

## License

MIT. See [LICENSE](LICENSE).
