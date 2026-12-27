// How the night unfolds: what the title's difficulty changes, where on the line each part of the run
// begins, and which creatures come when. Numbers only; sim.ts and pack.ts act on them.
import { BRIDGE, BRIDGE_LENGTH, STATION } from './layout';
import { smooth } from './noise';

export type Level = 'clear' | 'frost' | 'blizzard';

export interface Weather {
  /** Boiler pressure lost each second at the start of the line. */
  drain: number;
  /** Seconds a signal lamp burns in still air. */
  lampLife: number;
  /** Seconds between gusts, before the random part. */
  gustGap: number;
  /** How hard a gust pushes. */
  push: number;
  /** Spacing of the low beams: smaller is closer. */
  beams: number;
  /** What a blow costs, against the standard. */
  harm: number;
  /** The storm before and at its height, 0 to 1. */
  stormLow: number;
  stormHigh: number;
  /** Wolves added to each pack after the first. */
  more: number;
  /** Seconds a wolf crouches before it springs. */
  crouch: number;
  /** Blows Old Rime takes. */
  oldHealth: number;
  /** What the arrival is worth, against the standard. */
  bonus: number;
  /** Times an owl comes round. */
  passes: number;
}

export const WEATHER: Record<Level, Weather> = {
  clear: { drain: 0.0078, lampLife: 205, gustGap: 14, push: 0.85, beams: 1.15, harm: 0.72, stormLow: 0, stormHigh: 0.6, more: 0, crouch: 0.75, oldHealth: 3, bonus: 1, passes: 1 },
  frost: { drain: 0.009, lampLife: 170, gustGap: 11.5, push: 1, beams: 0.95, harm: 0.95, stormLow: 0.12, stormHigh: 0.85, more: 1, crouch: 0.6, oldHealth: 4, bonus: 1.5, passes: 2 },
  blizzard: { drain: 0.0104, lampLife: 145, gustGap: 9, push: 1.12, beams: 0.8, harm: 1.2, stormLow: 0.45, stormHigh: 1, more: 1, crouch: 0.48, oldHealth: 5, bonus: 2.2, passes: 2 },
};

export const levelOf = (choice: string | undefined): Level => (choice === 'frost' || choice === 'blizzard' ? choice : 'clear');

export type Part = 'yard' | 'cutting' | 'pack' | 'gorge' | 'storm' | 'old' | 'harbour';
/** Where each part of the run begins, in metres. */
export const PARTS: Array<{ at: number; part: Part }> = [
  { at: 0, part: 'yard' },
  { at: 560, part: 'cutting' },
  { at: 1160, part: 'pack' },
  { at: BRIDGE - 60, part: 'gorge' },
  { at: BRIDGE + BRIDGE_LENGTH + 130, part: 'storm' },
  { at: 4650, part: 'old' },
  { at: STATION - 620, part: 'harbour' },
];

export interface Coming { at: number; wolves: number; owls: number; old: boolean }

/** Who comes at the train, and where on the line. The second half always asks more than the first. */
export function coming(w: Weather): Coming[] {
  const wolves = (at: number, n: number): Coming => ({ at, wolves: n, owls: 0, old: false });
  const owls = (at: number, n: number): Coming => ({ at, wolves: 0, owls: n, old: false });
  return [
    wolves(1160, 1),
    wolves(1980, 1 + w.more),
    owls(3080, 1),
    wolves(3400, 2),
    owls(3780, 1 + w.more),
    { at: 4180, wolves: 1 + w.more, owls: 1, old: false },
    { at: 4650, wolves: 0, owls: 0, old: true },
    owls(5120, 1 + w.more),
    wolves(5420, 2),
  ];
}

/** Strength of the storm at a distance along the line, 0 to 1. */
export function stormAt(s: number, w: Weather): number {
  const height = smooth(3000, 3700, s) * (1 - smooth(5500, 6050, s));
  return w.stormLow * (1 - smooth(5500, 6100, s)) * (1 - height) + w.stormHigh * height;
}
