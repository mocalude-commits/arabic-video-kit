import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, staticFile, Img, Easing } from 'remotion';
import { C, F } from '../theme';

export const ImageScene: React.FC<{
  image: string;
  caption?: string;
  source?: string;
  from?: number;
  to?: number;
  pan?: 'in' | 'out' | 'left' | 'right';
  dur: number;
}> = ({ image, caption, source, from = 1.06, to = 1.16, pan = 'in', dur }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, dur], [0, 1], { extrapolateRight: 'clamp', easing: Easing.linear });
  const scale = from + (to - from) * p;
  let tx = 0;
  let ty = 0;
  if (pan === 'left') tx = -34 * p;
  if (pan === 'right') tx = 34 * p;
  if (pan === 'in') ty = -16 * p;
  if (pan === 'out') ty = 16 * p;

  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <AbsoluteFill style={{ transform: `scale(${scale}) translate(${tx}px, ${ty}px)`, filter: 'saturate(0.92) contrast(1.06)' }}>
        <Img src={staticFile(image)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.55) 100%), linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 52%, rgba(0,0,0,0.72) 100%)',
        }}
      />
      {caption ? (
        <div
          dir="rtl"
          style={{
            position: 'absolute',
            left: 96,
            bottom: 64,
            fontFamily: F.body,
            fontSize: 28,
            color: 'rgba(242,241,236,0.82)',
            letterSpacing: 1,
          }}
        >
          {caption}
          {source ? <span style={{ color: 'rgba(217,169,78,0.75)', marginRight: 12 }}>{source}</span> : null}
        </div>
      ) : null}
      <div style={{ position: 'absolute', left: 0, top: 0, width: 6, height: '100%', background: `linear-gradient(180deg, rgba(217,169,78,0) 0%, ${C.gold} 50%, rgba(217,169,78,0) 100%)`, opacity: 0.35 }} />
    </AbsoluteFill>
  );
};
