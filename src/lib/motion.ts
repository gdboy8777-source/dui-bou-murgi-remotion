export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const eio = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const eout = (t: number) => 1 - Math.pow(1 - t, 3);
export const ein = (t: number) => t * t * t;
export const back = (t: number) => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
export const prog = (t: number, a: number, b: number) => clamp((t - a) / Math.max(1e-6, b - a));
/** piecewise eased interpolation through [frame,value] keys */
export const keys = (t: number, ks: [number, number][], ease: (x: number) => number = eio) => {
  if (t <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) {
    if (t <= ks[i][0]) return lerp(ks[i - 1][1], ks[i][1], ease(prog(t, ks[i - 1][0], ks[i][0])));
  }
  return ks[ks.length - 1][1];
};
export const hash = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return ((h >>> 0) % 10007) / 10007; };
/** smooth pseudo-noise in [-1,1] */
export const noise = (t: number, seed = 0) => (Math.sin(t * 1.0 + seed * 12.9) * 0.5 + Math.sin(t * 2.3 + seed * 7.1) * 0.3 + Math.sin(t * 4.1 + seed * 3.3) * 0.2);
/** blink amount 0..1 (1 = closed). ~every 3.2-4.5 s at 24fps */
export const blink = (t: number, seed: string) => {
  const s = hash(seed); const period = 78 + Math.floor(s * 32); const o = Math.floor(s * 60);
  const k = (t + o) % period; const d = 5;
  if (k < d) return Math.sin((k / d) * Math.PI);
  if (period > 100 && k > 22 && k < 22 + d && s > 0.5) return Math.sin(((k - 22) / d) * Math.PI) * 0.9; // occasional double blink
  return 0;
};
/** Walk track: positions with eased segments; returns x, stride cycle (distance based), and speed. */
export const walkOf = (t: number, ks: [number, number][]) => {
  const x = keys(t, ks);
  let dist = 0;
  for (let i = 1; i < ks.length; i++) {
    if (t >= ks[i][0]) dist += Math.abs(ks[i][1] - ks[i - 1][1]);
    else if (t > ks[i - 1][0]) { dist += Math.abs(x - ks[i - 1][1]); break; }
  }
  const sp = Math.abs(keys(t + 1, ks) - keys(t - 1, ks)) / 2;
  const dir = keys(t + 2, ks) - keys(t - 2, ks);
  return { x, dist, speed: sp, dir: dir === 0 ? 0 : dir > 0 ? 1 : -1 };
};
