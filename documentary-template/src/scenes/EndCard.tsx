import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Easing } from 'remotion';
import { C, F } from '../theme';

export const EndCard: React.FC<{ title: string; sub?: string }> = ({ title, sub }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 4, fps, config: { damping: 20, mass: 1 } });
  const subIn = interpolate(frame, [26, 52], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  const ringDraw = interpolate(frame, [0, 40], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });
  const R = 70;
  const CC = 2 * Math.PI * R;

  return (
    <AbsoluteFill style={{ background: C.bg, fontFamily: F.display }}>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 42%, rgba(217,169,78,0.12) 0%, rgba(7,8,10,0) 60%)` }} />
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
        <svg width={200} height={200} viewBox="0 0 200 200" style={{ marginBottom: 28 }}>
          <circle cx={100} cy={100} r={R} fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth={2} />
          <circle
            cx={100}
            cy={100}
            r={R}
            fill="none"
            stroke={C.gold}
            strokeWidth={5}
            strokeLinecap="round"
            strokeDasharray={CC}
            strokeDashoffset={CC * (1 - ringDraw)}
            transform="rotate(-90 100 100)"
          />
          <circle cx={100} cy={100} r={7} fill={C.gold} opacity={ringDraw} />
        </svg>
        <div style={{ fontSize: 92, fontWeight: 700, color: C.ink, transform: `translateY(${(1 - s) * 26}px)`, opacity: Math.min(1, s * 1.6) }}>
          {title}
        </div>
        {sub ? (
          <div
            dir="rtl"
            style={{ marginTop: 22, fontFamily: F.body, fontSize: 38, color: C.muted, opacity: subIn, transform: `translateY(${(1 - subIn) * 14}px)` }}
          >
            {sub}
          </div>
        ) : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
