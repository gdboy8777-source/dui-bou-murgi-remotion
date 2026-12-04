import React from "react";
/** Global material library: filters (world-space procedural texture) + fabric / surface patterns. */
const TF = (id: string, fx: number, fy: number, oct: number, seed: number, a: number, b: number, tint: [number, number, number] = [1, 1, 1]) => (
  <filter key={id} id={id} x={-300} y={-300} width={2600} height={1700} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency={`${fx} ${fy}`} numOctaves={oct} seed={seed} result="n" />
    <feColorMatrix in="n" type="matrix" values={`${a} 0 0 0 ${b * tint[0]}  ${a} 0 0 0 ${b * tint[1]}  ${a} 0 0 0 ${b * tint[2]}  0 0 0 0 1`} result="g" />
    <feComposite in="g" in2="SourceAlpha" operator="in" result="t" />
    <feBlend in="t" in2="SourceGraphic" mode="multiply" />
  </filter>
);
export const Defs: React.FC = () => (
  <svg width={0} height={0} style={{position: "absolute"}}>
    <defs>
      {TF("fx-plaster", 0.035, 0.035, 4, 3, 0.45, 0.68, [1, 0.97, 0.92])}
      {TF("fx-mud", 0.018, 0.03, 5, 8, 0.95, 0.38, [1, 0.92, 0.82])}
      {TF("fx-woodh", 0.012, 0.42, 4, 5, 0.9, 0.42, [1, 0.9, 0.8])}
      {TF("fx-woodv", 0.42, 0.012, 4, 6, 0.9, 0.42, [1, 0.9, 0.8])}
      {TF("fx-leaf", 0.06, 0.09, 3, 11, 0.7, 0.55, [0.9, 1, 0.9])}
      {TF("fx-ground", 0.02, 0.05, 5, 4, 0.9, 0.42, [1, 0.94, 0.86])}
      {TF("fx-rust", 0.03, 0.2, 4, 9, 0.8, 0.5, [1, 0.88, 0.78])}
      {TF("fx-paint", 0.05, 0.05, 3, 13, 0.35, 0.74)}
      <filter id="blur6" x={-300} y={-300} width={2600} height={1700} filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation={6} /></filter>
      <filter id="blur14" x={-300} y={-300} width={2600} height={1700} filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation={14} /></filter>
      <filter id="blur30" x={-400} y={-400} width={2800} height={1900} filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation={30} /></filter>
      <filter id="blurS" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={5} /></filter>
      <filter id="grain" x={0} y={0} width={1920} height={1080} filterUnits="userSpaceOnUse">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={2} />
        <feColorMatrix type="matrix" values="0 0 0 0 0.1  0 0 0 0 0.07  0 0 0 0 0.05  1.2 0 0 0 -0.45" />
      </filter>
      {/* fabric & surface patterns (tile sizes are in user units) */}
      <pattern id="p-weave" width={5} height={5} patternUnits="userSpaceOnUse"><rect width={5} height={5} fill="none" /><path d="M0 1.2H5M0 3.7H5" stroke="#fff" strokeOpacity={0.13} strokeWidth={0.8} /><path d="M1.2 0V5M3.7 0V5" stroke="#000" strokeOpacity={0.1} strokeWidth={0.8} /></pattern>
      <pattern id="p-jamdani" width={34} height={34} patternUnits="userSpaceOnUse"><path d="M17 3 L31 17 L17 31 L3 17Z" fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={1.4} /><circle cx={17} cy={17} r={3} fill="#fff" fillOpacity={0.6} /><path d="M17 9V12M17 22V25M9 17H12M22 17H25" stroke="#fff" strokeOpacity={0.5} strokeWidth={1.2} /></pattern>
      <pattern id="p-border" width={22} height={14} patternUnits="userSpaceOnUse"><path d="M0 14L11 1L22 14" fill="none" stroke="#f2d27a" strokeOpacity={0.85} strokeWidth={1.6} /><circle cx={11} cy={9} r={1.6} fill="#f2d27a" fillOpacity={0.8} /></pattern>
      <pattern id="p-check" width={30} height={30} patternUnits="userSpaceOnUse"><rect width={30} height={30} fill="none" /><rect x={0} width={9} height={30} fill="#000" fillOpacity={0.26} /><rect y={0} width={30} height={9} fill="#000" fillOpacity={0.26} /><rect x={15} width={3} height={30} fill="#fff" fillOpacity={0.34} /><rect y={15} width={30} height={3} fill="#fff" fillOpacity={0.34} /></pattern>
      <pattern id="p-floral" width={46} height={46} patternUnits="userSpaceOnUse"><g fill="#fff" fillOpacity={0.5}><circle cx={12} cy={12} r={4} /><circle cx={19} cy={12} r={4} /><circle cx={15.5} cy={6} r={4} /><circle cx={15.5} cy={17} r={4} /></g><circle cx={15.5} cy={12} r={2.4} fill="#f6c453" /><g fill="#fff" fillOpacity={0.4}><circle cx={36} cy={36} r={3} /><circle cx={41} cy={36} r={3} /><circle cx={38.5} cy={31.5} r={3} /></g></pattern>
      <pattern id="p-stripe" width={8} height={8} patternUnits="userSpaceOnUse"><rect width={2} height={8} fill="#000" fillOpacity={0.09} /></pattern>
      <pattern id="p-tin" width={26} height={20} patternUnits="userSpaceOnUse"><rect width={13} height={20} fill="#fff" fillOpacity={0.2} /><rect x={13} width={13} height={20} fill="#000" fillOpacity={0.24} /><rect x={11} width={4} height={20} fill="#fff" fillOpacity={0.18} /></pattern>
      <pattern id="p-brick" width={64} height={30} patternUnits="userSpaceOnUse"><rect width={64} height={30} fill="#a85a3c" /><path d="M0 0H64M0 15H64M0 30H64M32 0V15M0 15V30M64 15V30" stroke="#d9c7a8" strokeWidth={2.4} /><rect x={3} y={3} width={26} height={10} fill="#c1704c" fillOpacity={0.5} /><rect x={36} y={18} width={24} height={9} fill="#7c3b27" fillOpacity={0.4} /></pattern>
      <pattern id="p-tile" width={90} height={90} patternUnits="userSpaceOnUse"><rect width={90} height={90} fill="#d8d2c0" /><path d="M0 0H90V90H0Z" fill="none" stroke="#9c9684" strokeWidth={3} /><path d="M10 10L30 6" stroke="#fff" strokeOpacity={0.5} strokeWidth={3} /></pattern>
      <pattern id="p-bera" width={26} height={26} patternUnits="userSpaceOnUse"><rect width={26} height={26} fill="#c9a86a" /><path d="M0 0L26 26M26 0L0 26" stroke="#8c6a35" strokeWidth={5} /><path d="M-1 13L13 -1M13 27L27 13" stroke="#e1c78d" strokeWidth={4} /></pattern>
      <pattern id="p-mat" width={16} height={16} patternUnits="userSpaceOnUse"><rect width={16} height={16} fill="#d9b25a" /><path d="M0 4H16M0 12H16" stroke="#b78a34" strokeWidth={2.4} /><path d="M4 0V16M12 0V16" stroke="#efd185" strokeWidth={2} strokeOpacity={0.8} /><rect x={0} y={0} width={16} height={4} fill="#c0392b" fillOpacity={0.0} /></pattern>
      <pattern id="p-grass" width={34} height={30} patternUnits="userSpaceOnUse"><path d="M4 30Q5 20 2 14M14 30Q13 20 17 12M24 30Q24 22 28 17M31 30Q31 24 33 20" fill="none" stroke="#2f5d27" strokeOpacity={0.7} strokeWidth={1.6} /></pattern>
      <pattern id="p-mudcrack" width={120} height={90} patternUnits="userSpaceOnUse"><path d="M0 20L30 30L55 18L90 28L120 16M30 30L26 60L58 70L90 55L88 28M26 60L0 80M58 70L70 90M90 55L120 66" fill="none" stroke="#4a2d1a" strokeOpacity={0.4} strokeWidth={1.6} /></pattern>
      <pattern id="p-hatch" width={9} height={9} patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width={2} height={9} fill="#000" fillOpacity={0.12} /></pattern>
    </defs>
  </svg>
);
