import React from 'react';
import { Composition } from 'remotion';
import { Documentary } from './Documentary';
import { episode01 } from './data/episode01';
import { totalFrames } from './timeline';
import { FPS, OVERLAP } from './theme';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="Documentary"
    component={Documentary}
    durationInFrames={totalFrames(episode01.scenes, OVERLAP)}
    fps={FPS}
    width={1920}
    height={1080}
    defaultProps={episode01}
  />
);
