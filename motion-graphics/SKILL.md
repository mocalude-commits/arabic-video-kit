---
name: motion-graphics-code
description: "Build a motion graphic video (mp4) by writing code that a real browser renders frame by frame, then encoding with ffmpeg. Use for intros, service ads, explainer cards, logo/poster animations, kinetic typography, or animating a reference image, especially when Arabic text or per-element motion is involved. Verified working in a Linux machine with Remotion 4 + system Chrome."
primary-agent-roles: [task_agent]
---

# Motion graphics by code

A video built from code instead of from a filter chain. The browser lays out and renders each frame (real fonts, real text shaping, SVG, gradients, easing), Remotion drives time, ffmpeg encodes.

**Use this when** the piece is graphic-heavy: kinetic typography, an animated poster or reference image, logo/idents, data cards, explainer scenes. **Keep the ffmpeg filter graph** (`references/ffmpeg-limits.md`) for cutting, compositing on real footage, audio, subtitles and final encoding. The two combine: render scenes here, assemble there.

## Pipeline (verified, ~60s for a 9s 1080x1920 clip)

```bash
mkdir -p project/src project/public && cd project
npm init -y && npm install remotion @remotion/cli      # 19s, 241 packages
# write src/index.ts, src/Root.tsx, src/Motion.tsx  (see references/remotion-composition.md)
npx remotion still src/index.ts Motion out/still.png --frame=200 \
  --browser-executable=/usr/bin/google-chrome          # check layout BEFORE rendering
npx remotion render src/index.ts Motion out/out.mp4 \
  --concurrency=1 --browser-executable=/usr/bin/google-chrome
```

- `--browser-executable=/usr/bin/google-chrome` is required: the machine already has Chrome and Remotion otherwise tries to download its own shell.
- `--concurrency` must not exceed CPU cores (the test machine has 1 core; higher errors out). 90 frames of 1080x1920 ≈ 25s, 270 frames ≈ 60s.
- No display needed. Do not use `remotion studio` or `@remotion/player`.
- Static assets go in `public/` and are referenced with `staticFile('name.png')`.
- Fonts: the machine has Noto Sans Arabic / Noto Naskh Arabic / Noto Kufi Arabic / DejaVu; reference them by family name in CSS (`"Noto Kufi Arabic", sans-serif`). Chrome falls back across fonts, so mixed Arabic + Latin + `×` in one string works.

## Non-negotiable steps

1. **Still first.** Render 2-4 stills at the frames where things land (mid-animation and final). Read the images. Fix overflow, overlaps and contrast there. Full renders are ~10x the cost of a still.
2. **Verify motion, not just the last frame.** After rendering, extract frames at 4+ timestamps and look at them together. A composition can look perfect at frame 200 and show nothing at frame 20.
3. **Check Arabic in the picture**, never in the code: Arabic bugs (tofu boxes, mirrored words) are invisible in the source and obvious in a frame.

## Arabic text (this is where the ffmpeg pipeline breaks)

| Path | Result |
| --- | --- |
| Chrome / Remotion | Correct shaping, joining and RTL order. Use it. |
| ffmpeg `drawtext` | **Tofu boxes.** drawtext has no harfbuzz shaping and no bidi. Unusable for Arabic. |
| PIL + `arabic_reshaper` + `python-bidi` | **Mirrored/reversed words** on the test machine, because Pillow is built with libraqm and already shapes and reorders. |
| PIL, raw string, font with Arabic coverage | Correct. Use this for poster/reference stills. |

Rules that follow from the above (`references/arabic-text.md` has the evidence):
- In PIL: check `PIL.features.check('raqm')`. If True, pass the raw Arabic string. Never pre-reshape.
- `Noto Kufi Arabic` has **no** Arabic presentation forms: it renders tofu under any reshaper. `Noto Sans Arabic` and `Noto Naskh Arabic` do.
- `Noto Sans Arabic` has **no Latin lowercase** (`x`, `fps` become boxes). Use DejaVu for Latin lines in PIL.
- In the browser side, set `dir="rtl"` on the container and let the browser do the rest.

## Composition patterns that carry a piece

- Mask reveal per word: each word in `overflow:hidden`, inner div `translateY((1-spring)*120%)`.
- SVG stroke draw-on: `strokeDasharray = circumference`, animate `strokeDashoffset`.
- Reference-image intro: show the still full-bleed, sweep a gradient band down it, fade to the animated rebuild of the same layout.
- Depth without 3D: radial-gradient glow, `feTurbulence` grain overlay at 5-7% opacity with `mixBlendMode: overlay`, drifting particle dots, one slow diagonal light sweep.
- Always add slow continuous drift (scale, rotation, gradient position) so no two consecutive frames are identical.

## When it is worth the extra time

Roughly 4-5x the render time and 3x the file size of the same piece done with ffmpeg filters, and it needs a node project. Worth it when the design has per-word text animation, layered glow/grain/particles, SVG shapes that draw on, or anything that must reflow around real text metrics. Not worth it for a title card over footage: ffmpeg does that in seconds.
