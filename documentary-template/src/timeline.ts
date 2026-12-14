import { Scene } from './types';

export const sceneStarts = (scenes: Scene[], overlap: number): number[] => {
  const out: number[] = [];
  let t = 0;
  for (const s of scenes) {
    out.push(t);
    t += s.dur - overlap;
  }
  return out;
};

export const totalFrames = (scenes: Scene[], overlap: number): number =>
  scenes.reduce((acc, s, i) => (i === 0 ? s.dur : acc + s.dur - overlap), 0);
