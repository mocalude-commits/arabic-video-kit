# What the ffmpeg filter graph can and cannot do

Measured by building the same 9s 1080x1920 piece both ways on the test machine.

## Works well in ffmpeg
- Overlays, fades, `rotate`, `zoompan`, `overlay` with `t`-based x/y expressions.
- Encoding, cutting, concatenating, audio, subtitles, `xfade`.
- Fast: the 9s piece encoded in 13s, 1 MB.

## Does not work, or costs a detour
- **Arabic text**: `drawtext` renders tofu boxes (no shaping, no bidi). Every Arabic line must first be rendered to a transparent PNG with PIL, which also means text is an image: no reflow, no per-word animation, no colour animation.
- **Shapes that draw on**: no stroke-dash animation. An arc has to be pre-rendered and rotated, or drawn per-frame in Python.
- **Per-word or per-glyph animation**: one PNG per word and one overlay chain per word.
- **Grain, particles, light sweeps**: `noise` and gradient banding look bad at 8-bit; per-frame particle positions mean generating frames in Python.
- **Real text metrics**: no way to measure a string and place it; you position by eye and re-render.

## Rule of thumb
Graphics-heavy scene -> code pipeline (Remotion + Chrome). Footage work, assembly, audio, final encode -> ffmpeg. Render scenes as mp4 and concat them, do not try to rebuild a designed layout in a filter chain.
