// Kit «bengala» (22-dic, para el 24-dic: pregunta gancho ¿a cuántos grados quema una chispita?).
// Barrio (noche de Nochebuena: cielo índigo-morado, casas de colores con ventanas prendidas, alumbrados en cadeneta que titilan, pólvora lejana `boom`),
// Chispa (cabeza de la luz de bengala: núcleo blanco, halo, chispas que saltan con ramitas y brasas que caen; `k` intensidad),
// Simon (niño de 6 años: gorro de lana rojo con rayas y pompón, chaqueta verde botella con cierre amarillo, le falta un diente; `glow` la chispa se refleja en sus ojos, `mouth` o/smile/flat, `look`),
// ManoChispa (mano de niño con la chispita en la mano, desde abajo), Termometro (tubo gigante 0–1.200 °C: `v` grados, `marks` marcas que ya pasó, `burst` revienta por arriba),
// Olla (en la estufa, `boil` hierve), Horno (`glow`, `open`), Lata (lata de gaseosa sin marca: `melt` 0→1 se derrite y hace charco), Mapa (Colombia con puntos de fuego: `n` lesionados, `kids` en amarillo),
// Miron (silueta de espaldas mirando la pólvora: `lit` se ilumina naranja).
import React from 'react';
import {clamp, ease} from './kit';
export const OUT = '#120c24';
const F = 'Montserrat';
export const lerp = (a: number, b: number, k: number) => a + (b - a) * clamp(k);
export const rnd = (i: number) => { const x = Math.sin(i * 91.7 + 37.3) * 43758.5453; return x - Math.floor(x); };
const SKIN = '#a8714a', SKIN_D = '#87553a', RED = '#d8322e', BOT = '#1f6b4a', ZIP = '#ffc93c';

// ---------- barrio de noche con alumbrados ----------
const LIGHTS = ['#ff4d4d', '#ffd23a', '#3ddc84', '#4db8ff', '#ff7ae0'];
export const Barrio: React.FC<{t: number; dim?: number; boom?: number}> = ({t, dim = 0, boom = 1}) => {
  const bursts = [[230, 380, 0.0, '#ff6ad5'], [860, 300, 1.3, '#ffd23a'], [560, 200, 2.4, '#5ad1ff'], [760, 520, 3.3, '#7dff8a']] as [number, number, number, string][];
  return (<g>
    <defs><linearGradient id="bg-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a0f33" /><stop offset="0.65" stopColor="#2b1652" /><stop offset="1" stopColor="#4a1d55" /></linearGradient></defs>
    <rect x={-200} y={-200} width={1480} height={2320} fill="url(#bg-sky)" />
    {[...Array(26)].map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 40) * 900} r={2 + rnd(i + 7) * 3} fill="#fff" opacity={0.3 + 0.5 * Math.abs(Math.sin(t * 1.5 + i))} />)}
    {/* pólvora lejana */}
    {boom > 0 && bursts.map(([x, y, ph, c], i) => { const p = ((t + ph) % 3.6) / 1.4; if (p > 1) return null; const r = 40 + 150 * ease(p);
      return <g key={i} opacity={(1 - p) * boom * 0.85}>{[...Array(14)].map((_, j) => { const a = j / 14 * 6.283; return <line key={j} x1={x + Math.cos(a) * r * 0.55} y1={y + Math.sin(a) * r * 0.55 + p * p * 40} x2={x + Math.cos(a) * r} y2={y + Math.sin(a) * r + p * p * 60} stroke={c} strokeWidth={7} strokeLinecap="round" />; })}<circle cx={x} cy={y} r={14 * (1 - p)} fill="#fff" /></g>; })}
    {/* casas de barrio */}
    {[[-60, 1010, 300, '#e98a3a'], [230, 1060, 260, '#3e8fb0'], [480, 990, 300, '#d9506a'], [770, 1040, 380, '#8cb84a']].map(([x, y, w, c], i) => (<g key={i}>
      <rect x={x as number} y={y as number} width={w as number} height={1100} fill={c as string} stroke={OUT} strokeWidth={10} />
      <path d={`M${(x as number) - 20} ${y} L${(x as number) + (w as number) / 2} ${(y as number) - 90} L${(x as number) + (w as number) + 20} ${y} Z`} fill="#7a3324" stroke={OUT} strokeWidth={10} strokeLinejoin="round" />
      {[0, 1].map(j => <rect key={j} x={(x as number) + 40 + j * ((w as number) - 150)} y={(y as number) + 70} width={70} height={90} fill={(i + j) % 3 ? '#ffdf7a' : '#2a1a40'} stroke={OUT} strokeWidth={8} />)}
    </g>))}
    <rect x={-200} y={1010} width={1480} height={1100} fill="#000" opacity={0.35} />
    {/* alumbrados en cadeneta */}
    {[0, 1].map(r => { const y0 = 640 + r * 170; return (<g key={r}>
      <path d={`M-40 ${y0} Q540 ${y0 + 160} 1120 ${y0}`} stroke="#1a1030" strokeWidth={6} fill="none" />
      {[...Array(15)].map((_, i) => { const k = i / 14; const x = lerp(-40, 1120, k); const y = (1 - k) * (1 - k) * y0 + 2 * (1 - k) * k * (y0 + 160) + k * k * y0 + 18;
        const on = 0.45 + 0.55 * (Math.sin(t * 5 + i * 1.7 + r) > -0.2 ? 1 : 0.2); const c = LIGHTS[(i + r * 2) % 5];
        return <g key={i}><circle cx={x} cy={y} r={34} fill={c} opacity={0.2 * on} /><ellipse cx={x} cy={y} rx={12} ry={16} fill={c} opacity={on} /></g>; })}
    </g>); })}
    <rect x={-200} y={-200} width={1480} height={2320} fill="#05030f" opacity={dim} />
  </g>);
};

// ---------- la chispa de la luz de bengala ----------
export const Chispa: React.FC<{t: number; x: number; y: number; s?: number; k?: number}> = ({t, x, y, s = 1, k = 1}) => {
  if (k <= 0) return null;
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={230} fill="#ffb347" opacity={0.12 * k} /><circle r={120} fill="#ffd27a" opacity={0.3 * k + 0.05 * Math.sin(t * 40)} /><circle r={60} fill="#fff6d0" opacity={0.85 * k} />
    {[...Array(44)].map((_, i) => { const per = 0.28 + rnd(i) * 0.3; const p = ((t / per) + rnd(i + 3)) % 1; const a = rnd(i + 9) * 6.283 + Math.floor(t / per + rnd(i + 3)) * 2.1;
      const R = (110 + rnd(i + 5) * 190) * p * k; const g = p * p * 70; const x1 = Math.cos(a) * R, y1 = Math.sin(a) * R + g, x0 = Math.cos(a) * R * 0.45, y0 = Math.sin(a) * R * 0.45 + g * 0.3;
      return <g key={i} opacity={1 - p}><line x1={x0} y1={y0} x2={x1} y2={y1} stroke={i % 3 ? '#ffe9a3' : '#fff'} strokeWidth={5 - p * 3} strokeLinecap="round" />
        {p > 0.55 && <path d={`M${x1 - 14} ${y1} H${x1 + 14} M${x1} ${y1 - 14} V${y1 + 14}`} stroke="#ffd23a" strokeWidth={3.5} strokeLinecap="round" />}</g>; })}
    {[...Array(10)].map((_, i) => { const p = ((t * 0.9) + rnd(i + 70)) % 1; return <circle key={'e' + i} cx={(rnd(i + 80) - 0.5) * 120 + Math.sin(t * 3 + i) * 10} cy={40 + p * 380} r={6 * (1 - p)} fill="#ff8a2a" opacity={(1 - p) * k} />; })}
    <circle r={26} fill="#fff" />
  </g>);
};

// ---------- Simón ----------
export const Simon: React.FC<{t: number; x: number; y: number; s?: number; glow?: number; mouth?: 'o' | 'smile' | 'flat'; look?: number}> = ({t, x, y, s = 1, glow = 1, mouth = 'o', look = 0}) => {
  const bl = ((t + 1.6) % 3.3) < 0.12 ? 0.15 : 1;
  const eye = (cx: number) => (<g>
    <ellipse cx={cx} cy={-20} rx={58} ry={66 * bl} fill="#fff" stroke={OUT} strokeWidth={8} />
    {bl > 0.5 && <><circle cx={cx + 14 + look * 16} cy={-24} r={34} fill="#3a2414" /><circle cx={cx + 14 + look * 16} cy={-24} r={17} fill="#0c0706" />
      <circle cx={cx + 26 + look * 16} cy={-38} r={10} fill="#fff" /><circle cx={cx + 4 + look * 16} cy={-12} r={5 + 6 * glow} fill="#ffd27a" opacity={0.6 + 0.4 * glow * Math.abs(Math.sin(t * 30))} /></>}
  </g>);
  return (<g transform={`translate(${x},${y + Math.sin(t * 2) * 4}) scale(${s})`}>
    {/* chaqueta */}
    <path d="M-300 420 Q-290 230 -150 200 L150 200 Q290 230 300 420 L300 700 L-300 700 Z" fill={BOT} stroke={OUT} strokeWidth={12} strokeLinejoin="round" />
    <path d="M-110 205 L0 300 L110 205" fill="#16523a" stroke={OUT} strokeWidth={10} strokeLinejoin="round" /><path d="M0 300 V700" stroke={ZIP} strokeWidth={14} /><rect x={-14} y={320} width={28} height={46} rx={8} fill={ZIP} stroke={OUT} strokeWidth={6} />
    {/* cuello y cara */}
    <rect x={-70} y={130} width={140} height={100} fill={SKIN_D} />
    <ellipse cx={0} cy={0} rx={235} ry={225} fill={SKIN} stroke={OUT} strokeWidth={12} />
    <ellipse cx={-238} cy={30} rx={38} ry={52} fill={SKIN} stroke={OUT} strokeWidth={10} /><ellipse cx={238} cy={30} rx={38} ry={52} fill={SKIN} stroke={OUT} strokeWidth={10} />
    {/* luz de la chispa en la cara (de la derecha, arriba) */}
    <ellipse cx={120} cy={-40} rx={200} ry={190} fill="#ffcf6a" opacity={0.18 * glow + 0.04 * Math.sin(t * 35)} />
    {eye(-92)}{eye(92)}
    <path d="M-150 -110 Q-95 -140 -40 -112 M40 -112 Q95 -140 150 -110" stroke={OUT} strokeWidth={13} fill="none" strokeLinecap="round" />
    <ellipse cx={-150} cy={70} rx={46} ry={26} fill="#e0605a" opacity={0.45} /><ellipse cx={150} cy={70} rx={46} ry={26} fill="#e0605a" opacity={0.45} />
    <path d="M-10 40 Q0 62 14 40" stroke={SKIN_D} strokeWidth={10} fill="none" strokeLinecap="round" />
    {mouth === 'o' && <g><ellipse cx={0} cy={118} rx={46} ry={52} fill="#5a1a1a" stroke={OUT} strokeWidth={9} /><rect x={-26} y={70} width={22} height={24} rx={4} fill="#fff" /></g>}
    {mouth === 'smile' && <g><path d="M-80 95 Q0 175 80 95 Z" fill="#5a1a1a" stroke={OUT} strokeWidth={9} strokeLinejoin="round" /><rect x={-30} y={97} width={24} height={22} rx={4} fill="#fff" /><rect x={10} y={97} width={0} height={0} /></g>}
    {mouth === 'flat' && <path d="M-50 115 Q0 105 50 115" stroke={OUT} strokeWidth={11} fill="none" strokeLinecap="round" />}
    {/* gorro de lana rojo con rayas y pompón */}
    <path d="M-245 -60 Q-250 -300 0 -310 Q250 -300 245 -60 Z" fill={RED} stroke={OUT} strokeWidth={12} strokeLinejoin="round" />
    <path d="M-236 -150 Q0 -190 236 -150 M-200 -230 Q0 -262 200 -230" stroke="#fff" strokeWidth={22} fill="none" />
    <rect x={-262} y={-100} width={524} height={78} rx={34} fill="#b0221f" stroke={OUT} strokeWidth={11} />
    {[...Array(12)].map((_, i) => <path key={i} d={`M${-235 + i * 43} -92 V-30`} stroke="#8c1a17" strokeWidth={6} />)}
    <circle cx={0} cy={-325} r={62} fill="#fff" stroke={OUT} strokeWidth={11} />
  </g>);
};

// ---------- mano de niño con la chispita ----------
// (x,y) = punto donde la mano agarra el alambre; la cabeza de la chispa queda en (x + 0.55*L, y - L)
export const ManoChispa: React.FC<{t: number; x: number; y: number; s?: number; k?: number; L?: number; cs?: number}> = ({t, x, y, s = 1, k = 1, L = 520, cs = 1}) => {
  const dx = L * 0.42, dy = -L; const tr = Math.sin(t * 9) * 1.2;
  return (<g transform={`translate(${x},${y}) scale(${s}) rotate(${tr})`}>
    {/* manga de la chaqueta */}
    <path d="M-150 520 L-60 120 L120 150 L80 560 Z" fill={BOT} stroke={OUT} strokeWidth={12} strokeLinejoin="round" />
    <path d="M-70 150 Q30 110 125 165 L118 215 Q20 170 -80 205 Z" fill="#16523a" stroke={OUT} strokeWidth={9} />
    {/* alambre */}
    <line x1={10} y1={40} x2={dx} y2={dy} stroke="#6b6b75" strokeWidth={10} strokeLinecap="round" />
    <line x1={dx * 0.62} y1={dy * 0.62} x2={dx} y2={dy} stroke="#3a3436" strokeWidth={18} strokeLinecap="round" />
    {/* puño */}
    <path d="M-80 110 Q-110 20 -40 -20 Q40 -50 90 0 Q120 60 90 140 Q20 170 -80 110 Z" fill={SKIN} stroke={OUT} strokeWidth={11} strokeLinejoin="round" />
    {[0, 1, 2].map(i => <path key={i} d={`M${-50 + i * 4} ${-2 + i * 38} Q${30} ${-18 + i * 38} ${82} ${8 + i * 40}`} stroke={OUT} strokeWidth={8} fill="none" strokeLinecap="round" />)}
    <path d="M-40 -20 Q-10 -60 40 -40 Q40 -10 0 0" fill={SKIN} stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
    <ellipse cx={40} cy={30} rx={70} ry={40} fill="#ffcf6a" opacity={0.25 * k} />
    <Chispa t={t} x={dx} y={dy} s={cs} k={k} />
  </g>);
};

// ---------- termómetro gigante 0–1.200 °C ----------
export const TY = (v: number) => lerp(1230, 300, v / 1200);
export const Termometro: React.FC<{t: number; x: number; v: number; marks?: [number, string][]; burst?: number}> = ({t, x, v, marks = [], burst = 0}) => {
  const top = burst > 0 ? 180 : TY(Math.min(v, 1200)); const hot = clamp((v - 600) / 500);
  const col = hot > 0.5 ? '#ff7a1a' : '#e8282e';
  return (<g>
    <rect x={x - 62} y={240} width={124} height={1040} rx={62} fill="#e9f3ff" opacity={0.25} stroke={OUT} strokeWidth={12} />
    <rect x={x - 30} y={Math.max(top, burst > 0 ? 120 : 280)} width={60} height={1300 - Math.max(top, 280)} fill={col} />
    {burst > 0 && <g>{[...Array(18)].map((_, i) => { const a = -Math.PI / 2 + (rnd(i) - 0.5) * 2.4; const R = 60 + 260 * ease(burst) * (0.5 + rnd(i + 3)); return <circle key={i} cx={x + Math.cos(a) * R} cy={250 + Math.sin(a) * R + burst * burst * 120 * rnd(i + 5)} r={(14 + rnd(i + 8) * 16) * (1 - burst * 0.6)} fill={i % 2 ? '#ff7a1a' : '#ffd23a'} />; })}
      <path d={`M${x - 70} 250 L${x - 30} 210 L${x - 10} 260 L${x + 20} 200 L${x + 70} 250`} stroke="#fff" strokeWidth={9} fill="none" strokeLinejoin="round" /></g>}
    <circle cx={x} cy={1310} r={92} fill={col} stroke={OUT} strokeWidth={12} />
    <circle cx={x - 28} cy={1282} r={20} fill="#fff" opacity={0.6} />
    {[0, 200, 400, 600, 800, 1000, 1200].map(g => <g key={g}><line x1={x + 66} y1={TY(g)} x2={x + 96} y2={TY(g)} stroke="#fff" strokeWidth={7} /><text x={x + 106} y={TY(g) + 14} fontFamily={F} fontWeight={800} fontSize={36} fill="#cfc6ff">{g}</text></g>)}
    {marks.map(([g, lab], i) => <g key={i}><line x1={x - 64} y1={TY(g)} x2={x + 64} y2={TY(g)} stroke="#ffd23a" strokeWidth={9} />
      <text x={x + 200} y={TY(g) + 14} textAnchor="start" fontFamily={F} fontWeight={900} fontSize={38} fill="#ffd23a" stroke={OUT} strokeWidth={10} paintOrder="stroke">{lab}</text></g>)}
    <text x={x} y={1326} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={46} fill="#fff">°C</text>
    {hot > 0 && [...Array(5)].map((_, i) => <path key={i} d={`M${x - 40 + i * 20} ${top - 20 - ((t * 120 + i * 40) % 120)} q10 -20 0 -40`} stroke="#ffb347" strokeWidth={6} fill="none" opacity={hot * 0.7} />)}
  </g>);
};
export const Grados: React.FC<{v: number; x: number; y: number; col?: string}> = ({v, x, y, col = '#fff'}) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={150} fill={col} stroke={OUT} strokeWidth={22} paintOrder="stroke">{Math.round(v).toLocaleString('es-CO')}°</text>);

// ---------- olla en la estufa ----------
export const Olla: React.FC<{t: number; x: number; y: number; s?: number; boil?: number}> = ({t, x, y, s = 1, boil = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {/* llama azul de la estufa */}
    {[...Array(9)].map((_, i) => <path key={i} d={`M${-180 + i * 45} 230 q-16 ${-40 - 16 * Math.sin(t * 12 + i)} 0 ${-70 - 20 * Math.sin(t * 9 + i)} q16 ${30} 0 70 Z`} fill={i % 2 ? '#4db8ff' : '#7ad0ff'} stroke={OUT} strokeWidth={5} />)}
    <rect x={-250} y={225} width={500} height={40} rx={10} fill="#3a3550" stroke={OUT} strokeWidth={10} />
    <rect x={-300} y={-40} width={60} height={30} rx={12} fill="#6d6a80" stroke={OUT} strokeWidth={9} /><rect x={240} y={-40} width={60} height={30} rx={12} fill="#6d6a80" stroke={OUT} strokeWidth={9} />
    <path d="M-240 -60 L240 -60 L215 200 Q0 230 -215 200 Z" fill="#b7bccb" stroke={OUT} strokeWidth={12} strokeLinejoin="round" />
    <path d="M-200 -40 L-180 180" stroke="#e6e9f2" strokeWidth={20} strokeLinecap="round" opacity={0.7} />
    <ellipse cx={0} cy={-60} rx={240} ry={44} fill="#4aa8e0" stroke={OUT} strokeWidth={11} />
    {[...Array(12)].map((_, i) => { const p = ((t * 2.2 + rnd(i)) % 1); return <circle key={i} cx={-190 + rnd(i + 4) * 380} cy={-60 + (rnd(i + 6) - 0.5) * 40} r={(8 + rnd(i + 2) * 18) * Math.sin(p * Math.PI) * boil} fill="#bfe6ff" stroke={OUT} strokeWidth={4} />; })}
    {[...Array(5)].map((_, i) => { const p = ((t * 0.6 + i / 5) % 1); return <path key={'v' + i} d={`M${-160 + i * 80} ${-110 - p * 380} q40 -50 0 -100 q-40 -50 0 -100`} stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" opacity={(1 - p) * 0.55 * boil} />; })}
  </g>);

// ---------- horno ----------
export const Horno: React.FC<{t: number; x: number; y: number; s?: number; glow?: number}> = ({t, x, y, s = 1, glow = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-280} y={-320} width={560} height={620} rx={30} fill="#e8e4dc" stroke={OUT} strokeWidth={12} />
    <rect x={-280} y={-320} width={560} height={110} rx={30} fill="#cfc9be" stroke={OUT} strokeWidth={12} />
    {[-170, -60, 50].map((cx, i) => <g key={i} transform={`translate(${cx},-265) rotate(${i === 2 ? 130 * glow : 0})`}><circle r={34} fill="#3a3550" stroke={OUT} strokeWidth={8} /><rect x={-6} y={-30} width={12} height={26} fill="#fff" /></g>)}
    <rect x={120} y={-292} width={120} height={56} rx={10} fill="#1a1428" stroke={OUT} strokeWidth={7} /><text x={180} y={-252} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={36} fill="#ff6a3a">{Math.round(250 * glow)}°</text>
    <rect x={-230} y={-170} width={460} height={380} rx={24} fill="#2a1a18" stroke={OUT} strokeWidth={11} />
    <rect x={-210} y={-150} width={420} height={340} rx={16} fill="#ff7a1a" opacity={0.55 * glow + 0.05 * Math.sin(t * 8)} />
    <path d="M-200 110 H200" stroke="#5a2a18" strokeWidth={10} />
    {[-130, -20, 90].map((cx, i) => <g key={i}><ellipse cx={cx + 20} cy={80} rx={52} ry={34} fill={glow > 0.6 ? '#e0a050' : '#f2d090'} stroke={OUT} strokeWidth={7} /><path d={`M${cx} 70 q20 -10 40 0`} stroke="#b06a28" strokeWidth={5} fill="none" /></g>)}
    {[...Array(4)].map((_, i) => <path key={i} d={`M${-160 + i * 100} ${-100 - ((t * 60 + i * 30) % 50)} q14 -18 0 -36`} stroke="#ffd27a" strokeWidth={6} fill="none" opacity={0.6 * glow} />)}
    <rect x={-200} y={232} width={400} height={30} rx={14} fill="#9a958c" stroke={OUT} strokeWidth={8} />
  </g>);

// ---------- lata que se derrite ----------
export const Lata: React.FC<{t: number; x: number; y: number; s?: number; melt?: number; fire?: number}> = ({t, x, y, s = 1, melt = 0, fire = 1}) => {
  const m = clamp(melt); const h = 420 * (1 - 0.72 * m); const lean = 14 * m; const pud = 160 + 160 * m;
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    {fire > 0 && [...Array(11)].map((_, i) => <path key={i} d={`M${-230 + i * 46} 260 q-26 ${-70 - 30 * Math.sin(t * 11 + i)} 0 ${-150 - 40 * Math.sin(t * 8 + i * 2)} q26 60 0 150 Z`} fill={i % 2 ? '#ff7a1a' : '#ffd23a'} stroke={OUT} strokeWidth={5} opacity={fire} />)}
    <rect x={-260} y={250} width={520} height={40} rx={12} fill="#3a3550" stroke={OUT} strokeWidth={9} />
    <ellipse cx={0} cy={240} rx={pud} ry={28 + 16 * m} fill="#d6dbe6" stroke={OUT} strokeWidth={9} />
    <g transform={`rotate(${lean} 0 240)`}>
      <path d={`M-120 240 L-120 ${240 - h} Q-60 ${240 - h - 26 + 50 * m} 0 ${240 - h - 10 + 70 * m} Q60 ${240 - h - 26 + 30 * m} 120 ${240 - h + 40 * m} L120 240 Q0 ${262} -120 240 Z`}
        fill="#e23b3b" stroke={OUT} strokeWidth={11} strokeLinejoin="round" />
      <path d={`M-120 ${240 - h * 0.62} Q0 ${240 - h * 0.55} 120 ${240 - h * 0.62} L120 ${240 - h * 0.4} Q0 ${240 - h * 0.33} -120 ${240 - h * 0.4} Z`} fill="#fff" opacity={0.9} />
      <path d={`M-90 ${232} L-90 ${240 - h + 30}`} stroke="#ff9a9a" strokeWidth={16} strokeLinecap="round" opacity={0.6} />
      {m > 0.15 && [...Array(5)].map((_, i) => <path key={i} d={`M${-100 + i * 50} ${240 - h * (0.3 + rnd(i) * 0.3)} q8 ${40 + 60 * m} -4 ${90 + 110 * m * rnd(i + 2)}`} stroke="#d6dbe6" strokeWidth={22} strokeLinecap="round" fill="none" />)}
    </g>
    {[...Array(4)].map((_, i) => <path key={'h' + i} d={`M${-90 + i * 60} ${180 - h - ((t * 90 + i * 25) % 90)} q16 -20 0 -40 q-16 -20 0 -40`} stroke="#ffb347" strokeWidth={6} fill="none" opacity={0.5} />)}
  </g>);
};

// ---------- mapa de Colombia con puntos de fuego ----------
const CO: [number, number][] = [[-77.35, 8.67], [-76.85, 8.0], [-76.4, 8.9], [-75.65, 9.6], [-75.5, 10.4], [-74.85, 11.1], [-74.2, 11.32], [-73.3, 11.3], [-72.6, 11.8], [-71.7, 12.45], [-71.15, 12.1], [-71.4, 11.7], [-72.1, 11.1], [-72.9, 10.0], [-73.1, 9.3], [-72.4, 8.4], [-72.45, 7.5], [-71.9, 7.0], [-70.1, 7.0], [-69.4, 6.1], [-67.5, 6.2], [-67.8, 5.3], [-67.85, 4.0], [-67.35, 3.4], [-67.85, 2.8], [-67.0, 1.2], [-69.8, 1.7], [-69.85, 1.1], [-69.2, 0.6], [-70.05, 0.55], [-69.6, -0.5], [-70.0, -4.2], [-70.7, -3.8], [-70.1, -2.7], [-71.5, -2.3], [-72.9, -2.4], [-74.2, -1.0], [-75.3, -0.1], [-76.3, 0.4], [-77.4, 0.4], [-77.8, 0.8], [-78.9, 1.4], [-78.5, 2.5], [-77.7, 2.7], [-77.0, 3.9], [-77.5, 4.2], [-77.3, 5.6], [-77.45, 6.6], [-77.9, 7.2]];
const SC = 56; export const mq = (lon: number, lat: number): [number, number] => [540 + (lon + 73.2) * SC, 900 - (lat - 4.2) * SC];
// puntos: casi todos en la región andina y el Caribe (donde viven más personas)
const CITY: [number, number, number][] = [[-74.07, 4.71, 3], [-75.57, 6.25, 2], [-76.53, 3.45, 1.4], [-74.8, 10.96, 1.6], [-75.2, 4.44, 1.4], [-72.5, 7.89, 1.3], [-73.12, 7.12, 1.3], [-77.28, 1.21, 1.2], [-75.51, 10.4, 1], [-76.6, 2.44, 1], [-75.7, 4.81, 0.9], [-72.9, 11.5, 0.7], [-74.2, 11.24, 0.8], [-73.6, 4.15, 0.7], [-75.3, 2.93, 0.6]];
export const Mapa: React.FC<{t: number; n: number; kids: number}> = ({t, n, kids}) => {
  let acc = 0; const tot = CITY.reduce((a, c) => a + c[2], 0);
  const pts: [number, number][] = [];
  for (let i = 0; i < 572; i++) { let r = rnd(i + 500) * tot, j = 0; for (; j < CITY.length - 1; j++) { r -= CITY[j][2]; if (r <= 0) break; } const c = CITY[j]; const p = mq(c[0] + (rnd(i + 900) - 0.5) * 1.6, c[1] + (rnd(i + 1300) - 0.5) * 1.6); pts.push(p); }
  void acc;
  return (<g>
    <path d={'M' + CO.map(p => mq(p[0], p[1]).map(v => v.toFixed(0)).join(' ')).join(' L') + ' Z'} fill="#3a2a6a" stroke="#cfc6ff" strokeWidth={10} strokeLinejoin="round" />
    {pts.slice(0, Math.round(n)).map((p, i) => { const kid = i < Math.round(kids); const fl = 0.75 + 0.25 * Math.sin(t * 20 + i);
      return <circle key={i} cx={p[0]} cy={p[1]} r={kid ? 11 : 8} fill={kid ? '#ffd23a' : '#ff5a2a'} opacity={kid ? 1 : 0.75 * fl} stroke={kid ? OUT : 'none'} strokeWidth={kid ? 3 : 0} />; })}
  </g>);
};

// ---------- mirón de espaldas ----------
export const Miron: React.FC<{t: number; x: number; y: number; s?: number; lit?: number; kid?: boolean; hat?: boolean}> = ({t, x, y, s = 1, lit = 0, kid = false, hat = false}) => {
  const sc = kid ? 0.72 : 1; const c = lit > 0.5 ? '#ff8a3a' : '#2a2050'; const st = lit > 0.5 ? OUT : '#8a7ad0';
  return (<g transform={`translate(${x},${y + Math.sin(t * 1.7 + x) * 3}) scale(${s * sc})`}>
    {lit > 0 && <ellipse cx={0} cy={-300} rx={300} ry={420} fill="#ff8a3a" opacity={0.28 * lit} />}
    <path d="M-170 0 Q-180 -330 -110 -390 L110 -390 Q180 -330 170 0 Z" fill={c} stroke={st} strokeWidth={10} />
    <circle cx={0} cy={-480} r={100} fill={c} stroke={st} strokeWidth={10} />
    {hat && <path d="M-110 -540 Q0 -640 110 -540 Z" fill={lit > 0.5 ? '#d8322e' : '#140c2a'} stroke="#000" strokeWidth={8} />}
    {lit > 0.5 && <path d="M-60 -420 Q0 -400 60 -420" stroke={OUT} strokeWidth={8} fill="none" />}
  </g>);
};
