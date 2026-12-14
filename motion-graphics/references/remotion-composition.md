# Verified Remotion skeleton

## src/index.ts
```ts
import { registerRoot } from 'remotion';
import { RemotionRoot } from './Root';
registerRoot(RemotionRoot);
```

## src/Root.tsx
```tsx
import React from 'react';
import { Composition } from 'remotion';
import { Motion } from './Motion';

export const RemotionRoot: React.FC = () => (
  <Composition id="Motion" component={Motion} durationInFrames={270} fps={30} width={1080} height={1920} />
);
```

## Patterns inside Motion.tsx
```tsx
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring,
         staticFile, Img, Easing } from 'remotion';

// eased value between frames
const s = interpolate(frame, [46, 74], [0, 1], {
  extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic),
});

// spring with a delayed start (per-word stagger: add i * 9)
const w = spring({ frame: frame - 78, fps, config: { damping: 18, mass: 0.8 } });

// reference image full-bleed
<Img src={staticFile('reference.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />

// grain (works in Chrome, no asset needed)
<svg width="100%" height="100%"><filter id="g"><feTurbulence type="fractalNoise"
  baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" /></filter>
  <rect width="100%" height="100%" filter="url(#g)" /></svg>

// light sweep
background: `linear-gradient(105deg, rgba(255,255,255,0) ${sweep-12}%,
  rgba(255,255,255,0.06) ${sweep}%, rgba(255,255,255,0) ${sweep+12}%)`
```

## Layout traps hit on the first build
- A three-word Arabic headline at 108px does not fit 1080px wide: it clipped both edges. Two lines, 104px, was the fix.
- Percentage-positioned blocks collide: a headline block at `top:55%` with two 104px lines runs into a subline at `73%`. Place the subline at `79%`.
- `text_w` does not exist here (that is drawtext); measure by rendering a still instead of computing.
