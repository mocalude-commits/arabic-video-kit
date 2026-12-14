import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Easing } from 'remotion';
import { C, F } from '../theme';

export const TitleCard: React.FC<{ kicker?: string; title: string; sub?: string }> = ({
  kicker,
  title,
  sub,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = title.split(' ').filter(Boolean);
  const line = interpolate(frame, [10, 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const kick = interpolate(frame, [0, 14], [0, 1], { extrapolateRight: 'clamp' });
  const subIn = interpolate(frame, [34, 56], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const glow = interpolate(frame, [0, 60], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: C.bg, fontFamily: F.display }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 46%, rgba(217,169,78,${0.13 * glow}) 0%, rgba(7,8,10,0) 62%)`,
        }}
      />
      <AbsoluteFill style={{ opacity: 0.5 }}>
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} style={{ position: 'absolute', left: 0, right: 0, top: 120 + i * 105, height: 1, background: 'rgba(255,255,255,0.045)' }} />
        ))}
      </AbsoluteFill>

      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: '0 140px' }}>
        {kicker ? (
          <div style={{ opacity: kick, color: C.gold, fontSize: 26, letterSpacing: 6, marginBottom: 26, fontFamily: F.body }}>
            {kicker}
          </div>
        ) : null}
        <div dir="rtl" style={{ display: 'flex', gap: 24, fontSize: 104, fontWeight: 700, color: C.ink, lineHeight: 1.15 }}>
          {words.map((w, i) => {
            const s = spring({ frame: frame - (8 + i * 7), fps, config: { damping: 20, mass: 0.9 } });
            return (
              <div key={w + i} style={{ overflow: 'hidden', paddingBottom: 14 }}>
                <div style={{ transform: `translateY(${(1 - s) * 118}%)`, opacity: Math.min(1, s * 1.6) }}>{w}</div>
              </div>
            );
          })}
        </div>
        <div style={{ width: 240 * line, height: 3, background: C.gold, marginTop: 34, borderRadius: 2 }} />
        {sub ? (
          <div
            dir="rtl"
            style={{
              marginTop: 30,
              fontFamily: F.body,
              fontSize: 40,
              color: C.muted,
              opacity: subIn,
              transform: `translateY(${(1 - subIn) * 18}px)`,
            }}
          >
            {sub}
          </div>
        ) : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
