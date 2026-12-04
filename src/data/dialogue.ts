import {lines, WordT} from "../lib/timeline";
import {FPS} from "../config";
/** who speaks the quoted words of each script line (narrator voice is shown as voice-over, no lip-sync) */
export const SPEAKER: Record<number, string> = {
  14: "neighbor", 33: "dadi", 34: "jahanara", 35: "dadi", 37: "jahanara", 38: "dadi", 39: "jahanara", 40: "dadi", 42: "jahanara", 44: "dadi",
  54: "jahanara", 55: "salma", 56: "jahanara", 58: "salma", 60: "jahanara", 66: "dadi", 68: "dadi", 69: "salma", 70: "dadi", 72: "child",
  76: "jamal", 77: "jahanara", 80: "jamal", 81: "kamal", 82: "jamal", 88: "child", 91: "child", 93: "jahanara", 94: "child", 97: "jahanara",
  112: "jahanara", 118: "salma", 120: "jahanara", 121: "salma", 123: "jahanara", 125: "jahanara", 126: "salma", 128: "jahanara",
  143: "jahanara", 144: "teen", 145: "jahanara", 149: "narrator", 150: "salma", 151: "narrator", 154: "salma", 155: "narrator", 157: "salma",
  158: "narrator", 161: "salma", 162: "narrator", 164: "salma", 169: "narrator", 171: "shop", 176: "jahanara", 177: "narrator", 178: "jahanara",
  179: "narrator", 181: "jahanara", 183: "jahanara", 184: "narrator", 185: "jahanara", 187: "narrator", 189: "salma",
};
export type Span = {line: number; who: string; s: number; e: number; text: string; words: WordT[]};
export const spans: Span[] = [];
for (const l of lines) {
  const who = SPEAKER[l.i]; if (!who) continue;
  let cur: WordT[] = [];
  const flush = () => { if (cur.length) spans.push({line: l.i, who, s: Math.round(cur[0].s * FPS), e: Math.round(cur[cur.length - 1].e * FPS), text: cur.map((w) => w.w).join(" "), words: cur}); cur = []; };
  for (const w of l.words) { if (w.q) cur.push(w); else flush(); }
  flush();
}
/** mouth amplitude (0..1) for `who` at absolute frame t - driven by the real narration envelope */
export const spanAt = (t: number) => spans.find((s) => t >= s.s - 1 && t <= s.e + 2);
