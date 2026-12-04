import tl from "../data/timeline.json";
import {FPS} from "../config";
export type WordT = {w: string; s: number; e: number; q: boolean};
export type LineT = {i: number; text: string; s: number; e: number; words: WordT[]};
export const lines = tl.lines as LineT[];
export const TOTAL_FRAMES: number = tl.frames;
export const DURATION_S: number = tl.duration;
const byI = new Map(lines.map((l) => [l.i, l]));
/** start frame of narration line i (master timeline = narration audio) */
export const LS = (i: number) => Math.round(byI.get(i)!.s * FPS);
/** end frame of narration line i */
export const LE = (i: number) => Math.round(byI.get(i)!.e * FPS);
const env = tl.env as number[];
export const mouthAt = (t: number) => (env[Math.max(0, Math.min(env.length - 1, Math.round(t)))] ?? 0) / 100;
/** frame at which word k of line i begins */
export const WS = (i: number, k: number) => Math.round(byI.get(i)!.words[Math.min(k, byI.get(i)!.words.length - 1)].s * FPS);
/** frame at which the first word containing `needle` begins */
export const WF = (i: number, needle: string) => {
  const l = byI.get(i)!; const k = l.words.findIndex((w) => w.w.includes(needle));
  return Math.round(l.words[k < 0 ? 0 : k].s * FPS);
};
export const allLines = lines;
