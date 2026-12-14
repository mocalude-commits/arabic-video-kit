export type Scene =
  | { kind: 'title'; dur: number; kicker?: string; title: string; sub?: string }
  | {
      kind: 'image';
      dur: number;
      image: string;
      caption?: string;
      source?: string;
      from?: number;
      to?: number;
      pan?: 'in' | 'out' | 'left' | 'right';
    }
  | { kind: 'stat'; dur: number; value: string; unit?: string; label: string }
  | { kind: 'end'; dur: number; title: string; sub?: string };

export type Subtitle = { start: number; end: number; text: string };

export type Episode = {
  id: string;
  scenes: Scene[];
  subtitles: Subtitle[];
  audio?: string;
};
