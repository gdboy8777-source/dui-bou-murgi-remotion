import React from "react";
import {AbsoluteFill} from "remotion";
import {Defs} from "./art/Defs";
import {Actor} from "./art/Character";
import {W, H} from "./config";
const sc = (y: number, k = 0.92) => Math.pow(900 / y, 1.4) * k;
const row1: [string, string, string][] = [["dadi", "neutral", "fold"], ["jahanara", "soft", "hip"], ["salma", "happy", "chest"], ["jamal", "stern", "point"], ["kamal", "worried", "relax"], ["narrator", "happy", "wave"], ["doctor", "neutral", "fold"]];
const row2: [string, string, string][] = [["child", "happy", "stand"], ["teen", "soft", "hold"], ["child4", "sleepy", "stand"], ["neighbor", "surprised", "mouth"], ["shop", "happy", "hip"], ["jahanaraOld", "tender", "relax"], ["jamalOld", "sad", "slump"]];
/** character design sheet (front / expression / pose references) */
export const Sheet: React.FC = () => (
  <AbsoluteFill style={{background: "linear-gradient(#efe3cf,#d8c6a6)"}}>
    <Defs />
    <svg width={W} height={H}>
      <rect x={0} y={520} width={W} height={4} fill="#00000022" />
      {row1.map(([w, e, p], i) => <Actor key={w} who={w} x={150 + i * 270} y={500} sc={sc(500)} t={20 + i * 3} emo={e} pose={p} talk={i === 2 ? 0.8 : 0} cap={i === 3 || i === 4} />)}
      {row2.map(([w, e, p], i) => <Actor key={w} who={w} x={150 + i * 270} y={1030} sc={sc(1030)} t={20 + i * 5} emo={e} pose={p} talk={i === 0 ? 0.9 : 0} cap={i === 4 || i === 6} />)}
    </svg>
  </AbsoluteFill>
);
/** motion test: walk cycle phases, sitting, face turn, lie */
export const Sheet2: React.FC = () => (
  <AbsoluteFill style={{background: "linear-gradient(#e6d9c2,#cdb98f)"}}>
    <Defs />
    <svg width={W} height={H}>
      {[0, 1, 2, 3, 4, 5].map((i) => <Actor key={i} who={i % 2 ? "jahanara" : "jamal"} x={140 + i * 190} y={560} sc={sc(560, 0.8)} t={30} face={1} walk={{dist: i * 25, speed: 2}} emo="neutral" />)}
      {[0, 1, 2, 3].map((i) => <Actor key={i} who={["dadi", "child", "salma", "kamal"][i]} x={230 + i * 400} y={1020} sc={sc(1020, 0.95)} t={40} sit={1} face={i % 2 ? -1 : 1} pose="eat" emo={["tender", "happy", "sad", "worried"][i]} cap={i === 3} />)}
    </svg>
  </AbsoluteFill>
);
