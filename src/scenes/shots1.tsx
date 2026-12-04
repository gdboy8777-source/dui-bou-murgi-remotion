import React from "react";
import {Hari, Plate, Dala, Khata, Pen, Shirt, Hen} from "../art/Props";
import {Yard, Kitchen, Veranda, Room, Hospital, Road} from "../art/Sets";
import {E, P, POSE} from "../art/Character";
import {A, Mv, Tag, Caption, pulse, cam} from "../ui/kit";
import {prog, lerp, eio, clamp} from "../lib/motion";
import {S, LS, LE, WF, eatP, sewP, Cmp} from "./kit2";
import {Mat} from "../art/Props";
import type {Shot} from "../ui/Film";
const Y = 810, Mt = Mat;
void Mt;
const mid = (a: number, b: number, f = 0.5) => Math.round(lerp(a, b, f));
const fadeAfter = (t: number, t0: number) => 1 - clamp(prog(t, t0, t0 + 10));
export const shots1: Shot[] = [
  S("s01", 0, LS(1), (t) => <g><Yard t={t} tod="dusk" /><Caption t={t} t0={3} t1={LS(1) + 6} text="দুই বউয়ের জন্য দুইটা মুরগি" y={250} size={92} /></g>, {tod: "dusk", cam: cam(1, 1.1, 960, 580, 900, 560), glow: [1640, 560]}),
  S("s02", LS(1), LS(3), (t) => {
    const pb = 1 + 0.16 * pulse(t, WF(2, "বড়"), 16), ps = 1 + 0.16 * pulse(t, WF(2, "ছোট"), 16); const lid = t < LS(1) + 60;
    return <g><Kitchen t={t} /><g transform="translate(790 684)"><Hari s={1.25 * pb} lid={lid} steam={1} t={t} /></g><g transform="translate(1010 684)"><Hari s={0.82 * ps} lid={lid} steam={1} t={t} c="#c8ccd0" /></g></g>;
  }, {tod: "gold", cam: cam(1.0, 1.35, 900, 600, 900, 640), glow: [900, 740]}),
  S("s03", LS(3), LS(4), (t) => { const a = LS(3); return <g><Yard t={t} tod="gold" />
    {Mv("jahanara", t, [[a + 6, 1000], [a + 104, 480]], Y + 20, -1, {pose: "hold", holdR: <g transform="translate(0 24)"><Hari s={0.62} t={t} c="#c8ccd0" /></g>, emo: "neutral"})}
    {Mv("salma", t, [[a + 2, 1180], [a + 78, 860]], Y, -1, {pose: "hold", holdR: <g transform="translate(0 24)"><Hari s={0.95} t={t} /></g>, emo: "soft", opacity: fadeAfter(t, a + 84)})}</g>; },
    {cam: cam(1.1, 1.25, 1100, 640, 700, 640)}),
  S("s04a", LS(4), mid(LS(4), LS(5)), (t) => <g><Yard t={t} tod="gold" />
    {A("jamal", 330, 830, t, {face: -1, emo: "stern", pose: "fold", yaw: -0.3})}{A("kamal", 1180, 880, t, {face: 1, emo: "stern", pose: "fold", yaw: -0.3, cap: true})}</g>, {cam: cam(1.3, 1.3, 400, 640, 1100, 640)}),
  S("s04b", mid(LS(4), LS(5)), LS(5), (t) => <g><Yard t={t} tod="grey" />
    {A("jamal", 330, 830, t, {face: -1, emo: "tired", pose: "fold", yaw: -0.3})}{A("kamal", 1180, 880, t, {face: 1, emo: "tired", pose: "fold", yaw: -0.3, cap: true})}
    <Caption t={t} t0={mid(LS(4), LS(5)) + 6} t1={LS(5) + 8} text="প্রায় এক বছর — কথা বন্ধ" y={150} size={64} /></g>, {tod: "grey", cam: cam(1.3, 1.3, 1100, 640, 400, 640), tr: "fade"}),
  S("s05a", LS(5), LS(6), (t) => <g><Yard t={t} tod="gold" />{A("child", 900, 940, t, {emo: E(t, [[0, "neutral"], [LS(5) + 20, "soft"]]), pose: "stand", yaw: 0.2, look: [0.3, 0.1]})}
    <Caption t={t} t0={WF(5, "ছয়") - 4} t1={LS(6)} text="ছয় বছর" y={210} size={96} /></g>, {cam: cam(1.15, 1.6, 900, 640, 900, 720)}),
  S("s05b", LS(6), LS(7), (t) => <g><Veranda t={t} tod="gold" />
    {A("child", 900, 960, t, {sit: 1, emo: E(t, [[0, "neutral"], [WF(6, "কিন্তু"), "worried"]]), pose: "lap", look: [0.5, 0.9], yaw: 0.3})}
    <g transform="translate(1180 970)"><Plate pieces={[1.5, 0.8]} s={1.7} /></g></g>, {cam: cam(1.2, 1.45, 1000, 700, 1050, 760)}),
  S("s06", LS(7), LS(8), (t) => <g><Room t={t} tod="dusk" kind="plain" />{A("narrator", 1300, 960, t, {emo: E(t, [[0, "neutral"], [LS(7) + 12, "sad"]]), pose: "fold", yaw: 0.5, look: [0.8, -0.1], face: 1})}</g>, {tod: "dusk", glow: [1495, 360], cam: cam(1.05, 1.35, 1100, 600, 1300, 600), tr: "fade"}),
  /* ---- family intro ---- */
  S("s07", LS(8), LS(9), (t) => {
    const nm = (k: string) => WF(8, k); const em = (w0: number) => E(t, [[0, "neutral"], [w0, "happy"], [w0 + 40, "soft"]]);
    return <g><Yard t={t} tod="gold" />
      {A("jamal", 470, 830, t, {emo: em(nm("জামাল")), pose: "relax", cap: true})}{A("jahanara", 640, 850, t, {emo: em(nm("জাহানারা")), pose: "fold"})}
      {A("dadi", 830, 880, t, {emo: em(nm("হাসনা")), pose: "fold"})}{A("salma", 1150, 850, t, {emo: em(nm("সালমা")), pose: "hold"})}{A("kamal", 1330, 830, t, {emo: em(nm("কামাল")), pose: "relax", cap: true})}
      {A("child", 990, 960, t, {emo: "happy", pose: "stand", yaw: 0.1})}
      <Tag who="dadi" x={830} y={880} t={t} t0={nm("হাসনা")} text="দাদী" sub="হাসনা বেগম" /><Tag who="jamal" x={470} y={830} t={t} t0={nm("জামাল")} text="জামাল" sub="বড় ছেলে" />
      <Tag who="kamal" x={1330} y={830} t={t} t0={nm("কামাল")} text="কামাল" sub="ছোট ছেলে" /><Tag who="jahanara" x={640} y={850} t={t} t0={nm("জাহানারা")} text="জাহানারা" sub="বড় চাচি" />
      <Tag who="salma" x={1150} y={850} t={t} t0={nm("সালমা")} text="সালমা" sub="আমার মা" /></g>;
  }, {cam: cam(1.0, 1.25, 960, 600, 900, 660), tr: "fade"}),
  S("s08", LS(9), LS(11), (t) => <g><Veranda t={t} tod="gold" />
    {A("jahanara", 820, 940, t, {emo: E(t, [[0, "soft"], [WF(10, "সন্তান"), "sad"]]), pose: "fold", look: E(t, [[0, "soft"]]).brow > 0 ? [t > WF(10, "সন্তান") ? 0.2 : 0.7, t > WF(10, "সন্তান") ? 0.9 : 0.5] : [0, 0], yaw: 0.3})}
    {A("child", 1010, 980, t, {face: -1, emo: "happy", pose: "stand", look: [-0.6, -0.6]})}
    <Caption t={t} t0={WF(10, "তেরো") - 2} t1={LS(11)} text="তেরো বছর — কোলে কোনো সন্তান নেই" y={190} size={56} /></g>, {cam: cam(1.15, 1.5, 920, 640, 900, 700)}),
  S("s09", LS(11), LS(14), (t) => <g><Yard t={t} tod="gold" rice />
    {A("neighbor", 640, 890, t, {face: 1, pose: "mouth", emo: "worried", talk: t < LS(13) ? 0.45 * Math.abs(Math.sin(t * 0.33)) : 0.2 * Math.abs(Math.sin(t * 0.3)), look: [0.9, 0.1]})}
    {A("neighbor", 830, 910, t, {face: -1, voice: "n2", pose: "mouth", emo: "stern", talk: t > LS(12) ? 0.4 * Math.abs(Math.sin(t * 0.31 + 1)) : 0, look: [-0.5, 0.3]})}
    {A("jahanara", 1300, 840, t, {face: -1, pose: "holdR", emo: E(t, [[0, "neutral"], [LS(13), "sad"]]), look: [0, 0.8], holdR: <g transform="translate(0 20)"><Dala s={0.62} /></g>})}</g>, {cam: cam(1.3, 1.3, 760, 700, 1180, 700)}),
  S("s10", LS(14), LS(16), (t) => <g><Yard t={t} tod="gold" />
    {A("neighbor", 640, 900, t, {face: 1, pose: t < LS(14) + 90 ? "point" : "hip", emo: "stern", look: [0.9, 0.1]})}
    {A("dadi", 1000, 900, t, {face: -1, pose: "fold", emo: E(t, [[0, "soft"], [LS(15), "happy"]]), look: [-0.8, 0]})}
    {A("jahanara", 1560, 800, t, {face: -1, pose: "holdR", emo: E(t, [[0, "neutral"], [LS(15) - 20, "hurt"]]), look: [-0.9, 0.2], holdR: <g transform="translate(0 20)"><Dala s={0.6} /></g>})}</g>, {cam: cam(1.15, 1.7, 900, 700, 980, 720)}),
  /* ---- Jahanara hears & takes the dala inside ---- */
  S("s11", LS(16), LS(17), (t) => {
    const a = LS(16), b = LS(17), w0 = mid(a, b, 0.42);
    return <g><Yard t={t} tod="gold" rice />
      {Mv("jahanara", t, [[a, 1000], [w0, 1000], [b - 6, 480]], 900, 1, {pose: "holdR", emo: E(t, [[0, "neutral"], [a + 24, "hurt"]]), look: [0, 0.7], holdR: <g transform="translate(0 20)"><Dala s={0.7} /></g>, opacity: fadeAfter(t, b - 18)})}</g>;
  }, {cam: cam(1.2, 1.3, 1050, 780, 760, 780)}),
  S("s12", LS(17), LS(19), (t) => {
    const d = LS(18); const nt = (k: string) => WF(17, k);
    return <g><Veranda t={t} tod="gold" />
      {A("jahanara", 880, 960, t, {sit: 1, pose: sewP(t), emo: "neutral", look: [0.1, 0.9], holdL: <g transform="translate(6 12)"><Khata s={1.2} lines={Math.min(6, 2 + Math.floor((t - LS(17)) / 60))} /></g>, holdR: <Pen />})}
      {Mv("dadi", t, [[d - 30, 1750], [d + 50, 1300]], 950, -1, {pose: "stand", emo: "soft", look: [-0.7, 0.4]})}
      <Caption t={t} t0={nt("চাল")} t1={nt("চাল") + 70} text="চাল — ২ কেজি" y={420} size={46} color="#fff0c0" /><Caption t={t} t0={nt("বাজারে")} t1={nt("বাজারে") + 70} text="বাজার — ৩৫০ টাকা" y={480} size={46} color="#fff0c0" /><Caption t={t} t0={nt("মাসে")} t1={nt("মাসে") + 70} text="কার কী লাগবে…" y={540} size={46} color="#fff0c0" /></g>;
  }, {cam: cam(1.1, 1.45, 1000, 700, 1000, 740)}),
  S("s13", LS(19), LS(22), (t) => <g><Veranda t={t} tod="gold" door={false} />
    {A("jamal", 800, 960, t, {sit: 1, emo: E(t, [[0, "neutral"], [LS(20), "tired"], [LS(21), "sad"]]), pose: "lap", cap: true, look: [t > LS(21) ? -0.3 : 0.7, 0.5], yaw: t > LS(20) ? -0.3 : 0.3})}
    {A("jahanara", 1560, 930, t, {face: -1, pose: "fold", emo: "hurt", look: [0, 0.9], opacity: prog(t, LS(21) - 20, LS(21))})}</g>, {tod: "grey", cam: cam(1.1, 1.35, 900, 700, 1200, 720), tr: "fade"}),
  /* ---- warmth at home ---- */
  S("s14", LS(22), LS(24), (t) => <g><Room t={t} tod="dusk" />
    {A("salma", 700, 950, t, {face: 1, emo: "happy", pose: "chest"})}{A("kamal", 1150, 950, t, {face: -1, emo: "soft", pose: "relax", cap: true})}
    {A("child", 930, 990 - Math.abs(Math.sin(t * 0.22)) * 22, t, {emo: "happy", pose: "open"})}</g>, {tod: "dusk", glow: [1300, 740], cam: cam(1.1, 1.4, 900, 700, 920, 740), tr: "fade"}),
  S("s15", LS(24), LS(25), (t) => <g><Veranda t={t} tod="gold" />
    {A("dadi", 800, 960, t, {sit: 1, face: 1, emo: "happy", pose: "reach", look: [0.8, 0.5]})}
    {A("child", 940, 970, t, {sit: 1, face: -1, emo: "happy", pose: "lap", talk: 0.45 * Math.max(0, Math.sin(t * 0.2)), look: [-0.9, 0]})}</g>, {cam: cam(1.2, 1.55, 880, 720, 900, 760)}),
  S("s16", LS(25), LS(26), (t) => <g><Room t={t} tod="gold" />
    {A("jahanara", 1000, 960, t, {face: 1, pose: "reach", emo: "tender", look: [0.7, 0.4]})}
    {A("child", 1138, 960, t, {face: -1, emo: E(t, [[0, "happy"], [WF(25, "জ্বর") , "sleepy"]]), pose: "stand", look: [-0.5, -0.4]})}</g>, {cam: cam(1.2, 1.7, 1000, 700, 1060, 760)}),
  S("s17", LS(26), LS(30), (t) => <g><Yard t={t} tod="gold" />
    {A("dadi", 400, 810, t, {sit: 1, face: 1, emo: "happy", pose: "reach", look: [0.7, 0.4]})}{A("child", 540, 820, t, {sit: 1, face: -1, emo: "happy", pose: "lap", look: [-0.6, 0]})}
    {A("salma", 1000, 830, t, {face: -1, emo: t > LS(29) ? "worried" : "neutral", pose: "fold", look: t > LS(29) ? [-0.8, 0.3] : [0, 0]})}{A("kamal", 1250, 830, t, {face: -1, emo: t > LS(29) ? "worried" : "neutral", pose: "relax", cap: true, look: t > LS(29) ? [-0.8, 0.2] : [0, 0]})}
    {Mv("jahanara", t, [[LS(26) + 10, 1180], [LS(27) + 20, 1450]], 900, 1, {pose: "hold", emo: "tired", holdR: <g transform="translate(0 24)"><Hari s={0.8} t={t} /></g>})}</g>, {cam: cam(1.0, 1.15, 960, 640, 900, 650), tr: "fade"}),
  /* ---- argument in the kitchen ---- */
  S("s18", LS(30), LS(32), (t) => <g><Yard t={t} tod="gold" />
    {Mv("dadi", t, [[LS(30) - 6, -80], [LS(32) - 8, 980]], 900, 1, {pose: "hold", emo: "soft", holdL: <g transform="translate(-14 4)"><Hen big t={t} flap={1} /></g>, holdR: <g transform="translate(12 6)"><Hen t={t} flap={1} /></g>})}</g>, {cam: cam(1.15, 1.25, 500, 700, 900, 700)}),
  S("s19a", LS(32), LS(36), (t) => <g><Kitchen t={t} />
    {A("jahanara", 640, 930, t, {face: 1, pose: "fold", emo: E(t, [[0, "neutral"], [LS(34), "hurt"]]), look: [0.4, 0]})}
    {A("dadi", 1250, 930, t, {face: -1, pose: "hold", emo: E(t, [[0, "neutral"], [LS(35), "stern"]]), holdL: <g transform="translate(-14 4)"><Hen big t={t} /></g>, holdR: <g transform="translate(12 6)"><Hen t={t} /></g>})}</g>, {tod: "gold", glow: [900, 740], cam: cam(1.0, 1.2, 950, 640, 940, 660), tr: "fade"}),
  S("s19b", LS(36), LS(41), (t) => <g><Kitchen t={t} />
    <g transform="translate(1030 960)"><Hen big s={1.2} /></g><g transform="translate(1110 972)"><Hen s={1.2} /></g>
    {A("jahanara", 640, 930, t, {face: 1, pose: "fold", emo: E(t, [[0, "sad"], [LS(37), "hurt"], [LS(40), "sad"]]), look: [0.3, 0.3]})}
    {A("dadi", 1300, 930, t, {face: -1, pose: t > LS(38) ? "hip" : "relax", emo: E(t, [[0, "neutral"], [LS(38), "angry"]]), look: [-0.4, 0]})}</g>, {glow: [900, 740], cam: cam(1.2, 1.35, 950, 650, 930, 660), tr: "cut"}),
  S("s19c", LS(41), LS(43), (t) => <g><Kitchen t={t} />{A("jahanara", 760, 960, t, {face: 1, pose: "fold", emo: E(t, [[0, "hurt"], [LS(42) + 60, "angry"]]), look: [0.4, 0.2]})}{A("dadi", 1300, 960, t, {face: -1, pose: "stand", emo: "angry", look: [-0.5, 0]})}</g>, {glow: [900, 740], cam: cam(1.5, 1.7, 880, 700, 840, 720)}),
  S("s20", LS(43), LS(46), (t) => <g><Kitchen t={t} />
    {A("jahanara", 640, 960, t, {face: 1, pose: "fold", emo: E(t, [[0, "hurt"], [LS(45), "cry"]]), look: [0.3, 0.4]})}
    {A("dadi", 1170, 960, t, {face: -1, pose: t > LS(44) - 4 ? "point" : "hip", emo: "angry", look: [-0.6, 0]})}</g>, {glow: [900, 740], cam: cam(1.35, 1.6, 900, 700, 880, 700)}),
  S("s21", LS(46), LS(48), (t) => <g><Yard t={t} tod="gold" />
    {A("jamal", 1000, 850, t, {face: -1, pose: "fold", emo: E(t, [[0, "worried"], [LS(47), "sad"]]), look: [t > LS(47) ? -0.4 : -0.9, 0.5], cap: true})}
    {Mv("jahanara", t, [[LS(46) + 12, 1480], [LS(47) + 70, 720]], 925, -1, {pose: "hold", emo: "hurt", holdR: <g transform="translate(0 20)"><ellipse cx={0} cy={0} rx={30} ry={8} fill="#c8cacd" stroke="#2a1a14" strokeWidth={3} /></g>})}</g>, {cam: cam(1.25, 1.25, 1450, 720, 900, 720)}),
  /* ---- two pots, two lots ---- */
  S("s22a", LS(48), LS(49), (t) => <g><Kitchen t={t} /><g transform="translate(790 684)"><Hari s={1.25} steam={1} t={t} /></g><g transform="translate(1010 684)"><Hari s={0.82} steam={1} t={t} c="#c8ccd0" /></g></g>, {glow: [900, 740], cam: cam(1.1, 1.3, 900, 640), tr: "cut"}),
  S("s22b", LS(49), LS(50), (t) => { const sw = LS(49) + 60; return <g><Kitchen t={t} />
    {A("salma", 800, 940, t, {face: 1, pose: t < sw ? "open" : "hold", emo: "soft", holdR: t >= sw ? <g transform="translate(0 24)"><Hari s={0.95} t={t} /></g> : undefined})}
    {A("dadi", 1130, 940, t, {face: -1, pose: "hold", emo: "neutral", holdR: <g transform="translate(0 24)">{t < sw && <Hari s={0.95} t={t} />}<g transform="translate(40 0)"><Hari s={0.62} t={t} c="#c8ccd0" /></g></g>})}</g>; }, {glow: [900, 740], cam: cam(1.15, 1.4, 960, 700, 960, 720)}),
  S("s22c", LS(50), LS(52), (t) => { const dn = WF(51, "নামায়া"); return <g><Kitchen t={t} />
    {A("dadi", 680, 940, t, {face: 1, pose: "stand", emo: "stern", look: [0.5, 0]})}
    {A("jahanara", 1060, 950, t, {face: -1, pose: t < dn ? "hold" : "relax", emo: E(t, [[0, "neutral"], [LS(50) + 30, "hurt"]]), look: [0, 0.9], holdR: t < dn ? <g transform="translate(0 24)"><Hari s={0.62} lid={t < LS(50) + 25} t={t} c="#c8ccd0" /></g> : undefined})}
    {t >= dn && <g transform="translate(900 985)"><Hari s={0.62} lid={false} t={t} c="#c8ccd0" /></g>}</g>; }, {glow: [900, 740], cam: cam(1.3, 1.55, 900, 720, 1000, 760)}),
  S("s23", LS(52), LS(62), (t) => { const a = LS(61); return <g><Yard t={t} tod="gold" />
    {A("salma", 1510, 810, t, {face: -1, pose: "fold", emo: E(t, [[0, "worried"], [LS(55), "tired"], [LS(57), "worried"], [LS(58), "sad"]]), look: [-0.7, 0.2]})}
    {Mv("jahanara", t, [[a + 10, 1150], [LS(62) - 2, 720]], 880, 1, {pose: t < a + 10 ? "relax" : "hold", emo: E(t, [[0, "neutral"], [LS(54), "soft"], [LS(56), "hurt"], [LS(60), "tender"]]), look: [0.6, 0.2], holdR: t >= a + 10 ? <g transform="translate(0 24)"><Hari s={0.62} lid={false} t={t} c="#c8ccd0" /></g> : undefined})}
    {t < a + 10 && <g transform="translate(1260 905)"><Hari s={0.62} lid={false} t={t} c="#c8ccd0" /></g>}</g>; }, {cam: cam(1.3, 1.5, 1330, 700, 1200, 720), tr: "fade"}),
  /* ---- lunch ---- */
  S("s24", LS(62), LS(65), (t) => { const pc = WF(64, "নিজের"); return <g><Veranda t={t} tod="gold" /><Mat x={260} y={880} w={1450} h={150} />
    {A("dadi", 560, 970, t, {sit: 1, face: 1, pose: t > pc && t < pc + 40 ? "reach" : eatP(t, 5), emo: "soft", look: [0.6, 0.6]})}
    {A("child", 860, 1000, t, {sit: 1, face: 1, pose: eatP(t, 20), emo: "happy", yaw: 0.1, look: [0, 0.7]})}
    {A("salma", 1060, 975, t, {sit: 1, face: -1, pose: eatP(t, 33), emo: "neutral", look: [-0.2, 0.8]})}{A("kamal", 1560, 975, t, {sit: 1, face: -1, pose: eatP(t, 12), emo: "neutral", cap: true, look: [-0.5, 0.8]})}
    {[[630, 1005], [930, 1040], [1130, 1010], [1490, 1010]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><Plate pieces={i === 1 && t > pc + 12 ? [1.6, 0.9] : [0.9]} s={0.9} /></g>)}</g>; }, {cam: cam(1.0, 1.2, 960, 640, 880, 700), tr: "fade"}),
  S("s25", LS(65), LS(71), (t) => <g><Veranda t={t} tod="gold" /><Mat x={260} y={880} w={1450} h={150} />
    {A("dadi", 560, 970, t, {sit: 1, face: 1, pose: eatP(t, 5), emo: E(t, [[0, "soft"], [LS(66), "stern"], [LS(68), "angry"], [LS(70), "angry"]]), look: [0.4, 0.6]})}
    {A("child", 860, 1000, t, {sit: 1, face: 1, pose: eatP(t, 20), emo: "neutral", look: [0, 0.7]})}
    {A("salma", 1060, 975, t, {sit: 1, face: -1, pose: "lap", emo: E(t, [[0, "neutral"], [LS(69), "sad"]]), look: [-0.3, 0.8]})}{A("kamal", 1560, 975, t, {sit: 1, face: -1, pose: eatP(t, 12), emo: "neutral", cap: true, look: [-0.5, 0.8]})}</g>, {cam: cam(1.3, 1.25, 1250, 680, 800, 760)}),
  S("s26", LS(71), LS(74), (t) => <g><Veranda t={t} tod="gold" /><Mat x={460} y={900} w={1000} h={150} />
    {A("child", 800, 1010, t, {sit: 1, face: 1, pose: "lap", emo: E(t, [[0, "neutral"], [WF(72, "মা,"), "worried"]]), look: [0.5, 0.2]})}
    {A("salma", 1150, 990, t, {sit: 1, face: -1, pose: t > LS(73) ? "reach" : "lap", emo: E(t, [[0, "sad"], [LS(73), "tender"]]), look: [t > LS(73) ? -0.6 : -0.2, 0.8]})}
    <g transform="translate(640 1040)"><Plate pieces={[0.5]} s={0.9} /></g></g>, {cam: cam(1.5, 1.75, 960, 760, 960, 800)}),
  /* ---- the days after ---- */
  S("s27", LS(74), LS(76), (t) => <g><Room t={t} tod="grey" />{A("jahanara", 520, 650, t, {sc: 1.6, sit: 1, face: 1, pose: "lap", emo: "sad", look: [0.9, 0], yaw: 0.5})}</g>, {tod: "grey", cam: cam(1.1, 1.5, 900, 640, 700, 640), tr: "fade"}),
  S("s28", LS(76), LS(79), (t) => <g><Room t={t} tod="grey" />
    {A("jahanara", 520, 650, t, {sc: 1.6, sit: 1, face: 1, pose: "lap", emo: E(t, [[0, "sad"], [LS(77) - 4, "hurt"]]), look: [0.8, 0], yaw: 0.3})}
    {A("jamal", 1150, 950, t, {face: -1, pose: t > LS(78) ? "slump" : "relax", emo: E(t, [[0, "worried"], [LS(78), "tired"]]), look: [t > LS(78) ? 0.2 : -0.9, 0.3], cap: true})}</g>, {tod: "grey", cam: cam(1.25, 1.35, 800, 700, 850, 720)}),
  S("s29", LS(79), LS(84), (t) => <g><Yard t={t} tod="grey" />
    {A("salma", 855, 800, t, {face: 1, pose: "fold", emo: "worried", look: [0.8, 0.2], opacity: 0.95, sc: 0.9})}{A("jahanara", 480, 800, t, {face: 1, pose: "fold", emo: "hurt", look: [0.9, 0.2], sc: 0.9})}
    {A("jamal", 700, 900, t, {face: 1, pose: t > LS(80) && t < LS(81) ? "point" : t > LS(82) ? "point" : "hip", emo: "angry", cap: true})}
    {A("kamal", 1120, 900, t, {face: -1, pose: t > LS(83) ? "slump" : t > LS(81) ? "shrug" : "relax", emo: E(t, [[0, "stern"], [LS(81), "angry"], [LS(83), "sad"]]), cap: true})}</g>, {tod: "grey", cam: cam(1.15, 1.45, 760, 720, 900, 740)}),
  S("s30", LS(84), LS(86), (t) => <g><Veranda t={t} tod="dusk" door={false} />
    {A("dadi", 360, 950, t, {sit: 1, face: 1, pose: "lap", emo: "tired", look: [0.2, 0.7]})}
    {A("salma", 1000, 950, t, {sit: 1, face: -1, pose: "lap", emo: "sad", look: [-0.2, 0.8]})}
    {A("jahanara", 1560, 940, t, {face: -1, pose: t > LS(85) + 20 ? "reach" : "fold", emo: t > LS(85) + 20 ? "tender" : "sad", look: [-0.7, 0.4]})}
    {Mv("child", t, [[LS(85) - 20, 1200], [LS(85) + 40, 1425]], 950, -1, {pose: "stand", emo: t > LS(85) + 40 ? "happy" : "soft", look: [0.2, -0.4]})}</g>, {tod: "dusk", cam: cam(1.0, 1.1, 960, 600, 1050, 640), tr: "fade"}),
  /* ---- the button ---- */
  S("s31", LS(86), LS(92), (t) => <g><Room t={t} tod="gold" />
    {A("jahanara", 560, 650, t, {sc: 1.6, sit: 1, face: 1, pose: sewP(t), emo: E(t, [[0, "tender"], [LS(89), "soft"], [LS(91), "tender"]]), look: [0.5, 0.9], holdL: <g transform="translate(0 6)"><Shirt s={0.8} /></g>})}
    {A("child", 900, 975, t, {sit: 1, face: -1, pose: "lap", emo: E(t, [[0, "happy"], [LS(88), "soft"], [LS(91), "worried"]]), look: [-0.6, -0.3]})}</g>, {glow: [1495, 360], cam: cam(1.15, 1.4, 760, 700, 760, 740), tr: "fade"}),
  S("s32", LS(92), LS(98), (t) => <g><Room t={t} tod="gold" />
    {A("jahanara", 560, 650, t, {sc: 1.6, sit: 1, face: 1, pose: t < WF(97, "মানুষের") ? sewP(t) : "lap", emo: E(t, [[0, "tender"], [LS(93), "sad"], [LS(97), "hurt"]]), look: [0.6, 0.4], holdL: <g transform="translate(0 6)"><Shirt s={0.8} /></g>})}
    {A("child", 900, 975, t, {sit: 1, face: -1, pose: "lap", emo: E(t, [[0, "worried"], [LS(95), "sad"]]), look: [-0.6, 0.1]})}</g>, {glow: [1495, 360], cam: cam(1.5, 1.7, 740, 690, 740, 700)}),
  S("s33", LS(98), LS(100), (t) => <g><Room t={t} tod="grey" />
    {A("jahanara", 560, 650, t, {sc: 1.6, sit: 1, face: 1, pose: sewP(t), emo: "tender", look: [0.5, 0.9], holdL: <g transform="translate(0 6)"><Shirt s={0.8} /></g>})}
    {A("child", 900, 975, t, {sit: 1, face: -1, pose: "lap", emo: "sad", look: [-0.4, 0.8]})}</g>, {tod: "grey", cam: cam(1.6, 1.8, 740, 690, 700, 690)}),
];
