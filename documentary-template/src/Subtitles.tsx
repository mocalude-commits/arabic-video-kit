import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { C, F } from './theme';
import { Subtitle } from './types';

export const Subtitles: React.FC<{ subtitles: Subtitle[] }> = ({ subtitles }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const active = subtitles.find((s) => t >= s.start && t <= s.end);
  if (!active) return null;
  const fade = 0.35;
  const opacity = Math.min(
    interpolate(t, [active.start, active.start + fade], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
    interpolate(t, [active.end - fade, active.end], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  );
  return (
    <AbsoluteFill style={{ justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 108 }}>
      <div
        dir="rtl"
        style={{
          opacity,
          maxWidth: 1420,
          padding: '18px 34px 22px',
          borderRadius: 14,
          background: 'rgba(4,5,7,0.62)',
          border: '1px solid rgba(217,169,78,0.22)',
          backdropFilter: 'blur(2px)',
          fontFamily: F.body,
          fontSize: 42,
          lineHeight: 1.6,
          color: C.ink,
          textAlign: 'center',
          textShadow: '0 2px 10px rgba(0,0,0,0.8)',
        }}
      >
        {active.text}
      </div>
    </AbsoluteFill>
  );
};
