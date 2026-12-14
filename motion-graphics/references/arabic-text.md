# Arabic text: what actually renders

All checked on the test machine by rendering and looking at the output image.

## ffmpeg drawtext: no
```
ffmpeg -f lavfi -i color=c=0x0b0c10:s=1080x1920:d=1 \
  -vf "drawtext=fontfile=/usr/share/fonts/truetype/noto/NotoKufiArabic-Bold.ttf:text='...':fontsize=96" \
  -frames:v 1 out.png
```
Every Arabic letter comes out as an empty box. drawtext draws codepoints one by one; it has no shaping and no bidi reordering.

## PIL: depends on raqm
`PIL.features.check('raqm')` is True here (Pillow 12.3). That means ImageDraw.text shapes and applies bidi itself, so:

- raw string -> correct
- `arabic_reshaper.reshape(s)` -> correct (harmless)
- `get_display(arabic_reshaper.reshape(s))` -> **reversed**. The old recipe assumes a non-raqm Pillow; on the test machine it double-reverses.

## Font coverage gotchas
- `NotoKufiArabic-*.ttf`: no Arabic Presentation Forms-B. Under a reshaper every letter is tofu. It is fine in a browser (OpenType shaping), useless for PIL-with-reshaper text.
- `NotoSansArabic-*.ttf` and `NotoNaskhArabic-*.ttf`: have presentation forms, work with PIL.
- `NotoSansArabic-*`: no Latin lowercase. `1080x1920 - 30fps` renders the letters as boxes; use `DejaVuSans.ttf` for that line.
- Quick coverage test for any font: compare `font.getmask(chr(0xFEDF))` (lam initial form) against `font.getmask(chr(0xE000))` (private use, always tofu). Equal bytes = the font has no presentation forms.

## Browser side
Chrome shapes correctly with the same fonts, including mixed Arabic + Latin + `×` in one line. Set `dir="rtl"`; do not reverse or reshape strings in code.
