import React from "react";
import {Actor, P, PoseV, POSE} from "../art/Character";
import {Hen} from "../art/Props";
import {Hospital, Room} from "../art/Sets";
import {INK} from "../config";
import {Shot, Cam} from "../ui/Film";
import {A} from "../ui/kit";
import {LS, LE, WF} from "../lib/timeline";
export {LS, LE, WF};
export const S = (id: string, a: number, b: number, render: (t: number) => React.ReactNode, o: Partial<Shot> = {}): Shot => ({id, a, b, render, ...o});
export const eatP = (t: number, o: number) => P((t + o) % 52, [[0, "lap"], [6, "eat"], [26, "lap"]], 8);
export const sewP = (t: number): PoseV => ({...POSE.sew, R: [POSE.sew.R[0] + Math.sin(t * 0.5) * 7, POSE.sew.R[1] + Math.sin(t * 0.5) * 12]});
/** child (4 y/o) lying on a bed with blanket, head left. bx = foot position */
export const Bed4: React.FC<{t: number; fx: number; fy: number; sc?: number; tossing?: boolean; emo?: string}> = ({t, fx, fy, sc = 2.4, tossing, emo = "sleepy"}) => (
  <g>
    <g transform={tossing ? `rotate(${Math.sin(t * 0.2) * 1.5} ${fx} ${fy})` : undefined}><Actor who="child4" x={fx} y={fy} t={t} rot={-90} sc={sc} emo={emo} pose="stand" /></g>
    <g><path d={`M${fx - 250 * 0.5},${fy - 36} Q${fx - 100},${fy - 52} ${fx + 40},${fy - 40} L${fx + 46},${fy + 44} Q${fx - 100},${fy + 54} ${fx - 125},${fy + 40}Z`} fill="#6a8fb8" stroke={INK} strokeWidth={4} /><path d={`M${fx - 125},${fy - 36} Q${fx - 100},${fy - 52} ${fx + 40},${fy - 40} L${fx + 46},${fy + 44} Q${fx - 100},${fy + 54} ${fx - 125},${fy + 40}Z`} fill="url(#p-floral)" opacity={0.9} /></g>
  </g>
);
export const Drip: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}><rect x={-4} y={-420} width={8} height={420} fill="#aeb4b8" stroke={INK} strokeWidth={3} /><path d="M-50,-420 H50" stroke={INK} strokeWidth={8} /><rect x={-80} y={-4} width={160} height={10} fill="#8f969a" stroke={INK} strokeWidth={3} />
    <g transform="translate(24 -400)"><rect x={-14} y={0} width={28} height={50} rx={9} fill="#b3202a" stroke={INK} strokeWidth={3} /><path d="M0,50 Q10,160 60,260" stroke="#d9c9c9" strokeWidth={3} fill="none" /></g></g>
);
export const Counter: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => (
  <g><rect x={x} y={y} width={w} height={150} fill="#8a6540" stroke={INK} strokeWidth={4} filter="url(#fx-woodh)" /><rect x={x - 10} y={y - 14} width={w + 20} height={22} fill="#a9825a" stroke={INK} strokeWidth={4} /></g>
);
export const Pair: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => <g transform={`translate(${x} ${y})`}><Hen t={t} big /><g transform="translate(70 4)"><Hen t={t} big /></g></g>;
export const Cmp = (z0: number, z1: number, x0: number, y0: number, x1 = x0, y1 = y0): Cam => ({z: [z0, z1], cx: [x0, x1], cy: [y0, y1]});
export const Panel: React.FC<{x: number; w: number; vx: number; children: React.ReactNode}> = ({x, w, vx, children}) => (
  <svg x={x} y={0} width={w} height={1080} viewBox={`${vx} 0 ${w} 1080`} overflow="hidden">{children}</svg>
);
void A; void Hospital; void Room;
