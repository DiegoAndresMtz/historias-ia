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
export const Young: React.FC<{t: number; expr: Expr; look?: number; talk?: number; bg?: string; light?: string}> = ({t, expr, look = 0, talk = 0, bg = '#151b2c', light = '#ffcf8a'}) => {
  const bl = expr === 'sleep' ? 1 : blinkAt(t, 1);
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
export const Phone: React.FC<{t: number; t0: number; from: string; msg: string}> = ({t, t0, from, msg}) => {
  const a = ramp(t, t0, 0.3); const bz = t > t0 && t < t0 + 1 ? Math.sin(t * 90) * 4 : 0;
  return (<Frame bg="#03040a">
    <defs><radialGradient id="ph" cx="0.5" cy="0.45" r="0.6"><stop offset="0" stopColor="#7fb0ff" stopOpacity={0.35 * a} /><stop offset="1" stopColor="#7fb0ff" stopOpacity="0" /></radialGradient></defs>
    <rect width={FW} height={FH} fill="url(#ph)" />
    <g transform={`translate(${bz},0) rotate(-6 540 1000)`}>
      <path d="M300 1500 Q260 1700 300 1920 L780 1920 Q820 1700 760 1500 Z" fill="#b47c57" />
      <rect x={330} y={520} width={420} height={860} rx={56} fill="#111" />
      <rect x={350} y={560} width={380} height={780} rx={40} fill={a > 0 ? '#1b2a4a' : '#05070c'} />
      {a > 0 && <g opacity={a}><text x={540} y={700} textAnchor="middle" fill="#fff" fontFamily="Montserrat" fontWeight={800} fontSize={72}>3:14</text>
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
export const Gloria: React.FC<{t: number; cosa?: boolean; cry?: boolean; talk?: number; candle?: number; bg?: string}> = ({t, cosa = false, cry = false, talk = 0, candle = 0, bg = '#120c10'}) => {
  const sk = cosa ? '#a9ab9f' : '#d9a17c', sh = cosa ? '#87897e' : '#bf8762';
  const bl = cosa ? 0 : blinkAt(t, 5); const mo = clamp(talk);
  const tr = cry ? Math.sin(t * 23) * 2 : 0;
  return (<Frame bg={bg}>
    <defs><radialGradient id="gc" cx="0.5" cy="0.95" r="0.75"><stop offset="0" stopColor="#ffb04a" stopOpacity={0.55 * candle} /><stop offset="1" stopColor="#ffb04a" stopOpacity="0" /></radialGradient></defs>
    <rect width={FW} height={FH} fill="url(#gc)" />
    <g transform={`translate(${tr},0)`}>
      <path d="M40 1920 Q80 1540 300 1460 Q540 1410 780 1460 Q1000 1540 1040 1920 Z" fill={cosa ? '#5b4a66' : '#a77fc0'} />
      <path d="M380 1450 Q540 1620 700 1450 L640 1430 Q540 1520 440 1430 Z" fill="#f1ece4" />
      <path d="M445 1170 L435 1470 Q540 1520 645 1470 L635 1170 Z" fill={sh} />
      <ellipse cx={282} cy={860} rx={38} ry={62} fill={sh} /><ellipse cx={798} cy={860} rx={38} ry={62} fill={sh} />
      <circle cx={282} cy={930} r={12} fill="#e0b84a" /><circle cx={798} cy={930} r={12} fill="#e0b84a" />
      <path d="M295 720 Q295 470 540 465 Q785 470 785 720 Q785 1010 700 1140 Q620 1230 540 1230 Q460 1230 380 1140 Q295 1010 295 720 Z" fill={sk} />
      <path d="M650 480 Q785 540 785 730 Q785 1010 700 1140 Q620 1230 540 1230 Q690 1060 700 760 Q700 580 650 480 Z" fill={sh} opacity={0.6} />
      {[0, 1].map(i => <path key={i} d={`M420 ${610 + i * 24} Q540 ${598 + i * 24} 660 ${610 + i * 24}`} stroke={sh} strokeWidth={5} fill="none" />)}
      <ellipse cx={400} cy={960} rx={46} ry={24} fill="#e07a7a" opacity={cosa ? 0 : 0.25} /><ellipse cx={680} cy={960} rx={46} ry={24} fill="#e07a7a" opacity={cosa ? 0 : 0.25} />
      {/* pelo y rulos */}
      <path d="M285 760 Q260 520 380 450 Q540 380 700 450 Q820 520 795 760 Q780 620 720 560 Q540 500 360 560 Q300 620 285 760 Z" fill={cosa ? '#5e5a52' : '#7d6a5c'} />
      {[300, 400, 500, 600, 700].map((x, i) => <g key={x}><rect x={x - 6} y={400 + (i % 2) * 30 - (i === 2 ? 30 : 0)} width={92} height={66} rx={30} fill={cosa ? '#8a5a70' : '#f29ac2'} />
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
