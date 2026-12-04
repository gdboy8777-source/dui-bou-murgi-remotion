import React from "react";
import {INK, W, H} from "../config";
import {noise} from "../lib/motion";
import {BANGLA} from "../lib/font";
import {Mat} from "./Props";
export type Tod = "gold" | "noon" | "dusk" | "night" | "grey" | "hosp";
const SKY: Record<Tod, [string, string, string]> = {gold: ["#f6c27a", "#fbe0a8", "#f4a860"], noon: ["#7cc3ea", "#dff1fa", "#bfe3f4"], dusk: ["#4b4585", "#e88a62", "#f6b27a"], night: ["#0c1230", "#27345f", "#1a2348"], grey: ["#a5afb6", "#d9dddd", "#c3c9cc"], hosp: ["#222", "#333", "#444"]};
const Sky: React.FC<{tod: Tod; y?: number}> = ({tod, y = 800}) => {
  const [a, b, c] = SKY[tod];
  return <g><defs><linearGradient id={`sky-${tod}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="0.7" stopColor={b} /><stop offset="1" stopColor={c} /></linearGradient></defs><rect width={W} height={y} fill={`url(#sky-${tod})`} />
    {tod === "night" && Array.from({length: 46}).map((_, i) => <circle key={i} cx={(i * 397) % W} cy={(i * 131) % 380} r={1 + (i % 3) * 0.6} fill="#fff" opacity={0.5 + 0.4 * Math.sin(i * 3)} />)}
    {(tod === "gold" || tod === "dusk") && <circle cx={tod === "gold" ? 1500 : 400} cy={tod === "gold" ? 330 : 520} r={110} fill="#fff1c8" opacity={0.55} filter="url(#blur30)" />}
    {tod === "noon" && <g opacity={0.8}>{[[300, 160, 1], [1100, 110, 1.3], [1650, 220, 0.8]].map(([x, yy, s], i) => <g key={i} transform={`translate(${x} ${yy}) scale(${s})`}><ellipse cx={0} cy={0} rx={120} ry={30} fill="#fff" /><ellipse cx={-50} cy={-16} rx={60} ry={28} fill="#fff" /><ellipse cx={40} cy={-22} rx={70} ry={30} fill="#fff" /></g>)}</g>}
  </g>;
};
const Banana: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#fx-leaf)">
    <path d="M-12,0 L-9,-190 L9,-190 L12,0Z" fill="#7a8a4a" stroke={INK} strokeWidth={3} />
    {[-70, -40, -12, 14, 42, 68].map((a, i) => <g key={i} transform={`translate(0 -190) rotate(${a + noise(t / 40 + i, i) * 3})`}><path d="M0,0 Q60,-50 150,-30 Q70,-4 0,6Z" fill={i % 2 ? "#4f9a3a" : "#3f8a30"} stroke={INK} strokeWidth={2.6} transform={`rotate(${-20 + i * 2}) translate(0 ${i % 2 ? -4 : 0})`} /><path d="M6,-2 Q70,-32 140,-30" stroke="#a6d77a" strokeWidth={2} fill="none" transform={`rotate(${-20 + i * 2})`} /></g>)}
    <path d="M6,-150 q24,10 18,40 q-12,-8 -18,-4Z" fill="#6d3a4c" stroke={INK} strokeWidth={2.4} />
  </g>
);
const Bamboo: React.FC<{x: number; y: number; t: number; s?: number}> = ({x, y, t, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-24, -6, 14, 30].map((o, i) => <g key={i} transform={`rotate(${o * 0.25 + noise(t / 50 + i, i + 3) * 1.4} ${o} 0)`}><path d={`M${o},0 L${o + 4 * i - 6},-420`} stroke={INK} strokeWidth={13} /><path d={`M${o},0 L${o + 4 * i - 6},-420`} stroke={i % 2 ? "#8aa33b" : "#6f8f2f"} strokeWidth={9} strokeDasharray="60 4" />
      {[0.5, 0.7, 0.88].map((q, j) => <g key={j} transform={`translate(${o + (4 * i - 6) * q} ${-420 * q})`}>{[-1, 1].map((sd) => <path key={sd} d={`M0,0 Q${sd * 30},-14 ${sd * 70},${-6 + j * 8}`} stroke="#4c7a2a" strokeWidth={4} fill="none" />)}<ellipse cx={-34} cy={-10} rx={36} ry={7} fill="#5b9a35" opacity={0.85} transform="rotate(-18)" /><ellipse cx={34} cy={-10} rx={36} ry={7} fill="#4d8a2e" opacity={0.85} transform="rotate(18)" /></g>)}</g>)}
  </g>
);
const Palm: React.FC<{x: number; y: number; t: number; s?: number}> = ({x, y, t, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-10,0 Q-20,-200 6,-380 L18,-380 Q-2,-200 14,0Z" fill="#7b6a4a" stroke={INK} strokeWidth={3} filter="url(#fx-woodh)" />
    {[-80, -50, -20, 10, 40, 70, 100].map((a, i) => <path key={i} d="M12,-384 Q80,-420 160,-370 Q90,-390 12,-380Z" fill={i % 2 ? "#3f8a3a" : "#2f7a32"} stroke={INK} strokeWidth={2.4} transform={`rotate(${a + noise(t / 45 + i, i) * 3} 12 -384) scale(${i < 3 ? -1 : 1} 1)`} />)}
    <circle cx={8} cy={-376} r={9} fill="#6a8a3a" stroke={INK} strokeWidth={2} /><circle cx={22} cy={-370} r={9} fill="#6a8a3a" stroke={INK} strokeWidth={2} />
  </g>
);
const Ground: React.FC<{y: number; c1?: string; c2?: string}> = ({y, c1 = "#a98458", c2 = "#7c5b3b"}) => (
  <g><defs><linearGradient id={`gr-${y}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c1} /><stop offset="1" stopColor={c2} /></linearGradient></defs>
    <g filter="url(#fx-ground)"><rect x={-100} y={y} width={W + 200} height={H - y + 100} fill={`url(#gr-${y})`} /></g>
    <rect x={-100} y={y} width={W + 200} height={H - y + 100} fill="url(#p-mudcrack)" opacity={0.7} />
    <rect x={-100} y={y} width={W + 200} height={30} fill="url(#p-grass)" opacity={0.9} />
    <rect x={-100} y={y} width={W + 200} height={6} fill="#000" opacity={0.15} /></g>
);
const Tin: React.FC<{x: number; y: number; w: number; h: number; sk?: number}> = ({x, y, w, h, sk = 60}) => {
  const d = `M${x - 36},${y} L${x + w + 36},${y} L${x + w - sk},${y - h} L${x + sk},${y - h}Z`;
  return <g><g filter="url(#fx-rust)"><path d={d} fill="#8a8f94" stroke={INK} strokeWidth={4} strokeLinejoin="round" /></g><path d={d} fill="url(#p-tin)" /><path d={`M${x - 36},${y} L${x + w + 36},${y} L${x + w + 36},${y + 14} L${x - 36},${y + 14}Z`} fill="#4a3526" stroke={INK} strokeWidth={3} /><path d={`M${x - 36},${y + 14} L${x + w + 36},${y + 14} L${x + w + 36},${y + 60} L${x - 36},${y + 60}Z`} fill="#000" opacity={0.18} /></g>;
};
const Wall: React.FC<{x: number; y: number; w: number; h: number; c?: string; fx?: string}> = ({x, y, w, h, c = "#b98d62", fx = "fx-mud"}) => (
  <g><g filter={`url(#${fx})`}><rect x={x} y={y} width={w} height={h} fill={c} stroke={INK} strokeWidth={3.4} /></g><rect x={x} y={y} width={w} height={h} fill="url(#p-mudcrack)" opacity={0.55} /><rect x={x} y={y + h - 40} width={w} height={40} fill="#6d4a33" opacity={0.45} /></g>
);
const Post: React.FC<{x: number; y: number; h: number}> = ({x, y, h}) => <g><g filter="url(#fx-woodv)"><rect x={x - 11} y={y} width={22} height={h} fill="#7a5233" stroke={INK} strokeWidth={3.2} /></g><rect x={x - 11} y={y} width={7} height={h} fill="#fff" opacity={0.12} /></g>;
const Door: React.FC<{x: number; y: number; w: number; h: number; open?: number; closed?: boolean}> = ({x, y, w, h, open = 0, closed}) => (
  <g><rect x={x - 10} y={y - 10} width={w + 20} height={h + 10} fill="#5a3c25" stroke={INK} strokeWidth={3} />
    <rect x={x} y={y} width={w} height={h} fill="#150f0c" />
    {closed ? <g filter="url(#fx-woodv)"><rect x={x} y={y} width={w} height={h} fill="#8a5e3a" stroke={INK} strokeWidth={3} /><path d={`M${x + w / 2},${y} V${y + h}`} stroke={INK} strokeWidth={3} /><circle cx={x + w / 2 - 12} cy={y + h * 0.5} r={5} fill="#c9b04a" stroke={INK} strokeWidth={2} /></g>
      : <g><path d={`M${x},${y} L${x - w * 0.34 * open},${y + 10} L${x - w * 0.34 * open},${y + h - 6} L${x},${y + h}Z`} fill="#8a5e3a" stroke={INK} strokeWidth={3} /></g>}</g>
);
const WinBars: React.FC<{x: number; y: number; w: number; h: number; glow?: string}> = ({x, y, w, h, glow = "#ffd88a"}) => (
  <g><rect x={x - 9} y={y - 9} width={w + 18} height={h + 18} fill="#5a3c25" stroke={INK} strokeWidth={3} /><rect x={x} y={y} width={w} height={h} fill={glow} />
    {Array.from({length: Math.floor(w / 18)}).map((_, i) => <rect key={i} x={x + 8 + i * 18} y={y} width={5} height={h} fill="#2b2b2b" stroke={INK} strokeWidth={1} />)}</g>
);
const Smoke: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => <g>{[0, 1, 2, 3, 4].map((i) => { const k = ((t * 0.7 + i * 30) % 150) / 150; return <circle key={i} cx={x + Math.sin(t * 0.05 + i) * 18 + k * 40} cy={y - k * 170} r={14 + k * 34} fill="#e8e4e0" opacity={0.5 * (1 - k)} filter="url(#blur14)" />; })}</g>;
const Hens: React.FC<{t: number; pts: [number, number][]}> = ({t, pts}) => <g>{pts.map(([x, y], i) => { const pk = Math.max(0, Math.sin(t * 0.18 + i * 2)); return <g key={i} transform={`translate(${x + Math.sin(t / 60 + i) * 22} ${y}) scale(${i % 2 ? -0.42 : 0.42} 0.42)`}><g transform={`rotate(${pk * 22} 30 -10)`}><ellipse cx={0} cy={12} rx={36} ry={7} fill="#000" opacity={0.25} transform="translate(0 28)" /><g transform="translate(0 20)"><path d="M-30,18 L-34,34M-14,22 L-14,38" stroke="#d99a3a" strokeWidth={4} /><ellipse cx={0} cy={0} rx={38} ry={27} fill={i % 2 ? "#e8e0d2" : "#b5683b"} stroke={INK} strokeWidth={3.5} /><ellipse cx={32} cy={-18} rx={14} ry={13} fill={i % 2 ? "#e8e0d2" : "#b5683b"} stroke={INK} strokeWidth={3.5} /><path d="M26,-30 Q30,-42 34,-30 Q38,-40 40,-28Z" fill="#d6322c" stroke={INK} strokeWidth={2.4} /><path d="M44,-20 L56,-16 L44,-12Z" fill="#f0b53a" stroke={INK} strokeWidth={2} /><circle cx={36} cy={-21} r={2.6} fill="#111" /></g></g></g>; })}</g>;

/* ---------- Village courtyard (uthan) ---------- */
export const Yard: React.FC<{t: number; tod: Tod; rice?: boolean}> = ({t, tod, rice}) => (
  <g>
    <Sky tod={tod} />
    <g opacity={0.85} filter="url(#fx-leaf)"><path d={`M-50,640 Q200,520 420,600 Q640,520 900,610 Q1200,500 1500,600 Q1760,520 1990,620 L1990,780 L-50,780Z`} fill="#3d6b3a" /></g>
    <path d={`M-50,700 Q300,640 700,690 Q1200,640 1600,690 L1990,700 L1990,780 L-50,780Z`} fill="#2f5a2e" opacity={0.8} />
    <Palm x={1100} y={770} t={t} s={1.1} /><Palm x={1840} y={770} t={t} s={0.9} /><Bamboo x={1000} y={770} t={t} s={1} /><Bamboo x={20} y={760} t={t} s={0.85} />
    <Ground y={760} />
    {/* main house (left) */}
    <Wall x={70} y={380} w={900} h={380} c="#c19a6c" />
    <rect x={70} y={380} width={900} height={50} fill="#000" opacity={0.18} />
    <Tin x={70} y={380} w={900} h={150} />
    <Door x={180} y={400} w={110} h={360} closed /><Door x={420} y={400} w={110} h={360} open={0.7} /><WinBars x={620} y={470} w={110} h={130} /><Door x={800} y={400} w={110} h={360} open={0.5} />
    <rect x={60} y={744} width={920} height={26} fill="#6d4a33" stroke={INK} strokeWidth={3} /><rect x={40} y={760} width={960} height={18} fill="#8a8680" stroke={INK} strokeWidth={3} />
    {[110, 360, 600, 940].map((x) => <Post key={x} x={x} y={410} h={350} />)}
    {/* kitchen hut (right) */}
    <Wall x={1280} y={470} w={470} h={290} c="#a97e55" /><Tin x={1280} y={470} w={470} h={130} sk={80} />
    <Door x={1440} y={440} w={130} h={320} open={0.6} /><WinBars x={1625} y={560} w={80} h={90} glow="#ff9a3c" />
    <rect x={1700} y={300} width={30} height={90} fill="#8a8f94" stroke={INK} strokeWidth={3} /><Smoke x={1715} y={300} t={t} />
    {/* tubewell */}
    <g transform="translate(1150 770)"><ellipse cx={0} cy={4} rx={60} ry={13} fill="#8f8f88" stroke={INK} strokeWidth={3} /><rect x={-10} y={-150} width={20} height={150} fill="#375a8c" stroke={INK} strokeWidth={3} /><path d="M-8,-146 L-70,-130 L-72,-116 L-8,-126Z" fill="#2f4a73" stroke={INK} strokeWidth={3} /><circle cx={0} cy={-150} r={14} fill="#2f4a73" stroke={INK} strokeWidth={3} /><path d="M12,-40 q40,10 44,30" stroke="#375a8c" strokeWidth={9} fill="none" /></g>
    {/* bamboo fence */}
    <g>{Array.from({length: 24}).map((_, i) => <rect key={i} x={1000 + i * 40} y={700} width={9} height={70} fill="#b79a58" stroke={INK} strokeWidth={2} />)}<rect x={1000} y={720} width={960} height={7} fill="#8a6f3a" stroke={INK} strokeWidth={2} /><rect x={1000} y={748} width={960} height={7} fill="#8a6f3a" stroke={INK} strokeWidth={2} /></g>
    {rice && <g transform="translate(980 930)"><Mat x={-210} y={-30} w={420} h={90} /></g>}
    <Hens t={t} pts={[[1200, 900], [1330, 960], [560, 960]]} />
    <Banana x={1860} y={1000} s={1.3} t={t} />
  </g>
);

/* ---------- Kitchen (rannaghor) ---------- */
export const Kitchen: React.FC<{t: number; pots?: number}> = ({t, pots = 2}) => {
  const fl = 0.75 + 0.25 * noise(t * 0.7, 2);
  return (
    <g>
      <rect width={W} height={H} fill="#6b4b33" />
      <Wall x={0} y={0} w={W} h={800} c="#8c6544" />
      <defs><linearGradient id="soot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#120a06" stopOpacity={0.85} /><stop offset="0.6" stopColor="#120a06" stopOpacity={0} /></linearGradient></defs>
      <rect width={W} height={560} fill="url(#soot)" />
      <g transform="translate(0 0)">{Array.from({length: 11}).map((_, i) => <rect key={i} x={i * 180} y={0} width={14} height={120} fill="#3a281a" opacity={0.7} />)}<rect x={0} y={0} width={W} height={26} fill="#2a1c12" /></g>
      {/* window with light shaft */}
      <WinBars x={160} y={210} w={170} h={190} glow="#fff0c0" />
      <polygon points="160,210 330,210 820,860 330,860" fill="#fff3c8" opacity={0.2} style={{mixBlendMode: "screen"}} />
      {/* shelf (taak) */}
      <g transform="translate(1180 260)"><rect x={0} y={150} width={400} height={16} fill="#6a4529" stroke={INK} strokeWidth={3} filter="url(#fx-woodh)" /><rect x={0} y={0} width={400} height={16} fill="#6a4529" stroke={INK} strokeWidth={3} filter="url(#fx-woodh)" />
        {[30, 110, 190].map((x, i) => <ellipse key={i} cx={x + 30} cy={130} rx={44} ry={20} fill="#c8cbcd" stroke={INK} strokeWidth={3} />)}
        {[30, 90, 150, 220, 300].map((x, i) => <g key={i}><rect x={x} y={-52} width={34} height={52} rx={6} fill={["#d9d4c4", "#cdbf9a", "#e0c27a", "#c9a98a", "#cfd8d5"][i]} stroke={INK} strokeWidth={3} /><rect x={x + 3} y={-60} width={28} height={10} rx={3} fill="#8a8f94" stroke={INK} strokeWidth={2} /></g>)}
        {[260, 330].map((x, i) => <ellipse key={i} cx={x} cy={138} rx={22} ry={16} fill={i ? "#9a2f55" : "#b2542f"} stroke={INK} strokeWidth={3} />)}</g>
      <g transform="translate(1460 120)">{[0, 1, 2].map((i) => <ellipse key={i} cx={i * 70} cy={60 + (i % 2) * 30} rx={26} ry={34} fill="#b8bbbd" stroke={INK} strokeWidth={3} />)}<path d="M-30,0 L190,0" stroke="#2a1c12" strokeWidth={5} /></g>
      {/* floor */}
      <g filter="url(#fx-ground)"><rect x={0} y={780} width={W} height={300} fill="#8a6542" /></g><rect x={0} y={780} width={W} height={300} fill="url(#p-mudcrack)" opacity={0.6} /><rect x={0} y={778} width={W} height={10} fill="#000" opacity={0.25} />
      {/* clay stove (chula) */}
      <g transform="translate(900 790)">
        <path d="M-250,0 C-260,-90 -200,-150 -120,-165 L120,-165 C200,-150 260,-90 250,0Q0,20 -250,0Z" fill="#a8744c" stroke={INK} strokeWidth={4} filter="url(#fx-mud)" />
        <path d="M-250,0 C-260,-90 -200,-150 -120,-165 L-60,-165 C-150,-130 -190,-70 -180,-6Z" fill="#fff" opacity={0.12} />
        {[-110, 110].map((x, i) => <g key={i}><ellipse cx={x} cy={-118} rx={70} ry={24} fill="#2a190f" stroke={INK} strokeWidth={3} /><path d={`M${x - 52},-40 Q${x},-90 ${x + 52},-40 L${x + 52},0 L${x - 52},0Z`} fill="#150b06" stroke={INK} strokeWidth={3} /><ellipse cx={x} cy={-18} rx={44} ry={28} fill="#ff8a2a" opacity={fl} filter="url(#blurS)" /><path d={`M${x - 20},-8 Q${x - 10},-50 ${x + 2},-70 Q${x + 12},-46 ${x + 24},-8Z`} fill="#ffd25a" opacity={fl} /></g>)}
        <ellipse cx={0} cy={-18} rx={420} ry={90} fill="#ff8a2a" opacity={0.1 * fl} filter="url(#blur30)" />
      </g>
      <Smoke x={900} y={560} t={t} />
    </g>
  );
};

/* ---------- Veranda / interior room ---------- */
export const Veranda: React.FC<{t: number; tod: Tod; door?: boolean}> = ({t, tod, door = true}) => (
  <g>
    <Sky tod={tod} y={1080} />
    <Wall x={0} y={0} w={W} h={800} c="#cdb48a" fx="fx-plaster" />
    <rect x={0} y={560} width={W} height={240} fill="#7a5b3d" opacity={0.28} /><rect x={0} y={0} width={W} height={60} fill="#3b2a1d" />
    <Door x={1180} y={250} w={230} h={550} closed={door} open={0.7} />
    <path d="M1190,260 L1400,260" stroke="#fff" strokeOpacity={0.2} strokeWidth={4} />
    <WinBars x={300} y={300} w={200} h={220} glow={tod === "night" ? "#ffcf7a" : "#c9e3ee"} />
    <g transform="translate(700 150)"><rect x={0} y={0} width={190} height={130} fill="#efe6d0" stroke={INK} strokeWidth={3} /><text x={95} y={44} textAnchor="middle" fontFamily={BANGLA} fontWeight={700} fontSize={28} fill="#8a2f2f">ঈদ মোবারক</text><path d="M30,80 q65,-34 130,0" stroke="#3d7a4a" strokeWidth={5} fill="none" /><circle cx={95} cy={92} r={16} fill="#f2c24a" /></g>
    <g filter="url(#fx-ground)"><rect x={0} y={800} width={W} height={280} fill="#9a4d3a" /></g><rect x={0} y={800} width={W} height={280} fill="url(#p-hatch)" opacity={0.4} /><rect x={0} y={796} width={W} height={12} fill="#2b1a12" />
    <rect x={0} y={808} width={W} height={20} fill="#fff" opacity={0.08} />
    {[120, 700, 1560, 1840].map((x) => <Post key={x} x={x} y={60} h={745} />)}
  </g>
);
export const Room: React.FC<{t: number; tod: Tod; kind?: "old" | "plain"; clock?: boolean}> = ({t, tod, kind = "old"}) => (
  <g>
    <Wall x={0} y={0} w={W} h={820} c={kind === "old" ? "#b9c4a6" : "#e6dccb"} fx="fx-plaster" />
    <rect x={0} y={560} width={W} height={260} fill="#000" opacity={0.08} /><rect x={0} y={760} width={W} height={60} fill="#6b5b45" opacity={0.7} />
    <WinBars x={1380} y={230} w={230} h={270} glow={tod === "night" ? "#1b2447" : tod === "grey" ? "#c5ced4" : "#ffe7a8"} />
    {tod !== "night" && <polygon points="1380,500 1610,500 1250,900 700,900" fill="#fff3cf" opacity={0.16} style={{mixBlendMode: "screen"}} />}
    {kind === "old" ? <g>
      <g transform="translate(150 380)"><rect x={0} y={0} width={620} height={330} rx={10} fill="#6a4529" stroke={INK} strokeWidth={4} filter="url(#fx-woodh)" /><rect x={20} y={90} width={580} height={150} fill="#f2ede0" stroke={INK} strokeWidth={3} /><rect x={20} y={90} width={580} height={150} fill="url(#p-weave)" /><ellipse cx={80} cy={110} rx={58} ry={22} fill="#fff" stroke={INK} strokeWidth={3} /><path d="M20,170 H600" stroke="#c0504d" strokeWidth={8} /><rect x={0} y={-90} width={22} height={420} fill="#6a4529" stroke={INK} strokeWidth={3} filter="url(#fx-woodv)" /><rect x={598} y={-90} width={22} height={420} fill="#6a4529" stroke={INK} strokeWidth={3} filter="url(#fx-woodv)" /><rect x={0} y={330} width={22} height={80} fill="#4e3320" /><rect x={598} y={330} width={22} height={80} fill="#4e3320" /></g>
      <g transform="translate(900 560)"><rect x={0} y={0} width={230} height={150} rx={6} fill="#2f5d7a" stroke={INK} strokeWidth={4} /><path d="M0,40 H230M0,110 H230" stroke="#c9d3d9" strokeWidth={5} /><path d="M20,10 q95,-30 190,0" stroke="#f2c24a" strokeWidth={4} fill="none" /></g>
      <g transform="translate(1110 120)"><rect x={0} y={0} width={110} height={150} fill="#f3ecd7" stroke={INK} strokeWidth={3} /><rect x={8} y={8} width={94} height={34} fill="#d9a441" /><text x={55} y={34} textAnchor="middle" fontFamily={BANGLA} fontWeight={700} fontSize={20} fill="#6a1f1f">১৪৩১</text>{[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4].map((c) => <circle key={`${r}${c}`} cx={20 + c * 17} cy={62 + r * 20} r={3} fill="#444" />))}</g>
      <g transform="translate(1300 760)"><ellipse cx={0} cy={0} rx={22} ry={8} fill="#2a2a2a" /><path d="M-12,0 Q-14,-34 0,-44 Q14,-34 12,0Z" fill="#e8d28a" opacity={0.65} stroke={INK} strokeWidth={3} /><ellipse cx={0} cy={-18} rx={42} ry={30} fill="#ffcf6a" opacity={0.2 + 0.05 * noise(t, 4)} filter="url(#blur14)" /></g>
    </g> : <g>
      <g transform="translate(200 470)"><rect x={0} y={0} width={640} height={52} fill="#7a5233" stroke={INK} strokeWidth={4} filter="url(#fx-woodh)" /><rect x={40} y={52} width={30} height={260} fill="#6a4529" stroke={INK} strokeWidth={3} /><rect x={570} y={52} width={30} height={260} fill="#6a4529" stroke={INK} strokeWidth={3} /><ellipse cx={160} cy={-6} rx={50} ry={12} fill="#cde" stroke={INK} strokeWidth={3} /></g>
      <g transform="translate(980 220)"><circle cx={0} cy={0} r={62} fill="#f5f0e3" stroke={INK} strokeWidth={5} /><path d="M0,0 L0,-40" stroke={INK} strokeWidth={4} /><path d="M0,0 L28,10" stroke={INK} strokeWidth={4} /></g>
    </g>}
    <g filter="url(#fx-ground)"><rect x={0} y={820} width={W} height={260} fill={kind === "old" ? "#8f4b38" : "#c9b89a"} /></g><rect x={0} y={816} width={W} height={10} fill="#000" opacity={0.3} />
  </g>
);

/* ---------- Hospital ---------- */
export const Hospital: React.FC<{t: number; ward?: boolean; night?: boolean}> = ({t, ward, night}) => {
  const fl = 0.92 + 0.08 * Math.sin(t * 0.9) * (t % 97 < 3 ? 0.5 : 0.1);
  return (
    <g>
      <rect width={W} height={H} fill="#d9dfd7" />
      <g filter="url(#fx-paint)"><rect x={0} y={0} width={W} height={820} fill="#eef0e6" /><rect x={0} y={430} width={W} height={390} fill="#9cc3a4" /></g>
      <rect x={0} y={426} width={W} height={10} fill="#5f8f6c" /><rect x={0} y={0} width={W} height={90} fill="#c9cfc6" /><rect x={0} y={90} width={W} height={8} fill="#000" opacity={0.2} />
      {[260, 960, 1660].map((x) => <g key={x}><rect x={x - 130} y={104} width={260} height={16} rx={6} fill="#fff" stroke={INK} strokeWidth={3} opacity={fl} /><polygon points={`${x - 130},120 ${x + 130},120 ${x + 330},700 ${x - 330},700`} fill="#eef9ff" opacity={night ? 0.12 : 0.07} style={{mixBlendMode: "screen"}} /></g>)}
      <g transform="translate(960 190)"><g transform={`rotate(${Math.sin(t * 0.3) * 6})`}>{[0, 1, 2].map((i) => <ellipse key={i} cx={0} cy={0} rx={80} ry={9} fill="#e9e9e5" stroke={INK} strokeWidth={3} transform={`rotate(${i * 60})`} />)}</g><circle r={9} fill="#555" /></g>
      <g transform="translate(560 220)"><rect x={0} y={0} width={800} height={80} rx={8} fill="#1f6b8f" stroke={INK} strokeWidth={4} /><text x={400} y={56} textAnchor="middle" fontFamily={BANGLA} fontWeight={700} fontSize={50} fill="#fff">{ward ? "সদর হাসপাতাল · ওয়ার্ড" : "সদর হাসপাতাল"}</text></g>
      {!ward && <g><Door x={140} y={410} w={150} h={410} closed /><rect x={110} y={340} width={210} height={50} fill="#b3202a" stroke={INK} strokeWidth={3} /><text x={215} y={377} textAnchor="middle" fontFamily={BANGLA} fontWeight={700} fontSize={30} fill="#fff">জরুরি বিভাগ</text></g>}
      {ward && [0, 1].map((i) => <g key={i} transform={`translate(${200 + i * 820} 560)`}><rect x={0} y={0} width={500} height={14} fill="#fff" stroke={INK} strokeWidth={3} /><rect x={0} y={14} width={500} height={90} fill="#eef3f1" stroke={INK} strokeWidth={3} /><rect x={-4} y={-90} width={10} height={190} fill="#b8bfc3" stroke={INK} strokeWidth={3} /><rect x={494} y={-90} width={10} height={190} fill="#b8bfc3" stroke={INK} strokeWidth={3} /><rect x={0} y={104} width={10} height={80} fill="#9aa0a4" /><rect x={490} y={104} width={10} height={80} fill="#9aa0a4" /></g>)}
      <g filter="url(#fx-plaster)"><rect x={0} y={820} width={W} height={260} fill="url(#p-tile)" /></g><rect x={0} y={816} width={W} height={10} fill="#5c6b61" />
      {!ward && <g transform="translate(1250 700)"><rect x={0} y={0} width={420} height={18} rx={4} fill="#7b8a96" stroke={INK} strokeWidth={3} /><rect x={20} y={18} width={12} height={90} fill="#6a7580" /><rect x={388} y={18} width={12} height={90} fill="#6a7580" /><rect x={0} y={-80} width={420} height={70} rx={4} fill="#8a98a4" stroke={INK} strokeWidth={3} /></g>}
    </g>
  );
};

/* ---------- Bazaar ---------- */
export const Market: React.FC<{t: number}> = ({t}) => {
  const rx = ((t * 3.2) % 2600) - 300;
  return (
    <g>
      <Sky tod="noon" y={820} />
      <path d="M0,520 Q400,470 800,520 T1600,500 L1920,520 L1920,820 L0,820Z" fill="#4d7a45" opacity={0.7} filter="url(#fx-leaf)" />
      <Palm x={120} y={700} t={t} s={1.1} />
      {[[60, 360, 1], [760, 360, 1.1], [1500, 360, 1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><Tin x={0} y={0} w={420} h={90} sk={50} /><rect x={20} y={14} width={12} height={290} fill="#8a6f3a" stroke={INK} strokeWidth={3} /><rect x={388} y={14} width={12} height={290} fill="#8a6f3a" stroke={INK} strokeWidth={3} /><rect x={0} y={190} width={420} height={110} fill="#8a6540" stroke={INK} strokeWidth={4} filter="url(#fx-woodh)" /></g>)}
      <g transform="translate(820 330) scale(1.1)"><g transform="translate(60 80)"><rect x={0} y={0} width={300} height={60} fill="#fff4cf" stroke={INK} strokeWidth={4} /><text x={150} y={44} textAnchor="middle" fontFamily={BANGLA} fontWeight={700} fontSize={38} fill="#a31f1f">মুরগির দোকান</text></g></g>
      <g transform="translate(900 620)">{[0, 1].map((i) => <g key={i} transform={`translate(${i * 150} 0)`}><path d="M0,0 Q10,-110 75,-130 Q140,-110 150,0Z" fill="#d5b56d" stroke={INK} strokeWidth={4} /><path d="M0,0 Q10,-110 75,-130 Q140,-110 150,0Z" fill="url(#p-bera)" opacity={0.7} /><g transform="translate(40 -36)"><Hens t={t + i * 20} pts={[[20, 0], [70, 8]]} /></g></g>)}</g>
      <g transform={`translate(${rx} 790)`}><circle cx={0} cy={0} r={46} fill="none" stroke={INK} strokeWidth={9} /><circle cx={0} cy={0} r={46} fill="none" stroke="#bbb" strokeWidth={4} /><circle cx={190} cy={0} r={46} fill="none" stroke={INK} strokeWidth={9} /><circle cx={190} cy={0} r={46} fill="none" stroke="#bbb" strokeWidth={4} /><path d="M0,0 L70,-30 L190,0 L110,-70 L30,-70Z" fill="#c33" stroke={INK} strokeWidth={4} /><path d="M60,-60 Q130,-150 190,-60Z" fill="#e8b62c" stroke={INK} strokeWidth={4} /><rect x={50} y={-68} width={120} height={24} fill="#2f7a5a" stroke={INK} strokeWidth={3} /></g>
      <g filter="url(#fx-ground)"><rect x={0} y={800} width={W} height={280} fill="url(#p-brick)" /></g><rect x={0} y={800} width={W} height={280} fill="#000" opacity={0.1} /><rect x={0} y={796} width={W} height={10} fill="#4a3a2a" />
    </g>
  );
};

/* ---------- Village road ---------- */
export const Road: React.FC<{t: number; tod: Tod; split?: boolean}> = ({t, tod, split}) => (
  <g>
    <Sky tod={tod} />
    <path d="M-50,610 Q300,520 700,600 T1500,590 L2000,610 L2000,800 L-50,800Z" fill="#3f6e3c" opacity={0.85} filter="url(#fx-leaf)" />
    <g transform="translate(180 700) scale(0.55)"><Wall x={0} y={0} w={560} h={220} c="#b98d62" /><Tin x={0} y={0} w={560} h={110} /><Door x={220} y={50} w={100} h={170} open={0.6} /></g>
    <g transform={`translate(${split ? 1500 : 1120} 700) scale(0.55)`}><Wall x={0} y={0} w={520} h={220} c="#c19a6c" /><Tin x={0} y={0} w={520} h={110} /><Door x={200} y={50} w={100} h={170} closed /></g>
    <Banana x={760} y={800} s={0.9} t={t} /><Palm x={1000} y={800} t={t} s={1} /><Bamboo x={1750} y={800} t={t} s={0.9} /><Bamboo x={40} y={800} t={t} s={0.8} />
    <g filter="url(#fx-ground)"><path d="M-50,800 L2000,800 L2000,1100 L-50,1100Z" fill="#a98458" /></g><path d="M-50,860 Q600,820 1200,850 T2000,830 L2000,1100 L-50,1100Z" fill="#c9a572" opacity={0.6} filter="url(#fx-ground)" />
    <rect x={-50} y={800} width={2100} height={40} fill="url(#p-grass)" />
  </g>
);

/* ---------- Light & grade ---------- */
export const Light: React.FC<{tod: Tod; t: number; flash?: boolean; glow?: [number, number]}> = ({tod, t, flash, glow}) => (
  <g pointerEvents="none">
    <defs>
      <radialGradient id="vig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#1a0c06" stopOpacity={flash ? 0.7 : 0.5} /></radialGradient>
      <linearGradient id="goldL" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb54a" stopOpacity={0.3} /><stop offset="1" stopColor="#ff8a3a" stopOpacity={0.04} /></linearGradient>
    </defs>
    {tod === "gold" && <rect width={W} height={H} fill="url(#goldL)" style={{mixBlendMode: "soft-light"}} />}
    {tod === "gold" && <rect width={W} height={H} fill="#ffb347" opacity={0.08} />}
    {tod === "dusk" && <rect width={W} height={H} fill="#7a4a8a" opacity={0.22} style={{mixBlendMode: "multiply"}} />}
    {tod === "night" && <rect width={W} height={H} fill="#1f2c66" opacity={0.55} style={{mixBlendMode: "multiply"}} />}
    {tod === "grey" && <rect width={W} height={H} fill="#7d8a93" opacity={0.2} />}
    {tod === "hosp" && <rect width={W} height={H} fill="#bfe3dc" opacity={0.1} />}
    {flash && <rect width={W} height={H} fill="#c8a26a" opacity={0.2} />}
    {glow && <circle cx={glow[0]} cy={glow[1]} r={380} fill="#ffcf7a" opacity={(tod === "night" ? 0.28 : 0.12) + 0.03 * noise(t, 6)} style={{mixBlendMode: "screen"}} filter="url(#blur30)" />}
    <rect width={W} height={H} fill="url(#vig)" />
    <rect width={W} height={H} filter="url(#grain)" opacity={0.22} style={{mixBlendMode: "multiply"}} />
  </g>
);
