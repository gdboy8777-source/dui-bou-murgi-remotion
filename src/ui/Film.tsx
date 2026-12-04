import React from "react";
import {AbsoluteFill, Sequence, useCurrentFrame, Audio, staticFile} from "remotion";
import {Defs} from "../art/Defs";
import {Light, Tod} from "../art/Sets";
import {REG} from "../art/Character";
import {spanAt, Span} from "../data/dialogue";
import {H, W, INK, FPS} from "../config";
import {BANGLA} from "../lib/font";
import {eio, noise, prog, lerp} from "../lib/motion";
import {TOTAL_FRAMES} from "../lib/timeline";
export type Cam = {z: [number, number]; cx: [number, number]; cy: [number, number]};
export type Shot = {id: string; a: number; b: number; tod?: Tod; tr?: "cut" | "fade"; cam?: Cam; flash?: boolean; glow?: [number, number]; render: (t: number) => React.ReactNode; label?: string};
const FADE = 6;
const chunkOf = (sp: Span, t: number) => {
  const ch: {s: number; text: string}[] = []; let cur: string[] = []; let st = 0; let chars = 0;
  sp.words.forEach((w, i) => {
    if (!cur.length) st = Math.round(w.s * FPS);
    cur.push(w.w); chars += w.w.length;
    const end = /[।?!]$/.test(w.w) || cur.length >= 13 || (chars > 52 && /,$/.test(w.w)) || i === sp.words.length - 1;
    if (end) { ch.push({s: st, text: cur.join(" ")}); cur = []; chars = 0; }
  });
  let k = 0; ch.forEach((c, i) => { if (t >= c.s - 1) k = i; });
  return {text: ch[k].text, s: ch[k].s};
};
const Bubble: React.FC<{t: number; cam: {z: number; cx: number; cy: number}; show: boolean}> = ({t, cam, show}) => {
  const sp = spanAt(t); if (!show || !sp) return null;
  const c = chunkOf(sp, t); const r = REG[sp.who];
  const live = r && r.t === t;
  const sx = live ? (r.x - cam.cx) * cam.z + W / 2 : W / 2, sy = live ? (r.y - cam.cy) * cam.z + H / 2 - 24 : 150;
  const bx = Math.min(W - 340, Math.max(340, sx)); const by = Math.max(150, Math.min(sy, H - 420));
  const pop = eio(prog(t, c.s - 1, c.s + 5));
  return (
    <div style={{position: "absolute", left: bx, top: by, transform: `translate(-50%,-100%) scale(${0.85 + 0.15 * pop})`, opacity: pop, transformOrigin: "50% 100%", maxWidth: 600, minWidth: 120, background: "#fffaf0", border: `4px solid ${INK}`, borderRadius: 28, padding: "14px 26px", fontFamily: BANGLA, fontWeight: 700, fontSize: 38, lineHeight: 1.35, color: INK, textAlign: "center", boxShadow: "0 6px 0 rgba(0,0,0,0.25)"}}>
      {c.text}
      {live && <div style={{position: "absolute", left: `calc(50% + ${Math.max(-220, Math.min(220, sx - bx))}px)`, bottom: -17, width: 26, height: 26, background: "#fffaf0", borderRight: `4px solid ${INK}`, borderBottom: `4px solid ${INK}`, transform: "translateX(-50%) rotate(45deg)"}} />}
    </div>
  );
};
const ShotView: React.FC<{s: Shot; from: number; bubbles: boolean}> = ({s, from, bubbles}) => {
  const t = useCurrentFrame() + from;
  const p = eio(prog(t, s.a, s.b));
  const cm = s.cam ?? {z: [1, 1], cx: [W / 2, W / 2], cy: [H / 2, H / 2]};
  const z = lerp(cm.z[0], cm.z[1], p);
  const hw = W / (2 * z), hh = H / (2 * z);
  const cx = Math.min(W - hw, Math.max(hw, lerp(cm.cx[0], cm.cx[1], p) + noise(t / 55, 1) * 3)), cy = Math.min(H - hh, Math.max(hh, lerp(cm.cy[0], cm.cy[1], p) + noise(t / 61, 2) * 2.5));
  const op = from < s.a ? prog(t, from, from + FADE * 2) : 1;
  const tod = s.tod ?? "gold";
  return (
    <AbsoluteFill style={{opacity: op, filter: s.flash ? "saturate(0.72) sepia(0.22)" : undefined}}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: "absolute"}}>
        <g transform={`translate(${W / 2} ${H / 2}) scale(${z}) translate(${-cx} ${-cy})`}>{s.render(t)}</g>
        <Light tod={tod} t={t} flash={s.flash} glow={s.glow ? [(s.glow[0] - cx) * z + W / 2, (s.glow[1] - cy) * z + H / 2] : undefined} />
      </svg>
      <Bubble t={t} cam={{z, cx, cy}} show={bubbles && t >= s.a && t < s.b} />
    </AbsoluteFill>
  );
};
export const Film: React.FC<{shots: Shot[]; showBubbles?: boolean; withAudio?: boolean}> = ({shots, showBubbles = true, withAudio = true}) => {
  return (
    <AbsoluteFill style={{background: "#000"}}>
      <Defs />
      {withAudio && <Audio src={staticFile("mix.wav")} />}
      {shots.map((s, i) => {
        const from = i === 0 || s.tr === "cut" ? s.a : Math.max(0, s.a - FADE);
        const nx = shots[i + 1]; const to = nx ? nx.a + (nx.tr === "cut" ? 0 : FADE) : TOTAL_FRAMES;
        return <Sequence key={s.id} from={from} durationInFrames={Math.max(1, to - from)}><ShotView s={s} from={from} bubbles={showBubbles} /></Sequence>;
      })}
    </AbsoluteFill>
  );
};
