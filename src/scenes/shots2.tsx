import React from "react";
import {Hari, Hen, Phone, Mat} from "../art/Props";
import {Yard, Kitchen, Veranda, Room, Hospital, Road, Market} from "../art/Sets";
import {E, Actor} from "../art/Character";
import {A, Mv, Caption, pulse, cam, Fade} from "../ui/kit";
import {prog, lerp, clamp} from "../lib/motion";
import {S, LS, LE, WF, Bed4, Drip, Counter, Pair, Panel} from "./kit2";
import {TOTAL_FRAMES} from "../lib/timeline";
import type {Shot} from "../ui/Film";
const mid = (a: number, b: number, f = 0.5) => Math.round(lerp(a, b, f));
const fadeAfter = (t: number, t0: number) => 1 - clamp(prog(t, t0, t0 + 10));
const talkF = (t: number, on: boolean, k = 0.5) => (on ? k * Math.abs(Math.sin(t * 0.37)) : 0);
export const shots2: Shot[] = [
  /* ---- flashback: four years earlier ---- */
  S("s34", LS(100), LS(102), (t) => <g><Room t={t} tod="night" /><Bed4 t={t} fx={700} fy={585} />
    {A("salma", 930, 960, t, {sit: 1, face: -1, pose: "lap", emo: "tender", look: [-0.8, 0.5]})}
    <Caption t={t} t0={WF(101, "চার") - 8} t1={LS(102) + 6} text="চার বছর আগে" y={190} size={92} /></g>, {tod: "night", flash: true, glow: [1300, 740], cam: cam(1.0, 1.3, 960, 640, 800, 660), tr: "fade"}),
  S("s35", LS(102), LS(103), (t) => <g><Veranda t={t} tod="dusk" door={false} />{A("salma", 900, 960, t, {sit: 1, face: 1, pose: "lap", emo: "soft", talk: talkF(t, t > LS(102) + 10, 0.4), look: [0.6, 0.3]})}{A("narrator", 1250, 960, t, {sit: 1, face: -1, pose: "lap", emo: "tender", look: [-0.7, 0.2]})}</g>, {tod: "dusk", cam: cam(1.2, 1.5, 1050, 700, 1070, 740), tr: "fade"}),
  S("s36", LS(103), LS(105), (t) => <g><Room t={t} tod="night" /><Bed4 t={t} fx={700} fy={585} tossing emo={t > LS(104) ? "cry" : "hurt"} />
    {A("salma", 340, 810, t, {face: 1, pose: "reach", emo: "worried", look: [0.8, 0.4]})}</g>, {tod: "night", flash: true, glow: [1300, 740], cam: cam(1.15, 1.6, 700, 620, 520, 640), tr: "fade"}),
  S("s37", LS(105), LS(106), (t) => { const a = LS(105); const w = [[a - 6, 1900], [a + 150, 820]] as [number, number][];
    return <g><Hospital t={t} night />
      {A("doctor", 380, 880, t, {face: 1, pose: t > WF(105, "ডাক্তার") + 20 ? "point" : "fold", emo: "worried", talk: talkF(t, t > WF(105, "ডাক্তার"), 0.55)})}
      {Mv("salma", t, w, 930, -1, {pose: "cradle", emo: "cry", look: [0, 0.8]})}
      {(() => { const k = t < a + 150 ? w[0][1] + (w[1][1] - w[0][1]) * Math.min(1, Math.max(0, (t - w[0][0]) / (w[1][0] - w[0][0]))) : w[1][1]; return <Actor who="child4" x={k + 70} y={745} t={t} rot={-90} sc={2.4} emo="sleepy" pose="stand" />; })()}</g>; }, {tod: "hosp", flash: true, cam: cam(1.05, 1.3, 1000, 640, 800, 660), tr: "fade"}),
  S("s38", LS(106), LS(109), (t) => <g><Hospital t={t} night />
    {A("salma", 1450, 700, t, {sc: 1.8, sit: 1, face: -1, pose: "lap", emo: E(t, [[0, "worried"], [LS(108), "cry"]]), look: [-0.4, 0.8]})}
    {A("doctor", 900, 880, t, {face: 1, pose: "hip", emo: E(t, [[0, "worried"], [WF(108, "উপযুক্ত"), "sad"]]), talk: talkF(t, t < LS(108) + 80, 0.5), look: [0.8, 0.2]})}</g>, {tod: "hosp", flash: true, cam: cam(1.1, 1.4, 1100, 640, 1200, 660)}),
  S("s39", LS(109), LS(110), (t) => <g><Road t={t} tod="night" />{Mv("man", t, [[LS(109) - 2, 120], [LS(110) + 4, 1560]], 880, 1, {pose: "stand", emo: "worried"})}</g>, {tod: "night", flash: true, cam: cam(1.1, 1.1, 500, 640, 1300, 640)}),
  S("s40", LS(110), LS(112), (t) => <g><Hospital t={t} night />
    {A("salma", 1480, 700, t, {sc: 1.8, sit: 1, face: -1, pose: "lap", emo: t > LS(111) - 30 ? "surprised" : "cry", look: [-0.9, 0.2]})}
    {A("doctor", 330, 880, t, {face: 1, pose: "fold", emo: "neutral"})}
    {Mv("jahanara", t, [[LS(110) + 4, 1900], [LS(112) - 4, 520]], 940, -1, {pose: "stand", emo: "stern", look: [-0.5, 0]})}</g>, {tod: "hosp", flash: true, cam: cam(1.1, 1.15, 1500, 700, 700, 700)}),
  S("s41", LS(112), LS(114), (t) => <g><Hospital t={t} night />
    {A("doctor", 560, 900, t, {face: 1, pose: t > LS(113) + 60 ? "open" : "fold", emo: E(t, [[0, "worried"], [LS(113) + 30, "happy"]]), look: [0.5, 0]})}
    {A("jahanara", 960, 900, t, {face: -1, pose: t < LS(112) + 90 ? "point" : "fold", emo: E(t, [[0, "stern"], [LS(113), "soft"]]), look: [-0.6, 0.1]})}</g>, {tod: "hosp", flash: true, cam: cam(1.3, 1.5, 760, 700, 760, 720)}),
  S("s42", LS(114), LS(116), (t) => <g><Hospital t={t} ward night /><Bed4 t={t} fx={1480} fy={600} sc={2.2} /><Drip x={900} y={850} />
    {A("jahanara", 860, 880, t, {sit: 1, face: 1, pose: "open", emo: E(t, [[0, "tired"], [LS(115), "tender"]]), look: [0.9, 0.2]})}</g>, {tod: "hosp", flash: true, cam: cam(1.1, 1.5, 1100, 640, 1050, 700)}),
  S("s43", LS(116), LS(122), (t) => <g><Hospital t={t} night />
    {A("salma", 700, 930, t, {face: 1, pose: "fold", emo: E(t, [[0, "tired"], [LS(118) - 6, "cry"], [LS(121), "cry"]]), look: [0.5, 0.3]})}
    {A("jahanara", 1150, 930, t, {face: -1, pose: "relax", emo: E(t, [[0, "tired"], [LS(119), "tender"], [LS(120), "soft"]]), look: [-0.5, 0.2]})}</g>, {tod: "hosp", flash: true, cam: cam(1.1, 1.5, 920, 720, 920, 720), tr: "fade"}),
  S("s44", LS(122), LS(124), (t) => <g><Hospital t={t} ward night /><Bed4 t={t} fx={1480} fy={600} sc={2.2} /><Drip x={800} y={850} />
    {A("jahanara", 1070, 830, t, {face: 1, pose: "reach", emo: "tender", look: [0.8, 0.5]})}</g>, {tod: "hosp", flash: true, cam: cam(1.3, 1.7, 1200, 680, 1200, 700)}),
  S("s45", LS(124), LS(129), (t) => <g><Hospital t={t} night />
    {A("salma", 700, 950, t, {face: 1, pose: "fold", emo: E(t, [[0, "worried"], [LS(126), "surprised"], [LS(128), "sad"]]), look: [0.5, 0.2]})}
    {A("jahanara", 1150, 950, t, {face: -1, pose: "relax", emo: E(t, [[0, "tender"], [LS(128), "stern"]]), look: [-0.5, 0.2]})}</g>, {tod: "hosp", flash: true, cam: cam(1.4, 1.75, 920, 740, 920, 720)}),
  S("s46", LS(129), LS(130), (t) => <g><Hospital t={t} night />{A("salma", 920, 980, t, {face: 1, pose: "chest", emo: "sad", look: [0, 0.3]})}</g>, {tod: "hosp", flash: true, cam: cam(1.7, 1.9, 920, 760, 920, 760)}),
  /* ---- why mother stayed silent ---- */
  S("s47", LS(130), LS(131), (t) => <g><Kitchen t={t} />
    {A("dadi", 1300, 930, t, {face: -1, pose: "point", emo: "angry"})}{A("jahanara", 760, 930, t, {face: 1, pose: "fold", emo: "hurt", look: [0.3, 0.7]})}{A("salma", 260, 950, t, {face: 1, pose: "fold", emo: "worried", look: [0.8, 0.3]})}</g>, {glow: [900, 740], cam: cam(1.0, 1.45, 960, 620, 420, 700), tr: "fade"}),
  S("s48", LS(131), LS(133), (t) => <g><Veranda t={t} tod="dusk" />{A("salma", 960, 990, t, {face: 1, pose: "chest", emo: "worried", look: [Math.sin(t * 0.07) * 0.9, 0.3], yaw: Math.sin(t * 0.05) * 0.3})}</g>, {tod: "dusk", cam: cam(1.45, 1.8, 960, 760, 960, 780)}),
  S("s49", LS(133), LS(136), (t) => <g><Yard t={t} tod="grey" />
    {A("dadi", 480, 820, t, {face: 1, pose: t % 40 < 20 ? "point" : "hip", emo: "angry", talk: talkF(t, true, 0.6), sc: 0.9})}{A("kamal", 720, 830, t, {face: -1, pose: t % 36 < 18 ? "shrug" : "hip", emo: "angry", talk: talkF(t + 9, true, 0.6), sc: 0.9, cap: true})}
    {A("salma", 1420, 960, t, {face: -1, pose: "fold", emo: "worried", look: [-0.9, 0.1]})}</g>, {tod: "grey", cam: cam(1.15, 1.45, 1000, 740, 1300, 760)}),
  S("s50", LS(136), LS(137), (t) => <g><Yard t={t} tod="gold" />
    {A("jahanara", 880, 930, t, {sit: 1, face: 1, pose: "pat", emo: "tender", look: [0.8, 0.4]})}{A("teen", 1020, 940, t, {sit: 1, face: -1, pose: "lap", emo: "happy", look: [-0.7, -0.3]})}
    {A("salma", 1510, 810, t, {face: -1, pose: "fold", emo: "sad", look: [-0.9, 0.2]})}</g>, {cam: cam(1.1, 1.35, 1050, 700, 1180, 720), tr: "fade"}),
  /* ---- grandmother is gone; the house divides ---- */
  S("s51", LS(137), LS(139), (t) => <g><Room t={t} tod="grey" />
    <g transform="translate(1000 700)"><path d="M-20,0 L60,-120 L70,-110 L-5,5Z" fill="#7a5230" stroke="#2a1a14" strokeWidth={4} /></g>
    {A("jamal", 1050, 950, t, {face: -1, pose: "fold", emo: "sad", look: [-0.9, 0.5], cap: true})}{A("kamal", 1300, 950, t, {face: -1, pose: "fold", emo: "sad", look: [-0.9, 0.5], cap: true})}</g>, {tod: "grey", cam: cam(1.1, 1.4, 900, 700, 800, 720)}),
  S("s52", LS(139), LS(141), (t) => { const a = LS(139);
    return <g><Road t={t} tod="gold" split />
      {Mv("jamal", t, [[a + 8, 1000], [LS(141), 330]], 880, -1, {pose: "hold", emo: "tired", cap: true, holdR: <g transform="translate(0 20)"><Hari s={0.7} t={t} /></g>})}
      {Mv("jahanara", t, [[a + 20, 1130], [LS(141), 470]], 900, -1, {pose: "hold", emo: "tired", holdR: <g transform="translate(0 20)"><Hari s={0.55} t={t} /></g>})}
      {A("kamal", 1480, 880, t, {face: -1, pose: "relax", emo: "sad", cap: true, look: [-0.9, 0]})}{A("salma", 1640, 900, t, {face: -1, pose: "fold", emo: "sad", look: [-0.9, 0]})}</g>; }, {cam: cam(1.1, 1.2, 1200, 700, 800, 700), tr: "fade"}),
  S("s53", LS(141), LS(148), (t) => <g><Road t={t} tod="gold" />
    {Mv("teen", t, [[LS(141) + 6, 1750], [LS(143) - 10, 1150]], 910, -1, {pose: "stand", emo: E(t, [[0, "soft"], [WF(144, "ভালো"), "happy"], [LS(146), "happy"]]), look: [-0.6, 0.1]})}
    {A("jahanara", 1000, 905, t, {face: 1, pose: t > LS(147) ? "reach" : "relax", emo: E(t, [[0, "soft"], [LS(145), "stern"], [LS(146), "tender"]]), look: [0.6, 0.2]})}</g>, {cam: cam(1.2, 1.55, 1100, 720, 1080, 740)}),
  /* ---- mother and I, years later ---- */
  S("s54", LS(148), LS(152), (t) => <g><Veranda t={t} tod="dusk" door={false} /><Mat x={420} y={900} w={1150} h={150} />
    {A("narrator", 820, 990, t, {sit: 1, face: 1, pose: "lap", emo: E(t, [[0, "neutral"], [LS(149), "worried"]]), look: [0.5, 0.2]})}
    {A("salma", 1230, 990, t, {sit: 1, face: -1, pose: "lap", emo: E(t, [[0, "tired"], [LS(150), "sad"]]), look: [t > LS(151) + 40 ? -1 : -0.4, 0.2], yaw: t > LS(151) + 40 ? -0.5 : 0.1})}</g>, {tod: "dusk", cam: cam(1.1, 1.4, 1000, 700, 1000, 740), tr: "fade"}),
  S("s55", LS(152), LS(158), (t) => <g><Veranda t={t} tod="dusk" door={false} /><Mat x={420} y={900} w={1150} h={150} />
    {A("narrator", 780, 990, t, {sit: 1, face: 1, pose: "lap", emo: E(t, [[0, "worried"], [LS(155), "worried"], [LS(158) - 30, "sad"]]), look: [0.5, 0.2]})}
    {A("salma", 1260, 990, t, {sit: 1, face: -1, pose: "lap", emo: E(t, [[0, "sad"], [LS(154), "hurt"], [LS(157), "cry"]]), look: [t < LS(154) - 20 ? -1 : -0.4, 0.3], yaw: t < LS(154) - 20 ? -0.5 : 0.1})}</g>, {tod: "dusk", cam: cam(1.4, 1.65, 1150, 760, 1180, 780)}),
  S("s56", LS(158), LS(163), (t) => <g><Veranda t={t} tod="dusk" door={false} /><Mat x={420} y={900} w={1150} h={150} />
    {A("narrator", 780, 990, t, {sit: 1, face: 1, pose: "lap", emo: E(t, [[0, "worried"], [LS(162), "worried"]]), look: [0.5, 0.2]})}
    {A("salma", 1260, 990, t, {sit: 1, face: -1, pose: "lap", emo: E(t, [[0, "sad"], [LS(161), "hurt"]]), look: [-0.3, 0.7]})}</g>, {tod: "dusk", cam: cam(1.4, 1.7, 1000, 760, 1200, 780)}),
  S("s57", LS(163), LS(166), (t) => <g><Veranda t={t} tod="dusk" door={false} /><Mat x={420} y={900} w={1150} h={150} />
    {A("narrator", 780, 990, t, {sit: 1, face: 1, pose: "lap", emo: "sad", look: [0.6, 0.4]})}
    {A("salma", 1260, 990, t, {sit: 1, face: -1, pose: "lap", emo: E(t, [[0, "sad"], [LS(165), "tired"]]), look: [-0.2, t > LS(165) ? 0.9 : 0.3]})}</g>, {tod: "dusk", cam: cam(1.7, 1.15, 1250, 780, 1000, 640)}),
  /* ---- present day ---- */
  S("s58", LS(166), LS(167), (t) => <g><Yard t={t} tod="gold" />
    {A("jamalOld", 330, 820, t, {sit: 1, face: 1, pose: "lap", emo: "tired", look: [0.6, 0.4], cap: true})}
    {Mv("jahanaraOld", t, [[LS(166) + 6, 1500], [LS(167) - 4, 900]], 890, -1, {pose: "relax", emo: "tender", look: [-0.4, 0.4]})}</g>, {cam: cam(1.1, 1.3, 1200, 700, 800, 720), tr: "fade"}),
  S("s59", LS(167), LS(169), (t) => <g><Market t={t} />{A("shop", 1000, 770, t, {face: -1, pose: "hip", emo: "soft", look: [-0.6, 0.2], cap: true})}<Counter x={760} y={620} w={460} />
    {Mv("narrator", t, [[LS(167) + 2, 150], [LS(169) - 8, 760]], 940, 1, {pose: "stand", emo: "soft", look: [0.5, 0.1]})}</g>, {cam: cam(1.1, 1.35, 700, 640, 860, 680), tr: "fade"}),
  S("s60", LS(169), LS(172), (t) => <g><Market t={t} />
    {A("shop", 1000, 770, t, {face: -1, pose: "hold", emo: E(t, [[0, "soft"], [LS(170), "happy"], [LS(171), "surprised"]]), holdR: <g transform="translate(-10 4)"><Hen big t={t} /></g>, holdL: <g transform="translate(14 8)"><Hen t={t} /></g>, look: [-0.8, 0], cap: true})}<Counter x={760} y={620} w={460} />
    {A("narrator", 740, 940, t, {face: 1, pose: "relax", emo: E(t, [[0, "neutral"], [LS(171) + 40, "soft"]]), look: [0.8, 0], yaw: 0.3})}</g>, {cam: cam(1.4, 1.6, 880, 700, 880, 700)}),
  S("s61", LS(172), LS(175), (t) => { const a = LS(172), tr = WF(174, "পাঠাইলাম") + 20;
    return <g><Road t={t} tod="gold" split />
      {A("man", 560, 880, t, {face: 1, pose: "stand", emo: "neutral", opacity: 1, ...(t > tr ? {} : {})})}
      {Mv("narrator", t, [[a + 4, 1750], [mid(a, LS(175), 0.55), 980]], 910, -1, {pose: "hold", emo: "soft", holdL: t < tr ? <g transform="translate(-10 6)"><Hen big t={t} /></g> : undefined, holdR: t < tr ? <g transform="translate(14 6)"><Hen big t={t} /></g> : undefined})}
      {t > tr && <g>{Mv("man", t, [[tr, 560], [LS(175), 300]], 880, 1, {pose: "hold", voice: "m1", holdR: <g transform="translate(0 6)"><Hen big t={t} /></g>})}{Mv("shop", t, [[tr, 980], [LS(175), 1500]], 900, 1, {pose: "hold", voice: "m2", holdR: <g transform="translate(0 6)"><Hen big t={t} /></g>, cap: true})}</g>}</g>; }, {cam: cam(1.1, 1.2, 1250, 700, 900, 700), tr: "fade"}),
  S("s62", LS(175), LS(180), (t) => <g>
    <rect width={1920} height={1080} fill="#111" />
    <Panel x={0} w={958} vx={400}><Room t={t} tod="dusk" kind="plain" />{A("narrator", 880, 960, t, {face: 1, pose: "ear", emo: E(t, [[0, "neutral"], [LS(177), "soft"], [LS(179), "soft"]]), look: [0.3, 0.1], holdR: <Phone />, yaw: 0.2})}</Panel>
    <Panel x={962} w={958} vx={400}><Room t={t} tod="dusk" />{A("jahanaraOld", 880, 960, t, {face: -1, pose: "ear", emo: E(t, [[0, "soft"], [LS(178), "tender"], [LS(180) - 20, "soft"]]), look: [-0.3, 0.1], holdR: <Phone />, yaw: 0.2})}</Panel>
    <rect x={956} y={0} width={8} height={1080} fill="#fffaf0" /></g>, {tod: "dusk", cam: cam(1, 1.06, 960, 540, 960, 560), tr: "fade"}),
  S("s63", LS(180), LS(186), (t) => <g>
    <rect width={1920} height={1080} fill="#111" />
    <Panel x={0} w={958} vx={400}><Room t={t} tod="dusk" kind="plain" />{A("narrator", 880, 960, t, {face: 1, pose: "ear", emo: E(t, [[0, "soft"], [LS(183) + 20, "worried"], [LS(185), "tender"]]), look: [0.3, 0.1], holdR: <Phone />, yaw: 0.2})}</Panel>
    <Panel x={962} w={958} vx={400}><Room t={t} tod="dusk" />{A("jahanaraOld", 880, 960, t, {face: -1, pose: "ear", emo: E(t, [[0, "soft"], [LS(181), "soft"], [LS(183), "worried"], [LS(185), "tender"]]), look: [-0.3, 0.2], holdR: <Phone />, yaw: 0.2})}</Panel>
    <rect x={956} y={0} width={8} height={1080} fill="#fffaf0" /></g>, {tod: "dusk", cam: cam(1.06, 1.1, 960, 560, 960, 580)}),
  S("s64", LS(186), LS(190), (t) => <g><Veranda t={t} tod="dusk" door={false} /><Mat x={720} y={900} w={1000} h={150} />
    {Mv("narrator", t, [[LS(186) + 10, 200], [LS(187) - 14, 800]], 960, 1, {pose: "stand", emo: E(t, [[0, "soft"], [LS(187), "tender"]]), look: [0.6, 0.2], holdR: undefined})}
    {A("salma", 1250, 990, t, {sit: 1, face: -1, pose: "lap", emo: E(t, [[0, "tired"], [LS(188), "sad"], [LS(189), "sad"]]), look: [-0.3, 0.8]})}</g>, {tod: "dusk", cam: cam(1.1, 1.5, 700, 700, 1100, 760), tr: "fade"}),
  S("s65", LS(190), LS(192), (t) => { const o = clamp(prog(t, WF(191, "চার"), WF(191, "চার") + 20)); return <g><Room t={t} tod="night" kind="plain" />
    {A("narrator", 760, 970, t, {face: 1, pose: "fold", emo: "sad", look: [0.9, -0.1], yaw: 0.4})}
    <g opacity={o}><clipPath id="mem"><circle cx={1400} cy={470} r={290} /></clipPath><circle cx={1400} cy={470} r={298} fill="#fffaf0" />
      <g clipPath="url(#mem)"><svg x={1100} y={170} width={600} height={600} viewBox="1000 250 800 800"><g style={{filter: "sepia(0.4)"}}><Hospital t={t} ward night /><Bed4 t={t} fx={1480} fy={600} sc={2.2} /><Drip x={900} y={850} />{A("jahanara", 1070, 830, t, {face: 1, pose: "reach", emo: "tender"})}</g></svg></g></g></g>; }, {tod: "night", glow: [1300, 600], cam: cam(1.05, 1.2, 1000, 600, 1100, 600), tr: "fade"}),
  S("s66a", LS(192), LS(193), (t) => <g><Room t={t} tod="night" kind="plain" />{A("salma", 1100, 990, t, {sit: 1, face: 1, pose: "lap", emo: "sad", look: [0.9, 0], yaw: 0.5})}</g>, {tod: "night", cam: cam(1.2, 1.5, 1250, 700, 1200, 700), tr: "fade"}),
  S("s66b", LS(193), LS(194), (t) => <g><Room t={t} tod="dusk" />
    {A("jahanaraOld", 860, 990, t, {sit: 1, face: 1, pose: "pat", emo: "tender", look: [0.8, 0.5]})}{A("narrator", 1010, 990, t, {sit: 1, face: -1, pose: "lap", emo: "happy", look: [-0.6, -0.2]})}</g>, {tod: "dusk", glow: [1300, 740], cam: cam(1.2, 1.55, 960, 720, 940, 760), tr: "fade"}),
  S("s67", LS(194), LS(196), (t) => { const pb = 1 + 0.12 * pulse(t, WF(194, "বড়"), 16), ps = 1 + 0.12 * pulse(t, WF(194, "ছোট"), 16);
    return <g><Kitchen t={t} /><g transform="translate(790 684)"><Hari s={1.25 * pb} steam={0.3} t={t} /></g><g transform="translate(1010 684)"><Hari s={0.82 * ps} steam={0.3} t={t} c="#c8ccd0" /></g></g>; }, {tod: "dusk", glow: [900, 740], cam: cam(1.4, 1.05, 900, 660, 960, 560), tr: "fade"}),
  S("s68", LS(196), TOTAL_FRAMES, (t) => <g><Road t={t} tod="dusk" split />
    <circle cx={290} cy={780} r={60} fill="#ffcf6a" opacity={0.35} filter="url(#blur14)" /><circle cx={1760} cy={780} r={60} fill="#ffcf6a" opacity={0.35} filter="url(#blur14)" />
    {A("jahanaraOld", 1180, 900, t, {face: 1, pose: "relax", emo: "sad", sc: 0.8, look: [0.8, 0]})}{A("salma", 640, 900, t, {face: -1, pose: "fold", emo: "sad", sc: 0.8, look: [-0.8, 0]})}
    <Caption t={t} t0={TOTAL_FRAMES - 150} t1={TOTAL_FRAMES + 20} text="সমাপ্ত" y={300} size={110} />
    <Fade t={t} t0={TOTAL_FRAMES - 40} t1={TOTAL_FRAMES - 2} /></g>, {tod: "dusk", glow: [1760, 780], cam: cam(1.0, 1.0, 960, 540, 960, 540), tr: "fade"}),
];
void Kitchen; void Yard; void Veranda; void Mat;
