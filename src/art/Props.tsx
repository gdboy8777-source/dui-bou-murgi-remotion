import React from "react";
import {INK} from "../config";
export const Hen: React.FC<{s?: number; big?: boolean; t?: number; rot?: number; flap?: number}> = ({s = 1, big, t = 0, rot = 0, flap = 0}) => {
  const k = (big ? 1 : 0.72) * s; const w = Math.sin(t * 0.7) * 6 * flap;
  return (
    <g transform={`translate(10 -6) rotate(${rot}) scale(${k})`}>
      <path d="M-30,18 L-34,34M-14,22 L-14,38" stroke="#d99a3a" strokeWidth={4} strokeLinecap="round" />
      <ellipse cx={0} cy={0} rx={38} ry={27} fill="#b5683b" stroke={INK} strokeWidth={3} />
      <ellipse cx={0} cy={0} rx={38} ry={27} fill="url(#p-hatch)" />
      <path d={`M-8,-4 Q10,${-26 + w} 30,-6 Q16,16 -8,8Z`} fill="#8a4524" stroke={INK} strokeWidth={2.4} />
      <path d="M-36,-6 Q-52,-24 -44,-34 Q-34,-22 -30,-14Z" fill="#6a321c" stroke={INK} strokeWidth={2.4} />
      <ellipse cx={32} cy={-20} rx={14} ry={13} fill="#c0743f" stroke={INK} strokeWidth={3} />
      <path d="M26,-32 Q30,-44 34,-32 Q38,-42 40,-30Z" fill="#d6322c" stroke={INK} strokeWidth={2} />
      <path d="M44,-22 L56,-18 L44,-14Z" fill="#f0b53a" stroke={INK} strokeWidth={2} />
      <path d="M40,-12 Q44,0 38,4 Q34,-4 38,-12Z" fill="#d6322c" />
      <circle cx={36} cy={-23} r={2.6} fill="#111" />
    </g>
  );
};
export const Hari: React.FC<{s?: number; lid?: boolean; t?: number; steam?: number; c?: string}> = ({s = 1, lid = true, t = 0, steam = 0, c = "#b9bcc0"}) => (
  <g transform={`scale(${s})`}>
    {steam > 0 && [0, 1, 2].map((i) => <ellipse key={i} cx={Math.sin(t * 0.08 + i * 2) * 10 + (i - 1) * 14} cy={-64 - ((t * 0.8 + i * 22) % 70)} rx={9 + i * 2} ry={13} fill="#fff" opacity={steam * (0.38 - (((t * 0.8 + i * 22) % 70) / 70) * 0.34)} filter="url(#blurS)" />)}
    <path d="M-46,-8 C-60,-40 -52,-62 -36,-66 L36,-66 C52,-62 60,-40 46,-8 Q0,6 -46,-8Z" fill={c} stroke={INK} strokeWidth={3.4} />
    <path d="M-46,-8 C-60,-40 -52,-62 -36,-66 L-20,-66 C-34,-56 -40,-30 -36,-6Z" fill="#fff" fillOpacity={0.4} />
    <path d="M30,-62 C52,-58 60,-40 46,-8 Q56,-30 40,-58Z" fill="#000" fillOpacity={0.2} />
    <ellipse cx={0} cy={-66} rx={38} ry={7} fill={lid ? "#a5a8ad" : "#4a2c1a"} stroke={INK} strokeWidth={3} />
    {lid && <ellipse cx={0} cy={-72} rx={30} ry={5} fill="#c8cacd" stroke={INK} strokeWidth={2.4} />}
    {lid && <circle cx={0} cy={-80} r={5} fill="#888" stroke={INK} strokeWidth={2} />}
    {!lid && <ellipse cx={0} cy={-66} rx={30} ry={4.5} fill="#b5481f" />}
    <ellipse cx={-52} cy={-42} rx={7} ry={5} fill="none" stroke={INK} strokeWidth={3} /><ellipse cx={52} cy={-42} rx={7} ry={5} fill="none" stroke={INK} strokeWidth={3} />
  </g>
);
export const Plate: React.FC<{pieces?: number[]; s?: number}> = ({pieces = [1], s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={0} rx={52} ry={16} fill="#cfd3d6" stroke={INK} strokeWidth={3} />
    <ellipse cx={0} cy={-1} rx={40} ry={11} fill="#e8ebee" />
    <path d="M-30,-2 Q-24,-24 0,-26 Q24,-24 30,-2 Q0,6 -30,-2Z" fill="#fbf8ee" stroke="#b8b09a" strokeWidth={1.6} />
    {pieces.map((p, i) => <g key={i} transform={`translate(${14 + i * 20 - pieces.length * 8} ${-6 + i * 2})`}><ellipse cx={0} cy={0} rx={13 * p} ry={8 * p} fill="#a8481e" stroke={INK} strokeWidth={2.4} /><ellipse cx={-3} cy={-2} rx={6 * p} ry={3 * p} fill="#e08a3e" fillOpacity={0.6} /></g>)}
  </g>
);
export const Dala: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={0} rx={70} ry={22} fill="#c7a15d" stroke={INK} strokeWidth={3.4} />
    <ellipse cx={0} cy={-3} rx={62} ry={17} fill="#f1ead7" />
    <ellipse cx={0} cy={-3} rx={62} ry={17} fill="url(#p-weave)" />
    {Array.from({length: 22}).map((_, i) => <ellipse key={i} cx={Math.cos(i * 2.4) * (10 + (i * 2.3) % 46)} cy={-3 + Math.sin(i * 2.4) * (4 + (i * 1.3) % 11)} rx={2.6} ry={1.1} fill="#d8cdb0" />)}
  </g>
);
export const Khata: React.FC<{s?: number; lines?: number}> = ({s = 1, lines = 4}) => (
  <g transform={`scale(${s})`}>
    <path d="M-34,-8 L34,-12 L38,36 L-30,42Z" fill="#7d2b2b" stroke={INK} strokeWidth={3} />
    <path d="M-30,-6 L30,-9 L33,32 L-26,37Z" fill="#f4ecd6" stroke={INK} strokeWidth={1.8} />
    {Array.from({length: lines}).map((_, i) => <path key={i} d={`M${-22},${2 + i * 7} L${16 - (i % 3) * 5},${0 + i * 7}`} stroke="#3b3b6a" strokeWidth={1.8} strokeLinecap="round" />)}
  </g>
);
export const Pen: React.FC = () => <g transform="rotate(25)"><rect x={-2} y={-4} width={4} height={28} rx={2} fill="#1d4f91" stroke={INK} strokeWidth={1.6} /></g>;
export const Shirt: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M-36,-30 L-18,-38 Q0,-26 18,-38 L36,-30 L50,2 L32,10 L26,-6 L28,40 L-28,40 L-26,-6 L-32,10 L-50,2Z" fill="#f4f1ea" stroke={INK} strokeWidth={3} />
    <path d="M-18,-38 Q0,-26 18,-38 L10,-30 Q0,-20 -10,-30Z" fill="#dcd8cf" stroke={INK} strokeWidth={2} />
    <path d="M-18,-38 Q0,-26 18,-38 L36,-30 L50,2 L32,10 L26,-6 L28,40 L-28,40 L-26,-6 L-32,10 L-50,2 L-36,-30Z" fill="url(#p-weave)" />
    <circle cx={0} cy={-6} r={3.4} fill="#fff" stroke={INK} strokeWidth={1.6} /><circle cx={0} cy={10} r={3.4} fill="#fff" stroke={INK} strokeWidth={1.6} />
  </g>
);
export const Phone: React.FC<{glow?: number}> = ({glow = 1}) => (
  <g transform="rotate(-8)"><rect x={-9} y={-26} width={18} height={34} rx={4} fill="#1a1c22" stroke={INK} strokeWidth={2.4} /><rect x={-6.5} y={-22} width={13} height={24} rx={2} fill="#8fd0ff" opacity={0.5 + 0.4 * glow} /></g>
);
export const BloodBag: React.FC = () => (
  <g><rect x={-14} y={-30} width={28} height={40} rx={8} fill="#b3202a" stroke={INK} strokeWidth={2.6} /><rect x={-9} y={-24} width={8} height={26} rx={4} fill="#fff" fillOpacity={0.3} /><path d="M0,10 Q0,40 -12,70" stroke="#d9c9c9" strokeWidth={2.4} fill="none" /></g>
);
export const Mat: React.FC<{x: number; y: number; w: number; h: number}> = ({x, y, w, h}) => (
  <g><path d={`M${x},${y + h} L${x + 40},${y} L${x + w - 40},${y} L${x + w},${y + h}Z`} fill="#d9b25a" stroke={INK} strokeWidth={3} /><path d={`M${x},${y + h} L${x + 40},${y} L${x + w - 40},${y} L${x + w},${y + h}Z`} fill="url(#p-mat)" />
    <path d={`M${x + 18},${y + h - 8} L${x + 52},${y + 8} L${x + w - 52},${y + 8} L${x + w - 18},${y + h - 8}Z`} fill="none" stroke="#b5382a" strokeWidth={4} strokeOpacity={0.8} /></g>
);
