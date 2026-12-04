import {spanAt} from "../data/dialogue";
import {mouthAt} from "./timeline";
export const talkAmp = (t: number, who: string) => {
  const s = spanAt(t);
  if (!s || s.who !== who) return 0;
  const a = (mouthAt(t - 1) + mouthAt(t) * 2 + mouthAt(t + 1)) / 4; // light smoothing keeps mouth natural
  return Math.min(1, a * 1.15);
};
