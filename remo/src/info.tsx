// Kit «explicador» para los formatos PREGUNTA GANCHO y DATOS CURIOSOS (desde 12-dic, Diego: «falta originalidad… siempre tienes que estar innovando»).
// Distinto al de terror: de día, colores vivos, personajes chiquitos en masa, tarjetas de datos con barras, rondas y medidor «¿quién gana?».
import React from 'react';
import {clamp, ease, ramp} from './kit';

export const IW = 1080, IH = 1920;
const F = 'Montserrat';
export const Svg: React.FC<{children: any; bg?: string}> = ({children, bg = '#9fd3c7'}) => (
  <svg width={IW} height={IH} viewBox={`0 0 ${IW} ${IH}`} style={{position: 'absolute', inset: 0, background: bg}}>{children}</svg>);
export const Cam: React.FC<{t: number; t0: number; d?: number; z0?: number; z1?: number; cx?: number; cy?: number; shake?: number; children: any}> =
  ({t, t0, d = 4, z0 = 1, z1 = 1.1, cx = 540, cy = 1100, shake = 0, children}) => {
  const z = z0 + (z1 - z0) * ease((t - t0) / d);
  return <div style={{position: 'absolute', inset: 0, transformOrigin: `${cx}px ${cy}px`,
    transform: `translate(${shake * Math.sin(t * 61) * 14}px,${shake * Math.cos(t * 53) * 10}px) scale(${z})`}}>{children}</div>;
};
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// ---------------- selva / arena ----------------
export const Jungle: React.FC<{t: number; dusk?: number}> = ({t, dusk = 0}) => (<>
  <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={dusk ? '#f0a35e' : '#7fc8d8'} /><stop offset="1" stopColor={dusk ? '#f6d29a' : '#d8f0dc'} /></linearGradient></defs>
  <rect width={IW} height={IH} fill="url(#sky)" />
  <circle cx={820} cy={330} r={110} fill={dusk ? '#ffe0a0' : '#fff6cf'} opacity={0.9} />
  {[...Array(9)].map((_, i) => <ellipse key={'m' + i} cx={i * 140 - 20} cy={900 + rnd(i) * 60} rx={190} ry={260 + rnd(i + 3) * 80} fill="#3f8a5a" />)}
  {[...Array(10)].map((_, i) => <ellipse key={'f' + i} cx={i * 120 + 10} cy={1020 + rnd(i + 9) * 40} rx={150} ry={200} fill="#2f6e46" />)}
  {[...Array(8)].map((_, i) => <g key={'p' + i} transform={`translate(${60 + i * 140},${1060}) rotate(${Math.sin(t * 0.8 + i) * 2})`}>
    <rect x={-10} y={-300} width={20} height={300} fill="#5a3f2a" />
    {[0, 1, 2, 3, 4].map(k => <path key={k} d={`M0 -300 q${(k - 2) * 60} -60 ${(k - 2) * 130} ${-10 + Math.abs(k - 2) * 40}`} stroke="#2d7a45" strokeWidth={34} fill="none" strokeLinecap="round" />)}</g>)}
  <rect y={1180} width={IW} height={740} fill="#7aa64a" />
  <ellipse cx={540} cy={1420} rx={620} ry={260} fill="#c8a46a" />
  <ellipse cx={540} cy={1420} rx={560} ry={220} fill="#d6b47a" />
  {[...Array(30)].map((_, i) => <path key={'g' + i} d={`M${rnd(i) * 1080} ${1200 + rnd(i + 40) * 120} l8 -34 l8 34`} fill="#5f8f38" />)}
</>);

// ---------------- el gorila (espalda plateada) ----------------
export type GPose = 'stand' | 'beat' | 'swing' | 'run' | 'roar' | 'sit';
export const Gorila: React.FC<{t: number; x: number; y: number; s?: number; pose?: GPose; flip?: boolean; sad?: boolean}> = ({t, x, y, s = 1, pose = 'stand', flip = false, sad = false}) => {
  const beat = pose === 'beat' ? Math.sin(t * 16) : 0;
  const breath = Math.sin(t * 2.2) * 4;
  const run = pose === 'run' ? Math.sin(t * 18) : 0;
  const sw = pose === 'swing' ? Math.sin(t * 9) : 0;
  const roar = pose === 'roar' || pose === 'beat' ? 1 : 0;
  // brazos: hombro → mano
  const armL = pose === 'beat' ? `M-120 -330 Q-170 -250 ${-40 + beat * 30} -300` : pose === 'swing' ? `M-120 -330 Q${-260 - sw * 60} ${-260 + sw * 40} ${-300 - sw * 80} ${-120 + sw * 60}` : `M-120 -330 Q-210 -200 ${-180 + run * 30} -10`;
  const armR = pose === 'beat' ? `M120 -330 Q170 -250 ${40 - beat * 30} -300` : pose === 'swing' ? `M120 -330 Q${260 + sw * 60} ${-260 - sw * 40} ${300 + sw * 80} ${-120 - sw * 60}` : `M120 -330 Q210 -200 ${180 - run * 30} -10`;
  return (<g transform={`translate(${x},${y + (pose === 'run' ? Math.abs(run) * -18 : 0)}) scale(${(flip ? -1 : 1) * s},${s})`}>
    <ellipse cx={0} cy={6} rx={240} ry={30} fill="#000" opacity={0.25} />
    {/* piernas */}
    <path d={`M-80 -120 Q-110 -40 ${-100 + run * 25} 0 L${-40 + run * 25} 0 Q-40 -60 -20 -120 Z`} fill="#26262b" />
    <path d={`M80 -120 Q110 -40 ${100 - run * 25} 0 L${40 - run * 25} 0 Q40 -60 20 -120 Z`} fill="#26262b" />
    {/* torso con pecho y espalda plateada a los lados */}
    <path d={`M-170 -300 Q-190 -420 -90 -460 Q0 -490 90 -460 Q190 -420 170 -300 Q160 -150 90 -110 Q0 -90 -90 -110 Q-160 -150 -170 -300 Z`} fill="#2c2c32" transform={`scale(1,${1 + breath / 400})`} />
    <path d="M-170 -300 Q-190 -420 -90 -460 L-110 -300 Q-130 -200 -150 -170 Q-170 -230 -170 -300 Z M170 -300 Q190 -420 90 -460 L110 -300 Q130 -200 150 -170 Q170 -230 170 -300 Z" fill="#9a9ea8" opacity={0.85} />
    <path d={`M-80 -380 Q0 ${-350 + beat * 6} 80 -380 Q90 -260 0 -230 Q-90 -260 -80 -380 Z`} fill="#3d3a3e" />
    {/* brazos enormes */}
    <path d={armL} stroke="#2a2a30" strokeWidth={92} fill="none" strokeLinecap="round" />
    <path d={armR} stroke="#2a2a30" strokeWidth={92} fill="none" strokeLinecap="round" />
    {/* cabeza */}
    <g transform={`translate(0,-470) rotate(${sad ? -8 : Math.sin(t * 1.3) * 3})`}>
      <path d="M-95 -40 Q-90 -150 0 -165 Q90 -150 95 -40 Q100 40 60 70 Q0 95 -60 70 Q-100 40 -95 -40 Z" fill="#2c2c32" />
      <path d="M-30 -150 Q0 -205 30 -150 Z" fill="#2c2c32" />
      <path d="M-70 -20 Q-75 50 0 75 Q75 50 70 -20 Q40 -40 0 -35 Q-40 -40 -70 -20 Z" fill="#4d4240" />
      <path d={sad ? 'M-72 -50 Q-36 -36 -8 -44 M8 -44 Q36 -36 72 -50' : 'M-74 -40 Q-36 -62 -6 -44 M6 -44 Q36 -62 74 -40'} stroke="#1a1a1e" strokeWidth={18} strokeLinecap="round" fill="none" />
      <circle cx={-34} cy={-22} r={9} fill="#3a2412" /><circle cx={34} cy={-22} r={9} fill="#3a2412" />
      <circle cx={-31} cy={-25} r={3} fill="#fff" /><circle cx={37} cy={-25} r={3} fill="#fff" />
      <path d="M-22 8 Q0 -4 22 8 Q14 22 0 20 Q-14 22 -22 8 Z" fill="#2a2221" />
      {roar ? <g><ellipse cx={0} cy={50} rx={38} ry={26 + 6 * Math.abs(Math.sin(t * 8))} fill="#2a0808" /><path d="M-26 34 l8 14 l8 -14 M10 34 l8 14 l8 -14" fill="#f0ead8" /></g>
        : <path d={sad ? 'M-24 52 Q0 40 24 52' : 'M-24 46 Q0 56 24 46'} stroke="#2a2221" strokeWidth={6} fill="none" />}
    </g>
  </g>);
};

// ---------------- personas chiquitas (masa) ----------------
const SHIRTS = ['#e4572e', '#2e86ab', '#f3a712', '#29bf12', '#a23b72', '#5c80bc', '#ff8fab', '#00a6a6', '#ffd23f', '#6a4c93'];
const SKINS = ['#f1c27d', '#e0ac69', '#c68642', '#8d5524', '#ffdbac'];
export type PPose = 'stand' | 'run' | 'fly' | 'down' | 'cheer';
export const Person: React.FC<{t: number; x: number; y: number; s?: number; i?: number; pose?: PPose; flip?: boolean; spin?: number}> = ({t, x, y, s = 1, i = 0, pose = 'stand', flip = false, spin = 0}) => {
  const sh = SHIRTS[i % SHIRTS.length], sk = SKINS[(i * 7) % SKINS.length], hair = i % 3 === 0 ? '#2b1b10' : i % 3 === 1 ? '#5a3a1a' : '#111';
  const ph = t * 14 + i * 1.7; const r = pose === 'run' ? Math.sin(ph) : 0;
  const rot = pose === 'fly' ? spin : pose === 'down' ? 90 : 0;
  return (<g transform={`translate(${x},${y}) scale(${(flip ? -1 : 1) * s},${s}) rotate(${rot} 0 -60)`}>
    {pose !== 'fly' && <ellipse cx={0} cy={2} rx={26} ry={7} fill="#000" opacity={0.2} />}
    <path d={`M-8 -52 L${-12 + r * 16} 0 M8 -52 L${12 - r * 16} 0`} stroke="#2d3047" strokeWidth={13} strokeLinecap="round" />
    <rect x={-17} y={-100} width={34} height={52} rx={12} fill={sh} />
    {(() => { const A = (pose === 'cheer' || pose === 'fly' ? 155 + Math.sin(ph) * 15 : 15 + r * 35) * Math.PI / 180, B = (pose === 'cheer' || pose === 'fly' ? 155 - Math.sin(ph) * 15 : 15 - r * 35) * Math.PI / 180;
      return <path d={`M-15 -92 L${-15 - 30 * Math.sin(A)} ${-92 + 30 * Math.cos(A)} M15 -92 L${15 + 30 * Math.sin(B)} ${-92 + 30 * Math.cos(B)}`} stroke={sk} strokeWidth={10} strokeLinecap="round" />; })()}
    <circle cx={0} cy={-118} r={18} fill={sk} />
    <path d="M-18 -122 Q-16 -142 0 -140 Q16 -142 18 -122 Q8 -132 0 -130 Q-8 -132 -18 -122 Z" fill={hair} />
    {pose === 'down' ? <path d="M-8 -118 l6 6 m0 -6 l-6 6 M4 -118 l6 6 m0 -6 l-6 6" stroke="#222" strokeWidth={3} />
      : <g><circle cx={-6} cy={-118} r={2.6} fill="#222" /><circle cx={6} cy={-118} r={2.6} fill="#222" /></g>}
    {pose === 'fly' && <path d="M-6 -106 q6 6 12 0" stroke="#222" strokeWidth={3} fill="#222" />}
  </g>);
};
// estrellitas de mareo
export const Dizzy: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (<g>{[0, 1, 2].map(k => {
  const a = t * 5 + k * 2.1; return <path key={k} transform={`translate(${x + Math.cos(a) * 26},${y + Math.sin(a) * 8})`} d="M0 -9 L3 -3 L9 -3 L4 1 L6 8 L0 4 L-6 8 L-4 1 L-9 -3 L-3 -3 Z" fill="#ffd23f" />; })}</g>);

// ---------------- tarjetas y letreros ----------------
export const Stat: React.FC<{t: number; t0: number; y: number; label: string; left: [string, number, string]; right: [string, number, string]; max: number}> = ({t, t0, y, label, left, right, max}) => {
  const a = ramp(t, t0, 0.35); if (a <= 0) return null; const k = ease((t - t0 - 0.2) / 0.9);
  const bar = (lab: string, v: number, txt: string, col: string, yy: number) => (<g>
    <text x={130} y={yy + 34} fontFamily={F} fontWeight={800} fontSize={34} fill="#1b1b1f">{lab}</text>
    <rect x={330} y={yy} width={560} height={46} rx={23} fill="#00000018" />
    <rect x={330} y={yy} width={Math.max(46, 560 * (v / max) * k)} height={46} rx={23} fill={col} />
    <text x={346 + Math.max(46, 560 * (v / max) * k)} y={yy + 34} fontFamily={F} fontWeight={900} fontSize={34} fill="#1b1b1f">{txt}</text></g>);
  return (<g opacity={a} transform={`translate(0,${y + 30 * (1 - a)})`}>
    <rect x={90} y={0} width={900} height={230} rx={36} fill="#fffaf0" stroke="#1b1b1f" strokeWidth={6} />
    <text x={130} y={62} fontFamily={F} fontWeight={900} fontSize={44} fill="#e4572e">{label}</text>
    {bar(left[0], left[1], left[2], '#2e86ab', 90)}{bar(right[0], right[1], right[2], '#2c2c32', 156)}
  </g>);
};
export const Banner: React.FC<{t: number; t0: number; big: string; small?: string; y?: number; col?: string; fs?: number}> = ({t, t0, big, small, y = 300, col = '#e4572e', fs = 96}) => {
  const a = ramp(t, t0, 0.25); if (a <= 0) return null; const pop = 1 + 0.25 * Math.max(0, 1 - (t - t0) / 0.3);
  return (<div style={{position: 'absolute', top: y, width: IW, textAlign: 'center', opacity: a, transform: `scale(${pop * (0.7 + 0.3 * a)}) rotate(-2deg)`}}>
    <span style={{display: 'inline-block', background: col, color: '#fff', fontFamily: F, fontWeight: 900, fontSize: fs, padding: '8px 40px', borderRadius: 24,
      border: '7px solid #1b1b1f', boxShadow: '0 12px 0 #1b1b1f'}}>{big}</span>
    {small && <div style={{marginTop: 28, fontFamily: F, fontWeight: 900, fontSize: 64, color: '#fff', WebkitTextStroke: '10px #1b1b1f', paintOrder: 'stroke fill'}}>{small}</div>}
  </div>);
};
// medidor «¿QUIÉN GANA?» (humanos vs gorila)
export const Meter: React.FC<{t: number; p: number; a?: number}> = ({t, p, a = 1}) => (
  <div style={{position: 'absolute', top: 60, left: 70, width: 940, opacity: a}}>
    <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: F, fontWeight: 900, fontSize: 34, color: '#fff', WebkitTextStroke: '6px #1b1b1f', paintOrder: 'stroke fill'}}>
      <span>HUMANOS {Math.round(p)}%</span><span>GORILA {100 - Math.round(p)}%</span></div>
    <div style={{marginTop: 8, height: 44, borderRadius: 22, border: '6px solid #1b1b1f', background: '#2c2c32', overflow: 'hidden'}}>
      <div style={{width: `${p}%`, height: '100%', background: 'linear-gradient(90deg,#2e86ab,#5cc8ff)'}} /></div>
  </div>);
export const Counter: React.FC<{n: number; t: number; t0: number}> = ({n, t, t0}) => {
  const a = ramp(t, t0, 0.2); if (a <= 0) return null;
  return (<div style={{position: 'absolute', top: 190, left: 70, opacity: a, fontFamily: F, fontWeight: 900, fontSize: 60, color: '#fff', WebkitTextStroke: '9px #1b1b1f', paintOrder: 'stroke fill'}}>
    {n} {n === 1 ? 'HUMANO' : 'HUMANOS'}</div>);
};
