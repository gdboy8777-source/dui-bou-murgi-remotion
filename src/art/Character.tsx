import React, {useId} from "react";
import {INK} from "../config";
import {blink, clamp, eio, lerp, noise, prog} from "../lib/motion";
import {talkAmp} from "../lib/lipsync";

/* ---------------- emotion & pose dictionaries ---------------- */
export type Emo = {brow: number; tilt: number; eye: number; curve: number; mw: number; tear: number; flush: number};
export const EMO: Record<string, Emo> = {
  neutral: {brow: 0, tilt: 0, eye: 1, curve: 0.12, mw: 1, tear: 0, flush: 0.3},
  soft: {brow: 1, tilt: 2, eye: 0.92, curve: 0.5, mw: 1, tear: 0, flush: 0.5},
  happy: {brow: 3, tilt: -2, eye: 0.82, curve: 1, mw: 1.15, tear: 0, flush: 0.8},
  sad: {brow: 2, tilt: 11, eye: 0.82, curve: -0.6, mw: 0.85, tear: 0, flush: 0.2},
  hurt: {brow: 3, tilt: 15, eye: 0.74, curve: -0.85, mw: 0.8, tear: 1, flush: 0.5},
  angry: {brow: -3, tilt: -13, eye: 0.88, curve: -0.7, mw: 1.05, tear: 0, flush: 0.7},
  worried: {brow: 5, tilt: 11, eye: 1.1, curve: -0.3, mw: 0.9, tear: 0, flush: 0.2},
  surprised: {brow: 9, tilt: 0, eye: 1.3, curve: 0, mw: 0.7, tear: 0, flush: 0.3},
  stern: {brow: -1, tilt: -6, eye: 0.88, curve: -0.3, mw: 1, tear: 0, flush: 0.2},
  tender: {brow: 2, tilt: 6, eye: 0.82, curve: 0.45, mw: 0.95, tear: 0, flush: 0.55},
  tired: {brow: 0, tilt: 5, eye: 0.62, curve: -0.2, mw: 0.9, tear: 0, flush: 0.1},
  sleepy: {brow: 0, tilt: 3, eye: 0.35, curve: 0, mw: 0.8, tear: 0, flush: 0.5},
  cry: {brow: 4, tilt: 16, eye: 0.6, curve: -1, mw: 1.0, tear: 1, flush: 0.8},
};
export type PoseV = {L: [number, number]; R: [number, number]; lean: number; tilt: number; yaw: number};
export const POSE: Record<string, PoseV> = {
  stand: {L: [7, -8], R: [7, -8], lean: 0, tilt: 0, yaw: 0.15},
  relax: {L: [12, -20], R: [12, -20], lean: 0, tilt: 0, yaw: 0.15},
  fold: {L: [10, -85], R: [10, -85], lean: 0, tilt: 0, yaw: 0.15},
  hip: {L: [40, -75], R: [8, -8], lean: 1, tilt: 3, yaw: 0.2},
  point: {L: [8, -10], R: [78, -6], lean: 2, tilt: 0, yaw: 0.2},
  mouth: {L: [8, -10], R: [138, -218], lean: 0, tilt: 3, yaw: 0.1},
  chest: {L: [6, -10], R: [20, -135], lean: 0, tilt: 4, yaw: 0.1},
  hold: {L: [-14, -78], R: [-14, -78], lean: 0, tilt: 0, yaw: 0.15},
  holdR: {L: [7, -8], R: [-6, -92], lean: 0, tilt: 0, yaw: 0.15},
  holdL: {L: [-6, -92], R: [7, -8], lean: 0, tilt: 0, yaw: 0.15},
  reach: {L: [7, -8], R: [64, -28], lean: 3, tilt: 2, yaw: 0.2},
  open: {L: [62, -20], R: [62, -20], lean: 0, tilt: 0, yaw: 0.1},
  lap: {L: [-14, -62], R: [-14, -62], lean: 0, tilt: 2, yaw: 0.15},
  eat: {L: [-6, -72], R: [28, -150], lean: 5, tilt: 3, yaw: 0.2},
  sew: {L: [-10, -80], R: [-4, -78], lean: 9, tilt: 10, yaw: 0.2},
  wave: {L: [7, -8], R: [150, -40], lean: 0, tilt: 0, yaw: 0.2},
  ear: {L: [8, -10], R: [142, -224], lean: 0, tilt: 8, yaw: 0.0},
  shrug: {L: [40, -50], R: [40, -50], lean: 0, tilt: 0, yaw: 0.1},
  slump: {L: [4, -4], R: [4, -4], lean: 6, tilt: 12, yaw: 0.1},
  pat: {L: [7, -8], R: [150, -30], lean: 0, tilt: 3, yaw: 0.2},
  cradle: {L: [-22, -70], R: [-30, -95], lean: 0, tilt: 4, yaw: 0.15},
};
const mix = (a: number, b: number, f: number) => lerp(a, b, f);
const blendPose = (a: PoseV, b: PoseV, f: number): PoseV => ({
  L: [mix(a.L[0], b.L[0], f), mix(a.L[1], b.L[1], f)], R: [mix(a.R[0], b.R[0], f), mix(a.R[1], b.R[1], f)],
  lean: mix(a.lean, b.lean, f), tilt: mix(a.tilt, b.tilt, f), yaw: mix(a.yaw, b.yaw, f),
});
/** pose over time: [[frame,'name'],...], blends over d frames after each key */
export const P = (t: number, ks: [number, string][], d = 11): PoseV => {
  let k = 0; for (let i = 0; i < ks.length; i++) if (t >= ks[i][0]) k = i;
  const cur = POSE[ks[k][1]]; if (k === 0) return cur;
  return blendPose(POSE[ks[k - 1][1]], cur, eio(prog(t, ks[k][0], ks[k][0] + d)));
};
export const E = (t: number, ks: [number, string][], d = 9): Emo => {
  let k = 0; for (let i = 0; i < ks.length; i++) if (t >= ks[i][0]) k = i;
  const cur = EMO[ks[k][1]]; if (k === 0) return cur;
  const a = EMO[ks[k - 1][1]]; const f = eio(prog(t, ks[k][0], ks[k][0] + d));
  return {brow: mix(a.brow, cur.brow, f), tilt: mix(a.tilt, cur.tilt, f), eye: mix(a.eye, cur.eye, f), curve: mix(a.curve, cur.curve, f), mw: mix(a.mw, cur.mw, f), tear: mix(a.tear, cur.tear, f), flush: mix(a.flush, cur.flush, f)};
};

/* ---------------- character looks ---------------- */
export type Look = {
  skin: string; skinD: string; hair: string; hairStyle: "bun" | "braid" | "pigtail" | "bob" | "pony" | "short" | "sparse" | "none";
  h: number; head: number; sw: number; hw: number; belly: number; arm: number;
  top: {kind: "blouse" | "panjabi" | "shirt" | "frock" | "kameez" | "coat" | "vest"; c: string; pat?: string; sleeve: number};
  bot: {kind: "saree" | "lungi" | "frock" | "salwar" | "trouser"; c: string; border?: string; pat?: string; shoe?: string};
  cloth?: {c: string; border: string; over: boolean};
  beard?: number; mustache?: boolean; specs?: boolean; wrinkles?: number; cap?: string; gamcha?: string; steth?: boolean; bangles?: string; ribbon?: string;
  cane?: boolean; stoop?: number; female: boolean; brow: number; nose: number; eyeC: string; lash: boolean;
};
const brown = {skin: "#c98f63", skinD: "#a9714a"}, tan = {skin: "#d9a477", skinD: "#b98558"}, dark = {skin: "#a8714b", skinD: "#8a5636"}, fair = {skin: "#e3b48a", skinD: "#c4906a"};
const base = {h: 1, head: 1.1, sw: 80, hw: 86, belly: 0, arm: 1, female: true, brow: 3.6, nose: 1, eyeC: "#3a2417", lash: true};
export const LOOKS: Record<string, Look> = {
  dadi: {...base, ...fair, hair: "#d8d6d2", hairStyle: "bun", head: 1.08, sw: 72, hw: 80, h: 0.93, wrinkles: 1, stoop: 6, bangles: "#e8e8e8",
    top: {kind: "blouse", c: "#e9e4d8", sleeve: 0.55}, bot: {kind: "saree", c: "#f1eee6", border: "#6b6f9a", pat: "p-weave"}, cloth: {c: "#f1eee6", border: "#6b6f9a", over: true}},
  jahanara: {...base, ...dark, hair: "#1f1511", hairStyle: "bun", head: 1.1, sw: 76, hw: 86, h: 1,
    top: {kind: "blouse", c: "#8a2f3a", sleeve: 0.5}, bot: {kind: "saree", c: "#2f6f76", border: "#e2b04a", pat: "p-jamdani"}, cloth: {c: "#2f6f76", border: "#e2b04a", over: true}, bangles: "#d9b04a"},
  jahanaraOld: {...base, ...dark, hair: "#8c8a88", hairStyle: "bun", head: 1.08, sw: 72, hw: 84, h: 0.95, wrinkles: 1, stoop: 8, cane: true,
    top: {kind: "blouse", c: "#6c5f78", sleeve: 0.6}, bot: {kind: "saree", c: "#8b8f8c", border: "#4f6d86", pat: "p-weave"}, cloth: {c: "#8b8f8c", border: "#4f6d86", over: true}},
  salma: {...base, ...tan, hair: "#17100d", hairStyle: "braid", head: 1.08, sw: 74, hw: 84, h: 1.02,
    top: {kind: "blouse", c: "#e0b64a", sleeve: 0.5}, bot: {kind: "saree", c: "#3d7a4a", border: "#f1e2a8", pat: "p-floral"}, cloth: {c: "#3d7a4a", border: "#f1e2a8", over: true}, bangles: "#c9a13a"},
  jamal: {...base, ...brown, hair: "#2b221c", hairStyle: "short", head: 1.12, sw: 108, hw: 92, belly: 8, h: 1.06, female: false, brow: 5.2, nose: 1.15, lash: false, mustache: true, beard: 0.45,
    top: {kind: "panjabi", c: "#e8e2d2", sleeve: 1}, bot: {kind: "lungi", c: "#35586e", pat: "p-check"}, gamcha: "#b4413a", cap: "#f4f1e8"},
  jamalOld: {...base, ...brown, hair: "#9a9794", hairStyle: "sparse", head: 1.1, sw: 100, hw: 90, belly: 10, h: 1.0, female: false, brow: 5.2, nose: 1.15, lash: false, mustache: true, beard: 0.9, wrinkles: 1, stoop: 8, cane: true,
    top: {kind: "panjabi", c: "#d9d7cf", sleeve: 1}, bot: {kind: "lungi", c: "#555b64", pat: "p-check"}, cap: "#f4f1e8"},
  kamal: {...base, ...tan, hair: "#1c1511", hairStyle: "short", head: 1.1, sw: 104, hw: 88, h: 1.07, female: false, brow: 4.8, lash: false, mustache: true,
    top: {kind: "shirt", c: "#4f7fa0", pat: "p-stripe", sleeve: 1}, bot: {kind: "lungi", c: "#6a3b3f", pat: "p-check"}, cap: "#f4f1e8"},
  child: {...base, ...tan, hair: "#140d0a", hairStyle: "pigtail", head: 1.42, sw: 62, hw: 66, h: 0.58, arm: 0.9, brow: 3.2, nose: 0.6,
    top: {kind: "frock", c: "#d6495b", sleeve: 0.25, pat: "p-floral"}, bot: {kind: "frock", c: "#d6495b", pat: "p-floral", shoe: "#2f6fa8"}, ribbon: "#f6d04d"},
  teen: {...base, ...tan, hair: "#140d0a", hairStyle: "pigtail", head: 1.3, sw: 66, hw: 70, h: 0.7, arm: 0.92, brow: 3.2, nose: 0.7,
    top: {kind: "frock", c: "#3f8f9a", sleeve: 0.3}, bot: {kind: "frock", c: "#3f8f9a", pat: "p-stripe", shoe: "#222"}, ribbon: "#f2f2f2"},
  child4: {...base, ...tan, hair: "#140d0a", hairStyle: "bob", head: 1.5, sw: 58, hw: 62, h: 0.5, arm: 0.88, brow: 2.8, nose: 0.55,
    top: {kind: "frock", c: "#f2d36b", sleeve: 0.3, pat: "p-floral"}, bot: {kind: "frock", c: "#f2d36b", pat: "p-floral", shoe: "#c44"}},
  narrator: {...base, ...brown, hair: "#150e0b", hairStyle: "pony", head: 1.1, sw: 76, hw: 84, h: 0.98,
    top: {kind: "kameez", c: "#4e8fb0", pat: "p-floral", sleeve: 0.6}, bot: {kind: "salwar", c: "#e9e2d2", shoe: "#7b4a2a"}, cloth: {c: "#f0cf6a", border: "#c0504d", over: false}},
  doctor: {...base, ...brown, hair: "#1a1411", hairStyle: "short", head: 1.1, sw: 100, hw: 86, h: 1.05, female: false, brow: 4.8, lash: false, specs: true, steth: true,
    top: {kind: "coat", c: "#f4f4f2", sleeve: 1}, bot: {kind: "trouser", c: "#3d4452", shoe: "#222"}},
  neighbor: {...base, ...dark, hair: "#2a1d16", hairStyle: "bun", head: 1.1, sw: 78, hw: 88, h: 0.98, belly: 4,
    top: {kind: "blouse", c: "#e6c34a", sleeve: 0.5}, bot: {kind: "saree", c: "#a6336b", border: "#f4d675", pat: "p-jamdani"}, cloth: {c: "#a6336b", border: "#f4d675", over: true}},
  shop: {...base, ...dark, hair: "#241a14", hairStyle: "short", head: 1.12, sw: 104, hw: 96, belly: 16, h: 1.0, female: false, brow: 5, nose: 1.2, lash: false, mustache: true,
    top: {kind: "vest", c: "#d8d3c4", sleeve: 0.1}, bot: {kind: "lungi", c: "#3b6b4f", pat: "p-check"}, cap: "#e9e4d6"},
  man: {...base, ...brown, hair: "#241a14", hairStyle: "short", head: 1.1, sw: 98, hw: 86, h: 1.02, female: false, brow: 4.8, lash: false,
    top: {kind: "shirt", c: "#9c8c5a", sleeve: 0.9}, bot: {kind: "trouser", c: "#3d3f50", shoe: "#3a2a22"}},
};

/* ---------------- Actor ---------------- */
export type ActorProps = {
  who: string; x: number; y: number; t: number; face?: 1 | -1; emo?: Emo | string; pose?: PoseV | string; look?: [number, number]; yaw?: number;
  sit?: number; walk?: {dist: number; speed: number}; holdL?: React.ReactNode; holdR?: React.ReactNode; sc?: number; rot?: number; talk?: number; voice?: string;
  gesture?: number; opacity?: number; cap?: boolean; stoop?: number; hideBody?: boolean; under?: React.ReactNode;
};
const U = 62, F = 57, SHY = -312;
export const handPos = (s: number, sw: number, a1: number, a2: number, k = 1): [number, number, number] => {
  const r1 = (a1 * Math.PI) / 180, b = ((a1 + a2) * Math.PI) / 180;
  const sx = s * sw / 2, ex = sx + s * Math.sin(r1) * U * k, ey = SHY + Math.cos(r1) * U * k;
  return [ex + s * Math.sin(b) * F * k, ey + Math.cos(b) * F * k, (a1 + a2)];
};
/** world position of head-top for a given actor (for bubbles) */
export const headTop = (who: string, x: number, y: number, sc = 1, sit = 0) => {
  const d = Math.pow(y / 900, 1.4) * sc * LOOKS[who].h; return {x, y: y - 470 * d + sit * 150 * d};
};

export const REG: Record<string, {x: number; y: number; t: number}> = {};
export const Actor: React.FC<ActorProps> = (p) => {
  const L = LOOKS[p.who]; const uid = useId().replace(/:/g, "");
  const t = p.t, face = p.face ?? 1;
  const e = typeof p.emo === "string" ? EMO[p.emo] : p.emo ?? EMO.neutral;
  const basePose = typeof p.pose === "string" ? POSE[p.pose] : p.pose ?? POSE.stand;
  const voice = p.voice ?? p.who.replace("Old", "");
  const talk = p.talk ?? talkAmp(t, voice);
  const sit = p.sit ?? 0; const D = sit * 150;
  const depth = Math.pow(p.y / 900, 1.4) * (p.sc ?? 1) * L.h;
  REG[p.voice ?? p.who.replace("Old", "")] = {x: p.x, y: p.y - 470 * depth + D * depth, t: p.t};
  const mv = p.walk ? clamp(p.walk.speed / 1.4) : 0;
  // idle life
  const br = Math.sin((t * 2 * Math.PI) / 88 + (p.x % 7)) * 0.5 + 0.5;
  const sway = noise(t / 22, p.x % 13) * 1.1;
  const gest = (p.gesture ?? 1) * clamp(talk * 2.2);
  const g1 = Math.sin(t * 0.33 + 1) * 14 * gest, g2 = Math.sin(t * 0.27) * 10 * gest;
  const pose: PoseV = {...basePose, L: [basePose.L[0] + g2 * 0.6 * (basePose.L[0] < 30 ? 1 : 0), basePose.L[1] - g2 * 0.4], R: [basePose.R[0] + g1 * (basePose.R[0] < 30 ? 1 : 0.15), basePose.R[1] - g1 * 0.8 * (basePose.R[0] < 30 ? 1 : 0.2)]};
  if (mv > 0.05 && p.walk) { // arm swing while walking, in opposition to feet
    const ph = (p.walk.dist / 150) * Math.PI * 2; pose.L = [pose.L[0] + Math.sin(ph) * 16 * mv, pose.L[1]]; pose.R = [pose.R[0] - Math.sin(ph) * 16 * mv, pose.R[1]];
  }
  const stoop = (p.stoop ?? L.stoop ?? 0) + pose.lean * 1.4;
  const yaw = p.yaw ?? pose.yaw;
  const bl = blink(t, uid + p.who);
  const bob = p.walk ? -Math.abs(Math.sin((p.walk.dist / 150) * Math.PI * 2)) * 5 * mv : 0;
  const breathe = 1 + 0.014 * Math.sin((t * 2 * Math.PI) / 86);
  const hs = L.head;
  const sw = L.sw, hw = L.hw + L.belly;
  const tint = L.top.c;
  const gar = L.bot;
  // feet (stance linear, swing arc): u in [0,1)
  const S = 150; const u = p.walk ? (p.walk.dist / S) % 1 : 0;
  const foot = (ph: number, side: number) => {
    const q = (u + ph) % 1; const rest = side * (L.female ? 18 : 22);
    if (mv < 0.02) return {x: rest, lift: 0};
    let off: number, lift = 0;
    if (q < 0.5) off = lerp(S / 4, -S / 4, q / 0.5); else { const s2 = (q - 0.5) / 0.5; off = lerp(-S / 4, S / 4, eio(s2)); lift = Math.sin(s2 * Math.PI) * 15; }
    return {x: lerp(rest, rest + off * (L.female ? 0.5 : 0.62), mv), lift: lift * mv};
  };
  const fA = foot(0, -1), fB = foot(0.5, 1);
  const lowY = -222 + D;
  const hem = lerp(gar.kind === "lungi" ? 52 : gar.kind === "frock" ? 70 : 64, 148, sit) * (gar.kind === "salwar" || gar.kind === "trouser" ? 0.6 : 1);
  const hemY = gar.kind === "lungi" ? lerp(-64, -4, sit) : gar.kind === "frock" ? lerp(-96, -4, sit) : lerp(-8, -4, sit);
  const hemSway = Math.sin(t * 0.09 + 1) * 1.5 + (p.walk ? Math.sin((p.walk.dist / S) * Math.PI * 2) * 7 * mv : 0);
  const waistW = hw / 2 + 2;
  const skirtPath = `M${-waistW},${lowY} C${-waistW - 8},${lowY * 0.55 + hemY * 0.45} ${-hem - 6 + hemSway},${hemY * 0.6} ${-hem + hemSway},${hemY} Q0,${hemY + 7} ${hem + hemSway},${hemY} C${hem + 6 + hemSway},${hemY * 0.6} ${waistW + 8},${lowY * 0.55 + hemY * 0.45} ${waistW},${lowY} Z`;
  const rot = p.rot ?? 0;
  const armsY = D;
  const headTilt = pose.tilt + noise(t / 30, 3) * 1.4 + (talk > 0.1 ? Math.sin(t * 0.4) * 1.6 * talk : 0);
  const lk = p.look ?? [0, 0];
  const hpL = handPos(-1, sw, pose.L[0], pose.L[1], L.arm), hpR = handPos(1, sw, pose.R[0], pose.R[1], L.arm);
  const showCap = p.cap ?? false;
  const tex = (id?: string) => (id ? <use href="#" /> : null);
  void tex;
  const garmentFill = (shape: string, extra?: React.ReactNode) => (
    <g>
      <path d={shape} fill={`url(#${uid}-g)`} stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
      {gar.pat && <path d={shape} fill={`url(#${gar.pat})`} />}
      <path d={shape} fill="url(#p-weave)" />
      {extra}
    </g>
  );
  const Arm = (s: number, hp: [number, number, number], a1: number, a2: number) => {
    const r1 = (a1 * Math.PI) / 180; const sx = s * sw / 2, sy = SHY + armsY;
    const ex = sx + s * Math.sin(r1) * U * L.arm, ey = sy + Math.cos(r1) * U * L.arm;
    const hx = hp[0], hy = hp[1] + armsY; const fullSleeve = L.top.sleeve >= 0.9; const sl = L.top.sleeve;
    const th = L.female ? 21 : 25; const skin = `url(#${uid}-sk)`;
    const sleeveC = L.top.kind === "frock" || L.top.kind === "blouse" || L.top.kind === "kameez" || L.top.kind === "vest" ? tint : tint;
    const mx = lerp(sx, ex, Math.min(1, sl * 1.4)), my = lerp(sy, ey, Math.min(1, sl * 1.4));
    return (
      <g>
        {/* forearm */}
        <path d={`M${ex},${ey} L${hx},${hy}`} stroke={INK} strokeWidth={th * 0.84 + 4} strokeLinecap="round" fill="none" />
        <path d={`M${ex},${ey} L${hx},${hy}`} stroke={fullSleeve ? sleeveC : skin} strokeWidth={th * 0.84} strokeLinecap="round" fill="none" />
        {fullSleeve && <path d={`M${ex},${ey} L${hx},${hy}`} stroke="url(#p-weave)" strokeWidth={th * 0.84} strokeLinecap="round" fill="none" />}
        {fullSleeve && <circle cx={hx - (hx - ex) * 0.14} cy={hy - (hy - ey) * 0.14} r={th * 0.46} fill="none" stroke={INK} strokeOpacity={0.35} strokeWidth={2} />}
        {L.bangles && !fullSleeve && <g><circle cx={lerp(ex, hx, 0.82)} cy={lerp(ey, hy, 0.82)} r={th * 0.5} fill="none" stroke={L.bangles} strokeWidth={3.2} /><circle cx={lerp(ex, hx, 0.74)} cy={lerp(ey, hy, 0.74)} r={th * 0.5} fill="none" stroke={L.bangles} strokeWidth={2.4} /></g>}
        {/* upper arm */}
        <path d={`M${sx},${sy} L${ex},${ey}`} stroke={INK} strokeWidth={th + 4} strokeLinecap="round" fill="none" />
        <path d={`M${sx},${sy} L${ex},${ey}`} stroke={skin} strokeWidth={th} strokeLinecap="round" fill="none" />
        {sl > 0 && <g><path d={`M${sx},${sy} L${mx},${my}`} stroke={INK} strokeWidth={th + 5} strokeLinecap="round" fill="none" /><path d={`M${sx},${sy} L${mx},${my}`} stroke={sleeveC} strokeWidth={th + 1.5} strokeLinecap="round" fill="none" /><path d={`M${sx},${sy} L${mx},${my}`} stroke="url(#p-weave)" strokeWidth={th + 1.5} strokeLinecap="round" fill="none" />{L.top.pat && <path d={`M${sx},${sy} L${mx},${my}`} stroke={`url(#${L.top.pat})`} strokeWidth={th + 1.5} strokeLinecap="round" fill="none" />}</g>}
        {/* hand */}
        {!fullSleeve || true ? <g transform={`translate(${hx},${hy}) rotate(${-s * (hp[2]) + 0})`}>
          <ellipse cx={0} cy={9} rx={10.5} ry={13} fill={skin} stroke={INK} strokeWidth={2.8} />
          <ellipse cx={s * 8} cy={4} rx={4.2} ry={8} fill={skin} stroke={INK} strokeWidth={2.2} transform={`rotate(${s * -18} ${s * 8} 4)`} />
          <path d="M-5 17 L-5 23M0 18L0 25M5 17L5 23" stroke={INK} strokeOpacity={0.35} strokeWidth={1.6} strokeLinecap="round" />
        </g> : null}
      </g>
    );
  };
  const holdT = (hp: [number, number, number], s: number) => `translate(${hp[0]},${hp[1] + armsY}) rotate(${-s * 0})`;
  // face geometry
  const open = talk > 0.04 ? talk * 15 * e.mw : 0;
  const hdY = -392 + D;
  const yawS = yaw * 12, fx = 1 - Math.abs(yaw) * 0.1;
  const eyeRy = 9.5 * clamp(e.eye * (1 - bl * 0.96), 0.06, 1.35);
  const brows = (s: number) => {
    const lift = e.brow; const inner = -24 - lift - e.tilt * 0.55, outer = -24 - lift + e.tilt * 0.4, mid = -29 - lift - e.tilt * 0.1;
    return `M${s * 6},${inner} Q${s * 17},${mid} ${s * 29},${outer}`;
  };
  const mw = 20 * e.mw; const cy = -e.curve * 6 - (open > 3 ? 0 : 0);
  const mouth = (() => {
    const upper = `M${-mw},${cy} Q${-mw * 0.4},${-1.5 - e.curve * 1.2} 0,${-1} Q${mw * 0.4},${-1.5 - e.curve * 1.2} ${mw},${cy}`;
    const low = open > 1.2 ? ` Q${mw * 0.55},${open * 0.95 + 3} 0,${open + 3 + (e.curve > 0 ? e.curve * 3 : 0)} Q${-mw * 0.55},${open * 0.95 + 3} ${-mw},${cy}Z` : ` Q0,${4 + Math.max(0, e.curve) * 5} ${-mw},${cy}`;
    return {upper, low};
  })();
  const hairTop = L.hair;
  const frontHair = (() => {
    switch (L.hairStyle) {
      case "short": return `M-49,-6 C-52,-52 -26,-64 0,-64 C28,-64 52,-52 49,-6 C46,-22 40,-30 30,-33 C12,-40 -14,-40 -30,-33 C-40,-30 -46,-22 -49,-6Z`;
      case "sparse": return `M-48,-8 C-52,-30 -40,-44 -32,-46 C-42,-34 -44,-22 -42,-6Z M48,-8 C52,-30 40,-44 32,-46 C42,-34 44,-22 42,-6Z`;
      case "none": return "";
      case "bob": return `M-52,12 C-58,-46 -26,-66 0,-66 C28,-66 58,-46 52,12 C48,-8 44,-24 36,-30 C20,-24 -16,-24 -30,-32 C-42,-24 -48,-8 -52,12Z`;
      case "pigtail": return `M-50,-4 C-54,-50 -26,-64 0,-64 C28,-64 54,-50 50,-4 C46,-24 38,-36 22,-40 C4,-32 -14,-34 -30,-38 C-42,-30 -48,-18 -50,-4Z`;
      default: return `M-50,-6 C-54,-52 -26,-65 0,-65 C28,-65 54,-52 50,-6 C44,-26 30,-37 6,-42 C-8,-42 -36,-34 -50,-6Z`;
    }
  })();
  const faceFill = `url(#${uid}-fc)`;
  const cl = L.cloth;
  const headCover = !!cl && cl.over;
  const headRotOrigin = `0 ${-335 + D}`;
  const ground = <ellipse cx={14} cy={3} rx={78 + sit * 40} ry={13} fill="#1a0f0a" opacity={0.34} filter="url(#blurS)" />;
  const body = (
    <g transform={`translate(${p.x},${p.y}) rotate(${rot}) scale(${face * depth},${depth})`} opacity={p.opacity ?? 1}>
      {ground}
      {p.under}
      <g transform={`rotate(${sway * 0.6} 0 0) translate(0 ${bob})`}>
        <defs>
          <linearGradient id={`${uid}-sk`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={L.skin} /><stop offset="1" stopColor={L.skinD} /></linearGradient>
          <radialGradient id={`${uid}-fc`} cx="0.38" cy="0.32" r="0.85"><stop offset="0" stopColor={L.skin} /><stop offset="0.7" stopColor={L.skin} /><stop offset="1" stopColor={L.skinD} /></radialGradient>
          <linearGradient id={`${uid}-g`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={gar.c} /><stop offset="0.55" stopColor={gar.c} stopOpacity={1} /><stop offset="1" stopColor="#000" stopOpacity={0.0} /></linearGradient>
          <linearGradient id={`${uid}-shade`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity={0.16} /><stop offset="0.45" stopColor="#fff" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.3} /></linearGradient>
          <linearGradient id={`${uid}-tp`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={tint} /><stop offset="1" stopColor={tint} /></linearGradient>
        </defs>
        {/* ---- back layers ---- */}
        {L.hairStyle === "braid" && <g transform={`rotate(${sway * 1.5 + (p.walk ? Math.sin((p.walk.dist / S) * Math.PI * 2) * 4 * mv : 0)} -26 ${-330 + D})`}>
          <path d={`M-30,${-352 + D} C-58,${-310 + D} -52,${-250 + D} -46,${Math.min(-190 + D, -40)} C-44,${Math.min(-160 + D, -40)} -50,${Math.min(-130 + D, -40)} -44,${Math.min(-110 + D, -40)}`} stroke={INK} strokeWidth={26} strokeLinecap="round" fill="none" />
          <path d={`M-30,${-352 + D} C-58,${-310 + D} -52,${-250 + D} -46,${Math.min(-190 + D, -40)} C-44,${Math.min(-160 + D, -40)} -50,${Math.min(-130 + D, -40)} -44,${Math.min(-110 + D, -40)}`} stroke={hairTop} strokeWidth={22} strokeLinecap="round" fill="none" />
          <path d={`M-30,${-352 + D} C-58,${-310 + D} -52,${-250 + D} -46,${Math.min(-190 + D, -40)} C-44,${Math.min(-160 + D, -40)} -50,${Math.min(-130 + D, -40)} -44,${Math.min(-110 + D, -40)}`} stroke="#fff" strokeOpacity={0.14} strokeWidth={22} strokeDasharray="3 9" fill="none" />
          <circle cx={-44} cy={Math.min(-108 + D, -40)} r={6} fill="#c0392b" />
        </g>}
        {L.hairStyle === "pony" && <path d={`M-26,${-420 + D} C-70,${-420 + D} -76,${-340 + D} -62,${-270 + D} C-58,${-300 + D} -44,${-340 + D} -30,${-368 + D}Z`} fill={hairTop} stroke={INK} strokeWidth={3} transform={`rotate(${sway * 2} -30 ${-400 + D})`} />}
        {/* legs & feet (only visible below garment) */}
        {!p.hideBody && (sit < 0.6) && (
          <g>
            {(gar.kind === "lungi" || gar.kind === "frock" || gar.kind === "salwar" || gar.kind === "trouser") && [{f: fA, s: -1}, {f: fB, s: 1}].map(({f, s}) => {
              const hipx = s * (L.female ? 18 : 22), topY = gar.kind === "frock" ? -92 : gar.kind === "lungi" ? -66 : gar.kind === "salwar" ? -150 : -130;
              const legC = gar.kind === "salwar" || gar.kind === "trouser" ? gar.c : `url(#${uid}-sk)`; const lw = gar.kind === "frock" ? 15 : 19;
              return <g key={s}>
                <path d={`M${hipx},${topY} L${f.x},${-14 - f.lift}`} stroke={INK} strokeWidth={lw + 4} strokeLinecap="round" />
                <path d={`M${hipx},${topY} L${f.x},${-14 - f.lift}`} stroke={legC} strokeWidth={lw} strokeLinecap="round" />
                {(gar.kind === "salwar" || gar.kind === "trouser") && <path d={`M${hipx},${topY} L${f.x},${-14 - f.lift}`} stroke="url(#p-weave)" strokeWidth={lw} strokeLinecap="round" />}
                <ellipse cx={f.x + 7} cy={-7 - f.lift} rx={19} ry={9} fill={gar.shoe ?? (L.female ? "#8a5a3a" : "#4a3a30")} stroke={INK} strokeWidth={3} />
                {!gar.shoe && gar.kind === "lungi" && <ellipse cx={f.x + 6} cy={-12 - f.lift} rx={12} ry={4} fill="#fff" fillOpacity={0.15} />}
              </g>;
            })}
            {gar.kind === "saree" && [{f: fA, s: -1}, {f: fB, s: 1}].map(({f, s}) => <ellipse key={s} cx={f.x + 7} cy={-7 - f.lift} rx={18} ry={8.5} fill="#7b5238" stroke={INK} strokeWidth={3} />)}
          </g>
        )}
        {/* ---- lower garment ---- */}
        {!p.hideBody && (gar.kind === "saree" || gar.kind === "lungi" || gar.kind === "frock") && garmentFill(skirtPath, <g>
          <path d={skirtPath} fill={`url(#${uid}-shade)`} />
          {gar.kind === "saree" && <g>
            <path d={`M${-hem + hemSway + 2},${hemY - 14} Q0,${hemY - 6} ${hem + hemSway - 2},${hemY - 14}`} stroke={gar.border} strokeWidth={13} fill="none" />
            <path d={`M${-hem + hemSway + 2},${hemY - 14} Q0,${hemY - 6} ${hem + hemSway - 2},${hemY - 14}`} stroke="url(#p-border)" strokeWidth={13} fill="none" />
            {[-26, -12, 2, 16, 30].map((px, i) => <path key={i} d={`M${px},${lowY + 12} Q${px * 1.3 + hemSway * 0.3},${lowY * 0.4 + hemY * 0.6} ${px * 1.65 + hemSway * 0.7},${hemY - 18}`} stroke="#000" strokeOpacity={0.2} strokeWidth={2.2} fill="none" />)}
          </g>}
          {gar.kind === "lungi" && <g><path d={`M${-waistW},${lowY + 14} Q0,${lowY + 26} ${waistW},${lowY + 14}`} stroke="#000" strokeOpacity={0.35} strokeWidth={4} fill="none" /><path d={`M${-hem + hemSway},${hemY - 8} Q0,${hemY - 2} ${hem + hemSway},${hemY - 8}`} stroke="#fff" strokeOpacity={0.5} strokeWidth={5} fill="none" />{[-18, 10, 30].map((px, i) => <path key={i} d={`M${px},${lowY + 22} Q${px * 1.1},${lowY * 0.4 + hemY * 0.6} ${px * 1.15 + hemSway * 0.5},${hemY - 8}`} stroke="#000" strokeOpacity={0.2} strokeWidth={2.2} fill="none" />)}</g>}
          {gar.kind === "frock" && <path d={`M${-hem + hemSway},${hemY - 6} Q0,${hemY + 1} ${hem + hemSway},${hemY - 6}`} stroke="#fff" strokeOpacity={0.6} strokeWidth={5} fill="none" />}
        </g>)}
        {sit > 0.4 && !p.hideBody && <g><ellipse cx={-hem * 0.5} cy={-26} rx={52} ry={34} fill={gar.c} stroke={INK} strokeWidth={3} opacity={0.0} /></g>}
        {/* ---- torso ---- */}
        {!p.hideBody && <g transform={`translate(0 ${D}) rotate(${stoop * 0.5} 0 -215) scale(1 ${breathe})`} style={{transformOrigin: "0 -215px"}}>
          {(() => {
            const w2 = sw / 2; const shape = `M${-w2 + 8},-324 Q${-w2 - 6},-322 ${-w2 - 4},-296 L${-hw / 2 - 2},-212 Q0,-204 ${hw / 2 + 2},-212 L${w2 + 4},-296 Q${w2 + 6},-322 ${w2 - 8},-324 Q0,-334 ${-w2 + 8},-324Z`;
            const longTop = L.top.kind === "panjabi" || L.top.kind === "coat" || L.top.kind === "kameez";
            const longShape = `M${-w2 + 8},-324 Q${-w2 - 6},-322 ${-w2 - 4},-296 L${-hw / 2 - 8},${L.top.kind === "kameez" ? -140 : -118} Q0,${L.top.kind === "kameez" ? -128 : -104} ${hw / 2 + 8},${L.top.kind === "kameez" ? -140 : -118} L${w2 + 4},-296 Q${w2 + 6},-322 ${w2 - 8},-324 Q0,-334 ${-w2 + 8},-324Z`;
            const s2 = longTop ? longShape : shape;
            const fr = L.top.kind === "frock" || L.top.kind === "vest";
            return <g>
              <path d={s2} fill={`url(#${uid}-tp)`} stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
              {L.top.pat && <path d={s2} fill={`url(#${L.top.pat})`} />}
              <path d={s2} fill="url(#p-weave)" />
              <path d={s2} fill={`url(#${uid}-shade)`} />
              {L.top.kind === "panjabi" && <g><path d="M0,-326 L0,-250" stroke={INK} strokeOpacity={0.5} strokeWidth={2.4} /><circle cx={0} cy={-300} r={2.4} fill="#fff" /><circle cx={0} cy={-278} r={2.4} fill="#fff" /><path d={`M-14,-326 Q0,-300 14,-326`} fill="none" stroke={INK} strokeOpacity={0.5} strokeWidth={2.4} /></g>}
              {L.top.kind === "shirt" && <g><path d="M0,-318 L0,-214" stroke={INK} strokeOpacity={0.5} strokeWidth={2.2} /><path d="M-16,-328 L0,-312 L16,-328" fill="#fff" fillOpacity={0.25} stroke={INK} strokeOpacity={0.6} strokeWidth={2} /></g>}
              {L.top.kind === "coat" && <g><path d="M0,-322 L0,-118" stroke={INK} strokeOpacity={0.5} strokeWidth={2.2} /><path d="M-18,-326 L0,-290 L18,-326" fill="#d8dcdc" stroke={INK} strokeWidth={2} /><rect x={14} y={-260} width={20} height={22} rx={3} fill="none" stroke={INK} strokeOpacity={0.35} strokeWidth={2} /></g>}
              {L.top.kind === "vest" && <path d="M-16,-326 L0,-290 L16,-326" fill={L.skin} stroke={INK} strokeWidth={2.4} />}
              {L.top.kind === "blouse" && <path d={`M${-w2 + 4},-262 Q0,-250 ${w2 - 4},-262`} fill="none" stroke="#000" strokeOpacity={0.25} strokeWidth={2.4} />}
              {L.top.kind === "frock" && <path d={`M${-w2 + 2},-262 Q0,-254 ${w2 - 2},-262`} stroke="#fff" strokeOpacity={0.55} strokeWidth={6} fill="none" />}
              {fr && false}
              {L.steth && <g><path d="M-18,-330 Q-26,-262 0,-250 Q26,-262 18,-330" fill="none" stroke="#222" strokeWidth={4} /><circle cx={0} cy={-246} r={9} fill="#9aa3a6" stroke="#222" strokeWidth={3} /></g>}
              {/* saree pallu across the torso */}
              {cl && cl.over && L.bot.kind === "saree" && <g transform={`rotate(${sway * 0.8} ${-w2 + 10} -320)`}>
                <path d={`M${-w2 + 22},-326 L${w2 + 4},-292 L${w2 - 6},-246 L${-w2 + 34},-292Z`} fill={cl.c} fillOpacity={0.0} />
                <path d={`M${-w2 - 6},-322 Q${-w2 - 22},-250 ${-w2 - 16},-176 Q${-w2 + 6},-164 ${-w2 + 22},-178 Q${-w2 + 30},-250 ${-w2 + 24},-322Z`} fill={cl.c} stroke={INK} strokeWidth={3.2} />
                <path d={`M${-w2 - 6},-322 Q${-w2 - 22},-250 ${-w2 - 16},-176 Q${-w2 + 6},-164 ${-w2 + 22},-178 Q${-w2 + 30},-250 ${-w2 + 24},-322Z`} fill={L.bot.pat ? `url(#${L.bot.pat})` : "url(#p-weave)"} />
                <path d={`M${-w2 - 14},-190 Q${-w2 + 4},-178 ${-w2 + 26},-190`} stroke={cl.border} strokeWidth={9} fill="none" />
                <path d={`M${-w2 - 14},-190 Q${-w2 + 4},-178 ${-w2 + 26},-190`} stroke="url(#p-border)" strokeWidth={9} fill="none" />
                <path d={`M${-w2 + 8},-318 L${-w2 + 2},-190 M${-w2 - 6},-316 L${-w2 - 10},-200`} stroke="#000" strokeOpacity={0.18} strokeWidth={2} />
                <path d={`M${-w2 + 22},-324 Q${w2 * 0.2},-300 ${w2 * 0.85},-262`} stroke={cl.c} strokeWidth={15} fill="none" strokeLinecap="round" />
                <path d={`M${-w2 + 22},-324 Q${w2 * 0.2},-300 ${w2 * 0.85},-262`} stroke={INK} strokeOpacity={0.45} strokeWidth={2.4} fill="none" transform="translate(0 7)" />
                <path d={`M${-w2 + 22},-324 Q${w2 * 0.2},-300 ${w2 * 0.85},-262`} stroke={cl.border} strokeWidth={3.5} fill="none" transform="translate(0 -6)" />
              </g>}
              {L.gamcha && <g transform={`rotate(${sway * 0.6} ${w2} -320)`}><path d={`M${w2 - 26},-328 Q${w2 + 14},-326 ${w2 + 12},-292 L${w2 + 10},-196 L${w2 - 20},-200 Q${w2 - 8},-260 ${w2 - 26},-328Z`} fill={L.gamcha} stroke={INK} strokeWidth={3} /><path d={`M${w2 - 26},-328 Q${w2 + 14},-326 ${w2 + 12},-292 L${w2 + 10},-196 L${w2 - 20},-200Z`} fill="url(#p-check)" /></g>}
              {cl && !cl.over && L.top.kind === "kameez" && <g><path d={`M${-w2 + 4},-326 Q0,-286 ${w2 - 4},-326`} stroke={cl.c} strokeWidth={13} fill="none" strokeLinecap="round" /><path d={`M${w2 - 6},-322 Q${w2 + 8},-250 ${w2 - 6},-196`} stroke={cl.c} strokeWidth={14} fill="none" strokeLinecap="round" /><path d={`M${w2 - 6},-322 Q${w2 + 8},-250 ${w2 - 6},-196`} stroke={INK} strokeOpacity={0.3} strokeWidth={1.6} fill="none" transform="translate(5 0)" /></g>}
            </g>;
          })()}
        </g>}
        {/* ---- neck & head ---- */}
        <g transform={`translate(0 ${D}) rotate(${stoop * 0.8} 0 -215)`}>
          <path d={`M-14,-346 L-14,-318 Q0,-304 14,-318 L14,-346Z`} fill={`url(#${uid}-sk)`} stroke={INK} strokeWidth={3} />
          <path d={`M-14,-330 Q0,-316 14,-330 L14,-318 Q0,-304 -14,-318Z`} fill="#000" fillOpacity={0.18} />
        </g>
        <g transform={`translate(0 ${D}) rotate(${stoop * 0.9} 0 -215)`}>
          <g transform={`rotate(${headTilt} 0 -340) translate(${-yaw * 3 + (p.look ? lk[0] * 0.6 : 0)} ${noise(t / 26, 5) * 1.2 - (talk > 0.2 ? talk * 1.5 : 0)})`}>
            <g transform={`translate(0 -392) scale(${hs})`}>
              {/* back hair */}
              {L.hairStyle === "bun" && <g><circle cx={-24} cy={-62} r={23} fill={hairTop} stroke={INK} strokeWidth={3} /><circle cx={-30} cy={-68} r={8} fill="#fff" fillOpacity={0.15} /></g>}
              {(L.hairStyle === "bun" || L.hairStyle === "braid" || L.hairStyle === "pony" || L.hairStyle === "pigtail" || L.hairStyle === "bob") && <ellipse cx={0} cy={-6} rx={50} ry={56} fill={hairTop} stroke={INK} strokeWidth={3} />}
              {L.hairStyle === "bob" && <path d="M-52,-4 C-60,30 -50,52 -34,56 L-40,10Z M52,-4 C60,30 50,52 34,56 L40,10Z" fill={hairTop} stroke={INK} strokeWidth={3} />}
              {L.hairStyle === "pigtail" && <g>{[-1, 1].map((s) => <g key={s} transform={`rotate(${s * (14 + Math.sin(t * 0.1 + s) * 3 + (p.walk ? Math.sin((p.walk.dist / S) * 6.28) * 6 * mv : 0))} ${s * 44} -20)`}><path d={`M${s * 46},-18 C${s * 80},-10 ${s * 78},50 ${s * 62},74`} stroke={INK} strokeWidth={24} strokeLinecap="round" fill="none" /><path d={`M${s * 46},-18 C${s * 80},-10 ${s * 78},50 ${s * 62},74`} stroke={hairTop} strokeWidth={19} strokeLinecap="round" fill="none" /><circle cx={s * 48} cy={-12} r={8} fill={L.ribbon ?? "#d44"} stroke={INK} strokeWidth={2.4} /></g>)}</g>}
              {/* ears */}
              {[-1, 1].map((s) => <g key={s}><ellipse cx={s * 46} cy={4} rx={8} ry={11} fill={`url(#${uid}-sk)`} stroke={INK} strokeWidth={3} /><path d={`M${s * 45},-1 Q${s * 49},4 ${s * 45},10`} stroke={INK} strokeOpacity={0.4} strokeWidth={2} fill="none" /></g>)}
              {/* face */}
              <path d="M-47,-6 C-47,-40 -26,-54 0,-54 C26,-54 47,-40 47,-6 C47,30 24,55 0,55 C-24,55 -47,30 -47,-6Z" fill={faceFill} stroke={INK} strokeWidth={3.6} />
              <path d="M-47,2 C-44,32 -24,55 0,55 C-14,44 -34,34 -42,6Z" fill="#000" fillOpacity={0.1} />
              {L.beard && <g><path d="M-44,8 C-44,40 -22,58 0,58 C22,58 44,40 44,8 C40,24 26,36 14,38 C6,34 -6,34 -14,38 C-26,36 -40,24 -44,8Z" fill="#000" fillOpacity={0.22 + L.beard * 0.3} />{L.beard > 0.6 && <path d="M-44,8 C-44,40 -22,58 0,58 C22,58 44,40 44,8 C40,24 26,36 14,38 C6,34 -6,34 -14,38 C-26,36 -40,24 -44,8Z" fill={L.hair} fillOpacity={0.45} />}</g>}
              <g transform={`translate(${yawS} 0) scale(${fx} 1)`}>
                {/* blush */}
                <ellipse cx={-27} cy={18} rx={11} ry={7} fill="#e0636a" opacity={e.flush * 0.35} /><ellipse cx={27} cy={18} rx={11} ry={7} fill="#e0636a" opacity={e.flush * 0.35} />
                {/* eyes */}
                {[-1, 1].map((s) => {
                  const ex = s * 18, ey = -2; const cid = `${uid}-e${s > 0 ? "r" : "l"}`; const px = clamp(lk[0], -1, 1) * 4.2, py = clamp(lk[1], -1, 1) * 3;
                  return <g key={s}>
                    <clipPath id={cid}><ellipse cx={ex} cy={ey} rx={12} ry={eyeRy} /></clipPath>
                    <ellipse cx={ex} cy={ey} rx={12} ry={eyeRy} fill="#fbf6ee" />
                    <g clipPath={`url(#${cid})`}>
                      <circle cx={ex + px} cy={ey + py} r={7.2} fill={L.eyeC} /><circle cx={ex + px} cy={ey + py} r={3.6} fill="#0b0605" /><circle cx={ex + px + 2.4} cy={ey + py - 2.6} r={2.2} fill="#fff" />
                      <ellipse cx={ex} cy={ey - eyeRy} rx={13} ry={eyeRy * 0.35} fill="#000" fillOpacity={0.14} />
                    </g>
                    <path d={`M${ex - 12},${ey} Q${ex},${ey - eyeRy * 1.55} ${ex + 12},${ey}`} stroke={INK} strokeWidth={3.4} fill="none" strokeLinecap="round" />
                    {bl > 0.5 && <path d={`M${ex - 12},${ey} Q${ex},${ey + 3} ${ex + 12},${ey}`} stroke={INK} strokeWidth={2.6} fill="none" />}
                    {L.lash && <path d={`M${ex + s * 11},${ey - 1} l${s * 5},-4`} stroke={INK} strokeWidth={2.4} strokeLinecap="round" />}
                    {L.wrinkles ? <path d={`M${ex - 10},${ey + 11} Q${ex},${ey + 15} ${ex + 10},${ey + 11}`} stroke={INK} strokeOpacity={0.28} strokeWidth={1.8} fill="none" /> : null}
                    {e.tear > 0.3 && <g opacity={clamp(e.tear)}><ellipse cx={ex + s * 2} cy={ey + 13 + ((t * 0.5) % 14)} rx={2.6} ry={3.6} fill="#bfe3ff" stroke="#6aa0cc" strokeWidth={1} /><ellipse cx={ex} cy={ey + eyeRy + 1} rx={11} ry={2.4} fill="#bfe3ff" fillOpacity={0.6} /></g>}
                    <path d={brows(s)} stroke={L.hair === "#d8d6d2" || L.hair === "#8c8a88" || L.hair === "#9a9794" ? "#8e8c88" : L.hair} strokeWidth={L.brow} strokeLinecap="round" fill="none" />
                  </g>;
                })}
                {/* nose */}
                <path d={`M-2,2 Q${-4 * L.nose},${16 * L.nose} 0,${18 * L.nose} Q${6 * L.nose},${16 * L.nose} ${3 * L.nose},${9 * L.nose}`} fill="none" stroke={L.skinD} strokeWidth={3} strokeLinecap="round" />
                <ellipse cx={-1} cy={4} rx={2.4} ry={6} fill="#fff" fillOpacity={0.2} />
                {L.mustache && <path d={`M${-26},${24} Q${-12},${14} 0,${20} Q${12},${14} ${26},${24} Q${12},${22} 0,${26} Q${-12},${22} ${-26},${24}Z`} fill={L.hair} stroke={INK} strokeWidth={2} />}
                {/* mouth */}
                <g transform="translate(0 33)">
                  {open > 1.2 ? <g>
                    <path d={mouth.upper + mouth.low} fill="#5a1d1f" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
                    <clipPath id={`${uid}-mc`}><path d={mouth.upper + mouth.low} /></clipPath>
                    <g clipPath={`url(#${uid}-mc)`}><rect x={-mw} y={-3} width={mw * 2} height={Math.min(5, open * 0.5)} fill="#fff8ee" /><ellipse cx={0} cy={open + 3} rx={mw * 0.5} ry={Math.max(2, open * 0.4)} fill="#c8545a" /></g>
                  </g> : <path d={mouth.upper + mouth.low.replace(/Z$/, "")} fill="none" stroke={L.female ? "#8a2f3a" : INK} strokeWidth={3.4} strokeLinecap="round" />}
                  {e.curve > 0.6 && open < 1.2 && <g><path d={`M${-mw - 2},${cy - 3} q-3,3 0,6`} stroke={INK} strokeOpacity={0.4} strokeWidth={2} fill="none" /><path d={`M${mw + 2},${cy - 3} q3,3 0,6`} stroke={INK} strokeOpacity={0.4} strokeWidth={2} fill="none" /></g>}
                </g>
                {L.wrinkles ? <g stroke={INK} strokeOpacity={0.3} strokeWidth={1.8} fill="none" strokeLinecap="round"><path d="M-24,-38 Q0,-44 24,-38M-20,-32 Q0,-37 20,-32" /><path d="M-22,12 Q-28,28 -18,40M22,12 Q28,28 18,40" /><path d="M-8,48 Q0,51 8,48" /></g> : null}
                {L.specs && <g stroke={INK} strokeWidth={3} fill="#cfe8f0" fillOpacity={0.18}><circle cx={-18} cy={-2} r={16} /><circle cx={18} cy={-2} r={16} /><path d="M-2,-4 Q0,-8 2,-4M-34,-4 L-47,-8M34,-4 L47,-8" fill="none" /><path d="M-26,-12 L-14,-6" stroke="#fff" strokeOpacity={0.7} strokeWidth={2.2} /></g>}
              </g>
              {/* front hair */}
              {L.hairStyle !== "none" && <path d={frontHair} fill={hairTop} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />}
              {L.hairStyle !== "none" && L.hairStyle !== "sparse" && <path d="M-20,-52 Q-4,-60 14,-56" stroke="#fff" strokeOpacity={0.2} strokeWidth={5} fill="none" strokeLinecap="round" />}
              {L.female && L.hairStyle !== "bob" && L.hairStyle !== "pigtail" && <path d="M0,-64 Q-4,-50 -2,-40" stroke={INK} strokeOpacity={0.5} strokeWidth={2.2} fill="none" />}
              {(L.cap && showCap && !L.female) && <g><path d="M-42,-26 C-44,-70 44,-70 42,-26 Q0,-16 -42,-26Z" fill={L.cap} stroke={INK} strokeWidth={3.2} /><path d="M-42,-26 C-44,-70 44,-70 42,-26 Q0,-16 -42,-26Z" fill="url(#p-weave)" /><path d="M-38,-30 Q0,-20 38,-30" stroke="#000" strokeOpacity={0.2} strokeWidth={5} fill="none" /></g>}
              {/* saree end over head */}
              {headCover && cl && <g transform={`rotate(${sway * 0.5} 0 40)`}>
                <path fillRule="evenodd" d={`M-62,96 C-80,24 -76,-56 0,-76 C76,-56 80,24 62,96 Q0,64 -62,96Z M-40,-8 C-44,-40 -24,-54 0,-55 C24,-54 44,-40 40,-8 L38,42 Q0,76 -38,42Z`} fill={cl.c} stroke={INK} strokeWidth={3.4} />
                <path fillRule="evenodd" d={`M-62,96 C-80,24 -76,-56 0,-76 C76,-56 80,24 62,96 Q0,64 -62,96Z M-40,-8 C-44,-40 -24,-54 0,-55 C24,-54 44,-40 40,-8 L38,42 Q0,76 -38,42Z`} fill="url(#p-weave)" />
                <path fillRule="evenodd" d={`M-62,96 C-80,24 -76,-56 0,-76 C76,-56 80,24 62,96 Q0,64 -62,96Z M-40,-8 C-44,-40 -24,-54 0,-55 C24,-54 44,-40 40,-8 L38,42 Q0,76 -38,42Z`} fill={`url(#${uid}-shade)`} />
                <path d="M-40,-8 C-44,-40 -24,-54 0,-55 C24,-54 44,-40 40,-8" fill="none" stroke={cl.border} strokeWidth={4} />
                <path d="M-62,96 Q0,64 62,96" fill="none" stroke={cl.border} strokeWidth={6} />
                <path d="M-70,50 Q-60,70 -62,92M70,50 Q60,70 62,92" stroke="#000" strokeOpacity={0.2} strokeWidth={2} fill="none" />
              </g>}
              {L.cane === undefined && false}
            </g>
          </g>
        </g>
        {/* ---- arms & held props (front) ---- */}
        {!p.hideBody && <g>
          {Arm(-1, hpL, pose.L[0], pose.L[1])}
          {Arm(1, hpR, pose.R[0], pose.R[1])}
          {p.holdL && <g transform={holdT(hpL, -1)}>{p.holdL}</g>}
          {p.holdR && <g transform={holdT(hpR, 1)}>{p.holdR}</g>}
        </g>}
        {L.cane && !p.holdR && <g><path d={`M${hpR[0] + 6},${hpR[1] + armsY + 8} L${hpR[0] + 16},0`} stroke={INK} strokeWidth={9} strokeLinecap="round" /><path d={`M${hpR[0] + 6},${hpR[1] + armsY + 8} L${hpR[0] + 16},0`} stroke="#7a5230" strokeWidth={5} strokeLinecap="round" /></g>}
      </g>
    </g>
  );
  return body;
};
