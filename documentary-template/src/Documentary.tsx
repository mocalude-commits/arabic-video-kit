import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, Audio, staticFile, interpolate } from 'remotion';
import { C, F, OVERLAP } from './theme';
import { Episode, Scene } from './types';
import { sceneStarts } from './timeline';
import { TitleCard } from './scenes/TitleCard';
import { ImageScene } from './scenes/ImageScene';
import { StatCard } from './scenes/StatCard';
import { EndCard } from './scenes/EndCard';
import { Subtitles } from './Subtitles';

const SceneView: React.FC<{ scene: Scene }> = ({ scene }) => {
  switch (scene.kind) {
    case 'title':
      return <TitleCard kicker={scene.kicker} title={scene.title} sub={scene.sub} />;
    case 'image':
      return (
        <ImageScene
          image={scene.image}
          caption={scene.caption}
          source={scene.source}
          from={scene.from}
          to={scene.to}
          pan={scene.pan}
          dur={scene.dur}
        />
      );
    case 'stat':
      return <StatCard value={scene.value} unit={scene.unit} label={scene.label} />;
    case 'end':
      return <EndCard title={scene.title} sub={scene.sub} />;
    default:
      return null;
  }
};

const Fade: React.FC<{ dur: number; fadeIn: number; fadeOut: number; children: React.ReactNode }> = ({
  dur,
  fadeIn,
  fadeOut,
  children,
}) => {
  const frame = useCurrentFrame();
  const a = fadeIn > 0 ? interpolate(frame, [0, fadeIn], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 1;
  const b = fadeOut > 0 ? interpolate(frame, [dur - fadeOut, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 1;
  return <AbsoluteFill style={{ opacity: Math.min(a, b) }}>{children}</AbsoluteFill>;
};

const Grain: React.FC = () => (
  <AbsoluteFill style={{ opacity: 0.055, mixBlendMode: 'overlay', pointerEvents: 'none' }}>
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <filter id="docGrain">
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter="url(#docGrain)" />
    </svg>
  </AbsoluteFill>
);

export const Documentary: React.FC<Episode> = ({ scenes, subtitles, audio }) => {
  const starts = sceneStarts(scenes, OVERLAP);
  const last = scenes.length - 1;

  return (
    <AbsoluteFill style={{ background: C.bg, fontFamily: F.body }}>
      {scenes.map((scene, i) => (
        <Sequence key={i} from={starts[i]} durationInFrames={scene.dur} name={`${i + 1}-${scene.kind}`}>
          <Fade dur={scene.dur} fadeIn={i === 0 ? 0 : OVERLAP} fadeOut={i === last ? 20 : OVERLAP}>
            <SceneView scene={scene} />
          </Fade>
        </Sequence>
      ))}

      <Subtitles subtitles={subtitles} />

      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 58%, rgba(0,0,0,0.42) 100%)',
        }}
      />
      <Grain />

      {audio ? <Audio src={staticFile(audio)} /> : null}
    </AbsoluteFill>
  );
};
