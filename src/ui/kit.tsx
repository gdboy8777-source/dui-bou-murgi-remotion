import React from "react";
import {Actor, ActorProps, REG, headTop} from "../art/Character";
import {Cam} from "./Film";
import {W, H, INK} from "../config";
import {BANGLA} from "../lib/font";
import {back, clamp, eio, prog, walkOf} from "../lib/motion";
export const cam = (z0: number, z1: number, cx0 = W / 2, cy0 = H / 2, cx1 = cx0, cy1 = cy0): Cam => ({z: [z0, z1], cx: [cx0, cx1], cy: [cy0, cy1]});
export const A = (who: string, x: number, y: number, t: number, o: Partial<ActorProps> = {}) => <Actor key={who + (o.voice ?? "")} who={who} x={x} y={y} t={t} {...o} />;
/** walking actor along keyframed path (feet planted: stride is distance-driven) */
export const Mv = (who: string, t: number, ks: [number, number][], y: number, rest: 1 | -1, o: Partial<ActorProps> = {}) => {
  const w = walkOf(t, ks);
  return <Actor key={who + (o.voice ?? "")} who={who} x={w.x} y={y} t={t} face={w.speed > 0.25 ? (w.dir as 1 | -1) : rest} walk={{dist: w.dist, speed: w.speed}} {...o} />;
};
export const pulse = (t: number, t0: number, d = 14) => Math.sin(clamp(prog(t, t0, t0 + d)) * Math.PI);
/** name tag that pops over a character's head */
export const Tag: React.FC<{who: string; x: number; y: number; t: number; t0: number; text: string; sub?: string; sc?: number; dur?: number}> = ({who, x, y, t, t0, text, sub, sc = 1, dur = 84}) => {
  if (t < t0 || t > t0 + dur) return null;
  const p = back(clamp(prog(t, t0, t0 + 9))), o = 1 - clamp(prog(t, t0 + dur - 10, t0 + dur));
  const h = headTop(who, x, y, sc); const w = 40 + text.length * 22;
  return <g transform={`translate(${h.x} ${h.y - 40}) scale(${p})`} opacity={o}><path d={`M0,0 L-12,-14 L12,-14Z`} fill="#fffaf0" stroke={INK} strokeWidth={3} /><rect x={-w / 2} y={-78} width={w} height={64} rx={14} fill="#fffaf0" stroke={INK} strokeWidth={3.5} /><text x={0} y={sub ? -50 : -36} textAnchor="middle" fontFamily={BANGLA} fontWeight={700} fontSize={30} fill={INK}>{text}</text>{sub && <text x={0} y={-24} textAnchor="middle" fontFamily={BANGLA} fontWeight={500} fontSize={20} fill="#6a4a3a">{sub}</text>}</g>;
};
export const Caption: React.FC<{t: number; t0: number; t1: number; text: string; y?: number; size?: number; color?: string}> = ({t, t0, t1, text, y = 200, size = 84, color = "#fff7e4"}) => {
  const o = clamp(prog(t, t0, t0 + 14)) * (1 - clamp(prog(t, t1 - 14, t1)));
  return <text x={W / 2} y={y + (1 - o) * 14} textAnchor="middle" fontFamily={BANGLA} fontWeight={700} fontSize={size} fill={color} stroke={INK} strokeWidth={size * 0.07} paintOrder="stroke" opacity={o}>{text}</text>;
};
export const Fade: React.FC<{t: number; t0: number; t1: number; to?: number}> = ({t, t0, t1, to = 1}) => <rect width={W} height={H} fill="#000" opacity={eio(prog(t, t0, t1)) * to} />;
void REG;
