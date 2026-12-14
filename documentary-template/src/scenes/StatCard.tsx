import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Easing } from 'remotion';
import { C, F } from '../theme';

export const StatCard: React.FC<{ value: string; unit?: string; label: string }> = ({ value, unit, label }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 6, fps, config: { damping: 18, mass: 1 } });
  const labelIn = interpolate(frame, [24, 46], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  const sweep = interpolate(frame, [0, 96], [-30, 130], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: C.bg, fontFamily: F.display }}>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, ${C.bg2} 0%, ${C.bg} 68%)` }} />
      <AbsoluteFill style={{ opacity: 0.35 }}>
        {Array.from({ length: 14 }).map((_, i) => (
          <div key={i} style={{ position: 'absolute', top: 0, bottom: 0, left: 80 + i * 128, width: 1, background: 'rgba(255,255,255,0.05)' }} />
        ))}
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${0.92 + 0.08 * s})`, opacity: Math.min(1, s * 1.5) }}>
          <div dir="ltr" style={{ fontFamily: F.display, fontSize: 190, fontWeight: 700, color: C.gold, lineHeight: 1, letterSpacing: 2 }}>
            {value}
          </div>
          {unit ? (
            <div dir="rtl" style={{ fontFamily: F.body, fontSize: 42, color: C.gold, opacity: 0.85, marginTop: 18, letterSpacing: 3 }}>
              {unit}
            </div>
          ) : null}
        </div>
        <div
          dir="rtl"
          style={{
            marginTop: 26,
            fontFamily: F.body,
            fontSize: 44,
            color: C.ink,
            opacity: labelIn * 0.92,
            transform: `translateY(${(1 - labelIn) * 16}px)`,
            maxWidth: 1200,
            textAlign: 'center',
          }}
        >
          {label}
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: `linear-gradient(100deg, rgba(255,255,255,0) ${sweep - 14}%, rgba(255,255,255,0.045) ${sweep}%, rgba(255,255,255,0) ${sweep + 14}%)` }} />
    </AbsoluteFill>
  );
};
