// Personajes articulados para peleas (12-dic, Diego: «mejora la animación de los humanos y gorila y las peleas»).
// Humanos con rodillas y codos (correr, golpear, agarrarse, salir volando girando, caer y rebotar, quedar mareados, cojear, celebrar).
// Gorila con hombro-codo-puño, respiración, parpadeo, golpes al pecho, manotazo con estela, golpe al piso con onda expansiva,
// carga a cuatro patas, forcejeo bajo la montaña de gente y cansancio. Efectos: polvo, estallido de impacto, líneas de velocidad, onda.
import React from 'react';

const D = Math.PI / 180;
const OUT = '#1b1b1f';
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = (x: number) => { x = clamp(x); return x * x * (3 - 2 * x); };

// extremidad de 2 segmentos con contorno: ángulos en grados desde «hacia abajo», positivo = hacia adelante (+x)
const limb = (x: number, y: number, a1: number, l1: number, a2: number, l2: number) => {
  const kx = x + Math.sin(a1 * D) * l1, ky = y + Math.cos(a1 * D) * l1;
  const ex = kx + Math.sin((a1 + a2) * D) * l2, ey = ky + Math.cos((a1 + a2) * D) * l2;
  return {d: `M${x} ${y} L${kx} ${ky} L${ex} ${ey}`, ex, ey};
};
const Stroke: React.FC<{d: string; w: number; c: string}> = ({d, w, c}) => (<>
  <path d={d} stroke={OUT} strokeWidth={w + 7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  <path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" /></>);

// ================= HUMANO =================
const SHIRTS = ['#e4572e', '#2e86ab', '#f3a712', '#29bf12', '#a23b72', '#5c80bc', '#ff8fab', '#00a6a6', '#ffd23f', '#6a4c93', '#ef476f', '#118ab2'];
const PANTS = ['#2d3047', '#3d405b', '#264653', '#5e548e', '#1d3557', '#4a4e69'];
const SKINS = ['#f1c27d', '#e0ac69', '#c68642', '#8d5524', '#ffdbac', '#d4a373'];
export type HPose = 'stand' | 'run' | 'punch' | 'grab' | 'hang' | 'fly' | 'down' | 'dizzy' | 'cheer' | 'jump' | 'limp' | 'brace';
export const Human: React.FC<{t: number; x: number; y: number; s?: number; i?: number; pose?: HPose; face?: 1 | -1; spin?: number; k?: number}> =
  ({t, x, y, s = 1, i = 0, pose = 'stand', face = 1, spin = 0, k = 0}) => {
  const sh = SHIRTS[i % SHIRTS.length], pa = PANTS[(i * 5) % PANTS.length], sk = SKINS[(i * 7) % SKINS.length];
  const hairC = ['#2b1b10', '#5a3a1a', '#111', '#a0522d', '#e8c07a'][(i * 3) % 5];
  const ph = t * (pose === 'limp' ? 6 : 15) + i * 1.9; const sn = Math.sin(ph), cs = Math.cos(ph);
  // ángulos [muslo, rodilla] x2, [hombro, codo] x2, inclinación del torso, ladeo de cabeza, rebote
  let L1 = 0, K1 = 0, L2 = 0, K2 = 0, A1 = 8, E1 = -10, A2 = -8, E2 = -10, lean = 0, tilt = 0, bob = 0;
  if (pose === 'stand' || pose === 'brace') { const b = Math.sin(t * 2 + i); A1 = 10 + b * 4; A2 = -10 - b * 4; E1 = E2 = -15; L1 = 6; L2 = -6;
    if (pose === 'brace') { L1 = 22; K1 = -30; L2 = -22; K2 = -10; A1 = 60; E1 = -90; A2 = 40; E2 = -100; lean = 10; } }
  if (pose === 'run' || pose === 'limp') { const amp = pose === 'limp' ? 0.45 : 1;
    L1 = 40 * sn * amp; K1 = -(10 + 55 * Math.max(0, -cs)) * amp; L2 = -40 * sn * amp; K2 = -(10 + 55 * Math.max(0, cs)) * amp;
    A1 = -45 * sn * amp; E1 = 70; A2 = 45 * sn * amp; E2 = 70; lean = 14 * amp; bob = Math.abs(sn) * 7 * amp; tilt = pose === 'limp' ? 10 : 0; }
  if (pose === 'punch') { const p = Math.max(0, Math.sin(k * Math.PI)); A1 = 20 + 70 * p; E1 = 90 - 90 * p; A2 = 50; E2 = 100; L1 = 25; K1 = -10; L2 = -25; K2 = -15; lean = 12 + 10 * p; }
  if (pose === 'grab') { A1 = 115; E1 = -10; A2 = 105; E2 = -15; L1 = 25; K1 = -35; L2 = -20; K2 = -20; lean = 22; }
  if (pose === 'hang') { A1 = 165 + sn * 8; E1 = 10; A2 = 160 - sn * 8; E2 = 15; L1 = 15 * sn; K1 = -40; L2 = -15 * sn; K2 = -50; }
  if (pose === 'fly') { const f = t * 22 + i; L1 = 60 * Math.sin(f); K1 = -60; L2 = -60 * Math.sin(f + 1); K2 = -70; A1 = 140 + 40 * Math.sin(f * 1.3); E1 = 30; A2 = -140 + 40 * Math.sin(f * 1.1); E2 = -30; }
  if (pose === 'jump') { L1 = 70; K1 = -110; L2 = 50; K2 = -100; A1 = 150; E1 = 10; A2 = 140; E2 = 20; lean = 10; }
  if (pose === 'cheer') { A1 = 160 + sn * 15; E1 = 10; A2 = -160 - sn * 15; E2 = -10; bob = Math.abs(sn) * 10; L1 = 8; L2 = -8; }
  if (pose === 'down' || pose === 'dizzy') { L1 = 10; K1 = -20; L2 = -15; K2 = -30; A1 = 120; E1 = -40; A2 = -100; E2 = 30; }
  const lying = pose === 'down' || pose === 'dizzy';
  const rot = lying ? -90 + (pose === 'dizzy' ? Math.sin(t * 3 + i) * 3 : 0) : pose === 'fly' ? spin : lean;
  const hip = {x: 0, y: -60}, shd = {x: 0, y: -104};
  const tr = `translate(${x},${y - bob * s}) scale(${face * s},${s}) ${lying ? 'translate(-58,-14)' : ''} rotate(${rot} 0 ${lying ? -60 : -60})`;
  const legA = limb(hip.x - 5, hip.y, L1, 32, K1 * -1 < 0 ? K1 : K1, 32), legB = limb(hip.x + 5, hip.y, L2, 32, K2, 32);
  const armA = limb(shd.x - 4, shd.y + 4, A1, 23, E1, 22), armB = limb(shd.x + 4, shd.y + 4, A2, 23, E2, 22);
  return (<g transform={tr}>
    {!lying && pose !== 'fly' && pose !== 'hang' && pose !== 'jump' && <ellipse cx={0} cy={2} rx={30} ry={8} fill="#000" opacity={0.22} />}
    <Stroke d={legB.d} w={13} c={pa} /><Stroke d={armB.d} w={10} c={sk} />
    <circle cx={legB.ex + 4} cy={legB.ey} r={7} fill={OUT} />
    <path d={`M-17 -112 Q0 -118 17 -112 L15 -60 Q0 -54 -15 -60 Z`} fill={sh} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <Stroke d={legA.d} w={13} c={pa} /><circle cx={legA.ex + 4} cy={legA.ey} r={7} fill={OUT} />
    <g transform={`rotate(${tilt} 0 -130)`}>
      <circle cx={0} cy={-133} r={19} fill={sk} stroke={OUT} strokeWidth={5} />
      <path d="M-19 -137 Q-17 -158 0 -156 Q17 -158 19 -137 Q9 -147 0 -145 Q-9 -147 -19 -137 Z" fill={hairC} />
      {lying ? <path d="M-9 -136 l7 7 m0 -7 l-7 7 M4 -136 l7 7 m0 -7 l-7 7" stroke={OUT} strokeWidth={3} />
        : pose === 'fly' ? <g><circle cx={-6} cy={-135} r={4} fill="#fff" stroke={OUT} strokeWidth={2} /><circle cx={7} cy={-135} r={4} fill="#fff" stroke={OUT} strokeWidth={2} /><ellipse cx={1} cy={-123} rx={5} ry={6} fill={OUT} /></g>
        : <g><circle cx={5} cy={-135} r={2.8} fill={OUT} /><circle cx={12} cy={-135} r={2.8} fill={OUT} />
          <path d={pose === 'cheer' || pose === 'run' || pose === 'punch' || pose === 'grab' ? 'M3 -125 q5 5 10 0' : 'M4 -124 l8 0'} stroke={OUT} strokeWidth={2.5} fill="none" />
          {(pose === 'punch' || pose === 'grab' || pose === 'brace') && <path d="M1 -142 l9 3 M17 -142 l-6 3" stroke={OUT} strokeWidth={3} />}</g>}
    </g>
    <Stroke d={armA.d} w={10} c={sk} /><circle cx={armA.ex} cy={armA.ey} r={6.5} fill={sk} stroke={OUT} strokeWidth={3} />
    <circle cx={armB.ex} cy={armB.ey} r={6.5} fill={sk} stroke={OUT} strokeWidth={3} />
  </g>);
};

// ================= GORILA =================
export type GoPose = 'idle' | 'beat' | 'swipe' | 'slam' | 'charge' | 'roar' | 'struggle' | 'tired' | 'sad' | 'throw';
// k = progreso de la acción (0..1) para swipe/slam/throw; dir = lado del manotazo (+1 derecha, -1 izquierda)
export const Gorilla: React.FC<{t: number; x: number; y: number; s?: number; pose?: GoPose; k?: number; dir?: 1 | -1; face?: 1 | -1}> =
  ({t, x, y, s = 1, pose = 'idle', k = 0, dir = 1, face = 1}) => {
  const br = Math.sin(t * 2.4) * 0.02;
  const blink = ((t * 0.7) % 3) < 0.09;
  let aL = 12, eL = -8, aR = 12, eR = -8, bodyY = 0, bodyR = 0, headR = Math.sin(t * 1.1) * 3, mouth = 0, lean = 0;
  // brazo: hombro → codo → puño; aL/aR = abertura del brazo (grados desde abajo, positivo = hacia afuera)
  if (pose === 'idle') { aL = 14 + Math.sin(t * 1.5) * 3; aR = 14 - Math.sin(t * 1.5) * 3; }
  if (pose === 'beat') { const b = Math.sin(t * 18); aL = -25 + b * 12; eL = -95; aR = -25 - b * 12; eR = -95; mouth = 0.8; headR = -8; bodyY = -Math.abs(b) * 6; }
  if (pose === 'roar') { aL = 40; eL = -50; aR = 40; eR = -50; mouth = 1; headR = -12 + Math.sin(t * 30) * 2; bodyY = -10; }
  if (pose === 'swipe') { const w = k < 0.35 ? sm(k / 0.35) : 1 - sm((k - 0.35) / 0.25); const back = 150 * w - (k > 0.35 && k < 0.6 ? 60 * Math.sin((k - 0.35) / 0.25 * Math.PI) : 0);
    if (dir > 0) { aR = 20 + back; eR = -20; aL = 20; } else { aL = 20 + back; eL = -20; aR = 20; } bodyR = dir * (k < 0.35 ? -8 * w : 10 * (1 - k)); mouth = k > 0.3 && k < 0.7 ? 1 : 0.2; }
  if (pose === 'slam') { const up = k < 0.45 ? sm(k / 0.45) : 1 - sm((k - 0.45) / 0.15); aL = aR = 20 + 150 * up; eL = eR = -20 * up; bodyY = k > 0.55 && k < 0.75 ? 18 : -10 * up; mouth = 1; headR = -6 * up; }
  if (pose === 'throw') { const w = k < 0.4 ? sm(k / 0.4) : 1 - sm((k - 0.4) / 0.3); aR = 30 + 140 * w; eR = -60 * w; aL = 25; bodyR = 8 * w; mouth = 0.6; }
  if (pose === 'charge') { const g = Math.sin(t * 14); aL = 10 + g * 25; aR = 10 - g * 25; eL = eR = -5; bodyY = -Math.abs(g) * 22; lean = 18; mouth = 0.7; }
  if (pose === 'struggle') { const q = Math.sin(t * 23); aL = 70 + q * 30; aR = 70 - q * 30; eL = -40; eR = -40; bodyR = q * 4; bodyY = 10; mouth = 1; }
  if (pose === 'tired' || pose === 'sad') { aL = 6; aR = 6; eL = eR = 10; bodyY = 14; headR = pose === 'sad' ? -10 : 8; }
  const arm = (side: -1 | 1, a: number, e: number) => {
    const sx = side * 140, sy = -390; const A = a * D, E = (a + e) * D;
    const ex = sx + side * Math.sin(A) * 150, ey = sy + Math.cos(A) * 150; const hx = ex + side * Math.sin(E) * 160, hy = ey + Math.cos(E) * 160;
    return (<g>
      <path d={`M${sx} ${sy} L${ex} ${ey} L${hx} ${hy}`} stroke={OUT} strokeWidth={122} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${sx} ${sy} L${ex} ${ey}`} stroke="#34343b" strokeWidth={112} fill="none" strokeLinecap="round" />
      <path d={`M${ex} ${ey} L${hx} ${hy}`} stroke="#2e2e35" strokeWidth={96} fill="none" strokeLinecap="round" />
      <path d={`M${sx - side * 20} ${sy + 10} L${ex - side * 10} ${ey}`} stroke="#4a4a53" strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.7} />
      <circle cx={hx} cy={hy} r={56} fill="#3b3434" stroke={OUT} strokeWidth={7} />
      <path d={`M${hx - 34} ${hy + 10} q8 -14 16 0 q8 -14 16 0 q8 -14 16 0`} stroke="#221d1d" strokeWidth={5} fill="none" />
    </g>);
  };
  return (<g transform={`translate(${x},${y}) scale(${face * s},${s})`}>
    <ellipse cx={0} cy={8} rx={300} ry={36} fill="#000" opacity={0.25} />
    <g transform={`translate(0,${bodyY}) rotate(${bodyR + lean} 0 -150)`}>
      {/* piernas cortas y arqueadas */}
      <path d="M-120 -150 Q-170 -60 -140 0 L-50 0 Q-60 -70 -30 -150 Z" fill="#2c2c33" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      <path d="M120 -150 Q170 -60 140 0 L50 0 Q60 -70 30 -150 Z" fill="#2c2c33" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      <path d="M-150 0 q50 -26 105 0 Z M150 0 q-50 -26 -105 0 Z" fill="#3b3434" stroke={OUT} strokeWidth={6} />
      {/* brazo de atrás */}
      {arm(-1, aL, eL)}
      {/* torso: espalda plateada a los lados, pecho de piel oscura */}
      <g transform={`scale(${1 + br},${1 - br}) translate(0,${-br * 300})`}>
        <path d="M-200 -330 Q-215 -470 -110 -505 Q0 -535 110 -505 Q215 -470 200 -330 Q190 -170 110 -125 Q0 -100 -110 -125 Q-190 -170 -200 -330 Z" fill="#30303a" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
        <path d="M-200 -330 Q-215 -470 -110 -505 L-130 -330 Q-150 -220 -175 -190 Q-200 -250 -200 -330 Z M200 -330 Q215 -470 110 -505 L130 -330 Q150 -220 175 -190 Q200 -250 200 -330 Z" fill="#a8adb8" />
        {[...Array(7)].map((_, j) => <path key={j} d={`M${-190 + j * 4} ${-440 + j * 30} l22 8 M${190 - j * 4} ${-440 + j * 30} l-22 8`} stroke="#d4d8e0" strokeWidth={5} strokeLinecap="round" />)}
        <path d="M-100 -430 Q-50 -460 0 -420 Q50 -460 100 -430 Q115 -330 60 -300 Q0 -285 -60 -300 Q-115 -330 -100 -430 Z" fill="#4a4248" stroke={OUT} strokeWidth={5} />
        <path d="M0 -420 L0 -300 M-55 -260 q55 20 110 0 M-50 -220 q50 16 100 0" stroke="#2a2228" strokeWidth={5} fill="none" />
      </g>
      {/* cabeza */}
      <g transform={`translate(0,-520) rotate(${headR})`}>
        <path d="M-105 -30 Q-105 -150 0 -175 Q105 -150 105 -30 Q110 50 65 85 Q0 112 -65 85 Q-110 50 -105 -30 Z" fill="#30303a" stroke={OUT} strokeWidth={8} />
        <path d="M-34 -160 Q0 -230 34 -160 Z" fill="#30303a" stroke={OUT} strokeWidth={7} />
        <path d="M-78 -10 Q-85 64 0 92 Q85 64 78 -10 Q44 -34 0 -28 Q-44 -34 -78 -10 Z" fill="#5a4a48" stroke={OUT} strokeWidth={5} />
        <path d="M-86 -36 Q-42 -66 -6 -40 M6 -40 Q42 -66 86 -36" stroke="#16161a" strokeWidth={22} strokeLinecap="round" fill="none" />
        {blink ? <path d="M-50 -18 h30 M20 -18 h30" stroke={OUT} strokeWidth={5} />
          : <g><circle cx={-36} cy={-18} r={11} fill="#3b2412" stroke={OUT} strokeWidth={3} /><circle cx={36} cy={-18} r={11} fill="#3b2412" stroke={OUT} strokeWidth={3} />
            <circle cx={-32} cy={-22} r={3.5} fill="#fff" /><circle cx={40} cy={-22} r={3.5} fill="#fff" /></g>}
        <path d="M-26 14 Q0 -2 26 14 Q16 30 0 28 Q-16 30 -26 14 Z" fill="#2a2221" />
        <circle cx={-10} cy={16} r={5} fill="#120d0d" /><circle cx={10} cy={16} r={5} fill="#120d0d" />
        {mouth > 0.1 ? <g><ellipse cx={0} cy={58} rx={30 + 16 * mouth} ry={12 + 26 * mouth} fill="#3a0a0a" stroke={OUT} strokeWidth={4} />
            <path d={`M${-26 - 8 * mouth} ${46 - 10 * mouth} l9 ${16 + 6 * mouth} l9 ${-16 - 6 * mouth} M${8 + 8 * mouth} ${46 - 10 * mouth} l9 ${16 + 6 * mouth} l9 ${-16 - 6 * mouth}`} fill="#f2ecda" stroke={OUT} strokeWidth={2} /></g>
          : <path d={pose === 'sad' || pose === 'tired' ? 'M-26 62 Q0 48 26 62' : 'M-26 56 Q0 66 26 56'} stroke="#2a2221" strokeWidth={6} fill="none" />}
      </g>
      {/* brazo de adelante */}
      {arm(1, aR, eR)}
    </g>
  </g>);
};

// ================= EFECTOS =================
export const Dust: React.FC<{t: number; t0: number; x: number; y: number; s?: number; n?: number}> = ({t, t0, x, y, s = 1, n = 7}) => {
  const k = (t - t0) / 0.9; if (k < 0 || k > 1) return null;
  return (<g opacity={1 - k}>{[...Array(n)].map((_, j) => { const a = (j / n) * Math.PI - Math.PI; const r = (40 + 110 * sm(k)) * s;
    return <circle key={j} cx={x + Math.cos(a) * r * (1 + rnd(j) * 0.4)} cy={y + Math.sin(a) * r * 0.35 - 20 * k * s} r={(26 + 30 * k) * s * (0.7 + rnd(j + 3) * 0.6)} fill="#e6d3a8" stroke="#bfa77a" strokeWidth={3} />; })}</g>);
};
export const Burst: React.FC<{t: number; t0: number; x: number; y: number; s?: number; txt?: string; col?: string}> = ({t, t0, x, y, s = 1, txt, col = '#ffd23f'}) => {
  const k = (t - t0) / 0.45; if (k < 0 || k > 1) return null; const sc = s * (0.6 + 0.6 * sm(k * 2)) * (1 - 0.3 * k);
  const pts = [...Array(14)].map((_, j) => { const a = (j / 14) * Math.PI * 2, r = j % 2 ? 46 : 100; return `${Math.cos(a) * r},${Math.sin(a) * r}`; }).join(' ');
  return (<g transform={`translate(${x},${y}) scale(${sc}) rotate(${k * 20})`} opacity={1 - k * k}>
    <polygon points={pts} fill={col} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    {txt && <text x={0} y={14} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill="#fff" stroke={OUT} strokeWidth={8} paintOrder="stroke">{txt}</text>}</g>);
};
export const Smear: React.FC<{t: number; t0: number; x: number; y: number; dir?: 1 | -1; s?: number}> = ({t, t0, x, y, dir = 1, s = 1}) => {
  const k = (t - t0) / 0.3; if (k < 0 || k > 1) return null;
  return <path transform={`translate(${x},${y}) scale(${dir * s},${s})`} d="M-40 -260 Q240 -220 300 60 Q200 -120 -20 -190 Z" fill="#fff" opacity={0.75 * (1 - k)} />;
};
export const Shock: React.FC<{t: number; t0: number; x: number; y: number; s?: number}> = ({t, t0, x, y, s = 1}) => {
  const k = (t - t0) / 0.7; if (k < 0 || k > 1) return null;
  return <ellipse cx={x} cy={y} rx={(80 + 520 * sm(k)) * s} ry={(22 + 120 * sm(k)) * s} fill="none" stroke="#fff6d8" strokeWidth={16 * (1 - k) + 2} opacity={1 - k} />;
};
export const Speed: React.FC<{x: number; y: number; dir?: 1 | -1; a?: number}> = ({x, y, dir = 1, a = 1}) => (
  <g opacity={0.7 * a}>{[...Array(5)].map((_, j) => <path key={j} d={`M${x - dir * (90 + j * 26)} ${y - 160 + j * 70} l${-dir * (120 + rnd(j) * 80)} 0`} stroke="#fff" strokeWidth={10} strokeLinecap="round" />)}</g>);
export const Stars: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (<g>{[0, 1, 2].map(j => {
  const a = t * 5 + j * 2.1; return <path key={j} transform={`translate(${x + Math.cos(a) * 26},${y + Math.sin(a) * 8})`} d="M0 -10 L3 -3 L10 -3 L4 1 L6 9 L0 4 L-6 9 L-4 1 L-10 -3 L-3 -3 Z" fill="#ffd23f" stroke={OUT} strokeWidth={2} />; })}</g>);

// vuelo balístico con giro, aterrizaje y rebote: devuelve posición, giro y si ya cayó
export const flight = (t: number, t0: number, x0: number, y0: number, vx: number, vy: number, ground: number) => {
  const g = 2600; const dt = t - t0; if (dt < 0) return {x: x0, y: y0, spin: 0, landed: false, tl: 1e9};
  const tl = (vy + Math.sqrt(vy * vy + 2 * g * (ground - y0))) / g;
  if (dt < tl) return {x: x0 + vx * dt, y: y0 - vy * dt + 0.5 * g * dt * dt, spin: dt * 900 * Math.sign(vx || 1), landed: false, tl};
  const x1 = x0 + vx * tl, b = dt - tl, bx = vx * 0.25 * Math.min(b, 0.35);
  const bounce = b < 0.35 ? Math.sin(b / 0.35 * Math.PI) * 40 : 0;
  return {x: x1 + bx, y: ground - bounce, spin: 0, landed: true, tl: t0 + tl};
};

// ================= HIPOPÓTAMO (16-dic) =================
// De lado mirando a la derecha (face=-1 lo voltea). x,y = punto del piso bajo el cuerpo.
// open = boca (0 cerrada → 1 bostezo con colmillos), head = cabeza arriba en grados (bostezo/amenaza), pose: idle | charge | wade (medio sumergido)
export type HipPose = 'idle' | 'charge' | 'wade';
export const Hippo: React.FC<{t: number; x: number; y: number; s?: number; pose?: HipPose; open?: number; head?: number; face?: 1 | -1; wet?: number}> =
  ({t, x, y, s = 1, pose = 'idle', open = 0, head = 0, face = 1, wet = 0}) => {
  const ch = pose === 'charge'; const g = Math.sin(t * (ch ? 16 : 2.2));
  const bob = ch ? -Math.abs(g) * 16 : g * 3; const ear = Math.sin(t * 7) > 0.92 ? 12 : 0;
  const blink = ((t * 0.6 + 0.3) % 3.4) < 0.1;
  const leg = (lx: number, ph: number, back: boolean) => { const a = ch ? Math.sin(t * 16 + ph) * 22 : 0;
    return <g transform={`rotate(${a} ${lx} -150)`}><path d={`M${lx - 42} -170 L${lx - 40} -8 Q${lx} 8 ${lx + 40} -8 L${lx + 42} -170 Z`} fill={back ? '#6b5a6d' : '#7f6d80'} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      <path d={`M${lx - 26} -6 l0 -14 M${lx} -2 l0 -16 M${lx + 26} -6 l0 -14`} stroke={OUT} strokeWidth={4} /></g>; };
  const jaw = 34 * open;
  return (<g transform={`translate(${x},${y}) scale(${face * s},${s})`}>
    {pose !== 'wade' && <ellipse cx={0} cy={6} rx={330} ry={34} fill="#000" opacity={0.25} />}
    <g transform={`translate(0,${bob})`}>
      {leg(-150, 1.2, true)}{leg(150, 0, true)}
      {/* cuerpo */}
      <path d="M-300 -230 Q-310 -400 -120 -410 Q60 -420 190 -360 Q250 -320 250 -230 Q250 -130 120 -110 Q-60 -90 -220 -120 Q-300 -150 -300 -230 Z" fill="#8a7689" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-260 -150 Q-60 -100 200 -140 Q180 -112 120 -110 Q-60 -92 -220 -120 Z" fill="#d79ea4" opacity={0.85} />
      <path d="M-200 -360 Q-60 -400 80 -380" stroke="#a593a4" strokeWidth={18} strokeLinecap="round" fill="none" opacity={0.7} />
      <path d="M-300 -240 q-26 -10 -34 18" stroke={OUT} strokeWidth={8} fill="none" strokeLinecap="round" />
      {leg(-90, 2.6, false)}{leg(200, 1.6, false)}
      {/* cabeza: gira hacia arriba alrededor del cuello */}
      <g transform={`rotate(${-head} 190 -260)`}>
        {/* mandíbula de abajo (se abre) */}
        <g transform={`rotate(${jaw} 200 -205)`}>
          <path d="M190 -215 L420 -212 Q448 -205 440 -170 Q430 -140 380 -138 L200 -150 Z" fill="#8a7689" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
          {open > 0.05 && <path d="M210 -206 L420 -206 Q430 -190 420 -178 L210 -186 Z" fill="#c95b6c" />}
          {open > 0.05 && <><path d="M398 -208 Q404 -270 386 -300 Q380 -262 372 -208 Z" fill="#f4eedb" stroke={OUT} strokeWidth={4} />
            <path d="M300 -208 l8 -26 l8 26 Z M340 -208 l8 -22 l8 22 Z" fill="#f4eedb" stroke={OUT} strokeWidth={3} /></>}
          <ellipse cx={420} cy={-150} rx={12} ry={8} fill="#c98a92" opacity={0.6} />
        </g>
        {open > 0.05 && <path d={`M205 -212 L430 -214 L${430 - 30 * open} ${-214 + 120 * open} L205 -190 Z`} fill="#7d1f33" />}
        {/* cráneo y hocico */}
        <path d="M150 -330 Q170 -400 235 -395 Q300 -390 330 -350 Q400 -345 445 -300 Q470 -260 450 -222 Q440 -208 420 -210 L200 -212 Q150 -240 150 -330 Z" fill="#8f7b8e" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
        <path d="M330 -350 Q400 -345 445 -300 Q470 -260 450 -222" stroke="#a593a4" strokeWidth={10} fill="none" opacity={0.7} />
        {open > 0.05 && <path d="M260 -214 l8 22 l8 -22 Z M420 -214 Q424 -180 412 -168 Q408 -190 402 -214 Z" fill="#f4eedb" stroke={OUT} strokeWidth={3} />}
        {/* oreja, ojo, fosas */}
        <ellipse cx={190 - ear * 0.3} cy={-398 - ear} rx={16} ry={26} transform={`rotate(-20 190 -398)`} fill="#7a687a" stroke={OUT} strokeWidth={6} />
        <ellipse cx={252} cy={-382} rx={34} ry={24} fill="#8f7b8e" stroke={OUT} strokeWidth={6} />
        {blink ? <path d="M234 -382 h34" stroke={OUT} strokeWidth={5} /> : <><circle cx={255} cy={-382} r={13} fill="#fff" stroke={OUT} strokeWidth={3} /><circle cx={260} cy={-382} r={7} fill="#2b1a12" /><circle cx={262} cy={-385} r={2.5} fill="#fff" /></>}
        <path d="M232 -404 q20 -10 42 0" stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />
        <ellipse cx={415} cy={-318} rx={14} ry={7} fill="#3a2a35" transform="rotate(-25 415 -318)" /><ellipse cx={440} cy={-296} rx={10} ry={5} fill="#3a2a35" transform="rotate(-25 440 -296)" />
        {[0, 1, 2].map(k => <circle key={k} cx={380 + k * 18} cy={-250 + (k % 2) * 10} r={3} fill="#5a4858" />)}
      </g>
    </g>
    {wet > 0 && <rect x={-420} y={-150 + 150 * (1 - wet)} width={900} height={200} fill="#3d7f8f" opacity={0.92} />}
  </g>);
};

// ================= COCODRILO (16-dic) =================
// De lado mirando a la derecha. open = mandíbula (0..1), pose: idle | lunge (se lanza, cuerpo arriba) | swim (nadando, medio sumergido) | flip (volando patas arriba)
export type CrocPose = 'idle' | 'lunge' | 'swim' | 'flip';
export const Croc: React.FC<{t: number; x: number; y: number; s?: number; pose?: CrocPose; open?: number; face?: 1 | -1; rot?: number; water?: number}> =
  ({t, x, y, s = 1, pose = 'idle', open = 0, face = 1, rot = 0, water = 0}) => {
  const sway = Math.sin(t * (pose === 'swim' ? 7 : 1.6)) * (pose === 'swim' ? 14 : 6);
  const blink = ((t * 0.5 + 1.1) % 4) < 0.1; const jaw = 28 * open;
  const legs = (back: boolean) => { const w = pose === 'swim' ? Math.sin(t * 7 + (back ? 0 : 2)) * 30 : pose === 'lunge' ? -40 : 0;
    return [back ? -120 : 110].map(lx => <g key={lx} transform={`rotate(${w} ${lx} -60)`}>
      <path d={`M${lx - 26} -70 Q${lx - 44} -20 ${lx - 60} -6 L${lx - 10} -6 Q${lx + 2} -30 ${lx + 22} -66 Z`} fill={back ? '#4b6430' : '#5c7a3a'} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      <path d={`M${lx - 60} -6 l-14 6 M${lx - 46} -4 l-8 8 M${lx - 30} -4 l-2 9`} stroke={OUT} strokeWidth={4} /></g>); };
  const scutes = [...Array(14)].map((_, k) => { const xx = -440 + k * 46; const yy = -88 - Math.sin(Math.min(1, (k + 2) / 10) * Math.PI * 0.5) * 30 + (k > 10 ? 6 : 0);
    return <path key={k} d={`M${xx} ${yy} l12 -18 l12 18 Z`} fill="#3f5726" stroke={OUT} strokeWidth={3} />; });
  return (<g transform={`translate(${x},${y}) scale(${face * s},${s}) rotate(${rot} 0 -70)`}>
    {pose !== 'swim' && pose !== 'flip' && <ellipse cx={0} cy={4} rx={440} ry={22} fill="#000" opacity={0.22} />}
    {legs(true)}
    {/* cola */}
    <path d={`M-150 -110 Q-320 -110 -470 ${-70 + sway} Q-540 ${-55 + sway * 1.3} -600 ${-60 + sway * 1.8} Q-520 ${-35 + sway} -440 -30 Q-300 -20 -150 -30 Z`} fill="#5c7a3a" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    {scutes}
    {/* cuerpo */}
    <path d="M-170 -110 Q-40 -140 160 -110 Q200 -80 180 -40 Q40 -14 -170 -30 Z" fill="#5f7e3c" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-160 -40 Q20 -24 176 -48 Q160 -24 40 -18 Q-80 -18 -160 -30 Z" fill="#cfc68a" />
    {[...Array(6)].map((_, k) => <path key={k} d={`M${-130 + k * 50} -122 q10 -10 20 0`} stroke="#3f5726" strokeWidth={5} fill="none" />)}
    {legs(false)}
    {/* mandíbula de abajo */}
    <g transform={`rotate(${jaw} 180 -64)`}>
      <path d="M170 -70 L470 -58 Q488 -48 470 -40 L180 -36 Z" fill="#cfc68a" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      <path d={`M200 -66 ${[...Array(11)].map((_, k) => `l12 -14 l12 14`).join(' ')}`} fill="#f4eedb" stroke={OUT} strokeWidth={2.5} />
    </g>
    {open > 0.05 && <path d={`M180 -70 L465 -64 L${465 - 40 * open} ${-64 + 150 * open} L185 -40 Z`} fill="#a83a3a" opacity={0.9} />}
    {/* cabeza y hocico */}
    <path d="M150 -116 Q200 -150 250 -128 Q340 -108 470 -96 Q500 -88 496 -70 Q488 -60 470 -62 L170 -68 Z" fill="#628240" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <path d={`M200 -70 ${[...Array(11)].map(() => `l12 14 l12 -14`).join(' ')}`} fill="#f4eedb" stroke={OUT} strokeWidth={2.5} />
    <ellipse cx={226} cy={-140} rx={30} ry={18} fill="#628240" stroke={OUT} strokeWidth={6} />
    {blink ? <path d="M210 -142 h32" stroke={OUT} strokeWidth={5} /> : <><circle cx={228} cy={-142} r={11} fill="#ffd23f" stroke={OUT} strokeWidth={3} /><rect x={226} y={-152} width={4} height={20} rx={2} fill="#111" /></>}
    <circle cx={478} cy={-96} r={6} fill="#2c3a1a" />
    {water > 0 && <rect x={-640} y={-150 + 170 * (1 - water)} width={1200} height={240} fill="#3d7f8f" opacity={0.9} />}
  </g>);
};
