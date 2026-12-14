---
name: arabic-tts
description: "Produce an Arabic voiceover with edge-tts that pronounces the intended word: manual diacritization, an automated letter-level check, a danger-word list, respelling fallback, free voice IDs, rate and pause settings, and the engines that did not work."
---

# Arabic voiceover that says the right word

`edge-tts` is free, needs no account and reads Arabic well, but only when the text is fully diacritized. Left unvocalized it picks the wrong reading on ambiguous words, and now and then it swallows a word completely. Both are text problems, not voice settings.

## Pipeline

1. Write the script in plain Arabic, one sentence per line.
2. Diacritize by hand, line by line. No automatic diacritizer.
3. Run `scripts/check_diacritics.py` on original and diacritized. Mandatory.
4. Synthesize with `scripts/build_vo.sh`, which handles retries, pauses and assembly.
5. Listen end to end once. The check verifies letters, not vowels.

## 1. Script format

One sentence per line, no numbering, no timestamps, no stage directions. `build_vo.sh` reads the file line by line and synthesizes each line on its own, so a line break is a sentence break.

```
في البداية كان السؤال واحدا.
هل تستطيع الآلة أن تفكر؟
```

## 2. Diacritize by hand

Full harakat on every word: fatha, damma, kasra, shadda, sukun, tanween. Short sentences are easier to keep correct than long ones.

**Automatic diacritization does not work.** `mishkal` was tried and produced wrong words: «تَطَلُّبٍ» where the script said «تَطْلُب», and «الْاِصْطِنَاعِيّ» with a wrong hamza on a word that is «الاصطناعي». Do not use it, and do not trust any diacritizer that is not checked afterwards.

### Danger words

These have more than one reading, so they are the ones that come out wrong. `danger-words.txt` holds the list; diacritize every occurrence.

| Word | Readings |
| --- | --- |
| علم | عِلْم (knowledge) / عَلَم (flag) / عَلِمَ (knew) |
| تعلم | تَعَلَّم (learned) / تَعْلَم (you know) |
| كتب | كُتُب (books) / كَتَبَ (wrote) |
| قال | قَالَ (said) / قُلْ (say!) / قِيلَ (it was said) |
| عين | عَيْن (eye/spring) / عَيَّنَ (appointed) |
| حرف | حَرْف (letter) / حَرَّفَ (distorted) / حِرَف (crafts) |
| جمل | جُمَل (sentences) / جَمَل (camel) / جَمَّلَ (beautified) |
| قلب | قَلْب (heart) / قَلَبَ (flipped) |
| سكن | سَكَن (dwelling) / سَكَّنَ (housed) / سُكَّان (residents) |
| نزل | نَزَلَ (descended) / نَزَّلَ (downloaded) / نُزُل (lodging) |
| أمن | أَمْن (security) / أَمِنَ (felt safe) / آمَنَ (believed) |
| حسب | حَسَب (according to) / حَسَّبَ (calculated) / حَسْب (enough) |
| شهد | شَهِدَ (witnessed) / شَهْد (honey) / شُهْد (honey) |
| درس | دَرْس (lesson) / دَرَسَ (studied) / دَرَّسَ (taught) |
| بدأ | بَدَأَ (began) / بَدَّأَ (started something) |
| بنى | بَنَى (built) / بُنَى (structures) |
| وعد | وَعْد (promise) / وَعَدَ (promised) |
| رسم | رَسْم (drawing) / رَسَمَ (drew) / رُسُم (fees) |
| عمل | عَمَل (work) / عَمِلَ (worked) / عَمَّلَ (employed) |

A rough first pass over a script, before diacritizing:

```bash
grep -nE 'علم|تعلم|كتب|قال|عين|حرف|جمل|قلب|سكن|نزل|أمن|حسب|شهد|درس|بدأ|بنى|وعد|رسم|عمل' sentences.txt
```

It misses prefixed forms (`والعلم`, `بالكتاب`) and it flags substrings, so treat it as a reminder, not a check.

## 3. Check the diacritics (mandatory, automated)

```bash
python3 scripts/check_diacritics.py original.txt diacritized.txt
```

Keep the two files line-aligned: same sentences, same order, one diacritized and one not. The script removes harakat and tatweel from the diacritized line and compares the remaining letters with the original. Any added, dropped, swapped letter or different hamza form fails the line with the position and both versions; exit code 1.

This is what caught the only error that got into a finished voiceover: «الاصطناعي» had come back as «الأصطناعي».

What it cannot catch: a wrong vowel on the right letters (`تَطْلُب` vs `تَطَلُّب`), because both give the same letters. Those you catch by listening.

## 4. Synthesize and assemble

```bash
python3 -m pip install edge-tts            # 7.4.2 tested
# the edge-tts script may land in ~/.local/bin, which is often not on PATH:
export PATH="$HOME/.local/bin:$PATH"
edge-tts --list-voices | grep '^ar'        # 32 Arabic voices, all free
```

One command does the whole track: per-line synthesis, a retry loop, silence between sentences, and a re-encoded 24 kHz mono mp3.

```bash
scripts/build_vo.sh sentences.txt vo.mp3 ar-EG-ShakirNeural -10% 500
```

Arguments: sentences file, output file, voice, rate, pause in milliseconds. It prints the sentence count and the final duration.

What the script handles, all of it hit for real:

- **The service drops the connection.** Some calls return no audio at all (`ConnectionClosedBeforeAudio`). It retries each line three times and never keeps an empty file.
- **`-c copy` on the concat is not clean.** Concatenating mp3 segments with `-c copy` produced non-monotonic DTS warnings; re-encoding with `libmp3lame -q:a 4 -ar 24000 -ac 1` is clean and keeps the file small.
- **Voice IDs need the `Neural` suffix.** `ar-EG-Shakir` raises `ValueError: Invalid voice`. Use `ar-EG-ShakirNeural`.
- **`--rate` needs the equals sign.** `--rate=-10%` works; `--rate -10%` is read as an option.

## 5. Voices

Free in edge-tts, no account, no card:

| Voice | Language | Gender |
| --- | --- | --- |
| `ar-EG-ShakirNeural` | Egyptian Arabic | male |
| `ar-EG-SalmaNeural` | Egyptian Arabic | female |
| `ar-SA-HamedNeural` | Saudi Arabic | male |

`ar-AE-Rashid` is not in the edge-tts voice list; the two `ar-AE` voices there are `ar-AE-FatimaNeural` and `ar-AE-HamdanNeural`. Rashid exists on Azure, which needs a card. `edge-tts --list-voices | grep '^ar'` is the authority for what is available today; the list changes.

## 6. Rate and pauses

- **`-10%` rate.** Slower than the default reads better for narration; the default sounds rushed on Arabic.
- **450-600 ms between sentences.** Enough to hear a full stop, short enough not to drag. `build_vo.sh` defaults to 500.
- Pauses inside a sentence: split it into two lines. A comma does not reliably add one.

## 7. When diacritics are not enough: respelling

If a word is correctly diacritized and still comes out wrong, replace it with letters that spell the sound you want, and keep the meaning out of it:

- Latin names and brands: write them in Arabic letters the way they are said, `ChatGPT` becomes `شات جي بي تي`.
- A word the voice insists on reading formally: write the colloquial spelling, `ماذا تريد` becomes `عايز إيه` if the script is Egyptian.
- Acronyms: spell the letters with spaces, `AI` becomes `إيه آي` only if that is what you want said.

Respelling changes the text the check compares against, so update the original file too or the check will fail on purpose.

## 8. What did not work

- **`mishkal` automatic diacritization.** Wrong words, as above.
- **Gemini TTS.** The key AI Studio issues today returns `401 ACCESS_TOKEN_TYPE_UNSUPPORTED` on the TTS endpoint, tried three different ways. Do not spend time on it.
- **Azure `ar-AE-Rashid`.** Needs a card; edge-tts has no equivalent.

## Verified, and not

Verified by running it on 2026-12-14 (edge-tts 7.4.2, Linux, Python 3):

- The three voices above synthesize Arabic; the short voice ID fails and the `Neural` suffix is required.
- `--rate=-10%` works; output is 24 kHz mono mp3.
- `build_vo.sh` produced a 13.38 s track from three sentences with 500 ms pauses.
- `check_diacritics.py` passes correctly diacritized lines and fails «الأصطناعي» against «الاصطناعي» at the hamza.

Not re-tested here, taken from the original run:

- The `mishkal` failures and the Gemini 401.
- Voice quality beyond intelligibility: which voice suits which kind of video is a listening decision.
- Anything longer than a few minutes: test the whole script before committing to a long render.

## Files

- `SKILL.md` this file
- `scripts/check_diacritics.py` letter-level comparison, exit 1 on any change
- `scripts/build_vo.sh` per-line synthesis, retries, pauses, final mp3
- `danger-words.txt` words that need diacritics
