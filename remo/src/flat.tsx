// Kit «vector plano» (estilo pedido por Diego el 2-dic): ilustración plana tipo motion-comic, caras grandes con gestos,
// puertas con cadena y luz por debajo, glitch de color en el monstruo, reloj de las 3:00 y cuenta regresiva arriba.
// Todo dibujado aquí en SVG (personajes y escenarios originales).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, ease, ramp} from './kit';

export const FW = 1080, FH = 1920;
const F = 'Montserrat';
export const Frame: React.FC<{children: any; bg?: string}> = ({children, bg = '#0d1220'}) => (
  <svg width={FW} height={FH} viewBox={`0 0 ${FW} ${FH}`} style={{position: 'absolute', inset: 0, background: bg}}>{children}</svg>);
// zoom lento y empujones de cámara (como el video de referencia)
export const Push: React.FC<{t: number; t0: number; d?: number; z0?: number; z1?: number; cx?: number; cy?: number; shake?: number; children: any}> =
  ({t, t0, d = 4, z0 = 1, z1 = 1.12, cx = 540, cy = 900, shake = 0, children}) => {
  const z = z0 + (z1 - z0) * ease((t - t0) / d);
  const sx = shake * Math.sin(t * 57) * 12, sy = shake * Math.cos(t * 49) * 9;
  return <div style={{position: 'absolute', inset: 0, transformOrigin: `${cx}px ${cy}px`, transform: `translate(${sx}px,${sy}px) scale(${z})`}}>{children}</div>;
};
// glitch de color (rojo / cian corridos) + cortes horizontales
export const Glitch: React.FC<{t: number; on: number; children: any}> = ({t, on, children}) => {
  if (on <= 0) return children;
  const j = Math.sin(t * 91) * Math.sin(t * 13.7); const d = (6 + 14 * Math.abs(j)) * on;
  const slice = Math.abs(Math.sin(t * 37)) > 0.8;
  return (<div style={{position: 'absolute', inset: 0, filter: `drop-shadow(${d}px 0 0 rgba(255,0,40,.75)) drop-shadow(${-d}px 0 0 rgba(0,230,255,.7))`,
    transform: slice ? `translateX(${j * 18 * on}px) skewX(${j * 2 * on}deg)` : undefined}}>{children}</div>);
};
const blinkAt = (t: number, seed = 0) => { const p = (t + seed * 1.37) % 3.7; return p < 0.12 ? 1 - Math.abs(p - 0.06) / 0.06 : 0; };

// ---------------- el muchacho (primer plano) ----------------
export type Expr = 'sleep' | 'calm' | 'worry' | 'scared' | 'terror' | 'hush';
export const Young: React.FC<{t: number; expr: Expr; look?: number; talk?: number; bg?: string; light?: string; stare?: boolean}> = ({t, expr, look = 0, talk = 0, bg = '#151b2c', light = '#ffcf8a', stare = false}) => {
  // stare = ojos abiertos fijos, sin parpadear ni respirar (el final de «Las reglas del Sombrerón»)
  if (stare) t = 0;
  const bl = expr === 'sleep' ? 1 : stare ? 0 : blinkAt(t, 1);
  const wide = expr === 'terror' ? 1.35 : expr === 'scared' ? 1.18 : expr === 'worry' ? 1.02 : 0.92;
  const iris = expr === 'terror' ? 17 : expr === 'scared' ? 21 : 25;
  const tremble = expr === 'terror' ? Math.sin(t * 43) * 3 : expr === 'scared' ? Math.sin(t * 31) * 1.5 : 0;
  const br = expr === 'terror' || expr === 'scared' ? 1 : expr === 'worry' ? 0.6 : 0;   // cejas arriba en el centro
  const breathe = Math.sin(t * (expr === 'sleep' ? 1.6 : 4)) * (expr === 'sleep' ? 6 : 3);
  const eye = (cx: number, s: number) => { const h = 36 * wide * (1 - bl);
    return (<g>
      <ellipse cx={cx} cy={800} rx={54} ry={Math.max(2, h)} fill="#f4efe6" />
      {h > 6 && <g><clipPath id={'ec' + s}><ellipse cx={cx} cy={800} rx={54} ry={h} /></clipPath>
        <g clipPath={`url(#ec${s})`}><circle cx={cx + look * 18} cy={802} r={iris} fill="#5b3a22" /><circle cx={cx + look * 18} cy={802} r={iris * 0.5} fill="#160c06" />
          <circle cx={cx + look * 18 + 8} cy={794} r={6} fill="#fff" />
          {expr === 'terror' && [0, 1, 2].map(i => <path key={i} d={`M${cx - 52} ${796 + i * 8} q14 ${4 - i * 3} 26 ${-2 + i}`} stroke="#d06060" strokeWidth={2} fill="none" opacity={0.7} />)}
          <rect x={cx - 60} y={800 - h - 2} width={120} height={10} fill="#00000022" /></g></g>}
      {h <= 6 && <path d={`M${cx - 50} 800 q50 ${expr === 'sleep' ? 22 : 10} 100 0`} stroke="#3a2214" strokeWidth={7} fill="none" strokeLinecap="round" />}
      <path d={`M${cx - 48} ${838} q48 18 96 0`} stroke="#9b6444" strokeWidth={5} fill="none" opacity={0.5} />
    </g>); };
  const mo = expr === 'terror' ? 0.75 + 0.15 * Math.sin(t * 9) : expr === 'scared' ? 0.35 : clamp(talk);
  return (<Frame bg={bg}>
    <defs><radialGradient id="yl" cx="0.35" cy="0.3" r="0.9"><stop offset="0" stopColor={light} stopOpacity="0.35" /><stop offset="1" stopColor={light} stopOpacity="0" /></radialGradient></defs>
    <rect width={FW} height={FH} fill="url(#yl)" />
    <g transform={`translate(${tremble},${breathe})`}>
      {/* buzo */}
      <path d="M60 1920 Q90 1560 300 1470 Q540 1410 780 1470 Q990 1560 1020 1920 Z" fill="#33505f" />
      <path d="M300 1470 Q540 1600 780 1470 Q700 1560 540 1580 Q380 1560 300 1470 Z" fill="#26404c" />
      <path d="M470 1560 L460 1760 M610 1560 L620 1760" stroke="#e7e2d8" strokeWidth={10} strokeLinecap="round" />
      {/* cuello */}
      <path d="M440 1180 L430 1480 Q540 1530 650 1480 L640 1180 Z" fill="#b47c57" />
      <path d="M440 1300 Q540 1360 640 1300 L640 1240 Q540 1300 440 1240 Z" fill="#9c6845" opacity={0.6} />
      {/* orejas */}
      <ellipse cx={282} cy={850} rx={38} ry={62} fill="#c08661" /><ellipse cx={798} cy={850} rx={38} ry={62} fill="#b47b56" />
      {/* cara */}
      <path d="M290 720 Q290 450 540 440 Q790 450 790 720 Q790 1010 700 1140 Q620 1240 540 1240 Q460 1240 380 1140 Q290 1010 290 720 Z" fill="#cc9169" />
      <path d="M640 470 Q790 520 790 720 Q790 1010 700 1140 Q620 1240 540 1240 Q690 1080 700 760 Q700 560 640 470 Z" fill="#b97e59" opacity={0.8} />
      <ellipse cx={400} cy={950} rx={48} ry={26} fill="#d9786a" opacity={expr === 'sleep' ? 0.25 : 0.12} /><ellipse cx={680} cy={950} rx={48} ry={26} fill="#d9786a" opacity={0.12} />
      {/* pelo */}
      <path d="M270 760 Q240 470 400 400 Q520 330 650 380 Q830 430 815 720 Q790 600 720 560 Q700 500 620 520 Q560 470 480 520 Q400 470 360 560 Q300 600 270 760 Z" fill="#241712" />
      <path d="M360 560 l-30 -80 l70 40 M480 520 l-10 -90 l60 70 M620 520 l30 -80 l20 90" fill="#241712" />
      {/* cejas */}
      <path d={`M330 ${720 - 6 * br} Q380 ${690 - 30 * br} 470 ${712 - 26 * br}`} stroke="#241712" strokeWidth={22} strokeLinecap="round" fill="none" />
      <path d={`M610 ${712 - 26 * br} Q700 ${690 - 30 * br} 750 ${720 - 6 * br}`} stroke="#241712" strokeWidth={22} strokeLinecap="round" fill="none" />
      {eye(400, 0)}{eye(680, 1)}
      {/* nariz */}
      <path d="M540 820 Q520 930 500 960 Q540 985 580 960" stroke="#a46c49" strokeWidth={8} fill="none" strokeLinecap="round" />
      {/* boca */}
      {mo > 0.05 ? <g><ellipse cx={540} cy={1070} rx={52 + 18 * mo} ry={12 + 60 * mo} fill="#3a1414" />
        <rect x={500 - 10 * mo} y={1060 - 60 * mo} width={80 + 20 * mo} height={14} rx={6} fill="#f1ece2" opacity={mo > 0.3 ? 1 : 0} />
        <ellipse cx={540} cy={1070 + 40 * mo} rx={30} ry={12 * mo} fill="#c0505a" /></g>
        : expr === 'hush' ? <path d="M490 1075 Q540 1060 590 1075" stroke="#7a3c30" strokeWidth={10} fill="none" strokeLinecap="round" />
        : <path d={`M480 ${1070} Q540 ${expr === 'sleep' || expr === 'calm' ? 1090 : 1062} 600 1070`} stroke="#7a3c30" strokeWidth={9} fill="none" strokeLinecap="round" />}
      {(expr === 'terror' || expr === 'scared') && <path d="M760 640 q14 30 0 46 q-14 -16 0 -46 Z" fill="#bfe3ff" opacity={0.85} />}
    </g>
  </Frame>);
};

// ---------------- el abuelo (bueno, en recuerdo) y la cosa que lo imita ----------------
export const Abuelo: React.FC<{t: number; cosa?: boolean; scream?: number; tilt?: number; bg?: string}> = ({t, cosa = false, scream = 0, tilt = 0, bg = '#120f0c'}) => {
  const skin = cosa ? '#8f9a86' : '#cf9a74', shade = cosa ? '#6d7867' : '#b98260';
  const bl = cosa ? 0 : blinkAt(t, 3);
  const sm = cosa ? 1 : 0.4; const mo = scream;
  const eye = (cx: number) => cosa
    ? <g><ellipse cx={cx} cy={830} rx={58 + 10 * mo} ry={48 + 14 * mo} fill="#050505" /><circle cx={cx + Math.sin(t * 2) * 6} cy={828} r={6 - 3 * mo} fill="#f2f2f2" />
        <path d={`M${cx - 60} ${780} q60 -26 120 0`} stroke="#3e4639" strokeWidth={8} fill="none" /></g>
    : <g><ellipse cx={cx} cy={830} rx={44} ry={28 * (1 - bl) + 2} fill="#f2ece0" />{bl < 0.5 && <><circle cx={cx} cy={832} r={19} fill="#4a3220" /><circle cx={cx} cy={832} r={9} fill="#120a05" /><circle cx={cx + 7} cy={825} r={5} fill="#fff" /></>}
        <path d={`M${cx - 52} 868 q52 22 104 0 M${cx - 48} 885 q48 16 96 0`} stroke={shade} strokeWidth={5} fill="none" /></g>;
  return (<Frame bg={bg}>
    <g transform={`rotate(${tilt} 540 900)`}>
      <path d="M40 1920 Q80 1540 300 1460 Q540 1410 780 1460 Q1000 1540 1040 1920 Z" fill={cosa ? '#24201c' : '#e9e0cc'} />
      <path d="M430 1440 L540 1660 L650 1440" fill={cosa ? '#16130f' : '#c9bfa8'} />
      <path d="M445 1170 L435 1470 Q540 1520 645 1470 L635 1170 Z" fill={shade} />
      {cosa && <path d="M450 1250 l40 30 l-20 40 M600 1230 l-30 50 l30 30" stroke="#3e4639" strokeWidth={5} fill="none" />}
      <ellipse cx={278} cy={880} rx={40} ry={70} fill={shade} /><ellipse cx={802} cy={880} rx={40} ry={70} fill={shade} />
      <path d={cosa ? 'M300 700 Q290 480 540 470 Q790 480 780 700 Q790 1050 700 1180 Q620 1270 540 1270 Q460 1270 380 1180 Q290 1050 300 700 Z'
                    : 'M295 720 Q295 470 540 465 Q785 470 785 720 Q785 1010 700 1140 Q620 1230 540 1230 Q460 1230 380 1140 Q295 1010 295 720 Z'} fill={skin} />
      <path d="M650 480 Q785 540 785 730 Q785 1010 700 1140 Q620 1230 540 1230 Q690 1060 700 760 Q700 580 650 480 Z" fill={shade} opacity={0.7} />
      {/* arrugas */}
      {[0, 1, 2].map(i => <path key={i} d={`M400 ${600 + i * 26} Q540 ${585 + i * 26} 680 ${600 + i * 26}`} stroke={shade} strokeWidth={6} fill="none" opacity={0.9} />)}
      <path d="M330 930 q-10 60 20 110 M750 930 q10 60 -20 110" stroke={shade} strokeWidth={7} fill="none" />
      {cosa && <path d="M340 640 l50 40 l-20 50 l40 30 M720 900 l-40 30 l30 40" stroke="#4b5546" strokeWidth={5} fill="none" />}
      {/* canas a los lados */}
      <path d="M290 760 Q270 640 320 600 Q330 700 300 800 Z M790 760 Q810 640 760 600 Q750 700 780 800 Z" fill={cosa ? '#9a9a90' : '#e8e6df'} />
      {/* cejas pobladas */}
      <path d="M340 760 Q400 730 470 752 M610 752 Q680 730 740 760" stroke={cosa ? '#b8b8ae' : '#efede6'} strokeWidth={20} strokeLinecap="round" fill="none" />
      {eye(405)}{eye(675)}
      <path d="M540 850 Q512 960 490 990 Q540 1018 590 990" stroke={shade} strokeWidth={9} fill="none" strokeLinecap="round" />
      {/* boca: sonrisa normal / sonrisa demasiado ancha / grito */}
      {mo > 0.05 ? <g><path d={`M${360 - 40 * mo} 1080 Q540 ${1010 - 40 * mo} ${720 + 40 * mo} 1080 Q700 ${1180 + 200 * mo} 540 ${1200 + 230 * mo} Q380 ${1180 + 200 * mo} ${360 - 40 * mo} 1080 Z`} fill="#0a0303" />
          {[...Array(12)].map((_, i) => <path key={i} d={`M${370 + i * 30} ${1072 - Math.sin(i / 11 * 3.14) * 40 * (1 + mo)} l14 ${40 + 20 * mo} l14 ${-40 - 20 * mo}`} fill="#e9e0c4" />)}
          {[...Array(10)].map((_, i) => <path key={'b' + i} d={`M${400 + i * 28} ${1190 + 200 * mo - Math.sin(i / 9 * 3.14) * 30} l13 ${-36 - 16 * mo} l13 ${36 + 16 * mo}`} fill="#d8ceae" />)}</g>
        : cosa ? <g><path d="M300 1040 Q540 1170 780 1040 Q540 1120 300 1040 Z" fill="#170606" />
            {[...Array(14)].map((_, i) => <rect key={i} x={330 + i * 31} y={1054 + Math.sin(i / 13 * 3.14) * 34} width={24} height={26} rx={3} fill="#ddd3b8" />)}
            <path d="M300 1040 l-20 -18 M780 1040 l20 -18" stroke="#3e1010" strokeWidth={6} /></g>
        : <path d={`M450 1085 Q540 ${1085 + 30 * sm} 630 1085`} stroke="#7a3c30" strokeWidth={9} fill="none" strokeLinecap="round" />}
      {/* bigote blanco */}
      <path d="M420 1040 Q470 1000 540 1030 Q610 1000 660 1040 Q640 1080 600 1062 Q560 1050 540 1060 Q520 1050 480 1062 Q440 1080 420 1040 Z" fill={cosa ? '#a7a79c' : '#f3f1ea'} opacity={mo > 0.3 ? 0 : 1} />
      {/* sombrero de paja */}
      <ellipse cx={540} cy={560} rx={380} ry={70} fill={cosa ? '#5d5240' : '#d9bd80'} />
      <path d="M330 560 Q330 360 540 350 Q750 360 750 560 Z" fill={cosa ? '#4f4535' : '#cfb173'} />
      <path d="M330 520 Q540 560 750 520 L750 560 Q540 600 330 560 Z" fill={cosa ? '#2a2018' : '#3a2a1c'} />
      {cosa && <path d="M200 580 l30 -20 l10 30 M860 570 l-20 -25 l-15 30" stroke="#2a2018" strokeWidth={6} fill="none" />}
    </g>
  </Frame>);
};

// ---------------- Canela (perra tipo shiba, vector) ----------------
export const Canela: React.FC<{t: number; mode: 'sleep' | 'scared' | 'stand'; x: number; y: number; s?: number; flip?: boolean}> = ({t, mode, x, y, s = 1, flip}) => {
  const tr = mode === 'scared' ? Math.sin(t * 47) * 2.5 : 0; const br = mode === 'sleep' ? 1 + Math.sin(t * 1.8) * 0.025 : 1;
  return (<g transform={`translate(${x + tr},${y}) scale(${(flip ? -1 : 1) * s},${s})`}>
    {mode === 'sleep' ? <g transform={`scale(1,${br})`}>
      <ellipse cx={0} cy={-55} rx={150} ry={62} fill="#d9873c" /><ellipse cx={-10} cy={-30} rx={110} ry={34} fill="#f1e3cc" />
      <path d="M120 -70 q60 -40 40 -100 q-30 50 -70 60 Z" fill="#d9873c" /><path d="M128 -80 q40 -30 30 -70" stroke="#f1e3cc" strokeWidth={14} fill="none" strokeLinecap="round" />
      <ellipse cx={-120} cy={-60} rx={62} ry={50} fill="#d9873c" /><ellipse cx={-150} cy={-45} rx={34} ry={22} fill="#f1e3cc" />
      <path d="M-150 -100 l-20 -50 l40 30 Z M-100 -105 l0 -50 l30 40 Z" fill="#c4742e" />
      <path d="M-145 -62 q12 8 24 0" stroke="#2a1608" strokeWidth={5} fill="none" /><circle cx={-178} cy={-46} r={7} fill="#1a0e06" />
    </g> : <g>
      {/* cola: enroscada arriba (normal) o metida entre las patas (miedo) */}
      {mode === 'scared' ? <path d="M120 -60 q40 30 10 60" stroke="#d9873c" strokeWidth={26} fill="none" strokeLinecap="round" />
        : <path d="M120 -150 q70 -40 40 -100 q-30 50 -70 60" stroke="#d9873c" strokeWidth={30} fill="none" strokeLinecap="round" />}
      <ellipse cx={0} cy={-120} rx={140} ry={mode === 'scared' ? 60 : 70} fill="#d9873c" />
      <ellipse cx={-20} cy={-90} rx={100} ry={30} fill="#f1e3cc" />
      {[-90, -40, 60, 105].map((lx, i) => <rect key={i} x={lx} y={-100} width={30} height={mode === 'scared' ? 80 : 100} rx={14} fill={i % 2 ? '#c4742e' : '#d9873c'} />)}
      {[-90, -40, 60, 105].map((lx, i) => <ellipse key={'p' + i} cx={lx + 15} cy={mode === 'scared' ? -22 : -2} rx={20} ry={10} fill="#f1e3cc" />)}
      <g transform={`translate(-140,${mode === 'scared' ? -120 : -190}) rotate(${mode === 'scared' ? 18 : 0})`}>
        <ellipse cx={0} cy={0} rx={72} ry={62} fill="#d9873c" /><ellipse cx={-30} cy={24} rx={44} ry={30} fill="#f1e3cc" />
        <path d={mode === 'scared' ? 'M10 -50 l50 -10 l-30 40 Z M-30 -55 l-10 -40 l40 20 Z' : 'M10 -50 l20 -60 l20 60 Z M-40 -52 l-10 -60 l40 45 Z'} fill="#c4742e" />
        <ellipse cx={-26} cy={-6} rx={mode === 'scared' ? 15 : 10} ry={mode === 'scared' ? 15 : 11} fill="#1a0e06" /><circle cx={-22} cy={-11} r={4} fill="#fff" />
        <ellipse cx={-70} cy={22} rx={11} ry={8} fill="#1a0e06" />
        {mode === 'scared' && <ellipse cx={-26} cy={-6} rx={19} ry={19} fill="none" stroke="#f1e3cc" strokeWidth={3} />}
      </g>
    </g>}
  </g>);
};

// ---------------- escenarios ----------------
// puerta vista desde adentro: cadena, mirilla, chapa; luz por debajo con sombras (patas o pies)
export const Door: React.FC<{t: number; shake?: number; feet?: 'paws' | 'feet' | 'none'; scratch?: number; light?: number; open?: number; day?: boolean; children?: any}> = ({t, shake = 0, feet = 'paws', scratch = 0, light = 1, open = 0, day = false, children}) => {
  const dx = shake * Math.sin(t * 70) * 6;
  const pawy = scratch * Math.abs(Math.sin(t * 11)) * 14;
  return (<Frame bg="#1b1e27">
    <defs>
      <linearGradient id="dl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe2a8" stopOpacity={0.55 * light} /><stop offset="1" stopColor="#ffe2a8" stopOpacity="0" /></linearGradient>
      <linearGradient id="dw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5e3c27" /><stop offset="1" stopColor="#4a2e1d" /></linearGradient>
    </defs>
    <rect width={FW} height={1480} fill={day ? '#8a8270' : '#262a35'} /><rect y={1480} width={FW} height={440} fill={day ? '#5a4632' : '#14161c'} />
    <rect x={0} y={1440} width={FW} height={40} fill="#1a1d25" />
    <rect x={265} y={290} width={550} height={1190} fill={day ? '#e8e2c8' : '#000'} />
    <g transform={`translate(${dx},0)`}>
      <rect x={235} y={260} width={610} height={1230} fill="#2e1c12" />
      <rect x={265} y={290} width={550} height={1190} fill={day ? '#e8e2c8' : '#000'} />
      <g transform={`translate(265,0) scale(${1 - 0.55 * open},1) translate(-265,0)`}>
      <rect x={265} y={290} width={550} height={1190} fill="url(#dw)" />
      <rect x={315} y={350} width={450} height={420} rx={6} fill="none" stroke="#3b2416" strokeWidth={14} />
      <rect x={315} y={850} width={450} height={540} rx={6} fill="none" stroke="#3b2416" strokeWidth={14} />
      <circle cx={540} cy={560} r={14} fill="#111" stroke="#9a8a6a" strokeWidth={5} />
      <rect x={700} y={890} width={50} height={110} rx={10} fill="#b7b2a6" /><circle cx={725} cy={930} r={10} fill="#333" />
      <rect x={690} y={1040} width={90} height={26} rx={13} fill="#c9c4b8" />
      {/* cadena */}
      <rect x={760} y={660} width={30} height={90} rx={6} fill="#c9a24a" /><rect x={640} y={690} width={40} height={24} rx={6} fill="#c9a24a" />
      {open < 0.05 && [...Array(6)].map((_, i) => <ellipse key={i} cx={680 + i * 15} cy={712 + Math.sin(i / 5 * 3.14) * 40 + Math.sin(t * 6) * shake * 6} rx={10} ry={6} fill="none" stroke="#e0bd62" strokeWidth={5} />)}
      </g>
      {open >= 0.05 && [...Array(7)].map((_, i) => <ellipse key={i} cx={775 + Math.sin(t * 3 + i) * 3} cy={760 + i * 16} rx={6} ry={10} fill="none" stroke="#e0bd62" strokeWidth={5} />)}
    </g>
    {/* luz por debajo y rayos en el piso */}
    <rect x={270} y={1478} width={540} height={10} fill="#ffe7b4" opacity={light} />
    <path d="M270 1488 L810 1488 L1000 1920 L80 1920 Z" fill="url(#dl)" />
    {feet === 'paws' && [0, 1].map(i => <ellipse key={i} cx={470 + i * 120} cy={1484 - (i ? pawy : 14 - pawy)} rx={34} ry={10} fill="#0d0d0d" />)}
    {feet === 'paws' && [0, 1].map(i => <path key={'s' + i} d={`M${440 + i * 140} 1490 L${380 + i * 220} 1920 L${470 + i * 220} 1920 L${500 + i * 140} 1490 Z`} fill="#000" opacity={0.55} />)}
    {feet === 'feet' && [0, 1].map(i => <path key={'f' + i} d={`M${400 + i * 200} 1490 L${330 + i * 290} 1920 L${450 + i * 290} 1920 L${480 + i * 200} 1490 Z`} fill="#000" opacity={0.7} />)}
    {children}
  </Frame>);
};
// cuarto con la cama: el muchacho dormido y Canela a los pies
export const Bedroom: React.FC<{t: number; awake?: number; day?: boolean; empty?: boolean}> = ({t, awake = 0, day = false, empty = false}) => (<Frame bg="#141a2b">
  <defs><linearGradient id="mn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#9fb7ff" stopOpacity="0.35" /><stop offset="1" stopColor="#9fb7ff" stopOpacity="0" /></linearGradient></defs>
  <rect width={FW} height={1250} fill={day ? '#9a8f78' : '#1c2438'} /><rect y={1250} width={FW} height={670} fill={day ? '#6a4c30' : '#2a2016'} />
  {[...Array(9)].map((_, i) => <rect key={i} x={0} y={1290 + i * 70} width={FW} height={4} fill="#1c150e" />)}
  <rect x={640} y={300} width={300} height={380} fill="#0b1226" stroke="#3a2a1c" strokeWidth={18} /><path d="M790 300 V680 M640 490 H940" stroke="#3a2a1c" strokeWidth={10} />
  {day ? <rect x={649} y={309} width={282} height={362} fill="#ffe9b8" /> : <circle cx={720} cy={380} r={36} fill="#e8ecff" opacity={0.85} />}
  <path d="M640 680 L940 680 L700 1500 L60 1500 Z" fill="url(#mn)" />
  {/* cama */}
  <rect x={60} y={980} width={60} height={420} rx={8} fill="#4a2f1d" /><rect x={960} y={1100} width={50} height={300} rx={8} fill="#4a2f1d" />
  <rect x={80} y={1150} width={920} height={200} rx={20} fill="#5a3a24" />
  <rect x={95} y={1090} width={890} height={90} rx={30} fill="#e9e3d6" />
  <ellipse cx={240} cy={1080} rx={150} ry={60} fill="#f6f2ea" />
  {/* muchacho dormido: cabeza en la almohada, cobija */}
  {!empty && <g transform={`translate(0,${-60 * awake}) rotate(${-22 * awake} 260 1040)`}>
    <ellipse cx={260} cy={1015} rx={92} ry={84} fill="#cc9169" />
    <path d="M168 1010 Q170 920 260 920 Q340 925 352 990 Q300 960 250 975 Q200 960 168 1010 Z" fill="#241712" />
    {awake < 0.5 ? <path d="M230 1030 q18 12 36 0" stroke="#3a2214" strokeWidth={6} fill="none" /> : <g><ellipse cx={248} cy={1028} rx={14} ry={14} fill="#f4efe6" /><circle cx={252} cy={1030} r={7} fill="#160c06" /></g>}
  </g>}
  <path d={empty ? 'M200 1100 Q500 1080 760 1095 Q900 1100 990 1110 L990 1190 L200 1190 Z' : `M300 ${1060 - 30 * awake} Q500 ${1000 + Math.sin(t * 1.6) * 6} 760 1040 Q900 1050 990 1080 L990 1190 L300 1190 Z`} fill="#8a2f2a" />
  <path d="M300 1100 Q600 1080 990 1120" stroke="#6e2420" strokeWidth={8} fill="none" />
  {!empty && <Canela t={t} mode={awake > 0.5 ? 'stand' : 'sleep'} x={830} y={1080} s={0.7} />}
</Frame>);
// mesa con Canela escondida debajo
export const UnderTable: React.FC<{t: number}> = ({t}) => (<Frame bg="#1a1610">
  <defs><radialGradient id="lp" cx="0.8" cy="0.2" r="0.8"><stop offset="0" stopColor="#ffb766" stopOpacity="0.45" /><stop offset="1" stopColor="#ffb766" stopOpacity="0" /></radialGradient></defs>
  <rect width={FW} height={1600} fill="#2c2519" /><rect y={1600} width={FW} height={320} fill="#3a2a1a" /><rect width={FW} height={FH} fill="url(#lp)" />
  <rect x={40} y={1340} width={1000} height={60} rx={10} fill="#5c3b22" /><rect x={40} y={1400} width={1000} height={30} fill="#3e2716" />
  <rect x={100} y={1430} width={50} height={490} fill="#4e321d" /><rect x={930} y={1430} width={50} height={490} fill="#4e321d" />
  <rect x={150} y={1430} width={780} height={490} fill="#000" opacity={0.45} />
  <ellipse cx={540} cy={1860} rx={420} ry={34} fill="#000" opacity={0.4} />
  <Canela t={t} mode="scared" x={560} y={1850} s={1.15} />
</Frame>);
// ventana desde adentro: afuera el corredor y la cosa en cuatro patas
export const WindowOut: React.FC<{t: number; crawl?: number; near?: number; show?: boolean; pass?: number; car?: number; mom?: number}> = ({t, crawl = 0, near = 0, show = true, pass = -1, car = 0, mom = -1}) => {
  const x = 60 + 180 * crawl; const bob = Math.abs(Math.sin(t * 5)) * 10;
  return (<Frame bg="#0a0d16">
    <rect width={FW} height={FH} fill="#151a26" />
    <rect x={130} y={330} width={820} height={1150} fill="#22345e" />
    {/* afuera: corredor con pilares, piso, luz de luna */}
    <rect x={130} y={1180} width={820} height={300} fill="#3a4a6a" />
    <ellipse cx={540} cy={1250} rx={420} ry={90} fill="#8fa6d8" opacity={0.25} />
    {[210, 520, 830].map(px => <rect key={px} x={px} y={330} width={36} height={860} fill="#0a0e18" />)}
    <rect x={130} y={330} width={820} height={70} fill="#070a12" />
    {car > 0 && <g opacity={car}><ellipse cx={300 + 300 * car} cy={1220} rx={260} ry={60} fill="#fff6d0" opacity={0.35} /><circle cx={260 + 300 * car} cy={1215} r={26} fill="#fffbe8" /><circle cx={420 + 300 * car} cy={1215} r={26} fill="#fffbe8" />
      <path d={`M${260 + 300 * car} 1215 L130 1000 L130 1480 Z`} fill="#fff6d0" opacity={0.12} /></g>}
    {pass >= 0 && pass <= 1 && <g transform={`translate(${-200 + 1300 * pass},0)`}><ellipse cx={0} cy={760} rx={110} ry={130} fill="#000" /><path d="M-160 1180 Q-150 880 0 860 Q150 880 160 1180 Z" fill="#000" /><ellipse cx={0} cy={640} rx={150} ry={26} fill="#000" /></g>}
    {mom >= 0 && <g transform={`translate(${200 + 380 * mom},${1190})`}>
      <path d="M-50 0 L-40 -260 Q-60 -420 0 -430 Q60 -420 40 -260 L50 0 Z" fill="#000" /><ellipse cx={0} cy={-470} rx={44} ry={52} fill="#000" />
      <path d="M-44 -480 Q-70 -380 -50 -300 L-30 -300 Q-40 -400 -30 -470 Z M44 -480 Q70 -380 50 -300 L30 -300 Q40 -400 30 -470 Z" fill="#000" />
      <circle cx={-14} cy={-470} r={4} fill="#fff" /><circle cx={14} cy={-470} r={4} fill="#fff" /></g>}
    {show && <g transform={`translate(${x},${1200 - bob}) scale(${1.25 + 0.6 * near})`} opacity={0.98}>
      {/* silueta: espalda larga, brazos y piernas como palos, sombrero */}
      <path d="M0 0 Q60 -150 260 -150 Q330 -150 360 -110 L380 -60 Q300 -100 230 -95 Q120 -90 60 0 Z" fill="#000" />
      <path d={`M40 0 L${20 + Math.sin(t * 5) * 20} 0 L-10 -10 M90 -60 L60 0 M300 -110 L${330 + Math.sin(t * 5 + 1) * 25} 0 M340 -120 L390 0`} stroke="#000" strokeWidth={18} strokeLinecap="round" />
      <ellipse cx={400} cy={-120} rx={48} ry={40} fill="#000" />
      <ellipse cx={400} cy={-156} rx={80} ry={14} fill="#000" /><path d="M360 -156 Q365 -200 400 -202 Q438 -200 442 -156 Z" fill="#000" />
      <circle cx={420} cy={-122} r={5} fill="#fff" /><circle cx={392} cy={-122} r={5} fill="#fff" />
    </g>}
    {/* reflejo del vidrio y marco */}
    <path d="M150 360 L420 360 L180 900 L150 900 Z" fill="#fff" opacity={0.04} />
    <rect x={130} y={330} width={820} height={1150} fill="none" stroke="#3a2a1c" strokeWidth={36} />
    <path d="M540 330 V1480 M130 900 H950" stroke="#3a2a1c" strokeWidth={22} />
    <rect x={80} y={1480} width={920} height={50} fill="#3a2a1c" />
    <path d="M0 0 L140 0 Q170 700 90 1920 L0 1920 Z" fill="#5a1f22" /><path d="M1080 0 L940 0 Q910 700 990 1920 L1080 1920 Z" fill="#5a1f22" />
  </Frame>);
};
// retrato en la pared (recuerdo del abuelo)
export const Portrait: React.FC<{t: number; flick?: number}> = ({t, flick = 0}) => {
  const off = flick > 0 && Math.sin(t * 29) > 0.6;
  return (<AbsoluteFill style={{background: '#16120d'}}>
    <div style={{position: 'absolute', left: 140, top: 330, width: 800, height: 1060, border: '34px solid #5a3a20', boxShadow: '0 0 0 10px #2a1a0e, 0 40px 80px rgba(0,0,0,.6)', overflow: 'hidden', background: '#000'}}>
      <div style={{position: 'absolute', left: -140, top: -330, width: FW, height: FH, transform: 'scale(0.82)', transformOrigin: '540px 900px', filter: 'sepia(0.9) contrast(1.05)', opacity: off ? 0.3 : 1}}><Abuelo t={t} bg="#3a2c1c" /></div>
    </div>
  </AbsoluteFill>);
};

// ---------------- interfaz arriba: reloj 3:00, cuenta regresiva, regla, retrato en círculo ----------------
const Flag: React.FC = () => (<svg width={46} height={30} style={{borderRadius: 4}}><rect width={46} height={15} fill="#FCD116" /><rect y={15} width={46} height={8} fill="#003893" /><rect y={23} width={46} height={7} fill="#CE1126" /></svg>);
export const Clock: React.FC<{label?: string}> = ({label = '3:00'}) => (
  <div style={{position: 'absolute', left: 46, top: 64, display: 'flex', alignItems: 'center', gap: 14}}><Flag />
    <div style={{fontFamily: F, fontWeight: 900, fontSize: 46, color: '#ff3b3b', textShadow: '0 3px 8px rgba(0,0,0,.7)'}}>{label}</div></div>);
export const Timer: React.FC<{secs: number; a?: number}> = ({secs, a = 1}) => {
  const s = Math.max(0, Math.ceil(secs)); const urgent = s <= 10;
  return (<div style={{position: 'absolute', right: 46, top: 52, opacity: a, border: '5px solid #ff2a2a', borderRadius: 18, background: 'rgba(10,0,0,.75)', padding: '6px 22px 10px', textAlign: 'center',
    transform: urgent && s % 2 === 0 ? 'scale(1.06)' : undefined}}>
    <div style={{fontFamily: F, fontWeight: 900, fontSize: 20, color: '#ff6a6a', letterSpacing: 2}}>TE QUEDAN</div>
    <div style={{fontFamily: F, fontWeight: 900, fontSize: 60, color: '#ff2a2a', lineHeight: 1}}>{`${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`}</div></div>);
};
export const Rule: React.FC<{t: number; t0: number; n: number; title: string; sub: string}> = ({t, t0, n, title, sub}) => {
  const a = ramp(t, t0, 0.25); if (a <= 0) return null;
  return (<div style={{position: 'absolute', top: 230, width: FW, textAlign: 'center', opacity: a, transform: `scale(${0.8 + 0.2 * a})`}}>
    <span style={{display: 'inline-block', background: '#e01e2a', color: '#fff', fontFamily: F, fontWeight: 900, fontSize: 40, padding: '6px 22px', borderRadius: 10, transform: 'rotate(-3deg)'}}>{`REGLA Nº${n}`}</span>
    <div style={{fontFamily: F, fontWeight: 900, fontSize: 96, color: '#fff', marginTop: 14, lineHeight: 1, WebkitTextStroke: '10px #000', paintOrder: 'stroke fill'}}>{title}</div>
    <div style={{fontFamily: F, fontWeight: 900, fontSize: 36, color: '#ffd23a', marginTop: 12, WebkitTextStroke: '6px #000', paintOrder: 'stroke fill'}}>{sub}</div></div>);
};
export const Inset: React.FC<{t: number; t0: number; children: any; red?: boolean}> = ({t, t0, children, red = true}) => {
  const a = ramp(t, t0, 0.3); if (a <= 0) return null;
  return (<div style={{position: 'absolute', left: 790, top: 820, width: 240, height: 240, borderRadius: 120, overflow: 'hidden', border: `8px solid ${red ? '#e0303a' : '#d9bd80'}`,
    boxShadow: '0 10px 30px rgba(0,0,0,.7)', opacity: a, transform: `scale(${0.6 + 0.4 * a})`, background: '#000'}}>
    <div style={{position: 'absolute', left: -420, top: -765, width: FW, height: FH, transform: 'scale(0.3)', transformOrigin: '540px 900px'}}>{children}</div></div>);
};

// debajo de la cama: tablas arriba, piso, Canela al lado; pasan patas o pies; la cosa se agacha a mirarte
export const UnderBed: React.FC<{t: number; dog?: boolean; legs?: 'none' | 'paws' | 'feet'; walk?: number; peek?: number; children?: any}> = ({t, dog = true, legs = 'none', walk = 0, peek = 0, children}) => {
  const lx = 1200 - 900 * walk; const st = Math.sin(t * 6);
  return (<Frame bg="#07080c">
    <defs><linearGradient id="ub" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a2340" /><stop offset="1" stopColor="#0c1020" /></linearGradient></defs>
    <rect y={760} width={FW} height={700} fill="url(#ub)" />
    <path d="M0 1460 L1080 1460 L1080 1920 L0 1920 Z" fill="#120d09" />
    {[...Array(7)].map((_, i) => <path key={i} d={`M0 ${1500 + i * 60} L1080 ${1500 + i * 60}`} stroke="#0a0705" strokeWidth={5} />)}
    <rect width={FW} height={780} fill="#0a0604" />
    {[...Array(6)].map((_, i) => <rect key={i} x={0} y={620 + i * 28} width={FW} height={14} fill="#1f140c" />)}
    <rect x={0} y={760} width={FW} height={40} fill="#2a1a0e" /><rect x={0} y={780} width={60} height={700} fill="#2a1a0e" /><rect x={1020} y={780} width={60} height={700} fill="#2a1a0e" />
    {legs === 'paws' && [0, 1, 2, 3].map(i => <g key={i} transform={`translate(${lx + i * 70 + (i % 2) * st * 20},${1440})`}><rect x={-14} y={-250} width={28} height={250} rx={12} fill="#c4742e" /><ellipse cx={0} cy={0} rx={24} ry={12} fill="#f1e3cc" /></g>)}
    {legs === 'feet' && [0, 1].map(i => <g key={i} transform={`translate(${lx + i * 160 + i * st * 30},${1440})`}><rect x={-26} y={-640} width={52} height={640} rx={20} fill="#7d8676" />
      <path d="M-30 -10 L60 -14 Q80 0 60 8 L-30 8 Z" fill="#7d8676" />{[0, 1, 2, 3].map(j => <path key={j} d={`M${40 + j * 8} -6 l26 -2`} stroke="#3c4238" strokeWidth={4} />)}</g>)}
    {peek > 0 && <g transform={`translate(540,${300 + 700 * peek}) rotate(180)`}><g transform="scale(0.6) translate(-540,-900)">{children}</g></g>}
    {dog && <Canela t={t} mode="scared" x={300} y={1700} s={1.0} />}
    <ellipse cx={540} cy={1900} rx={600} ry={60} fill="#000" opacity={0.6} />
  </Frame>);
};
// celular con el mensaje (luz azul en la cara)
export const Phone: React.FC<{t: number; t0: number; from: string; msg: string; time?: string}> = ({t, t0, from, msg, time = '3:14'}) => {
  const a = ramp(t, t0, 0.3); const bz = t > t0 && t < t0 + 1 ? Math.sin(t * 90) * 4 : 0;
  return (<Frame bg="#03040a">
    <defs><radialGradient id="ph" cx="0.5" cy="0.45" r="0.6"><stop offset="0" stopColor="#7fb0ff" stopOpacity={0.35 * a} /><stop offset="1" stopColor="#7fb0ff" stopOpacity="0" /></radialGradient></defs>
    <rect width={FW} height={FH} fill="url(#ph)" />
    <g transform={`translate(${bz},0) rotate(-6 540 1000)`}>
      <path d="M300 1500 Q260 1700 300 1920 L780 1920 Q820 1700 760 1500 Z" fill="#b47c57" />
      <rect x={330} y={520} width={420} height={860} rx={56} fill="#111" />
      <rect x={350} y={560} width={380} height={780} rx={40} fill={a > 0 ? '#1b2a4a' : '#05070c'} />
      {a > 0 && <g opacity={a}><text x={540} y={700} textAnchor="middle" fill="#fff" fontFamily="Montserrat" fontWeight={800} fontSize={72}>{time}</text>
        <rect x={375} y={780} width={330} height={190} rx={26} fill="#f2f2f2" />
        <text x={400} y={828} fill="#333" fontFamily="Montserrat" fontWeight={800} fontSize={28}>{from}</text>
        {msg.split('|').map((m, i) => <text key={i} x={400} y={875 + i * 38} fill="#111" fontFamily="Montserrat" fontWeight={600} fontSize={30}>{m}</text>)}</g>}
      <path d="M300 1200 Q250 1250 280 1400 L340 1380 Q330 1270 360 1230 Z M780 1180 Q830 1250 800 1400 L740 1380 Q750 1270 720 1230 Z" fill="#b47c57" />
    </g>
  </Frame>);
};
// la cosa con la cara de Canela (primer plano)
export const CosaPerra: React.FC<{t: number; scream?: number; talk?: number; bg?: string}> = ({t, scream = 0, talk = 0, bg = '#0a0303'}) => {
  const mo = Math.max(scream, talk * 0.4);
  return (<Frame bg={bg}>
    <path d="M140 1920 Q200 1500 380 1400 L700 1400 Q880 1500 940 1920 Z" fill="#6f766a" />
    <path d="M400 1200 L380 1440 L700 1440 L680 1200 Z" fill="#6f766a" />
    <path d="M260 560 L220 200 L460 420 Z M820 560 L860 200 L620 420 Z" fill="#9c5a22" /><path d="M280 520 L260 290 L410 430 Z M800 520 L820 290 L670 430 Z" fill="#3a2010" />
    <path d="M220 760 Q220 420 540 400 Q860 420 860 760 Q880 1060 700 1240 Q540 1330 380 1240 Q200 1060 220 760 Z" fill="#c4742e" />
    <path d="M330 900 Q300 1150 540 1240 Q780 1150 750 900 Q700 1060 540 1080 Q380 1060 330 900 Z" fill="#e4d3b6" />
    {[0, 1, 2, 3].map(i => <path key={i} d={`M${300 + i * 140} 600 l30 40`} stroke="#7a4518" strokeWidth={6} />)}
    {[400, 680].map(cx => <g key={cx}><ellipse cx={cx} cy={780} rx={74 + 10 * mo} ry={60 + 12 * mo} fill="#030303" /><circle cx={cx + Math.sin(t * 3) * 5} cy={780} r={5} fill="#fff" /></g>)}
    <ellipse cx={540} cy={930} rx={48} ry={34} fill="#120804" />
    {/* boca de persona: demasiados dientes */}
    <path d={`M330 ${1040} Q540 ${1110 + 160 * mo} 750 1040 Q540 ${1010 - 30 * mo} 330 1040 Z`} fill="#140404" />
    {[...Array(14)].map((_, i) => <rect key={i} x={350 + i * 28} y={1030 + Math.sin(i / 13 * 3.14) * 22} width={22} height={24 + 16 * mo} rx={4} fill="#e8dfc4" />)}
    {mo > 0.2 && [...Array(12)].map((_, i) => <rect key={'b' + i} x={375 + i * 28} y={1060 + 140 * mo - Math.sin(i / 11 * 3.14) * 20} width={22} height={22} rx={4} fill="#d8ceae" />)}
  </Frame>);
};
// borde del monte de día: solo el collar
export const Collar: React.FC<{t: number}> = ({t}) => (<Frame bg="#9fb3c4">
  <rect width={FW} height={900} fill="#a9bccb" /><path d="M0 900 Q300 760 600 860 Q850 930 1080 820 L1080 1920 L0 1920 Z" fill="#3f6b3a" />
  {[...Array(9)].map((_, i) => <g key={i} transform={`translate(${60 + i * 120},${780 + (i % 3) * 30})`}><rect x={-10} y={-40} width={20} height={120} fill="#3a2a1a" /><path d="M-80 -20 L0 -260 L80 -20 Z" fill={i % 2 ? '#2b4a2a' : '#24402a'} /></g>)}
  <path d="M0 1100 Q540 1000 1080 1120 L1080 1920 L0 1920 Z" fill="#4f7a40" />
  {[...Array(40)].map((_, i) => <path key={i} d={`M${(i * 97) % 1080} ${1150 + (i * 53) % 700} l8 -40 l8 40`} fill="#5e8c4a" />)}
  <g transform={`translate(560,1420) rotate(-12)`}>
    <ellipse cx={0} cy={0} rx={210} ry={70} fill="none" stroke="#c0282d" strokeWidth={34} /><ellipse cx={0} cy={0} rx={210} ry={70} fill="none" stroke="#8a1c20" strokeWidth={8} strokeDasharray="20 30" />
    <circle cx={30} cy={96} r={44} fill="#d9b24a" stroke="#8a6a1c" strokeWidth={6} /><text x={30} y={108} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={26} fill="#5a4210">CANELA</text>
  </g>
</Frame>);
// la finca abandonada (fachada)
export const Finca: React.FC<{t: number; night?: boolean}> = ({t, night = false}) => (<Frame bg={night ? '#0c1222' : '#8e98a2'}>
  <rect width={FW} height={1100} fill={night ? '#121a30' : '#97a2ab'} />
  <path d="M0 1100 L1080 1100 L1080 1920 L0 1920 Z" fill={night ? '#1a2416' : '#55663f'} />
  <path d="M90 700 L540 380 L990 700 Z" fill="#6a2e22" /><rect x={140} y={700} width={800} height={520} fill={night ? '#6a6458' : '#cfc6b0'} />
  <rect x={140} y={1120} width={800} height={100} fill="#3d4a3a" />
  <rect x={460} y={860} width={160} height={360} fill="#2a1a10" />
  {[220, 720].map(x => <g key={x}><rect x={x} y={820} width={140} height={150} fill="#1b1410" /><path d={`M${x - 10} 840 L${x + 150} 950 M${x - 10} 950 L${x + 150} 840`} stroke="#7a5a3a" strokeWidth={16} /></g>)}
  {[...Array(30)].map((_, i) => <path key={i} d={`M${(i * 71) % 1080} ${1230 + (i * 37) % 600} l10 -70 l10 70`} fill={night ? '#22301c' : '#6f8450'} />)}
</Frame>);

// =====================================================================================
// «Alerta de emergencia» (4-dic): celular con alerta, edificio de ladrillo de enfrente (Bogotá), la cosa flaca,
// doña Gloria (vecina del 502), mirilla, dedos por debajo de la puerta, llaves, vela en el pasillo.
// =====================================================================================
// celular con la alerta de emergencia (o la noticia de la mañana)
export const AlertPhone: React.FC<{t: number; t0: number; head: string; time: string; lines: string[]; kind?: 'red' | 'blue'; big?: string; day?: boolean}> =
  ({t, t0, head, time, lines, kind = 'red', big, day = false}) => {
  const a = ramp(t, t0, 0.25); const bz = t > t0 && t < t0 + 1.6 ? Math.sin(t * 95) * 6 : 0;
  const red = kind === 'red'; const pulse = red ? 0.22 + 0.2 * Math.abs(Math.sin(t * 5)) : 0.18;
  const col = red ? '#d3202b' : '#1f5fbf';
  return (<Frame bg={day ? '#2a3140' : '#04050a'}>
    <defs><radialGradient id="ap" cx="0.5" cy="0.42" r="0.65"><stop offset="0" stopColor={red ? '#ff2a2a' : '#7fb0ff'} stopOpacity={pulse * a} /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient></defs>
    <rect width={FW} height={FH} fill="url(#ap)" />
    <g transform={`translate(${bz},0) rotate(-4 540 1000)`}>
      <path d="M290 1500 Q250 1700 290 1920 L790 1920 Q830 1700 770 1500 Z" fill="#b47c57" />
      <rect x={320} y={420} width={440} height={940} rx={60} fill="#0c0c0e" stroke="#2a2a30" strokeWidth={6} />
      <rect x={340} y={460} width={400} height={860} rx={44} fill={a > 0 ? (day ? '#dfe6f0' : '#10131c') : '#05070c'} />
      <rect x={490} y={476} width={100} height={22} rx={11} fill="#000" />
      {a > 0 && <g opacity={a}>
        <text x={540} y={600} textAnchor="middle" fill={day ? '#1a1f2a' : '#fff'} fontFamily={F} fontWeight={800} fontSize={84}>{time}</text>
        <rect x={360} y={650} width={360} height={110} rx={22} fill={col} />
        <path d="M398 728 l24 -44 l24 44 Z" fill="#fff" /><text x={422} y={722} textAnchor="middle" fill={col} fontFamily={F} fontWeight={900} fontSize={30}>!</text>
        <text x={458} y={697} fill="#fff" fontFamily={F} fontWeight={900} fontSize={head.length > 18 ? 20 : 25}>{head}</text>
        <text x={458} y={735} fill="#ffd9d9" fontFamily={F} fontWeight={700} fontSize={22}>{red ? 'EXTREMA · AHORA' : 'HACE 3 HORAS'}</text>
        <rect x={360} y={750} width={360} height={big ? 430 : 330} rx={22} fill="#f4f1ec" />
        <rect x={360} y={750} width={360} height={30} fill="#f4f1ec" />
        {lines.map((m, i) => <text key={i} x={384} y={812 + i * 40} fill="#16161a" fontFamily={F} fontWeight={i === 0 ? 900 : 600} fontSize={i === 0 ? 31 : 27}>{m}</text>)}
        {big && <text x={540} y={812 + lines.length * 40 + 70} textAnchor="middle" fill="#d3202b" fontFamily={F} fontWeight={900} fontSize={64}>{big}</text>}
      </g>}
      <path d="M290 1200 Q240 1250 270 1400 L330 1380 Q320 1270 350 1230 Z M790 1180 Q840 1250 810 1400 L750 1380 Q760 1270 730 1230 Z" fill="#b47c57" />
    </g>
  </Frame>);
};

// la cosa flaca trepando (silueta pequeña, para el edificio)
const Climber: React.FC<{t: number; x: number; y: number; s?: number; ph?: number}> = ({t, x, y, s = 1, ph = 0}) => {
  const a = Math.sin(t * 4 + ph); const L = 150;
  return (<g transform={`translate(${x},${y}) scale(${s})`} fill="#030405" stroke="#030405" strokeLinecap="round">
    <path d="M0 0 L0 -260" strokeWidth={16} />
    <ellipse cx={0} cy={-300} rx={22} ry={44} />
    <path d={`M0 -230 L${-70 - 20 * a} ${-230 - L * (0.7 + 0.3 * a)} M0 -230 L${70 - 20 * a} ${-230 - L * (0.7 - 0.3 * a)}`} strokeWidth={11} fill="none" />
    <path d={`M${-70 - 20 * a} ${-230 - L * (0.7 + 0.3 * a)} l-18 -30 M${70 - 20 * a} ${-230 - L * (0.7 - 0.3 * a)} l18 -30`} strokeWidth={6} fill="none" />
    <path d={`M0 0 L${-60} ${-40 + 40 * a} L${-55} ${90 + 20 * a} M0 0 L60 ${-40 - 40 * a} L55 ${90 - 20 * a}`} strokeWidth={12} fill="none" />
    <circle cx={-8} cy={-310} r={4.5} fill="#f4f4f4" stroke="none" /><circle cx={9} cy={-310} r={4.5} fill="#f4f4f4" stroke="none" />
  </g>);
};
// edificio de ladrillo de enfrente visto desde tu ventana (lluvia, cerros); piso 9 con árbol de Navidad
export const Building: React.FC<{t: number; off?: number; climb?: number; many?: boolean; dawn?: boolean; frame?: boolean}> = ({t, off = 0, climb = -1, many = false, dawn = false, frame = true}) => {
  const wy = (n: number) => 1780 - (n - 1) * 150;
  const rnd = (i: number) => (Math.sin(i * 91.7) * 43758.5) % 1;
  return (<Frame bg={dawn ? '#d9a47c' : '#0a0f1e'}>
    <defs><linearGradient id="bsky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={dawn ? '#7f93b4' : '#070b16'} /><stop offset="1" stopColor={dawn ? '#f2b98a' : '#17203a'} /></linearGradient></defs>
    <rect width={FW} height={FH} fill="url(#bsky)" />
    <path d="M0 520 Q120 380 260 430 Q380 300 520 390 Q660 250 800 360 Q930 300 1080 400 L1080 900 L0 900 Z" fill={dawn ? '#56677e' : '#0d1428'} />
    <rect x={170} y={220} width={740} height={1700} fill={dawn ? '#9a4e31' : '#4a2518'} />
    {[...Array(56)].map((_, i) => <rect key={i} x={170} y={240 + i * 30} width={740} height={3} fill="#000" opacity={0.18} />)}
    <rect x={150} y={200} width={780} height={30} fill={dawn ? '#6b3622' : '#2e160e'} />
    <rect x={700} y={120} width={130} height={90} fill={dawn ? '#5b5f66' : '#1b1e26'} />
    {[...Array(10)].map((_, f) => [0, 1, 2, 3].map(c => { const n = f + 1, x = 225 + c * 175, y = wy(n);
      const tree = n === 9 && c === 2; const r = rnd(n * 7 + c);
      const darkAt = (10 - n) / 10 + r * 0.06; const lit = tree || (!dawn && r > -0.25 && off <= darkAt);
      return (<g key={`${f}-${c}`}>
        <rect x={x} y={y} width={120} height={92} fill={tree ? '#3a1a10' : lit ? (r > 0.4 ? '#ffd98a' : '#f6c46e') : dawn ? '#9fb0c4' : '#0e1220'} />
        {tree && <g><path d={`M${x + 60} ${y + 10} L${x + 100} ${y + 88} L${x + 20} ${y + 88} Z`} fill="#1f6b33" />
          {[...Array(9)].map((_, k) => <circle key={k} cx={x + 38 + (k % 3) * 22 + (k > 5 ? 0 : 0)} cy={y + 36 + Math.floor(k / 3) * 18} r={5}
            fill={['#ff3b3b', '#ffd23a', '#3bd1ff', '#7dff6a'][(k + Math.floor(t * 3)) % 4]} />)}
          <rect x={x} y={y} width={120} height={92} fill="#ffb04a" opacity={0.18 + 0.08 * Math.sin(t * 6)} /></g>}
        {lit && !tree && <rect x={x + (r > 0.5 ? 70 : 0)} y={y} width={50} height={92} fill="#c7843c" opacity={0.45} />}
        <rect x={x - 6} y={y + 92} width={132} height={10} fill="#2a140c" />
        <path d={`M${x + 60} ${y} V${y + 92}`} stroke="#2a140c" strokeWidth={5} />
      </g>); }))}
    {climb >= 0 && <Climber t={t} x={640} y={1950 - climb * 1170} s={0.95} />}
    {many && [[300, 1500, 0.8, 1], [820, 1200, 0.7, 2.2], [470, 900, 0.65, 3.1], [760, 1700, 0.9, 0.5]].map(([x, y, s, p], i) =>
      <Climber key={i} t={t} x={x} y={y - ((t * 40 + i * 90) % 200)} s={s} ph={p} />)}
    {!dawn && [...Array(70)].map((_, i) => { const x = (i * 157) % 1080, y = ((i * 263) + t * 1500) % 1920;
      return <path key={i} d={`M${x} ${y} l-8 46`} stroke="#9fb4e0" strokeWidth={2.5} opacity={0.35} />; })}
    {frame && <g>
      <rect x={60} y={150} width={960} height={1650} fill="none" stroke="#2e2118" strokeWidth={44} />
      <path d="M540 150 V1800" stroke="#2e2118" strokeWidth={26} />
      <rect x={20} y={1800} width={1040} height={60} fill="#2e2118" />
      <path d="M0 0 L110 0 Q150 800 70 1920 L0 1920 Z" fill="#3c2a52" /><path d="M1080 0 L970 0 Q930 800 1010 1920 L1080 1920 Z" fill="#3c2a52" />
      <path d="M90 170 L360 170 L120 800 L90 800 Z" fill="#fff" opacity={0.035} />
    </g>}
  </Frame>);
};

// la cosa flaca, primer plano: cara larguísima, ojos negros, sin nariz, boca vertical, dedos larguísimos
export const FlacoFace: React.FC<{t: number; scream?: number; burn?: number; talk?: number; bg?: string; s?: number}> = ({t, scream = 0, burn = 0, talk = 0, bg = '#050308', s = 1}) => {
  const mo = Math.max(scream, talk * 0.35); const sk = '#cdc8bb', sh = '#9d988c';
  const finger = (sx: number, sy: number, ex: number, ey: number, bend: number, k: number) => {
    const mx = (sx + ex) / 2 + bend, my = (sy + ey) / 2; return (<g key={k}>
      <path d={`M${sx} ${sy} Q${mx} ${my} ${ex} ${ey}`} stroke={sh} strokeWidth={30} fill="none" strokeLinecap="round" />
      <path d={`M${sx} ${sy} Q${mx} ${my} ${ex} ${ey}`} stroke={sk} strokeWidth={22} fill="none" strokeLinecap="round" />
      <circle cx={mx * 0.5 + (sx + ex) / 4} cy={my * 0.5 + (sy + ey) / 4} r={15} fill={sh} />
      <ellipse cx={ex} cy={ey} rx={10} ry={14} fill="#2a2620" /></g>); };
  const wig = Math.sin(t * 7) * 8;
  return (<Frame bg={bg}>
    <g transform={`translate(540,900) scale(${s}) translate(-540,-900)`}>
      <path d="M470 1250 L455 1920 L625 1920 L610 1250 Z" fill={sh} />
      <path d="M120 1920 Q200 1600 455 1560 L625 1560 Q880 1600 960 1920 Z" fill="#1a1814" />
      <path d="M540 150 Q780 170 790 600 Q800 1000 660 1260 Q600 1360 540 1360 Q480 1360 420 1260 Q280 1000 290 600 Q300 170 540 150 Z" fill={sk} />
      <path d="M650 190 Q790 300 790 600 Q800 1000 660 1260 Q600 1360 540 1360 Q690 1100 700 700 Q705 380 650 190 Z" fill={sh} opacity={0.75} />
      <path d="M360 980 Q420 1050 450 1180 M720 980 Q660 1050 630 1180" stroke={sh} strokeWidth={8} fill="none" />
      <path d="M420 380 l40 60 l-20 50 l30 40 M680 300 l-30 70 l26 40" stroke="#8a857a" strokeWidth={5} fill="none" />
      {[[425, -16], [655, 16]].map(([cx, r]) => <g key={cx} transform={`rotate(${r} ${cx} 700)`}>
        <ellipse cx={cx} cy={700} rx={88 + 14 * mo} ry={(122 + 20 * mo) * (1 - 0.7 * burn)} fill="#020202" />
        {burn > 0.05 && <ellipse cx={cx} cy={700} rx={70} ry={30 * (1 - burn * 0.5)} fill="#ff4020" opacity={burn} />}
        <circle cx={cx + Math.sin(t * 2.3) * 8} cy={700 + Math.cos(t * 1.7) * 6} r={6 - 2 * mo} fill="#f4f4f4" /></g>)}
      <path d="M520 900 l-6 46 M560 900 l6 46" stroke="#57534b" strokeWidth={9} strokeLinecap="round" />
      {mo > 0.05 ? <g>
          <path d={`M${470 - 30 * mo} 1010 Q540 ${980 - 10 * mo} ${610 + 30 * mo} 1010 Q${640 + 40 * mo} ${1150 + 220 * mo} 540 ${1200 + 300 * mo} Q${440 - 40 * mo} ${1150 + 220 * mo} ${470 - 30 * mo} 1010 Z`} fill="#0a0202" />
          {[...Array(9)].map((_, i) => { const y = 1030 + i * (20 + 30 * mo); const hw = 60 + 50 * mo * Math.sin((i + 1) / 10 * 3.14);
            return <g key={i}><path d={`M${540 - hw} ${y} l26 10 l-26 10 Z`} fill="#e9e2cc" /><path d={`M${540 + hw} ${y} l-26 10 l26 10 Z`} fill="#e9e2cc" /></g>; })}</g>
        : <g><path d="M420 1060 Q540 1090 660 1060" stroke="#3a2a22" strokeWidth={10} fill="none" />
            {[...Array(9)].map((_, i) => <path key={i} d={`M${436 + i * 27} ${1058 + Math.sin(i / 8 * 3.14) * 12} l0 22`} stroke="#3a2a22" strokeWidth={5} />)}</g>}
      {[0, 1, 2, 3].map(k => finger(150 + k * 26, 1700, 230 + k * 30 + wig, 420 + k * 90, -90 + k * 10, k))}
      {[0, 1, 2, 3].map(k => finger(930 - k * 26, 1700, 850 - k * 30 - wig, 420 + k * 90, 90 - k * 10, 10 + k))}
    </g>
    {burn > 0 && <rect width={FW} height={FH} fill="#fffbe6" opacity={0.55 * burn * (0.7 + 0.3 * Math.sin(t * 40))} />}
  </Frame>);
};

// doña Gloria (vecina del 502): rulos rosados, gafas moradas, bata lila. cosa = la que la imita
export const Gloria: React.FC<{t: number; cosa?: boolean; cry?: boolean; talk?: number; candle?: number; bg?: string; scrubs?: boolean}> = ({t, cosa = false, cry = false, talk = 0, candle = 0, bg = '#120c10', scrubs = false}) => {
  // scrubs = uniforme de enfermera (la mamá de verdad en «Las reglas de la cuenta»): sin rulos, pelo recogido
  const sk = cosa ? '#a9ab9f' : '#d9a17c', sh = cosa ? '#87897e' : '#bf8762';
  const bl = cosa ? 0 : blinkAt(t, 5); const mo = clamp(talk);
  const tr = cry ? Math.sin(t * 23) * 2 : 0;
  return (<Frame bg={bg}>
    <defs><radialGradient id="gc" cx="0.5" cy="0.95" r="0.75"><stop offset="0" stopColor="#ffb04a" stopOpacity={0.55 * candle} /><stop offset="1" stopColor="#ffb04a" stopOpacity="0" /></radialGradient></defs>
    <rect width={FW} height={FH} fill="url(#gc)" />
    <g transform={`translate(${tr},0)`}>
      <path d="M40 1920 Q80 1540 300 1460 Q540 1410 780 1460 Q1000 1540 1040 1920 Z" fill={scrubs ? '#3f9a9a' : cosa ? '#5b4a66' : '#a77fc0'} />
      {scrubs ? <path d="M400 1450 L540 1600 L680 1450 L640 1440 L540 1540 L440 1440 Z" fill="#2c7676" /> : <path d="M380 1450 Q540 1620 700 1450 L640 1430 Q540 1520 440 1430 Z" fill="#f1ece4" />}
      <path d="M445 1170 L435 1470 Q540 1520 645 1470 L635 1170 Z" fill={sh} />
      <ellipse cx={282} cy={860} rx={38} ry={62} fill={sh} /><ellipse cx={798} cy={860} rx={38} ry={62} fill={sh} />
      <circle cx={282} cy={930} r={12} fill="#e0b84a" /><circle cx={798} cy={930} r={12} fill="#e0b84a" />
      <path d="M295 720 Q295 470 540 465 Q785 470 785 720 Q785 1010 700 1140 Q620 1230 540 1230 Q460 1230 380 1140 Q295 1010 295 720 Z" fill={sk} />
      <path d="M650 480 Q785 540 785 730 Q785 1010 700 1140 Q620 1230 540 1230 Q690 1060 700 760 Q700 580 650 480 Z" fill={sh} opacity={0.6} />
      {[0, 1].map(i => <path key={i} d={`M420 ${610 + i * 24} Q540 ${598 + i * 24} 660 ${610 + i * 24}`} stroke={sh} strokeWidth={5} fill="none" />)}
      <ellipse cx={400} cy={960} rx={46} ry={24} fill="#e07a7a" opacity={cosa ? 0 : 0.25} /><ellipse cx={680} cy={960} rx={46} ry={24} fill="#e07a7a" opacity={cosa ? 0 : 0.25} />
      {/* pelo y rulos */}
      <path d="M285 760 Q260 520 380 450 Q540 380 700 450 Q820 520 795 760 Q780 620 720 560 Q540 500 360 560 Q300 620 285 760 Z" fill={cosa ? '#5e5a52' : '#7d6a5c'} />
      {scrubs && <circle cx={540} cy={420} r={70} fill="#7d6a5c" />}
      {!scrubs && [300, 400, 500, 600, 700].map((x, i) => <g key={x}><rect x={x - 6} y={400 + (i % 2) * 30 - (i === 2 ? 30 : 0)} width={92} height={66} rx={30} fill={cosa ? '#8a5a70' : '#f29ac2'} />
        <rect x={x + 30} y={396 + (i % 2) * 30 - (i === 2 ? 30 : 0)} width={20} height={74} rx={8} fill={cosa ? '#5e3a4c' : '#d46a9c'} /></g>)}
      {/* cejas */}
      <path d={`M340 ${cry ? 700 : 735} Q400 ${cry ? 680 : 715} 470 ${cry ? 690 : 728} M610 ${cry ? 690 : 728} Q680 ${cry ? 680 : 715} 740 ${cry ? 700 : 735}`} stroke={cosa ? '#3a3a34' : '#5a4636'} strokeWidth={14} strokeLinecap="round" fill="none" />
      {/* ojos */}
      {[405, 675].map(cx => cosa
        ? <g key={cx}><ellipse cx={cx} cy={825} rx={60} ry={52} fill="#030303" /><circle cx={cx + Math.sin(t * 2) * 5} cy={823} r={5} fill="#f4f4f4" /></g>
        : <g key={cx}><ellipse cx={cx} cy={825} rx={42} ry={(cry ? 22 : 27) * (1 - bl) + 2} fill="#f2ece0" />
            {bl < 0.5 && <><circle cx={cx} cy={827} r={18} fill="#4a3220" /><circle cx={cx} cy={827} r={8} fill="#120a05" /><circle cx={cx + 7} cy={820} r={5} fill="#fff" /></>}</g>)}
      {cry && !cosa && [405, 675].map((cx, i) => <path key={cx} d={`M${cx + 10} ${860} q-8 ${60 + 30 * ((t * 0.7 + i * 0.4) % 1)} 4 ${110 + 60 * ((t * 0.7 + i * 0.4) % 1)}`} stroke="#bfe3ff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.85} />)}
      {/* gafas grandes moradas */}
      <g fill="none" stroke={cosa ? '#3d2a48' : '#7a4b8c'} strokeWidth={12}>
        <rect x={325} y={760} width={160} height={130} rx={50} /><rect x={595} y={760} width={160} height={130} rx={50} /><path d="M485 815 Q540 790 595 815" /></g>
      {cosa && <path d="M340 780 l50 40 l-20 30 l60 30" stroke="#e8e8e8" strokeWidth={4} fill="none" />}
      <path d="M540 850 Q515 950 495 975 Q540 1000 585 975" stroke={sh} strokeWidth={8} fill="none" strokeLinecap="round" />
      {/* boca */}
      {cosa ? <g><path d={`M320 1050 Q540 ${1150 + 90 * mo} 760 1050 Q540 ${1100 + 20 * mo} 320 1050 Z`} fill="#150606" />
          {[...Array(15)].map((_, i) => <rect key={i} x={345 + i * 27} y={1062 + Math.sin(i / 14 * 3.14) * 30} width={21} height={22 + 18 * mo} rx={3} fill="#ddd3b8" />)}</g>
        : (mo > 0.05 || cry) ? <ellipse cx={540} cy={1080} rx={58 + 10 * mo} ry={14 + 46 * Math.max(mo, cry ? 0.35 : 0)} fill="#3a1414" />
        : <path d="M470 1080 Q540 1100 610 1080" stroke="#8a3c3a" strokeWidth={10} fill="none" strokeLinecap="round" />}
      {/* vela en las manos */}
      {candle > 0 && <g>
        <rect x={505} y={1520} width={70} height={300} rx={8} fill="#f2ead8" /><path d="M540 1520 l0 -26" stroke="#222" strokeWidth={5} />
        <path d={`M540 ${1420 + Math.sin(t * 13) * 6} Q568 1480 540 1500 Q512 1480 540 ${1420 + Math.sin(t * 13) * 6} Z`} fill="#ffcf4a" opacity={candle} />
        <path d="M430 1700 Q470 1600 540 1640 Q610 1600 650 1700 L650 1800 L430 1800 Z" fill={sk} /></g>}
    </g>
  </Frame>);
};

// la mirilla: pasillo del edificio (ojo de pez) con doña Gloria y la vela; al fondo algo se desdobla
export const Peephole: React.FC<{t: number; candle?: number; gloria?: boolean; unfold?: number; cry?: boolean}> = ({t, candle = 1, gloria = true, unfold = -1, cry = true}) => {
  const fl = candle * (0.85 + 0.15 * Math.sin(t * 17) * Math.sin(t * 5.3));
  const wall = (a: string, b: string) => candle > 0.05 ? a : b;
  const u = clamp(unfold);
  return (<AbsoluteFill style={{background: '#000'}}>
    <svg width={FW} height={FH} viewBox={`0 0 ${FW} ${FH}`} style={{position: 'absolute', inset: 0}}>
      <defs><clipPath id="ph1"><circle cx={540} cy={820} r={430} /></clipPath>
        <radialGradient id="phv" cx="0.5" cy="0.5" r="0.5"><stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.95" /></radialGradient>
        <radialGradient id="phc" cx="0.5" cy="0.62" r="0.55"><stop offset="0" stopColor="#ffb24a" stopOpacity={0.55 * fl} /><stop offset="1" stopColor="#ffb24a" stopOpacity="0" /></radialGradient></defs>
      <g clipPath="url(#ph1)">
        <rect x={100} y={380} width={880} height={880} fill={wall('#3a2a20', '#0a0c14')} />
        <path d="M110 390 L470 680 L470 940 L110 1250 Z" fill={wall('#5a4030', '#10131d')} />
        <path d="M970 390 L610 680 L610 940 L970 1250 Z" fill={wall('#4e3828', '#0d1019')} />
        <path d="M110 390 L970 390 L610 680 L470 680 Z" fill={wall('#2e221a', '#07080d')} />
        <path d="M110 1250 L970 1250 L610 940 L470 940 Z" fill={wall('#6a3a2a', '#0c0a0c')} />
        {[0, 1].map(i => <path key={i} d={`M${150 + i * 150} ${560 + i * 70} L${250 + i * 120} ${620 + i * 50} L${250 + i * 120} ${1010 - i * 40} L${150 + i * 150} ${1080 - i * 70} Z`} fill={wall('#5e2e1a', '#0a0a10')} />)}
        {[0, 1].map(i => <path key={'r' + i} d={`M${930 - i * 150} ${560 + i * 70} L${830 - i * 120} ${620 + i * 50} L${830 - i * 120} ${1010 - i * 40} L${930 - i * 150} ${1080 - i * 70} Z`} fill={wall('#5e2e1a', '#0a0a10')} />)}
        <rect x={470} y={680} width={140} height={260} fill="#020203" />
        {unfold >= 0 && <g transform="translate(760,1200)" fill="#0b0706" stroke="#0b0706" strokeLinecap="round">
          {/* algo se desdobla junto a la pared derecha: crece hasta el techo y se dobla mirando hacia la puerta */}
          <path d={`M0 0 L-6 ${-120 - 520 * u}`} strokeWidth={26} />
          <path d={`M-6 ${-120 - 520 * u} Q${-40 - 80 * u} ${-160 - 600 * u} ${-90 - 130 * u} ${-110 - 560 * u}`} strokeWidth={20} fill="none" />
          <ellipse cx={-100 - 130 * u} cy={-95 - 560 * u} rx={34} ry={56} transform={`rotate(${60 * u} ${-100 - 130 * u} ${-95 - 560 * u})`} />
          <path d={`M-4 ${-100 - 430 * u} L${-70 - 60 * u} ${-40 - 200 * u} L${-90 - 50 * u} ${20 - 40 * u} M-4 ${-100 - 430 * u} L${60} ${-60 - 220 * u} L${70} ${-10}`} strokeWidth={14} fill="none" />
          <path d="M0 0 L-50 60 M0 0 L40 60" strokeWidth={18} />
          <circle cx={-112 - 130 * u} cy={-92 - 560 * u} r={7} fill="#fff" stroke="none" /><circle cx={-88 - 130 * u} cy={-80 - 560 * u} r={7} fill="#fff" stroke="none" />
        </g>}
        <rect x={100} y={380} width={880} height={880} fill="url(#phc)" />
        {gloria && <g transform="translate(540,1010) scale(0.42) translate(-540,-1000)">
          <Gloria t={t} cry={cry} candle={candle} bg="#00000000" /></g>}
        <circle cx={540} cy={820} r={430} fill="url(#phv)" />
      </g>
      <circle cx={540} cy={820} r={440} fill="none" stroke="#1c1c1c" strokeWidth={22} />
    </svg>
  </AbsoluteFill>);
};
// llaves girando en la chapa (van como hijo de Door)
export const Keys: React.FC<{t: number; k: number}> = ({t, k}) => (<g transform={`translate(725,930) rotate(${-70 * k + Math.sin(t * 30) * 6 * (k < 1 ? 1 : 0)})`}>
  <rect x={-6} y={-8} width={70} height={16} rx={5} fill="#d8c070" /><circle cx={84} cy={0} r={26} fill="none" stroke="#d8c070" strokeWidth={10} />
  <circle cx={120} cy={30} r={30} fill="none" stroke="#b0b0b8" strokeWidth={8} /><rect x={140} y={40} width={60} height={14} rx={4} fill="#b0b0b8" transform="rotate(40 140 40)" />
  <rect x={92} y={44} width={50} height={36} rx={8} fill="#f29ac2" /></g>);
// dedos larguísimos que entran por debajo de la puerta (hijo de Door)
export const Fingers: React.FC<{t: number; k: number}> = ({t, k}) => (<g>
  {[0, 1, 2, 3].map(i => { const x = 380 + i * 95, w = Math.sin(t * 3 + i) * 14 * k; const L = 60 + 420 * k * (1 - Math.abs(i - 1.5) * 0.12);
    return (<g key={i}>
      <path d={`M${x} 1488 Q${x + w + (i - 1.5) * 30} ${1488 + L * 0.5} ${x + (i - 1.5) * 70 + w} ${1488 + L}`} stroke="#8d897e" strokeWidth={30} fill="none" strokeLinecap="round" />
      <path d={`M${x} 1488 Q${x + w + (i - 1.5) * 30} ${1488 + L * 0.5} ${x + (i - 1.5) * 70 + w} ${1488 + L}`} stroke="#cdc8bb" strokeWidth={21} fill="none" strokeLinecap="round" />
      {L > 200 && <circle cx={x + (i - 1.5) * 25 + w * 0.6} cy={1488 + L * 0.45} r={15} fill="#9d988c" />}
      <ellipse cx={x + (i - 1.5) * 70 + w} cy={1488 + L + 4} rx={11} ry={14} fill="#2a2620" /></g>); })}
</g>);
// pasillo de mañana: la vela derretida de doña Gloria y un rulo rosado en el piso
export const CandleHall: React.FC<{t: number}> = ({t}) => (<Frame bg="#6d7686">
  <rect width={FW} height={1300} fill="#8a8f96" /><rect y={1300} width={FW} height={620} fill="#5c3226" />
  {[...Array(12)].map((_, i) => <path key={i} d={`M${i * 100 - 50} 1300 L${i * 140 - 300} 1920`} stroke="#4a281e" strokeWidth={4} />)}
  <rect x={120} y={300} width={360} height={1000} fill="#5e3c27" /><rect x={150} y={330} width={300} height={940} fill="#6a452e" />
  <rect x={230} y={420} width={140} height={44} rx={6} fill="#c9a24a" /><text x={300} y={454} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={34} fill="#3a2a10">502</text>
  <circle cx={410} cy={820} r={16} fill="#c9c4b8" />
  <rect x={650} y={0} width={60} height={1300} fill="#7c8189" />
  <ellipse cx={560} cy={1600} rx={200} ry={40} fill="#efe6cf" opacity={0.9} />
  <g transform="translate(560,1560) rotate(-78)"><rect x={-30} y={-180} width={60} height={200} rx={10} fill="#f4ecd8" /><path d="M0 -180 l0 -20" stroke="#222" strokeWidth={5} /></g>
  {[0, 1, 2].map(i => <path key={i} d={`M${380 + Math.sin(t * 1.5 + i) * 10} ${1540 - i * 80} q30 -40 0 -80`} stroke="#cfd3da" strokeWidth={6} fill="none" opacity={0.35 - i * 0.1} />)}
  <g transform="translate(800,1700) rotate(25)"><rect x={-50} y={-30} width={100} height={64} rx={28} fill="#f29ac2" /><rect x={-12} y={-34} width={24} height={72} rx={8} fill="#d46a9c" /></g>
</Frame>);

// =====================================================================================
// «Reglas de la clínica» (5-dic): abuela Rosa (paciente), la enfermera de blanco, pasillo del piso 4 (perspectiva),
// placa de habitación, habitación 407 con monitor, manos con la camándula, hoja de reglas escrita a mano, rendija de la puerta.
// =====================================================================================
// abuela Rosa: moño blanco, aretes de perla, bata de clínica azul con puntos, cánula de oxígeno.
// cosa = la que la imita (gris, ojos negros); odd = casi igual pero sin parpadear y sonrisa de más; grin = boca enorme (susto)
export const Rosa: React.FC<{t: number; cosa?: boolean; odd?: boolean; sleep?: boolean; talk?: number; cry?: boolean; smile?: boolean; grin?: number; tilt?: number; bg?: string}> =
  ({t, cosa = false, odd = false, sleep = false, talk = 0, cry = false, smile = false, grin = 0, tilt = 0, bg = '#141820'}) => {
  const sk = cosa ? '#a6aa9d' : odd ? '#d3ad92' : '#dcae8c', sh = cosa ? '#84887c' : '#c2906e';
  const bl = cosa || odd ? 0 : sleep ? 1 : blinkAt(t, 7); const mo = clamp(talk); const g = clamp(grin);
  const tr = cry ? Math.sin(t * 23) * 2 : 0; const hair = cosa ? '#8e8c85' : '#ebe8e1';
  return (<Frame bg={bg}>
    <g transform={`translate(${tr},0) rotate(${tilt} 540 900)`}>
      <path d="M40 1920 Q80 1540 300 1460 Q540 1410 780 1460 Q1000 1540 1040 1920 Z" fill={cosa ? '#56707c' : '#9cc3d8'} />
      {[...Array(28)].map((_, i) => <circle key={i} cx={110 + (i % 7) * 140 + (Math.floor(i / 7) % 2) * 70} cy={1560 + Math.floor(i / 7) * 95} r={12} fill={cosa ? '#3f5560' : '#7aa6c0'} />)}
      <path d="M420 1450 L540 1570 L660 1450" stroke={cosa ? '#3f5560' : '#7aa6c0'} strokeWidth={12} fill="none" />
      <path d="M445 1170 L435 1470 Q540 1520 645 1470 L635 1170 Z" fill={sh} />
      <ellipse cx={282} cy={870} rx={38} ry={62} fill={sh} /><ellipse cx={798} cy={870} rx={38} ry={62} fill={sh} />
      <circle cx={282} cy={940} r={13} fill="#f4f0e6" /><circle cx={798} cy={940} r={13} fill="#f4f0e6" />
      <path d="M295 720 Q295 470 540 465 Q785 470 785 720 Q785 1010 700 1140 Q620 1230 540 1230 Q460 1230 380 1140 Q295 1010 295 720 Z" fill={sk} />
      <path d="M650 480 Q785 540 785 730 Q785 1010 700 1140 Q620 1230 540 1230 Q690 1060 700 760 Q700 580 650 480 Z" fill={sh} opacity={0.6} />
      {[0, 1, 2].map(i => <path key={i} d={`M410 ${600 + i * 24} Q540 ${588 + i * 24} 670 ${600 + i * 24}`} stroke={sh} strokeWidth={5} fill="none" />)}
      <path d="M330 940 q-6 70 30 120 M750 940 q6 70 -30 120 M440 1000 q-20 40 0 80 M640 1000 q20 40 0 80" stroke={sh} strokeWidth={6} fill="none" />
      {[330, 750].map((x, i) => <path key={x} d={`M${x} 800 l${i ? 30 : -30} -14 M${x} 820 l${i ? 34 : -34} 0 M${x} 840 l${i ? 30 : -30} 14`} stroke={sh} strokeWidth={4} />)}
      <ellipse cx={400} cy={960} rx={46} ry={22} fill="#e07a7a" opacity={cosa ? 0 : 0.22} /><ellipse cx={680} cy={960} rx={46} ry={22} fill="#e07a7a" opacity={cosa ? 0 : 0.22} />
      {/* pelo blanco con moño */}
      <path d="M285 770 Q255 520 380 455 Q540 390 700 455 Q825 520 795 770 Q785 630 720 570 Q640 520 540 560 Q440 520 360 570 Q295 630 285 770 Z" fill={hair} />
      <path d="M540 470 Q520 520 540 560" stroke={cosa ? '#6a6862' : '#cfcac0'} strokeWidth={6} fill="none" />
      <circle cx={540} cy={410} r={92} fill={hair} /><path d="M470 400 Q540 350 610 400 M480 440 Q540 400 600 440" stroke={cosa ? '#6a6862' : '#cfcac0'} strokeWidth={6} fill="none" />
      <path d={`M345 ${cry ? 712 : 740} Q405 ${cry ? 694 : 724} 465 ${cry ? 706 : 736} M615 ${cry ? 706 : 736} Q675 ${cry ? 694 : 724} 735 ${cry ? 712 : 740}`} stroke={cosa ? '#5a5a54' : '#b9b2a6'} strokeWidth={12} strokeLinecap="round" fill="none" />
      {[405, 675].map(cx => cosa
        ? <g key={cx}><ellipse cx={cx} cy={830} rx={62 + 10 * g} ry={54 + 14 * g} fill="#030303" /><circle cx={cx + Math.sin(t * 2) * 5} cy={828} r={5} fill="#f4f4f4" /></g>
        : (sleep ? <path key={cx} d={`M${cx - 40} 828 q40 20 80 0`} stroke="#5a3a26" strokeWidth={7} fill="none" strokeLinecap="round" />
        : <g key={cx}><ellipse cx={cx} cy={830} rx={40} ry={(cry ? 22 : odd ? 30 : 26) * (1 - bl) + 2} fill="#f2ece0" />
            {bl < 0.5 && <><circle cx={cx + (odd ? 0 : Math.sin(t * 0.7) * 4)} cy={832} r={odd ? 13 : 17} fill="#4a3220" /><circle cx={cx} cy={832} r={odd ? 6 : 8} fill="#120a05" /><circle cx={cx + 6} cy={826} r={4} fill="#fff" /></>}</g>))}
      {cry && !cosa && [405, 675].map((cx, i) => <path key={cx} d={`M${cx + 10} 860 q-8 ${60 + 30 * ((t * 0.7 + i * 0.4) % 1)} 4 ${110 + 60 * ((t * 0.7 + i * 0.4) % 1)}`} stroke="#bfe3ff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.85} />)}
      <path d="M540 855 Q515 950 495 975 Q540 1000 585 975" stroke={sh} strokeWidth={8} fill="none" strokeLinecap="round" />
      {/* cánula de oxígeno */}
      <path d="M282 905 Q330 1010 470 992 L610 992 Q750 1010 798 905" stroke="#d8eef5" strokeWidth={9} fill="none" opacity={0.9} />
      <path d="M520 992 l0 -18 M560 992 l0 -18" stroke="#d8eef5" strokeWidth={8} strokeLinecap="round" />
      {/* boca */}
      {g > 0.05 ? <g><path d={`M${330 - 50 * g} 1050 Q540 ${1000 - 40 * g} ${750 + 50 * g} 1050 Q720 ${1160 + 230 * g} 540 ${1190 + 260 * g} Q360 ${1160 + 230 * g} ${330 - 50 * g} 1050 Z`} fill="#0a0303" />
          {[...Array(13)].map((_, i) => <path key={i} d={`M${330 + i * 33} ${1046 - Math.sin(i / 12 * 3.14) * 40 * (1 + g)} l15 ${42 + 26 * g} l15 ${-42 - 26 * g}`} fill="#e9e0c4" />)}
          {[...Array(11)].map((_, i) => <path key={'b' + i} d={`M${370 + i * 31} ${1180 + 230 * g - Math.sin(i / 10 * 3.14) * 30} l14 ${-40 - 20 * g} l14 ${40 + 20 * g}`} fill="#d8ceae" />)}</g>
        : cosa ? <g><path d="M310 1050 Q540 1170 770 1050 Q540 1120 310 1050 Z" fill="#150606" />
            {[...Array(15)].map((_, i) => <rect key={i} x={340 + i * 27} y={1062 + Math.sin(i / 14 * 3.14) * 30} width={21} height={24} rx={3} fill="#ddd3b8" />)}</g>
        : (mo > 0.05 || cry) ? <ellipse cx={540} cy={1075} rx={54 + 10 * mo} ry={12 + 42 * Math.max(mo, cry ? 0.35 : 0)} fill="#3a1414" />
        : odd ? <g><path d="M400 1060 Q540 1130 680 1060 Q540 1100 400 1060 Z" fill="#3a1414" /><path d="M420 1066 Q540 1100 660 1066" stroke="#eee6d4" strokeWidth={8} fill="none" /></g>
        : <path d={`M470 1075 Q540 ${smile ? 1105 : 1090} 610 1075`} stroke="#8a3c3a" strokeWidth={10} fill="none" strokeLinecap="round" />}
    </g>
  </Frame>);
};

// la enfermera de blanco (primer plano): cofia con cruz roja, moño negro, piel pálida, ojos negros, sonrisa de oreja a oreja
export const NurseFace: React.FC<{t: number; scream?: number; talk?: number; tilt?: number; bg?: string}> = ({t, scream = 0, talk = 0, tilt = 0, bg = '#06080c'}) => {
  const mo = Math.max(clamp(scream), clamp(talk) * 0.3); const sk = '#dde2e4', sh = '#b4bbc0';
  const jerk = Math.sin(t * 1.3) > 0.93 ? 7 : 0;
  return (<Frame bg={bg}>
    <g transform={`rotate(${tilt + jerk} 540 900)`}>
      <path d="M40 1920 Q80 1540 300 1460 Q540 1410 780 1460 Q1000 1540 1040 1920 Z" fill="#efeee8" />
      <path d="M380 1450 L540 1600 L700 1450 L640 1430 L540 1530 L440 1430 Z" fill="#d6d5cd" />
      <rect x={690} y={1640} width={170} height={60} rx={8} fill="#fff" stroke="#c9c8c0" strokeWidth={4} /><text x={775} y={1682} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} fill="#9aa0a6">ENF.</text>
      <path d="M445 1170 L435 1470 Q540 1520 645 1470 L635 1170 Z" fill={sh} />
      <ellipse cx={282} cy={860} rx={36} ry={60} fill={sh} /><ellipse cx={798} cy={860} rx={36} ry={60} fill={sh} />
      <path d="M300 700 Q290 470 540 460 Q790 470 780 700 Q790 1040 700 1170 Q620 1270 540 1270 Q460 1270 380 1170 Q290 1040 300 700 Z" fill={sk} />
      <path d="M650 480 Q780 540 780 730 Q790 1040 700 1170 Q620 1270 540 1270 Q690 1080 700 760 Q700 580 650 480 Z" fill={sh} opacity={0.6} />
      <path d="M380 560 l40 50 l-14 40 l30 30 M700 900 l-30 30 l20 44 M330 980 l30 20" stroke="#9aa2a8" strokeWidth={5} fill="none" />
      {/* pelo negro con raya al medio */}
      <path d="M290 760 Q260 500 400 450 Q540 400 680 450 Q820 500 790 760 Q780 600 700 545 Q620 510 540 520 Q460 510 380 545 Q300 600 290 760 Z" fill="#121318" />
      <path d="M540 450 L540 525" stroke="#2a2c33" strokeWidth={6} />
      {/* cofia con cruz roja */}
      <path d="M350 470 L400 330 Q540 300 680 330 L730 470 Q540 430 350 470 Z" fill="#f6f6f2" stroke="#d3d3cc" strokeWidth={6} />
      <path d="M350 470 Q540 430 730 470 L720 495 Q540 455 360 495 Z" fill="#e2e2dc" />
      <rect x={520} y={350} width={40} height={90} fill="#c81e28" /><rect x={495} y={375} width={90} height={40} fill="#c81e28" />
      {/* ojeras y ojos negros */}
      {[[410, -8], [670, 8]].map(([cx, r]) => <g key={cx} transform={`rotate(${r} ${cx} 820)`}>
        <ellipse cx={cx} cy={835} rx={86 + 10 * mo} ry={74 + 12 * mo} fill="#8d959c" opacity={0.6} />
        <ellipse cx={cx} cy={820} rx={62 + 12 * mo} ry={68 + 20 * mo} fill="#020202" />
        <circle cx={cx + Math.sin(t * 2.1) * 7} cy={818 + Math.cos(t * 1.6) * 5} r={6 - 2 * mo} fill="#f4f4f4" /></g>)}
      <path d="M520 900 l-8 60 q28 12 56 0 l-8 -60" stroke="#9aa2a8" strokeWidth={7} fill="none" strokeLinecap="round" />
      {/* boca: sonrisa de oreja a oreja / grito */}
      {mo > 0.15 ? <g>
          <path d={`M${400 - 60 * mo} 1050 Q540 ${1010 - 30 * mo} ${680 + 60 * mo} 1050 Q${700 + 40 * mo} ${1170 + 260 * mo} 540 ${1220 + 330 * mo} Q${380 - 40 * mo} ${1170 + 260 * mo} ${400 - 60 * mo} 1050 Z`} fill="#0a0202" />
          {[...Array(9)].map((_, i) => { const y = 1062 + i * (22 + 34 * mo); const hw = 110 + 70 * mo * Math.sin((i + 1) / 10 * 3.14) - i * 6;
            return <g key={i}><path d={`M${540 - hw} ${y} l30 10 l-30 10 Z`} fill="#e9e2cc" /><path d={`M${540 + hw} ${y} l-30 10 l30 10 Z`} fill="#e9e2cc" /></g>; })}</g>
        : <g><path d="M290 1010 Q540 1150 790 1010 Q540 1095 290 1010 Z" fill="#140404" />
            {[...Array(17)].map((_, i) => <rect key={i} x={318 + i * 26} y={1024 + Math.sin(i / 16 * 3.14) * 40} width={20} height={22} rx={3} fill="#e4dcc4" />)}
            <path d="M290 1010 l-24 -20 M790 1010 l24 -20" stroke="#5a2020" strokeWidth={6} /></g>}
    </g>
  </Frame>);
};

// pasillo del cuarto piso en perspectiva: puertas numeradas, tubos de luz, guirnalda de Navidad; la 413 aparece al fondo a la izquierda
export const Hall: React.FC<{t: number; extra?: number; open?: number; glow?: number; nurse?: number; dark?: number; flicker?: number; wall?: boolean; dawn?: boolean}> =
  ({t, extra = 0, open = 0, glow = 1, nurse = -1, dark = 0, flicker = 0, wall = false, dawn = false}) => {
  const cx = 540, cy = 740, f = 520, Wd = 1.1, Fy = -1.05, Cy = 1.0, zn = 0.45, zf = 8.2;
  const P = (X: number, Y: number, z: number) => `${cx + f * X / z},${cy - f * Y / z}`;
  const poly = (pts: [number, number, number][]) => pts.map(p => P(...p)).join(' ');
  const wallC = dawn ? '#b9c9bc' : '#7f9a8b', lowC = dawn ? '#8fa596' : '#5d7869', floorC = dawn ? '#d8d2c2' : '#a9a596', ceilC = dawn ? '#e6e8e2' : '#b9bdb6';
  const doors: [number, number, string][] = [];   // lado (-1 izq, 1 der), z inicial, número
  for (let k = 0; k < 6; k++) { doors.push([-1, 1.0 + k * 1.05, String(401 + k * 2)]); doors.push([1, 1.5 + k * 1.05, String(402 + k * 2)]); }
  const door = (side: number, z0: number, n: string, a = 1, op = 0, gl = 0) => { const X = side * Wd, z1 = z0 + 0.6;
    const zm = z0 + (z1 - z0) * (1 - op);   // al abrirse, la hoja gira hacia adentro
    return (<g key={n} opacity={a}>
      <polygon points={poly([[X, Fy, z0 - 0.06], [X, 0.55, z0 - 0.06], [X, 0.55, z1 + 0.06], [X, Fy, z1 + 0.06]])} fill="#e9e6dc" />
      <polygon points={poly([[X, Fy, z0], [X, 0.45, z0], [X, 0.45, z1], [X, Fy, z1]])} fill={op > 0 ? '#020203' : '#7a5a3c'} />
      {op > 0 && <polygon points={poly([[X, Fy, z0], [X, 0.45, z0], [X - side * 0.5 * op, 0.45, zm], [X - side * 0.5 * op, Fy, zm]])} fill="#5e4430" />}
      {op === 0 && <polygon points={poly([[X, -0.15, z0 + (side < 0 ? 0.45 : 0.08)], [X, -0.05, z0 + (side < 0 ? 0.45 : 0.08)], [X, -0.05, z0 + (side < 0 ? 0.52 : 0.15)], [X, -0.15, z0 + (side < 0 ? 0.52 : 0.15)]])} fill="#c9c4b8" />}
      {gl > 0 && <polygon points={poly([[X, Fy, z0], [X, Fy + 0.05, z0], [X, Fy + 0.05, z1], [X, Fy, z1]])} fill="#ff3030" opacity={gl * (0.7 + 0.3 * Math.sin(t * 9))} />}
      {gl > 0 && <polygon points={poly([[X, Fy, z0], [X - side * 0.7, Fy, z0 - 0.3], [X - side * 0.7, Fy, z1 + 0.3], [X, Fy, z1]])} fill="#ff2020" opacity={gl * 0.18} />}
      <polygon points={poly([[X, 0.62, z0 + 0.12], [X, 0.8, z0 + 0.12], [X, 0.8, z1 - 0.12], [X, 0.62, z1 - 0.12]])} fill={gl > 0 ? '#3a0c0c' : '#f2efe4'} />
      <text x={cx + f * X / (z0 + 0.3) - side * 4} y={cy - f * 0.66 / (z0 + 0.3)} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={Math.min(80, 70 / (z0 + 0.3))} fill={gl > 0 ? '#ff4040' : '#3a3428'}
        transform={`skewY(${side * -0}) `}>{n}</text>
    </g>); };
  const lights = [...Array(6)].map((_, k) => 1.1 + k * 1.2);
  const nz = 7.6 - 6.7 * clamp(nurse); const ns = f / nz / 100;
  return (<Frame bg="#05070a">
    {/* piso, techo, paredes */}
    <polygon points={poly([[-Wd, Fy, zn], [Wd, Fy, zn], [Wd, Fy, zf], [-Wd, Fy, zf]])} fill={floorC} />
    {[...Array(8)].map((_, i) => <polygon key={i} points={poly([[-Wd, Fy, 0.45 + i], [Wd, Fy, 0.45 + i], [Wd, Fy, 0.47 + i], [-Wd, Fy, 0.47 + i]])} fill="#000" opacity={0.12} />)}
    <polygon points={poly([[-Wd, Cy, zn], [Wd, Cy, zn], [Wd, Cy, zf], [-Wd, Cy, zf]])} fill={ceilC} />
    {[-1, 1].map(s => <g key={s}>
      <polygon points={poly([[s * Wd, Fy, zn], [s * Wd, Cy, zn], [s * Wd, Cy, zf], [s * Wd, Fy, zf]])} fill={s < 0 ? wallC : '#748f80'} />
      <polygon points={poly([[s * Wd, Fy, zn], [s * Wd, -0.35, zn], [s * Wd, -0.35, zf], [s * Wd, Fy, zf]])} fill={lowC} />
      <polygon points={poly([[s * Wd, -0.38, zn], [s * Wd, -0.32, zn], [s * Wd, -0.32, zf], [s * Wd, -0.38, zf]])} fill="#3f5649" />
    </g>)}
    {/* fondo: pared con letrero verde de salida y ventana */}
    <polygon points={poly([[-Wd, Fy, zf], [Wd, Fy, zf], [Wd, Cy, zf], [-Wd, Cy, zf]])} fill={dawn ? '#c6d3c8' : '#5b7266'} />
    <polygon points={poly([[-0.55, -0.1, zf], [0.55, -0.1, zf], [0.55, 0.7, zf], [-0.55, 0.7, zf]])} fill={dawn ? '#ffd9a0' : '#0b1430'} />
    <polygon points={poly([[-0.35, 0.78, zf], [0.35, 0.78, zf], [0.35, 0.95, zf], [-0.35, 0.95, zf]])} fill="#1fae4f" />
    {doors.map(([s, z, n]) => door(s, z, n))}
    {/* la 413: una puerta de más en la pared del fondo, de frente, con luz roja por debajo */}
    {extra > 0 && !wall && (() => { const o = clamp(open), g = glow * extra, zd = zf - 0.01;
      return (<g opacity={extra}>
        <polygon points={poly([[-0.62, Fy, zd], [0.62, Fy, zd], [0.62, 0.62, zd], [-0.62, 0.62, zd]])} fill="#e9e6dc" />
        <polygon points={poly([[-0.52, Fy, zd], [0.52, Fy, zd], [0.52, 0.52, zd], [-0.52, 0.52, zd]])} fill="#010101" />
        <polygon points={poly([[-0.52, Fy, zd], [-0.52 + 1.04 * (1 - o), Fy, zd], [-0.52 + 1.04 * (1 - o), 0.52, zd], [-0.52, 0.52, zd]])} fill="#4a3626" />
        {o > 0.2 && <g><circle cx={cx + f * 0.25 / zd} cy={cy - f * 0.05 / zd} r={4} fill="#fff" /><circle cx={cx + f * 0.35 / zd} cy={cy - f * 0.04 / zd} r={4} fill="#fff" /></g>}
        <polygon points={poly([[-0.3, 0.66, zd], [0.3, 0.66, zd], [0.3, 0.9, zd], [-0.3, 0.9, zd]])} fill="#3a0c0c" stroke="#7a1a1a" strokeWidth={2} />
        <text x={cx} y={cy - f * 0.71 / zd} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={f * 0.2 / zd} fill="#ff3a3a">413</text>
        <polygon points={poly([[-0.52, Fy, zd], [0.52, Fy, zd], [0.52, Fy + 0.06, zd], [-0.52, Fy + 0.06, zd]])} fill="#ff2a2a" opacity={g * (0.75 + 0.25 * Math.sin(t * 9))} />
        <polygon points={poly([[-0.52, Fy, zd], [0.52, Fy, zd], [1.0, Fy, zd - 2.5], [-1.0, Fy, zd - 2.5]])} fill="#ff2020" opacity={g * 0.3} />
        <rect width={FW} height={FH} fill="#ff1010" opacity={g * 0.05} />
      </g>); })()}
    {wall && <g>
      <ellipse cx={cx} cy={cy - f * Fy / (zf - 0.3)} rx={22} ry={7} fill="#5a2a1a" />
      {[...Array(12)].map((_, i) => <circle key={i} cx={cx - 22 + i * 4} cy={cy - f * Fy / (zf - 0.3) - 3 + Math.sin(i) * 3} r={2.4} fill="#6a3a2a" />)}
      <rect x={cx + 26} y={cy - f * Fy / (zf - 0.3) - 6} width={4} height={14} fill="#c9a24a" /></g>}
    {/* tubos de luz */}
    {lights.map((z, k) => { const off = (flicker > 0 && (k === 2 || k === 5) && Math.sin(t * (17 + k * 3)) * Math.sin(t * 5.1 + k) > 0.15 * (1 - flicker));
      return (<g key={k}>
        <polygon points={poly([[-0.22, Cy, z], [0.22, Cy, z], [0.22, Cy, z + 0.55], [-0.22, Cy, z + 0.55]])} fill={off ? '#5b605a' : dawn ? '#f8f6ec' : '#f2fff6'} />
        {!off && <ellipse cx={cx} cy={cy - f * Fy / (z + 0.3)} rx={f * 0.5 / (z + 0.3)} ry={f * 0.1 / (z + 0.3)} fill="#ffffff" opacity={0.18} />}
      </g>); })}
    {/* guirnalda de Navidad a lo largo del techo */}
    {[-1, 1].map(s => [...Array(7)].map((_, i) => { const z = 0.8 + i * 1.05; const sag = 0.08;
      const pt = (zz: number, yy: number) => [cx + f * (s * (Wd - 0.02)) / zz, cy - f * yy / zz];
      const [x1, y1] = pt(z, Cy - 0.03), [x2, y2] = pt(z + 1.05, Cy - 0.03), [xm, ym] = pt(z + 0.52, Cy - 0.03 - sag * 2);
      return (<g key={s + '-' + i}><path d={`M${x1} ${y1} Q${xm} ${ym + (ym - (y1 + y2) / 2)} ${x2} ${y2}`} stroke="#1d5a2c" strokeWidth={Math.max(2, 18 / z)} fill="none" />
        <circle cx={xm} cy={ym} r={Math.max(2, 10 / z)} fill={['#ff3b3b', '#ffd23a', '#3bd1ff', '#7dff6a'][(i + Math.floor(t * 2.5)) % 4]} /></g>); }))}
    {/* la enfermera de blanco en el pasillo */}
    {nurse >= 0 && <g transform={`translate(${cx},${cy - f * Fy / nz}) scale(${ns})`}>
      <ellipse cx={0} cy={0} rx={60} ry={10} fill="#000" opacity={0.3} />
      <path d="M-22 0 L-20 -60 M22 0 L20 -60" stroke="#f0f0ea" strokeWidth={14} />
      <path d="M-36 0 L-8 0 M8 0 L36 0" stroke="#fafaf6" strokeWidth={12} strokeLinecap="round" />
      <path d="M-50 -60 L-36 -150 L36 -150 L50 -60 Z" fill="#f4f4ef" />
      <path d="M-36 -150 Q-40 -200 -30 -225 L30 -225 Q40 -200 36 -150 Z" fill="#f4f4ef" />
      <path d="M-30 -220 Q-58 -160 -62 -70 M30 -220 Q58 -160 62 -70" stroke="#e8e8e2" strokeWidth={13} fill="none" strokeLinecap="round" />
      <path d="M-62 -70 l-6 22 M62 -70 l6 22" stroke="#d9dee0" strokeWidth={6} strokeLinecap="round" />
      <ellipse cx={0} cy={-255} rx={26} ry={32} fill="#dde2e4" transform={`rotate(${12 + Math.sin(t * 1.3) * 4} 0 -240)`} />
      <path d="M-27 -262 Q-26 -292 0 -292 Q26 -292 27 -262 Q14 -276 0 -272 Q-14 -276 -27 -262 Z" fill="#121318" />
      <path d="M-20 -286 L-14 -306 L14 -306 L20 -286 Z" fill="#fafaf6" /><path d="M-3 -304 h6 v14 h-6 Z M-7 -299 h14 v5 h-14 Z" fill="#c81e28" />
      <circle cx={-9} cy={-256} r={6} fill="#020202" /><circle cx={9} cy={-254} r={6} fill="#020202" /><path d="M-14 -238 Q0 -230 14 -238" stroke="#140404" strokeWidth={3} fill="none" />
    </g>}
    {dark > 0 && <rect width={FW} height={FH} fill="#02030a" opacity={0.92 * dark} />}
    {!dawn && <rect width={FW} height={FH} fill="#0a1830" opacity={0.18} />}
  </Frame>);
};

// placa de la habitación junto a la puerta (primer plano). red = la 413 (vieja, oxidada, luz roja por debajo); open = la puerta se entreabre a lo negro
export const DoorPlate: React.FC<{t: number; n: string; red?: boolean; open?: number; eyes?: number}> = ({t, n, red = false, open = 0, eyes = 0}) => {
  const o = clamp(open);
  return (<Frame bg="#05070a">
    <rect width={FW} height={FH} fill={red ? '#4e5e55' : '#7f9a8b'} />
    <rect y={1380} width={FW} height={540} fill={red ? '#3a4a40' : '#5d7869'} /><rect y={1370} width={FW} height={18} fill="#3f5649" />
    <rect x={180} y={240} width={720} height={1680} fill="#e9e6dc" />
    <rect x={220} y={280} width={640} height={1640} fill={red ? '#4a3626' : '#7a5a3c'} />
    {o > 0 && <rect x={860 - 640 * o} y={280} width={640 * o} height={1640} fill="#010101" />}
    {o > 0 && eyes > 0 && <g opacity={eyes}><circle cx={860 - 320 * o - 26} cy={820} r={10} fill="#f4f4f4" /><circle cx={860 - 320 * o + 26} cy={826} r={10} fill="#f4f4f4" />
      <path d={`M${860 - 320 * o - 60} 900 Q${860 - 320 * o} 940 ${860 - 320 * o + 60} 900`} stroke="#ddd" strokeWidth={5} fill="none" opacity={0.7} /></g>}
    <g transform={`translate(${-640 * o * 0.15},0)`}>
      <rect x={270} y={360 + 0} width={540 * (1 - o * 0.9)} height={1400} fill="none" stroke={red ? '#2e2016' : '#5e4430'} strokeWidth={14} opacity={o > 0.3 ? 0 : 1} />
    </g>
    <rect x={320} y={440} width={440} height={230} rx={24} fill={red ? '#3a0f0f' : '#f2efe4'} stroke={red ? '#7a1a1a' : '#c9c4b8'} strokeWidth={8} />
    <text x={540} y={500} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={34} fill={red ? '#c05050' : '#6a6458'} letterSpacing={6}>HABITACIÓN</text>
    <text x={540} y={640} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={150} fill={red ? '#ff3a3a' : '#2e2a22'}>{n}</text>
    {red && <path d="M340 470 l40 30 M720 640 l20 -26 M600 450 l-10 30" stroke="#5a2a1a" strokeWidth={6} />}
    {red && <rect x={220} y={1900} width={640} height={20} fill="#ff2a2a" opacity={0.75 + 0.25 * Math.sin(t * 9)} />}
    {red && <path d="M220 1920 L860 1920 L1000 1920 L80 1920 Z" fill="#ff2a2a" opacity={0.2} />}
    <rect width={FW} height={FH} fill="#0a1830" opacity={0.22} />
  </Frame>);
};

// habitación 407: cama con la paciente (cabeza a la izquierda), monitor, suero, ventana con luces de Navidad de la ciudad.
// who: rosa | odd (la que la imita) | nurse (la enfermera acostada en la cama) | empty; cap = cofia en la almohada; dark = apagón (solo brilla el monitor)
export const Room: React.FC<{t: number; who?: 'rosa' | 'odd' | 'nurse' | 'empty'; dark?: number; cap?: boolean; flat?: boolean; dawn?: boolean; sleep?: boolean}> =
  ({t, who = 'rosa', dark = 0, cap = false, flat = false, dawn = false, sleep = true}) => {
  const beat = (t % 0.85) / 0.85; const mx = 720, mw = 250;
  const ecg = flat ? `M${mx} 430 H${mx + mw}` : (() => { let d = `M${mx} 430`; for (let i = 0; i <= 50; i++) { const x = mx + i * mw / 50; const ph = (i / 50 - beat + 1) % 1;
    const y = ph < 0.04 ? 430 - 60 * Math.sin(ph / 0.04 * 3.14) : ph < 0.07 ? 430 + 30 * Math.sin((ph - 0.04) / 0.03 * 3.14) : 430; d += ` L${x} ${y}`; } return d; })();
  const head = (el: any) => <g transform="translate(205,900) rotate(-90) scale(0.36) translate(-540,-850)">{el}</g>;
  return (<Frame bg="#141a22">
    <rect width={FW} height={1300} fill={dawn ? '#b5c7ba' : '#6f8a7b'} /><rect y={1300} width={FW} height={620} fill={dawn ? '#9a9c94' : '#585c56'} />
    {[...Array(8)].map((_, i) => <rect key={i} x={0} y={1340 + i * 76} width={FW} height={4} fill="#000" opacity={0.15} />)}
    {/* ventana */}
    <rect x={70} y={230} width={380} height={470} fill={dawn ? '#f3c79a' : '#0a1226'} stroke="#e9e6dc" strokeWidth={18} />
    {!dawn && [...Array(26)].map((_, i) => <circle key={i} cx={95 + (i * 67) % 330} cy={520 + (i * 37) % 160} r={5} fill={['#ff3b3b', '#ffd23a', '#3bd1ff', '#7dff6a', '#ffe9b0'][(i + Math.floor(t * 2)) % 5]} opacity={0.9} />)}
    {!dawn && <path d="M80 600 L140 560 L200 590 L260 540 L330 580 L440 550 L440 690 L80 690 Z" fill="#05080f" />}
    <path d="M260 230 V700 M70 465 H450" stroke="#e9e6dc" strokeWidth={10} />
    <path d="M40 210 Q90 450 60 720 L20 720 L20 210 Z M480 210 Q430 450 470 720 L510 720 L510 210 Z" fill="#9cc3d8" opacity={0.85} />
    {/* suero */}
    <path d="M900 240 V1300 M860 1300 h80" stroke="#c9ccd0" strokeWidth={10} />
    <path d="M860 250 h80" stroke="#c9ccd0" strokeWidth={8} />
    <rect x={870} y={262} width={60} height={110} rx={14} fill="#e6f3f8" opacity={0.85} /><rect x={876} y={300} width={48} height={66} rx={10} fill="#bfe3f0" />
    <path d="M900 372 Q890 700 600 930 Q520 990 450 975" stroke="#e6f3f8" strokeWidth={5} fill="none" opacity={0.8} />
    {/* monitor */}
    <path d="M845 560 V620 H930" stroke="#3a3f45" strokeWidth={14} fill="none" />
    <rect x={700} y={330} width={290} height={230} rx={18} fill="#1b1f24" stroke="#3a3f45" strokeWidth={8} />
    <rect x={714} y={344} width={262} height={202} rx={8} fill="#020604" />
    <path d={ecg} stroke={flat ? '#ff3b3b' : '#3bff7a'} strokeWidth={5} fill="none" />
    <text x={960} y={392} textAnchor="end" fontFamily={F} fontWeight={900} fontSize={40} fill={flat ? '#ff3b3b' : '#3bff7a'}>{flat ? '0' : '72'}</text>
    <text x={730} y={530} fontFamily={F} fontWeight={800} fontSize={24} fill={flat ? '#ff3b3b' : '#3bff7a'} opacity={0.8}>{flat ? '— — —' : 'SpO₂ 96'}</text>
    {/* cama */}
    <rect x={60} y={1060} width={20} height={340} fill="#9aa0a6" /><rect x={1000} y={1060} width={20} height={340} fill="#9aa0a6" />
    {[110, 960].map(x => <g key={x}><rect x={x - 6} y={1150} width={12} height={250} fill="#8a9096" /><circle cx={x} cy={1410} r={22} fill="#2a2e33" /></g>)}
    <rect x={60} y={1080} width={960} height={90} rx={14} fill="#c9ccd0" />
    <rect x={60} y={850} width={30} height={230} rx={10} fill="#b4b9be" />
    <rect x={80} y={990} width={930} height={110} rx={26} fill="#f1efe9" />
    <ellipse cx={200} cy={955} rx={165} ry={72} fill="#fbfaf6" />
    {who === 'rosa' && head(<Rosa t={t} sleep={sleep} bg="#00000000" />)}
    {who === 'odd' && head(<Rosa t={t} odd bg="#00000000" />)}
    {who === 'nurse' && head(<NurseFace t={t} bg="#00000000" />)}
    {cap && <g transform="translate(205,925) rotate(-14)"><path d="M-80 30 L-56 -40 Q0 -54 56 -40 L80 30 Q0 14 -80 30 Z" fill="#f6f6f2" stroke="#cfcfc8" strokeWidth={4} />
      <rect x={-8} y={-34} width={16} height={36} fill="#c81e28" /><rect x={-18} y={-24} width={36} height={16} fill="#c81e28" /></g>}
    {/* cobija */}
    <path d={who === 'empty' ? 'M330 1000 Q600 985 1010 1000 L1010 1110 L330 1110 Z' : 'M320 930 Q420 880 560 905 Q800 920 1010 960 L1010 1110 L320 1110 Z'} fill="#7fb5a0" />
    <path d={who === 'empty' ? 'M330 1000 Q600 1015 1010 1010' : 'M320 935 Q330 1010 360 1110'} stroke="#e9f2ec" strokeWidth={16} fill="none" />
    <path d="M520 960 Q700 1000 980 990 M600 1040 Q760 1060 1000 1050" stroke="#5f9480" strokeWidth={6} fill="none" />
    {who !== 'empty' && <g><ellipse cx={420} cy={930} rx={38} ry={22} fill={who === 'nurse' ? '#dde2e4' : '#dcae8c'} /><ellipse cx={470} cy={945} rx={36} ry={20} fill={who === 'nurse' ? '#cfd4d6' : '#cf9f7c'} /></g>}
    {dark > 0 && <rect width={FW} height={FH} fill="#01020a" opacity={0.93 * dark} />}
    {dark > 0 && <g>
      <rect x={714} y={344} width={262} height={202} rx={8} fill="#020604" opacity={dark} />
      <path d={ecg} stroke={flat ? '#ff3b3b' : '#3bff7a'} strokeWidth={5} fill="none" opacity={dark} />
      <ellipse cx={845} cy={460} rx={360} ry={300} fill="#3bff7a" opacity={0.06 * dark} />
      <path d="M380 920 Q450 900 520 930" stroke="#3bff7a" strokeWidth={3} fill="none" opacity={0.25 * dark} /></g>}
    {!dawn && <rect width={FW} height={FH} fill="#0a1830" opacity={0.2} />}
  </Frame>);
};

// manos de la abuela sobre la cobija, con la camándula (side: en qué mano de la pantalla), tu mano que la agarra, algo que la jala
export const Hands: React.FC<{t: number; side?: 'l' | 'r'; you?: number; pull?: number; dark?: number; cold?: boolean}> = ({t, side = 'r', you = 0, pull = 0, dark = 0, cold = false}) => {
  const sk = cold ? '#b9c3c8' : '#d8a887', sh = cold ? '#95a0a6' : '#bb8a69';
  const hand = (x: number, y: number, flip: number, k: number) => (<g key={k} transform={`translate(${x},${y}) scale(${flip},1)`}>
    <path d="M-150 120 Q-120 30 -40 10 L60 0 Q120 0 130 40 L120 90 Q60 130 -20 140 Z" fill={sk} />
    {[0, 1, 2, 3].map(i => <path key={i} d={`M${60 + i * 6} ${-6 + i * 30} Q${170 + i * 4} ${-30 + i * 40} ${190 - i * 12} ${20 + i * 34}`} stroke={sh} strokeWidth={42} fill="none" strokeLinecap="round" />)}
    {[0, 1, 2, 3].map(i => <path key={'f' + i} d={`M${60 + i * 6} ${-6 + i * 30} Q${170 + i * 4} ${-30 + i * 40} ${190 - i * 12} ${20 + i * 34}`} stroke={sk} strokeWidth={34} fill="none" strokeLinecap="round" />)}
    {[0, 1, 2, 3].map(i => <ellipse key={'n' + i} cx={188 - i * 12} cy={18 + i * 34} rx={12} ry={9} fill="#efd9c8" opacity={0.8} />)}
    <path d="M-10 20 Q40 -40 90 -30" stroke={sh} strokeWidth={40} fill="none" strokeLinecap="round" /><path d="M-10 20 Q40 -40 90 -30" stroke={sk} strokeWidth={32} fill="none" strokeLinecap="round" />
    <path d="M-60 60 q30 -10 60 0 M-50 90 q30 -8 60 4" stroke={sh} strokeWidth={4} fill="none" />
    <path d="M-150 120 Q-120 30 -40 10" stroke="#9cc3d8" strokeWidth={60} fill="none" />
  </g>);
  const camX = side === 'r' ? 690 : 390;
  const py = -500 * clamp(pull) * clamp(pull);
  return (<Frame bg="#0e1218">
    <rect width={FW} height={FH} fill="#7fb5a0" />
    {[...Array(7)].map((_, i) => <path key={i} d={`M-50 ${520 + i * 210} Q540 ${450 + i * 210 + Math.sin(i) * 40} 1130 ${560 + i * 210}`} stroke="#5f9480" strokeWidth={10} fill="none" />)}
    <path d="M0 360 Q540 300 1080 380 L1080 480 Q540 420 0 470 Z" fill="#e9f2ec" />
    <g transform={`translate(0,${py})`}>
      {hand(330, 830, 1, 0)}{hand(750, 860, -1, 1)}
      {/* cinta del catéter en una mano */}
      <rect x={250} y={850} width={90} height={40} rx={6} fill="#f4f0e4" opacity={0.9} transform="rotate(-12 295 870)" />
      {/* camándula */}
      <g>
        {[...Array(22)].map((_, i) => { const a = i / 22 * Math.PI * 2; return <circle key={i} cx={camX + Math.cos(a) * 95} cy={900 + Math.sin(a) * 60} r={13} fill="#6b3a26" stroke="#3a1d10" strokeWidth={3} />; })}
        {[...Array(5)].map((_, i) => <circle key={'c' + i} cx={camX} cy={975 + i * 30} r={12} fill="#6b3a26" stroke="#3a1d10" strokeWidth={3} />)}
        <rect x={camX - 9} y={1120} width={18} height={110} rx={4} fill="#c9a24a" /><rect x={camX - 36} y={1148} width={72} height={18} rx={4} fill="#c9a24a" />
      </g>
    </g>
    {you > 0 && <g transform={`translate(${370},${1920 - 820 * clamp(you) + py * 0.9})`}>
      <path d="M-120 900 L-110 160 Q-100 60 0 40 Q100 60 110 160 L120 900 Z" fill="#33505f" />
      <path d="M-110 160 Q-130 40 -40 0 L60 -20 Q130 -10 120 80 L110 160 Z" fill="#b47c57" />
      {[0, 1, 2, 3].map(i => <path key={i} d={`M${-60 + i * 45} 0 Q${-70 + i * 50} -110 ${-40 + i * 40} -150`} stroke="#9c6845" strokeWidth={40} fill="none" strokeLinecap="round" />)}
      {[0, 1, 2, 3].map(i => <path key={'y' + i} d={`M${-60 + i * 45} 0 Q${-70 + i * 50} -110 ${-40 + i * 40} -150`} stroke="#b47c57" strokeWidth={32} fill="none" strokeLinecap="round" />)}
    </g>}
    {cold && <rect width={FW} height={FH} fill="#9fd0ff" opacity={0.12} />}
    {dark > 0 && <rect width={FW} height={FH} fill="#01020a" opacity={0.8 * dark} />}
    {dark > 0 && <rect width={FW} height={FH} fill="#3bff7a" opacity={0.05 * dark} />}
  </Frame>);
};

// la hoja de reglas escrita a mano por la abuela (en la mano); hi = regla resaltada; back = el reverso con la firma y la fecha
const NOTE = ['Si me quedo dormida:', '1. Si cuentas 13 puertas,', '    no mires la 13.', '2. La enfermera de turno es de azul.', '    Si ves una de blanco, no le hables.',
  '3. Si se va la luz, no sueltes mi mano.', '4. No le abras a nadie antes de las 6.', '    Aunque tenga mi voz.', '5. Si oyes que me llevan, no mires.'];
const NOTE_RULE = [0, 1, 1, 2, 2, 3, 4, 4, 5];
export const Note: React.FC<{t: number; hi?: number; back?: boolean; shake?: number}> = ({t, hi = 0, back = false, shake = 0}) => {
  const sx = shake * Math.sin(t * 41) * 5;
  return (<Frame bg="#0b0f16">
    <defs><radialGradient id="nl" cx="0.5" cy="0.4" r="0.7"><stop offset="0" stopColor="#ffe2a8" stopOpacity="0.28" /><stop offset="1" stopColor="#ffe2a8" stopOpacity="0" /></radialGradient></defs>
    <rect width={FW} height={FH} fill="url(#nl)" />
    <g transform={`translate(${sx},0) rotate(-4 540 760)`}>
      <rect x={110} y={330} width={860} height={830} rx={6} fill={back ? '#efe6cc' : '#f6f1e2'} />
      {!back && [...Array(13)].map((_, i) => <rect key={i} x={110} y={440 + i * 56} width={860} height={3} fill="#9cc0dc" opacity={0.7} />)}
      {!back && <rect x={190} y={330} width={4} height={830} fill="#e07a7a" opacity={0.8} />}
      {[...Array(6)].map((_, i) => <circle key={i} cx={145} cy={380 + i * 140} r={14} fill="#0b0f16" />)}
      {!back && NOTE.map((l, i) => { const on = hi > 0 && NOTE_RULE[i] === hi;
        return (<g key={i}>
          {on && <rect x={205} y={414 + i * 56 + (i ? 56 : 0) - 36} width={750} height={50} fill="#ffe14a" opacity={0.6} />}
          <text x={210} y={414 + i * 56 + (i ? 56 : 0)} fontFamily={F} fontStyle="italic" fontWeight={i === 0 ? 800 : 600} fontSize={i === 0 ? 38 : 33}
            fill={on ? '#0b1a5a' : '#1d2a6b'} opacity={hi > 0 && !on && i > 0 ? 0.55 : 1}>{l}</text>
          {hi === 4 && NOTE_RULE[i] === 4 && <path d={`M210 ${426 + i * 56 + 56} Q500 ${420 + i * 56 + 56} 880 ${428 + i * 56 + 56} M215 ${438 + i * 56 + 56} Q520 ${432 + i * 56 + 56} 860 ${440 + i * 56 + 56}`} stroke="#c0282d" strokeWidth={5} fill="none" />}
        </g>); })}
      {back && <g fontFamily={F} fontStyle="italic" fill="#1d2a6b">
        <text x={540} y={560} textAnchor="middle" fontWeight={700} fontSize={44}>Enf. Rosa Elvira M.</text>
        <text x={540} y={640} textAnchor="middle" fontWeight={600} fontSize={38}>Clínica · Piso 4</text>
        <text x={540} y={800} textAnchor="middle" fontWeight={900} fontSize={70} fill="#8a1c20">Diciembre</text>
        <text x={540} y={900} textAnchor="middle" fontWeight={900} fontSize={96} fill="#8a1c20">1985</text>
        <path d="M380 960 Q540 1000 700 950" stroke="#1d2a6b" strokeWidth={5} fill="none" />
        <path d="M520 1010 h40 M540 990 v60" stroke="#1d2a6b" strokeWidth={6} />
      </g>}
    </g>
    <path d="M60 1920 Q40 1500 160 1180 Q200 1120 260 1150 L300 1240 Q240 1500 330 1920 Z" fill="#b47c57" />
    <path d="M150 1200 Q170 1100 250 1110 Q300 1130 280 1200" fill="#b47c57" />
  </Frame>);
};

// la rendija de abajo de la puerta (hijo de Door): zapatos blancos y falda de la enfermera / pies descalzos arrastrados
export const Gap: React.FC<{t: number; what: 'nurse' | 'drag'; k?: number}> = ({t, what, k = 0}) => {
  const dx = what === 'drag' ? -900 * clamp(k) : 0;
  return (<g>
    <defs><clipPath id="gapc"><rect x={265} y={1420} width={550} height={68} /></clipPath></defs>
    <rect x={265} y={1420} width={550} height={68} fill="#ffe7b4" opacity={0.85} />
    <g clipPath="url(#gapc)">
      {what === 'nurse' && <g>
        <path d="M300 1420 Q540 1440 780 1420 L790 1452 Q540 1470 290 1452 Z" fill="#f6f6f0" />
        {[440, 600].map(x => <g key={x}><rect x={x} y={1440} width={34} height={36} fill="#efefe8" /><path d={`M${x - 14} 1488 Q${x - 10} 1470 ${x + 17} 1468 Q${x + 50} 1470 ${x + 56} 1488 Z`} fill="#ffffff" stroke="#c9c9c0" strokeWidth={3} /></g>)}
      </g>}
      {what === 'drag' && <g transform={`translate(${dx},0)`}>
        {[520, 600].map((x, i) => <g key={x}><path d={`M${x} 1488 Q${x + 4} 1452 ${x + 26} 1450 Q${x + 60} 1456 ${x + 66} 1488 Z`} fill="#dcae8c" />
          {[0, 1, 2, 3, 4].map(j => <circle key={j} cx={x + 50 - j * 9 + 14} cy={1480 - j} r={5} fill="#cf9f7c" />)}</g>)}
        <path d="M680 1460 Q760 1450 900 1458 L900 1488 L680 1488 Z" fill="#9cc3d8" />
        {[420, 470].map(x => <path key={x} d={`M${x - 14} 1488 Q${x - 10} 1470 ${x + 17} 1468 Q${x + 50} 1470 ${x + 56} 1488 Z`} fill="#ffffff" stroke="#c9c9c0" strokeWidth={3} />)}
        <path d="M380 1420 Q450 1430 520 1420 L520 1446 Q450 1456 380 1446 Z" fill="#f6f6f0" />
      </g>}
    </g>
  </g>);
};

// =====================================================================================
// «Las reglas del duende» (6-dic): el duende de Navidad de trapo (muñeco y criatura estirada), Samuel (hermanito),
// la tarjeta de reglas, la sala con el árbol y el pesebre (Monserrate por la ventana), el cuarto con el clóset,
// manos que se vuelven de trapo, la caja del duende.
// =====================================================================================
const FELT = '#c8202c', FELT_D = '#8f1219', SKIN_E = '#f1c7a3', SKIN_ED = '#d9a882';
// muñeco de trapo sentado (origen = asiento). eyes: 0 pintados / 1 de verdad; grin: la costura se abre en dientes;
// tall: la cosa se estira (piernas y brazos largos); you: con tu cara y tu buzo amarillo de la Selección
export const DollG: React.FC<{t: number; x: number; y: number; s?: number; eyes?: number; grin?: number; tall?: number; you?: boolean; tilt?: number; stand?: boolean}> =
  ({t, x, y, s = 1, eyes = 0, grin = 0, tall = 0, you = false, tilt = 0, stand = false}) => {
  const suit = you ? '#f2c230' : FELT, suitD = you ? '#c99a18' : FELT_D, skin = you ? '#c99070' : SKIN_E, skinD = you ? '#a87252' : SKIN_ED;
  const legL = 150 + 1000 * tall, armL = 150 + 620 * tall, tor = 170 + 260 * tall; const sway = Math.sin(t * 2.2) * 4 * (tall > 0 ? 1 : 0.3);
  const hy = -tor - 75;
  const eye = (cx: number) => eyes > 0.05
    ? <g><ellipse cx={cx} cy={hy} rx={17} ry={20 * eyes} fill="#f6f2e8" /><circle cx={cx + Math.sin(t * 1.3) * 3} cy={hy + 2} r={6} fill="#120404" /><circle cx={cx + 3} cy={hy - 2} r={2} fill="#fff" /></g>
    : <circle cx={cx} cy={hy} r={10} fill="#111" />;
  return (<g transform={`translate(${x},${y}) scale(${s}) rotate(${tilt + sway}) translate(0,${stand || tall > 0 ? -legL - 10 : 0})`}>
    {/* piernas: sentado (hacia adelante) o de pie (largas) */}
    {stand || tall > 0 ? [-30, 30].map((lx, i) => <g key={i}><path d={`M${lx} -10 L${lx * 1.6} ${legL}`} stroke={suit} strokeWidth={34} strokeLinecap="round" />
        <path d={`M${lx * 1.6 - 22} ${legL} Q${lx * 1.6 + (i ? 60 : -60)} ${legL + 10} ${lx * 1.6 + (i ? 70 : -70)} ${legL - 30}`} stroke="#1b5e2a" strokeWidth={30} strokeLinecap="round" fill="none" /></g>)
      : [-35, 35].map((lx, i) => <g key={i}><path d={`M${lx} -10 Q${lx * 1.3} 60 ${lx * 1.5} ${legL}`} stroke={suit} strokeWidth={36} strokeLinecap="round" fill="none" />
        <path d={`M${lx * 1.5 - 20} ${legL + 8} Q${lx * 1.5 + (i ? 50 : -50)} ${legL + 22} ${lx * 1.5 + (i ? 62 : -62)} ${legL - 20}`} stroke="#1b5e2a" strokeWidth={30} strokeLinecap="round" fill="none" /></g>)}
    {/* cuerpo */}
    <path d={`M-62 0 Q-70 ${-tor * 0.6} -48 ${-tor} L48 ${-tor} Q70 ${-tor * 0.6} 62 0 Z`} fill={suit} />
    <path d={`M20 ${-tor} Q66 ${-tor * 0.6} 62 0 L30 0 Q40 ${-tor * 0.5} 20 ${-tor} Z`} fill={suitD} opacity={0.7} />
    <rect x={-64} y={-26} width={128} height={20} rx={8} fill="#1d1d1d" /><rect x={-14} y={-28} width={28} height={24} rx={4} fill="#d9b24a" />
    {/* brazos de trapo */}
    {[-1, 1].map(sd => <g key={sd}><path d={`M${sd * 48} ${-tor + 20} Q${sd * (90 + 40 * tall)} ${-tor + armL * 0.5} ${sd * (70 + 60 * tall)} ${-tor + armL}`} stroke={suit} strokeWidth={30} strokeLinecap="round" fill="none" />
      <ellipse cx={sd * (70 + 60 * tall)} cy={-tor + armL + 8} rx={22} ry={26} fill="#f4efe4" /></g>)}
    {/* cuello blanco en picos */}
    <path d={`M-70 ${-tor} ${[...Array(7)].map((_, i) => `L${-60 + i * 20} ${-tor + (i % 2 ? 30 : 4)}`).join(' ')} L70 ${-tor} Q0 ${-tor - 20} -70 ${-tor} Z`} fill="#f4efe4" />
    {/* cabeza */}
    <path d={`M-76 ${hy - 10} L-112 ${hy - 40} L-70 ${hy + 20} Z M76 ${hy - 10} L112 ${hy - 40} L70 ${hy + 20} Z`} fill={skinD} />
    <circle cx={0} cy={hy} r={78} fill={skin} />
    <path d={`M30 ${hy - 74} Q86 ${hy - 40} 76 ${hy + 10} Q60 ${hy + 66} 0 ${hy + 78} Q56 ${hy + 30} 40 ${hy - 30} Z`} fill={skinD} opacity={0.6} />
    {you && <path d={`M-80 ${hy - 6} Q-84 ${hy - 86} 0 ${hy - 88} Q84 ${hy - 86} 80 ${hy - 6} Q60 ${hy - 50} 0 ${hy - 50} Q-60 ${hy - 50} -80 ${hy - 6} Z`} fill="#241712" />}
    <circle cx={-44} cy={hy + 26} r={18} fill="#e8707a" opacity={0.55} /><circle cx={44} cy={hy + 26} r={18} fill="#e8707a" opacity={0.55} />
    {eye(-30)}{eye(30)}
    {grin > 0.05 ? <g><path d={`M-50 ${hy + 34} Q0 ${hy + 50 + 50 * grin} 50 ${hy + 34} Q0 ${hy + 40} -50 ${hy + 34} Z`} fill="#1a0505" />
        {[...Array(8)].map((_, i) => <path key={i} d={`M${-44 + i * 12} ${hy + 37} l6 ${10 + 10 * grin} l6 ${-10 - 10 * grin}`} fill="#efe6cc" />)}</g>
      : <g><path d={`M-36 ${hy + 34} Q0 ${hy + 56} 36 ${hy + 34}`} stroke="#9a1c24" strokeWidth={5} fill="none" />
        {[-24, -8, 8, 24].map(sx => <path key={sx} d={`M${sx - 4} ${hy + 38 + (Math.abs(sx) < 10 ? 8 : 2)} l8 6`} stroke="#9a1c24" strokeWidth={3} />)}</g>}
    {/* gorro con cascabel */}
    <path d={`M-84 ${hy - 40} Q-60 ${hy - 190} 30 ${hy - 250} Q120 ${hy - 300} 150 ${hy - 220} Q90 ${hy - 250} 60 ${hy - 160} Q40 ${hy - 90} 84 ${hy - 40} Z`} fill={you ? '#1b4fa0' : FELT} />
    <path d={`M30 ${hy - 250} Q120 ${hy - 300} 150 ${hy - 220} Q110 ${hy - 240} 70 ${hy - 200} Z`} fill={you ? '#133a78' : FELT_D} />
    <rect x={-92} y={hy - 62} width={184} height={36} rx={18} fill="#f4efe4" />
    <circle cx={152} cy={hy - 214} r={20} fill="#e2b93c" stroke="#9a7a1c" strokeWidth={4} /><path d={`M140 ${hy - 210} h24`} stroke="#5a4210" strokeWidth={4} />
  </g>);
};

// el duende en primer plano (cara de trapo que llena la pantalla). open = ojos de verdad; grin = la costura se raja en dientes; scream = grito
export const Duende: React.FC<{t: number; open?: number; grin?: number; scream?: number; tilt?: number; you?: boolean; talk?: number; bg?: string}> =
  ({t, open = 0, grin = 0, scream = 0, tilt = 0, you = false, talk = 0, bg = '#0a0608'}) => {
  const skin = you ? '#c99070' : SKIN_E, skinD = you ? '#a87252' : SKIN_ED; const mo = Math.max(scream, grin, talk * 0.35);
  const eye = (cx: number) => open > 0.05
    ? <g><ellipse cx={cx} cy={860} rx={70 + 16 * scream} ry={(64 + 20 * scream) * open} fill={scream > 0.3 ? '#050202' : '#f4efe6'} />
        {scream <= 0.3 && <><circle cx={cx + Math.sin(t * 1.7) * 6} cy={866} r={20} fill="#140404" /><circle cx={cx + 6} cy={856} r={6} fill="#fff" /></>}
        {scream > 0.3 && <circle cx={cx} cy={862} r={7} fill="#ff2a2a" />}
        {[0, 1, 2].map(i => <path key={i} d={`M${cx - 66} ${850 + i * 9} q20 ${5 - i * 3} 34 ${-3 + i}`} stroke="#d05050" strokeWidth={3} fill="none" opacity={0.6 * open} />)}</g>
    : <g><circle cx={cx} cy={860} r={40} fill="#111" /><circle cx={cx + 12} cy={846} r={10} fill="#fff" opacity={0.75} /></g>;
  return (<Frame bg={bg}>
    <g transform={`rotate(${tilt} 540 900)`}>
      {/* traje y cuello */}
      <path d="M90 1920 Q120 1520 330 1430 L750 1430 Q960 1520 990 1920 Z" fill={you ? '#f2c230' : FELT} />
      <path d="M620 1430 L750 1430 Q960 1520 990 1920 L800 1920 Q760 1600 620 1430 Z" fill={you ? '#c99a18' : FELT_D} opacity={0.8} />
      <path d={`M260 1440 ${[...Array(9)].map((_, i) => `L${300 + i * 60} ${1440 + (i % 2 ? 110 : 20)}`).join(' ')} L820 1440 Q540 1380 260 1440 Z`} fill="#f4efe4" />
      {/* orejas puntudas */}
      <path d="M190 800 L40 640 L210 960 Z M890 800 L1040 640 L870 960 Z" fill={skinD} />
      {/* cara de trapo con costuras */}
      <circle cx={540} cy={900} r={370} fill={skin} />
      <path d="M700 560 Q920 700 900 960 Q860 1220 540 1270 Q800 1100 780 860 Q760 680 700 560 Z" fill={skinD} opacity={0.55} />
      <path d="M540 532 Q560 900 540 1268" stroke={skinD} strokeWidth={6} strokeDasharray="22 16" fill="none" opacity={0.8} />
      {you && <path d="M170 880 Q160 520 540 510 Q920 520 910 880 Q860 700 700 690 Q620 640 540 670 Q460 640 380 690 Q220 700 170 880 Z" fill="#241712" />}
      <circle cx={330} cy={1010} r={70} fill="#e8707a" opacity={0.5} /><circle cx={750} cy={1010} r={70} fill="#e8707a" opacity={0.5} />
      {eye(400)}{eye(680)}
      <ellipse cx={540} cy={960} rx={34} ry={26} fill={skinD} />
      {/* boca: sonrisa cosida / rajada con dientes / grito */}
      {mo > 0.05 ? <g>
          <path d={`M${330 - 40 * mo} 1060 Q540 ${1110 + 140 * mo} ${750 + 40 * mo} 1060 Q540 ${1080 - 20 * mo} ${330 - 40 * mo} 1060 Z`} fill="#140303" />
          {[...Array(13)].map((_, i) => <path key={i} d={`M${330 + i * 33} ${1064 + Math.sin(i / 12 * 3.14) * 18} l15 ${30 + 30 * mo} l15 ${-30 - 30 * mo}`} fill="#efe6cc" />)}
          {mo > 0.3 && [...Array(11)].map((_, i) => <path key={'b' + i} d={`M${370 + i * 33} ${1090 + 120 * mo - Math.sin(i / 10 * 3.14) * 22} l15 ${-26 - 20 * mo} l15 ${26 + 20 * mo}`} fill="#d8ceae" />)}
          {[...Array(7)].map((_, i) => <path key={'h' + i} d={`M${300 + i * 80} ${1050 + Math.sin(i / 6 * 3.14) * 22} l-6 -18 M${300 + i * 80} ${1050 + Math.sin(i / 6 * 3.14) * 22} l6 -18`} stroke="#3a0a0a" strokeWidth={4} />)}</g>
        : <g><path d="M380 1060 Q540 1150 700 1060" stroke="#9a1c24" strokeWidth={14} fill="none" strokeLinecap="round" />
            {[400, 450, 500, 540, 580, 630, 680].map((sx, i) => <path key={i} d={`M${sx - 12} ${1060 + Math.sin((sx - 380) / 320 * 3.14) * 46 - 14} l24 28`} stroke="#9a1c24" strokeWidth={7} />)}</g>}
      {/* gorro */}
      <path d="M140 700 Q190 330 520 230 Q860 120 1000 300 Q860 230 760 360 Q700 460 940 700 Z" fill={you ? '#1b4fa0' : FELT} />
      <path d="M520 230 Q860 120 1000 300 Q880 250 790 330 Z" fill={you ? '#133a78' : FELT_D} />
      <rect x={120} y={640} width={840} height={110} rx={55} fill="#f4efe4" />
      {[...Array(10)].map((_, i) => <circle key={i} cx={170 + i * 82} cy={690 + (i % 2) * 14} r={12} fill="#dcd5c6" />)}
      <g transform={`rotate(${Math.sin(t * 9) * 12} 1000 300)`}><circle cx={1000} cy={330} r={46} fill="#e2b93c" stroke="#9a7a1c" strokeWidth={8} /><path d="M970 340 h60" stroke="#5a4210" strokeWidth={8} /></g>
    </g>
  </Frame>);
};

// Samuel (7 años) en primer plano. cosa = el que lo imita (ojos de botón negro, costuras)
export type KidExpr = 'calm' | 'scared' | 'cry' | 'sleep' | 'hush';
export const Samuel: React.FC<{t: number; expr?: KidExpr; talk?: number; cosa?: number; look?: number; bg?: string; light?: string}> =
  ({t, expr = 'calm', talk = 0, cosa = 0, look = 0, bg = '#121a2a', light = '#9fd0ff'}) => {
  const bl = expr === 'sleep' ? 1 : cosa > 0.5 ? 0 : blinkAt(t, 2);
  const wide = expr === 'scared' || expr === 'cry' ? 1.2 : 1;
  const tr = expr === 'scared' || expr === 'cry' ? Math.sin(t * 37) * 2.5 : 0; const br = Math.sin(t * (expr === 'sleep' ? 1.5 : 3.5)) * 4;
  const mo = Math.max(expr === 'cry' ? 0.45 + 0.15 * Math.sin(t * 7) : expr === 'scared' ? 0.25 : 0, clamp(talk));
  const eye = (cx: number, s: number) => { if (cosa > 0.5) return <g><circle cx={cx} cy={820} r={58} fill="#0a0a0a" /><circle cx={cx + 16} cy={802} r={12} fill="#fff" opacity={0.7} />
      {[0, 1, 2, 3].map(i => <circle key={i} cx={cx + (i % 2 ? 14 : -14)} cy={820 + (i < 2 ? -14 : 14)} r={6} fill="#2a2a2a" />)}</g>;
    const h = 48 * wide * (1 - bl);
    return (<g><ellipse cx={cx} cy={820} rx={62} ry={Math.max(2, h)} fill="#f6f1e8" />
      {h > 6 && <g><clipPath id={'kc' + s}><ellipse cx={cx} cy={820} rx={62} ry={h} /></clipPath><g clipPath={`url(#kc${s})`}>
        <circle cx={cx + look * 20} cy={824} r={32} fill="#3c2414" /><circle cx={cx + look * 20} cy={824} r={16} fill="#0e0704" /><circle cx={cx + look * 20 + 10} cy={812} r={9} fill="#fff" /></g></g>}
      {h <= 6 && <path d={`M${cx - 52} 820 q52 20 104 0`} stroke="#3a2214" strokeWidth={7} fill="none" strokeLinecap="round" />}
      {expr === 'cry' && <path d={`M${cx - 20} ${870} q-10 ${60 + 30 * Math.abs(Math.sin(t * 2 + s))} 4 ${120}`} stroke="#bfe3ff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.85} />}</g>); };
  return (<Frame bg={bg}>
    <defs><radialGradient id="kl" cx="0.4" cy="0.3" r="0.9"><stop offset="0" stopColor={light} stopOpacity="0.3" /><stop offset="1" stopColor={light} stopOpacity="0" /></radialGradient></defs>
    <rect width={FW} height={FH} fill="url(#kl)" />
    <g transform={`translate(${tr},${br})`}>
      {/* piyama azul con dinosaurios */}
      <path d="M120 1920 Q150 1480 330 1400 Q540 1350 750 1400 Q930 1480 960 1920 Z" fill="#3f7fc4" />
      {[[300, 1680], [620, 1760], [800, 1640], [450, 1860]].map(([dx, dy], i) => <g key={i} transform={`translate(${dx},${dy})`}><ellipse cx={0} cy={0} rx={40} ry={24} fill="#8fd16a" /><circle cx={38} cy={-22} r={16} fill="#8fd16a" /><path d="M-40 0 l-26 -8 l20 18 Z" fill="#8fd16a" /></g>)}
      <path d="M330 1400 Q540 1500 750 1400 Q540 1460 330 1400 Z" fill="#2f63a0" />
      <path d="M460 1200 L455 1405 Q540 1440 625 1405 L620 1200 Z" fill={cosa > 0.5 ? '#c48a74' : '#c98d66'} />
      {/* cara redonda de niño */}
      <ellipse cx={270} cy={880} rx={44} ry={64} fill="#c98d66" /><ellipse cx={810} cy={880} rx={44} ry={64} fill="#b97e59" />
      <path d="M265 800 Q265 470 540 460 Q815 470 815 800 Q815 1060 720 1160 Q630 1240 540 1240 Q450 1240 360 1160 Q265 1060 265 800 Z" fill="#d79a72" />
      <path d="M650 490 Q815 560 815 800 Q815 1060 720 1160 Q630 1240 540 1240 Q700 1100 710 810 Q710 600 650 490 Z" fill="#c4865f" opacity={0.75} />
      {cosa > 0.3 && <path d="M300 900 Q540 940 780 900 M540 470 Q560 870 540 1270" stroke="#7a3c30" strokeWidth={5} strokeDasharray="18 14" fill="none" opacity={cosa} />}
      {[...Array(9)].map((_, i) => <circle key={i} cx={380 + (i % 3) * 22 + (i > 5 ? 320 : 0) - (i > 2 && i < 6 ? 0 : 0)} cy={960 + Math.floor((i % 6) / 3) * 18} r={6} fill="#a8623e" opacity={0.6} />)}
      <ellipse cx={380} cy={1000} rx={52} ry={28} fill="#e07a6a" opacity={0.28} /><ellipse cx={700} cy={1000} rx={52} ry={28} fill="#e07a6a" opacity={0.28} />
      {/* pelo despeinado */}
      <path d="M262 800 Q230 470 420 410 Q540 360 660 400 Q850 450 818 800 Q800 640 720 600 Q690 530 610 560 Q560 500 480 560 Q400 500 370 600 Q290 640 262 800 Z" fill="#3a2414" />
      <path d="M380 470 Q400 380 470 410 Q500 350 570 395 Q630 360 660 440 Q600 420 560 440 Q500 420 460 450 Q420 440 380 470 Z" fill="#3a2414" />
      {/* cejas */}
      <path d={`M340 ${720 - (expr === 'calm' || expr === 'sleep' ? 0 : 20)} Q400 ${700 - (expr === 'calm' || expr === 'sleep' ? 0 : 34)} 470 ${716 - (expr === 'calm' || expr === 'sleep' ? 0 : 26)}`} stroke="#3a2414" strokeWidth={18} strokeLinecap="round" fill="none" />
      <path d={`M610 ${716 - (expr === 'calm' || expr === 'sleep' ? 0 : 26)} Q680 ${700 - (expr === 'calm' || expr === 'sleep' ? 0 : 34)} 740 ${720 - (expr === 'calm' || expr === 'sleep' ? 0 : 20)}`} stroke="#3a2414" strokeWidth={18} strokeLinecap="round" fill="none" />
      {eye(405, 0)}{eye(675, 1)}
      <path d="M540 880 Q522 960 510 980 Q540 1000 570 980" stroke="#b07250" strokeWidth={8} fill="none" strokeLinecap="round" />
      {cosa > 0.5 ? <g><path d="M360 1070 Q540 1200 720 1070" stroke="#7a1c1c" strokeWidth={12} fill="none" strokeLinecap="round" />
          {[390, 440, 490, 540, 590, 640, 690].map((sx, i) => <path key={i} d={`M${sx - 10} ${1070 + Math.sin((sx - 360) / 360 * 3.14) * 62 - 12} l20 24`} stroke="#7a1c1c" strokeWidth={6} />)}</g>
        : expr === 'hush' ? <path d="M500 1090 Q540 1080 580 1090" stroke="#7a3c30" strokeWidth={10} fill="none" strokeLinecap="round" />
        : mo > 0.05 ? <g><ellipse cx={540} cy={1090} rx={46 + 14 * mo} ry={10 + 54 * mo} fill="#3a1414" /><ellipse cx={540} cy={1090 + 34 * mo} rx={26} ry={10 * mo} fill="#c0505a" /></g>
        : <path d={`M490 1086 Q540 ${expr === 'sleep' || expr === 'calm' ? 1110 : 1080} 590 1086`} stroke="#7a3c30" strokeWidth={9} fill="none" strokeLinecap="round" />}
    </g>
  </Frame>);
};

// manos sobre las rodillas (Samuel, kid) o tus manos (kid=false); felt 0→1 = se vuelven de trapo rojo con costuras
export const FeltHands: React.FC<{t: number; felt?: number; kid?: boolean; dark?: number}> = ({t, felt = 0, kid = true, dark = 0}) => {
  const f = clamp(felt); const mix = (a: string, b: string) => { const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
    const A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * f)).join(',')})`; };
  const sk = mix(kid ? '#d79a72' : '#b47c57', FELT), sh = mix(kid ? '#c4865f' : '#9c6845', FELT_D);
  const s = kid ? 0.85 : 1.1; const tr = Math.sin(t * 33) * 3;
  const hand = (x: number, flip: number) => (<g transform={`translate(${x},${1000 + tr}) scale(${flip * s},${s})`}>
    <path d="M-170 160 Q-150 40 -40 10 L60 0 Q130 10 140 60 L120 120 Q40 160 -40 170 Z" fill={sk} />
    {[0, 1, 2, 3].map(i => <path key={i} d={`M${60 + i * 4} ${4 + i * 30} Q${160 + i * 4} ${-10 + i * 40} ${180 - i * 12} ${40 + i * 34}`} stroke={sh} strokeWidth={44} fill="none" strokeLinecap="round" />)}
    {[0, 1, 2, 3].map(i => <path key={'f' + i} d={`M${60 + i * 4} ${4 + i * 30} Q${160 + i * 4} ${-10 + i * 40} ${180 - i * 12} ${40 + i * 34}`} stroke={sk} strokeWidth={36} fill="none" strokeLinecap="round" />)}
    <path d="M-10 30 Q40 -40 100 -30" stroke={sh} strokeWidth={42} fill="none" strokeLinecap="round" /><path d="M-10 30 Q40 -40 100 -30" stroke={sk} strokeWidth={34} fill="none" strokeLinecap="round" />
    {f > 0.3 && <path d="M-150 120 Q-40 60 120 70 M30 10 Q60 60 40 150" stroke="#f4efe4" strokeWidth={5} strokeDasharray="16 12" fill="none" opacity={f} />}
    {f < 0.7 && [0, 1, 2, 3].map(i => <ellipse key={'n' + i} cx={178 - i * 12} cy={38 + i * 34} rx={12} ry={9} fill="#f2dccb" opacity={0.8 * (1 - f)} />)}
    <path d="M-170 160 Q-150 40 -40 10" stroke={kid ? '#3f7fc4' : '#33505f'} strokeWidth={80} fill="none" />
  </g>);
  return (<Frame bg="#0c1018">
    <rect width={FW} height={FH} fill={kid ? '#1a2234' : '#151a26'} />
    {/* rodillas / piernas */}
    <path d="M0 1300 Q540 1180 1080 1300 L1080 1920 L0 1920 Z" fill={kid ? '#3f7fc4' : '#26323c'} />
    <path d="M0 1300 Q540 1180 1080 1300" stroke={kid ? '#2f63a0' : '#1a2228'} strokeWidth={20} fill="none" />
    {kid && [...Array(4)].map((_, i) => <g key={i} transform={`translate(${180 + i * 240},${1500 + (i % 2) * 140})`}><ellipse cx={0} cy={0} rx={40} ry={24} fill="#8fd16a" /><circle cx={38} cy={-22} r={16} fill="#8fd16a" /></g>)}
    {hand(300, 1)}{hand(780, -1)}
    {f > 0.5 && <rect width={FW} height={FH} fill="#ff1a2a" opacity={0.08 * f} />}
    {dark > 0 && <rect width={FW} height={FH} fill="#01020a" opacity={0.75 * dark} />}
  </Frame>);
};

// tarjeta de reglas que venía con el duende (navideña, escrita a máquina adelante y a mano atrás)
const CARD_F = ['1. Nunca lo toques con las manos.', '    Si lo tocas, te escoge.', '2. Si suenan cascabeles después', '    de las 3, apaga el árbol.'];
const CARD_B = ['3. Si alguien de la casa te llama,', '    pregúntale qué le pidió', '    al Niño Dios.', '4. Antes de las 4, el duende', '    vuelve a su caja. Si no,', '    alguien se va en su lugar.'];
const RF = [1, 1, 2, 2], RB = [3, 3, 3, 4, 4, 4];
export const Card: React.FC<{t: number; hi?: number; back?: boolean; shake?: number}> = ({t, hi = 0, back = false, shake = 0}) => {
  const sx = shake * Math.sin(t * 41) * 5; const L = back ? CARD_B : CARD_F, R = back ? RB : RF;
  return (<Frame bg="#07090f">
    <defs><radialGradient id="cl" cx="0.5" cy="0.4" r="0.7"><stop offset="0" stopColor="#cfe2ff" stopOpacity="0.3" /><stop offset="1" stopColor="#cfe2ff" stopOpacity="0" /></radialGradient></defs>
    <rect width={FW} height={FH} fill="url(#cl)" />
    <g transform={`translate(${sx},0) rotate(${back ? 3 : -3} 540 760)`}>
      <rect x={100} y={320} width={880} height={820} rx={18} fill="#f7f1e1" />
      <rect x={124} y={344} width={832} height={772} rx={12} fill="none" stroke={FELT} strokeWidth={14} />
      <rect x={146} y={366} width={788} height={728} rx={8} fill="none" stroke="#1b5e2a" strokeWidth={5} strokeDasharray="14 10" />
      {/* acebo */}
      {[[170, 390], [910, 1070]].map(([hx, hy], k) => <g key={k} transform={`translate(${hx},${hy}) rotate(${k ? 180 : 0})`}>
        <path d="M0 0 q40 -30 80 0 q-10 20 0 40 q-40 -20 -80 0 q10 -20 0 -40 Z" fill="#1b5e2a" transform="rotate(30)" /><path d="M0 0 q40 -30 80 0 q-10 20 0 40 q-40 -20 -80 0 q10 -20 0 -40 Z" fill="#24733a" transform="rotate(80)" />
        <circle cx={6} cy={10} r={14} fill={FELT} /><circle cx={24} cy={2} r={12} fill={FELT} /></g>)}
      {!back && <g><text x={540} y={470} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={50} fill={FELT}>DUENDE DE NOCHEBUENA</text>
        <text x={540} y={530} textAnchor="middle" fontFamily={F} fontWeight={700} fontSize={32} fill="#1b5e2a">Reglas de la casa</text></g>}
      {back && <text x={540} y={470} textAnchor="middle" fontFamily={F} fontStyle="italic" fontWeight={800} fontSize={40} fill="#1d2a6b">(atrás, a mano)</text>}
      {L.map((l, i) => { const on = hi > 0 && R[i] === hi; const red = back && R[i] === 4; const y = (back ? 580 : 640) + i * 74;
        return (<g key={i}>{on && <rect x={180} y={y - 44} width={730} height={58} fill="#ffe14a" opacity={0.6} />}
          <text x={190} y={y} fontFamily={F} fontStyle={back ? 'italic' : 'normal'} fontWeight={on ? 800 : 700} fontSize={40}
            fill={red ? '#a01218' : back ? '#1d2a6b' : '#2a1a10'} opacity={hi > 0 && !on ? 0.5 : 1}>{l}</text></g>); })}
      {back && hi === 4 && <path d="M190 1040 Q540 1030 900 1044 M200 1054 Q540 1046 880 1058" stroke="#a01218" strokeWidth={5} fill="none" />}
    </g>
    <path d="M60 1920 Q40 1500 160 1180 Q200 1120 260 1150 L300 1240 Q240 1500 330 1920 Z" fill="#b47c57" />
    <path d="M150 1200 Q170 1100 250 1110 Q300 1130 280 1200" fill="#b47c57" />
  </Frame>);
};

// árbol de Navidad con luces (lights 0 = apagado; red = todas rojas)
const Tree: React.FC<{t: number; x: number; y: number; s?: number; lights?: number; red?: boolean}> = ({t, x, y, s = 1, lights = 1, red = false}) => {
  const cols = ['#ff3b3b', '#ffd23a', '#3bd1ff', '#7dff6a', '#ff7af0'];
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-22} y={-60} width={44} height={70} fill="#4a2f1d" /><path d="M-70 10 L70 10 L55 70 L-55 70 Z" fill="#8a1c20" />
    {[0, 1, 2, 3].map(i => <path key={i} d={`M${-230 + i * 40} ${-60 - i * 170} L0 ${-300 - i * 170} L${230 - i * 40} ${-60 - i * 170} Z`} fill={i % 2 ? '#1d4a2a' : '#235a32'} />)}
    <path d="M0 -860 l18 40 l44 4 l-34 28 l10 44 l-38 -24 l-38 24 l10 -44 l-34 -28 l44 -4 Z" fill={lights > 0.1 ? '#ffd23a' : '#6a5a2a'} />
    {[...Array(34)].map((_, i) => { const row = Math.floor(i / 7), k = (i % 7) / 6; const w = 200 - row * 38;
      const lx = -w + 2 * w * k + (row % 2) * 16, ly = -100 - row * 160 - Math.sin(k * 3.14) * 30;
      const on = lights * (red ? (0.6 + 0.4 * Math.sin(t * 9 + i)) : ((Math.floor(t * 3) + i) % 3 === 0 ? 0.5 : 1));
      const c = red ? '#ff1a1a' : cols[i % 5];
      return <g key={i}><circle cx={lx} cy={ly} r={13} fill={on > 0.1 ? c : '#2a2a2a'} opacity={on > 0.1 ? 1 : 0.6} />{on > 0.1 && <circle cx={lx} cy={ly} r={34} fill={c} opacity={0.22 * on} />}</g>; })}
  </g>);
};
// la sala: ventana con Bogotá y Monserrate, árbol, pesebre, repisa con la caja (y el duende), sofá, pasillo
export const Sala: React.FC<{t: number; elf?: 'shelf' | 'none'; box?: 'open' | 'closed' | 'shake'; lights?: number; red?: boolean; dark?: number; thing?: number; kid?: boolean; dawn?: boolean; youElf?: boolean; flash?: number; glint?: number}> =
  ({t, elf = 'none', box = 'open', lights = 1, red = false, dark = 0, thing = 0, kid = false, dawn = false, youElf = false, flash = 0, glint = 0}) => {
  const bx = box === 'shake' ? Math.sin(t * 60) * 5 : 0;
  return (<Frame bg="#0d1220">
    <rect width={FW} height={1380} fill={dawn ? '#8d9aa8' : '#1e2840'} /><rect y={1380} width={FW} height={540} fill={dawn ? '#6b5440' : '#2a2018'} />
    {[...Array(6)].map((_, i) => <rect key={i} x={0} y={1420 + i * 84} width={FW} height={5} fill="#000" opacity={0.25} />)}
    {/* ventana: Bogotá de noche, Monserrate con la iglesia iluminada */}
    <rect x={380} y={300} width={400} height={520} fill={dawn ? '#f1c9a0' : '#0a1226'} />
    {!dawn && <path d="M380 640 L470 520 L540 470 L600 430 L660 470 L780 560 L780 820 L380 820 Z" fill="#05080f" />}
    {dawn && <path d="M380 640 L470 520 L540 470 L600 430 L660 470 L780 560 L780 820 L380 820 Z" fill="#6a7a74" />}
    <rect x={590} y={404} width={22} height={28} fill={dawn ? '#ddd' : '#fff4c8'} /><path d="M586 404 L601 386 L616 404 Z" fill={dawn ? '#ddd' : '#fff4c8'} />
    {!dawn && [...Array(30)].map((_, i) => <circle key={i} cx={396 + (i * 53) % 370} cy={690 + (i * 31) % 120} r={4} fill={['#ffe9b0', '#ffd23a', '#ff3b3b', '#3bd1ff'][i % 4]} opacity={0.85} />)}
    <rect x={380} y={300} width={400} height={520} fill="none" stroke="#e9e6dc" strokeWidth={16} /><path d="M580 300 V820 M380 560 H780" stroke="#e9e6dc" strokeWidth={8} />
    {/* pasillo oscuro a la izquierda */}
    <rect x={40} y={420} width={260} height={960} fill="#05070c" /><rect x={30} y={410} width={280} height={970} fill="none" stroke="#3a2a1c" strokeWidth={18} />
    {thing > 0 && <g opacity={clamp(thing * 1.5)}><clipPath id="hallc"><rect x={40} y={420} width={260} height={960} /></clipPath>
      <g clipPath="url(#hallc)"><DollG t={t} x={170} y={1380} s={0.55} tall={0.75} eyes={1} grin={0.6} stand /></g></g>}
    {/* repisa con la caja */}
    <rect x={40} y={1000} width={0} height={0} />
    <rect x={820} y={380} width={240} height={22} fill="#5a3a24" /><path d="M840 402 l20 40 M1040 402 l-20 40" stroke="#3e2716" strokeWidth={10} />
    <g transform={`translate(${bx},-180)`}>
      <path d="M850 560 L850 470 L990 470 L990 560 Z" fill="#b98a52" /><path d="M850 470 L990 470 L970 450 L870 450 Z" fill={box === 'open' ? '#8a6238' : '#c99c62'} />
      {box === 'open' && <path d="M850 470 L800 420 L870 450 Z M990 470 L1040 420 L970 450 Z" fill="#a37a48" />}
      {box !== 'open' && <rect x={905} y={448} width={30} height={112} fill="#d8cfb0" opacity={0.85} />}
      <rect x={866} y={500} width={108} height={30} fill={FELT} /><text x={920} y={522} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={18} fill="#fff">DUENDE</text>
    </g>
    {elf === 'shelf' && <DollG t={t} x={930} y={380} s={0.3} you={youElf} />}
    {glint > 0 && <g opacity={glint}><circle cx={170} cy={1250} r={60} fill="#e2b93c" opacity={0.15} /><circle cx={170} cy={1250} r={16} fill="#e2b93c" /><circle cx={210} cy={1262} r={12} fill="#e2b93c" opacity={0.8} /></g>}
    {/* árbol y pesebre */}
    <Tree t={t} x={880} y={1360} s={0.95} lights={lights} red={red} />
    <rect x={620} y={1290} width={300} height={90} fill="#5a3a24" /><path d="M640 1290 L700 1220 L760 1290 Z" fill="#7a5a3a" />
    {[[690, 1280, '#2f5fa0'], [740, 1280, '#7a4a2a'], [715, 1288, '#f2e4c8']].map(([px, py, c], i) => <g key={i}><ellipse cx={px as number} cy={(py as number) - 16} rx={12} ry={20} fill={c as string} /><circle cx={px as number} cy={(py as number) - 40} r={9} fill="#e0b088" /></g>)}
    <path d="M800 1290 q30 -40 60 0 Z" fill="#c9c4b8" />
    {/* sofá */}
    <path d="M0 1260 L520 1260 Q560 1260 560 1300 L560 1560 L0 1560 Z" fill="#6a2f3a" /><rect x={0} y={1380} width={540} height={110} rx={20} fill="#7c3a46" />
    <rect x={480} y={1300} width={90} height={260} rx={30} fill="#5a2630" />
    {kid && <g><ellipse cx={180} cy={1350} rx={60} ry={54} fill="#d79a72" /><path d="M120 1340 Q120 1280 180 1282 Q240 1286 242 1330 Q200 1310 160 1320 Z" fill="#3a2414" />
      <path d="M160 1356 q12 8 24 0" stroke="#3a2214" strokeWidth={5} fill="none" /><path d="M220 1360 Q350 1310 470 1350 L470 1400 L220 1400 Z" fill="#3f7fc4" /></g>}
    {lights > 0.1 && !dawn && <rect width={FW} height={FH} fill={red ? '#ff1a1a' : '#ffcf8a'} opacity={red ? 0.1 + 0.05 * Math.sin(t * 9) : 0.05} />}
    {!dawn && <rect width={FW} height={FH} fill="#0a1830" opacity={0.25} />}
    {dark > 0 && <rect width={FW} height={FH} fill="#01020a" opacity={0.94 * dark} />}
    {flash > 0 && <g><defs><radialGradient id="fl" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fff6d8" stopOpacity="0.5" /><stop offset="1" stopColor="#fff6d8" stopOpacity="0" /></radialGradient></defs>
      <ellipse cx={540} cy={1500} rx={420 * flash} ry={300 * flash} fill="url(#fl)" /></g>}
  </Frame>);
};

// piso del pasillo alumbrado con la linterna del celular: el duende sentado mirándote
export const FloorElf: React.FC<{t: number; eyes?: number; near?: number; grin?: number}> = ({t, eyes = 0, near = 0, grin = 0}) => (<Frame bg="#020306">
  <defs><radialGradient id="fe" cx="0.5" cy="0.62" r="0.45"><stop offset="0" stopColor="#fff3d0" stopOpacity="0.55" /><stop offset="0.7" stopColor="#fff3d0" stopOpacity="0.12" /><stop offset="1" stopColor="#fff3d0" stopOpacity="0" /></radialGradient></defs>
  <path d="M0 900 L1080 900 L1080 1920 L0 1920 Z" fill="#3a2c20" />
  {[...Array(8)].map((_, i) => <path key={i} d={`M${-400 + i * 260} 1920 L${380 + i * 50} 900`} stroke="#1e160f" strokeWidth={6} />)}
  <rect width={FW} height={900} fill="#151a26" /><rect y={860} width={FW} height={40} fill="#2a2018" />
  <rect width={FW} height={FH} fill="url(#fe)" />
  <ellipse cx={540} cy={1250} rx={220} ry={40} fill="#000" opacity={0.45} />
  <DollG t={t} x={540} y={1180} s={1.25 + 0.6 * near} eyes={eyes} grin={grin} />
  <rect width={FW} height={FH} fill="#000" opacity={0.25} />
</Frame>);

// cuarto de Samuel: su cama vacía, el clóset entreabierto (ojos en la rendija)
export const KidRoom: React.FC<{t: number; empty?: boolean; open?: number; eyes?: number; kid?: boolean}> = ({t, empty = true, open = 0.08, eyes = 0, kid = false}) => (<Frame bg="#121828">
  <defs><linearGradient id="kr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#9fb7ff" stopOpacity="0.3" /><stop offset="1" stopColor="#9fb7ff" stopOpacity="0" /></linearGradient></defs>
  <rect width={FW} height={1300} fill="#24304a" /><rect y={1300} width={FW} height={620} fill="#2e2418" />
  {[...Array(8)].map((_, i) => <rect key={i} x={0} y={1340 + i * 74} width={FW} height={4} fill="#1c150e" />)}
  {/* afiche de dinosaurio */}
  <rect x={80} y={330} width={260} height={320} fill="#e9d9a8" stroke="#3a2a1c" strokeWidth={8} /><ellipse cx={210} cy={520} rx={80} ry={50} fill="#5aa04a" /><circle cx={270} cy={460} r={34} fill="#5aa04a" /><path d="M130 520 l-50 -10 l40 30 Z" fill="#5aa04a" />
  {/* ventana */}
  <rect x={120} y={760} width={0} height={0} />
  <path d="M0 640 L380 640 L760 1500 L0 1500 Z" fill="url(#kr)" />
  {/* clóset */}
  <rect x={600} y={330} width={420} height={1000} fill="#4a3220" /><rect x={612} y={342} width={396} height={976} fill="#020203" />
  {kid && open > 0.4 && <g transform="translate(810,1316) scale(0.42)"><circle cx={0} cy={-330} r={130} fill="#d79a72" /><path d="M-130 -340 Q-140 -470 0 -470 Q140 -470 130 -340 Q90 -400 0 -400 Q-90 -400 -130 -340 Z" fill="#3a2414" />
    <circle cx={-46} cy={-330} r={22} fill="#fff" /><circle cx={46} cy={-330} r={22} fill="#fff" /><circle cx={-46} cy={-328} r={11} fill="#111" /><circle cx={46} cy={-328} r={11} fill="#111" />
    <path d="M-200 0 Q-200 -200 0 -210 Q200 -200 200 0 Z" fill="#3f7fc4" /><ellipse cx={-80} cy={-120} rx={70} ry={90} fill="#3f7fc4" /><ellipse cx={80} cy={-120} rx={70} ry={90} fill="#3f7fc4" /></g>}
  {eyes > 0 && <g opacity={eyes}><ellipse cx={652} cy={760} rx={46} ry={24} fill="#ffe9b0" opacity={0.18} /><circle cx={636} cy={760} r={13} fill="#fff" /><circle cx={670} cy={760} r={13} fill="#fff" /><circle cx={637} cy={762} r={6} fill="#000" /><circle cx={671} cy={762} r={6} fill="#000" /></g>}
  <g transform={`translate(1008,0) scale(${1 - 0.9 * open},1) translate(-1008,0)`}><rect x={612} y={342} width={396} height={976} fill="#6a4a30" />
    <rect x={650} y={380} width={320} height={420} fill="none" stroke="#4a3220" strokeWidth={10} /><rect x={650} y={860} width={320} height={420} fill="none" stroke="#4a3220" strokeWidth={10} /><circle cx={640} cy={830} r={14} fill="#c9a24a" /></g>
  <g transform="translate(0,300)">{/* cama de Samuel */}
  <rect x={40} y={1150} width={50} height={300} rx={8} fill="#3a5a8a" /><rect x={60} y={1260} width={600} height={160} rx={20} fill="#3a5a8a" />
  <rect x={70} y={1210} width={580} height={80} rx={26} fill="#e9e3d6" /><ellipse cx={170} cy={1200} rx={100} ry={44} fill="#f6f2ea" />
  {empty ? <path d="M200 1220 Q350 1160 480 1230 Q560 1250 650 1236 L650 1300 L200 1300 Z" fill="#8fd16a" />
    : <path d="M200 1200 Q400 1150 650 1210 L650 1300 L200 1300 Z" fill="#8fd16a" />}
  <path d="M260 1250 q40 -30 70 0 M420 1240 q40 -30 70 0" stroke="#6aa84a" strokeWidth={8} fill="none" />
  </g>
  <rect width={FW} height={FH} fill="#0a1830" opacity={0.3} />
</Frame>);

// la caja del duende de cerca: cerrada con cinta, temblando; open = tapa abierta; doll = el duende adentro asomado
export const BoxClose: React.FC<{t: number; shake?: number; open?: number; doll?: number; you?: boolean; dawn?: boolean; hands?: number}> = ({t, shake = 0, open = 0, doll = 0, you = false, dawn = false, hands = 0}) => {
  const dx = shake * Math.sin(t * 63) * 8, dr = shake * Math.sin(t * 41) * 1.5;
  return (<Frame bg={dawn ? '#5c5a58' : '#06070b'}>
    <defs><radialGradient id="bxl" cx="0.5" cy="0.45" r="0.6"><stop offset="0" stopColor={dawn ? '#ffe2b0' : '#cfe2ff'} stopOpacity="0.35" /><stop offset="1" stopColor="#cfe2ff" stopOpacity="0" /></radialGradient></defs>
    <rect width={FW} height={FH} fill="url(#bxl)" />
    <rect x={0} y={1060} width={FW} height={60} fill="#5a3a24" /><rect x={0} y={1120} width={FW} height={30} fill="#3e2716" />
    <g transform={`translate(${dx},0) rotate(${dr} 540 1060)`}>
      {doll > 0 && <g><clipPath id="bxc"><rect x={200} y={0} width={680} height={700} /></clipPath>
        <g clipPath="url(#bxc)"><DollG t={t} x={540} y={980 - 280 * doll} s={1.3} you={you} eyes={you ? 1 : 0} /></g></g>}
      <path d="M220 1060 L220 690 L860 690 L860 1060 Z" fill="#b98a52" />
      <path d="M640 690 L860 690 L860 1060 L700 1060 Z" fill="#a37a48" />
      {open > 0.05 ? <g><path d={`M220 690 L${220 - 120 * open} ${690 - 160 * open} L${300 - 40 * open} ${690 - 60 * open} Z`} fill="#c99c62" /><path d={`M860 690 L${860 + 120 * open} ${690 - 160 * open} L${780 + 40 * open} ${690 - 60 * open} Z`} fill="#c99c62" /></g>
        : <g><rect x={200} y={660} width={680} height={50} fill="#c99c62" /><rect x={500} y={650} width={80} height={420} fill="#e3dcc4" opacity={0.85} /></g>}
      <rect x={290} y={800} width={500} height={130} fill={FELT} /><text x={540} y={880} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={66} fill="#fff">DUENDE</text>
      <text x={540} y={990} textAnchor="middle" fontFamily={F} fontWeight={700} fontSize={30} fill="#4a3220">hecho a mano · San Victorino</text>
    </g>
    {hands > 0 && [-1, 1].map(sd => <g key={sd} transform={`translate(${540 + sd * (420 - 140 * hands)},${doll > 0.3 ? 560 : 700}) scale(${sd},1)`}>
      <path d="M-400 120 L-120 60 Q-40 40 0 70 L10 130 Q-60 170 -140 170 L-400 220 Z" fill="#b47c57" /><path d="M-400 120 L-250 90 L-250 205 L-400 220 Z" fill="#f2c230" />
      {[0, 1, 2].map(i => <path key={i} d={`M-10 ${80 + i * 30} q50 0 60 ${20}`} stroke="#9c6845" strokeWidth={28} strokeLinecap="round" fill="none" />)}</g>)}
    {!dawn && <rect width={FW} height={FH} fill="#000" opacity={0.2} />}
  </Frame>);
};

// el brazo de Samuel agarrado por una mano larga de trapo que lo jala (k = cuánto lo arrastra)
export const Grab: React.FC<{t: number; k?: number}> = ({t, k = 0}) => {
  const dx = 380 * clamp(k); const tr = Math.sin(t * 40) * 4;
  return (<Frame bg="#020306">
    <defs><radialGradient id="gb" cx="0.45" cy="0.5" r="0.55"><stop offset="0" stopColor="#fff3d0" stopOpacity="0.35" /><stop offset="1" stopColor="#fff3d0" stopOpacity="0" /></radialGradient></defs>
    <rect width={FW} height={FH} fill="url(#gb)" />
    <g transform={`translate(${dx + tr},0)`}>
      {/* brazo del niño (manga de piyama) */}
      <path d="M-200 820 L380 860 L380 1000 L-200 1020 Z" fill="#3f7fc4" /><ellipse cx={120} cy={930} rx={44} ry={26} fill="#8fd16a" />
      <path d="M380 870 L560 880 Q620 885 640 930 Q620 980 560 985 L380 990 Z" fill="#d79a72" />
      {[0, 1, 2, 3].map(i => <path key={i} d={`M600 ${895 + i * 24} q60 ${-4 + i * 3} 80 ${10}`} stroke="#c4865f" strokeWidth={22} strokeLinecap="round" fill="none" />)}
      {/* mano de trapo que lo agarra desde la derecha (brazo largo hacia afuera de la pantalla) */}
      <path d="M1400 760 Q900 800 560 860" stroke={FELT} strokeWidth={70} strokeLinecap="round" fill="none" />
      <path d="M1400 760 Q900 800 560 860" stroke={FELT_D} strokeWidth={6} strokeDasharray="20 16" fill="none" />
      <path d="M560 860 Q470 850 450 900 Q440 960 470 1010 Q520 1040 600 1010" stroke="#f4efe4" strokeWidth={56} strokeLinecap="round" fill="none" />
      {[0, 1, 2].map(i => <path key={i} d={`M${470 + i * 40} 1010 q10 30 -10 50`} stroke="#f4efe4" strokeWidth={34} strokeLinecap="round" fill="none" />)}
    </g>
    <rect width={FW} height={FH} fill="#000" opacity={0.15} />
  </Frame>);
};

// pasillo del apartamento: la cosa de trapo estirada hasta el techo (stretch 0→1), ustedes en primer plano de espaldas
export const HomeHall: React.FC<{t: number; stretch?: number; dark?: number}> = ({t, stretch = 1, dark = 0}) => (<Frame bg="#06080e">
  <path d="M0 0 L380 600 L700 600 L1080 0 Z" fill="#141a28" /><path d="M0 1920 L380 1300 L700 1300 L1080 1920 Z" fill="#2a2018" />
  <path d="M0 0 L380 600 L380 1300 L0 1920 Z" fill="#1c2436" /><path d="M1080 0 L700 600 L700 1300 L1080 1920 Z" fill="#18202f" />
  <rect x={380} y={600} width={320} height={700} fill="#0a0d14" />
  {[0, 1].map(i => <path key={i} d={`M${100 + i * 160} ${300 + i * 200} L${100 + i * 160} ${1600 - i * 200} L${220 + i * 130} ${1470 - i * 160} L${220 + i * 130} ${400 + i * 170} Z`} fill="#3a2a1c" />)}
  <ellipse cx={540} cy={1300} rx={260} ry={40} fill="#ff2a2a" opacity={0.08} />
  <DollG t={t} x={540} y={1300} s={0.55} tall={stretch} eyes={1} grin={0.9} stand />
  {/* ustedes de espaldas (silueta) */}
  <path d="M330 1920 Q340 1640 440 1600 Q540 1570 640 1600 Q740 1640 750 1920 Z" fill="#000" /><ellipse cx={540} cy={1510} rx={100} ry={110} fill="#000" />
  <path d="M760 1920 Q770 1760 830 1740 Q890 1730 930 1760 Q970 1800 970 1920 Z" fill="#000" /><ellipse cx={860} cy={1690} rx={62} ry={66} fill="#000" />
  {dark > 0 && <rect width={FW} height={FH} fill="#000" opacity={0.9 * dark} />}
</Frame>);

// ================= «Las reglas de la escalera» (7-dic) =================
// figura de cuerpo entero (plana) para planos generales: mamá con uniforme, don Efraín, el muchacho fantasma
export const Body: React.FC<{t: number; x: number; y: number; s?: number; skin?: string; top?: string; pants?: string; hair?: 'short' | 'bun' | 'cap' | 'gray'; walk?: number; back?: boolean; op?: number; tint?: string}> =
  ({t, x, y, s = 1, skin = '#c98f68', top = '#33505f', pants = '#2a2f3a', hair = 'short', walk = 0, back = false, op = 1, tint}) => {
  const ph = Math.sin(t * 7) * walk; const sk = tint || skin, tp = tint || top, pn = tint || pants;
  return (<g transform={`translate(${x},${y - Math.abs(ph) * 6}) scale(${s})`} opacity={op}>
    <ellipse cx={0} cy={4} rx={90} ry={14} fill="#000" opacity={0.25 * op} />
    <path d={`M-30 -300 L${-40 + ph * 30} -10 M30 -300 L${40 - ph * 30} -10`} stroke={pn} strokeWidth={46} strokeLinecap="round" />
    <ellipse cx={-42 + ph * 30} cy={-6} rx={34} ry={14} fill={tint || '#1a1a1a'} /><ellipse cx={42 - ph * 30} cy={-6} rx={34} ry={14} fill={tint || '#1a1a1a'} />
    <path d="M-80 -560 Q-90 -400 -70 -290 L70 -290 Q90 -400 80 -560 Q0 -600 -80 -560 Z" fill={tp} />
    <path d={`M-78 -545 Q${-120 - ph * 20} -440 ${-104 - ph * 30} -330 M78 -545 Q${120 + ph * 20} -440 ${104 + ph * 30} -330`} stroke={tp} strokeWidth={36} fill="none" strokeLinecap="round" />
    <circle cx={-104 - ph * 30} cy={-322} r={20} fill={sk} /><circle cx={104 + ph * 30} cy={-322} r={20} fill={sk} />
    <rect x={-20} y={-610} width={40} height={50} fill={sk} />
    <ellipse cx={0} cy={-670} rx={62} ry={72} fill={sk} />
    {hair === 'short' && <path d="M-64 -680 Q-66 -760 0 -762 Q66 -760 64 -680 Q40 -720 0 -716 Q-40 -720 -64 -680 Z" fill={tint || '#241712'} />}
    {hair === 'bun' && <g fill={tint || '#1d1410'}><path d="M-66 -660 Q-70 -760 0 -764 Q70 -760 66 -660 Q50 -716 0 -718 Q-50 -716 -66 -660 Z" /><circle cx={0} cy={-760} r={30} /></g>}
    {hair === 'gray' && <path d="M-64 -660 Q-70 -740 0 -746 Q70 -740 64 -660 Q40 -700 0 -700 Q-40 -700 -64 -660 Z" fill={tint || '#cfccc4'} />}
    {hair === 'cap' && <g fill={tint || '#1c2440'}><path d="M-66 -690 Q-60 -760 0 -764 Q60 -760 66 -690 Z" /><path d="M-66 -690 L-110 -680 L-66 -676 Z" /><circle cx={0} cy={-724} r={10} fill={tint || '#d9b44a'} /></g>}
    {!back && <g><circle cx={-22} cy={-668} r={6} fill="#120a05" /><circle cx={22} cy={-668} r={6} fill="#120a05" /></g>}
  </g>);
};

// rellano del piso 7 en la escalera del edificio: puerta del 702 con corona, «PISO 7» pintado, extintor,
// escalera que sube (izquierda) y que baja (abajo a la derecha). Anomalías: eyes (la corona tiene ojos), ajar (puerta entreabierta
// con luz y olor a buñuelos), red (luz roja), crawl (la cosa asoma subiendo), efrain (sentado en la escalera con linterna), you (fantasma)
export const Stairwell: React.FC<{t: number; eyes?: number; ajar?: number; red?: number; flicker?: number; crawl?: number; efrain?: number; you?: number; dark?: number; hand?: number; sheet?: boolean; dawn?: boolean; seven?: string}> =
  ({t, eyes = 0, ajar = 0, red = 0, flicker = 0, crawl = 0, efrain = 0, you = 0, dark = 0, hand = 0, sheet = true, dawn = false, seven = '7'}) => {
  const off = flicker > 0 && Math.sin(t * 19) * Math.sin(t * 6.1) > 0.2 * (1 - flicker);
  const a = clamp(ajar), k = clamp(crawl);
  const look = Math.sin(t * 1.7) * 10;
  return (<Frame bg="#0b0c10">
    <defs>
      <radialGradient id="esL" cx="0.5" cy="0.03" r="0.85"><stop offset="0" stopColor={red > 0.5 ? '#ff4040' : '#f6fff2'} stopOpacity={off ? 0.05 : 0.38} /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
      <linearGradient id="esD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4b4a44" /><stop offset="1" stopColor="#030304" /></linearGradient>
      <linearGradient id="esW" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffcf7a" /><stop offset="1" stopColor="#ff9a3a" /></linearGradient>
    </defs>
    {/* paredes: arriba crema, abajo zócalo verde */}
    <rect width={FW} height={1480} fill={dawn ? '#ddd5bd' : '#b9b097'} />
    <rect y={1060} width={FW} height={420} fill={dawn ? '#7a8f7c' : '#56685a'} /><rect y={1048} width={FW} height={14} fill="#3a483d" />
    {/* «PISO 7» pintado */}
    <text x={905} y={520} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={66} fill="#a8322c" opacity={0.9}>PISO</text>
    <text x={905} y={860} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={330} fill="#a8322c">{seven}</text>
    {/* tubo de luz */}
    <rect x={380} y={70} width={320} height={30} rx={8} fill={off ? '#4a4d4a' : red > 0.5 ? '#ff6060' : '#f4fff6'} />
    {/* puerta del 702 */}
    <rect x={338} y={618} width={404} height={866} fill="#e6dfca" />
    <rect x={365} y={645} width={350} height={835} fill="url(#esW)" />
    {a > 0 && <g opacity={a}>{[0, 1, 2].map(i => <path key={i} d={`M${700 - i * 20} ${1000 - i * 90} q${30 + Math.sin(t * 3 + i) * 20} -40 0 -80 q-30 -40 0 -80`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.25} strokeLinecap="round" />)}</g>}
    <g transform={`translate(365,0) scale(${1 - 0.42 * a},1) translate(-365,0)`}>
      <rect x={365} y={645} width={350} height={835} fill="#6b4429" />
      <rect x={400} y={1110} width={280} height={330} rx={6} fill="none" stroke="#523220" strokeWidth={12} />
      <rect x={490} y={680} width={100} height={46} rx={6} fill="#c9a24a" /><text x={540} y={716} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={34} fill="#3a2a10">702</text>
      <circle cx={540} cy={790} r={11} fill="#111" stroke="#9a8a6a" strokeWidth={4} />
      <rect x={655} y={1060} width={36} height={80} rx={8} fill="#b7b2a6" />
      {/* corona de Navidad */}
      <circle cx={540} cy={940} r={100} fill="none" stroke="#1f5a2a" strokeWidth={50} />
      {[...Array(16)].map((_, i) => { const an = i / 16 * 6.283; return <circle key={i} cx={540 + Math.cos(an) * 100} cy={940 + Math.sin(an) * 100} r={i % 3 ? 14 : 11} fill={i % 3 ? '#2e7a3a' : '#d42a2a'} />; })}
      <path d="M540 1040 l-46 40 l10 -60 Z M540 1040 l46 40 l-10 -60 Z" fill="#c81e28" /><circle cx={540} cy={1040} r={16} fill="#a8161e" />
      {eyes > 0 && [470, 610].map((ex, i) => <g key={ex}>
        <ellipse cx={ex} cy={890} rx={30} ry={24 * clamp(eyes)} fill="#f4efe0" />
        {eyes > 0.3 && <><circle cx={ex + look} cy={892} r={11} fill="#0a0303" /><circle cx={ex + look + 4} cy={888} r={3} fill="#fff" /></>}
        <path d={`M${ex - 30} 892 l-16 -8 M${ex + 30} 892 l16 -8`} stroke="#c83030" strokeWidth={3} opacity={eyes} /></g>)}
    </g>
    {a > 0 && <path d={`M${365 + 350 * (1 - 0.42 * a)} 1480 L715 1480 L900 1920 L${400 + 350 * (1 - 0.42 * a)} 1920 Z`} fill="#ffb04a" opacity={0.22 * a} />}
    {hand > 0 && <g transform={`translate(${560 + 120 * (1 - clamp(hand))},1160)`} opacity={clamp(hand * 2)}>
      <ellipse cx={120} cy={-10} rx={110} ry={26} fill="#f2f0ea" /><ellipse cx={120} cy={-22} rx={86} ry={16} fill="#e6e2d6" />
      {[0, 1, 2, 3, 4].map(i => <circle key={i} cx={70 + i * 26} cy={-40 - (i % 2) * 14} r={20} fill="#c9862e" stroke="#9a5e1a" strokeWidth={3} />)}
      <path d="M20 10 Q60 40 140 20 L150 0 L10 -4 Z" fill="#d6cbbf" /><path d="M-60 0 L30 0 L30 24 L-60 30 Z" fill="#7a5a74" />
    </g>}
    {/* escalera que sube (izquierda) */}
    <path d={`M0 1480 ${[...Array(10)].map((_, i) => `L${330 - i * 36} ${1480 - i * 52} L${330 - (i + 1) * 36} ${1480 - i * 52}`).join(' ')} L0 ${1480 - 10 * 52} Z`} fill="#8f8b80" />
    {[...Array(10)].map((_, i) => <rect key={i} x={0} y={1480 - (i + 1) * 52 + 50} width={330 - (i + 1) * 36} height={6} fill="#6c695f" />)}
    <path d="M360 1240 L0 720" stroke="#262a2e" strokeWidth={16} strokeLinecap="round" />
    {[0, 1, 2, 3].map(i => <path key={i} d={`M${330 - i * 100} ${1260 - i * 145} L${330 - i * 100} ${1470 - i * 145}`} stroke="#262a2e" strokeWidth={9} />)}
    {/* extintor */}
    <rect x={800} y={1110} width={130} height={290} rx={8} fill="#7a1a18" /><rect x={812} y={1122} width={106} height={266} rx={4} fill="#c62b26" />
    <rect x={842} y={1160} width={46} height={200} rx={20} fill="#e23a30" stroke="#8a1010" strokeWidth={4} /><rect x={852} y={1140} width={26} height={26} fill="#222" />
    <rect x={812} y={1122} width={106} height={266} rx={4} fill="#fff" opacity={0.12} />
    {/* hoja de reglas pegada */}
    {sheet && <g transform="rotate(-4 230 760)"><rect x={150} y={640} width={170} height={220} fill="#f3eedf" />
      {[...Array(7)].map((_, i) => <rect key={i} x={166} y={672 + i * 24} width={110 - (i % 3) * 20} height={6} fill="#1d2a6b" opacity={0.6} />)}
      <rect x={200} y={628} width={70} height={22} fill="#e8e0a8" opacity={0.8} /></g>}
    {/* piso del rellano + escalera que baja (abajo a la derecha) */}
    <rect y={1480} width={FW} height={440} fill={dawn ? '#a9a69c' : '#86837a'} />
    {[...Array(40)].map((_, i) => <circle key={i} cx={(i * 263) % 1080} cy={1500 + (i * 97) % 400} r={4} fill="#5d5a52" opacity={0.6} />)}
    <path d="M700 1650 L1080 1650 L1080 1920 L620 1920 Z" fill="url(#esD)" />
    {[...Array(5)].map((_, i) => <path key={i} d={`M${700 - i * 17} ${1650 + i * 55} L1080 ${1650 + i * 55} L1080 ${1662 + i * 55} L${697 - i * 17} ${1662 + i * 55} Z`} fill="#000" opacity={0.5} />)}
    <path d="M690 1560 L1080 1560" stroke="#262a2e" strokeWidth={14} />{[720, 860, 1000].map(px => <path key={px} d={`M${px} 1560 L${px - 10} 1650`} stroke="#262a2e" strokeWidth={9} />)}
    {/* la cosa subiendo por la escalera de abajo */}
    {k > 0 && <g transform={`translate(890,${1960 - 300 * k}) scale(${0.5 + 0.25 * k})`}>
      <ellipse cx={0} cy={-40} rx={170} ry={90} fill="#7fb6c9" />
      {[-1, 1].map(sd => <g key={sd}><path d={`M${sd * 120} -60 Q${sd * 300} -170 ${sd * 250} 60`} stroke="#9aa39c" strokeWidth={34} fill="none" strokeLinecap="round" />
        {[0, 1, 2, 3].map(f => <path key={f} d={`M${sd * 250} 60 l${sd * (20 + f * 14)} ${-10 + f * 10}`} stroke="#9aa39c" strokeWidth={10} strokeLinecap="round" />)}</g>)}
      <ellipse cx={0} cy={-90} rx={88} ry={104} fill="#a9b1aa" />
      <path d="M-60 -150 Q0 -120 60 -150 Q0 -110 -60 -150 Z" fill="#150404" />
      <ellipse cx={-34} cy={-70} rx={22} ry={18} fill="#000" /><ellipse cx={34} cy={-70} rx={22} ry={18} fill="#000" />
      <circle cx={-34} cy={-70} r={4} fill="#fff" /><circle cx={34} cy={-70} r={4} fill="#fff" />
      {[...Array(9)].map((_, i) => <path key={i} d={`M${-80 + i * 20} 0 q${Math.sin(t * 2 + i) * 10} 60 ${-5 + i % 3 * 5} 120`} stroke="#0c0c0e" strokeWidth={14} fill="none" />)}
    </g>}
    {/* don Efraín sentado en la escalera, con la linterna */}
    {efrain > 0 && <g opacity={clamp(efrain)}>
      <path d="M230 1290 L520 1560 L600 1640 L560 1660 L190 1340 Z" fill="#fff6c8" opacity={0.2} />
      <g transform="translate(170,1300)">
        <path d="M-40 -120 Q-60 -40 -30 40 L80 40 L140 30 L150 120 L190 120 L180 0 L60 -10 Q60 -80 50 -130 Q0 -160 -40 -120 Z" fill="#1c2440" />
        <ellipse cx={4} cy={-180} rx={46} ry={54} fill="#aab3b6" />
        <path d="M-48 -196 Q-44 -250 4 -252 Q52 -250 56 -196 Z" fill="#1c2440" /><path d="M56 -200 L96 -192 L56 -186 Z" fill="#1c2440" /><circle cx={4} cy={-226} r={8} fill="#d9b44a" />
        <path d="M-14 -160 Q4 -150 22 -160" stroke="#e4e2dc" strokeWidth={8} />
        <circle cx={-12} cy={-182} r={5} fill="#000" /><circle cx={16} cy={-182} r={5} fill="#000" />
        <rect x={60} y={-30} width={60} height={22} rx={6} fill="#333" /><circle cx={124} cy={-19} r={12} fill="#fff8d8" />
        <rect x={-20} y={-100} width={46} height={18} fill="#e6c34a" />
      </g></g>}
    {/* el muchacho fantasma */}
    {you > 0 && <Body t={t} x={540} y={1800} s={1.25} op={0.45 * clamp(you)} tint="#bcd6ff" />}
    <rect width={FW} height={FH} fill="url(#esL)" />
    {!dawn && <rect width={FW} height={FH} fill="#08142a" opacity={0.22} />}
    {red > 0 && <rect width={FW} height={FH} fill="#ff1010" opacity={0.18 * red} />}
    {dark > 0 && <rect width={FW} height={FH} fill="#010205" opacity={0.85 * dark} />}
  </Frame>);
};

// mirando la escalera hacia abajo: 13 escalones hasta el rellano de abajo; count = números en los escalones, glow13 = el escalón de más
// en rojo, thing = la cosa sube en cuatro patas (0 abajo, 1 casi encima), mom = silueta de «mamá» abajo
const SD_N = 13; const sdy = (i: number) => 560 + 1300 / (1 + i * 0.42); const sdw = (i: number) => 640 / (1 + i * 0.42);
export const Crawler: React.FC<{t: number; scream?: number}> = ({t, scream = 0}) => (<g>
  {[-1, 1].map(sd => <path key={'l' + sd} d={`M${sd * 70} -300 L${sd * 230} -520 L${sd * 170} -330`} stroke="#9aa39c" strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
  <ellipse cx={0} cy={-300} rx={180} ry={120} fill="#7fb6c9" /><path d="M-60 -390 L0 -320 L60 -390" stroke="#5f93a6" strokeWidth={10} fill="none" />
  {[-1, 1].map(sd => <g key={sd}><path d={`M${sd * 140} -320 Q${sd * 360} ${-380 + Math.sin(t * 6 + sd) * 20} ${sd * 280} 0`} stroke="#9aa39c" strokeWidth={36} fill="none" strokeLinecap="round" />
    {[0, 1, 2, 3].map(f => <path key={f} d={`M${sd * 280} 0 l${sd * (30 + f * 16)} ${-14 + f * 12}`} stroke="#9aa39c" strokeWidth={12} strokeLinecap="round" />)}</g>)}
  <ellipse cx={0} cy={-170} rx={100} ry={120} fill="#aab2ab" />
  <path d={`M-66 -238 Q0 ${-200 - 30 * scream} 66 -238 Q0 ${-196 + 40 * scream} -66 -238 Z`} fill="#150404" />
  {[...Array(7)].map((_, i) => <rect key={i} x={-52 + i * 15} y={-236 + Math.sin(i / 6 * 3.14) * 10} width={10} height={12} fill="#ddd3b8" />)}
  <ellipse cx={-38} cy={-150} rx={26} ry={22} fill="#000" /><ellipse cx={38} cy={-150} rx={26} ry={22} fill="#000" />
  <circle cx={-38} cy={-150} r={5} fill="#fff" /><circle cx={38} cy={-150} r={5} fill="#fff" />
  <path d="M-10 -200 l10 -26 l10 26" stroke="#7d857e" strokeWidth={6} fill="none" />
  {[...Array(11)].map((_, i) => <path key={i} d={`M${-90 + i * 18} -60 q${Math.sin(t * 2 + i) * 12} 40 ${-6 + (i % 3) * 6} 70`} stroke="#0c0c0e" strokeWidth={16} fill="none" strokeLinecap="round" />)}
</g>);
export const StairsDown: React.FC<{t: number; count?: number; glow13?: number; thing?: number; dark?: number; foot?: number; red?: number}> = ({t, count = 0, glow13 = 0, thing = -1, dark = 0, foot = 0, red = 0}) => {
  const cx = 540;
  return (<Frame bg="#020203">
    <defs><linearGradient id="sdF" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="0.75" stopColor="#000" stopOpacity="0.85" /><stop offset="1" stopColor="#000" stopOpacity="1" /></linearGradient></defs>
    {/* paredes */}
    <polygon points={`0,0 ${cx - sdw(SD_N + 1)},${sdy(SD_N + 1) - 520 / (1 + (SD_N + 1) * 0.42)} ${cx - sdw(SD_N + 1)},${sdy(SD_N + 1)} ${cx - sdw(0)},${sdy(0)} 0,1920`} fill="#a59d86" />
    <polygon points={`1080,0 ${cx + sdw(SD_N + 1)},${sdy(SD_N + 1) - 520 / (1 + (SD_N + 1) * 0.42)} ${cx + sdw(SD_N + 1)},${sdy(SD_N + 1)} ${cx + sdw(0)},${sdy(0)} 1080,1920`} fill="#958d77" />
    {[-1, 1].map(s => <polygon key={s} points={[0, SD_N + 1].map(i => `${cx + s * sdw(i)},${sdy(i)}`).concat([SD_N + 1, 0].map(i => `${cx + s * sdw(i)},${sdy(i) - 900 / (1 + i * 0.42)}`)).join(' ')} fill={s < 0 ? '#56685a' : '#4b5c4f'} />)}
    {/* fondo: rellano de abajo con «PISO 7» */}
    <rect x={cx - sdw(SD_N + 1)} y={sdy(SD_N + 1) - 520 / (1 + (SD_N + 1) * 0.42)} width={2 * sdw(SD_N + 1)} height={520 / (1 + (SD_N + 1) * 0.42)} fill="#6d6757" />
    <text x={cx} y={sdy(SD_N + 1) - 60} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={70} fill="#a8322c">7</text>
    {/* escalones (de abajo hacia arriba de la pantalla = del más cercano al más lejano) */}
    {[...Array(SD_N + 1)].map((_, j) => { const i = SD_N - j; const y0 = sdy(i), y1 = sdy(i + 1), w0 = sdw(i), w1 = sdw(i + 1);
      const g = i === SD_N - 1 ? glow13 : 0; const land = i === SD_N;
      return (<g key={i}>
        <polygon points={`${cx - w0},${y0} ${cx + w0},${y0} ${cx + w1},${y1} ${cx - w1},${y1}`} fill={land ? '#5f5b52' : i % 2 ? '#8f8b80' : '#999589'} />
        <polygon points={`${cx - w1},${y1} ${cx + w1},${y1} ${cx + w1},${y1 + (y0 - y1) * 0.18} ${cx - w1},${y1 + (y0 - y1) * 0.18}`} fill="#3c3a35" />
        <polygon points={`${cx - w0},${y0 - 3} ${cx + w0},${y0 - 3} ${cx + w0},${y0 + 4} ${cx - w0},${y0 + 4}`} fill="#c4c0b4" />
        {g > 0 && <polygon points={`${cx - w0},${y0} ${cx + w0},${y0} ${cx + w1},${y1} ${cx - w1},${y1}`} fill="#ff1a1a" opacity={g * (0.45 + 0.2 * Math.sin(t * 9))} />}
        {!land && count > i && <text x={cx} y={(y0 + y1) / 2 + 28 / (1 + i * 0.42)} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={110 / (1 + i * 0.42)} fill={i === SD_N - 1 ? '#ff3030' : '#ffd23a'} stroke="#000" strokeWidth={6 / (1 + i * 0.42)}>{i + 1}</text>}
      </g>); })}
    {/* pasamanos */}
    <path d={`M${cx + sdw(0) * 0.92} ${sdy(0) - 520} L${cx + sdw(SD_N) * 0.92} ${sdy(SD_N) - 520 / (1 + SD_N * 0.42)}`} stroke="#262a2e" strokeWidth={26} strokeLinecap="round" />
    {[0, 3, 6, 9, 12].map(i => <path key={i} d={`M${cx + sdw(i) * 0.92} ${sdy(i) - 520 / (1 + i * 0.42)} L${cx + sdw(i) * 0.92} ${sdy(i)}`} stroke="#262a2e" strokeWidth={12 / (1 + i * 0.3)} />)}
    {/* la cosa subiendo */}
    {thing >= 0 && (() => { const d = SD_N + 0.5 - (SD_N - 1) * clamp(thing); const sc = 1.25 / (1 + d * 0.42);
      return <g transform={`translate(${cx + Math.sin(t * 3) * 10 * sc},${sdy(d)}) scale(${sc})`}><Crawler t={t} /></g>; })()}
    <rect width={FW} height={FH * 0.55} fill="url(#sdF)" opacity={0.65} />
    {/* tus tenis en el borde, al pisar */}
    {foot > 0 && <g transform={`translate(${380},${1920 - 380 * clamp(foot)})`}><path d="M-90 0 Q-100 -200 -40 -300 L60 -300 Q100 -200 90 0 Z" fill="#2d4a7a" />
      <path d="M-110 0 Q-120 120 0 140 Q120 120 110 0 Z" fill="#f2f2ee" /><path d="M-80 60 L80 30 M-80 90 L80 60" stroke="#3f7fc4" strokeWidth={10} /></g>}
    {red > 0 && <rect width={FW} height={FH} fill="#ff1010" opacity={0.2 * red} />}
    {dark > 0 && <rect width={FW} height={FH} fill="#000" opacity={0.85 * dark} />}
  </Frame>);
};

// primer plano: tu tenis en el escalón trece y la mano gris que sale de abajo y te agarra el tobillo
export const Ankle: React.FC<{t: number; k?: number}> = ({t, k = 0}) => {
  const g = clamp(k); const tr = Math.sin(t * 40) * 4 * g;
  const wy = 1600 - 560 * g;   // la muñeca sube desde debajo del borde del escalón
  const fing = (i: number) => `M${400} ${wy - i * 34} Q${520 + 40 * g} ${wy - 110 * g - i * 40} ${560 + 200 * g} ${wy - 60 * g - i * 44} Q${700 + 60 * g} ${wy - 30 * g - i * 44} ${660 + 40 * g + i * 12} ${wy + 40 * g - i * 40}`;
  return (<Frame bg="#050507">
    <defs><radialGradient id="anR" cx="0.5" cy="1" r="0.7"><stop offset="0" stopColor="#ff2020" stopOpacity={0.55} /><stop offset="1" stopColor="#ff2020" stopOpacity="0" /></radialGradient></defs>
    <rect y={700} width={FW} height={830} fill="#8f8b80" />{[...Array(30)].map((_, i) => <circle key={i} cx={(i * 211) % 1080} cy={760 + (i * 89) % 740} r={5} fill="#6a675e" />)}
    <rect y={1520} width={FW} height={24} fill="#c4c0b4" /><rect y={1544} width={FW} height={380} fill="#020203" />
    <rect y={1544} width={FW} height={380} fill="url(#anR)" />
    <g transform={`translate(${tr},0)`}>
      <path d="M440 0 L420 1060 L700 1060 L690 0 Z" fill="#2d4a7a" /><path d="M560 0 L555 1060" stroke="#24406a" strokeWidth={8} />
      <path d="M380 1060 Q360 1300 420 1440 L900 1460 Q980 1400 900 1320 Q760 1250 720 1060 Z" fill="#f2f2ee" />
      <path d="M380 1440 L920 1460 L920 1500 L380 1490 Z" fill="#d6d6d0" /><path d="M450 1300 L800 1360 M460 1360 L820 1400" stroke="#3f7fc4" strokeWidth={16} />
      {[0, 1, 2].map(i => <path key={i} d={`M600 ${1120 + i * 50} l70 -10`} stroke="#999" strokeWidth={8} />)}
    </g>
    {g > 0 && <g>
      <path d={`M300 1920 L330 1560 Q360 ${wy + 120} 400 ${wy}`} stroke="#5f655f" strokeWidth={110} fill="none" strokeLinecap="round" />
      <path d={`M300 1920 L330 1560 Q360 ${wy + 120} 400 ${wy}`} stroke="#8e958f" strokeWidth={92} fill="none" strokeLinecap="round" />
      {[0, 1, 2, 3].map(i => <path key={i} d={fing(i)} stroke="#4f554f" strokeWidth={38} fill="none" strokeLinecap="round" />)}
      {[0, 1, 2, 3].map(i => <path key={'f' + i} d={fing(i)} stroke="#9aa19b" strokeWidth={28} fill="none" strokeLinecap="round" />)}
      {[0, 1, 2, 3].map(i => <circle key={'n' + i} cx={660 + 40 * g + i * 12} cy={wy + 40 * g - i * 40} r={13} fill="#1a1414" />)}
      {[0, 1, 2].map(i => <path key={'v' + i} d={`M${350 + i * 20} ${wy + 200 + i * 60} q20 -40 0 -80`} stroke="#5a6a6a" strokeWidth={5} fill="none" />)}
    </g>}
  </Frame>);
};

// la puerta del 702 entreabierta (primer plano): luz cálida, el plato de buñuelos, la mano y un ojo de «doña Marina»
export const Ajar: React.FC<{t: number; open?: number; hand?: number; eye?: number; talk?: number}> = ({t, open = 0.5, hand = 0, eye = 0, talk = 0}) => {
  const gx = 560, gw = 40 + 220 * clamp(open);
  return (<Frame bg="#0b0c10">
    <defs><linearGradient id="ajW" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffd28a" /><stop offset="1" stopColor="#ff8a2a" /></linearGradient></defs>
    <rect width={FW} height={FH} fill="#a39a82" /><rect y={1300} width={FW} height={620} fill="#4f6153" />
    <rect x={60} y={120} width={980} height={1800} fill="#e6dfca" />
    <rect x={gx} y={150} width={gw} height={1770} fill="url(#ajW)" />
    {/* vapor */}
    {[0, 1, 2, 3].map(i => <path key={i} d={`M${gx + gw / 2 + Math.sin(t * 2 + i) * 20} ${1100 - i * 180} q40 -50 0 -100 q-40 -50 0 -100`} stroke="#fff" strokeWidth={10} fill="none" opacity={0.2} strokeLinecap="round" />)}
    {/* ojo en la rendija */}
    {eye > 0 && <g opacity={clamp(eye)}>
      <path d={`M${gx} 560 Q${gx + gw * 0.5} 520 ${gx + gw} 560 L${gx + gw} 760 Q${gx + gw * 0.5} 800 ${gx} 760 Z`} fill="#d6cbbf" />
      <path d={`M${gx} 470 L${gx + gw} 470 L${gx + gw} 560 Q${gx + gw * 0.5} 520 ${gx} 560 Z`} fill="#bdb8b0" />
      <ellipse cx={gx + gw * 0.55} cy={660} rx={Math.min(52, gw * 0.3)} ry={34} fill="#030303" /><circle cx={gx + gw * 0.55 + Math.sin(t * 2) * 4} cy={656} r={6} fill="#fff" />
      <path d={`M${gx + gw * 0.2} 600 q${gw * 0.35} -30 ${gw * 0.7} 0`} stroke="#8a8478" strokeWidth={8} fill="none" />
      {talk > 0 && <path d={`M${gx} 900 Q${gx + gw / 2} ${920 + 50 * clamp(talk)} ${gx + gw} 900`} stroke="#3a1010" strokeWidth={14} fill="none" />}
    </g>}
    {/* hoja de la puerta (casi cerrada) */}
    <rect x={90} y={150} width={gx - 90} height={1770} fill="#6b4429" />
    <rect x={150} y={1150} width={340} height={700} rx={8} fill="none" stroke="#523220" strokeWidth={16} />
    <rect x={240} y={230} width={150} height={66} rx={8} fill="#c9a24a" /><text x={315} y={282} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={50} fill="#3a2a10">702</text>
    <rect x={440} y={1020} width={60} height={130} rx={12} fill="#b7b2a6" />
    <g transform="translate(300,760)"><circle r={150} fill="none" stroke="#1f5a2a" strokeWidth={70} />
      {[...Array(18)].map((_, i) => { const an = i / 18 * 6.283; return <circle key={i} cx={Math.cos(an) * 150} cy={Math.sin(an) * 150} r={i % 3 ? 20 : 16} fill={i % 3 ? '#2e7a3a' : '#d42a2a'} />; })}
      <path d="M0 150 l-66 56 l14 -86 Z M0 150 l66 56 l-14 -86 Z" fill="#c81e28" /></g>
    {/* mano con el plato de buñuelos */}
    {hand > 0 && <g transform={`translate(${gx + gw - 260 + 120 * clamp(hand)},1500) scale(0.85)`}>
      <path d="M-200 30 L40 0 L40 60 L-200 70 Z" fill="#7a5a74" />
      <ellipse cx={160} cy={10} rx={190} ry={44} fill="#f2f0ea" /><ellipse cx={160} cy={-6} rx={150} ry={28} fill="#e6e2d6" />
      {[0, 1, 2, 3, 4, 5].map(i => <circle key={i} cx={60 + i * 40} cy={-40 - (i % 2) * 26} r={34} fill="#c9862e" stroke="#9a5e1a" strokeWidth={4} />)}
      <path d="M20 40 Q100 90 240 50 L250 20 L20 10 Z" fill="#d6cbbf" />{[0, 1, 2].map(i => <path key={i} d={`M${120 + i * 40} 30 l10 40`} stroke="#b5aa9c" strokeWidth={6} />)}
    </g>}
    <rect width={FW} height={FH} fill="#08142a" opacity={0.2} />
  </Frame>);
};

// don Efraín, el celador (primer plano): gorra azul con escudo, bigote gris, linterna que lo alumbra desde abajo.
// cold = piel pálida y ojeras (lleva 28 años atrapado), stare = no parpadea, hand = te extiende la mano, free = libre al amanecer
export const Efrain: React.FC<{t: number; talk?: number; cold?: boolean; stare?: boolean; hand?: number; free?: boolean; bg?: string}> =
  ({t, talk = 0, cold = true, stare = false, hand = 0, free = false, bg = '#06080d'}) => {
  const sk = cold ? '#aeb7b8' : '#c99b78', sh = cold ? '#8d9799' : '#ad7f5e';
  const bl = stare ? 0 : blinkAt(t, 2); const mo = clamp(talk);
  return (<Frame bg={free ? '#d9cfb2' : bg}>
    <defs><radialGradient id="efL" cx="0.5" cy="1" r="0.8"><stop offset="0" stopColor="#fff3c0" stopOpacity={free ? 0 : 0.5} /><stop offset="1" stopColor="#fff3c0" stopOpacity="0" /></radialGradient></defs>
    <rect width={FW} height={FH} fill="url(#efL)" />
    <path d="M40 1920 Q80 1540 300 1460 Q540 1410 780 1460 Q1000 1540 1040 1920 Z" fill="#1c2440" />
    <path d="M420 1450 L540 1600 L660 1450" fill="#151b30" stroke="#2c375e" strokeWidth={6} />
    <rect x={130} y={1600} width={210} height={90} rx={12} fill="#e6c34a" /><text x={235} y={1658} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={30} fill="#1c2440">SEGURIDAD</text>
    <path d="M445 1170 L435 1470 Q540 1520 645 1470 L635 1170 Z" fill={sh} />
    <ellipse cx={282} cy={860} rx={40} ry={66} fill={sh} /><ellipse cx={798} cy={860} rx={40} ry={66} fill={sh} />
    <path d="M295 720 Q295 470 540 465 Q785 470 785 720 Q785 1010 700 1140 Q620 1230 540 1230 Q460 1230 380 1140 Q295 1010 295 720 Z" fill={sk} />
    <path d="M650 480 Q785 540 785 730 Q785 1010 700 1140 Q620 1230 540 1230 Q690 1060 700 760 Q700 580 650 480 Z" fill={sh} opacity={0.7} />
    {[0, 1].map(i => <path key={i} d={`M410 ${640 + i * 26} Q540 ${626 + i * 26} 670 ${640 + i * 26}`} stroke={sh} strokeWidth={6} fill="none" />)}
    <path d="M330 930 q-10 60 20 110 M750 930 q10 60 -20 110" stroke={sh} strokeWidth={7} fill="none" />
    <path d="M292 760 Q280 660 320 610 L330 760 Z M788 760 Q800 660 760 610 L750 760 Z" fill="#d8d6cf" />
    {/* ojos */}
    {[405, 675].map(cx => <g key={cx}>
      {cold && <ellipse cx={cx} cy={860} rx={70} ry={40} fill="#6f7a80" opacity={0.5} />}
      <ellipse cx={cx} cy={830} rx={44} ry={(stare ? 32 : 26) * (1 - bl) + 2} fill="#f2ece0" />
      {bl < 0.5 && <><circle cx={cx} cy={832} r={stare ? 14 : 19} fill="#3a2a1a" /><circle cx={cx} cy={832} r={stare ? 7 : 9} fill="#0a0604" /><circle cx={cx + 6} cy={825} r={4} fill="#fff" /></>}</g>)}
    <path d="M345 760 Q400 735 470 752 M610 752 Q680 735 735 760" stroke="#e4e2dc" strokeWidth={18} strokeLinecap="round" fill="none" />
    <path d="M540 850 Q512 960 490 990 Q540 1018 590 990" stroke={sh} strokeWidth={9} fill="none" strokeLinecap="round" />
    {mo > 0.05 ? <ellipse cx={540} cy={1090} rx={46} ry={10 + 34 * mo} fill="#2a1010" />
      : <path d={free ? 'M470 1085 Q540 1120 610 1085' : 'M475 1092 Q540 1086 605 1092'} stroke="#5a2a24" strokeWidth={9} fill="none" strokeLinecap="round" />}
    <path d="M410 1050 Q470 1000 540 1030 Q610 1000 670 1050 Q650 1085 600 1066 Q560 1056 540 1064 Q520 1056 480 1066 Q430 1085 410 1050 Z" fill="#dedcd4" />
    {/* gorra de celador */}
    <path d="M300 600 Q300 380 540 370 Q780 380 780 600 Z" fill="#1c2440" />
    <path d="M290 600 Q540 560 790 600 L840 660 Q540 610 240 660 Z" fill="#11172c" />
    <path d="M300 590 Q540 555 780 590 L780 560 Q540 525 300 560 Z" fill="#2c375e" />
    <path d="M540 420 l34 20 l-6 50 l-28 18 l-28 -18 l-6 -50 Z" fill="#e6c34a" stroke="#a8862a" strokeWidth={5} />
    {/* linterna abajo */}
    {!free && <g transform="rotate(-35 800 1700)"><circle cx={700} cy={1700} r={90} fill="#fff6c8" opacity={0.25} /><rect x={700} y={1665} width={240} height={70} rx={16} fill="#2a2a2a" />
      <rect x={690} y={1650} width={40} height={100} rx={10} fill="#3a3a3a" /><ellipse cx={690} cy={1700} rx={18} ry={46} fill="#fff8d8" /></g>}
    {/* mano extendida hacia ti */}
    {hand > 0 && <g transform={`translate(540,${1960 - 380 * clamp(hand)}) scale(${0.8 + 0.4 * clamp(hand)})`}>
      <path d="M-160 200 Q-170 0 -110 -60 L120 -60 Q170 0 160 200 Z" fill="#1c2440" />
      <path d="M-120 -40 Q-150 -200 -60 -230 L80 -230 Q150 -200 130 -40 Z" fill={sk} />
      {[0, 1, 2, 3].map(i => <rect key={i} x={-110 + i * 56} y={-390 + Math.abs(1.5 - i) * 30} width={46} height={190} rx={23} fill={sk} stroke={sh} strokeWidth={4} />)}
      <path d="M-120 -120 Q-200 -170 -200 -230" stroke={sk} strokeWidth={48} fill="none" strokeLinecap="round" />
      {cold && [0, 1, 2].map(i => <path key={i} d={`M${-80 + i * 60} -150 l20 30`} stroke="#7d8a90" strokeWidth={4} />)}
    </g>}
  </Frame>);
};

// la cosa con la cara al revés (primer plano para el susto): barbilla arriba, ojos negros, pelo de «mamá» colgando, cuello de uniforme azul
export const Reves: React.FC<{t: number; scream?: number; bg?: string}> = ({t, scream = 0, bg = '#050304'}) => {
  const m = clamp(scream); const jerk = Math.sin(t * 2.3) > 0.9 ? 8 : 0;
  return (<Frame bg={bg}>
    <g transform={`rotate(${jerk} 540 960)`}>
      <path d="M420 0 L430 700 L650 700 L660 0 Z" fill="#9aa39c" />
      <path d="M300 0 Q300 200 400 260 L540 420 L680 260 Q780 200 780 0 Z" fill="#7fb6c9" /><path d="M400 260 L540 420 L680 260" stroke="#5f93a6" strokeWidth={14} fill="none" />
      <path d="M260 1000 Q250 1380 540 1400 Q830 1380 820 1000 Q820 640 540 620 Q260 640 260 1000 Z" fill="#aab2ab" />
      <path d="M700 660 Q820 760 820 1000 Q830 1380 540 1400 Q760 1260 760 980 Q760 780 700 660 Z" fill="#8f978f" opacity={0.7} />
      {[...Array(26)].map((_, i) => <path key={i} d={`M${270 + i * 21} ${1300 + Math.sin(i * 1.7) * 40} q${Math.sin(t * 1.5 + i) * 20} ${300 + (i % 5) * 60} ${-10 + (i % 4) * 8} ${620}`} stroke="#0b0b0d" strokeWidth={30} fill="none" strokeLinecap="round" />)}
      <path d="M262 1060 Q240 1400 300 1920 L200 1920 Q190 1400 262 1060 Z M818 1060 Q840 1400 780 1920 L880 1920 Q890 1400 818 1060 Z" fill="#0b0b0d" />
      {/* boca al revés (arriba) */}
      {m > 0.1 ? <g><path d={`M${380 - 60 * m} 790 Q540 ${720 - 80 * m} ${700 + 60 * m} 790 Q540 ${860 + 60 * m} ${380 - 60 * m} 790 Z`} fill="#0a0202" />
          {[...Array(9)].map((_, i) => <path key={i} d={`M${400 + i * 32 - 20 * m} ${790 - Math.sin(i / 8 * 3.14) * (50 + 60 * m)} l14 ${30 + 20 * m} l14 ${-30 - 20 * m}`} fill="#e9e0c4" />)}</g>
        : <g><path d="M330 760 Q540 640 750 760 Q540 700 330 760 Z" fill="#140404" />
            {[...Array(13)].map((_, i) => <rect key={i} x={356 + i * 29} y={722 - Math.sin(i / 12 * 3.14) * 34} width={22} height={24} rx={3} fill="#e4dcc4" />)}</g>}
      <path d="M520 940 l-10 -70 q30 -14 60 0 l-10 70" stroke="#7d857e" strokeWidth={8} fill="none" />
      {[[410, 6], [670, -6]].map(([cx, r]) => <g key={cx} transform={`rotate(${r} ${cx} 1040)`}>
        <ellipse cx={cx} cy={1040} rx={80 + 14 * m} ry={66 + 16 * m} fill="#020202" />
        <circle cx={cx + Math.sin(t * 2) * 6} cy={1040} r={7 - 3 * m} fill="#f4f4f4" />
        <path d={`M${cx - 80} 1120 q80 30 160 0`} stroke="#3e4639" strokeWidth={10} fill="none" /></g>)}
      <path d="M340 1150 Q400 1180 470 1160 M610 1160 Q680 1180 740 1150" stroke="#1a1a1a" strokeWidth={18} strokeLinecap="round" fill="none" />
      <path d="M330 900 l40 40 l-20 40 M760 860 l-30 40 l30 30" stroke="#6d756e" strokeWidth={5} fill="none" />
    </g>
  </Frame>);
};

// la hoja de reglas de don Efraín pegada en la pared (primer plano). upto = hasta qué regla se ve (el resto está doblado);
// hi = regla resaltada; five = la regla nueva con tu letra
const ES_NOTE: [number, string][] = [[0, 'REGLAS DE LA ESCALERA'], [0, '(después de las 3 a. m.)'], [1, '1. Si ve algo distinto, devuélvase.'], [2, '2. Si todo está igual, siga bajando.'],
  [3, '3. Si doña Marina lo invita a entrar,'], [3, '    no le conteste.'], [4, '4. Si cuenta 13 escalones,'], [4, '    no pise el último.']];
export const WallSheet: React.FC<{t: number; upto?: number; hi?: number; five?: number; shake?: number; dawn?: boolean}> = ({t, upto = 3, hi = 0, five = 0, shake = 0, dawn = false}) => {
  const sx = shake * Math.sin(t * 41) * 5; const shown = ES_NOTE.filter(([r]) => r <= upto);
  const h = 260 + shown.length * 74 + (five > 0 ? 170 : 0) + 120;
  return (<Frame bg="#0b0c10">
    <rect width={FW} height={FH} fill={dawn ? '#ddd5bd' : '#b9b097'} /><rect y={1420} width={FW} height={500} fill={dawn ? '#7a8f7c' : '#56685a'} /><rect y={1408} width={FW} height={14} fill="#3a483d" />
    <g transform={`translate(${sx},0) rotate(-2 540 800)`}>
      <rect x={100} y={300} width={880} height={h} fill="#f3eedf" />
      <rect x={380} y={276} width={320} height={52} fill="#e8e0a8" opacity={0.8} />
      {shown.map(([r, l], i) => { const on = hi > 0 && r === hi; const y = 400 + i * 74 + (i > 1 ? 40 : 0);
        return (<g key={i}>{on && <rect x={140} y={y - 50} width={800} height={64} fill="#ffe14a" opacity={0.65} />}
          <text x={r === 0 ? 540 : 150} y={y} textAnchor={r === 0 ? 'middle' : 'start'} fontFamily={F} fontStyle="italic" fontWeight={r === 0 && i === 0 ? 900 : 700}
            fontSize={r === 0 ? (i === 0 ? 50 : 34) : 40} fill="#1d2a6b" opacity={hi > 0 && !on && r > 0 ? 0.5 : 1}>{l}</text></g>); })}
      <text x={930} y={300 + h - 50} textAnchor="end" fontFamily={F} fontStyle="italic" fontWeight={700} fontSize={32} fill="#1d2a6b">— Efraín R., celador · dic. 1998</text>
      {upto < 4 && <g><rect x={100} y={300 + h - 20} width={880} height={110} fill="#e3dcc6" /><path d={`M100 ${300 + h - 20} L980 ${300 + h - 20}`} stroke="#b8b09a" strokeWidth={4} />
        <path d={`M100 ${300 + h + 90} L980 ${300 + h + 90} L980 ${300 + h + 70} Z`} fill="#000" opacity={0.15} /></g>}
      {five > 0 && <g opacity={clamp(five)}>
        {[[0, '5. Si un muchacho lo llama desde'], [1, '    la escalera, no le conteste.']].map(([i, l]) => <text key={i as number} x={150} y={400 + shown.length * 74 + 40 + 30 + (i as number) * 70}
          fontFamily="Comic Sans MS, Montserrat" fontWeight={700} fontSize={44} fill="#a01818" transform={`rotate(${1.5} 540 1200)`}>{l}</text>)}</g>}
    </g>
  </Frame>);
};

// portería del edificio al amanecer: puerta de vidrio, escritorio del celador, casilleros, arbolito; mamá (0→1 entra y va a la escalera),
// el muchacho fantasma (you), don Efraín (0→1 sale por la puerta de vidrio)
export const Porteria: React.FC<{t: number; mom?: number; you?: number; efrain?: number; cry?: boolean}> = ({t, mom = -1, you = 0, efrain = -1}) => (<Frame bg="#d9cfb2">
  <defs><linearGradient id="poD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6dc" /><stop offset="1" stopColor="#ffd9a0" /></linearGradient></defs>
  <rect width={FW} height={1500} fill="#d9cfb2" /><rect y={1080} width={FW} height={420} fill="#9a8466" />
  {[...Array(8)].map((_, r) => [...Array(9)].map((_, c) => <rect key={r + '-' + c} x={c * 120} y={1500 + r * 60} width={120} height={60} fill={(r + c) % 2 ? '#c9b99c' : '#b5a283'} />))}
  {/* puerta de vidrio con la calle de día */}
  <rect x={50} y={520} width={400} height={980} fill="#3a3a3a" /><rect x={70} y={540} width={175} height={940} fill="url(#poD)" /><rect x={255} y={540} width={175} height={940} fill="url(#poD)" />
  <rect x={70} y={1100} width={360} height={380} fill="#9aa0a0" opacity={0.5} /><path d="M90 560 L220 560 L90 900 Z" fill="#fff" opacity={0.35} />
  <rect x={225} y={980} width={10} height={120} fill="#888" /><rect x={265} y={980} width={10} height={120} fill="#888" />
  {/* casilleros */}
  <rect x={560} y={520} width={420} height={360} fill="#8a6a44" />{[...Array(4)].map((_, r) => [...Array(5)].map((_, c) => <rect key={r + 'm' + c} x={575 + c * 80} y={535 + r * 85} width={70} height={75} fill="#b08a5a" />))}
  {/* escritorio de la portería */}
  <rect x={520} y={1180} width={420} height={320} fill="#6b4c30" /><rect x={500} y={1160} width={460} height={34} fill="#4a321e" />
  <rect x={560} y={1230} width={260} height={60} fill="#e6c34a" /><text x={690} y={1272} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={34} fill="#1c2440">PORTERÍA</text>
  <rect x={600} y={1020} width={150} height={140} rx={10} fill="#d6d2c4" /><rect x={615} y={1035} width={120} height={95} fill="#1a2a20" />
  <g transform="translate(880,1160)"><path d="M0 -170 L-60 0 L60 0 Z" fill="#2e7a3a" />{[0, 1, 2, 3, 4].map(i => <circle key={i} cx={-30 + i * 15} cy={-30 - (i % 3) * 40} r={7} fill={['#ff3b3b', '#ffd23a', '#3bd1ff'][(i + Math.floor(t * 2)) % 3]} />)}</g>
  {/* puerta a las escaleras */}
  <rect x={970} y={600} width={110} height={900} fill="#5a4a3a" /><rect x={960} y={520} width={120} height={60} fill="#1fae4f" /><text x={1020} y={562} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={22} fill="#fff">ESCALERA</text>
  {efrain >= 0 && <Body t={t} x={900 - 640 * clamp(efrain)} y={1700} s={1.05} top="#1c2440" pants="#11172c" hair="cap" skin="#c99b78" walk={1} back op={1 - 0.6 * clamp((efrain - 0.8) / 0.2)} />}
  {mom >= 0 && <Body t={t} x={250 + 700 * clamp(mom)} y={1800} s={1.2} top="#7fb6c9" pants="#7fb6c9" hair="bun" skin="#b98260" walk={1} />}
  {you > 0 && <Body t={t} x={520} y={1860} s={1.3} op={0.4 * clamp(you)} tint="#bcd6ff" />}
  <rect width={FW} height={FH} fill="#ffcf8a" opacity={0.08} />
</Frame>);

// ======================= «Las reglas de la antena» (8-dic) =======================
const STARS = [...Array(90)].map((_, i) => [(i * 211.7) % 1080, (i * 97.3 + (i % 7) * 31) % 980, 1.5 + (i % 4) * 0.9, (i % 5) * 1.3]);
// un «alto»: flaco, gris, de tres metros, cabeza de huevo y ojos negros rasgados (pies en x,y). jacket = con la chaqueta del ingeniero;
// neck = el cuello que crece (0→1); look = voltea la cabeza (−1…1); up = mira hacia arriba (0→1)
export const Alto: React.FC<{t: number; x: number; y: number; s?: number; jacket?: boolean; neck?: number; look?: number; up?: number; seed?: number; op?: number; dawn?: boolean}> =
  ({t, x, y, s = 1, jacket = false, neck = 0, look = 0, up = 0, seed = 0, op = 1, dawn = false}) => {
  const sk = dawn ? '#9aa1a3' : '#8e979c', sh = dawn ? '#757c7e' : '#687176';
  const sw = Math.sin(t * 1.3 + seed) * 6; const ny = -800 - neck * 620; const hx = look * 14;
  return (<g transform={`translate(${x},${y}) scale(${s})`} opacity={op}>
    <ellipse cx={0} cy={6} rx={110} ry={16} fill="#000" opacity={0.35} />
    <path d="M-26 -430 Q-40 -220 -38 0 M26 -430 Q40 -220 38 0" stroke={sh} strokeWidth={30} fill="none" strokeLinecap="round" />
    <path d="M-38 0 l-30 6 M38 0 l30 6" stroke={sh} strokeWidth={22} strokeLinecap="round" />
    <path d={`M-72 -745 Q${-110 + sw} -520 ${-98 + sw} -300 M72 -745 Q${110 - sw} -520 ${98 - sw} -300`} stroke={sk} strokeWidth={24} fill="none" strokeLinecap="round" />
    {[-1, 1].map(d => [0, 1, 2].map(k => <path key={d + '' + k} d={`M${d * (98 - d * sw)} -300 q${d * (6 - k * 10)} 60 ${d * (4 - k * 12)} 120`} stroke={sh} strokeWidth={9} fill="none" strokeLinecap="round" />))}
    <path d="M-74 -760 Q-80 -600 -44 -420 L44 -420 Q80 -600 74 -760 Q0 -790 -74 -760 Z" fill={sk} />
    <path d="M20 -770 Q80 -700 60 -430 L44 -420 Q60 -600 20 -770 Z" fill={sh} />
    {[0, 1, 2, 3].map(i => <path key={i} d={`M-40 ${-700 + i * 34} q40 12 80 0`} stroke={sh} strokeWidth={5} fill="none" />)}
    {jacket && <g>
      <path d="M-92 -770 Q-100 -600 -70 -440 L70 -440 Q100 -600 92 -770 Q0 -800 -92 -770 Z" fill="#7a6a3e" />
      <path d="M-92 -770 Q-120 -680 -110 -600 L-84 -600 Q-90 -690 -70 -760 Z M92 -770 Q120 -680 110 -600 L84 -600 Q90 -690 70 -760 Z" fill="#6a5a32" />
      <path d="M0 -790 L0 -440" stroke="#4a3e22" strokeWidth={5} /><rect x={-70} y={-680} width={50} height={44} fill="#6a5a32" /><rect x={20} y={-680} width={50} height={44} fill="#6a5a32" />
      <path d="M-40 -800 L0 -760 L40 -800" stroke="#5a4c2a" strokeWidth={14} fill="none" /></g>}
    <path d={`M0 -770 Q${hx * 0.5} ${(ny - 770) / 2} ${hx} ${ny + 40}`} stroke={sh} strokeWidth={22} fill="none" />
    <g transform={`translate(${hx},${ny}) rotate(${look * 18})`}>
      <ellipse cx={0} cy={-70} rx={66} ry={92} fill={sk} />
      <path d="M30 -150 Q70 -100 62 -40 Q50 10 10 22 Q50 -30 30 -150 Z" fill={sh} />
      {[-1, 1].map(d => <g key={d} transform={`translate(${d * 30 + look * 14},${-74 - up * 30}) rotate(${d * 26})`}>
        <ellipse cx={0} cy={0} rx={30} ry={15} fill="#030303" /><circle cx={d * 6} cy={-2} r={3} fill="#ff3030" opacity={0.6 + 0.4 * Math.sin(t * 3 + seed)} /></g>)}
      <path d={`M${-10 + look * 10} ${-20 - up * 20} q10 4 20 0`} stroke="#3a3f42" strokeWidth={4} fill="none" />
    </g>
  </g>);
};
// el desierto de la Tatacoa de noche con la estación y la antena
export const Tatacoa: React.FC<{t: number; light?: number; hover?: boolean; altos?: number; jacket?: boolean; neck?: number; dish?: number; off?: boolean; look?: number; up?: number;
  beam?: number; you?: number; dawn?: boolean; prints?: boolean; army?: boolean; nodish?: boolean; dark?: number}> =
  ({t, light = -1, hover = false, altos = 0, jacket = false, neck = 0, dish = 0, off = false, look = 0, up = 0, beam = 0, you = -1, dawn = false, prints = false, army = false, nodish = false, dark = 0}) => {
  const ly = 110 + 560 * clamp(light) + (hover ? Math.sin(t * 2) * 10 : 0); const lx = 540 + (light >= 0 ? 60 * (1 - clamp(light)) : 0) + (beam > 0 ? 100 * beam : 0);
  const yx = 470 + 330 * clamp(you);
  const AL: [number, number, number][] = [[560, 1108, 0.42], [330, 1260, 0.5], [990, 1210, 0.44], [150, 1420, 0.62], [800, 1440, 0.64], [460, 1650, 0.82], [1000, 1700, 0.8]];
  const dishA = -18 - 52 * clamp(dish) + (dish > 0 && dish < 1 ? Math.sin(t * 20) * 1.5 : 0);
  return (<Frame bg={dawn ? '#f3c28c' : '#04060f'}>
    <defs><linearGradient id="tsky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={dawn ? '#7ea6d4' : '#03050d'} /><stop offset="0.6" stopColor={dawn ? '#c9c4c0' : '#0e1433'} /><stop offset="1" stopColor={dawn ? '#f5c189' : '#3a2240'} /></linearGradient>
      <linearGradient id="tgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={dawn ? '#c8693c' : '#4a2418'} /><stop offset="1" stopColor={dawn ? '#a2502c' : '#1d0d08'} /></linearGradient>
      <radialGradient id="tlit" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffffff" /><stop offset="0.25" stopColor="#d8f3ff" stopOpacity="0.8" /><stop offset="1" stopColor="#9fd8ff" stopOpacity="0" /></radialGradient>
      <linearGradient id="tbeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity="0.85" /><stop offset="1" stopColor="#cfefff" stopOpacity="0.25" /></linearGradient></defs>
    <rect width={FW} height={FH} fill="url(#tsky)" />
    {!dawn && STARS.map(([sx, sy, r, p], i) => <circle key={i} cx={sx} cy={sy} r={r} fill="#fff" opacity={0.35 + 0.4 * Math.abs(Math.sin(t * 1.5 + p))} />)}
    {!dawn && <path d="M-50 650 Q400 300 1130 120" stroke="#b9a9ff" strokeWidth={140} opacity={0.06} fill="none" />}
    {/* cárcavas del desierto (rojas, con surcos) */}
    <path d="M0 880 L60 820 L120 860 L190 760 L260 830 L330 790 L400 850 L470 800 L560 870 L640 780 L720 840 L800 770 L880 830 L960 790 L1080 850 L1080 1040 L0 1040 Z" fill={dawn ? '#b4502e' : '#3d1c1a'} />
    {[...Array(26)].map((_, i) => <path key={i} d={`M${i * 42 + 10} ${840 + Math.sin(i * 1.9) * 40} l${(i % 3) - 1} ${120 + (i % 4) * 30}`} stroke={dawn ? '#8d3a20' : '#2a1210'} strokeWidth={6} />)}
    <path d="M0 960 Q300 930 600 960 Q850 985 1080 950 L1080 1060 L0 1060 Z" fill={dawn ? '#9a4426' : '#331614'} />
    <rect y={1040} width={FW} height={880} fill="url(#tgr)" />
    {[...Array(12)].map((_, i) => <path key={i} d={`M${(i * 173) % 1080 - 80} ${1100 + i * 66} q120 -14 240 0`} stroke={dawn ? '#b85d34' : '#2e140c'} strokeWidth={5} fill="none" opacity={0.7} />)}
    {/* cardones */}
    {[[60, 1150, 1], [980, 1080, 0.7], [700, 1700, 1.4]].map(([cx, cy, k], i) => <g key={i} transform={`translate(${cx},${cy}) scale(${k})`} fill={dawn ? '#4f6b3a' : '#0f1a12'}>
      <rect x={-14} y={-200} width={28} height={200} rx={14} /><path d="M-14 -90 h-30 v-60" stroke={dawn ? '#4f6b3a' : '#0f1a12'} strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d="M14 -120 h28 v-50" stroke={dawn ? '#4f6b3a' : '#0f1a12'} strokeWidth={22} fill="none" strokeLinecap="round" /></g>)}
    {/* estación (caseta blanca) */}
    <rect x={90} y={770} width={380} height={340} fill={dawn ? '#e6e2da' : '#7d8799'} /><rect x={380} y={770} width={90} height={340} fill={dawn ? '#c9c4ba' : '#626b7c'} />
    <rect x={70} y={748} width={420} height={30} fill={dawn ? '#b8b2a6' : '#4c5464'} />
    <path d="M150 748 L150 640 M140 660 h40 M135 690 h30" stroke={dawn ? '#666' : '#2a3040'} strokeWidth={6} />
    <rect x={140} y={850} width={150} height={110} fill={off ? '#141a28' : '#ffd98a'} stroke="#3a4050" strokeWidth={8} />
    {!off && <path d="M140 960 L80 1110 L360 1110 L290 960 Z" fill="#ffd98a" opacity={0.12} />}
    <rect x={360} y={890} width={90} height={220} fill={dawn ? '#9aa0a8' : '#454c5a'} stroke="#2a3040" strokeWidth={6} /><circle cx={440} cy={1000} r={6} fill="#c9c9c9" />
    {dawn && <rect x={360} y={890} width={90} height={220} fill="#2a2a2a" opacity={0.85} />}
    <text x={280} y={815} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={30} fill={dawn ? '#8a2a20' : '#2b3140'}>ESTACIÓN TATACOA</text>
    {/* torre y antena parabólica */}
    {!nodish ? <g>
      <path d="M720 1120 L800 600 M940 1120 L860 600 M736 1020 L924 1020 M752 920 L908 920 M768 820 L892 820 M784 720 L876 720" stroke={dawn ? '#8a8f96' : '#3a4250'} strokeWidth={10} />
      {[0, 1, 2, 3, 4].map(i => <path key={i} d={`M${728 + i * 16} ${1100 - i * 100} L${924 - i * 16} ${1000 - i * 100} M${932 - i * 16} ${1100 - i * 100} L${736 + i * 16} ${1000 - i * 100}`} stroke={dawn ? '#8a8f96' : '#3a4250'} strokeWidth={5} />)}
      <circle cx={830} cy={590} r={9} fill="#ff2a2a" opacity={0.5 + 0.5 * (Math.sin(t * 4) > 0 ? 1 : 0)} />
      <g transform={`translate(830,560) rotate(${dishA})`}>
        <ellipse cx={0} cy={0} rx={200} ry={70} fill={dawn ? '#f2f2ee' : '#c4ccd6'} /><ellipse cx={0} cy={-6} rx={180} ry={56} fill={dawn ? '#dcdcd6' : '#a6afbb'} />
        <path d="M-150 -20 L0 -190 L150 -20" stroke={dawn ? '#9a9a96' : '#7d8592'} strokeWidth={7} fill="none" /><rect x={-14} y={-214} width={28} height={36} fill={dawn ? '#8a8a86' : '#5c6470'} />
        {dish > 0 && <ellipse cx={0} cy={-200} rx={30} ry={30} fill="#9fe0ff" opacity={0.3 + 0.3 * Math.sin(t * 9)} />}</g></g>
      : <g><path d="M720 1120 L760 980 M940 1120 L900 990 M736 1060 L924 1060" stroke="#6a6e74" strokeWidth={10} />{[0, 1, 2].map(i => <rect key={i} x={760 + i * 60} y={1090 + (i % 2) * 14} width={50} height={18} fill="#8a8f96" transform={`rotate(${i * 14 - 10} ${780 + i * 60} 1100)`} />)}</g>}
    {/* la luz que cae */}
    {light >= 0 && <g>{!hover && <path d={`M${lx + 30} ${ly - 260} L${lx} ${ly}`} stroke="#cfefff" strokeWidth={10} opacity={0.4} />}
      <circle cx={lx} cy={ly} r={150 + (hover ? 20 * Math.sin(t * 3) : 0)} fill="url(#tlit)" /><circle cx={lx} cy={ly} r={22} fill="#fff" /></g>}
    {beam > 0 && <path d={`M${lx - 40} ${ly} L${yx - 150 * beam} 1250 L${yx + 150 * beam} 1250 L${lx + 40} ${ly} Z`} fill="url(#tbeam)" opacity={0.75 * beam} />}
    {beam > 0 && <ellipse cx={yx} cy={1240} rx={170 * beam} ry={36 * beam} fill="#fff" opacity={0.6 * beam} />}
    {prints && [...Array(9)].map((_, i) => <ellipse key={i} cx={430 + i * 75 + (i % 2) * 20} cy={1120 + i * 70 + (i % 2) * 18} rx={12 + i * 1.5} ry={34 + i * 3} fill="#5a2412" opacity={0.85} transform={`rotate(${-30} ${430 + i * 75} ${1120 + i * 70})`} />)}
    {/* los altos (el primero junto a la puerta) */}
    {AL.slice(0, altos).map(([ax, ay, as], i) => <Alto key={i} t={t} x={ax} y={ay} s={as} seed={i * 1.7} jacket={jacket && i === 0} neck={i === 0 ? neck : 0}
      look={clamp(look + (i % 2 ? 0.1 : -0.1), -1, 1)} up={up} dawn={dawn} />)}
    {you >= 0 && <Body t={t} x={yx} y={1230} s={0.42} walk={you > 0 && you < 1 ? 1 : 0} back={you > 0 && you < 1} top="#33505f" />}
    {army && <g><Body t={t} x={300} y={1280} s={0.5} top="#4a5a32" pants="#3c4a28" hair="cap" skin="#b98260" /><Body t={t} x={620} y={1330} s={0.55} top="#4a5a32" pants="#3c4a28" hair="cap" skin="#c99b78" back />
      <g transform="translate(130,1400)"><rect x={-20} y={-120} width={300} height={110} rx={14} fill="#4a5a32" /><rect x={40} y={-190} width={160} height={80} rx={10} fill="#3c4a28" /><rect x={60} y={-178} width={120} height={50} fill="#9fb3c4" />
        <circle cx={40} cy={-6} r={40} fill="#151515" /><circle cx={220} cy={-6} r={40} fill="#151515" /></g></g>}
    {dark > 0 && <rect width={FW} height={FH} fill="#000" opacity={dark} />}
  </Frame>);
};
// sala de control de la estación: ventana al desierto, puerta de metal, escritorio con radar, cámara, radio, grabadora, la hoja y el tinto.
// dark = se fue la luz (solo queda la radio); win = qué se ve por la ventana; knock = la puerta tiembla; rx = la radio recibe
export const Control: React.FC<{t: number; dark?: number; win?: 'none' | 'alto' | 'many' | 'near'; knock?: number; rx?: number; red?: number; under?: number}> =
  ({t, dark = 0, win = 'none', knock = 0, rx = 0, red = 0, under = 0}) => {
  const kx = knock * Math.sin(t * 60) * 7; const led = rx > 0 ? 0.5 + 0.5 * Math.abs(Math.sin(t * 18)) * rx : 0;
  return (<Frame bg="#141a22">
    <defs><linearGradient id="cwin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#03050d" /><stop offset="0.7" stopColor="#141a3a" /><stop offset="1" stopColor="#3a2240" /></linearGradient>
      <radialGradient id="cled" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ff5a2a" stopOpacity="0.7" /><stop offset="1" stopColor="#ff5a2a" stopOpacity="0" /></radialGradient></defs>
    <rect width={FW} height={1080} fill="#2a3440" /><rect y={1080} width={FW} height={420} fill="#1e252e" /><rect y={1500} width={FW} height={420} fill="#14181e" />
    {[...Array(9)].map((_, i) => <rect key={i} x={i * 120} y={0} width={4} height={1080} fill="#000" opacity={0.15} />)}
    {/* ventana */}
    <rect x={200} y={200} width={640} height={440} fill="url(#cwin)" />
    {STARS.slice(0, 30).map(([sx, sy, r], i) => <circle key={i} cx={210 + (sx * 0.58)} cy={210 + sy * 0.28} r={r * 0.8} fill="#fff" opacity={0.6} />)}
    <path d="M200 560 L260 530 L320 555 L400 515 L470 548 L560 520 L640 552 L720 518 L840 545 L840 640 L200 640 Z" fill="#2c1412" />
    <rect x={200} y={600} width={640} height={40} fill="#3d1c14" />
    {win === 'alto' && <Alto t={t} x={600} y={630} s={0.26} />}
    {win === 'near' && <Alto t={t} x={520} y={700} s={0.55} />}
    {win === 'many' && [[330, 625, 0.2], [600, 630, 0.26], [760, 622, 0.18], [470, 640, 0.3]].map(([x, y, s], i) => <Alto key={i} t={t} x={x} y={y} s={s} seed={i} />)}
    <path d="M220 220 L420 220 L250 520 L220 520 Z" fill="#fff" opacity={0.05} />
    <rect x={200} y={200} width={640} height={440} fill="none" stroke="#11151c" strokeWidth={26} /><path d="M520 200 V640" stroke="#11151c" strokeWidth={16} />
    {/* afiche y extintor */}
    <rect x={40} y={240} width={120} height={160} fill="#d9d2b8" /><circle cx={100} cy={300} r={36} fill="none" stroke="#3a4a6a" strokeWidth={6} /><path d="M70 360 h60 M70 380 h40" stroke="#555" strokeWidth={5} />
    {/* puerta de metal */}
    <g transform={`translate(${kx},0)`}>
      <rect x={880} y={260} width={190} height={1240} fill="#59626e" stroke="#2a3038" strokeWidth={10} />
      {[...Array(8)].map((_, i) => <circle key={i} cx={900} cy={300 + i * 150} r={6} fill="#3a424c" />)}
      <rect x={900} y={820} width={60} height={22} rx={8} fill="#c9c9c9" /><rect x={880} y={700} width={190} height={30} fill="#3a424c" />
      {under > 0 && <rect x={885} y={1490} width={180} height={10} fill="#bfe6ff" opacity={0.5 * under} />}</g>
    {/* escritorio */}
    <rect x={0} y={1080} width={870} height={70} fill="#5a4632" /><rect x={0} y={1150} width={870} height={350} fill="#3f3124" />
    <rect x={40} y={1180} width={360} height={140} fill="#352819" /><rect x={460} y={1180} width={360} height={140} fill="#352819" />
    {/* monitor del radar */}
    <rect x={30} y={780} width={290} height={290} rx={20} fill="#2c2f33" /><rect x={50} y={800} width={250} height={230} fill="#031a0c" />
    <circle cx={175} cy={915} r={100} fill="none" stroke="#2cff7a" strokeWidth={3} opacity={0.7} /><circle cx={175} cy={915} r={50} fill="none" stroke="#2cff7a" strokeWidth={2} opacity={0.5} />
    <path d={`M175 915 L${175 + 100 * Math.cos(t * 2)} ${915 + 100 * Math.sin(t * 2)}`} stroke="#2cff7a" strokeWidth={4} />
    <circle cx={175} cy={870} r={8} fill="#aaffcc" opacity={0.6 + 0.4 * Math.sin(t * 6)} /><rect x={150} y={1070} width={50} height={14} fill="#2c2f33" />
    {/* monitor de la cámara */}
    <rect x={340} y={810} width={250} height={260} rx={18} fill="#2c2f33" /><rect x={358} y={828} width={214} height={196} fill="#0c1a14" />
    {[...Array(14)].map((_, i) => <rect key={i} x={358} y={828 + i * 14} width={214} height={3} fill="#9fd" opacity={0.06 + 0.06 * Math.sin(t * 20 + i)} />)}
    <circle cx={465} cy={900} r={16} fill="#e8fff4" opacity={0.8} />
    {/* radio */}
    <rect x={610} y={940} width={250} height={140} rx={12} fill="#2b2f33" /><rect x={630} y={960} width={110} height={44} fill="#ff9a3a" opacity={0.85 - 0.5 * dark + 0.5 * dark * led} />
    <text x={685} y={994} textAnchor="middle" fontFamily="monospace" fontWeight={900} fontSize={30} fill="#3a1a00">6.705</text>
    <circle cx={800} cy={1010} r={44} fill="#1a1c1f" />{[...Array(5)].map((_, i) => <path key={i} d={`M770 ${990 + i * 10} h60`} stroke="#333" strokeWidth={4} />)}
    <circle cx={650} cy={1050} r={10} fill={led > 0 ? '#ff3a2a' : '#5a1a14'} />
    <path d="M740 1070 q-40 40 -80 10 q-30 -20 -60 10" stroke="#111" strokeWidth={6} fill="none" /><rect x={560} y={1060} width={46} height={70} rx={14} fill="#1a1a1a" />
    {/* grabadora, hoja y tinto sobre el escritorio */}
    <rect x={40} y={1090} width={220} height={50} rx={6} fill="#9aa0a8" /><rect x={90} y={1098} width={110} height={30} fill="#2a2a2a" /><circle cx={240} cy={1112} r={7} fill="#ff2a2a" />
    <path d="M300 1098 L520 1092 L530 1140 L292 1146 Z" fill="#f3eedf" />{[0, 1, 2].map(i => <path key={i} d={`M320 ${1108 + i * 12} L${470 - i * 30} ${1105 + i * 12}`} stroke="#1d2a6b" strokeWidth={3} />)}
    <rect x={790} y={1060} width={46} height={56} rx={6} fill="#d8d2c4" /><path d="M836 1072 q20 10 0 30" stroke="#d8d2c4" strokeWidth={8} fill="none" />
    {/* se fue la luz: todo azul oscuro menos la radio */}
    {dark > 0 && <g><rect width={FW} height={FH} fill="#020512" opacity={0.68 * dark} />
      <rect x={200} y={200} width={640} height={440} fill="#5a7ab8" opacity={0.08 * dark} />
      <circle cx={690} cy={990} r={200} fill="url(#cled)" opacity={dark * (0.4 + led)} />
      <rect x={630} y={960} width={110} height={44} fill="#ff9a3a" opacity={dark * (0.5 + 0.5 * led)} />
      <circle cx={650} cy={1050} r={10} fill="#ff3a2a" opacity={dark * led} /></g>}
    {red > 0 && <rect width={FW} height={FH} fill="#ff0018" opacity={0.18 * red} />}
  </Frame>);
};
// radar de cerca: pantalla verde con el barrido; blip = lo que cae (0 arriba → 1 casi en el centro); many = muchos puntos
export const Radar: React.FC<{t: number; blip?: number; stop?: boolean; many?: number}> = ({t, blip = 0, stop = false, many = 0}) => {
  const a = t * 2.2; const by = 450 + 330 * clamp(blip);
  return (<Frame bg="#0a0c0e">
    <rect x={60} y={260} width={960} height={1260} rx={60} fill="#2c2f33" /><rect x={90} y={290} width={900} height={1000} rx={40} fill="#020d06" />
    <defs><radialGradient id="rdg" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#0d3a1c" /><stop offset="1" stopColor="#020d06" /></radialGradient></defs>
    <circle cx={540} cy={790} r={420} fill="url(#rdg)" />
    {[140, 280, 420].map(r => <circle key={r} cx={540} cy={790} r={r} fill="none" stroke="#2cff7a" strokeWidth={4} opacity={0.45} />)}
    <path d="M120 790 H960 M540 370 V1210" stroke="#2cff7a" strokeWidth={3} opacity={0.35} />
    <path d={`M540 790 L${540 + 420 * Math.cos(a)} ${790 + 420 * Math.sin(a)} A420 420 0 0 0 ${540 + 420 * Math.cos(a - 0.6)} ${790 + 420 * Math.sin(a - 0.6)} Z`} fill="#2cff7a" opacity={0.18} />
    <path d={`M540 790 L${540 + 420 * Math.cos(a)} ${790 + 420 * Math.sin(a)}`} stroke="#8affb8" strokeWidth={6} />
    {blip >= 0 && <g><circle cx={540} cy={by} r={stop ? 22 + 8 * Math.sin(t * 10) : 18} fill="#ccffdd" opacity={stop ? 0.7 + 0.3 * Math.sin(t * 12) : 0.9} />
      <circle cx={540} cy={by} r={46} fill="none" stroke="#8affb8" strokeWidth={4} opacity={0.6} />
      {!stop && <path d={`M540 ${by - 30} V${by - 140}`} stroke="#8affb8" strokeWidth={5} opacity={0.4} strokeDasharray="10 12" />}</g>}
    {many > 0 && [...Array(9)].map((_, i) => { const ang = i * 0.7 + 0.4, r = 120 + (i * 53) % 260; return <circle key={i} cx={540 + r * Math.cos(ang)} cy={790 + r * Math.sin(ang)} r={13} fill="#ccffdd" opacity={many * (0.6 + 0.4 * Math.sin(t * 6 + i))} />; })}
    <text x={540} y={400} textAnchor="middle" fontFamily="monospace" fontWeight={900} fontSize={34} fill="#2cff7a" opacity={0.7}>N</text>
    {[0, 1, 2, 3].map(i => <circle key={i} cx={250 + i * 190} cy={1400} r={44} fill="#1a1c1f" stroke="#555" strokeWidth={6} />)}
  </Frame>);
};
// monitor de la cámara de la antena: visión nocturna verde; light = la luz en el cielo; face = la cara que aparece en la luz
export const CamFeed: React.FC<{t: number; face?: number; noise?: number}> = ({t, face = 0, noise = 0.3}) => (<Frame bg="#0a0c0e">
  <rect x={50} y={280} width={980} height={1000} rx={50} fill="#2c2f33" /><rect x={90} y={320} width={900} height={860} fill="#0c2618" />
  <defs><radialGradient id="cfl" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#f4fff8" /><stop offset="0.3" stopColor="#bfffd8" stopOpacity="0.6" /><stop offset="1" stopColor="#3aff8a" stopOpacity="0" /></radialGradient></defs>
  {STARS.slice(0, 40).map(([sx, sy, r], i) => <circle key={i} cx={100 + sx * 0.83} cy={330 + sy * 0.8} r={r} fill="#bfffd8" opacity={0.5} />)}
  <circle cx={540 + Math.sin(t * 1.3) * 6} cy={720} r={260} fill="url(#cfl)" />
  {face > 0 && <g opacity={face} transform={`translate(540,720) scale(${0.5 + 0.2 * face})`}>
    <ellipse cx={0} cy={0} rx={150} ry={200} fill="#cfe8d8" opacity={0.85} />
    {[-1, 1].map(d => <ellipse key={d} cx={d * 62} cy={-20} rx={58} ry={28} transform={`rotate(${d * 26} ${d * 62} -20)`} fill="#020402" />)}
    <path d="M-20 90 q20 6 40 0" stroke="#0a1a10" strokeWidth={6} fill="none" /></g>}
  {[...Array(60)].map((_, i) => <rect key={i} x={90} y={320 + i * 14.3} width={900} height={4} fill="#000" opacity={0.25} />)}
  {[...Array(30)].map((_, i) => { const x = 90 + ((i * 331 + t * 4000) % 900), y = 320 + ((i * 197 + t * 2500) % 860); return <rect key={'n' + i} x={x} y={y} width={30} height={3} fill="#dfffe8" opacity={noise} />; })}
  <circle cx={150} cy={380} r={14} fill="#ff2a2a" opacity={Math.sin(t * 5) > 0 ? 1 : 0.2} />
  <text x={180} y={392} fontFamily="monospace" fontWeight={900} fontSize={36} fill="#dfffe8">REC  CAM-2 ANTENA</text>
  <text x={970} y={1160} textAnchor="end" fontFamily="monospace" fontWeight={900} fontSize={34} fill="#dfffe8">03:00:41</text>
</Frame>);
// la radio de onda corta de cerca: rx = recibe (parlante vibra, LED rojo); mic = tu mano levanta el micrófono
export const RadioSet: React.FC<{t: number; rx?: number; mic?: number; dark?: number}> = ({t, rx = 0, mic = 0, dark = 0.6}) => {
  const v = rx * Math.abs(Math.sin(t * 23)) ; const led = rx > 0 ? 0.6 + 0.4 * Math.abs(Math.sin(t * 15)) : 0;
  return (<Frame bg="#07090d">
    <defs><radialGradient id="rsg" cx="0.5" cy="0.4" r="0.6"><stop offset="0" stopColor="#ff8a3a" stopOpacity={0.35 * (0.5 + led)} /><stop offset="1" stopColor="#ff8a3a" stopOpacity="0" /></radialGradient></defs>
    <rect width={FW} height={FH} fill="url(#rsg)" />
    <rect x={0} y={1180} width={FW} height={740} fill="#3f3124" /><rect x={0} y={1160} width={FW} height={40} fill="#5a4632" />
    <rect x={90} y={420} width={900} height={760} rx={40} fill="#2b2f33" /><rect x={110} y={440} width={860} height={60} rx={20} fill="#373c42" />
    <rect x={150} y={540} width={420} height={170} rx={14} fill="#140a02" /><rect x={165} y={555} width={390} height={140} rx={8} fill="#ff9a3a" opacity={0.25 + 0.7 * (0.4 + led * 0.6)} />
    <text x={360} y={660} textAnchor="middle" fontFamily="monospace" fontWeight={900} fontSize={96} fill="#2a1000">6.705</text>
    <text x={540} y={690} textAnchor="end" fontFamily="monospace" fontWeight={900} fontSize={26} fill="#2a1000">MHz</text>
    <g transform={`translate(760,800) scale(${1 + 0.03 * v})`}><circle r={170} fill="#15171a" stroke="#444" strokeWidth={10} />
      {[...Array(9)].map((_, r) => [...Array(9)].map((_, c) => { const x = -120 + c * 30, y = -120 + r * 30; return x * x + y * y < 140 * 140 ? <circle key={r + '-' + c} cx={x} cy={y} r={7} fill="#050506" /> : null; }))}</g>
    <circle cx={190} cy={800} r={22} fill={led > 0 ? '#ff3a2a' : '#4a1410'} />{led > 0 && <circle cx={190} cy={800} r={60} fill="#ff3a2a" opacity={0.3 * led} />}
    <text x={230} y={812} fontFamily={F} fontWeight={900} fontSize={30} fill="#9aa">RX</text>
    {[0, 1, 2].map(i => <g key={i} transform={`translate(${200 + i * 140},990)`}><circle r={54} fill="#1a1c1f" stroke="#555" strokeWidth={6} /><path d={`M0 0 L${40 * Math.cos(i + 0.5)} ${40 * Math.sin(i + 0.5)}`} stroke="#ddd" strokeWidth={8} /></g>)}
    {rx > 0 && [1, 2, 3].map(i => <path key={i} d={`M${960 + i * 18} ${700 - i * 50} q${40 + i * 10} ${100 + i * 50} 0 ${200 + i * 100}`} stroke="#ff9a3a" strokeWidth={6} fill="none" opacity={v * 0.6 / i} />)}
    {/* micrófono de mano con su cable */}
    <g transform={`translate(${0},${-380 * clamp(mic)}) rotate(${-14 * clamp(mic)} 300 1400)`}>
      <path d="M300 1180 q-80 120 40 160 q120 40 20 140" stroke="#111" strokeWidth={14} fill="none" />
      <rect x={220} y={1250} width={170} height={250} rx={60} fill="#1a1a1a" /><rect x={250} y={1290} width={110} height={70} rx={16} fill="#2a2a2a" />
      {[0, 1, 2, 3].map(i => <path key={i} d={`M262 ${1300 + i * 14} h86`} stroke="#111" strokeWidth={4} />)}
      {mic > 0 && <g><path d="M150 1560 Q160 1400 230 1360 L400 1360 Q470 1420 470 1560 Z" fill="#b47c57" /><rect x={390} y={1300} width={50} height={110} rx={25} fill="#b47c57" /><path d="M150 1560 L470 1560 L480 1920 L140 1920 Z" fill="#33505f" /></g>}
    </g>
    {dark > 0 && <rect width={FW} height={FH} fill="#020512" opacity={0.35 * dark} />}
  </Frame>);
};
// grabadora de la bitácora con el casete: play = las ruedas giran; label = lo que dice el casete; rec = luz roja
export const Recorder: React.FC<{t: number; play?: number; label?: string; rec?: boolean; dawn?: boolean}> = ({t, play = 0, label = 'ARTURO · 2011', rec = false, dawn = false}) => {
  const ang = t * 200 * clamp(play);
  const reel = (cx: number) => (<g transform={`translate(${cx},790) rotate(${ang})`}><circle r={70} fill="#eee" /><circle r={56} fill="#2a1c12" />
    {[0, 1, 2, 3, 4, 5].map(i => <rect key={i} x={-6} y={-60} width={12} height={20} fill="#eee" transform={`rotate(${i * 60})`} />)}<circle r={18} fill="#ddd" /></g>);
  return (<Frame bg={dawn ? '#8a7860' : '#08090c'}>
    <rect y={1300} width={FW} height={620} fill={dawn ? '#6b5236' : '#3f3124'} />
    <rect x={80} y={420} width={920} height={880} rx={40} fill="#a9afb6" /><rect x={80} y={1200} width={920} height={100} rx={20} fill="#7d838a" />
    <rect x={180} y={560} width={720} height={460} rx={24} fill="#141414" />
    <rect x={220} y={590} width={640} height={400} rx={18} fill="#2a2a2a" />
    <rect x={250} y={610} width={580} height={110} rx={8} fill="#f3eedf" /><text x={540} y={685} textAnchor="middle" fontFamily="Comic Sans MS, Montserrat" fontWeight={700} fontSize={54} fill={label.includes('2011') ? '#1d2a6b' : '#a01818'}>{label}</text>
    <rect x={330} y={730} width={420} height={120} rx={60} fill="#0d0d0d" />{reel(410)}{reel(670)}
    <path d={`M410 860 L670 860`} stroke="#4a3020" strokeWidth={12} />
    {['◀◀', '▶', '■', '▶▶', '●'].map((s, i) => <g key={i}><rect x={170 + i * 150} y={1080 + (i === 1 && play > 0 ? 14 : 0)} width={130} height={90} rx={12} fill={i === 4 ? '#7a1a1a' : '#55595e'} />
      <text x={235 + i * 150} y={1140 + (i === 1 && play > 0 ? 14 : 0)} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={40} fill="#eee">{s}</text></g>)}
    <circle cx={930} cy={480} r={18} fill={rec ? '#ff2a2a' : '#4a1a1a'} opacity={rec ? 0.6 + 0.4 * Math.sin(t * 6) : 1} />
    {play > 0 && <circle cx={880} cy={480} r={18} fill="#4aff7a" />}
  </Frame>);
};
// la hoja plastificada del ingeniero Arturo pegada en el escritorio
const AN_NOTE: [number, string][] = [[0, 'ESTACIÓN TATACOA'], [0, 'turno de noche — 3 a. m.'], [1, '1. Si algo baja del cielo, no salga.'], [2, '2. Nadie viene antes de las 6.'],
  [3, '3. No le hable a la radio.'], [3, '    Ellos aprenden su voz.'], [4, '4. Si la luz lo alumbra,'], [4, '    no mire hacia arriba.']];
export const AntSheet: React.FC<{t: number; upto?: number; hi?: number; shake?: number; dark?: boolean}> = ({t, upto = 2, hi = 0, shake = 0, dark = true}) => {
  const sx = shake * Math.sin(t * 41) * 5; const shown = AN_NOTE.filter(([r]) => r <= upto); const h = 260 + shown.length * 74 + 160;
  return (<Frame bg="#2a1e14">
    <rect width={FW} height={FH} fill="#5a4632" />{[...Array(14)].map((_, i) => <path key={i} d={`M0 ${120 + i * 140} q540 ${30 * Math.sin(i)} 1080 0`} stroke="#4a3826" strokeWidth={6} fill="none" />)}
    <g transform={`translate(${sx},0) rotate(-3 540 800)`}>
      <rect x={90} y={280} width={900} height={h + 20} rx={20} fill="#dfe6ea" opacity={0.6} />
      <rect x={100} y={290} width={880} height={h} fill="#f3eedf" />
      {shown.map(([r, l], i) => { const on = hi > 0 && r === hi; const y = 390 + i * 74 + (i > 1 ? 40 : 0);
        return (<g key={i}>{on && <rect x={140} y={y - 50} width={800} height={64} fill="#ffe14a" opacity={0.65} />}
          <text x={r === 0 ? 540 : 150} y={y} textAnchor={r === 0 ? 'middle' : 'start'} fontFamily={F} fontStyle="italic" fontWeight={r === 0 && i === 0 ? 900 : 700}
            fontSize={r === 0 ? (i === 0 ? 54 : 34) : 40} fill="#1d2a6b" opacity={hi > 0 && !on && r > 0 ? 0.5 : 1}>{l}</text></g>); })}
      <text x={930} y={290 + h - 50} textAnchor="end" fontFamily={F} fontStyle="italic" fontWeight={700} fontSize={32} fill="#1d2a6b">— Ing. Arturo Peña · 2011</text>
      <path d={`M140 300 L380 300 L160 ${300 + h * 0.6} L140 ${300 + h * 0.6} Z`} fill="#fff" opacity={0.25} />
      {upto < 3 && <g><rect x={100} y={290 + h - 20} width={880} height={110} fill="#e3dcc6" /><path d={`M100 ${290 + h - 20} L980 ${290 + h - 20}`} stroke="#b8b09a" strokeWidth={4} /></g>}
    </g>
    {dark && <rect width={FW} height={FH} fill="#ff6a20" opacity={0.08} />}{dark && <rect width={FW} height={FH} fill="#020512" opacity={0.25} />}
  </Frame>);
};
// el ingeniero Arturo (la foto del carné / la voz del casete): gafas, barba gris, chaqueta caqui
export const Arturo: React.FC<{t: number; talk?: number; old?: boolean; bg?: string}> = ({t, talk = 0, old = false, bg = '#3a4a5a'}) => {
  const bl = blinkAt(t, 5); const mo = clamp(talk);
  return (<Frame bg={bg}>
    <g>
    <path d="M40 1920 Q80 1540 300 1460 Q540 1410 780 1460 Q1000 1540 1040 1920 Z" fill="#7a6a3e" />
    <path d="M330 1460 L540 1640 L750 1460 L700 1430 L540 1560 L380 1430 Z" fill="#5a4c2a" /><rect x={160} y={1620} width={180} height={150} fill="#6a5a32" /><rect x={740} y={1620} width={180} height={150} fill="#6a5a32" />
    <path d="M445 1170 L435 1470 Q540 1520 645 1470 L635 1170 Z" fill="#b8865f" />
    <ellipse cx={282} cy={850} rx={40} ry={66} fill="#b8865f" /><ellipse cx={798} cy={850} rx={40} ry={66} fill="#b8865f" />
    <path d="M295 720 Q295 470 540 465 Q785 470 785 720 Q785 1010 700 1140 Q620 1230 540 1230 Q460 1230 380 1140 Q295 1010 295 720 Z" fill="#cf9e78" />
    <path d="M650 480 Q785 540 785 730 Q785 1010 700 1140 Q620 1230 540 1230 Q690 1060 700 760 Q700 580 650 480 Z" fill="#b8865f" opacity={0.7} />
    <path d="M300 700 Q290 520 380 470 Q540 400 700 470 Q790 520 780 700 Q760 580 700 560 Q540 600 380 560 Q320 580 300 700 Z" fill="#cfcac0" />
    <path d="M330 940 Q340 1180 540 1250 Q740 1180 750 940 Q700 1080 540 1090 Q380 1080 330 940 Z" fill="#d7d3cb" />
    {[405, 675].map(cx => <g key={cx}><ellipse cx={cx} cy={830} rx={40} ry={24 * (1 - bl) + 2} fill="#f2ece0" />{bl < 0.5 && <><circle cx={cx} cy={832} r={16} fill="#3a2a1a" /><circle cx={cx + 5} cy={826} r={4} fill="#fff" /></>}
      <rect x={cx - 80} y={775} width={160} height={110} rx={30} fill="#fff" opacity={0.08} stroke="#2a2a2a" strokeWidth={10} /></g>)}
    <path d="M485 830 h110" stroke="#2a2a2a" strokeWidth={10} />
    <path d="M345 750 Q400 725 470 742 M610 742 Q680 725 735 750" stroke="#bdb8ae" strokeWidth={18} strokeLinecap="round" fill="none" />
    <path d="M540 850 Q512 960 490 990 Q540 1018 590 990" stroke="#a8764f" strokeWidth={9} fill="none" strokeLinecap="round" />
    {mo > 0.05 ? <ellipse cx={540} cy={1075} rx={46} ry={10 + 30 * mo} fill="#2a1010" /> : <path d="M470 1075 Q540 1090 610 1075" stroke="#5a2a24" strokeWidth={9} fill="none" strokeLinecap="round" />}
    <path d="M420 1040 Q540 1000 660 1040 Q600 1060 540 1052 Q480 1060 420 1040 Z" fill="#c9c4ba" />
    </g>
    {old && <rect width={FW} height={FH} fill="#c8a060" opacity={0.25} />}
  </Frame>);
};
// la cara del alto de cerca: ojos negros rasgados, sin nariz; smile = sonrisa con demasiados dientes (pegado al vidrio);
// scream = la boca se abre en un círculo con anillos de dientes; glass = pegado a la ventana (manos y vaho)
export const AltoFace: React.FC<{t: number; scream?: number; smile?: number; glass?: boolean; bg?: string; jacket?: boolean}> = ({t, scream = 0, smile = 0, glass = false, bg = '#03050c', jacket = false}) => {
  const m = clamp(scream), sm = clamp(smile) * (1 - m); const sk = '#a9b2b6', sh = '#7f888d'; const tw = Math.sin(t * 2.7) > 0.93 ? 5 : 0;
  return (<Frame bg={bg}>
    <g transform={`rotate(${tw} 540 900)`}>
      <path d="M470 1300 L460 1920 L620 1920 L610 1300 Z" fill={sh} />
      {jacket ? <path d="M100 1920 Q180 1620 440 1580 L640 1580 Q900 1620 980 1920 Z" fill="#7a6a3e" /> : <path d="M160 1920 Q220 1640 460 1600 L620 1600 Q860 1640 920 1920 Z" fill="#6d767b" />}
      <path d="M540 120 Q900 140 900 620 Q900 980 720 1220 Q620 1360 540 1360 Q460 1360 360 1220 Q180 980 180 620 Q180 140 540 120 Z" fill={sk} />
      <path d="M700 170 Q900 300 900 620 Q900 980 720 1220 Q620 1360 540 1360 Q760 1100 780 700 Q790 380 700 170 Z" fill={sh} opacity={0.7} />
      <path d="M330 300 q40 60 20 120 M760 340 q-30 50 -10 110" stroke={sh} strokeWidth={6} fill="none" />
      {[[360, 1], [720, -1]].map(([cx, d]) => <g key={cx} transform={`rotate(${d * -26} ${cx} 700)`}>
        <ellipse cx={cx} cy={700} rx={160 + 20 * m} ry={78 + 26 * m} fill="#020203" />
        <ellipse cx={cx - d * 40} cy={676} rx={34} ry={12} fill="#fff" opacity={0.18} />
        <circle cx={cx + d * 30 + Math.sin(t * 2) * 10} cy={704} r={7} fill="#ff2a2a" opacity={0.7 + 0.3 * Math.sin(t * 7)} /></g>)}
      <path d="M520 900 l-4 40 M560 900 l4 40" stroke="#5f676b" strokeWidth={8} strokeLinecap="round" />
      {m > 0.05 ? <g>
          <circle cx={540} cy={1110} r={70 + 210 * m} fill="#0a0202" />
          {[0, 1, 2].map(ring => { const R = (70 + 210 * m) * (1 - ring * 0.28); const n = 16 - ring * 3;
            return [...Array(n)].map((_, i) => { const a = (i / n) * Math.PI * 2 + ring * 0.3 + t * 0.6 * (ring % 2 ? 1 : -1); const x = 540 + R * Math.cos(a), y = 1110 + R * Math.sin(a);
              const xi = 540 + (R - 40 - 20 * m) * Math.cos(a), yi = 1110 + (R - 40 - 20 * m) * Math.sin(a); const p = 0.12;
              return <path key={ring + '-' + i} d={`M${540 + R * Math.cos(a - p)} ${1110 + R * Math.sin(a - p)} L${xi} ${yi} L${540 + R * Math.cos(a + p)} ${1110 + R * Math.sin(a + p)} Z`} fill={ring ? '#d9d2bc' : '#ece6d2'} opacity={1 - ring * 0.2} />; }); })}
          <circle cx={540} cy={1110} r={(70 + 210 * m) * 0.25} fill="#3a0606" /></g>
        : sm > 0.05 ? <g><path d={`M${360 - 40 * sm} 1060 Q540 ${1120 + 120 * sm} ${720 + 40 * sm} 1060 Q540 ${1150 + 60 * sm} ${360 - 40 * sm} 1060 Z`} fill="#140404" />
            {[...Array(16)].map((_, i) => { const x = 350 - 40 * sm + i * (24 + 5 * sm); const y = 1066 + Math.sin(i / 15 * 3.14) * 70 * sm; return <rect key={i} x={x} y={y} width={18 + 3 * sm} height={22 + 10 * sm} rx={3} fill="#efe9d6" />; })}</g>
        : <path d="M480 1090 q60 10 120 0" stroke="#4a5155" strokeWidth={8} fill="none" />}
    </g>
    {glass && <g>
      {[[150, 1300, 1], [930, 1250, -1]].map(([hx, hy, d]) => <g key={hx} transform={`translate(${hx},${hy})`}>
        <ellipse cx={0} cy={0} rx={90} ry={110} fill="#b9c2c6" opacity={0.9} />{[0, 1, 2, 3].map(i => <rect key={i} x={-60 + i * 36} y={-380 + Math.abs(1.5 - i) * 40} width={26} height={300} rx={13} fill="#b9c2c6" />)}
        <path d={`M${d * 80} 20 q${d * 70} -30 ${d * 110} -120`} stroke="#b9c2c6" strokeWidth={30} fill="none" strokeLinecap="round" /></g>)}
      <ellipse cx={540} cy={1140} rx={260} ry={120} fill="#e8f4ff" opacity={0.12 + 0.06 * Math.sin(t * 3)} />
      <path d="M0 0 L380 0 L60 1920 L0 1920 Z" fill="#cfe4ff" opacity={0.06} />
      <rect x={0} y={0} width={FW} height={FH} fill="none" stroke="#11151c" strokeWidth={60} /></g>}
  </Frame>);
};
// base de la torre: caja de los tacos con la palanca (lever 0 arriba → 1 abajo), los lentes rotos del ingeniero en la arena, luz desde arriba
export const TowerBase: React.FC<{t: number; lever?: number; glasses?: boolean; light?: number; hand?: number}> = ({t, lever = 0, glasses = true, light = 0, hand = 0}) => {
  const la = -50 + 100 * clamp(lever);
  return (<Frame bg="#05070f">
    <defs><linearGradient id="tbs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#03050d" /><stop offset="1" stopColor="#1a1430" /></linearGradient></defs>
    <rect width={FW} height={1350} fill="url(#tbs)" />{STARS.slice(0, 40).map(([sx, sy, r], i) => <circle key={i} cx={sx} cy={sy * 0.9} r={r} fill="#fff" opacity={0.5} />)}
    <rect y={1350} width={FW} height={570} fill="#3a1c12" />{[...Array(8)].map((_, i) => <path key={i} d={`M${(i * 211) % 1080 - 60} ${1400 + i * 60} q140 -16 280 0`} stroke="#2a120a" strokeWidth={6} fill="none" />)}
    <path d="M120 1400 L330 0 M960 1400 L750 0 M180 1000 L900 1000 M230 650 L850 650 M280 300 L800 300" stroke="#3a4250" strokeWidth={26} />
    {[0, 1, 2].map(i => <path key={i} d={`M${150 + i * 50} ${1380 - i * 350} L${900 - i * 50} ${1020 - i * 350} M${930 - i * 50} ${1380 - i * 350} L${180 + i * 50} ${1020 - i * 350}`} stroke="#2e3540" strokeWidth={12} />)}
    {/* caja de los tacos */}
    <rect x={290} y={520} width={420} height={520} rx={16} fill="#8a9098" stroke="#4a5058" strokeWidth={10} />
    {[...Array(8)].map((_, i) => <path key={i} d={`M${290 + i * 60} 1040 l50 -60`} stroke="#e6c34a" strokeWidth={22} />)}<rect x={290} y={980} width={420} height={60} fill="none" />
    <rect x={330} y={560} width={340} height={70} fill="#e6c34a" /><text x={500} y={610} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={40} fill="#1a1a1a">ANTENA</text>
    {[0, 1, 2, 3].map(i => <rect key={i} x={340 + i * 60} y={680} width={40} height={90} rx={6} fill="#2a2a2a" />)}
    <circle cx={600} cy={830} r={26} fill={lever > 0.6 ? '#3a1010' : '#ff2a2a'} opacity={lever > 0.6 ? 1 : 0.6 + 0.4 * Math.sin(t * 8)} />
    <g transform={`translate(700,800) rotate(${la})`}><rect x={-14} y={-14} width={170} height={28} rx={14} fill="#c9c9c9" /><rect x={130} y={-30} width={70} height={60} rx={20} fill="#c02020" /></g>
    {hand > 0 && <g transform={`translate(${700 + 150 * Math.cos(la * Math.PI / 180) + 40},${800 + 150 * Math.sin(la * Math.PI / 180)})`} opacity={clamp(hand)}>
      <path d="M0 -30 Q120 -50 380 40 L380 200 Q140 120 0 60 Z" fill="#33505f" /><ellipse cx={0} cy={10} rx={60} ry={50} fill="#b47c57" /></g>}
    {/* lentes rotos del ingeniero */}
    {glasses && <g transform="translate(540,1600) rotate(-12)">
      <rect x={-170} y={-50} width={140} height={100} rx={30} fill="#9fb3c4" opacity={0.35} stroke="#1a1a1a" strokeWidth={12} />
      <rect x={30} y={-50} width={140} height={100} rx={30} fill="#9fb3c4" opacity={0.35} stroke="#1a1a1a" strokeWidth={12} />
      <path d="M-30 -10 h60" stroke="#1a1a1a" strokeWidth={10} /><path d="M-170 -20 l-90 40 M170 -20 l70 70" stroke="#1a1a1a" strokeWidth={9} />
      <path d="M-120 -45 l30 40 l-20 30 l40 25 M60 -40 l40 50 l30 -10" stroke="#fff" strokeWidth={4} fill="none" opacity={0.85} /></g>}
    {light > 0 && <g><rect width={FW} height={FH} fill="#e8f6ff" opacity={0.35 * light} /><path d={`M300 0 L780 0 L1080 1920 L0 1920 Z`} fill="#fff" opacity={0.25 * light} /></g>}
  </Frame>);
};
// mirando hacia arriba, a la luz: k = qué tan cerca baja; who = la silueta que baja dentro de la luz
export const LookUp: React.FC<{t: number; k?: number; who?: number}> = ({t, k = 0.5, who = 0}) => (<Frame bg="#02030a">
  <defs><radialGradient id="luL" cx="0.5" cy="0.42" r="0.5"><stop offset="0" stopColor="#ffffff" /><stop offset="0.35" stopColor="#dff4ff" stopOpacity="0.85" /><stop offset="1" stopColor="#6ab0ff" stopOpacity="0" /></radialGradient></defs>
  {STARS.map(([sx, sy, r], i) => { const a = t * 0.05; const x = 540 + (sx - 540) * Math.cos(a) - (sy * 1.9 - 900) * Math.sin(a), y = 900 + (sx - 540) * Math.sin(a) + (sy * 1.9 - 900) * Math.cos(a);
    return <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity={0.5} />; })}
  <circle cx={540} cy={800} r={300 + 500 * k} fill="url(#luL)" />
  {[0, 1, 2].map(i => { const p = ((t * 0.5 + i / 3) % 1); return <circle key={i} cx={540} cy={800} r={120 + p * 700 * (0.5 + k)} fill="none" stroke="#fff" strokeWidth={10} opacity={(1 - p) * 0.4} />; })}
  {who > 0 && <g opacity={clamp(who)} transform={`translate(540,${800 + 120 * who}) scale(${0.35 + 0.6 * who})`}>
    <path d="M-60 -260 Q-180 -120 -220 140 M60 -260 Q180 -120 220 140" stroke="#5a6266" strokeWidth={30} fill="none" strokeLinecap="round" />
    <path d="M-70 -280 Q-80 0 -40 200 L40 200 Q80 0 70 -280 Z" fill="#5a6266" />
    <ellipse cx={0} cy={-380} rx={90} ry={120} fill="#6d767b" />
    {[-1, 1].map(d => <ellipse key={d} cx={d * 40} cy={-390} rx={40} ry={18} transform={`rotate(${d * 26} ${d * 40} -390)`} fill="#020203" />)}</g>}
  <rect width={FW} height={FH} fill="#fff" opacity={0.08 + 0.1 * k} />
</Frame>);
// vista desde arriba mientras te llevan: la estación cada vez más pequeña (k 0→1), los altos mirando hacia arriba, la ventana prendida
export const Aerial: React.FC<{t: number; k?: number}> = ({t, k = 0}) => {
  const s = 1.6 - 1.4 * clamp(k);
  return (<Frame bg="#1d0d08">
    <g transform={`translate(540,960) scale(${s}) rotate(${k * 25}) translate(-540,-960)`}>
      <rect x={-2000} y={-2000} width={5080} height={5920} fill="#2e140c" />
      {[...Array(40)].map((_, i) => <path key={i} d={`M${-600 + (i * 137) % 2300} ${-400 + (i * 263) % 2800} q${80 + (i % 5) * 30} ${40 - (i % 3) * 30} ${200 + (i % 4) * 60} ${(i % 2 ? 1 : -1) * 50}`} stroke="#4a2418" strokeWidth={14} fill="none" />)}
      <rect x={420} y={860} width={200} height={170} fill="#9aa2ae" /><rect x={430} y={870} width={180} height={150} fill="#7d8799" />
      <ellipse cx={470} cy={1070} rx={120} ry={60} fill="#ffd98a" opacity={0.35} /><rect x={440} y={1025} width={60} height={12} fill="#ffd98a" />
      <circle cx={760} cy={900} r={90} fill="#c4ccd6" /><circle cx={760} cy={900} r={70} fill="#a6afbb" /><circle cx={760} cy={900} r={12} fill="#5c6470" />
      {[[560, 1180], [330, 1100], [700, 1140], [620, 780], [300, 860], [850, 1080]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={26} ry={30} fill="#8e979c" />
        <ellipse cx={x - 9} cy={y - 4} rx={8} ry={4} fill="#000" /><ellipse cx={x + 9} cy={y - 4} rx={8} ry={4} fill="#000" /></g>)}
      <path d="M540 1000 L620 1150" stroke="#7a3a20" strokeWidth={6} strokeDasharray="12 18" />
    </g>
    <defs><radialGradient id="aeB" cx="0.5" cy="0.5" r="0.5"><stop offset="0.55" stopColor="#ffffff" stopOpacity="0" /><stop offset="1" stopColor="#e6f6ff" stopOpacity="0.8" /></radialGradient></defs>
    <rect width={FW} height={FH} fill="url(#aeB)" />
  </Frame>);
};

// ======================= «Las reglas del cafetal» (9-dic) =======================
// la Patasola de cuerpo entero (pie en x,y): una sola pierna larguísima, vestido blanco roto, pelo negro hasta el suelo que le tapa la cara,
// brazos largos con uñas. hop = salta en un solo pie (al ritmo del sonido «salto»); crouch = agachada encima de alguien; eyes = ojos amarillos
// entre el pelo; reach = levanta los brazos; perch = colgada de una rama (cabeza abajo)
export const Pata: React.FC<{t: number; x: number; y: number; s?: number; hop?: number; crouch?: number; eyes?: number; reach?: number; perch?: boolean; op?: number; dawn?: boolean}> =
  ({t, x, y, s = 1, hop = 0, crouch = 0, eyes = 1, reach = 0, perch = false, op = 1, dawn = false}) => {
  const hy = -Math.abs(Math.sin(t * 6.83)) * 46 * hop; const c = clamp(crouch);
  const sk = dawn ? '#a9b0a2' : '#8f9a8a', sh = dawn ? '#858d80' : '#6b7568', dr = dawn ? '#e9e4d6' : '#d9d3c2', drs = dawn ? '#c9c2b0' : '#b3ac98';
  const sway = Math.sin(t * 1.7) * 8;
  const body = (<g>
    {/* la pierna: muslo, rodilla huesuda, canilla y el pie con uñas */}
    <path d="M0 -380 Q34 -300 26 -210 Q14 -110 4 -14" stroke={sh} strokeWidth={46} fill="none" strokeLinecap="round" />
    <path d="M0 -380 Q34 -300 26 -210 Q14 -110 4 -14" stroke={sk} strokeWidth={34} fill="none" strokeLinecap="round" />
    <circle cx={27} cy={-212} r={26} fill={sh} />
    <path d="M-30 -10 Q10 -40 60 -18 L120 -8 Q130 4 110 10 L-36 12 Z" fill={sk} />
    {[0, 1, 2, 3].map(i => <path key={i} d={`M${96 + i * 4} ${-6 + i * 5} l34 ${4 + i}`} stroke="#1a1a14" strokeWidth={7} strokeLinecap="round" />)}
    {/* vestido blanco roto con manchas de barro */}
    <g transform={`rotate(${-60 * c} 0 -380)`}>
      <path d="M-70 -800 Q-100 -600 -120 -400 L-96 -380 L-80 -410 L-56 -370 L-36 -404 L-12 -360 L8 -402 L32 -366 L52 -400 L74 -372 L96 -410 L120 -390 Q100 -600 70 -800 Q0 -830 -70 -800 Z" fill={dr} />
      <path d="M30 -810 Q80 -620 110 -420 L120 -390 L96 -410 Q80 -600 30 -810 Z" fill={drs} />
      {[[-60, -470], [40, -520], [-10, -610]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={22 - i * 4} ry={12} fill="#6b5a3a" opacity={0.5} />)}
      {/* brazos larguísimos con uñas */}
      {[-1, 1].map(d => { const hx = d * (120 + 60 * reach) + sway * d * 0.3, hyy = -420 - 380 * reach;
        return (<g key={d}><path d={`M${d * 62} -780 Q${d * (130 + 30 * reach)} ${-640 - 200 * reach} ${hx} ${hyy}`} stroke={sk} strokeWidth={26} fill="none" strokeLinecap="round" />
          {[-2, -1, 0, 1, 2].map(k => <path key={k} d={`M${hx} ${hyy} q${d * 10 + k * 8} ${reach > 0.5 ? -50 : 50} ${d * 6 + k * 14} ${reach > 0.5 ? -90 : 90}`} stroke="#1c1d17" strokeWidth={8} fill="none" strokeLinecap="round" />)}</g>); })}
      <rect x={-18} y={-850} width={36} height={60} fill={sk} />
      {/* cabeza */}
      <g transform={`translate(${sway * 0.4},0)`}>
        <ellipse cx={0} cy={-910} rx={62} ry={74} fill={sk} />
        {eyes > 0 && [-1, 1].map(d => <g key={d} opacity={clamp(eyes)}><ellipse cx={d * 24} cy={-910} rx={14} ry={9} fill="#ffd23a" /><ellipse cx={d * 24} cy={-910} rx={3} ry={8} fill="#140a00" />
          <circle cx={d * 24} cy={-910} r={26} fill="#ffd23a" opacity={0.18} /></g>)}
        {/* pelo negro hasta el suelo: tapa la cara y cae por los lados */}
        {[...Array(15)].map((_, i) => { const hx = -80 + i * 11.4; const ln = 520 + (i % 4) * 90 + (i % 3) * 40;
          return <path key={i} d={`M${hx * 0.7} -980 Q${hx * 1.15 + Math.sin(t * 1.3 + i) * 10} ${-800} ${hx * 1.5 + Math.sin(t * 1.1 + i * 0.7) * 16} ${-980 + ln}`} stroke="#07070a" strokeWidth={i % 2 ? 20 : 26} fill="none" strokeLinecap="round"
            opacity={eyes > 0 && (i === 4 || i === 5 || i === 9 || i === 10) ? 0.35 : 1} />; })}
        <path d="M-70 -930 Q-72 -1000 0 -996 Q72 -1000 70 -930 Q40 -968 0 -964 Q-40 -968 -70 -930 Z" fill="#07070a" />
      </g>
    </g>
  </g>);
  return (<g transform={`translate(${x},${y + hy}) scale(${s})${perch ? ' rotate(180 0 -560)' : ''}`} opacity={op}>
    {!perch && <ellipse cx={20} cy={8 - hy / s} rx={110 - 30 * Math.min(1, -hy / 40)} ry={16} fill="#000" opacity={0.35} />}
    {body}
  </g>);
};

// la Patasola en primer plano (para los sustos): cara gris verdosa agrietada entre el pelo, ojos amarillos de gato,
// boca que le llega a las orejas con colmillos. scream = abre la boca; reveal = el pelo se abre; laugh = la boca se sacude
export const PataFace: React.FC<{t: number; scream?: number; reveal?: number; laugh?: number; bg?: string}> = ({t, scream = 0, reveal = 1, laugh = 0, bg = '#030405'}) => {
  const m = clamp(scream + laugh * (0.35 + 0.25 * Math.abs(Math.sin(t * 14)))); const r = clamp(reveal); const jerk = Math.sin(t * 2.7) > 0.92 ? 6 : 0;
  return (<Frame bg={bg}>
    <defs><radialGradient id="pfL" cx="0.5" cy="0.45" r="0.6"><stop offset="0" stopColor="#5a7060" stopOpacity="0.35" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient></defs>
    <rect width={FW} height={FH} fill="url(#pfL)" />
    <g transform={`translate(0,-110) rotate(${jerk - 4} 540 900)`}>
      {/* pelo de atrás */}
      <path d="M140 500 Q120 300 540 250 Q960 300 940 500 L1000 1920 L80 1920 Z" fill="#0f1117" />
      {/* cara larga */}
      <path d="M300 760 Q290 440 540 420 Q790 440 780 760 Q790 1150 700 1340 Q620 1470 540 1470 Q460 1470 380 1340 Q290 1150 300 760 Z" fill="#94a090" />
      <path d="M660 450 Q790 540 780 780 Q790 1150 700 1340 Q620 1470 540 1470 Q700 1250 710 820 Q710 560 660 450 Z" fill="#76826f" opacity={0.85} />
      {/* grietas y venas */}
      <path d="M350 600 l50 40 l-20 50 l40 30 M730 640 l-40 30 l30 50 M380 1100 l30 50 l-10 40 M720 1080 l-30 60" stroke="#55604f" strokeWidth={6} fill="none" />
      {/* ojos de gato amarillos */}
      {[[410, 8], [670, -8]].map(([cx, rt]) => <g key={cx} transform={`rotate(${rt} ${cx} 780)`}>
        <ellipse cx={cx} cy={790} rx={92} ry={70} fill="#151810" />
        <ellipse cx={cx} cy={780} rx={74 + 8 * m} ry={50 + 10 * m} fill="#ffcf2a" /><ellipse cx={cx} cy={780} rx={74} ry={50} fill="#ff9a1a" opacity={0.35} />
        <ellipse cx={cx + Math.sin(t * 1.7) * 6} cy={780} rx={9 - 4 * m} ry={44} fill="#0a0600" />
        <circle cx={cx + 22} cy={762} r={8} fill="#fffbe0" />
        <path d={`M${cx - 90} ${716} q90 -40 180 ${rt > 0 ? 20 : -20}`} stroke="#3e4639" strokeWidth={16} fill="none" strokeLinecap="round" /></g>)}
      {/* nariz hundida */}
      <path d="M520 900 l-14 70 q34 18 68 0 l-14 -70" stroke="#5f6a5a" strokeWidth={8} fill="none" />
      {/* boca hasta las orejas */}
      {m > 0.08 ? <g><path d={`M${290 - 30 * m} 1060 Q540 ${1000 - 40 * m} ${790 + 30 * m} 1060 Q720 ${1170 + 260 * m} 540 ${1200 + 300 * m} Q360 ${1170 + 260 * m} ${290 - 30 * m} 1060 Z`} fill="#0b0202" />
          <path d={`M400 ${1130 + 200 * m} Q540 ${1080 + 180 * m} 680 ${1130 + 200 * m}`} stroke="#5a0a10" strokeWidth={30} fill="none" opacity={0.8} />
          {[...Array(14)].map((_, i) => <path key={i} d={`M${300 + i * 35} ${1058 - Math.sin(i / 13 * 3.14) * (50 + 40 * m)} l17 ${46 + 40 * m * (i % 3 === 1 ? 1.4 : 1)} l17 ${-46 - 40 * m * (i % 3 === 1 ? 1.4 : 1)}`} fill="#efe6c8" />)}
          {[...Array(11)].map((_, i) => <path key={'b' + i} d={`M${350 + i * 35} ${1180 + 280 * m - Math.sin(i / 10 * 3.14) * 40} l17 ${-40 - 30 * m} l17 ${40 + 30 * m}`} fill="#ddd2b0" />)}</g>
        : <g><path d="M280 1040 Q540 1170 800 1040 Q540 1110 280 1040 Z" fill="#140404" />
            {[...Array(16)].map((_, i) => <path key={i} d={`M${300 + i * 31} ${1052 + Math.sin(i / 15 * 3.14) * 40} l14 22 l14 -22`} fill="#e6dcc0" />)}
            <path d="M280 1040 l-34 -30 M800 1040 l34 -30" stroke="#3a0e0e" strokeWidth={8} /></g>}
      {/* pelo de adelante: cae desde la coronilla; con reveal se abre y deja ver la cara (enmarcada por mechones) */}
      <path d="M280 760 Q270 330 540 320 Q810 330 800 760 Q780 560 680 530 Q620 600 560 545 Q500 610 440 540 Q330 560 280 760 Z" fill="#171a22" />
      {[...Array(22)].map((_, i) => { const sd = i < 11 ? -1 : 1; const k = i % 11; const rx = (540 + sd * (30 + k * 24)) * (1 - r) + (540 + sd * (235 + k * 12)) * r, ry = (420 + k * 18) * (1 - r) + (520 + k * 40) * r;
        const cx2 = rx * (1 - r) + (540 + sd * (270 + k * 16)) * r, ex = rx * (1 - r) + (540 + sd * (300 + k * 20)) * r + Math.sin(t * 1.2 + i) * 14;
        return <path key={i} d={`M${rx} ${ry} Q${cx2} 950 ${ex} 1920`} stroke={k % 3 ? '#14161d' : '#1d2029'} strokeWidth={k < 4 ? 46 : 38} fill="none" strokeLinecap="round" />; })}
    </g>
  </Frame>);
};

// el paisaje: finca cafetera del Quindío de noche. Montañas, palmas de cera, el guamo grande, el campamento con techo de zinc y los cafetos.
// roof = la Patasola saltando en el techo; eyes = ojos entre los cafetos; win = ventana prendida; open = puerta abierta de par en par;
// lamp = linterna lejos en el cafetal (el otro Wilmer); aurelio / you = figuras (x de 0 a 1); pata = 'branch' (en la rama del guamo) | 'ground' (al lado de ellos);
// fog = neblina; dawn = amanecer; covered = los tres tapados debajo del guamo; closed = finca cerrada (candado, cafetos secos)
export const Cafetal: React.FC<{t: number; roof?: number; eyes?: number; win?: boolean; open?: boolean; lamp?: number; aurelio?: number; you?: number; run?: boolean;
  pata?: 'none' | 'branch' | 'ground' | 'drop'; drop?: number; fog?: number; dawn?: boolean; covered?: boolean; closed?: boolean; candle?: boolean; dark?: number}> =
  ({t, roof = 0, eyes = 0, win = true, open = false, lamp = 0, aurelio = -1, you = -1, run = false, pata = 'none', drop = 0, fog = 0.4, dawn = false, covered = false, closed = false, candle = true, dark = 0}) => {
  const sky1 = dawn ? '#8fb0d6' : '#04070f', sky2 = dawn ? '#f0c9a0' : '#132036';
  const mt = (k: number) => dawn ? ['#6f8aa6', '#55708a', '#3f5a52'][k] : ['#0f1a2c', '#0b1424', '#081210'][k];
  const leaf = dawn ? (closed ? '#7a6a44' : '#2f5a2a') : '#0b1a10', leaf2 = dawn ? (closed ? '#8a7a50' : '#3d6e34') : '#10241a';
  const ax = 160 + 640 * clamp(aurelio), yx = 300 + 560 * clamp(you);
  const rows = [[1260, 0.55], [1380, 0.7], [1520, 0.85], [1680, 1.0], [1860, 1.2]];
  return (<Frame bg={sky1}>
    <defs><linearGradient id="cfS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky1} /><stop offset="1" stopColor={sky2} /></linearGradient>
      <radialGradient id="cfM" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fffbe8" stopOpacity="0.5" /><stop offset="1" stopColor="#fffbe8" stopOpacity="0" /></radialGradient>
      <radialGradient id="cfL" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffe9a8" stopOpacity="0.7" /><stop offset="1" stopColor="#ffe9a8" stopOpacity="0" /></radialGradient></defs>
    <rect width={FW} height={FH} fill="url(#cfS)" />
    {!dawn && STARS.slice(0, 50).map(([sx, sy, r2, p], i) => <circle key={i} cx={sx} cy={sy * 0.6} r={r2 * 0.8} fill="#fff" opacity={0.25 + 0.3 * Math.abs(Math.sin(t * 1.3 + p))} />)}
    {!dawn && <g><circle cx={820} cy={260} r={180} fill="url(#cfM)" /><circle cx={820} cy={260} r={62} fill="#f3eed8" /><circle cx={845} cy={245} r={14} fill="#dcd6bd" /><circle cx={800} cy={285} r={9} fill="#dcd6bd" /></g>}
    {/* cordillera en capas */}
    <path d="M0 640 L120 520 L240 600 L380 440 L520 560 L640 470 L780 580 L900 500 L1080 620 L1080 900 L0 900 Z" fill={mt(0)} />
    <path d="M0 760 Q200 640 380 720 Q560 800 720 690 Q900 600 1080 720 L1080 1000 L0 1000 Z" fill={mt(1)} />
    {/* palmas de cera a lo lejos */}
    {[[150, 720, 1], [260, 700, 0.8], [960, 700, 0.9]].map(([px, py, k], i) => <g key={i} transform={`translate(${px},${py}) scale(${k})`}>
      <path d="M0 0 L4 -300" stroke={mt(0)} strokeWidth={9} />
      {[-70, -35, 0, 35, 70, 110, -110].map(a => <path key={a} d={`M4 -300 q${a * 0.8} -30 ${a * 1.3} ${20 + Math.abs(a) * 0.3}`} stroke={mt(0)} strokeWidth={10} fill="none" strokeLinecap="round" />)}</g>)}
    <path d="M0 900 Q300 820 560 880 Q820 930 1080 860 L1080 1300 L0 1300 Z" fill={mt(2)} />
    {/* campamento: paredes blancas de bahareque, zócalo, puerta y ventana de colores, techo de zinc */}
    <g transform="translate(470,0)">
      <rect x={40} y={960} width={520} height={290} fill={dawn ? '#efe8d8' : '#59606e'} />
      <rect x={40} y={1180} width={520} height={70} fill={dawn ? '#b23a3a' : '#3a1a1e'} />
      <path d="M10 975 L300 860 L590 975 L590 990 L10 990 Z" fill={dawn ? '#9aa3a8' : '#3a4250'} />
      {[...Array(14)].map((_, i) => <path key={i} d={`M${30 + i * 40} ${975 - (i < 7 ? i : 13 - i) * 16} L${30 + i * 40} 990`} stroke={dawn ? '#7d878c' : '#2a3240'} strokeWidth={6} />)}
      <rect x={110} y={1030} width={140} height={110} fill={win ? '#ffd98a' : '#0d1220'} stroke={dawn ? '#2a6a9a' : '#1d3a52'} strokeWidth={12} />
      <path d="M180 1030 V1140 M110 1085 H250" stroke={dawn ? '#2a6a9a' : '#1d3a52'} strokeWidth={8} />
      <rect x={340} y={1040} width={110} height={210} fill={open ? '#000' : (dawn ? '#2a6a9a' : '#1d3a52')} />
      {open && <path d="M450 1040 L520 1020 L520 1270 L450 1250 Z" fill={dawn ? '#2a6a9a' : '#1d3a52'} />}
      {open && !dawn && <path d="M340 1250 L450 1250 L520 1330 L300 1330 Z" fill="#ffd98a" opacity={win ? 0.2 : 0} />}
      {closed && <g><rect x={330} y={1130} width={130} height={22} fill="#6a5a3a" transform="rotate(-8 395 1140)" /><rect x={330} y={1060} width={130} height={22} fill="#6a5a3a" transform="rotate(10 395 1070)" /></g>}
      {roof > 0 && <Pata t={t} x={330 + 140 * Math.sin(t * 0.6)} y={905 + Math.abs(Math.sin(t * 0.6)) * 30} s={0.27} hop={1} eyes={0.9} op={clamp(roof)} />}
    </g>
    {/* el guamo grande (izquierda) con la rama que cruza */}
    <path d="M150 1400 Q190 1100 170 900 Q160 800 200 700" stroke={dawn ? '#4a3a2a' : '#0a0a08'} strokeWidth={70} fill="none" />
    <path d="M190 800 Q400 760 640 640" stroke={dawn ? '#4a3a2a' : '#0a0a08'} strokeWidth={30} fill="none" />
    {[[200, 560, 230], [400, 520, 200], [60, 640, 170], [560, 560, 150], [300, 660, 150]].map(([cx, cy, r2], i) => <circle key={i} cx={cx} cy={cy} r={r2} fill={dawn ? '#3d6a32' : '#06100a'} />)}
    {pata === 'branch' && <Pata t={t} x={430} y={760} s={0.45} perch eyes={1} />}
    {/* cafetos en hileras (con granos rojos) */}
    {rows.map(([ry, k], ri) => [...Array(Math.round(7 / k) + 1)].map((_, i) => { const cx = ((i * 190 * k + ri * 70) % (1080 + 180)) - 60;
      return (<g key={ri + '-' + i} transform={`translate(${cx},${ry}) scale(${k})`}>
        <ellipse cx={0} cy={-90} rx={110} ry={110} fill={leaf} /><ellipse cx={-30} cy={-120} rx={70} ry={60} fill={leaf2} />
        {[...Array(6)].map((_, j) => <circle key={j} cx={-60 + j * 24} cy={-60 - (j % 3) * 30} r={9} fill={dawn ? (closed ? '#5a3a20' : '#c82a2a') : '#4a0c0c'} />)}
      </g>); }))}
    {/* ojos entre los cafetos */}
    {eyes > 0 && <g opacity={clamp(eyes)}>{[[300, 1380], [356, 1380]].map(([ex, ey], i) => <g key={i}><circle cx={ex} cy={ey} r={30} fill="#ffd23a" opacity={0.2} />
      <ellipse cx={ex} cy={ey} rx={16} ry={10} fill="#ffd23a" /><ellipse cx={ex} cy={ey} rx={3} ry={9} fill="#140a00" /></g>)}</g>}
    {/* linterna lejos */}
    {lamp > 0 && <g opacity={clamp(lamp)}><circle cx={880} cy={1300} r={70 + 10 * Math.sin(t * 9)} fill="url(#cfL)" /><circle cx={880} cy={1300} r={9} fill="#fff8d8" /></g>}
    {/* figuras */}
    {aurelio >= 0 && <g><Body t={t} x={ax} y={1560} s={0.48} top="#7a3a2a" pants="#3a3226" hair="gray" skin="#b98260" walk={run ? 1.4 : 0} />
      <path d={`M${ax - 70} 1560 L${ax - 50} 1360`} stroke="#c9c9c0" strokeWidth={9} />
      {candle && <g><circle cx={ax + 52} cy={1386} r={60} fill="url(#cfL)" /><rect x={ax + 46} y={1386} width={12} height={30} fill="#f2eee0" /><ellipse cx={ax + 52} cy={1380} rx={6} ry={12} fill="#ffcf5a" /></g>}
      <g transform={`translate(${ax},${1560 - 0.48 * 760 - Math.abs(Math.sin(t * 7)) * 6 * (run ? 1.4 : 0)})`}><ellipse cx={0} cy={0} rx={62} ry={12} fill="#f2ecd8" /><path d="M-30 0 Q-30 -36 0 -38 Q30 -36 30 0 Z" fill="#f2ecd8" /><rect x={-30} y={-12} width={60} height={8} fill="#111" /></g></g>}
    {you >= 0 && <Body t={t} x={yx} y={1640} s={0.5} top="#33505f" walk={run || (you > 0 && you < 1) ? 1.4 : 0} back={!run} />}
    {pata === 'ground' && <Pata t={t} x={ax + 200} y={1600} s={0.62} hop={1} eyes={1} />}
    {pata === 'drop' && <Pata t={t} x={ax + 60 * (1 - clamp(drop))} y={760 + 800 * clamp(drop)} s={0.5 + 0.1 * clamp(drop)} perch={drop < 0.5} crouch={drop > 0.5 ? 1 : 0} eyes={1} reach={1 - clamp(drop)} />}
    {covered && <g>{[0, 1, 2].map(i => <g key={i} transform={`translate(${120 + i * 150},${1440 + i * 26})`}><path d="M-80 0 Q-90 -50 -40 -56 L80 -50 Q110 -20 90 6 Z" fill="#f3f0e6" />
      <path d="M-80 0 L90 6" stroke="#c9c4b4" strokeWidth={6} /></g>)}
      <Body t={t} x={760} y={1600} s={0.5} top="#6a7a4a" hair="cap" skin="#b98260" /><Body t={t} x={900} y={1640} s={0.52} top="#8a3a3a" hair="short" skin="#c99b78" /></g>}
    {fog > 0 && [0, 1, 2].map(i => <path key={i} d={`M${-200 + ((t * 18 + i * 300) % 400)} ${1150 + i * 140} q300 -60 600 0 q300 60 700 0 L1500 ${1260 + i * 140} L-200 ${1260 + i * 140} Z`} fill={dawn ? '#ffffff' : '#9fb0c8'} opacity={0.12 * fog} />)}
    {dark > 0 && <rect width={FW} height={FH} fill="#000" opacity={dark} />}
  </Frame>);
};

// adentro del campamento: tablas, techo de zinc con vigas, bombillo, camarotes (la cama de Wilmer vacía), la ventana al cafetal y la puerta.
// dark = luz apagada; dent = algo salta en el techo (polvo que cae, el zinc se hunde); win = 'eyes' (ojos afuera); sheet = la hoja en la pared;
// phone = tu celular alumbra la ventana; open = la puerta abierta
export const Campamento: React.FC<{t: number; dark?: number; dent?: number; win?: 'none' | 'eyes'; phone?: number; open?: number; wilmer?: boolean}> =
  ({t, dark = 0, dent = 0, win = 'none', phone = 0, open = 0, wilmer = false}) => {
  const hopX = 540 + 260 * Math.sin(t * 0.9); const hk = Math.abs(Math.sin(t * 6.83));
  return (<Frame bg="#120e0a">
    <defs><radialGradient id="cpB" cx="0.5" cy="0.18" r="0.7"><stop offset="0" stopColor="#ffcf7a" stopOpacity="0.45" /><stop offset="1" stopColor="#ffcf7a" stopOpacity="0" /></radialGradient>
      <radialGradient id="cpP" cx="0.78" cy="0.38" r="0.4"><stop offset="0" stopColor="#cfe3ff" stopOpacity="0.5" /><stop offset="1" stopColor="#cfe3ff" stopOpacity="0" /></radialGradient></defs>
    {/* paredes de tablas */}
    <rect width={FW} height={FH} fill="#5a3e28" />
    {[...Array(14)].map((_, i) => <rect key={i} x={i * 80} y={360} width={74} height={1200} fill={i % 2 ? '#62442c' : '#573b25'} />)}
    {/* techo de zinc con vigas */}
    <path d="M0 0 L1080 0 L1080 360 L0 360 Z" fill="#7d858c" />
    {[...Array(22)].map((_, i) => <path key={i} d={`M${i * 52} 0 L${i * 52} 360`} stroke="#5d656c" strokeWidth={14} />)}
    {dent > 0 && <g><ellipse cx={hopX} cy={170 + 30 * hk * dent} rx={60} ry={22 * hk * dent} fill="#2a3036" opacity={0.7} />
      {[...Array(10)].map((_, i) => <circle key={i} cx={hopX - 60 + (i * 37) % 120} cy={360 + ((t * 600 + i * 97) % 700)} r={3} fill="#cfc2a8" opacity={0.6 * dent} />)}</g>}
    {[80, 300].map(y => <rect key={y} x={0} y={y} width={FW} height={34} fill="#3e2a1a" />)}
    <rect x={0} y={340} width={FW} height={30} fill="#3e2a1a" />
    {/* bombillo */}
    <path d="M540 370 V470" stroke="#111" strokeWidth={4} /><circle cx={540} cy={490} r={26} fill={dark > 0.5 ? '#3a3a30' : '#fff2c0'} />
    {/* ventana derecha */}
    <rect x={690} y={560} width={300} height={380} fill="#0a1424" stroke="#2a6a9a" strokeWidth={18} />
    <path d="M690 560 L990 560 L990 940 L690 940 Z" fill="#081018" />
    {[0, 1, 2].map(i => <ellipse key={i} cx={740 + i * 110} cy={880} rx={80} ry={70} fill="#06100a" />)}
    {win === 'eyes' && [0, 1].map(i => <g key={i}><circle cx={810 + i * 46} cy={820} r={22} fill="#ffd23a" opacity={0.25} /><ellipse cx={810 + i * 46} cy={820} rx={13} ry={8} fill="#ffd23a" /><ellipse cx={810 + i * 46} cy={820} rx={2.5} ry={7} fill="#100800" /></g>)}
    <path d="M840 560 V940 M690 750 H990" stroke="#2a6a9a" strokeWidth={10} />
    {phone > 0 && <rect width={FW} height={FH} fill="url(#cpP)" opacity={phone} />}
    {/* puerta del fondo */}
    <rect x={400} y={720} width={250} height={840} fill={open > 0 ? '#02040a' : '#2a6a9a'} />
    {open > 0 ? <path d="M650 720 L730 700 L730 1580 L650 1560 Z" fill="#245a84" /> : <g><path d="M400 900 H650 M400 1200 H650" stroke="#1d4c70" strokeWidth={14} /><rect x={420} y={1120} width={210} height={20} fill="#6a4a2a" /></g>}
    {/* hoja pegada en la pared */}
    <g transform="rotate(-4 250 760)"><rect x={170} y={640} width={160} height={210} fill="#f1ecd8" /><rect x={215} y={628} width={70} height={22} fill="#e8e0a8" />
      {[0, 1, 2, 3, 4, 5].map(i => <rect key={i} x={186} y={680 + i * 26} width={i % 2 ? 100 : 128} height={8} fill="#2a3a7a" opacity={0.6} />)}</g>
    {/* camarote izquierdo: abajo tu cama, arriba la de Wilmer (vacía, cobija tirada) */}
    <rect x={0} y={1020} width={360} height={36} fill="#3a2618" /><rect x={0} y={1400} width={380} height={40} fill="#3a2618" />
    <rect x={340} y={700} width={36} height={1100} fill="#2e1e12" />
    <rect x={0} y={980} width={340} height={44} rx={10} fill={wilmer ? '#3a5a8a' : '#d8d2c2'} />
    {!wilmer && <path d="M180 990 Q260 940 330 1000 Q300 1040 220 1030 Z" fill="#8a2f2a" />}
    {wilmer && <ellipse cx={100} cy={960} rx={60} ry={40} fill="#3a2a1a" />}
    <rect x={0} y={1360} width={350} height={44} rx={10} fill="#e9e3d6" /><path d="M0 1350 Q200 1300 340 1360 L340 1404 L0 1404 Z" fill="#2c6a3a" />
    {/* bota y costal de café */}
    <path d="M760 1700 L760 1560 L830 1560 L830 1680 L900 1700 L900 1740 L760 1740 Z" fill="#111" />
    <path d="M860 1760 Q840 1600 900 1560 L1040 1560 Q1080 1640 1050 1760 Z" fill="#b59a6a" /><text x={955} y={1690} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={34} fill="#6a4a2a">CAFÉ</text>
    <rect y={1560} width={FW} height={360} fill="#2e2016" />{[...Array(5)].map((_, i) => <rect key={i} x={0} y={1600 + i * 64} width={FW} height={5} fill="#1e140c" />)}
    {dark > 0 ? <rect width={FW} height={FH} fill="#020308" opacity={0.72 * dark} /> : <rect width={FW} height={FH} fill="url(#cpB)" />}
    {dark > 0 && phone > 0 && <rect width={FW} height={FH} fill="url(#cpP)" opacity={phone * 0.8} />}
  </Frame>);
};

// la puerta de tablas del campamento vista desde adentro (primer plano): tranca, luz de linterna por debajo con la sombra de UN solo pie.
// one = el pie aparece; knock = tiembla; open = se abre hacia afuera (neblina)
export const PlankDoor: React.FC<{t: number; one?: number; knock?: number; open?: number; light?: number}> = ({t, one = 0, knock = 0, open = 0, light = 1}) => {
  const kx = knock * Math.sin(t * 60) * 7; const hop = Math.abs(Math.sin(t * 6.83));
  return (<Frame bg="#0a0806">
    <defs><linearGradient id="pdL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff2c4" stopOpacity={0.6 * light} /><stop offset="1" stopColor="#fff2c4" stopOpacity="0" /></linearGradient></defs>
    <rect width={FW} height={1500} fill="#2a1d12" />{[...Array(14)].map((_, i) => <rect key={i} x={i * 80} y={0} width={74} height={1500} fill={i % 2 ? '#2f2116' : '#281b10'} />)}
    <rect y={1500} width={FW} height={420} fill="#120c08" />
    <rect x={250} y={260} width={580} height={1250} fill={open > 0 ? '#9fb0c8' : '#000'} />
    {open > 0 && <g><rect x={250} y={260} width={580} height={1250} fill="#1a2436" />{[0, 1, 2].map(i => <ellipse key={i} cx={350 + i * 200} cy={1300} rx={140} ry={120} fill="#0b1a10" />)}
      <rect x={250} y={260} width={580} height={1250} fill="#9fb0c8" opacity={0.25} /></g>}
    <g transform={`translate(${kx},0) translate(250,0) scale(${1 - 0.9 * clamp(open)},1) translate(-250,0)`}>
      {[...Array(6)].map((_, i) => <rect key={i} x={250 + i * 97} y={260} width={93} height={1250} fill={i % 2 ? '#6b4a2e' : '#5e4026'} />)}
      {[...Array(6)].map((_, i) => <circle key={'n' + i} cx={296 + i * 97} cy={420} r={7} fill="#2a1a10" />)}
      <path d="M250 520 L830 520 M250 1220 L830 1220" stroke="#432c1a" strokeWidth={46} />
      <path d="M270 1200 L810 540" stroke="#432c1a" strokeWidth={40} />
      {open < 0.05 && <rect x={180} y={820} width={720} height={44} rx={8} fill="#3a2414" />}
    </g>
    <rect x={240} y={250} width={600} height={20} fill="#1e140c" />
    <rect x={255} y={1505} width={570} height={10} fill="#fff2c4" opacity={light * (open > 0 ? 0 : 1)} />
    {open === 0 && <path d="M255 1515 L825 1515 L1010 1920 L70 1920 Z" fill="url(#pdL)" />}
    {open === 0 && one > 0 && <g opacity={clamp(one)}>
      <path d={`M470 1515 L620 1515 L700 1920 L330 1920 Z`} fill="#000" opacity={0.8} />
      <g transform={`translate(0,${-8 * hop})`}><path d="M455 1508 Q470 1490 540 1492 L640 1496 Q660 1502 650 1512 L455 1514 Z" fill="#050505" />
        {[0, 1, 2, 3].map(i => <path key={i} d={`M${600 + i * 12} ${1500 + i * 3} q30 4 ${52 + i * 6} ${14 + i * 4}`} stroke="#050505" strokeWidth={9} fill="none" strokeLinecap="round" />)}</g></g>}
  </Frame>);
};

// don Aurelio, el mayordomo (primer plano): sombrero aguadeño, bigote canoso, ruana de rayas, la vela lo alumbra de abajo.
// talk = habla; fear = asustado; hurt = la cara cuando ella le cae encima
export const Aurelio: React.FC<{t: number; talk?: number; fear?: number; bg?: string; day?: boolean}> = ({t, talk = 0, fear = 0, bg = '#07090c', day = false}) => {
  const sk = '#b98260', sh = '#9c6a4a'; const bl = fear > 0.5 ? 0 : blinkAt(t, 5); const mo = clamp(talk + (fear > 0.5 ? 0.4 : 0)); const f = clamp(fear);
  const tr = f > 0.5 ? Math.sin(t * 40) * 3 : 0;
  return (<Frame bg={bg}>
    <defs><radialGradient id="auL" cx="0.62" cy="0.95" r="0.8"><stop offset="0" stopColor="#ffcf7a" stopOpacity={day ? 0 : 0.55} /><stop offset="1" stopColor="#ffcf7a" stopOpacity="0" /></radialGradient></defs>
    <rect width={FW} height={FH} fill="url(#auL)" />
    <g transform={`translate(${tr},0)`}>
      {/* ruana de rayas */}
      <path d="M0 1920 Q30 1520 300 1440 Q540 1400 780 1440 Q1050 1520 1080 1920 Z" fill="#7a3a2a" />
      {[0, 1, 2, 3].map(i => <path key={i} d={`M${20 + i * 12} ${1700 + i * 50} Q540 ${1560 + i * 50} ${1060 - i * 12} ${1700 + i * 50}`} stroke={i % 2 ? '#e0c080' : '#2a1a14'} strokeWidth={14} fill="none" />)}
      <path d="M440 1440 L540 1560 L640 1440" fill="#f2ecdc" />
      <path d="M445 1170 L435 1470 Q540 1520 645 1470 L635 1170 Z" fill={sh} />
      <ellipse cx={282} cy={880} rx={40} ry={66} fill={sh} /><ellipse cx={798} cy={880} rx={40} ry={66} fill={sh} />
      <path d="M295 740 Q295 490 540 485 Q785 490 785 740 Q785 1010 700 1140 Q620 1230 540 1230 Q460 1230 380 1140 Q295 1010 295 740 Z" fill={sk} />
      <path d="M650 500 Q785 560 785 750 Q785 1010 700 1140 Q620 1230 540 1230 Q690 1060 700 780 Q700 600 650 500 Z" fill={sh} opacity={0.7} />
      {[0, 1].map(i => <path key={i} d={`M410 ${660 + i * 24} Q540 ${646 + i * 24} 670 ${660 + i * 24}`} stroke={sh} strokeWidth={6} fill="none" />)}
      <path d="M330 940 q-10 60 20 110 M750 940 q10 60 -20 110" stroke={sh} strokeWidth={7} fill="none" />
      {[405, 675].map(cx => <g key={cx}>
        <ellipse cx={cx} cy={840} rx={44} ry={(26 + 12 * f) * (1 - bl) + 2} fill="#f2ece0" />
        {bl < 0.5 && <><circle cx={cx} cy={842} r={19 - 5 * f} fill="#3a2414" /><circle cx={cx} cy={842} r={9 - 3 * f} fill="#0a0604" /><circle cx={cx + 6} cy={835} r={4} fill="#fff" /></>}</g>)}
      <path d={`M345 ${775 - 20 * f} Q400 ${745 - 30 * f} 470 ${765 - 24 * f} M610 ${765 - 24 * f} Q680 ${745 - 30 * f} 735 ${775 - 20 * f}`} stroke="#d8d4ca" strokeWidth={18} strokeLinecap="round" fill="none" />
      <path d="M540 860 Q512 970 490 1000 Q540 1028 590 1000" stroke={sh} strokeWidth={9} fill="none" strokeLinecap="round" />
      {mo > 0.05 ? <ellipse cx={540} cy={1100} rx={46 + 10 * f} ry={10 + 40 * mo} fill="#2a1010" /> : <path d="M475 1100 Q540 1094 605 1100" stroke="#5a2a24" strokeWidth={9} fill="none" strokeLinecap="round" />}
      <path d="M405 1060 Q470 1008 540 1040 Q610 1008 675 1060 Q655 1096 600 1076 Q560 1066 540 1074 Q520 1066 480 1076 Q425 1096 405 1060 Z" fill="#d8d4ca" />
      {/* sombrero aguadeño */}
      <ellipse cx={540} cy={575} rx={400} ry={78} fill="#f1ead6" /><ellipse cx={540} cy={590} rx={380} ry={50} fill="#d9cfb4" opacity={0.6} />
      <path d="M330 575 Q330 360 540 350 Q750 360 750 575 Z" fill="#f4eedc" />
      <path d="M540 360 Q500 460 540 520" stroke="#d9cfb4" strokeWidth={10} fill="none" />
      <path d="M330 520 Q540 560 750 520 L750 570 Q540 610 330 570 Z" fill="#1a1a1a" />
    </g>
  </Frame>);
};

// Wilmer, tu compañero de cosecha (primer plano para el retrato): gorra roja, bigotico. cosa = la Patasola con su cara (ojos amarillos, sonrisa larga)
export const Wilmer: React.FC<{t: number; talk?: number; cosa?: number; bg?: string}> = ({t, talk = 0, cosa = 0, bg = '#0c1018'}) => {
  const c = clamp(cosa); const sk = c > 0.5 ? '#9aa08e' : '#a8704a', sh = c > 0.5 ? '#7a8270' : '#8c5a3a'; const bl = c > 0.5 ? 0 : blinkAt(t, 4); const mo = clamp(talk);
  return (<Frame bg={bg}>
    <path d="M60 1920 Q90 1560 300 1470 Q540 1410 780 1470 Q990 1560 1020 1920 Z" fill="#4a6a3a" />
    <path d="M300 1470 Q540 1600 780 1470 Q700 1560 540 1580 Q380 1560 300 1470 Z" fill="#3a5a2e" />
    <path d="M440 1180 L430 1480 Q540 1530 650 1480 L640 1180 Z" fill={sh} />
    <ellipse cx={282} cy={860} rx={38} ry={62} fill={sh} /><ellipse cx={798} cy={860} rx={38} ry={62} fill={sh} />
    <path d="M290 730 Q290 470 540 460 Q790 470 790 730 Q790 1010 700 1140 Q620 1240 540 1240 Q460 1240 380 1140 Q290 1010 290 730 Z" fill={sk} />
    <path d="M640 480 Q790 530 790 730 Q790 1010 700 1140 Q620 1240 540 1240 Q690 1080 700 770 Q700 570 640 480 Z" fill={sh} opacity={0.8} />
    {[400, 680].map(cx => c > 0.5
      ? <g key={cx}><ellipse cx={cx} cy={810} rx={52} ry={30} fill="#ffd23a" /><ellipse cx={cx} cy={810} rx={5} ry={28} fill="#100800" /></g>
      : <g key={cx}><ellipse cx={cx} cy={810} rx={50} ry={32 * (1 - bl) + 2} fill="#f4efe6" />{bl < 0.5 && <><circle cx={cx} cy={812} r={22} fill="#3a2414" /><circle cx={cx} cy={812} r={11} fill="#0a0604" /><circle cx={cx + 7} cy={804} r={5} fill="#fff" /></>}</g>)}
    <path d="M335 730 Q380 705 465 722 M615 722 Q700 705 745 730" stroke="#1a1210" strokeWidth={20} strokeLinecap="round" fill="none" />
    <path d="M540 830 Q520 930 500 960 Q540 985 580 960" stroke={sh} strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M470 1030 Q540 1010 610 1030" stroke="#1a1210" strokeWidth={14} strokeLinecap="round" fill="none" />
    {c > 0.5 ? <g><path d="M300 1070 Q540 1180 780 1070 Q540 1130 300 1070 Z" fill="#160606" />{[...Array(13)].map((_, i) => <path key={i} d={`M${320 + i * 34} ${1082 + Math.sin(i / 12 * 3.14) * 34} l15 22 l15 -22`} fill="#e6dcc0" />)}</g>
      : mo > 0.05 ? <ellipse cx={540} cy={1080} rx={50 + 12 * mo} ry={10 + 44 * mo} fill="#3a1414" /> : <path d="M485 1080 Q540 1098 595 1080" stroke="#6a3020" strokeWidth={9} fill="none" strokeLinecap="round" />}
    {/* gorra roja */}
    <path d="M285 640 Q285 400 540 390 Q795 400 795 640 Z" fill="#c22a2a" />
    <path d="M285 640 Q540 600 795 640 L860 690 Q540 640 230 690 Z" fill="#9a1e1e" />
    <circle cx={540} cy={400} r={16} fill="#9a1e1e" />
  </Frame>);
};

// la hoja de reglas de don Aurelio (página de cuaderno, esfero azul). upto = hasta qué regla se ve; hi = regla resaltada;
// wet = mojada (se corre la tinta); back = el respaldo con la regla 5 que apareció con el agua
const CF_NOTE: [number, string][] = [[0, 'REGLAS DE LA COSECHA'], [0, '(para dormir en el campamento)'], [1, '1. Si oye un solo pie en el techo,'], [1, '    apague la luz.'],
  [2, '2. Nadie sale antes de que'], [2, '    cante el gallo.'], [3, '3. Si la voz es de alguien conocido,'], [3, '    cuéntele los pies.'], [4, '4. Ella no cruza el agua.']];
export const CafeSheet: React.FC<{t: number; upto?: number; hi?: number; wet?: number; back?: number; shake?: number; dark?: boolean}> = ({t, upto = 2, hi = 0, wet = 0, back = 0, shake = 0, dark = true}) => {
  const sx = shake * Math.sin(t * 41) * 5; const shown = CF_NOTE.filter(([r]) => r <= upto); const w = clamp(wet);
  const h = 260 + shown.length * 70 + 140;
  return (<Frame bg="#0b0c10">
    <rect width={FW} height={FH} fill={dark ? '#3a2a1c' : '#6a4a2e'} />{[...Array(14)].map((_, i) => <rect key={i} x={i * 80} y={0} width={74} height={FH} fill={i % 2 ? '#40301f' : '#36271a'} />)}
    {back <= 0 ? <g transform={`translate(${sx},0) rotate(-2 540 800)`}>
      <rect x={90} y={300} width={900} height={h} fill={w > 0 ? '#d8d3bf' : '#f3eedf'} />
      {[...Array(Math.floor(h / 70))].map((_, i) => <path key={i} d={`M90 ${380 + i * 70} H990`} stroke="#9fb8d8" strokeWidth={3} opacity={0.6} />)}
      <path d="M170 300 V${300 + h}" stroke="#e08a8a" strokeWidth={4} />
      <rect x={380} y={276} width={320} height={52} fill="#e8e0a8" opacity={0.8} />
      {shown.map(([r, l], i) => { const on = hi > 0 && r === hi; const y = 400 + i * 70 + (i > 1 ? 30 : 0);
        return (<g key={i}>{on && <rect x={130} y={y - 48} width={820} height={62} fill="#ffe14a" opacity={0.65} />}
          <text x={r === 0 ? 540 : 140} y={y} textAnchor={r === 0 ? 'middle' : 'start'} fontFamily={F} fontStyle="italic" fontWeight={r === 0 && i === 0 ? 900 : 700}
            fontSize={r === 0 ? (i === 0 ? 50 : 32) : 38} fill="#1d2a6b" opacity={(hi > 0 && !on && r > 0 ? 0.5 : 1) * (1 - 0.4 * w)} style={{filter: w > 0 ? `blur(${2 * w}px)` : undefined}}>{l}</text></g>); })}
      <text x={950} y={300 + h - 40} textAnchor="end" fontFamily={F} fontStyle="italic" fontWeight={700} fontSize={30} fill="#1d2a6b">— Aurelio, mayordomo</text>
      {w > 0 && [...Array(7)].map((_, i) => <ellipse key={i} cx={200 + (i * 137) % 700} cy={420 + (i * 211) % (h - 100)} rx={60 + i * 8} ry={40 + i * 6} fill="#8a7a5a" opacity={0.18 * w} />)}
    </g>
      : <g transform={`translate(${sx},0) rotate(2 540 800)`}>
      <rect x={90} y={360} width={900} height={760} fill="#cfc9b2" />
      {[...Array(10)].map((_, i) => <path key={i} d={`M90 ${440 + i * 70} H990`} stroke="#9fb8d8" strokeWidth={3} opacity={0.4} />)}
      {[...Array(8)].map((_, i) => <ellipse key={i} cx={200 + (i * 137) % 700} cy={450 + (i * 211) % 600} rx={70 + i * 8} ry={44 + i * 6} fill="#8a7a5a" opacity={0.2} />)}
      {/* lo que apareció con el agua */}
      <g opacity={clamp(back)}>
        <text x={540} y={700} textAnchor="middle" fontFamily={F} fontStyle="italic" fontWeight={900} fontSize={60} fill="#a01818">5. En esta finca</text>
        <text x={540} y={800} textAnchor="middle" fontFamily={F} fontStyle="italic" fontWeight={900} fontSize={60} fill="#a01818">no hay gallo.</text>
        <path d="M250 850 Q540 880 830 850" stroke="#a01818" strokeWidth={8} fill="none" />
        <text x={540} y={960} textAnchor="middle" fontFamily={F} fontStyle="italic" fontWeight={700} fontSize={34} fill="#5a1010">(se lo comió ella en el 96)</text>
      </g>
    </g>}
  </Frame>);
};

// el barro del cafetal de cerca: la linterna de Wilmer prendida, su bota, huellas de un solo pie (enormes).
// boots = las dos botas de don Aurelio alumbradas por tu celular (cuenta los pies); machete = el machete caído; dawn = de día
export const Barro: React.FC<{t: number; boots?: number; lamp?: boolean; machete?: boolean; prints?: number; phone?: number; dawn?: boolean}> = ({t, boots = 0, lamp = true, machete = false, prints = 1, phone = 0, dawn = false}) => (<Frame bg="#050605">
  <defs><radialGradient id="baL" cx="0.62" cy="0.55" r="0.5"><stop offset="0" stopColor="#fff0c0" stopOpacity="0.55" /><stop offset="1" stopColor="#fff0c0" stopOpacity="0" /></radialGradient>
    <radialGradient id="baP" cx="0.5" cy="0.62" r="0.45"><stop offset="0" stopColor="#d8e8ff" stopOpacity="0.55" /><stop offset="1" stopColor="#d8e8ff" stopOpacity="0" /></radialGradient></defs>
  <rect width={FW} height={FH} fill={dawn ? '#6a5236' : '#20170e'} />
  {[...Array(30)].map((_, i) => <ellipse key={i} cx={(i * 197) % 1080} cy={300 + (i * 131) % 1600} rx={40 + (i % 5) * 20} ry={10 + (i % 3) * 6} fill={dawn ? '#5a4228' : '#17100a'} />)}
  {[...Array(12)].map((_, i) => <ellipse key={'l' + i} cx={(i * 263) % 1080} cy={(i * 157) % 1920} rx={40} ry={16} fill={dawn ? '#3d6e34' : '#0e2214'} transform={`rotate(${i * 40} ${(i * 263) % 1080} ${(i * 157) % 1920})`} />)}
  {/* hojas de cafeto arriba */}
  {[0, 1, 2, 3, 4].map(i => <ellipse key={'c' + i} cx={i * 260} cy={60} rx={220} ry={160} fill={dawn ? '#2f5a2a' : '#06100a'} />)}
  {prints > 0 && [...Array(6)].map((_, i) => <g key={i} transform={`translate(${280 + (i % 2) * 120 + i * 40},${1820 - i * 230}) rotate(-14) scale(${1.2 - i * 0.1})`} opacity={clamp(prints)}>
    <path d="M-40 60 Q-50 -40 0 -90 Q50 -40 40 60 Q0 90 -40 60 Z" fill="#0c0805" />{[-30, -10, 10, 30].map(k => <path key={k} d={`M${k} -88 l${k * 0.4} -40`} stroke="#0c0805" strokeWidth={12} strokeLinecap="round" />)}</g>)}
  {lamp && <g><rect width={FW} height={FH} fill="url(#baL)" />
    <g transform="translate(700,1060) rotate(20)"><rect x={-80} y={-26} width={160} height={52} rx={12} fill="#1e1e1e" /><rect x={70} y={-36} width={30} height={72} rx={8} fill="#2e2e2e" /><ellipse cx={102} cy={0} rx={10} ry={32} fill="#fff8d8" /></g>
    <path d="M800 1000 L1080 860 L1080 1300 Z" fill="#fff4c8" opacity={0.15} />
    {/* la bota pantanera */}
    <g transform="translate(330,1180) rotate(-70)"><path d="M0 0 L0 -260 L100 -260 L100 -60 L210 -40 Q240 0 200 30 L0 30 Z" fill="#141414" /><path d="M0 -250 H100" stroke="#c2a23a" strokeWidth={16} /></g></g>}
  {machete && <g transform="translate(540,1420) rotate(-24)"><path d="M-260 -14 L200 -30 Q260 -20 270 0 Q200 20 -260 14 Z" fill="#c8ccd0" /><path d="M-260 -14 L200 -30" stroke="#f2f4f6" strokeWidth={6} />
    <rect x={-400} y={-18} width={150} height={36} rx={10} fill="#3a2214" />{[0, 1, 2].map(i => <circle key={i} cx={-370 + i * 40} cy={0} r={6} fill="#c9a24a" />)}</g>}
  {boots > 0 && <g opacity={clamp(boots)}><rect width={FW} height={FH} fill="url(#baP)" />
    {[-1, 1].map(d => <g key={d} transform={`translate(${540 + d * 130},1380)`}><path d="M-60 -700 L-60 -40 L80 -40 Q140 -30 140 10 L-70 10 Z" fill="#101010" />
      <path d="M-60 -660 H60" stroke="#c2a23a" strokeWidth={14} /><rect x={-60} y={-760} width={120} height={70} fill="#3a3226" />
      <ellipse cx={20} cy={20} rx={150} ry={20} fill="#000" opacity={0.4} /></g>)}
    <path d="M330 1160 L340 640" stroke="#c9c9c0" strokeWidth={14} /></g>}
  {phone > 0 && boots === 0 && <rect width={FW} height={FH} fill="url(#baP)" opacity={phone} />}
</Frame>);

// el tanque del beneficiadero de noche: agua oscura, tú con el agua al cuello, ella en el borde saltando en un pie; gallo = silueta del gallo en el poste
export const Tanque: React.FC<{t: number; pata?: number; you?: boolean; gallo?: number; empty?: boolean; dawn?: boolean; out?: number}> = ({t, pata = 0, you = true, gallo = 0, empty = false, dawn = false, out = 0}) => {
  const wv = (y: number, a: number, p: number) => `M0 ${y} ${[...Array(12)].map((_, i) => `Q${i * 90 + 45} ${y + Math.sin(t * 2 + i + p) * a} ${(i + 1) * 90} ${y}`).join(' ')}`;
  return (<Frame bg={dawn ? '#9fb3c4' : '#04070e'}>
    <defs><radialGradient id="tqM" cx="0.75" cy="0.15" r="0.6"><stop offset="0" stopColor="#dfe8ff" stopOpacity="0.35" /><stop offset="1" stopColor="#dfe8ff" stopOpacity="0" /></radialGradient></defs>
    <rect width={FW} height={FH} fill="url(#tqM)" />
    {[0, 1, 2, 3, 4].map(i => <ellipse key={i} cx={i * 260} cy={760} rx={220} ry={190} fill={dawn ? '#3d6a32' : '#06100a'} />)}
    {/* poste con el «gallo» */}
    <rect x={850} y={500} width={26} height={420} fill={dawn ? '#5a4a3a' : '#0c0a08'} />
    {gallo > 0 && <g opacity={clamp(gallo)} transform="translate(864,500)"><path d="M-60 0 Q-70 -60 -20 -80 Q-10 -130 20 -120 Q40 -110 36 -90 L56 -84 L38 -76 Q60 -40 30 0 Z" fill="#000" />
      <path d="M-60 -10 Q-110 -60 -90 -110 Q-70 -70 -50 -40 Z" fill="#000" /><path d="M14 -124 l6 -20 l8 16 l8 -14 l4 18" fill="#000" /><circle cx={22} cy={-100} r={4} fill="#ffd23a" opacity={0.8} /></g>}
    {/* paredes de concreto del tanque */}
    <path d="M0 900 L1080 900 L1080 980 L0 980 Z" fill={dawn ? '#a8a49a' : '#3a3e44'} /><path d="M0 980 L1080 980 L1080 1010 L0 1010 Z" fill={dawn ? '#7a766c' : '#22262c'} />
    <rect y={1010} width={FW} height={910} fill={dawn ? '#4a5a5a' : '#0a1420'} />
    {[0, 1, 2, 3, 4].map(i => <path key={i} d={wv(1060 + i * 170, 8 + i * 3, i)} stroke={dawn ? '#6a7a7a' : '#1a2a3e'} strokeWidth={6} fill="none" />)}
    {/* tú en el agua */}
    {you && !empty && <g transform={`translate(400,${1170 - 200 * clamp(out)})`}>
      <ellipse cx={0} cy={60} rx={160} ry={30} fill={dawn ? '#5a6a6a' : '#132236'} />
      <ellipse cx={0} cy={-60} rx={92} ry={108} fill="#cc9169" />
      <path d="M-92 -70 Q-96 -170 0 -172 Q96 -170 92 -70 Q60 -120 0 -116 Q-60 -120 -92 -70 Z" fill="#241712" />
      {[-34, 34].map(ex => <g key={ex}><ellipse cx={ex} cy={-60} rx={18} ry={14} fill="#f4efe6" /><circle cx={ex + 6} cy={-60} r={7} fill="#160c06" /></g>)}
      <ellipse cx={0} cy={-6} rx={14} ry={10 + 3 * Math.sin(t * 30)} fill="#3a1414" />
      <path d={wv(20, 4, 3).replace('M0', 'M-160')} stroke="none" />
      <rect x={-160} y={20} width={320} height={60} fill={dawn ? '#4a5a5a' : '#0a1420'} opacity={0.85} /></g>}
    {/* ella en el borde */}
    {pata > 0 && <Pata t={t} x={790} y={975} s={0.52} hop={1} eyes={1} op={clamp(pata)} />}
  </Frame>);
};

// ================= «Las reglas del Sombrerón» (10-dic) =================
// El Sombrerón de cuerpo entero (origen en los pies, ~1500 de alto): ruana negra larga, botas, sombrero negro de ala enorme;
// debajo del ala solo dos brasas rojas. hat = con sombrero; lean = se agacha hacia ti (de frente: baja y crece); grin = sonrisa bajo el ala;
// reach = estira la mano de dedos largos; rim = borde de luz de luna; abuela = la cosa con la levantadora rosada de la abuela
export const Sombreron: React.FC<{t: number; x: number; y: number; s?: number; hat?: boolean; lean?: number; grin?: number; reach?: number; eyes?: number; op?: number; rim?: string; flip?: boolean}> =
  ({t, x, y, s = 1, hat = true, lean = 0, grin = 0, reach = 0, eyes = 1, op = 1, rim = '#5a6a96', flip = false}) => {
  const l = clamp(lean); const sw = Math.sin(t * 0.9) * 6; const ey = clamp(eyes);
  const body = '#07070b', ru = '#0e0f16', ru2 = '#14151e';
  return (<g transform={`translate(${x},${y}) scale(${(flip ? -1 : 1) * s},${s})`} opacity={op}>
    <ellipse cx={0} cy={6} rx={170} ry={22} fill="#000" opacity={0.45} />
    {/* piernas y botas */}
    <path d="M-70 -560 L-80 -20 M70 -560 L80 -20" stroke={body} strokeWidth={60} strokeLinecap="round" />
    <path d="M-130 -10 Q-130 -60 -80 -60 L-40 -60 L-36 0 Z M130 -10 Q130 -60 80 -60 L40 -60 L36 0 Z" fill="#050505" />
    {/* torso: se dobla hacia ti */}
    <g transform={`translate(${sw * 0.3},${l * 330}) translate(0,-560) scale(${1 + 0.35 * l}) translate(0,560)`}>
      {/* ruana larga en triángulo con flecos */}
      <path d="M-120 -1150 Q-330 -900 -380 -560 L380 -560 Q330 -900 120 -1150 Q0 -1190 -120 -1150 Z" fill={ru} />
      {[0, 1, 2].map(i => <path key={i} d={`M${-300 + i * 22} ${-640 - i * 70} Q0 ${-600 - i * 70} ${300 - i * 22} ${-640 - i * 70}`} stroke={ru2} strokeWidth={14} fill="none" />)}
      {[...Array(19)].map((_, i) => <path key={'f' + i} d={`M${-370 + i * 41} -562 l${Math.sin(t * 2 + i) * 4} 40`} stroke={ru} strokeWidth={8} />)}
      <path d="M-120 -1150 Q-330 -900 -380 -560 M120 -1150 Q330 -900 380 -560" stroke={rim} strokeWidth={6} fill="none" opacity={0.7} />
      {/* brazo que se estira (mano gris de dedos largos) */}
      {reach > 0 && <g><path d={`M260 -800 Q${330 + 80 * reach} ${-700 + 120 * reach} ${300 + 60 * reach} ${-560 + 260 * reach}`} stroke={body} strokeWidth={44} fill="none" strokeLinecap="round" />
        {[-2, -1, 0, 1, 2].map(k => <path key={k} d={`M${300 + 60 * reach} ${-560 + 260 * reach} q${k * 12} 50 ${k * 22} ${110 + (k === 0 ? 40 : 0)}`} stroke="#8a8e94" strokeWidth={13} fill="none" strokeLinecap="round" />)}</g>}
      {/* cuello y cabeza en sombra */}
      <rect x={-34} y={-1210} width={68} height={80} fill={body} />
      <ellipse cx={0} cy={-1290} rx={78} ry={96} fill={body} />
      {/* brasas rojas */}
      {ey > 0 && [-1, 1].map(d => <g key={d} opacity={ey * (0.85 + 0.15 * Math.sin(t * 7 + d))}><circle cx={d * 30} cy={-1290} r={34} fill="#ff2a1a" opacity={0.22} />
        <ellipse cx={d * 30} cy={-1290} rx={13} ry={9} fill="#ff4a2a" /><circle cx={d * 30} cy={-1290} r={4} fill="#fff0c0" /></g>)}
      {grin > 0 && <g opacity={clamp(grin)}><path d="M-56 -1236 Q0 -1200 56 -1236" stroke="#e9e0c4" strokeWidth={10} fill="none" />
        {[...Array(7)].map((_, i) => <path key={i} d={`M${-48 + i * 16} -1230 l0 10`} stroke="#0a0a0a" strokeWidth={3} />)}</g>}
      {/* sombrero: copa y ala enorme */}
      {hat && <g><ellipse cx={0} cy={-1352} rx={340} ry={58} fill="#050507" /><path d="M-340 -1352 Q0 -1300 340 -1352" stroke={rim} strokeWidth={5} fill="none" opacity={0.6} />
        <path d="M-130 -1356 Q-140 -1520 -100 -1560 Q0 -1590 100 -1560 Q140 -1520 130 -1356 Z" fill="#08080c" />
        <path d="M-130 -1400 Q0 -1380 130 -1400 L132 -1370 Q0 -1350 -132 -1370 Z" fill="#2a0a0a" />
        <path d="M-100 -1560 Q0 -1590 100 -1560" stroke={rim} strokeWidth={4} fill="none" opacity={0.5} /></g>}
    </g>
  </g>);
};

// la cara del Sombrerón en primer plano (para los sustos): ala negra arriba que tapa la luz, cara gris y chupada, cuencas negras con brasas,
// sonrisa de oreja a oreja. scream = abre la boca; hat = con el sombrero; abuela = con el pelo canoso y la levantadora rosada de la abuela (c03)
export const SombreFace: React.FC<{t: number; scream?: number; hat?: boolean; abuela?: boolean; bg?: string; smile?: number}> = ({t, scream = 0, hat = true, abuela = false, bg = '#030305', smile = 1}) => {
  const m = clamp(scream); const jerk = Math.sin(t * 3.1) > 0.9 ? 7 : 0; const sm = clamp(smile);
  return (<Frame bg={bg}>
    <defs><radialGradient id="sfL" cx="0.5" cy="0.62" r="0.6"><stop offset="0" stopColor="#8a2a1a" stopOpacity="0.35" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
      <linearGradient id="sfS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0.92" /><stop offset="1" stopColor="#000" stopOpacity="0" /></linearGradient></defs>
    <rect width={FW} height={FH} fill="url(#sfL)" />
    <g transform={`translate(0,-60) rotate(${jerk - 3} 540 900)`}>
      {/* ruana negra o levantadora rosada */}
      <path d="M20 1920 Q60 1500 300 1430 Q540 1380 780 1430 Q1020 1500 1060 1920 Z" fill={abuela ? '#d98aa6' : '#0c0d12'} />
      {abuela && <g><path d="M330 1440 L540 1700 L750 1440" stroke="#f2c6d6" strokeWidth={40} fill="none" />{[...Array(14)].map((_, i) => <circle key={i} cx={120 + (i * 137) % 840} cy={1580 + (i * 71) % 300} r={14} fill="#f6d9e4" />)}</g>}
      <path d="M455 1160 L445 1460 Q540 1500 635 1460 L625 1160 Z" fill="#6e737c" />
      {/* cara larga y chupada */}
      <path d="M310 760 Q300 470 540 450 Q780 470 770 760 Q775 1100 690 1300 Q620 1440 540 1440 Q460 1440 390 1300 Q305 1100 310 760 Z" fill="#8c9199" />
      <path d="M660 480 Q780 560 770 780 Q775 1100 690 1300 Q620 1440 540 1440 Q700 1230 705 820 Q705 580 660 480 Z" fill="#6c7179" opacity={0.85} />
      {/* pómulos hundidos y venas */}
      <path d="M350 1000 Q400 1080 380 1180 M730 1000 Q680 1080 700 1180" stroke="#5e636b" strokeWidth={14} fill="none" opacity={0.7} />
      <path d="M380 640 l40 30 l-14 40 M700 650 l-36 26 l20 46" stroke="#5a5f66" strokeWidth={5} fill="none" />
      {/* cuencas negras con brasas */}
      {[[412, 6], [668, -6]].map(([cx, rt]) => <g key={cx} transform={`rotate(${rt} ${cx} 800)`}>
        <ellipse cx={cx} cy={800} rx={96 + 8 * m} ry={82 + 10 * m} fill="#050506" />
        <circle cx={cx} cy={806} r={44} fill="#ff2a1a" opacity={0.25 + 0.1 * Math.sin(t * 8)} />
        <ellipse cx={cx + Math.sin(t * 1.5) * 5} cy={806} rx={20 - 6 * m} ry={14 - 4 * m} fill="#ff4a26" /><circle cx={cx + Math.sin(t * 1.5) * 5} cy={806} r={6} fill="#fff2c8" /></g>)}
      <path d="M528 880 L500 1010 Q540 1030 580 1010 L552 880" stroke="#5e636b" strokeWidth={9} fill="none" />
      {/* boca */}
      {m > 0.08 ? <g><path d={`M${300 - 40 * m} 1110 Q540 ${1050 - 40 * m} ${780 + 40 * m} 1110 Q720 ${1220 + 260 * m} 540 ${1250 + 300 * m} Q360 ${1220 + 260 * m} ${300 - 40 * m} 1110 Z`} fill="#0b0202" />
          <path d={`M400 ${1190 + 200 * m} Q540 ${1140 + 180 * m} 680 ${1190 + 200 * m}`} stroke="#5a0a10" strokeWidth={30} fill="none" opacity={0.8} />
          {[...Array(14)].map((_, i) => <path key={i} d={`M${308 + i * 34} ${1108 - Math.sin(i / 13 * 3.14) * (50 + 40 * m)} l16 ${48 + 44 * m * (i % 3 === 1 ? 1.4 : 1)} l16 ${-48 - 44 * m * (i % 3 === 1 ? 1.4 : 1)}`} fill="#efe6c8" />)}
          {[...Array(11)].map((_, i) => <path key={'b' + i} d={`M${352 + i * 34} ${1240 + 280 * m - Math.sin(i / 10 * 3.14) * 40} l16 ${-42 - 30 * m} l16 ${42 + 30 * m}`} fill="#ddd2b0" />)}</g>
        : <g><path d={`M${330 - 50 * sm} 1100 Q540 ${1180 + 70 * sm} ${750 + 50 * sm} 1100 Q540 ${1150 + 20 * sm} ${330 - 50 * sm} 1100 Z`} fill="#140404" />
            {[...Array(16)].map((_, i) => <path key={i} d={`M${300 + i * 30} ${1112 + Math.sin(i / 15 * 3.14) * (40 + 40 * sm)} l13 20 l13 -20`} fill="#e6dcc0" />)}
            <path d={`M${330 - 50 * sm} 1100 l-30 -36 M${750 + 50 * sm} 1100 l30 -36`} stroke="#3a0e0e" strokeWidth={8} /></g>}
      {/* pelo canoso de la abuela (cuando la cosa está debajo del sombrero de ella) */}
      {abuela && <path d="M300 820 Q270 560 340 520 Q300 700 330 900 Z M780 820 Q810 560 740 520 Q780 700 750 900 Z" fill="#d8d4cc" />}
      {/* sombra del ala y el sombrero */}
      {hat && <g><path d="M0 480 L1080 480 L1080 900 L0 900 Z" fill="url(#sfS)" />
        <ellipse cx={540} cy={470} rx={760} ry={130} fill="#050507" /><path d="M-220 470 Q540 600 1300 470" stroke="#3a4766" strokeWidth={8} fill="none" opacity={0.6} />
        <path d="M250 470 Q240 130 330 60 Q540 -10 750 60 Q840 130 830 470 Z" fill="#08080c" />
        <path d="M250 380 Q540 420 830 380 L830 450 Q540 490 250 450 Z" fill="#2a0a0a" /></g>}
    </g>
  </Frame>);
};

// los perros del Sombrerón: cara de mastín negro con ojos rojos y la cadena al cuello. snarl = enseña los dientes (susto)
export const PerroFace: React.FC<{t: number; snarl?: number; bg?: string}> = ({t, snarl = 0, bg = '#040304'}) => {
  const m = clamp(snarl); const jerk = Math.sin(t * 5) > 0.85 ? 8 : 0;
  return (<Frame bg={bg}>
    <defs><radialGradient id="pfR" cx="0.5" cy="0.5" r="0.6"><stop offset="0" stopColor="#5a1010" stopOpacity="0.4" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient></defs>
    <rect width={FW} height={FH} fill="url(#pfR)" />
    <g transform={`translate(${jerk},0)`}>
      {/* cuello con cadena */}
      <path d="M140 1920 Q160 1440 540 1380 Q920 1440 940 1920 Z" fill="#0d0c0e" />
      {[...Array(9)].map((_, i) => <ellipse key={i} cx={240 + i * 75} cy={1500 + Math.sin(i / 8 * 3.14) * 50} rx={36} ry={22} fill="none" stroke="#8a8c90" strokeWidth={12} transform={`rotate(${i % 2 ? 60 : 0} ${240 + i * 75} ${1500 + Math.sin(i / 8 * 3.14) * 50})`} />)}
      {/* orejas caídas */}
      <path d="M220 560 Q100 640 140 900 Q220 860 300 720 Z M860 560 Q980 640 940 900 Q860 860 780 720 Z" fill="#111013" />
      {/* cabeza ancha con arrugas */}
      <path d="M220 700 Q220 420 540 400 Q860 420 860 700 Q900 1000 780 1200 Q680 1380 540 1380 Q400 1380 300 1200 Q180 1000 220 700 Z" fill="#17161a" />
      {[0, 1, 2].map(i => <path key={i} d={`M400 ${560 + i * 34} Q540 ${530 + i * 34} 680 ${560 + i * 34}`} stroke="#252429" strokeWidth={12} fill="none" />)}
      <path d="M540 520 L540 760" stroke="#252429" strokeWidth={10} />
      {/* ojos rojos */}
      {[400, 680].map((cx, i) => <g key={cx}><ellipse cx={cx} cy={760} rx={64} ry={44} fill="#050405" /><circle cx={cx} cy={760} r={58} fill="#ff2010" opacity={0.2} />
        <ellipse cx={cx} cy={760} rx={36} ry={24 + 4 * m} fill="#e01a10" /><ellipse cx={cx} cy={760} rx={7} ry={22} fill="#120000" /><circle cx={cx + 12} cy={750} r={6} fill="#ffd0c0" />
        <path d={`M${cx - 70} ${700 + (i ? -1 : 1) * 10 * m} L${cx + 70} ${700 + (i ? 1 : -1) * 16 * m}`} stroke="#252429" strokeWidth={18} strokeLinecap="round" /></g>)}
      {/* hocico */}
      <path d="M380 900 Q540 860 700 900 Q760 1060 700 1160 Q540 1220 380 1160 Q320 1060 380 900 Z" fill="#1f1e23" />
      <path d="M470 900 Q540 870 610 900 Q600 960 540 970 Q480 960 470 900 Z" fill="#050505" /><ellipse cx={520} cy={915} rx={10} ry={7} fill="#3a3a40" />
      {/* boca: labios que se recogen y dientes */}
      <path d={`M${380 - 30 * m} ${1100 - 40 * m} Q540 ${1180 - 60 * m} ${700 + 30 * m} ${1100 - 40 * m} Q700 ${1210 + 140 * m} 540 ${1250 + 160 * m} Q380 ${1210 + 140 * m} ${380 - 30 * m} ${1100 - 40 * m} Z`} fill="#0c0303" />
      {m > 0.1 && <g><path d={`M${380 - 30 * m} ${1100 - 40 * m} Q540 ${1060 - 60 * m} ${700 + 30 * m} ${1100 - 40 * m}`} stroke="#8a2a3a" strokeWidth={26} fill="none" />
        {[...Array(10)].map((_, i) => <path key={i} d={`M${380 + i * 34} ${1090 - 60 * m + Math.sin(i / 9 * 3.14) * -20} l14 ${40 + 50 * m * (i === 1 || i === 8 ? 1.8 : 1)} l14 ${-40 - 50 * m * (i === 1 || i === 8 ? 1.8 : 1)}`} fill="#efe8d0" />)}
        {[...Array(8)].map((_, i) => <path key={'b' + i} d={`M${410 + i * 34} ${1230 + 140 * m} l14 ${-34 - 30 * m} l14 ${34 + 30 * m}`} fill="#ddd4b8" />)}
        {[0, 1, 2].map(i => <path key={'d' + i} d={`M${430 + i * 110} ${1240 + 150 * m} q${Math.sin(t * 3 + i) * 10} ${80 + 40 * i} 0 ${160 + 60 * i}`} stroke="#cfd8e0" strokeWidth={6} fill="none" opacity={0.6} />)}</g>}
    </g>
  </Frame>);
};

// tu abuela (primer plano): canosa con moño y malla, gafas redondas, levantadora rosada de flores, lunar.
// sleep = roncando; cosa = la que la imita (ojos negros, sonrisa larga); hat = con el sombrero negro encima (ojos en blanco, quieta);
// talk; cry = llora (final); cup = taza de chocolate humeando
export const Abuela: React.FC<{t: number; talk?: number; sleep?: boolean; cosa?: boolean; hat?: boolean; cry?: boolean; cup?: number; bg?: string; light?: string}> =
  ({t, talk = 0, sleep = false, cosa = false, hat = false, cry = false, cup = 0, bg = '#120e12', light = '#ffcf8a'}) => {
  const sk = cosa ? '#a3a79b' : hat ? '#b9b2ad' : '#d9a988', sh = cosa ? '#82877b' : hat ? '#9a928c' : '#bf8c6c';
  const bl = cosa || hat ? 0 : sleep ? 1 : blinkAt(t, 6); const mo = clamp(talk + (sleep ? 0.25 + 0.15 * Math.sin(t * 2) : 0));
  const tr = cry ? Math.sin(t * 23) * 2 : 0; const hair = cosa ? '#8e8c85' : '#e4e0d8';
  return (<Frame bg={bg}>
    <defs><radialGradient id="abL" cx="0.4" cy="0.35" r="0.85"><stop offset="0" stopColor={light} stopOpacity="0.3" /><stop offset="1" stopColor={light} stopOpacity="0" /></radialGradient></defs>
    <rect width={FW} height={FH} fill="url(#abL)" />
    <g transform={`translate(${tr},0)`}>
      {/* levantadora rosada con flores y solapas */}
      <path d="M30 1920 Q70 1530 300 1450 Q540 1400 780 1450 Q1010 1530 1050 1920 Z" fill={cosa ? '#8a6a76' : '#e08fae'} />
      {[...Array(18)].map((_, i) => <g key={i} transform={`translate(${110 + (i * 151) % 860},${1560 + (i * 83) % 320})`}>{[0, 72, 144, 216, 288].map(a => <ellipse key={a} cx={0} cy={-12} rx={8} ry={13} fill={cosa ? '#a68a96' : '#f7d6e3'} transform={`rotate(${a})`} />)}<circle r={6} fill="#f2c94c" /></g>)}
      <path d="M330 1450 L540 1760 L750 1450" stroke={cosa ? '#9a7a86' : '#f4c2d4'} strokeWidth={50} fill="none" />
      <path d="M445 1170 L435 1470 Q540 1520 645 1470 L635 1170 Z" fill={sh} />
      <ellipse cx={282} cy={870} rx={38} ry={62} fill={sh} /><ellipse cx={798} cy={870} rx={38} ry={62} fill={sh} />
      <circle cx={282} cy={935} r={12} fill="#e8c860" /><circle cx={798} cy={935} r={12} fill="#e8c860" />
      <path d="M295 720 Q295 470 540 465 Q785 470 785 720 Q785 1010 700 1140 Q620 1230 540 1230 Q460 1230 380 1140 Q295 1010 295 720 Z" fill={sk} />
      <path d="M650 480 Q785 540 785 730 Q785 1010 700 1140 Q620 1230 540 1230 Q690 1060 700 760 Q700 580 650 480 Z" fill={sh} opacity={0.6} />
      {[0, 1, 2].map(i => <path key={i} d={`M410 ${600 + i * 24} Q540 ${588 + i * 24} 670 ${600 + i * 24}`} stroke={sh} strokeWidth={5} fill="none" />)}
      <path d="M330 940 q-6 70 30 120 M750 940 q6 70 -30 120 M440 1000 q-20 40 0 80 M640 1000 q20 40 0 80" stroke={sh} strokeWidth={6} fill="none" />
      <circle cx={640} cy={990} r={9} fill="#5a3a2a" />
      {!cosa && !hat && <g><ellipse cx={400} cy={960} rx={46} ry={22} fill="#e07a7a" opacity={0.25} /><ellipse cx={680} cy={960} rx={46} ry={22} fill="#e07a7a" opacity={0.25} /></g>}
      {/* pelo canoso con moño y malla */}
      <path d="M285 770 Q255 520 380 455 Q540 390 700 455 Q825 520 795 770 Q785 630 720 570 Q640 520 540 560 Q440 520 360 570 Q295 630 285 770 Z" fill={hair} />
      <circle cx={540} cy={415} r={96} fill={hair} />{[...Array(7)].map((_, i) => <path key={i} d={`M${450 + i * 30} 330 Q${460 + i * 28} 420 ${450 + i * 30} 505`} stroke="#9a968e" strokeWidth={2} fill="none" />)}
      <path d="M450 410 H630 M455 450 H625 M465 370 H615" stroke="#9a968e" strokeWidth={2} />
      <path d={`M345 ${cry ? 712 : 740} Q405 ${cry ? 694 : 724} 465 ${cry ? 706 : 736} M615 ${cry ? 706 : 736} Q675 ${cry ? 694 : 724} 735 ${cry ? 712 : 740}`} stroke="#b9b2a6" strokeWidth={12} strokeLinecap="round" fill="none" />
      {/* ojos */}
      {[405, 675].map(cx => cosa
        ? <g key={cx}><ellipse cx={cx} cy={830} rx={58} ry={50} fill="#030303" /><circle cx={cx + Math.sin(t * 2) * 5} cy={828} r={5} fill="#f4f4f4" /></g>
        : hat ? <g key={cx}><ellipse cx={cx} cy={830} rx={42} ry={28} fill="#eae6de" /><circle cx={cx} cy={836} r={3} fill="#555" /></g>
        : sleep ? <path key={cx} d={`M${cx - 40} 828 q40 20 80 0`} stroke="#5a3a26" strokeWidth={7} fill="none" strokeLinecap="round" />
        : <g key={cx}><ellipse cx={cx} cy={830} rx={40} ry={(cry ? 22 : 26) * (1 - bl) + 2} fill="#f2ece0" />
            {bl < 0.5 && <><circle cx={cx} cy={832} r={17} fill="#4a3220" /><circle cx={cx} cy={832} r={8} fill="#120a05" /><circle cx={cx + 6} cy={826} r={4} fill="#fff" /></>}</g>)}
      {cry && [405, 675].map((cx, i) => <path key={cx} d={`M${cx + 10} 860 q-8 ${60 + 30 * ((t * 0.7 + i * 0.4) % 1)} 4 ${110 + 60 * ((t * 0.7 + i * 0.4) % 1)}`} stroke="#bfe3ff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.85} />)}
      {/* gafas redondas */}
      {!hat && <g fill="none" stroke={cosa ? '#5a5a54' : '#c9a24a'} strokeWidth={8}><circle cx={405} cy={830} r={72} /><circle cx={675} cy={830} r={72} /><path d="M477 820 Q540 800 603 820 M333 815 L290 800 M747 815 L790 800" /></g>}
      <path d="M540 855 Q515 950 495 975 Q540 1000 585 975" stroke={sh} strokeWidth={8} fill="none" strokeLinecap="round" />
      {/* boca */}
      {cosa ? <g><path d="M300 1050 Q540 1180 780 1050 Q540 1120 300 1050 Z" fill="#150606" />
            {[...Array(15)].map((_, i) => <rect key={i} x={330 + i * 28} y={1062 + Math.sin(i / 14 * 3.14) * 32} width={22} height={24} rx={3} fill="#ddd3b8" />)}</g>
        : (mo > 0.05 || cry) ? <ellipse cx={540} cy={1075} rx={50 + 10 * mo} ry={12 + 42 * Math.max(mo, cry ? 0.35 : 0)} fill="#3a1414" />
        : hat ? <path d="M480 1078 L600 1078" stroke="#6a4a48" strokeWidth={8} strokeLinecap="round" />
        : <path d="M470 1075 Q540 1100 610 1075" stroke="#8a3c3a" strokeWidth={10} fill="none" strokeLinecap="round" />}
      {sleep && <text x={830} y={560} fontFamily={F} fontWeight={900} fontSize={70 + 10 * Math.sin(t * 2)} fill="#cfd8ff" opacity={0.5 + 0.3 * Math.sin(t * 2)}>z</text>}
      {/* el sombrero negro encima de ella */}
      {hat && <g><path d="M0 560 L1080 560 L1080 900 L0 900 Z" fill="#000" opacity={0.45} />
        <ellipse cx={540} cy={560} rx={720} ry={120} fill="#050507" /><path d="M260 560 Q250 220 340 150 Q540 90 740 150 Q830 220 820 560 Z" fill="#08080c" />
        <path d="M260 470 Q540 510 820 470 L820 540 Q540 580 260 540 Z" fill="#2a0a0a" /></g>}
      {/* taza de chocolate */}
      {cup > 0 && <g opacity={clamp(cup)} transform={`translate(${cry ? Math.sin(t * 30) * 4 : 0},0)`}>
        <path d="M380 1600 L700 1600 L670 1860 Q540 1900 410 1860 Z" fill="#f2efe8" /><ellipse cx={540} cy={1600} rx={160} ry={34} fill="#5a2e1a" />
        <path d="M700 1650 q80 10 60 90 q-20 50 -80 40" stroke="#f2efe8" strokeWidth={22} fill="none" />
        <path d="M420 1700 Q540 1720 660 1700" stroke="#c84a4a" strokeWidth={14} fill="none" />
        {[0, 1, 2].map(i => <path key={i} d={`M${470 + i * 60} 1560 q${20 * Math.sin(t * 2 + i)} -60 0 -120 q${-20 * Math.sin(t * 2 + i)} -60 0 -120`} stroke="#fff" strokeWidth={10} fill="none" opacity={0.25} strokeLinecap="round" />)}
        <path d="M300 1920 Q320 1760 400 1720 L450 1800 Q400 1830 380 1920 Z M780 1920 Q760 1760 680 1720 L630 1800 Q680 1830 700 1920 Z" fill={sk} /></g>}
    </g>
  </Frame>);
};

// la pieza vista desde tu almohada (parálisis del sueño): techo de vigas y cañabrava, ventana de postigos con luz de luna, el Sagrado Corazón con
// la lamparita roja, la colcha de retazos hasta tus pies y el espaldar de madera. som = el Sombrerón a los pies (0..1); lean = se agacha;
// hat = el sombrero encima de tu pecho; toe = el dedo se mueve bajo la colcha; mud = barro y herraduras en la colcha; dawn = amanece; dark
export const Pieza: React.FC<{t: number; som?: number; lean?: number; hat?: number; toe?: number; mud?: number; dawn?: boolean; dark?: number; grin?: number; eyes?: number}> =
  ({t, som = 0, lean = 0, hat = 0, toe = 0, mud = 0, dawn = false, dark = 0, grin = 0, eyes = 1}) => {
  const wall = dawn ? '#e8dcc0' : '#2c3242', wall2 = dawn ? '#d9cbac' : '#252a38', wood = dawn ? '#6a4628' : '#22180f';
  const wig = toe > 0 ? Math.sin(t * 9) * 10 * toe : 0;
  return (<Frame bg={wall}>
    <defs><linearGradient id="pzM" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={dawn ? '#ffe0a0' : '#a9c0ff'} stopOpacity={dawn ? 0.5 : 0.35} /><stop offset="1" stopColor="#a9c0ff" stopOpacity="0" /></linearGradient>
      <radialGradient id="pzR" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ff3a2a" stopOpacity="0.55" /><stop offset="1" stopColor="#ff3a2a" stopOpacity="0" /></radialGradient></defs>
    <rect width={FW} height={FH} fill={wall} />
    {[...Array(6)].map((_, i) => <rect key={i} x={i * 190} y={300} width={4} height={900} fill={wall2} opacity={0.5} />)}
    {/* techo de cañabrava con vigas */}
    <rect width={FW} height={300} fill={dawn ? '#b89a6a' : '#1a1610'} />{[...Array(40)].map((_, i) => <rect key={i} x={i * 27} y={0} width={4} height={300} fill={dawn ? '#9a7c50' : '#120e0a'} />)}
    {[60, 220].map(y => <rect key={y} x={0} y={y} width={FW} height={46} fill={wood} />)}<rect x={0} y={290} width={FW} height={20} fill={wood} />
    {/* ventana de postigos con luz de luna */}
    <rect x={70} y={430} width={300} height={460} fill={dawn ? '#ffe7b0' : '#0a1428'} />
    {!dawn && <g><circle cx={250} cy={540} r={36} fill="#e8ecff" opacity={0.85} />{[...Array(5)].map((_, i) => <rect key={i} x={70} y={520 + i * 80} width={300} height={10} fill="#3a2a1c" opacity={0.0} />)}</g>}
    <path d="M70 430 V890 M220 430 V890 M370 430 V890" stroke={wood} strokeWidth={14} />
    <path d="M70 430 L-10 450 L-10 910 L70 890 Z" fill={dawn ? '#2a6a4a' : '#12261c'} /><path d="M370 430 L440 445 L440 905 L370 890 Z" fill={dawn ? '#2a6a4a' : '#12261c'} />
    <rect x={56} y={420} width={328} height={480} fill="none" stroke={wood} strokeWidth={20} />
    <path d="M70 890 L370 890 L760 1500 L-100 1500 Z" fill="url(#pzM)" />
    {/* el Sagrado Corazón con la lamparita roja */}
    <rect x={720} y={380} width={210} height={270} fill="#c9a24a" /><rect x={738} y={398} width={174} height={234} fill={dawn ? '#d8c8a8' : '#3a3428'} />
    <ellipse cx={825} cy={480} rx={44} ry={54} fill={dawn ? '#d8a888' : '#5a4a3a'} /><path d="M770 632 Q825 520 880 632 Z" fill={dawn ? '#b03a3a' : '#4a1a1a'} />
    <path d="M825 565 q-16 -16 -16 0 q0 14 16 26 q16 -12 16 -26 q0 -16 -16 0 Z" fill="#ff4a3a" opacity={0.9} />
    <rect x={800} y={680} width={50} height={40} rx={6} fill="#9a1a1a" /><ellipse cx={825} cy={676} rx={8} ry={14} fill="#ffb03a" />
    <circle cx={825} cy={640} r={150} fill="url(#pzR)" opacity={dawn ? 0.2 : 0.9 + 0.1 * Math.sin(t * 5)} />
    {/* el Sombrerón a los pies de la cama */}
    {som > 0 && <Sombreron t={t} x={560} y={1760} s={1.0} lean={lean} grin={grin} eyes={eyes} op={clamp(som)} rim={dawn ? '#998866' : '#6a7aa6'} />}
    {/* espaldar de los pies */}
    <rect x={120} y={1180} width={840} height={40} rx={10} fill={wood} />{[140, 920].map(x => <rect key={x} x={x - 22} y={1060} width={44} height={260} rx={10} fill={wood} />)}
    {[0, 1, 2, 3, 4, 5].map(i => <rect key={i} x={220 + i * 120} y={1220} width={20} height={80} fill={wood} />)}
    {/* la colcha de retazos hasta tus pies */}
    <path d="M60 1920 L120 1340 Q540 1290 960 1340 L1020 1920 Z" fill={dawn ? '#9a3a3a' : '#3a1a1e'} />
    {[...Array(24)].map((_, i) => { const r = Math.floor(i / 6), c = i % 6; const y0 = 1360 + r * 140, w = 140 + r * 18; const x0 = 540 - 3 * w + c * w;
      return <rect key={i} x={x0 + 6} y={y0 + 6} width={w - 12} height={128} rx={6} fill={dawn ? ['#c8a040', '#3a6aa0', '#2a7a4a', '#b04a6a'][(i + r) % 4] : ['#3a3018', '#18243a', '#14281c', '#301822'][(i + r) % 4]} opacity={0.9} />; })}
    {/* los pies bajo la colcha */}
    <g transform={`rotate(${wig} 440 1360)`}><ellipse cx={440} cy={1340} rx={70} ry={50} fill={dawn ? '#a84444' : '#40202a'} /></g>
    <ellipse cx={640} cy={1340} rx={70} ry={50} fill={dawn ? '#a84444' : '#40202a'} />
    {/* barro y herraduras en la colcha */}
    {mud > 0 && <g opacity={clamp(mud)}>{[...Array(8)].map((_, i) => <ellipse key={i} cx={200 + (i * 173) % 700} cy={1450 + (i * 97) % 400} rx={50 + i * 6} ry={24 + i * 3} fill="#3a2614" opacity={0.8} />)}
      {[[380, 1560], [600, 1700], [450, 1840]].map(([hx, hy], i) => <path key={'h' + i} d={`M${hx - 40} ${hy + 40} Q${hx - 50} ${hy - 40} ${hx} ${hy - 44} Q${hx + 50} ${hy - 40} ${hx + 40} ${hy + 40}`} stroke="#24160a" strokeWidth={22} fill="none" strokeLinecap="round" />)}</g>}
    {/* el sombrero encima de tu pecho */}
    {hat > 0 && <g transform={`translate(0,${(1 - clamp(hat)) * 500})`} opacity={clamp(hat * 2)}>
      <ellipse cx={540} cy={1760} rx={560} ry={170} fill="#050507" /><path d="M-20 1760 Q540 1880 1100 1760" stroke="#3a4766" strokeWidth={8} fill="none" opacity={0.6} />
      <path d="M280 1760 Q270 1480 360 1420 Q540 1370 720 1420 Q810 1480 800 1760 Z" fill="#09090d" />
      <path d="M280 1660 Q540 1700 800 1660 L800 1720 Q540 1760 280 1720 Z" fill="#2a0a0a" /></g>}
    {dark > 0 && <rect width={FW} height={FH} fill="#02030a" opacity={dark} />}
  </Frame>);
};

// los párpados (primera persona): k = 0 abiertos → 1 cerrados (con luz rojiza a través de la piel); finger = un dedo gris helado que te abre el párpado
export const Lids: React.FC<{t: number; k: number; finger?: number}> = ({t, k, finger = 0}) => {
  const c = clamp(k); const f = clamp(finger); if (c <= 0.01 && f <= 0) return null;
  const top = 960 * c, bot = 960 * c, Lf = 560 * f;
  const apex = top + 40 - Lf;   // el dedo levanta el párpado en el centro (arco)
  return (<svg width={FW} height={FH} viewBox={`0 0 ${FW} ${FH}`} style={{position: 'absolute', inset: 0}}>
    <path d={`M-40 -40 L1120 -40 L1120 ${top - 60} Q540 ${top + 140 - 2 * Lf} -40 ${top - 60} Z`} fill="#0a0303" />
    <path d={`M-40 1960 L1120 1960 L1120 ${FH - bot + 60} Q540 ${FH - bot - 140} -40 ${FH - bot + 60} Z`} fill="#0a0303" />
    {c > 0.9 && f < 0.1 && <rect width={FW} height={FH} fill="#2a0504" opacity={0.5 + 0.1 * Math.sin(t * 2)} />}
    <path d={`M-40 ${top - 60} Q540 ${top + 140 - 2 * Lf} 1120 ${top - 60}`} stroke="#000" strokeWidth={26} fill="none" />
    {f > 0 && <g transform={`translate(${560 + Math.sin(t * 20) * 2},${apex})`}>
      {/* dedo gris, huesudo, con uña amarilla, que viene de arriba y jala el párpado */}
      <path d="M40 -1100 Q30 -500 8 -40 Q0 20 -40 20 Q-80 18 -84 -40 Q-90 -500 -60 -1100 Z" fill="#7c8288" />
      <path d="M40 -1100 Q30 -500 8 -40 Q0 20 -20 18 Q-10 -500 0 -1100 Z" fill="#5e646a" />
      {[-420, -180].map(y => <g key={y}><path d={`M-80 ${y} q40 -20 86 0 M-76 ${y + 22} q36 -14 78 0`} stroke="#4e5458" strokeWidth={6} fill="none" /><ellipse cx={-36} cy={y + 8} rx={50} ry={16} fill="#8a9096" opacity={0.5} /></g>)}
      <path d="M-74 -40 Q-70 -120 -36 -126 Q0 -120 2 -40 Q-2 40 -36 60 Q-72 40 -74 -40 Z" fill="#d6c98a" />
      <path d="M-60 -60 Q-36 -100 -10 -60" stroke="#b8aa6a" strokeWidth={5} fill="none" />
    </g>}
  </svg>);
};

// el pie de cerca: la colcha de retazos y el pie descalzo que se asoma; k = el dedo gordo se mueve; still = intentas y no se mueve (tiembla nada más)
export const Pie: React.FC<{t: number; k?: number; still?: boolean; mud?: boolean; cold?: boolean}> = ({t, k = 0, still = false, mud = false, cold = false}) => {
  const a = still ? Math.sin(t * 60) * 0.6 : Math.sin(t * 8) * 16 * clamp(k);
  const sk = cold ? '#b8a8a4' : '#d29a74', sh = cold ? '#9a8a88' : '#b07c58';
  return (<Frame bg="#08090e">
    <defs><radialGradient id="pieL" cx="0.2" cy="0.2" r="1"><stop offset="0" stopColor="#a9c0ff" stopOpacity="0.3" /><stop offset="1" stopColor="#a9c0ff" stopOpacity="0" /></radialGradient></defs>
    <rect width={FW} height={FH} fill="#151924" /><rect y={1300} width={FW} height={620} fill="#0c0e14" />
    {/* colcha */}
    <path d="M-40 0 L1120 0 L1120 900 Q800 1000 560 980 Q300 960 -40 1060 Z" fill="#3a1a1e" />
    {[...Array(12)].map((_, i) => <rect key={i} x={(i % 4) * 280 + 10} y={Math.floor(i / 4) * 300 + 10} width={260} height={280} rx={10} fill={['#3a3018', '#18243a', '#14281c', '#301822'][i % 4]} />)}
    {mud && [...Array(6)].map((_, i) => <ellipse key={i} cx={120 + i * 170} cy={300 + (i * 137) % 500} rx={70} ry={30} fill="#3a2614" />)}
    {/* el pie (de arriba hacia abajo, saliendo de la colcha) */}
    <path d="M360 900 Q330 1200 380 1420 Q420 1560 540 1580 Q680 1590 720 1460 Q760 1300 720 900 Z" fill={sk} />
    <path d="M640 940 Q720 1200 700 1440 Q680 1560 560 1580 Q680 1500 660 1200 Z" fill={sh} opacity={0.6} />
    {/* dedos */}
    {[[462, 1585, 36], [540, 1600, 32], [608, 1592, 29], [664, 1566, 25]].map(([x, y, r], i) => <g key={i}><ellipse cx={x} cy={y} rx={r} ry={r * 1.35} fill={sk} />
      <ellipse cx={x} cy={y + r * 0.55} rx={r * 0.55} ry={r * 0.45} fill={cold ? '#dcd4d0' : '#f2dccb'} /><path d={`M${x - r} ${y - r * 0.9} q${r} 10 ${2 * r} 0`} stroke={sh} strokeWidth={4} fill="none" /></g>)}
    <g transform={`rotate(${a} 390 1480)`}><ellipse cx={385} cy={1595} rx={56} ry={76} fill={sk} /><path d="M335 1540 q50 14 100 0" stroke={sh} strokeWidth={5} fill="none" />
      <ellipse cx={385} cy={1635} rx={34} ry={26} fill={cold ? '#dcd4d0' : '#f2dccb'} /><path d="M355 1622 q30 -8 60 0" stroke={sh} strokeWidth={3} fill="none" /></g>
    <ellipse cx={680} cy={1250} rx={26} ry={34} fill={sh} opacity={0.5} />
    <rect width={FW} height={FH} fill="url(#pieL)" />
  </Frame>);
};

// la hoja de reglas de la abuela, pegada con cinta en el espaldar de madera tallada (letra de abuela, esfero azul)
const SB_NOTE: [number, string][] = [[0, 'REGLAS PA CUANDO'], [0, 'SE LE SUBA EL MUERTO'], [1, '1. Cierre los ojos y mueva'], [1, '    el dedo gordo del pie.'],
  [2, '2. Nunca le mire la cara'], [2, '    debajo del sombrero.'], [3, '3. Si alguien de la casa le pide que'], [3, '    abra los ojos, no es de la casa.'],
  [4, '4. Cuando despierte, prenda'], [4, '    todas las luces de la casa.']];
export const SomSheet: React.FC<{t: number; upto?: number; hi?: number; back?: number; shake?: number; dark?: boolean}> = ({t, upto = 2, hi = 0, back = 0, shake = 0, dark = true}) => {
  const sx = shake * Math.sin(t * 41) * 5; const shown = SB_NOTE.filter(([r]) => r <= upto);
  const h = 240 + shown.length * 66 + 140;
  return (<Frame bg="#0b0c10">
    {/* espaldar tallado */}
    <rect width={FW} height={FH} fill={dark ? '#2a1c12' : '#5a3a22'} />
    {[...Array(8)].map((_, i) => <rect key={i} x={40 + i * 130} y={0} width={70} height={FH} rx={30} fill={dark ? '#24180f' : '#4e321c'} />)}
    <path d="M0 220 Q540 60 1080 220 L1080 260 Q540 100 0 260 Z" fill={dark ? '#3a2818' : '#6a4a2a'} />
    <path d="M0 1700 H1080" stroke={dark ? '#1a120a' : '#3a2616'} strokeWidth={50} />
    {back <= 0 ? <g transform={`translate(${sx},0) rotate(-2 540 800)`}>
      <rect x={90} y={300} width={900} height={h} fill={dark ? '#cfc8b4' : '#f3eedf'} />
      {[...Array(Math.floor(h / 66))].map((_, i) => <path key={i} d={`M90 ${370 + i * 66} H990`} stroke="#9fb8d8" strokeWidth={3} opacity={0.6} />)}
      <path d={`M170 300 V${300 + h}`} stroke="#e08a8a" strokeWidth={4} />
      <rect x={140} y={280} width={150} height={44} fill="#e8e0a8" opacity={0.8} transform="rotate(-20 215 302)" /><rect x={790} y={280} width={150} height={44} fill="#e8e0a8" opacity={0.8} transform="rotate(18 865 302)" />
      {shown.map(([r, l], i) => { const on = hi > 0 && r === hi; const y = 390 + i * 66 + (i > 1 ? 30 : 0);
        return (<g key={i}>{on && <rect x={130} y={y - 46} width={840} height={60} fill="#ffe14a" opacity={0.65} />}
          <text x={r === 0 ? 540 : 140} y={y} textAnchor={r === 0 ? 'middle' : 'start'} fontFamily={F} fontStyle="italic" fontWeight={r === 0 ? 900 : 700}
            fontSize={r === 0 ? 44 : 35} fill="#1d2a6b" opacity={hi > 0 && !on && r > 0 ? 0.5 : 1}>{l}</text></g>); })}
      <text x={950} y={300 + h - 40} textAnchor="end" fontFamily={F} fontStyle="italic" fontWeight={700} fontSize={30} fill="#1d2a6b">— su abuela, Tulia</text>
      <path d="M840 360 l20 -10 l0 40 M860 360 l-30 0" stroke="#1d2a6b" strokeWidth={0} />
    </g>
      : <g transform={`translate(${sx},0) rotate(2 540 800)`}>
      <rect x={90} y={360} width={900} height={760} fill={dark ? '#c4bda8' : '#e6e0cc'} />
      {[...Array(10)].map((_, i) => <path key={i} d={`M90 ${440 + i * 70} H990`} stroke="#9fb8d8" strokeWidth={3} opacity={0.35} />)}
      {/* letra temblorosa en rojo */}
      <g opacity={clamp(back)}>
        {['5. Si el reloj sigue', 'en las tres,', 'todavía no se ha', 'despertado.'].map((ln, i) => <text key={i} x={540 + Math.sin(t * 13 + i) * 2} y={600 + i * 100} textAnchor="middle" fontFamily={F} fontStyle="italic" fontWeight={900}
          fontSize={62} fill="#a01818" transform={`rotate(${(i % 2 ? 1.5 : -1.5)} 540 ${600 + i * 100})`}>{ln}</text>)}
        <path d="M250 990 Q540 1020 830 990" stroke="#a01818" strokeWidth={8} fill="none" />
      </g>
    </g>}
  </Frame>);
};

// el corredor de la casa de la abuela (casa vieja de pueblo): baranda al patio con helechos y macetas, baldosa roja, puertas de madera,
// tres bombillos que se prenden (lit 0..3); abu = la pieza de la abuela abierta y vacía; door = el portón de la calle abierto; far = silueta con sombrero afuera
export const Corredor: React.FC<{t: number; lit?: number; abu?: boolean; door?: boolean; far?: number; dark?: number}> = ({t, lit = 0, abu = false, door = false, far = 0, dark = 0}) => {
  const L = clamp(lit / 3); const on = (i: number) => lit > i + 0.05;
  const wall = `rgb(${40 + 150 * L},${40 + 135 * L},${50 + 110 * L})`;
  const yt = (x: number) => (1080 - x) / 380 * 560, yb = (x: number) => 1920 - (1080 - x) / 380 * 740;
  const door1 = (x0: number, x1: number, col: string, open = false) => { const h = 0.72;
    const p = (x: number, k: number) => `${x} ${yb(x) - k * (yb(x) - yt(x))}`;
    return (<g><path d={`M${p(x0, 0)} L${p(x0, h)} L${p(x1, h)} L${p(x1, 0)} Z`} fill={open ? '#0a0806' : col} />
      {!open && <path d={`M${p((x0 + x1) / 2, 0.02)} L${p((x0 + x1) / 2, h - 0.02)}`} stroke="#00000055" strokeWidth={6} />}</g>); };
  return (<Frame bg="#0a0a0e">
    <defs><radialGradient id="crB" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffd88a" stopOpacity="0.7" /><stop offset="1" stopColor="#ffd88a" stopOpacity="0" /></radialGradient>
      <radialGradient id="crF" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ff9a3a" stopOpacity="0.8" /><stop offset="1" stopColor="#ff9a3a" stopOpacity="0" /></radialGradient></defs>
    {/* techo de vigas */}
    <path d="M0 0 L1080 0 L700 560 L380 560 Z" fill={`rgb(${30 + 70 * L},${22 + 50 * L},${16 + 30 * L})`} />
    {[0, 1, 2, 3, 4, 5].map(i => { const k = i / 6; const y = 560 * (1 - Math.pow(1 - k, 1.6)); const xl = 380 * (y / 560), xr = 1080 - 380 * (y / 560);
      return <path key={i} d={`M${xl} ${y} L${xr} ${y}`} stroke="#120c08" strokeWidth={20 * (1 - k) + 6} />; })}
    {/* pared derecha con puertas */}
    <path d="M1080 0 L700 560 L700 1180 L1080 1920 Z" fill={wall} />
    <path d={`M1080 ${1920 - 180} L700 ${1180 - 70} L700 1180 L1080 1920 Z`} fill={L > 0.3 ? '#2a5a8a' : '#141c28'} />
    {door1(960, 1050, '#5a3a22')}
    {door1(760, 840, '#5a3a22', abu)}
    {abu && <g opacity={0.5 + 0.5 * L}><path d={`M770 ${yb(770) - 30} L830 ${yb(830) - 20} L830 ${yb(830) - 80} L770 ${yb(770) - 80} Z`} fill="#e8e2d4" /></g>}
    {/* baranda al patio (izquierda) con matas */}
    <path d="M0 0 L380 560 L380 1180 L0 1920 Z" fill={`rgb(${8 + 20 * L},${16 + 34 * L},${12 + 20 * L})`} />
    {[...Array(7)].map((_, i) => { const k = i / 7; const x = 380 * Math.pow(k, 0.7); const yT = 560 * (x / 380) + 380 * (1 - x / 380) * 0.0; const yB = 1920 - 740 * (x / 380);
      return <g key={i}><rect x={x - 6} y={yB - (yB - (yB - 520 * (1 - k * 0.6)))} width={14 * (1 - k * 0.6) + 4} height={520 * (1 - k * 0.6)} fill="#3a2414" />
        <circle cx={x + 20} cy={yB - 560 * (1 - k * 0.6)} r={70 * (1 - k * 0.6)} fill={L > 0.3 ? '#2f6a2a' : '#0e2214'} />
        <path d={`M${x + 20} ${yB - 620 * (1 - k * 0.6)} q-30 -60 -10 -120 M${x + 20} ${yB - 620 * (1 - k * 0.6)} q40 -50 30 -110`} stroke={L > 0.3 ? '#3d7e34' : '#10281a'} strokeWidth={10 * (1 - k * 0.5)} fill="none" /></g>; })}
    <path d={`M0 ${1920 - 560} L380 ${1180 - 160}`} stroke="#3a2414" strokeWidth={22} />
    {/* piso de baldosa roja */}
    <path d="M0 1920 L380 1180 L700 1180 L1080 1920 Z" fill={`rgb(${50 + 110 * L},${22 + 44 * L},${18 + 30 * L})`} />
    {[...Array(9)].map((_, i) => { const y = 1180 + 740 * Math.pow(i / 8, 1.8); const xl = 380 - 380 * (y - 1180) / 740, xr = 700 + 380 * (y - 1180) / 740;
      return <path key={i} d={`M${xl} ${y} L${xr} ${y}`} stroke="#00000044" strokeWidth={4} />; })}
    {[...Array(7)].map((_, i) => <path key={'v' + i} d={`M${420 + i * 40} 1180 L${-120 + i * 220} 1920`} stroke="#00000044" strokeWidth={4} />)}
    {/* el portón del fondo */}
    <rect x={380} y={560} width={320} height={620} fill={wall} />
    <rect x={445} y={760} width={190} height={420} fill={door ? '#05070c' : '#4a2e1a'} />
    {door && <g><path d="M635 760 L690 740 L690 1200 L635 1180 Z" fill="#4a2e1a" /><circle cx={540} cy={900} r={110} fill="url(#crF)" opacity={0.6} />
      {far > 0 && <g opacity={clamp(far)}><Sombreron t={t} x={560} y={1170} s={0.26} rim="#ff9a3a" /></g>}</g>}
    {/* bombillos */}
    {[[540, 140, 1.4], [540, 360, 1.0], [540, 500, 0.7]].map(([x, y, sc], i) => <g key={i}>
      <path d={`M${x} ${y - 140 * sc} V${y}`} stroke="#111" strokeWidth={4} />
      {on(i) && <circle cx={x} cy={y + 20 * sc} r={260 * sc} fill="url(#crB)" />}
      <circle cx={x} cy={y + 20 * sc} r={20 * sc} fill={on(i) ? '#fff6d0' : '#3a3a34'} /></g>)}
    {dark > 0 && <rect width={FW} height={FH} fill="#000" opacity={dark} />}
  </Frame>);
};

// caballo negro (de lado) y perro negro (de lado) para la calle
export const Caballo: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; eye?: boolean}> = ({t, x, y, s = 1, flip = false, eye = true}) => {
  const b = '#060608', hd = Math.sin(t * 1.3) * 4;
  return (<g transform={`translate(${x},${y}) scale(${(flip ? -1 : 1) * s},${s})`}>
    <ellipse cx={0} cy={6} rx={260} ry={22} fill="#000" opacity={0.4} />
    {[[-170, 0], [-120, 6], [120, 0], [170, 6]].map(([lx, o], i) => <path key={i} d={`M${lx} -300 L${lx + o} -14`} stroke={b} strokeWidth={34} strokeLinecap="round" />)}
    {[[-170, 0], [-120, 6], [120, 0], [170, 6]].map(([lx, o], i) => <rect key={'h' + i} x={lx + o - 20} y={-20} width={40} height={20} fill="#1a1a1a" />)}
    <path d="M-230 -330 Q-240 -460 -100 -470 L130 -470 Q240 -460 240 -330 Q220 -250 120 -260 L-140 -260 Q-230 -250 -230 -330 Z" fill={b} stroke="#4a5a86" strokeWidth={5} />
    <path d="M-225 -400 Q-300 -330 -280 -180 Q-260 -260 -230 -330" stroke={b} strokeWidth={26} fill="none" />
    <g transform={`rotate(${hd} 180 -430)`}>
      <path d="M140 -460 Q200 -560 260 -650 L320 -630 Q290 -540 230 -420 Z" fill={b} stroke="#4a5a86" strokeWidth={5} />
      <path d="M250 -670 Q300 -700 340 -660 L420 -560 Q430 -530 400 -520 L330 -560 Q280 -600 250 -640 Z" fill={b} stroke="#4a5a86" strokeWidth={5} />
      <path d="M262 -700 l10 -40 l20 38 Z" fill={b} />
      {[...Array(6)].map((_, i) => <path key={i} d={`M${170 + i * 16} ${-470 - i * 34} q-30 10 -50 40`} stroke={b} strokeWidth={12} fill="none" />)}
      {eye && <g><circle cx={318} cy={-640} r={18} fill="#ff2a1a" opacity={0.25} /><circle cx={318} cy={-640} r={7} fill="#ff4a2a" /></g>}
      <ellipse cx={405} cy={-540} rx={8} ry={5} fill="#2a1a1a" />
    </g>
  </g>);
};
export const Perro: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; run?: number; eye?: boolean}> = ({t, x, y, s = 1, flip = false, run = 0, eye = true}) => {
  const b = '#0a0a0d', rim = '#4a5a86'; const ph = Math.sin(t * 14) * run; const br = Math.sin(t * 3) * 3;
  return (<g transform={`translate(${x},${y - Math.abs(ph) * 12}) scale(${(flip ? -1 : 1) * s},${s})`}>
    <ellipse cx={20} cy={6 + Math.abs(ph) * 12} rx={190} ry={18} fill="#000" opacity={0.4} />
    {/* patas gruesas */}
    {[[-110, 1], [-70, -1], [100, 1], [140, -1]].map(([lx, d], i) => <g key={i}><path d={`M${lx} -160 L${lx + d * ph * 40} -12`} stroke={i % 2 ? '#060608' : b} strokeWidth={36} strokeLinecap="round" />
      <ellipse cx={lx + d * ph * 40 + 10} cy={-8} rx={26} ry={12} fill={b} /></g>)}
    {/* cola */}
    <path d="M-160 -230 q-60 -30 -70 -100" stroke={b} strokeWidth={18} fill="none" strokeLinecap="round" />
    {/* cuerpo de mastín: pecho hondo */}
    <path d={`M-170 -190 Q-180 -${290 + br} -70 -${300 + br} L90 -${310 + br} Q170 -${320 + br} 190 -240 Q200 -150 140 -130 L-120 -140 Q-170 -140 -170 -190 Z`} fill={b} stroke={rim} strokeWidth={5} />
    {/* cabeza grande y cuadrada con hocico */}
    <path d="M150 -280 Q150 -390 240 -400 Q310 -404 330 -360 L390 -340 Q412 -300 392 -268 L330 -256 Q290 -232 240 -240 Q170 -236 150 -280 Z" fill={b} stroke={rim} strokeWidth={5} />
    <path d="M232 -398 q-44 14 -46 74 q34 -12 56 -44 Z" fill="#16151a" />
    <path d="M330 -300 q20 14 40 6" stroke="#1e1d22" strokeWidth={6} fill="none" />
    <ellipse cx={398} cy={-322} rx={12} ry={9} fill="#000" />
    {eye && <g><circle cx={290} cy={-352} r={20} fill="#ff2a1a" opacity={0.3} /><ellipse cx={290} cy={-352} rx={9} ry={7} fill="#ff4a2a" /></g>}
    {/* collar y cadena */}
    <path d="M165 -300 Q190 -240 200 -220" stroke="#8a8c90" strokeWidth={14} fill="none" />
    {[...Array(4)].map((_, i) => <ellipse key={i} cx={200 - i * 4} cy={-206 + i * 22} rx={9} ry={13} fill="none" stroke="#8a8c90" strokeWidth={5} />)}
  </g>);
};

// la calle empedrada del pueblo de noche: casas blancas de balcones y zócalos de colores, faroles, la iglesia al fondo con el reloj de la torre.
// horse / dogs / som (el Sombrerón con o sin sombrero) / abuela (de espaldas, en levantadora; abuelaHat = con el sombrero encima);
// dogsRun = los perros se te vienen encima (0..1); frame = vista desde tu portón; clock = brilla el reloj; dawn = amanecer y la calle vacía
export const Calle: React.FC<{t: number; horse?: boolean; dogs?: boolean; som?: boolean; somHat?: boolean; abuela?: boolean; abuelaHat?: boolean; dogsRun?: number; frame?: boolean;
  clock?: number; dawn?: boolean; you?: number; chains?: boolean}> =
  ({t, horse = false, dogs = false, som = false, somHat = true, abuela = false, abuelaHat = false, dogsRun = 0, frame = false, clock = 0, dawn = false, you = -1, chains = true}) => {
  const sky1 = dawn ? '#9ab4d8' : '#03050c', sky2 = dawn ? '#f2c8a0' : '#101a30';
  const W1 = dawn ? '#ece4d2' : '#3e4454', W2 = dawn ? '#d8cfba' : '#323848';
  const zc = ['#b83a3a', '#2a7a5a', '#2a5a9a', '#d8a03a'];
  const dr = clamp(dogsRun);
  // casas a cada lado en perspectiva (punto de fuga 540, 980)
  const side = (d: number) => [...Array(5)].map((_, i) => { const k0 = Math.pow(i / 5, 1.3), k1 = Math.pow((i + 1) / 5, 1.3);
    const X = (k: number) => 540 + d * (560 - 470 * k), YT = (k: number) => 980 - (980 - 260) * (1 - k) * 0.9 - 60 * k, YB = (k: number) => 980 + 940 * (1 - k);
    const pts = (a: number, b: number, h0: number, h1: number) => `M${X(a)} ${YB(a) - h0 * (YB(a) - YT(a))} L${X(b)} ${YB(b) - h0 * (YB(b) - YT(b))} L${X(b)} ${YB(b) - h1 * (YB(b) - YT(b))} L${X(a)} ${YB(a) - h1 * (YB(a) - YT(a))} Z`;
    const m = (k0 + k1) / 2;
    return (<g key={d + '-' + i}>
      <path d={pts(k1, k0, 0, 1)} fill={i % 2 ? W1 : W2} />
      <path d={pts(k1, k0, 0, 0.12)} fill={zc[(i + (d > 0 ? 2 : 0)) % 4]} opacity={dawn ? 1 : 0.5} />
      <path d={pts(k1, k0, 0.98, 1.06)} fill={dawn ? '#9a4a2a' : '#2a1a14'} />
      {/* puerta y ventana con balcón */}
      <path d={pts(m + 0.03, m - 0.05, 0.02, 0.42)} fill={dawn ? zc[(i + 1) % 4] : '#1a1410'} />
      <path d={pts(m + 0.08, m - 0.1, 0.56, 0.8)} fill={dawn ? '#3a2a1a' : (i === 2 && d < 0 && !dawn ? '#ffd98a' : '#0c0e14')} />
      <path d={pts(m + 0.1, m - 0.12, 0.52, 0.56)} fill={dawn ? zc[(i + 3) % 4] : '#1a2a20'} />
      {/* farol */}
      {i % 2 === 0 && <g>{(() => { const fx = X(m), fy = YB(m) - 0.66 * (YB(m) - YT(m)); const sc = 1 - m * 0.85;
        return <g><path d={`M${fx} ${fy} l${-d * 40 * sc} 0`} stroke="#111" strokeWidth={8 * sc} />
          {!dawn && <circle cx={fx - d * 40 * sc} cy={fy + 26 * sc} r={170 * sc} fill="url(#caF)" />}
          <path d={`M${fx - d * 40 * sc - 20 * sc} ${fy} l40 ${0} l-8 ${46 * sc} l${-24 * sc} 0 Z`} fill={dawn ? '#222' : '#ffcf6a'} /></g>; })()}</g>}
    </g>); });
  return (<Frame bg={sky1}>
    <defs><linearGradient id="caS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky1} /><stop offset="1" stopColor={sky2} /></linearGradient>
      <radialGradient id="caF" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffb85a" stopOpacity="0.55" /><stop offset="1" stopColor="#ffb85a" stopOpacity="0" /></radialGradient>
      <radialGradient id="caC" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ff3a2a" stopOpacity="0.7" /><stop offset="1" stopColor="#ff3a2a" stopOpacity="0" /></radialGradient></defs>
    <rect width={FW} height={FH} fill="url(#caS)" />
    {!dawn && STARS.slice(0, 40).map(([sx, sy, r2, p], i) => <circle key={i} cx={sx} cy={sy * 0.5} r={r2 * 0.8} fill="#fff" opacity={0.25 + 0.3 * Math.abs(Math.sin(t * 1.3 + p))} />)}
    <path d="M0 700 L160 560 L300 640 L460 520 L620 620 L800 500 L1080 640 L1080 1000 L0 1000 Z" fill={dawn ? '#6f8aa6' : '#0b1222'} />
    {/* la iglesia al fondo con la torre del reloj */}
    <g transform="translate(540,0)">
      <rect x={-150} y={720} width={300} height={280} fill={dawn ? '#f2ece0' : '#4a5064'} />
      <path d="M-170 720 L0 620 L170 720 Z" fill={dawn ? '#e0d8c8' : '#3e4456'} />
      <rect x={-50} y={860} width={100} height={140} rx={50} fill={dawn ? '#6a4a2a' : '#141018'} />
      <rect x={-70} y={380} width={140} height={260} fill={dawn ? '#f2ece0' : '#4a5064'} />
      <path d="M-80 380 L0 270 L80 380 Z" fill={dawn ? '#b85a3a' : '#2a2a38'} /><path d="M0 270 V230 M-14 246 H14" stroke={dawn ? '#555' : '#8a8a9a'} strokeWidth={6} />
      <rect x={-36} y={400} width={72} height={60} rx={36} fill={dawn ? '#3a2a1a' : '#0a0a10'} />
      {clock > 0 && <circle cx={0} cy={540} r={120} fill="url(#caC)" opacity={clamp(clock)} />}
      <circle cx={0} cy={540} r={46} fill={dawn ? '#fbf6e8' : '#e8e2c8'} stroke="#2a2a2a" strokeWidth={6} />
      <path d="M0 540 L0 504 M0 540 L28 540" stroke="#111" strokeWidth={7} strokeLinecap="round" />
    </g>
    {side(-1)}{side(1)}
    {/* empedrado */}
    <path d="M0 1920 L470 980 L610 980 L1080 1920 Z" fill={dawn ? '#8a8070' : '#1a1c22'} />
    {[...Array(60)].map((_, i) => { const r = Math.floor(i / 6), c = i % 6; const k = Math.pow(1 - r / 10, 1.6); const y = 990 + 930 * (1 - k); const wv = 140 + 940 * (1 - k);
      return <ellipse key={i} cx={540 - wv / 2 + (c + 0.5 + (r % 2) * 0.4) * wv / 6.4} cy={y} rx={wv / 16} ry={wv / 40} fill={dawn ? '#9a9080' : '#262830'} />; })}
    {/* el caballo, los perros, él y la abuela */}
    {horse && <Caballo t={t} x={250} y={1420} s={0.62} eye={!dawn} />}
    {som && <g><Sombreron t={t} x={650} y={1440} s={0.6} hat={somHat} rim="#ff9a5a" />
      {chains && dogs && dr <= 0 && <path d="M700 1000 Q620 1200 520 1300 M740 1000 Q820 1200 900 1290" stroke="#8a8c90" strokeWidth={5} fill="none" strokeDasharray="10 6" />}</g>}
    {abuela && <g transform="translate(520,1460) scale(0.42)">
      <Body t={t} x={0} y={0} s={1} skin="#d9a988" top="#e08fae" pants="#e08fae" hair="gray" back />
      {abuelaHat && <g><ellipse cx={0} cy={-700} rx={330} ry={58} fill="#050507" /><path d="M-130 -704 Q-140 -870 -100 -910 Q0 -940 100 -910 Q140 -870 130 -704 Z" fill="#08080c" /></g>}</g>}
    {dogs && <g><Perro t={t} x={360 - 120 * dr} y={1420 + 440 * dr} s={0.46 + 1.7 * dr} run={dr > 0 ? 1 : 0} flip={dr > 0} />
      <Perro t={t + 0.3} x={990 + 40 * dr} y={1420 + 480 * dr} s={0.46 + 1.8 * dr} run={dr > 0 ? 1 : 0} flip={!(dr > 0) ? true : false} /></g>}
    {you >= 0 && <Body t={t} x={540} y={1900 - 300 * clamp(you)} s={0.9 - 0.4 * clamp(you)} top="#33505f" back walk={you > 0 && you < 1 ? 1.2 : 0} />}
    {/* vista desde el portón */}
    {frame && <g><path d="M0 0 L170 0 L170 1920 L0 1920 Z M910 0 L1080 0 L1080 1920 L910 1920 Z" fill="#1a120c" /><rect x={0} y={0} width={FW} height={150} fill="#1a120c" />
      <path d="M170 150 V1920 M910 150 V1920" stroke="#3a2616" strokeWidth={22} /></g>}
  </Frame>);
};

// el reloj de la torre de cerca: marca las tres en punto; bell = la campana se mece; red = luz roja (el giro)
export const Torre: React.FC<{t: number; bell?: number; red?: number; dawn?: boolean}> = ({t, bell = 0, red = 0, dawn = false}) => {
  const sw = Math.sin(t * 3) * 18 * clamp(bell);
  return (<Frame bg={dawn ? '#9ab4d8' : '#04060e'}>
    <defs><radialGradient id="toR" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ff2a1a" stopOpacity="0.6" /><stop offset="1" stopColor="#ff2a1a" stopOpacity="0" /></radialGradient></defs>
    {!dawn && STARS.slice(0, 50).map(([sx, sy, r2, p], i) => <circle key={i} cx={sx} cy={sy} r={r2} fill="#fff" opacity={0.2 + 0.3 * Math.abs(Math.sin(t + p))} />)}
    <rect x={190} y={200} width={700} height={1720} fill={dawn ? '#f2ece0' : '#4a5064'} />
    <rect x={190} y={200} width={60} height={1720} fill={dawn ? '#d8d0c0' : '#3a4052'} />
    <path d="M150 200 L540 -40 L930 200 Z" fill={dawn ? '#b85a3a' : '#2a2a38'} />
    {/* campanario */}
    <rect x={380} y={260} width={320} height={360} rx={160} fill={dawn ? '#3a2a1a' : '#08080e'} />
    <g transform={`rotate(${sw} 540 300)`}><path d="M540 300 V340" stroke="#5a4a2a" strokeWidth={10} /><path d="M450 520 Q450 360 540 340 Q630 360 630 520 L660 560 L420 560 Z" fill="#a8822a" />
      <path d="M450 520 Q540 500 630 520" stroke="#7a5a1a" strokeWidth={8} fill="none" /><circle cx={540} cy={570} r={18} fill="#7a5a1a" /></g>
    {/* reloj */}
    {red > 0 && <circle cx={540} cy={1020} r={420} fill="url(#toR)" opacity={clamp(red) * (0.8 + 0.2 * Math.sin(t * 6))} />}
    <circle cx={540} cy={1020} r={260} fill="#2a2a2a" /><circle cx={540} cy={1020} r={236} fill={dawn ? '#fbf6e8' : '#e8e2c8'} />
    {[...Array(12)].map((_, i) => { const a = i / 12 * Math.PI * 2; return <rect key={i} x={540 - 8} y={800} width={16} height={i % 3 === 0 ? 50 : 30} fill="#1a1a1a" transform={`rotate(${i * 30} 540 1020)`} />; })}
    {['XII', 'III', 'VI', 'IX'].map((n, i) => { const a = i * Math.PI / 2; return <text key={n} x={540 + Math.sin(a) * 160} y={1020 - Math.cos(a) * 160 + 18} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={52} fill="#1a1a1a">{n}</text>; })}
    <path d="M540 1020 L540 840" stroke="#111" strokeWidth={14} strokeLinecap="round" /><path d="M540 1020 L670 1020" stroke="#111" strokeWidth={22} strokeLinecap="round" />
    <circle cx={540} cy={1020} r={18} fill="#111" />
    <rect x={190} y={1400} width={700} height={30} fill={dawn ? '#d8d0c0' : '#3a4052'} />
  </Frame>);
};

// el piso de la pieza de cerca: baldosa roja y huellas de herradura en barro que llegan hasta la cama
export const Huellas: React.FC<{t: number; dawn?: boolean; k?: number}> = ({t, dawn = false, k = 1}) => (<Frame bg={dawn ? '#8a3a2a' : '#1a0c0a'}>
  <defs><linearGradient id="huL" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor={dawn ? '#ffe0a0' : '#a9c0ff'} stopOpacity="0.35" /><stop offset="1" stopColor="#000" stopOpacity="0" /></linearGradient></defs>
  {[...Array(48)].map((_, i) => { const r = Math.floor(i / 6), c = i % 6; return <rect key={i} x={c * 180 + 4} y={r * 240 + 4} width={172} height={232} fill={dawn ? (i % 2 ? '#a84a34' : '#9a4230') : (i % 2 ? '#5a2a20' : '#4e241c')} />; })}
  {[...Array(7)].map((_, i) => <g key={i} transform={`translate(${300 + (i % 2) * 260 + Math.sin(i) * 30},${1800 - i * 250}) rotate(${-10 + (i % 2) * 20}) scale(${1.3 - i * 0.08})`} opacity={clamp(k * 7 - i)}>
    <ellipse cx={0} cy={0} rx={110} ry={120} fill="#3a2414" opacity={0.7} />
    <path d="M-70 70 Q-90 -60 0 -80 Q90 -60 70 70" stroke="#120a04" strokeWidth={38} fill="none" strokeLinecap="round" />
    {[-60, -45, 45, 60].map((d, j) => <circle key={j} cx={d * 1.1} cy={j < 2 ? -10 + j * 40 : 30 - (j - 2) * 40} r={6} fill="#5a4030" />)}</g>)}
  {/* pata de la cama */}
  <rect x={760} y={0} width={110} height={420} fill={dawn ? '#4a2e18' : '#140c06'} /><rect x={740} y={380} width={150} height={60} rx={10} fill={dawn ? '#3a2412' : '#0e0804'} />
  <rect width={FW} height={FH} fill="url(#huL)" />
</Frame>);

// ================= «Las reglas de la cuenta» (11-dic) =================
// la cosa que graba: altísima, gris, flaquísima, ojos que son lentes de cámara (con el puntico rojo de REC) y un celular con flash.
// x,y = pies. phone = levanta el celular a la altura de la cara (flash). grin = sonrisa. walk = camina. dark = silueta casi negra.
const GK = '#b7bab2', GS = '#8c8f87';
const Lens: React.FC<{t: number; cx: number; cy: number; r: number; rec?: boolean}> = ({t, cx, cy, r, rec = true}) => (<g>
  <circle cx={cx} cy={cy} r={r} fill="#050506" />
  <circle cx={cx} cy={cy} r={r * 0.72} fill="none" stroke="#2c3038" strokeWidth={r * 0.1} />
  <circle cx={cx} cy={cy} r={r * 0.48} fill="#0b1724" stroke="#3a414c" strokeWidth={r * 0.06} />
  <circle cx={cx - r * 0.16} cy={cy - r * 0.18} r={r * 0.13} fill="#cfe4ff" opacity={0.75} />
  {rec && <circle cx={cx + r * 0.3} cy={cy + r * 0.28} r={r * 0.12} fill="#ff1e2a" opacity={Math.sin(t * 6) > -0.3 ? 1 : 0.25} />}
</g>);
export const Grabador: React.FC<{t: number; x: number; y: number; s?: number; phone?: number; grin?: number; walk?: number; dark?: number; op?: number; tilt?: number}> =
  ({t, x, y, s = 1, phone = 1, grin = 0.6, walk = 0, dark = 0, op = 1, tilt = 14}) => {
  const ph = Math.sin(t * 5) * walk; const sw = Math.sin(t * 1.3) * 4;
  const sk = dark > 0.5 ? '#0b0c0e' : GK, sh = dark > 0.5 ? '#050506' : GS;
  const hx = 190 - 60 * (1 - phone), hy = -1290 + 400 * (1 - phone);
  return (<g transform={`translate(${x},${y}) scale(${s})`} opacity={op}>
    <ellipse cx={0} cy={6} rx={150} ry={20} fill="#000" opacity={0.3} />
    {/* piernas larguísimas con rodillas */}
    <path d={`M-34 -700 L${-60 + ph * 40} -360 L${-40 + ph * 60} -10`} stroke={sh} strokeWidth={40} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={`M34 -700 L${66 - ph * 40} -360 L${44 - ph * 60} -10`} stroke={sk} strokeWidth={40} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <ellipse cx={-60 + ph * 60} cy={-6} rx={48} ry={14} fill={sh} /><ellipse cx={64 - ph * 60} cy={-6} rx={48} ry={14} fill={sk} />
    {/* torso flaco con costillas */}
    <g transform={`rotate(${sw} 0 -700)`}>
      <path d="M-62 -700 Q-80 -900 -118 -1140 Q0 -1190 118 -1140 Q80 -900 62 -700 Q0 -680 -62 -700 Z" fill={sk} />
      <path d="M40 -700 Q70 -900 110 -1135 Q118 -1140 118 -1140 Q84 -900 62 -700 Z" fill={sh} />
      {dark < 0.5 && [0, 1, 2, 3, 4].map(i => <path key={i} d={`M${-70 + i * 3} ${-1080 + i * 50} Q0 ${-1060 + i * 50} ${70 - i * 3} ${-1080 + i * 50}`} stroke={sh} strokeWidth={6} fill="none" />)}
      {/* brazo izquierdo colgando hasta las rodillas, dedos largos */}
      <path d={`M-112 -1130 Q-190 -900 -175 -700 Q-170 -560 -150 -${430 - 10 * Math.sin(t * 2)}`} stroke={sk} strokeWidth={28} fill="none" strokeLinecap="round" />
      {[0, 1, 2, 3].map(i => <path key={i} d={`M-150 -430 q${-30 + i * 18} 60 ${-34 + i * 22} 140`} stroke={sk} strokeWidth={10} fill="none" strokeLinecap="round" />)}
      {/* brazo derecho con el celular */}
      <path d={`M112 -1130 Q${250 - 40 * (1 - phone)} -1000 ${hx + 10} ${hy + 40}`} stroke={sk} strokeWidth={28} fill="none" strokeLinecap="round" />
      <g transform={`translate(${hx},${hy}) rotate(-12)`}>
        <rect x={-40} y={-75} width={80} height={150} rx={14} fill="#111" stroke="#333" strokeWidth={4} />
        <circle cx={-18} cy={-52} r={9} fill="#fffbe6" /><circle cx={-18} cy={-52} r={30} fill="#fffbe6" opacity={0.25 + 0.1 * Math.sin(t * 20)} />
        <circle cx={18} cy={-52} r={6} fill="#ff1e2a" opacity={Math.sin(t * 6) > -0.3 ? 1 : 0.2} />
        {[0, 1, 2].map(i => <path key={i} d={`M-40 ${-20 + i * 26} q-24 6 -18 20`} stroke={sk} strokeWidth={12} fill="none" strokeLinecap="round" />)}
      </g>
      {/* cuello largo y cabeza ladeada */}
      <path d="M-18 -1160 L-10 -1250 L22 -1250 L18 -1160 Z" fill={sh} />
      <g transform={`rotate(${tilt + Math.sin(t * 0.9) * 4} 0 -1260)`}>
        <ellipse cx={0} cy={-1390} rx={92} ry={150} fill={sk} />
        <path d="M40 -1520 Q92 -1460 92 -1390 Q90 -1290 30 -1242 Q70 -1330 60 -1420 Q55 -1480 40 -1520 Z" fill={sh} />
        {dark < 0.5 ? <><Lens t={t} cx={-36} cy={-1410} r={32} /><Lens t={t + 0.7} cx={40} cy={-1410} r={32} /></>
          : <><circle cx={-36} cy={-1410} r={8} fill="#ff2a2a" opacity={0.9} /><circle cx={40} cy={-1410} r={8} fill="#ff2a2a" opacity={0.9} /></>}
        <path d={`M-60 -1320 Q0 ${-1300 + 40 * grin} 64 -1322`} stroke="#1a1a1a" strokeWidth={9} fill="none" strokeLinecap="round" />
        {dark < 0.5 && [...Array(8)].map((_, i) => <path key={i} d={`M${-50 + i * 15} ${-1318 + Math.sin(i / 7 * 3.14) * 22 * grin} l0 14`} stroke="#1a1a1a" strokeWidth={4} />)}
      </g>
    </g>
  </g>);
};
// primer plano de la cosa para el susto: cara larga gris, ojos de lente con el punto rojo, boca que se abre hasta el pecho, el flash del celular
export const GrabaFace: React.FC<{t: number; scream?: number; smile?: number; tilt?: number; flash?: number; bg?: string}> = ({t, scream = 0, smile = 1, tilt = 0, flash = 0.6, bg = '#040405'}) => {
  const mo = clamp(scream); const tw = Math.sin(t * 31) * 3 * mo;
  return (<Frame bg={bg}>
    <defs><radialGradient id="rcfl" cx="0.82" cy="0.78" r="0.5"><stop offset="0" stopColor="#fffbe6" stopOpacity={0.55 * flash} /><stop offset="1" stopColor="#fffbe6" stopOpacity="0" /></radialGradient></defs>
    <g transform={`translate(${tw},0) rotate(${tilt + Math.sin(t * 1.1) * 2} 540 900)`}>
      <path d="M150 1920 Q220 1580 430 1500 L650 1500 Q860 1580 930 1920 Z" fill={GS} />
      {[0, 1, 2].map(i => <path key={i} d={`M${330 + i * 10} ${1650 + i * 70} Q540 ${1620 + i * 70} ${750 - i * 10} ${1650 + i * 70}`} stroke="#767970" strokeWidth={10} fill="none" />)}
      <path d="M470 1320 L450 1560 L630 1560 L610 1320 Z" fill={GS} />
      <path d="M540 130 Q840 150 850 640 Q860 1080 700 1330 Q620 1440 540 1440 Q460 1440 380 1330 Q220 1080 230 640 Q240 150 540 130 Z" fill={GK} />
      <path d="M690 180 Q850 300 850 640 Q860 1080 700 1330 Q620 1440 540 1440 Q720 1150 730 720 Q735 380 690 180 Z" fill={GS} opacity={0.8} />
      <path d="M380 400 l30 70 l-26 40 M700 330 l-34 60 l20 50 M330 1000 q40 80 60 170" stroke="#8a8d85" strokeWidth={5} fill="none" />
      <Lens t={t} cx={395} cy={700} r={118 + 18 * mo} />
      <Lens t={t + 0.7} cx={690} cy={700} r={118 + 18 * mo} />
      <path d="M520 900 l-8 50 M562 900 l8 50" stroke="#6e7169" strokeWidth={9} strokeLinecap="round" />
      {mo > 0.05 ? <g>
          <path d={`M${390 - 60 * mo} 1050 Q540 ${1010 - 10 * mo} ${690 + 60 * mo} 1050 Q${720 + 60 * mo} ${1250 + 260 * mo} 540 ${1300 + 330 * mo} Q${360 - 60 * mo} ${1250 + 260 * mo} ${390 - 60 * mo} 1050 Z`} fill="#0a0203" />
          {[...Array(10)].map((_, i) => { const y = 1066 + i * (22 + 34 * mo); const hw = 110 + 80 * mo * Math.sin((i + 1) / 11 * 3.14);
            return <g key={i}><path d={`M${540 - hw} ${y} l30 11 l-30 11 Z`} fill="#ece4cc" /><path d={`M${540 + hw} ${y} l-30 11 l30 11 Z`} fill="#ece4cc" /></g>; })}</g>
        : <g><path d={`M330 1090 Q540 ${1110 + 80 * smile} 750 1090`} stroke="#1c1c1c" strokeWidth={12} fill="none" strokeLinecap="round" />
            {[...Array(13)].map((_, i) => <path key={i} d={`M${350 + i * 32} ${1092 + Math.sin(i / 12 * 3.14) * 76 * smile} l0 26`} stroke="#1c1c1c" strokeWidth={5} />)}</g>}
      {/* mano con el celular a un lado de la cara */}
      <g transform="translate(900,1380) rotate(-14)">
        <rect x={-70} y={-140} width={140} height={270} rx={22} fill="#0e0e10" stroke="#2a2a2e" strokeWidth={6} />
        <circle cx={-30} cy={-100} r={16} fill="#fffbe6" /><circle cx={30} cy={-100} r={10} fill="#ff1e2a" opacity={Math.sin(t * 6) > -0.3 ? 1 : 0.2} />
        {[0, 1, 2, 3].map(i => <path key={i} d={`M-70 ${-60 + i * 50} q-50 10 -40 40`} stroke={GK} strokeWidth={26} fill="none" strokeLinecap="round" />)}
      </g>
    </g>
    <rect width={FW} height={FH} fill="url(#rcfl)" />
  </Frame>);
};

// celular grande en pantalla (marco). Adentro va lo que se quiera (children en HTML, 816x1616)
export const PhoneShell: React.FC<{t: number; tilt?: number; glow?: string; children: any; bg?: string; buzz?: number}> = ({t, tilt = -3, glow = '#7fb0ff', children, bg = '#03040a', buzz = 0}) => {
  const bz = buzz > 0 ? Math.sin(t * 95) * 6 * buzz : 0;
  return (<AbsoluteFill style={{background: `radial-gradient(circle at 50% 50%, ${glow}33 0%, ${bg} 65%)`}}>
    <div style={{position: 'absolute', left: 110, top: 210, width: 860, height: 1660, borderRadius: 80, background: '#0b0b0d', border: '6px solid #2a2a30',
      transform: `translateX(${bz}px) rotate(${tilt}deg)`, boxShadow: '0 30px 80px rgba(0,0,0,.8)'}}>
      <div style={{position: 'absolute', left: 16, top: 16, width: 816, height: 1616, borderRadius: 62, overflow: 'hidden', background: '#000'}}>{children}
        <div style={{position: 'absolute', left: 358, top: 16, width: 100, height: 26, borderRadius: 13, background: '#000'}} /></div>
    </div></AbsoluteFill>);
};
const Heart: React.FC<{on?: boolean; s?: number}> = ({on = false, s = 1}) => (<svg width={70 * s} height={64 * s} viewBox="0 0 70 64">
  <path d="M35 60 C10 42 2 30 2 18 C2 8 10 2 19 2 C27 2 32 7 35 12 C38 7 43 2 51 2 C60 2 68 8 68 18 C68 30 60 42 35 60 Z" fill={on ? '#ff2a4a' : '#fff'} /></svg>);
// video del «Para ti»: children = escena de 1080x1920 que se ve adentro. mode: night (visión nocturna verde), cam (cámara de seguridad), plain
export const Feed: React.FC<{t: number; children: any; user?: string; cap?: string; ago?: string; likes?: string; liked?: boolean; likeT?: number; mode?: 'night' | 'cam' | 'plain';
  live?: boolean; prog?: number; tilt?: number; buzz?: number; rec?: string}> =
  ({t, children, user = '@ya.te.vi', cap = '', ago = 'hace 1 min', likes = '0', liked = false, likeT = -1, mode = 'night', live = false, prog = 0.3, tilt = -3, buzz = 0, rec}) => {
  const filt = mode === 'night' ? 'grayscale(1) sepia(1) hue-rotate(55deg) saturate(2.4) brightness(1.15) contrast(1.15)' : mode === 'cam' ? 'saturate(0.55) contrast(1.15) brightness(1.05)' : 'none';
  const sc = 1616 / 1920, off = (816 - 1080 * sc) / 2;
  const pop = likeT >= 0 && t > likeT ? 1 + 0.6 * Math.exp(-(t - likeT) * 5) * Math.sin((t - likeT) * 14) : 1;
  const tx = (o: any) => ({position: 'absolute' as const, fontFamily: F, color: '#fff', textShadow: '0 2px 6px rgba(0,0,0,.9)', ...o});
  return (<PhoneShell t={t} tilt={tilt} buzz={buzz} glow={mode === 'night' ? '#6aff7a' : '#7fb0ff'}>
    <div style={{position: 'absolute', left: off, top: 0, width: 1080, height: 1920, transform: `scale(${sc})`, transformOrigin: '0 0', filter: filt, overflow: 'hidden'}}>{children}</div>
    {mode !== 'plain' && <div style={{position: 'absolute', inset: 0, background: 'repeating-linear-gradient(0deg, rgba(0,0,0,.22) 0px, rgba(0,0,0,.22) 2px, transparent 2px, transparent 6px)',
      backgroundPositionY: `${(t * 40) % 6}px`}} />}
    {mode !== 'plain' && <div style={{position: 'absolute', left: 0, right: 0, top: `${(t * 23 % 1) * 100}%`, height: 30, background: 'rgba(255,255,255,.06)'}} />}
    <div style={{position: 'absolute', inset: 0, boxShadow: 'inset 0 0 160px rgba(0,0,0,.9)'}} />
    {rec && <div style={tx({left: 40, top: 90, fontSize: 30, fontWeight: 800})}><span style={{color: Math.sin(t * 6) > -0.3 ? '#ff2a2a' : 'transparent'}}>●</span> {rec}</div>}
    <div style={tx({left: 0, right: 0, top: 46, textAlign: 'center', fontSize: 30, fontWeight: 700})}><span style={{opacity: 0.6}}>Siguiendo</span>
      <span style={{marginLeft: 40, borderBottom: '4px solid #fff', paddingBottom: 6}}>Para ti</span></div>
    {live && <div style={tx({left: 40, top: 140, background: '#ff1e3c', borderRadius: 10, padding: '4px 16px', fontSize: 30, fontWeight: 900, textShadow: 'none'})}>EN VIVO</div>}
    <div style={{position: 'absolute', right: 26, bottom: 330, width: 100, textAlign: 'center'}}>
      <div style={{width: 92, height: 92, borderRadius: 46, background: '#050505', border: '4px solid #fff', margin: '0 auto 30px', color: '#666', fontFamily: F, fontWeight: 900, fontSize: 50, lineHeight: '88px'}}>?</div>
      <div style={{transform: `scale(${pop})`}}><Heart on={liked} /></div><div style={tx({position: 'relative', fontSize: 26, fontWeight: 800})}>{likes}</div>
      <svg width={70} height={64} viewBox="0 0 70 64" style={{marginTop: 26}}><path d="M35 4 C16 4 4 15 4 29 C4 38 9 45 17 50 L14 62 L28 54 C30 54 33 55 35 55 C54 55 66 43 66 29 C66 15 54 4 35 4 Z" fill="#fff" /></svg>
      <div style={tx({position: 'relative', fontSize: 26, fontWeight: 800})}>0</div>
    </div>
    <div style={tx({left: 36, bottom: 170, right: 150})}>
      <div style={{fontSize: 38, fontWeight: 900}}>{user}</div>
      {cap && <div style={{fontSize: 30, fontWeight: 600, marginTop: 8}}>{cap}</div>}
      <div style={{fontSize: 26, fontWeight: 700, marginTop: 8, color: '#d0d0d0'}}>{ago}</div></div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 110, height: 6, background: 'rgba(255,255,255,.3)'}}><div style={{width: `${prog * 100}%`, height: 6, background: '#fff'}} /></div>
  </PhoneShell>);
};
// perfil de la cuenta: foto vacía, seguidores, la descripción con las reglas (upto = cuántas se ven, hi = la resaltada,
// five 0..1 = aparece la regla 5 escondida), cuadrícula de videos (vids). gone = «Esta cuenta no existe». pick 0..1 = ventana «¿Nuevo dueño?»
// con dos nombres; you 0..1 = tu dedo toca tu nombre; kid 0..1 = el dedito de Tomás se acerca al suyo
const RULES_CUENTA = ['1. No le des like.', '2. Si sales en un video, no voltees.', '3. Nadie que te escriba esta noche', '    es quien dice ser.', '4. Si los videos salen de tu', '    propio celular, apágalo.'];
export const Perfil: React.FC<{t: number; upto?: number; hi?: number; five?: number; followers?: number; vids?: number; gone?: boolean; pick?: number; you?: number; kid?: number; tilt?: number; glitch?: number; dimTop?: boolean}> =
  ({t, upto = 2, hi = 0, five = 0, followers = 1, vids = 3, gone = false, pick = 0, you = 0, kid = 0, tilt = -3, glitch = 0, dimTop = false}) => {
  const tx = (o: any) => ({fontFamily: F, color: '#fff', ...o});
  const lines: [string, number][] = []; RULES_CUENTA.forEach((l, i) => { const n = Number(l[0]) || Number(RULES_CUENTA[i - 1][0]); if (n <= upto) lines.push([l, n]); });
  const jit = glitch > 0 ? Math.sin(t * 91) * 10 * glitch : 0;
  return (<PhoneShell t={t} tilt={tilt} glow="#ff4a4a">
    <div style={{position: 'absolute', inset: 0, background: '#0f0f11', transform: `translateX(${jit}px)`}}>
      {gone ? <div style={{position: 'absolute', top: 600, width: '100%', textAlign: 'center'}}>
          <svg width={180} height={180} viewBox="0 0 180 180"><circle cx={90} cy={90} r={80} fill="none" stroke="#555" strokeWidth={10} /><path d="M40 140 L140 40" stroke="#555" strokeWidth={10} /></svg>
          <div style={tx({fontSize: 46, fontWeight: 900, marginTop: 30})}>Esta cuenta no existe</div>
          <div style={tx({fontSize: 28, fontWeight: 600, color: '#999', marginTop: 14})}>@ya.te.vi</div></div>
      : <>
      <div style={{opacity: dimTop ? 0.15 : 1}}>
      <div style={tx({position: 'absolute', top: 70, width: '100%', textAlign: 'center', fontSize: 34, fontWeight: 800})}>ya.te.vi</div>
      <div style={tx({position: 'absolute', top: 64, left: 40, fontSize: 44, fontWeight: 700})}>‹</div>
      <div style={{position: 'absolute', top: 160, left: 318, width: 180, height: 180, borderRadius: 90, background: '#050505', border: '4px solid #333', overflow: 'hidden'}}>
        <svg width={180} height={180} viewBox="0 0 180 180"><circle cx={90} cy={74} r={34} fill="#1d1d20" /><path d="M24 180 Q30 116 90 116 Q150 116 156 180 Z" fill="#1d1d20" />
          <circle cx={78} cy={72} r={5} fill="#ff1e2a" opacity={Math.sin(t * 5) > 0 ? 1 : 0} /><circle cx={102} cy={72} r={5} fill="#ff1e2a" opacity={Math.sin(t * 5) > 0 ? 1 : 0} /></svg></div>
      <div style={tx({position: 'absolute', top: 360, width: '100%', textAlign: 'center', fontSize: 36, fontWeight: 900})}>@ya.te.vi</div>
      <div style={{position: 'absolute', top: 430, width: '100%', display: 'flex', justifyContent: 'center', gap: 70}}>
        {[['0', 'Siguiendo'], [String(followers), followers === 1 ? 'Seguidor' : 'Seguidores'], ['0', 'Me gusta']].map(([a, b], i) =>
          <div key={i} style={{textAlign: 'center'}}><div style={tx({fontSize: 40, fontWeight: 900, color: i === 1 ? '#ff4a5a' : '#fff'})}>{a}</div><div style={tx({fontSize: 24, color: '#aaa'})}>{b}</div></div>)}</div>
      <div style={{position: 'absolute', top: 560, left: 220, width: 376, height: 74, borderRadius: 12, background: '#2a2a2e', color: '#fff', fontFamily: F, fontWeight: 800, fontSize: 30, textAlign: 'center', lineHeight: '74px'}}>Siguiendo</div>
      </div>
      <div style={{position: 'absolute', top: 680, left: 50, right: 40}}>
        <div style={tx({fontSize: 30, fontWeight: 900, color: '#ff4a5a', marginBottom: 10})}>REGLAS:</div>
        {lines.map(([l, n], i) => <div key={i} style={tx({fontSize: 31, fontWeight: 700, lineHeight: '44px', whiteSpace: 'pre', color: hi === n ? '#ffd23a' : '#eaeaea',
          background: hi === n ? 'rgba(255,40,60,.25)' : 'none'})}>{l}</div>)}
        {five > 0 && <div style={tx({fontSize: 31, fontWeight: 900, lineHeight: '44px', color: '#ff3a3a', opacity: five, whiteSpace: 'pre', marginTop: 6,
          transform: `translateX(${Math.sin(t * 77) * 6 * (1 - five)}px)`})}>{'5. La cuenta se va cuando tenga\n    un dueño nuevo.'}</div>}
      </div>
      <div style={{position: 'absolute', top: 1160, left: 0, right: 0, height: 2, background: '#333'}} />
      <div style={{position: 'absolute', top: 1176, left: 6, right: 6, display: 'flex', gap: 6}}>
        {[0, 1, 2].map(i => <div key={i} style={{flex: 1, height: 400, background: i < vids ? ['#1b2a1b', '#1b1d2a', '#2a1214'][i] : '#151517', position: 'relative', overflow: 'hidden'}}>
          {i < vids && <svg width="100%" height="100%" viewBox="0 0 260 400" preserveAspectRatio="none">
            {i === 0 && <g><rect x={40} y={60} width={180} height={300} fill="#3a2016" />{[0, 1, 2].map(r => [0, 1].map(c => <rect key={`${r}${c}`} x={60 + c * 80} y={90 + r * 90} width={60} height={60} fill={r === 1 && c === 0 ? '#ffd98a' : '#0e1220'} />))}
              <path d="M82 240 L82 190 Q90 176 98 190 L98 240 Z" fill="#000" /></g>}
            {i === 1 && <g><path d="M20 260 L240 200 L240 380 L20 380 Z" fill="#2a2030" /><rect x={60} y={230} width={140} height={60} rx={10} fill="#8a2f2a" /><path d="M200 120 L206 300" stroke="#9a9d95" strokeWidth={10} /><circle cx={204} cy={112} r={14} fill="#9a9d95" /></g>}
            {i === 2 && <g><circle cx={130} cy={190} r={60} fill="#9a9d95" /><circle cx={110} cy={180} r={14} fill="#000" /><circle cx={150} cy={180} r={14} fill="#000" /><rect x={14} y={14} width={86} height={34} rx={6} fill="#ff1e3c" /></g>}
          </svg>}
          {i < vids && <div style={tx({position: 'absolute', left: 12, bottom: 10, fontSize: 24, fontWeight: 800})}>▷ 1</div>}</div>)}
      </div></>}
      {pick > 0 && <div style={{position: 'absolute', inset: 0, background: `rgba(0,0,0,${0.7 * pick})`}}>
        <div style={{position: 'absolute', left: 60, right: 60, top: 330, borderRadius: 30, background: '#1c1c20', border: '4px solid #ff2a3a', padding: '40px 30px', opacity: pick, transform: `scale(${0.85 + 0.15 * pick})`}}>
          <div style={tx({fontSize: 44, fontWeight: 900, textAlign: 'center', color: '#ff4a5a'})}>¿NUEVO DUEÑO?</div>
          {[['Tú', '#33505f', you], ['Tomás', '#3f7fc4', 0]].map(([n, c, k]: any, i) => <div key={i} style={{marginTop: 34, height: 130, borderRadius: 20, background: k > 0.9 ? '#ff2a3a' : '#2c2c32', display: 'flex', alignItems: 'center', padding: '0 30px'}}>
            <div style={{width: 90, height: 90, borderRadius: 45, background: c, border: '4px solid #fff'}} /><div style={tx({fontSize: 48, fontWeight: 900, marginLeft: 30})}>{n}</div></div>)}
        </div>
        {kid > 0 && <svg style={{position: 'absolute', left: 0, top: 0}} width={816} height={1616}><g transform={`translate(${600 - 40 * kid},${1616 - 1000 * kid}) rotate(-18)`}>
          <rect x={-34} y={0} width={68} height={500} rx={34} fill="#d79a72" /><ellipse cx={0} cy={22} rx={22} ry={26} fill="#f0c4a4" /></g></svg>}
        {you > 0 && <svg style={{position: 'absolute', left: 0, top: 0}} width={816} height={1616}><g transform={`translate(${260},${1616 - 1090 * you}) rotate(14)`}>
          <rect x={-44} y={0} width={88} height={700} rx={44} fill="#c08661" /><ellipse cx={0} cy={28} rx={28} ry={32} fill="#e2b090" /></g></svg>}
      </div>}
    </div>
  </PhoneShell>);
};
// el edificio de ladrillo visto desde la calle, de noche y con lluvia (Bogotá). Tu ventana (3er piso, al centro) prendida;
// who = 'thing' (la cosa parada mirando la cámara) | 'you' (tú, parado, mirando para afuera) | 'none'; near = tamaño de la figura
export const Fachada: React.FC<{t: number; who?: 'thing' | 'you' | 'none'; lit?: boolean; dawn?: boolean}> = ({t, who = 'thing', lit = true, dawn = false}) => {
  const rnd = (i: number) => Math.abs(Math.sin(i * 77.7) * 4375.5) % 1;
  return (<Frame bg={dawn ? '#8090a8' : '#070a14'}>
    <defs><linearGradient id="rcsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={dawn ? '#5c6c88' : '#05070e'} /><stop offset="1" stopColor={dawn ? '#c9a088' : '#151d34'} /></linearGradient>
      <radialGradient id="rclamp" cx="0.5" cy="0.1" r="0.6"><stop offset="0" stopColor="#ffcf7a" stopOpacity="0.55" /><stop offset="1" stopColor="#ffcf7a" stopOpacity="0" /></radialGradient></defs>
    <rect width={FW} height={FH} fill="url(#rcsky)" />
    <path d="M0 360 Q160 250 320 300 Q470 190 640 280 Q820 200 1080 300 L1080 700 L0 700 Z" fill={dawn ? '#4e5a6e' : '#0b1122'} />
    <rect x={90} y={300} width={900} height={1400} fill={dawn ? '#8f4a30' : '#4a2518'} />
    {[...Array(46)].map((_, i) => <rect key={i} x={90} y={320 + i * 30} width={900} height={3} fill="#000" opacity={0.2} />)}
    <rect x={70} y={280} width={940} height={34} fill="#2e160e" />
    {[0, 1, 2, 3, 4].map(f => [0, 1, 2].map(c => { const x = 160 + c * 290, y = 380 + f * 260; const mine = f === 2 && c === 1;
      const on = mine ? lit : rnd(f * 3 + c) > 0.82 && !dawn;
      return (<g key={`${f}${c}`}>
        <rect x={x} y={y} width={180} height={170} fill={mine && lit ? '#ffd98a' : on ? '#d9a45a' : dawn ? '#9aaabd' : '#0c1020'} />
        {mine && lit && <rect x={x} y={y} width={180} height={170} fill="url(#rclamp)" />}
        {mine && lit && <path d={`M${x} ${y} L${x + 50} ${y} Q${x + 40} ${y + 90} ${x + 56} ${y + 170} L${x} ${y + 170} Z M${x + 180} ${y} L${x + 132} ${y} Q${x + 142} ${y + 90} ${x + 126} ${y + 170} L${x + 180} ${y + 170} Z`} fill="#c45a4a" opacity={0.85} />}
        {mine && who === 'thing' && <g transform={`translate(${x + 92},${y + 172}) scale(0.105)`}><Grabador t={t} x={0} y={0} dark={1} phone={1} grin={1} tilt={18} /></g>}
        {mine && who === 'you' && <g transform={`translate(${x + 90},${y + 172}) scale(0.22)`}><Body t={0} x={0} y={0} skin="#a3aab0" /></g>}
        <rect x={x - 8} y={y + 170} width={196} height={14} fill="#2a140c" /><path d={`M${x + 90} ${y} V${y + 170} M${x} ${y + 85} H${x + 180}`} stroke="#2a140c" strokeWidth={7} />
      </g>); }))}
    {/* portería, andén y poste */}
    <rect x={430} y={1560} width={220} height={140} fill="#141820" /><rect x={430} y={1560} width={220} height={20} fill="#2a2e38" />
    <rect x={0} y={1700} width={FW} height={220} fill={dawn ? '#5a5f66' : '#17191f'} /><rect x={0} y={1700} width={FW} height={14} fill="#2b2e36" />
    <rect x={930} y={900} width={22} height={820} fill="#1e2028" /><path d="M940 910 Q900 870 840 880" stroke="#1e2028" strokeWidth={16} fill="none" />
    <ellipse cx={840} cy={890} rx={34} ry={12} fill="#ffcf7a" /><path d="M820 896 L700 1700 L1000 1700 L860 896 Z" fill="#ffcf7a" opacity={0.08} />
    {!dawn && [...Array(80)].map((_, i) => { const x = (i * 157) % 1080, y = ((i * 263) + t * 1500) % 1920;
      return <path key={i} d={`M${x} ${y} l-8 46`} stroke="#9fb4e0" strokeWidth={2.5} opacity={0.33} />; })}
  </Frame>);
};
// tu cuarto visto desde la esquina del techo (como cámara de seguridad): tú acostado con el celular en la cara;
// thing 0..1 = la cosa se asoma detrás del espaldar con su celular. kids = vista desde el techo de la cama de Tomás (los dos abrazados);
// look = Tomás mira para arriba (a la cámara); live = linterna
export const CuartoCam: React.FC<{t: number; thing?: number; kids?: boolean; look?: number; dark?: number; empty?: boolean}> = ({t, thing = 0, kids = false, look = 0, dark = 0, empty = false}) => {
  if (kids) return (<Frame bg="#0a0d14">
    <rect width={FW} height={FH} fill="#2a2018" />{[...Array(12)].map((_, i) => <rect key={i} x={i * 96} y={0} width={4} height={FH} fill="#1c150e" />)}
    <rect x={150} y={330} width={780} height={1300} rx={30} fill="#3a5a8a" />
    <rect x={180} y={360} width={720} height={260} rx={40} fill="#e9e3d6" />
    <path d="M180 760 Q540 700 900 760 L900 1600 L180 1600 Z" fill="#8fd16a" />
    {[0, 1, 2, 3].map(i => <path key={i} d={`M${260 + (i % 2) * 300} ${900 + i * 160} q40 -30 70 0 q20 -40 50 0`} stroke="#6aa84a" strokeWidth={10} fill="none" />)}
    {/* Tomás (izquierda) y tú (derecha), cabezas vistas desde arriba */}
    <g transform="translate(410,560)"><circle r={120} fill="#d79a72" /><path d="M-120 -10 Q-120 -130 0 -130 Q120 -130 120 -10 Q80 -80 0 -80 Q-80 -80 -120 -10 Z" fill="#3a2414" opacity={1 - look} />
      {look > 0.2 && <g opacity={look}><circle cx={-40} cy={10} r={24} fill="#fff" /><circle cx={40} cy={10} r={24} fill="#fff" /><circle cx={-40} cy={8} r={12} fill="#111" /><circle cx={40} cy={8} r={12} fill="#111" />
        <ellipse cx={0} cy={70} rx={26} ry={30} fill="#3a1414" /><path d="M-110 -40 Q-100 -120 0 -124 Q100 -120 110 -40 Q70 -90 0 -90 Q-70 -90 -110 -40 Z" fill="#3a2414" /></g>}</g>
    <g transform="translate(680,580)"><circle r={130} fill="#c08661" /><path d="M-130 20 Q-140 -130 0 -136 Q140 -130 130 20 Q100 -60 0 -40 Q-100 -60 -130 20 Z" fill="#241712" /></g>
    <path d="M330 700 Q420 640 520 690 L760 700 Q840 650 880 720 L880 800 L330 800 Z" fill="#33505f" />
    <rect x={520} y={820} width={110} height={170} rx={16} fill="#111" transform="rotate(-20 575 905)" /><ellipse cx={575} cy={905} rx={150} ry={120} fill="#7fb0ff" opacity={0.15} />
    <rect width={FW} height={FH} fill="#000" opacity={0.25 + 0.7 * dark} />
  </Frame>);
  return (<Frame bg="#0a0d14">
    {/* paredes en perspectiva desde la esquina de arriba */}
    <path d="M0 0 L1080 0 L1080 520 L540 760 L0 520 Z" fill="#1e2638" />
    <path d="M0 520 L540 760 L540 1920 L0 1920 Z" fill="#232c40" /><path d="M1080 520 L540 760 L540 1920 L1080 1920 Z" fill="#1a2234" />
    <path d="M0 1100 L540 1400 L1080 1100 L1080 1920 L0 1920 Z" fill="#2a2016" />
    {[...Array(8)].map((_, i) => <path key={i} d={`M${-200 + i * 180} 1920 L${540 + (i - 4) * 40} 1400`} stroke="#1c150e" strokeWidth={4} />)}
    {/* ventana con lluvia */}
    <path d="M700 720 L960 610 L960 980 L700 1080 Z" fill="#0b1226" stroke="#3a2a1c" strokeWidth={12} />
    <path d="M700 720 L960 610 L960 980 L700 1080 Z" fill="#c45a4a" opacity={0.35} />
    {/* puerta */}
    <path d="M120 600 L360 720 L360 1260 L120 1160 Z" fill="#4a2e1d" stroke="#2e1c12" strokeWidth={10} /><circle cx={330} cy={980} r={10} fill="#c9c4b8" />
    {/* cama en diagonal, espaldar contra la pared derecha */}
    <path d="M300 1360 L640 1170 L1000 1370 L660 1600 Z" fill="#5a3a24" />
    <path d="M310 1330 L640 1150 L990 1340 L660 1560 Z" fill="#8a2f2a" />
    <path d="M760 1190 L640 1120 L990 1300 L990 1360 Z" fill="#3a2214" />
    <rect x={640} y={980} width={360} height={160} fill="#3a2214" transform="skewY(30)" />
    {/* la cosa detrás del espaldar */}
    {thing > 0 && <g transform={`translate(900,${1360 + 60 * (1 - thing)}) scale(0.62)`} opacity={Math.min(1, thing * 1.4)}><Grabador t={t} x={0} y={0} phone={thing} grin={0.9} tilt={-20} /></g>}
    {!empty && <g>
      <ellipse cx={790} cy={1300} rx={70} ry={60} fill="#c08661" /><path d="M730 1290 Q740 1230 800 1236 Q850 1246 856 1290 Q820 1262 790 1270 Q760 1262 730 1290 Z" fill="#241712" />
      <path d="M560 1440 Q700 1300 840 1350 L900 1420 Q760 1480 640 1520 Z" fill="#33505f" />
      <rect x={690} y={1330} width={50} height={84} rx={8} fill="#111" transform="rotate(30 715 1372)" /><ellipse cx={740} cy={1320} rx={90} ry={60} fill="#7fb0ff" opacity={0.25} /></g>}
    <rect width={FW} height={FH} fill="#000" opacity={0.2 + 0.7 * dark} />
  </Frame>);
};
// pasillo del apartamento: tú corres hacia la cámara (you 0..1), detrás algo camina a tu ritmo (thing 0..1)
export const Pasillo: React.FC<{t: number; you?: number; thing?: number; dark?: number}> = ({t, you = 0.5, thing = 0, dark = 0}) => (<Frame bg="#06080e">
  <path d="M0 0 L400 640 L680 640 L1080 0 Z" fill="#161c2a" /><path d="M0 1920 L400 1280 L680 1280 L1080 1920 Z" fill="#2a2018" />
  <path d="M0 0 L400 640 L400 1280 L0 1920 Z" fill="#202a3e" /><path d="M1080 0 L680 640 L680 1280 L1080 1920 Z" fill="#1a2232" />
  <rect x={400} y={640} width={280} height={640} fill="#0b0f18" /><rect x={470} y={700} width={140} height={200} fill="#c45a4a" opacity={0.3} />
  {[0, 1].map(i => <path key={i} d={`M${90 + i * 170} ${330 + i * 180} L${90 + i * 170} ${1590 - i * 180} L${200 + i * 120} ${1420 - i * 140} L${200 + i * 120} ${420 + i * 150} Z`} fill="#4a2e1d" />)}
  <path d="M900 420 L900 1500 L800 1380 L800 520 Z" fill="#4a2e1d" />
  {thing > 0 && <Grabador t={t} x={780} y={1300 + 80 * thing} s={0.3 + 0.18 * thing} walk={1} phone={1} grin={1} dark={0.4} op={Math.min(1, thing * 1.5)} />}
  {you >= 0 && <Body t={t} x={540} y={1380 + 500 * you} s={0.9 + 1.2 * you} walk={1.2} />}
  {dark > 0 && <rect width={FW} height={FH} fill="#000" opacity={0.9 * dark} />}
</Frame>);

// ================= «Las reglas del cuarto escondido» (12-dic) =================
// papel de colgadura viejo (verde con flores) como <pattern>; id único por escena (puede haber dos en pantalla)
const WallPaper: React.FC<{id: string; s?: number; dark?: boolean}> = ({id, s = 1, dark = false}) => (
  <pattern id={id} width={120 * s} height={170 * s} patternUnits="userSpaceOnUse">
    <rect width={120 * s} height={170 * s} fill={dark ? '#2c3b30' : '#4c6a50'} />
    <rect x={56 * s} width={8 * s} height={170 * s} fill={dark ? '#26342a' : '#44604a'} />
    {[[30, 40], [90, 125]].map(([x, y], k) => <g key={k} transform={`translate(${x * s},${y * s}) scale(${s})`}>
      {[0, 1, 2, 3, 4].map(i => <ellipse key={i} cx={0} cy={-13} rx={7} ry={13} fill={dark ? '#7a7a5e' : '#cfc49a'} opacity={0.75} transform={`rotate(${i * 72})`} />)}
      <circle r={6} fill={dark ? '#7a4a3a' : '#b46a4a'} /><path d="M0 14 q-10 22 -24 30 M0 14 q8 18 20 22" stroke={dark ? '#3a4a3a' : '#6e8a5e'} strokeWidth={3} fill="none" /></g>)}
  </pattern>);
// la pared de tu cuarto: papel de colgadura, grieta, clóset (closet 0..1 lo corre), puertica con candado por tu lado (open, lock),
// cemento (cement 0..1 de abajo para arriba), cara que se infla en el papel (bulge 0..1 en bx,by), papel roto con dedos (rip 0..1, grab),
// bed = espaldar de tu cama con tu cabeza adelante (scared), knock = vibración, eyes = ojos en lo negro de la puertica, dark
export const Pared: React.FC<{t: number; closet?: number; open?: number; lock?: boolean; cement?: number; bulge?: number; bx?: number; by?: number; rip?: number; grab?: number;
  bed?: boolean; knock?: number; eyes?: number; dark?: number; crack?: boolean; lamp?: boolean; id?: string; plain?: boolean}> =
  ({t, plain = false, closet = 0, open = 0, lock = true, cement = 0, bulge = 0, bx = 540, by = 700, rip = 0, grab = 0, bed = false, knock = 0, eyes = 0, dark = 0, crack = true, lamp = true, id = 'pa'}) => {
  const kn = knock > 0 ? Math.max(0, Math.sin(t * 22)) * knock : 0;
  const cx = closet * 560; const pd = 1 - 0.85 * open;
  const br = Math.sin(t * 2.2) * 0.5 + 0.5;
  return (<Frame bg="#0a0c12">
    <defs><WallPaper id={id + 'w'} />
      <radialGradient id={id + 'l'} cx="0.15" cy="0.55" r="0.8"><stop offset="0" stopColor="#ffcf8a" stopOpacity={lamp ? 0.35 : 0} /><stop offset="1" stopColor="#ffcf8a" stopOpacity="0" /></radialGradient>
      <radialGradient id={id + 'b'} cx="0.4" cy="0.35" r="0.6"><stop offset="0" stopColor="#fff" stopOpacity="0.35" /><stop offset="0.6" stopColor="#fff" stopOpacity="0" /></radialGradient></defs>
    <g transform={`translate(${kn * 5},0)`}>
      <rect width={FW} height={1500} fill={`url(#${id}w)`} />
      <rect width={FW} height={1500} fill="#0b1020" opacity={0.35} />
      {/* manchas de humedad viejas */}
      <ellipse cx={880} cy={260} rx={180} ry={110} fill="#2a2a1a" opacity={0.25} /><ellipse cx={150} cy={1350} rx={200} ry={90} fill="#2a2a1a" opacity={0.3} />
      {crack && <path d="M250 520 l20 40 l-14 30 l26 50 l-10 40 l22 46 l-6 30" stroke="#0a0a08" strokeWidth={7} fill="none" strokeLinejoin="round" />}
      {/* piso y guardaescoba */}
      <rect y={1500} width={FW} height={420} fill="#3a2616" />{[...Array(6)].map((_, i) => <rect key={i} x={0} y={1540 + i * 66} width={FW} height={5} fill="#24170c" />)}
      <rect y={1470} width={FW} height={34} fill="#5a3a22" />
      {!plain && <g>{/* puertica: del tamaño de un niño, con candado por tu lado */}
      <rect x={380} y={1000} width={320} height={470} fill="#000" />
      {eyes > 0 && <g opacity={eyes}><circle cx={500} cy={1180} r={7} fill="#f4f0e0" /><circle cx={575} cy={1182} r={7} fill="#f4f0e0" /></g>}
      <g transform={`translate(380,0) scale(${pd},1) translate(-380,0)`}>
        <rect x={380} y={1000} width={320} height={470} fill={`url(#${id}w)`} /><rect x={380} y={1000} width={320} height={470} fill="#000" opacity={0.25} />
        <rect x={380} y={1000} width={320} height={470} fill="none" stroke="#1c1408" strokeWidth={6} strokeDasharray="18 8" />
        <circle cx={660} cy={1240} r={12} fill="#8a7a4a" />
      </g>
      {lock && open < 0.05 && <g><rect x={672} y={1200} width={70} height={20} rx={4} fill="#9a9a9a" />
        <path d="M712 1218 v-22 a18 18 0 0 1 36 0 v22" stroke="#bdbdbd" strokeWidth={8} fill="none" /><rect x={700} y={1214} width={60} height={56} rx={8} fill="#c9a24a" /><circle cx={730} cy={1240} r={7} fill="#3a2a10" /></g>}
      {cement > 0 && <g><clipPath id={id + 'c'}><rect x={370} y={1475 - 490 * cement} width={340} height={490 * cement} /></clipPath>
        <g clipPath={`url(#${id}c)`}><rect x={370} y={990} width={340} height={490} fill="#8e8c86" />
          {[...Array(9)].map((_, i) => <path key={i} d={`M${380 + (i % 3) * 20} ${1010 + i * 52} q150 ${-18 + (i % 2) * 30} 310 ${4}`} stroke="#6e6c66" strokeWidth={8} fill="none" />)}</g></g>}
      {/* el clóset (ropero de madera) se corre a la derecha */}
      <g transform={`translate(${cx},0)`}>
        <rect x={300} y={420} width={480} height={1060} fill="#4a2e1a" /><rect x={300} y={420} width={480} height={40} fill="#5e3c22" />
        <rect x={320} y={480} width={210} height={960} fill="#553520" stroke="#3a2212" strokeWidth={8} /><rect x={550} y={480} width={210} height={960} fill="#553520" stroke="#3a2212" strokeWidth={8} />
        <circle cx={515} cy={960} r={10} fill="#c9a24a" /><circle cx={565} cy={960} r={10} fill="#c9a24a" />
        <rect x={740} y={420} width={40} height={1060} fill="#2e1c10" opacity={0.6} />
      </g></g>}
      {/* la cara que se infla en el papel */}
      {bulge > 0 && <g transform={`translate(${bx},${by}) scale(${0.6 + 0.4 * bulge})`} opacity={clamp(bulge * 1.4)}>
        <ellipse cx={0} cy={0} rx={210} ry={300} fill={`url(#${id}b)`} />
        <ellipse cx={24} cy={30} rx={190} ry={285} fill="#000" opacity={0.22} />
        <ellipse cx={-70} cy={-40} rx={52} ry={66} fill="#000" opacity={0.45} /><ellipse cx={70} cy={-40} rx={52} ry={66} fill="#000" opacity={0.45} />
        <ellipse cx={0} cy={150} rx={60} ry={70 + 20 * br} fill="#000" opacity={0.5} />
        {[...Array(10)].map((_, i) => { const a = i / 10 * 6.28; return <path key={i} d={`M${Math.cos(a) * 200} ${Math.sin(a) * 290} L${Math.cos(a) * 300} ${Math.sin(a) * 400}`} stroke="#000" strokeWidth={3} opacity={0.3} />; })}
        <path d="M-80 -150 Q0 -190 80 -150" stroke="#fff" strokeWidth={8} opacity={0.25} fill="none" /></g>}
      {/* papel roto y los dedos que salen */}
      {rip > 0 && <g transform={`translate(${bx},${by})`}>
        <path transform={`scale(${1.4})`} d={`M-${150 * rip} -${40 * rip} l40 -${60 * rip} l50 ${20 * rip} l40 -${70 * rip} l60 ${50 * rip} l50 -${30 * rip} l${30 * rip} ${80 * rip} l-20 ${60 * rip} l${20 * rip} ${50 * rip} l-${60 * rip} ${40 * rip} l-50 -${20 * rip} l-60 ${30 * rip} l-${40 * rip} -${60 * rip} Z`} fill="#000" />
        {[-110, -55, 0, 55, 110].map((x, i) => { const L = (200 + 170 * grab) * rip; const a = (i - 2) * 16 + Math.sin(t * 7 + i) * 5;
          const d = `M0 0 L${-6} ${L * 0.4} L${4} ${L * 0.72} L-6 ${L}`;
          return <g key={i} transform={`translate(${x * rip},${10}) rotate(${a})`}>
            <path d={d} stroke="#0a0a08" strokeWidth={24} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d={d} stroke="#c9c6b4" strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d={`M${-12} ${L * 0.4} h14 M${-2} ${L * 0.72} h14`} stroke="#7a786a" strokeWidth={4} />
            <path d={`M-6 ${L} l-3 26`} stroke="#2a2418" strokeWidth={11} strokeLinecap="round" /></g>; })}
        {[...Array(6)].map((_, i) => <path key={i} d={`M${-150 + i * 60} ${-40 + (i % 2) * 30} q${10} ${40} ${-6} ${80}`} stroke="#cfc49a" strokeWidth={10} opacity={0.7} fill="none" />)}
      </g>}
      {/* espaldar de la cama y tú sentado adelante */}
      {bed && <g>
        <rect x={120} y={1000} width={840} height={520} rx={30} fill="#5a3a24" /><rect x={150} y={1030} width={780} height={60} rx={20} fill="#6e4a2e" />
        {[0, 1, 2, 3, 4].map(i => <rect key={i} x={200 + i * 150} y={1110} width={40} height={380} fill="#4a2e1a" />)}
        <path d="M300 1920 Q300 1300 400 1240 Q540 1190 680 1240 Q780 1300 780 1920 Z" fill="#33505f" />
        <path d="M460 1220 L455 1090 L625 1090 L620 1220 Q540 1250 460 1220 Z" fill="#b47c57" />
        <ellipse cx={540} cy={900} rx={150} ry={185} fill="#cc9169" />
        <path d={`M388 880 Q380 690 540 690 Q700 690 692 880 Q660 780 540 770 Q420 780 388 880 Z`} fill="#241712" transform={grab > 0 ? `translate(0,${-30 * grab}) rotate(${-6 * grab} 540 760)` : undefined} />
        <ellipse cx={485} cy={900} rx={30} ry={36 + 10 * clamp(grab + 0.4)} fill="#f4efe6" /><ellipse cx={595} cy={900} rx={30} ry={36 + 10 * clamp(grab + 0.4)} fill="#f4efe6" />
        <circle cx={485} cy={904} r={12} fill="#160c06" /><circle cx={595} cy={904} r={12} fill="#160c06" />
        <ellipse cx={540} cy={1010} rx={30} ry={18 + 26 * clamp(grab)} fill="#3a1414" />
      </g>}
      <rect width={FW} height={FH} fill={`url(#${id}l)`} />
    </g>
    {dark > 0 && <rect width={FW} height={FH} fill="#000" opacity={dark} />}
  </Frame>);
};
// la grieta del papel de colgadura de cerca; eye 0..1 = el ojo del otro lado (look mueve la pupila)
export const Grieta: React.FC<{t: number; eye?: number; look?: number; id?: string}> = ({t, eye = 0, look = 0, id = 'gr'}) => (<Frame bg="#0a0c12">
  <defs><WallPaper id={id + 'w'} s={3.2} /><clipPath id={id + 'k'}><path d="M520 250 L600 420 L540 560 L640 760 L560 920 L660 1100 L600 1260 L640 1500 L560 1500 L520 1260 L470 1100 L540 920 L450 760 L520 560 L440 420 Z" /></clipPath></defs>
  <rect width={FW} height={FH} fill={`url(#${id}w)`} /><rect width={FW} height={FH} fill="#0b1020" opacity={0.4} />
  <path d="M520 250 L600 420 L540 560 L640 760 L560 920 L660 1100 L600 1260 L640 1500 L560 1500 L520 1260 L470 1100 L540 920 L450 760 L520 560 L440 420 Z" fill="#000" stroke="#1a1408" strokeWidth={10} />
  <g clipPath={`url(#${id}k)`} opacity={eye}>
    <ellipse cx={550} cy={840} rx={150} ry={110} fill="#d8d2bc" />
    {[0, 1, 2, 3, 4].map(i => <path key={i} d={`M${410 + i * 10} ${790 + i * 25} q40 ${10 - i * 6} 70 ${-4 + i * 3}`} stroke="#b03030" strokeWidth={3} fill="none" />)}
    <circle cx={550 + look * 30} cy={840} r={50} fill="#1a1410" /><circle cx={550 + look * 30} cy={840} r={8 + 4 * Math.sin(t * 3)} fill="#f4f0e0" />
  </g>
  {[...Array(5)].map((_, i) => <path key={i} d={`M${470 + i * 30} ${300 + i * 260} l${-80 + i * 30} ${30}`} stroke="#cfc49a" strokeWidth={6} opacity={0.5} />)}
</Frame>);
// el cuartico escondido por dentro: ladrillo, colchón, platos, dibujos tuyos durmiendo (others = de otras personas), la hoja de reglas,
// who 0..1 = la cosa doblada al fondo con los ojos; light = linterna desde la puertica; dark; you = tú sentado en el colchón (encerrado)
export const Cuartico: React.FC<{t: number; who?: number; light?: number; dark?: number; others?: boolean; sheet?: boolean; you?: boolean; hug?: number}> =
  ({t, who = 0, light = 0.6, dark = 0, others = false, sheet = true, you = false, hug = 0}) => {
  const hair = ['#241712', '#7a4a2a', '#c9c2b0', '#3a2414', '#111'];
  return (<Frame bg="#050403">
    <defs><radialGradient id="cql" cx="0.45" cy="0.75" r="0.75"><stop offset="0" stopColor="#ffe9b8" stopOpacity={0.5 * light} /><stop offset="1" stopColor="#ffe9b8" stopOpacity="0" /></radialGradient></defs>
    {/* ladrillo viejo y techo bajo */}
    <rect width={FW} height={1500} fill="#3a2a20" />
    {[...Array(26)].map((_, r) => [...Array(7)].map((_, c) => <rect key={r + '-' + c} x={c * 170 - (r % 2) * 85} y={r * 58} width={160} height={50} fill={(r + c) % 3 ? '#4a3426' : '#433024'} />))}
    <path d="M0 0 L1080 0 L1080 180 L0 320 Z" fill="#1a120c" />
    <rect y={1500} width={FW} height={420} fill="#22180f" />
    {/* dibujos pegados */}
    {[[120, 420, -6], [330, 370, 4], [560, 430, -3], [800, 380, 7], [140, 820, 5], [820, 800, -5], [380, 880, 3]].map(([x, y, r], i) => (
      <g key={i} transform={`translate(${x},${y}) rotate(${r})`}>
        <rect x={0} y={0} width={190} height={240} fill="#e8e2cc" /><rect x={80} y={-10} width={30} height={22} fill="#d8cf98" opacity={0.8} />
        <ellipse cx={95} cy={170} rx={70} ry={24} fill="none" stroke="#3a3a3a" strokeWidth={4} />
        <circle cx={78} cy={138} r={30} fill="none" stroke="#3a3a3a" strokeWidth={4} />
        <path d={`M48 ${130} q30 -36 60 -4`} stroke={others ? hair[i % 5] : '#241712'} strokeWidth={10} fill="none" />
        <path d="M66 140 q6 4 12 0 M86 140 q6 4 12 0" stroke="#3a3a3a" strokeWidth={3} fill="none" />
        {others && i % 2 === 0 && <path d="M50 150 q-10 40 6 60 M106 150 q14 40 -2 60" stroke={hair[i % 5]} strokeWidth={8} fill="none" />}
        <text x={95} y={225} textAnchor="middle" fontFamily={F} fontStyle="italic" fontSize={20} fill="#555">{others ? ['1979', '1986', '1994', '2003', '2011', '2017', '2024'][i] : '3:00'}</text>
      </g>))}
    {/* la hoja de reglas */}
    {sheet && <g transform="translate(560,700) rotate(-4)"><rect x={0} y={0} width={220} height={290} fill="#efe6c8" />
      {[...Array(8)].map((_, i) => <path key={i} d={`M20 ${40 + i * 30} h${150 + (i % 3) * 20}`} stroke="#1d2a6b" strokeWidth={4} opacity={0.7} />)}
      <rect x={90} y={-12} width={40} height={24} fill="#d8cf98" /></g>}
    {/* colchón, platos y la vela */}
    <path d="M60 1560 L1020 1560 L1060 1760 L20 1760 Z" fill="#8a7a5a" /><path d="M60 1560 L1020 1560 L1020 1600 L60 1600 Z" fill="#a89a74" />
    {[...Array(5)].map((_, i) => <ellipse key={i} cx={180 + i * 180} cy={1660} rx={60} ry={30} fill="#5a4a30" opacity={0.4} />)}
    {[[140, 1820], [300, 1850], [820, 1830]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={80} ry={26} fill="#d8d4c8" /><ellipse cx={x} cy={y} rx={50} ry={15} fill="#6a5a3a" /></g>)}
    <rect x={930} y={1430} width={26} height={70} fill="#e8e0c8" /><ellipse cx={943} cy={1416} rx={9} ry={18} fill="#ffb04a" opacity={0.9 * light} />
    {/* la cosa doblada al fondo */}
    {who > 0 && <g opacity={clamp(who * 1.3)} transform="translate(800,1500)">
      <path d="M-170 0 Q-200 -260 -60 -420 Q60 -520 160 -380 Q220 -260 180 0 Z" fill="#6e7860" />
      <path d="M-120 -300 L-260 -120 L-200 40 M120 -320 L260 -140 L220 40" stroke="#5e6850" strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx={20} cy={-470} rx={110} ry={140} fill="#6e7860" />
      <ellipse cx={-20} cy={-490} rx={30} ry={38} fill="#000" /><ellipse cx={60} cy={-490} rx={30} ry={38} fill="#000" />
      <circle cx={-18} cy={-486} r={6} fill="#f4f0e0" /><circle cx={62} cy={-486} r={6} fill="#f4f0e0" />
      <path d="M-40 -400 Q20 -370 80 -400" stroke="#000" strokeWidth={8} fill="none" /></g>}
    {/* tú, sentado en el colchón, y los brazos que te abrazan */}
    {you && <g transform="translate(400,1560)">
      <path d="M-170 0 Q-160 -300 0 -330 Q160 -300 170 0 Z" fill="#33505f" /><ellipse cx={0} cy={-430} rx={110} ry={130} fill="#cc9169" />
      <path d="M-112 -440 Q-110 -580 0 -575 Q110 -580 112 -440 Q80 -520 0 -510 Q-80 -520 -112 -440 Z" fill="#241712" />
      <ellipse cx={-40} cy={-430} rx={22} ry={30} fill="#f4efe6" /><ellipse cx={40} cy={-430} rx={22} ry={30} fill="#f4efe6" /><circle cx={-40} cy={-428} r={9} fill="#160c06" /><circle cx={40} cy={-428} r={9} fill="#160c06" />
      <ellipse cx={0} cy={-350} rx={24} ry={30} fill="#3a1414" />
      {hug > 0 && <g opacity={clamp(hug * 1.5)}>{[0, 1].map(i => <path key={i} d={`M${300} ${-420 + i * 120} Q${120} ${-360 + i * 120} ${-120 * hug} ${-250 + i * 110} Q${-200 * hug} ${-200 + i * 110} ${-160 * hug} ${-150 + i * 100}`} stroke="#6e7860" strokeWidth={30} fill="none" strokeLinecap="round" />)}</g>}
    </g>}
    <rect width={FW} height={FH} fill="url(#cql)" />
    <rect width={FW} height={FH} fill="#000" opacity={0.25 + 0.7 * dark} />
  </Frame>);
};
// el Inquilino de cerca: cara larga con la piel del mismo papel de colgadura, yeso pelado, ojos de hueco con un puntito,
// boca que se rasga como papel (scream), sonrisa de raja (smile), fold = se dobla como un papel
export const InquiFace: React.FC<{t: number; scream?: number; smile?: number; fold?: number; look?: number; bg?: string}> = ({t, scream = 0, smile = 0.6, fold = 0, look = 0, bg = '#040504'}) => {
  const mo = clamp(scream); const tw = Math.sin(t * 31) * 4 * mo; const tic = Math.sin(t * 1.3) * 3 + (Math.sin(t * 7.1) > 0.97 ? 6 : 0);
  const face = 'M540 110 Q800 130 820 600 Q840 1060 690 1330 Q610 1450 540 1450 Q470 1450 390 1330 Q240 1060 260 600 Q280 130 540 110 Z';
  return (<Frame bg={bg}>
    <defs><WallPaper id="iqw" s={1.6} /><clipPath id="iqc"><path d={face} /></clipPath>
      <radialGradient id="iqg" cx="0.5" cy="0.4" r="0.6"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.55" /></radialGradient></defs>
    <g transform={`translate(${tw},0) rotate(${tic + 14 * fold} 540 900) skewX(${-10 * fold})`}>
      {/* hombros y tiras de papel colgando */}
      <path d="M120 1920 Q200 1560 430 1480 L650 1480 Q880 1560 960 1920 Z" fill="url(#iqw)" /><path d="M120 1920 Q200 1560 430 1480 L650 1480 Q880 1560 960 1920 Z" fill="#000" opacity={0.35} />
      {[200, 330, 720, 860].map((x, i) => <path key={i} d={`M${x} ${1600 + (i % 2) * 40} l${-20 + i * 10} 300 l40 0 Z`} fill="#cfc49a" opacity={0.55} />)}
      <path d="M470 1300 L450 1520 L630 1520 L610 1300 Z" fill="#6e7860" />
      <path d={face} fill="#6e7860" />
      <g clipPath="url(#iqc)"><rect x={200} y={100} width={680} height={1400} fill="url(#iqw)" opacity={0.85} />
        {/* yeso pelado */}
        <path d="M300 420 q60 -40 120 10 q-20 70 -90 60 Z M640 980 q80 -30 140 40 q-60 80 -130 30 Z M420 1180 q40 -20 70 20 q-30 30 -70 -20 Z" fill="#b9b4a4" />
        <rect x={200} y={100} width={680} height={1400} fill="url(#iqg)" />
        {fold > 0 && [0, 1, 2].map(i => <path key={i} d={`M200 ${500 + i * 300} L880 ${400 + i * 320}`} stroke="#000" strokeWidth={10} opacity={0.4 * fold} />)}</g>
      <path d="M380 380 l40 60 l-30 50 M700 300 l-30 70 l30 40 M320 980 q30 70 50 150" stroke="#e8e2cc" strokeWidth={5} fill="none" opacity={0.7} />
      {/* ojos: huecos negros con un puntito blanco */}
      {[395, 685].map((x, i) => <g key={i}><path d={`M${x - 100} 700 Q${x - 90} ${590 - 20 * mo} ${x} ${600 - 30 * mo} Q${x + 100} ${600 - 20 * mo} ${x + 96} 710 Q${x + 80} ${830 + 40 * mo} ${x} ${820 + 40 * mo} Q${x - 90} ${820 + 30 * mo} ${x - 100} 700 Z`} fill="#000" />
        <circle cx={x + look * 30} cy={712} r={10 + 5 * mo} fill="#f4f0e0" /><circle cx={x + look * 30} cy={712} r={26} fill="#f4f0e0" opacity={0.12} /></g>)}
      <path d="M520 880 l-10 60 M565 880 l10 60" stroke="#3a4232" strokeWidth={9} strokeLinecap="round" />
      {mo > 0.05 ? <g>
          {/* la boca se rasga como papel */}
          <path d={`M${400 - 50 * mo} 1040 L${440 - 40 * mo} 1010 L480 1040 L520 1000 L560 1040 L600 1004 L640 1040 L${680 + 40 * mo} 1010 L${700 + 50 * mo} 1050 Q${740 + 60 * mo} ${1250 + 250 * mo} 540 ${1300 + 330 * mo} Q${340 - 60 * mo} ${1250 + 250 * mo} ${400 - 50 * mo} 1040 Z`} fill="#0a0203" />
          {[...Array(9)].map((_, i) => { const y = 1070 + i * (24 + 34 * mo); const hw = 120 + 80 * mo * Math.sin((i + 1) / 10 * 3.14);
            return <g key={i}><path d={`M${540 - hw} ${y} l34 12 l-34 12 Z`} fill="#d8cc9a" /><path d={`M${540 + hw} ${y} l-34 12 l34 12 Z`} fill="#d8cc9a" /></g>; })}
          {[...Array(6)].map((_, i) => <path key={i} d={`M${380 + i * 64} ${1040 + (i % 2) * 10} l${10} ${-40}`} stroke="#cfc49a" strokeWidth={8} />)}</g>
        : <g><path d={`M320 1080 Q540 ${1100 + 90 * smile} 760 1080`} stroke="#0a0a06" strokeWidth={16} fill="none" strokeLinecap="round" />
            {[...Array(12)].map((_, i) => <path key={i} d={`M${345 + i * 36} ${1084 + Math.sin(i / 11 * 3.14) * 84 * smile} l0 24`} stroke="#0a0a06" strokeWidth={5} />)}</g>}
      {/* mano de dedos larguísimos a un lado */}
      <g transform="translate(900,1300) rotate(-12)">{[0, 1, 2, 3].map(i => <path key={i} d={`M0 ${i * 40} Q${-60} ${-120 + i * 30} ${-40 - i * 10} ${-360 + i * 40}`} stroke="#6e7860" strokeWidth={24} fill="none" strokeLinecap="round" />)}</g>
    </g>
  </Frame>);
};
// doña Inés: la dueña del edificio. Moño canoso, gafas redondas, pañolón vinotinto, vela debajo de la cara.
// talk = boca, smile = sonrisa fría (ojos entrecerrados), candle = luz de vela, pray = reza con los ojos cerrados, old = foto vieja
export const Ines: React.FC<{t: number; talk?: number; smile?: number; candle?: number; pray?: boolean; bg?: string}> = ({t, talk = 0, smile = 0, candle = 0.8, pray = false, bg = '#0c0806'}) => {
  const sk = '#d6a888', sh = '#bb8c6c'; const mo = clamp(talk); const sm = clamp(smile);
  const bl = pray ? 1 : blinkAt(t, 3); const lid = Math.max(bl, 0.45 * sm);
  const fl = 0.85 + 0.15 * Math.sin(t * 17) * Math.sin(t * 5.3);
  return (<Frame bg={bg}>
    <defs><radialGradient id="inc" cx="0.5" cy="1.0" r="0.85"><stop offset="0" stopColor="#ffb04a" stopOpacity={0.6 * candle * fl} /><stop offset="1" stopColor="#ffb04a" stopOpacity="0" /></radialGradient></defs>
    <g transform={`translate(0,${Math.sin(t * 1.4) * 4})`}>
      {/* bata y pañolón con flecos */}
      <path d="M40 1920 Q80 1530 300 1450 Q540 1400 780 1450 Q1000 1530 1040 1920 Z" fill="#e6dcc6" />
      <path d="M40 1920 Q90 1560 330 1440 L540 1700 L750 1440 Q990 1560 1040 1920 Z" fill="#5a1a22" />
      {[...Array(14)].map((_, i) => <path key={i} d={`M${120 + i * 62} ${1880 - Math.abs(i - 6.5) * 18} l0 40`} stroke="#3e1016" strokeWidth={6} />)}
      <path d="M445 1170 L435 1460 Q540 1510 645 1460 L635 1170 Z" fill={sh} />
      <ellipse cx={282} cy={860} rx={38} ry={62} fill={sh} /><ellipse cx={798} cy={860} rx={38} ry={62} fill={sh} />
      <path d="M295 720 Q295 470 540 465 Q785 470 785 720 Q785 1010 700 1140 Q620 1230 540 1230 Q460 1230 380 1140 Q295 1010 295 720 Z" fill={sk} />
      <path d="M650 480 Q785 540 785 730 Q785 1010 700 1140 Q620 1230 540 1230 Q690 1060 700 760 Q700 580 650 480 Z" fill={sh} opacity={0.6} />
      {/* arrugas */}
      {[0, 1, 2].map(i => <path key={i} d={`M420 ${600 + i * 22} Q540 ${588 + i * 22} 660 ${600 + i * 22}`} stroke={sh} strokeWidth={5} fill="none" />)}
      <path d="M430 1000 Q410 1060 440 1110 M650 1000 Q670 1060 640 1110" stroke={sh} strokeWidth={6} fill="none" />
      <circle cx={690} cy={1010} r={9} fill="#5a3a2a" />
      {/* moño canoso */}
      <path d="M285 760 Q260 500 400 450 Q540 400 680 450 Q820 500 795 760 Q780 600 700 560 Q540 520 380 560 Q300 600 285 760 Z" fill="#d8d4cc" />
      <ellipse cx={540} cy={420} rx={120} ry={90} fill="#c8c4bc" /><path d="M450 420 q90 -50 180 0" stroke="#a8a49c" strokeWidth={6} fill="none" />
      <path d="M540 470 L540 560" stroke="#a8a49c" strokeWidth={5} />
      {/* ojos detrás de las gafas */}
      {[410, 670].map((x, i) => <g key={i}>
        <ellipse cx={x} cy={790} rx={44} ry={Math.max(3, 30 * (1 - lid))} fill="#f4efe6" />
        {lid < 0.8 && <circle cx={x} cy={792} r={16} fill="#3a2a1a" />}
        {lid > 0.05 && <path d={`M${x - 46} ${790 - 30 * (1 - lid)} Q${x} ${780 - 34 * (1 - lid)} ${x + 46} ${790 - 30 * (1 - lid)}`} stroke="#7a5038" strokeWidth={6} fill="none" />}
        <circle cx={x} cy={790} r={78} fill="#ffffff" opacity={0.08} /><circle cx={x} cy={790} r={78} fill="none" stroke="#7a6a4a" strokeWidth={8} /></g>)}
      <path d="M488 790 Q540 770 592 790" stroke="#7a6a4a" strokeWidth={8} fill="none" />
      <path d={`M350 ${700 + 10 * sm} Q410 ${680 + 20 * sm} 470 ${700}`} stroke="#a8a49c" strokeWidth={14} strokeLinecap="round" fill="none" />
      <path d={`M610 700 Q670 ${680 + 20 * sm} 730 ${700 + 10 * sm}`} stroke="#a8a49c" strokeWidth={14} strokeLinecap="round" fill="none" />
      <path d="M540 820 Q520 920 505 950 Q540 975 575 950" stroke="#a87a5a" strokeWidth={8} fill="none" strokeLinecap="round" />
      {/* boca */}
      {sm > 0.05 ? <g><path d={`M${440 - 30 * sm} 1060 Q540 ${1080 + 70 * sm} ${640 + 30 * sm} 1060 Q540 ${1110 + 40 * sm} ${440 - 30 * sm} 1060 Z`} fill="#3a1414" />
          {[...Array(7)].map((_, i) => <rect key={i} x={470 + i * 20 - 30 * sm * (i < 3 ? 1 : -0.3)} y={1066 + Math.sin(i / 6 * 3.14) * 22 * sm} width={16} height={16} fill="#e8dcb8" />)}</g>
        : mo > 0.05 ? <ellipse cx={540} cy={1070} rx={46 + 10 * mo} ry={10 + 40 * mo} fill="#3a1414" />
        : pray ? <path d={`M500 1070 Q540 ${1062 + 8 * Math.sin(t * 9)} 580 1070`} stroke="#8a4a3a" strokeWidth={9} fill="none" strokeLinecap="round" />
        : <path d="M480 1070 Q540 1080 600 1070" stroke="#8a4a3a" strokeWidth={9} fill="none" strokeLinecap="round" />}
      {/* vela en las manos, abajo */}
      {candle > 0 && <g><path d="M380 1920 Q400 1700 470 1660 L610 1660 Q680 1700 700 1920 Z" fill={sk} opacity={0.95} />
        <rect x={515} y={1460} width={50} height={220} fill="#efe6cf" /><path d="M540 1460 l0 -20" stroke="#222" strokeWidth={4} />
        <ellipse cx={540} cy={1418} rx={16 * fl} ry={34 * fl} fill="#ffcf6a" /><ellipse cx={540} cy={1428} rx={7} ry={16} fill="#fff6d0" /></g>}
    </g>
    <rect width={FW} height={FH} fill="url(#inc)" />
  </Frame>);
};
// la hoja de reglas escrita a mano (letra de doña Inés): upto = reglas que se ven, hi = la que se resalta,
// back = el respaldo con la regla 4, five 0..1 = se desdobla la parte de abajo con la regla 5 y la firma
const IN_NOTE: [number, string][] = [[0, 'Reglas para el que'], [0, 'viva en este cuarto'],
  [1, '1. Si tocan tres veces desde'], [1, '    la pared, no conteste.'], [2, '2. La puertica se cierra'], [2, '    antes de las 3:05.'],
  [3, '3. Nadie que le hable desde la'], [3, '    pared es quien dice ser.']];
export const InesSheet: React.FC<{t: number; upto?: number; hi?: number; back?: number; five?: number; shake?: number}> = ({t, upto = 3, hi = 0, back = 0, five = 0, shake = 0}) => {
  const sx = shake * Math.sin(t * 41) * 5; const shown = IN_NOTE.filter(([r]) => r <= upto); const fv = clamp(five);
  const h = 200 + shown.length * 62 + 60 + 300 * fv;
  return (<Frame bg="#0b0c10">
    <defs><WallPaper id="isw" s={1.4} dark /></defs>
    <rect width={FW} height={FH} fill="url(#isw)" />
    {back <= 0 ? <g transform={`translate(${sx},0) rotate(-2 540 800)`}>
      <rect x={90} y={300} width={900} height={h} fill="#eee2bf" /><rect x={90} y={300} width={900} height={h} fill="#8a6a2a" opacity={0.08} />
      <rect x={400} y={276} width={280} height={50} fill="#d8cf98" opacity={0.8} />
      {shown.map(([r, l], i) => { const on = hi > 0 && r === hi; const y = 400 + i * 62 + (r > 0 ? 40 : 0);
        return (<g key={i}>{on && <rect x={120} y={y - 46} width={840} height={58} fill="#ffe14a" opacity={0.6} />}
          <text x={r === 0 ? 540 : 130} y={y} textAnchor={r === 0 ? 'middle' : 'start'} fontFamily={F} fontStyle="italic" fontWeight={r === 0 ? 900 : 700}
            fontSize={r === 0 ? 48 : 40} fill="#2a2a5a" opacity={hi > 0 && !on && r > 0 ? 0.45 : 1}>{l}</text></g>); })}
      {fv > 0 && <g opacity={fv}>
        <path d={`M90 ${300 + h - 300 * fv - 10} H990`} stroke="#b8a878" strokeWidth={4} strokeDasharray="10 8" />
        <text x={130} y={300 + h - 300 * fv + 80} fontFamily={F} fontStyle="italic" fontWeight={900} fontSize={42} fill="#a01818">5. Él se calma cuando</text>
        <text x={130} y={300 + h - 300 * fv + 140} fontFamily={F} fontStyle="italic" fontWeight={900} fontSize={42} fill="#a01818">    tiene un inquilino nuevo.</text>
        <text x={950} y={300 + h - 50} textAnchor="end" fontFamily={F} fontStyle="italic" fontWeight={900} fontSize={54} fill="#2a2a5a">— Inés</text></g>}
    </g>
      : <g transform={`translate(${sx},0) rotate(2 540 800)`}>
      <rect x={90} y={360} width={900} height={640} fill="#e2d6b2" />
      {[...Array(6)].map((_, i) => <ellipse key={i} cx={200 + (i * 137) % 700} cy={450 + (i * 211) % 480} rx={70 + i * 8} ry={44 + i * 6} fill="#8a6a3a" opacity={0.14} />)}
      <g opacity={clamp(back)}>
        <text x={540} y={620} textAnchor="middle" fontFamily={F} fontStyle="italic" fontWeight={900} fontSize={54} fill="#2a2a5a">4. Si ve su cara en la pared,</text>
        <text x={540} y={720} textAnchor="middle" fontFamily={F} fontStyle="italic" fontWeight={900} fontSize={60} fill="#a01818">no lo mire a los ojos.</text>
        <path d="M240 770 Q540 800 840 770" stroke="#a01818" strokeWidth={8} fill="none" /></g>
    </g>}
  </Frame>);
};
