---
name: madarek-reason-chain
description: "Build a vertical Arabic explainer short as a chain of failed attempts: the result in the title, a personal assumption at the start, one new element per scene, clean isometric art, one big white Arabic word per frame. Measured timing and visual specs from finished pieces."
---

# The reason chain: a vertical Arabic explainer

A 90-130 second portrait video that explains one idea by walking through the attempts that did not work. The viewer stays because each scene answers the failure in the one before it, and the thing being explained is never stated as a fact: it is the thing that finally made the chain work.

## Story rule

- **The title is the result**, not the topic. `خسّلت 12 كيلو في 3 شهور` and not `نصائح للدايت`.
- **The first line is the narrator's own wrong assumption.** «كنت فاكر إن الموضوع محتاج جيم» is what buys the next 90 seconds.
- **Every element exists because the one before it failed.** Step 2 fails, so step 3 exists. If a step can be removed and the chain still makes sense, it is not a step, it is filler.
- **Each scene introduces exactly one new element.** One object, one word, one idea. Two new things in a frame and the viewer loses the chain.
- **The end is the reward plus a question.** Show the result as an image, then ask the viewer something they can answer in the comments.

## Timing

| What | Value |
| --- | --- |
| Steps in the chain | 7 to 11 |
| Length of one step | 11 to 12 seconds |
| Finished length | 90 to 130 seconds |
| Frame | 1080 x 1920, 30 fps |

Those are the measured numbers from finished pieces, not round guesses. A step under 11 s reads as a flash; over 12 s the chain loses its pull.

## The look

- **Clean isometric illustration.** Flat colour, no texture, no gradients on objects.
- **One soft shadow per element, one light direction, one shadow only.** A second shadow anywhere flattens the whole frame.
- **No human faces.** Hands and silhouettes are fine; faces break the style and cost time.
- **One Arabic word per scene**, large, white, black outline. That word is the scene.
- **No transitions.** Cut. A crossfade or a wipe tells the viewer this is a slide deck.

### The word

| Property | Spec |
| --- | --- |
| Words per frame | 1 |
| Colour | white `#FFFFFF` |
| Outline | black `#111111`, 8-10 px |
| Height of the word | 6.5-7% of the frame height, which is 125-134 px on a 1080 x 1920 frame |
| Font | a heavy Arabic face with real shaping (`Noto Kufi Arabic` is the one used) |

The outline is what keeps a white word readable over a light isometric background. Under 8 px it disappears at phone size; over 10 px it eats the counters of letters like م and ه.

The CSS that produces it, including the paint order that keeps the stroke from eating the white fill:

```tsx
<div dir="rtl" style={{
  fontFamily: '"Noto Kufi Arabic", sans-serif',
  fontWeight: 700,
  fontSize: 130,                      // 6.8% of 1920
  color: '#FFFFFF',
  WebkitTextStroke: '9px #111111',    // 8-10 px
  paintOrder: 'stroke fill',
}}>
  يفشل
</div>
```

Render a still at the real frame size before the full render: 8 px and 10 px look identical in the code and completely different on a phone.

### Palette

Seven values, nothing else:

| Hex | |
| --- | --- |
| `#FAE8B8` | warm light |
| `#E6D9BC` | sand |
| `#D4A04A` | gold accent |
| `#7AAFDF` | light blue |
| `#589BC4` | blue |
| `#4C8C4A` | green |
| `#111111` | black, for outlines and the one shadow |

## Script skeleton

```
العنوان (النتيجة): ___
1. كنت فاكر إن ___ كفاية.
2. جرّبت ___، وفشل لأن ___.
3. فجرّبت ___، وفشل لأن ___.
...
N. اللي نفع في الآخر: ___.
النهاية: صورة المكافأة + سؤال للجمهور.
```

Fill it so that each line names the failure of the line before it. The failure is the content; the fix is the payoff.

## Scene recipe

1. One isometric object enters, already lit by the one light.
2. The word lands with it, one word only.
3. Hold for the rest of the step. Motion comes from the object's own movement (a lift, a turn, a slide), not from a camera move or a transition.
4. Cut to the next step.

## Before you render

- Title states a result, not a topic.
- First line is an assumption, in the narrator's voice.
- 7-11 steps, 11-12 s each, 90-130 s total.
- Every step fails and the next one exists because of it.
- One new element per scene; one word per frame.
- Word: white, 8-10 px black outline, 6.5-7% of frame height.
- Palette: the seven values above, nothing else.
- No faces, no second shadow, no transitions.
- The end has the reward image and a question.

## Where the numbers come from

Steps, step length, finished length, palette, outline width and word height were measured from finished videos on 2026-12-14. The pixel values are the same measurements expressed on a 1080 x 1920 frame. The CSS block is the implementation pattern for the word treatment; render a still before trusting it at your font size.
