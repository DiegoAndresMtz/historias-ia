// Kit «río» (16-dic, pregunta gancho ¿hipopótamo o cocodrilo?): río africano de día, río Magdalena al atardecer con letrero de peligro,
// balanza (sube-y-baja) para comparar pesos, medidor «¿QUIÉN GANA?» con dos nombres, cabezas de hipopótamo asomadas en el agua.
import React from 'react';
import {clamp, ease, ramp} from './kit';
import {Hippo} from './fighters';

const F = 'Montserrat';
const OUT = '#1b1b1f';
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const WATER = '#3d7f8f';

// río de sabana: cielo, acacias, río con brillos, orilla de arena abajo. bank = y donde empieza la orilla de adelante
export const River: React.FC<{t: number; bank?: number; dusk?: number}> = ({t, bank = 1500, dusk = 0}) => (<>
  <defs><linearGradient id="rsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={dusk ? '#f08a5d' : '#8fd3e8'} /><stop offset="1" stopColor={dusk ? '#ffd29a' : '#e9f6e4'} /></linearGradient>
    <linearGradient id="rwat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5aa7b3" /><stop offset="1" stopColor={WATER} /></linearGradient></defs>
  <rect width={1080} height={1920} fill="url(#rsky)" />
  <circle cx={830} cy={300} r={100} fill={dusk ? '#ffe2a8' : '#fff6cf'} opacity={0.9} />
  <path d="M0 860 Q200 800 400 840 Q620 790 820 830 Q960 810 1080 840 L1080 960 L0 960 Z" fill="#b9b36a" />
  {[[150, 830, 1], [520, 815, 0.8], [880, 825, 1.15]].map(([x, y, k], i) => <g key={i} transform={`translate(${x},${y}) scale(${k})`}>
    <path d="M-6 0 L-4 -120 Q-30 -150 -60 -160 M-4 -120 Q20 -150 50 -165" stroke="#5a4030" strokeWidth={10} fill="none" strokeLinecap="round" />
    <ellipse cx={-10} cy={-170} rx={130} ry={30} fill="#5e8a3a" /><ellipse cx={20} cy={-185} rx={90} ry={22} fill="#6f9c45" /></g>)}
  <rect y={940} width={1080} height={bank - 940} fill="url(#rwat)" />
  {[...Array(16)].map((_, i) => { const y = 980 + rnd(i) * (bank - 1020); const x = ((rnd(i + 5) * 1200 + t * (30 + rnd(i) * 30)) % 1300) - 110;
    return <path key={i} d={`M${x} ${y} q20 -8 40 0 q20 8 40 0`} stroke="#c9eef0" strokeWidth={5} fill="none" opacity={0.55} />; })}
  <path d={`M0 ${bank} Q270 ${bank - 30} 540 ${bank - 10} Q810 ${bank + 10} 1080 ${bank - 20} L1080 1920 L0 1920 Z`} fill="#e2c48a" />
  <path d={`M0 ${bank + 40} Q300 ${bank + 10} 600 ${bank + 30} Q850 ${bank + 50} 1080 ${bank + 20}`} stroke="#cfa96a" strokeWidth={10} fill="none" />
  {[...Array(18)].map((_, i) => <ellipse key={i} cx={rnd(i + 30) * 1080} cy={bank + 80 + rnd(i + 50) * 300} rx={10 + rnd(i) * 14} ry={5} fill="#c79f62" opacity={0.6} />)}
</>);
// agua de adelante (para tapar la mitad de abajo de algo que está en el río)
export const WaterFront: React.FC<{t: number; y: number; h?: number}> = ({t, y, h = 400}) => (<g>
  <path d={`M0 ${y} ${[...Array(19)].map((_, i) => `Q${i * 60 + 30} ${y - 10 + Math.sin(t * 3 + i) * 6} ${i * 60 + 60} ${y}`).join(' ')} L1080 ${y + h} L0 ${y + h} Z`} fill={WATER} opacity={0.94} />
  <path d={`M0 ${y} ${[...Array(19)].map((_, i) => `Q${i * 60 + 30} ${y - 10 + Math.sin(t * 3 + i) * 6} ${i * 60 + 60} ${y}`).join(' ')}`} stroke="#c9eef0" strokeWidth={6} fill="none" /></g>);
// salpicadura
export const Splash: React.FC<{t: number; t0: number; x: number; y: number; s?: number}> = ({t, t0, x, y, s = 1}) => {
  const k = (t - t0) / 0.8; if (k < 0 || k > 1) return null;
  return (<g opacity={1 - k * k}>{[...Array(12)].map((_, j) => { const a = -Math.PI * (0.1 + 0.8 * j / 11); const r = (60 + 260 * ease(k)) * s;
    return <circle key={j} cx={x + Math.cos(a) * r} cy={y + Math.sin(a) * r * (1.2 - k) + 300 * k * k * s} r={(14 + 10 * rnd(j)) * s * (1 - 0.5 * k)} fill="#e6fbff" stroke="#7cc5d0" strokeWidth={3} />; })}
    <ellipse cx={x} cy={y} rx={(80 + 220 * k) * s} ry={(18 + 40 * k) * s} fill="none" stroke="#e6fbff" strokeWidth={10 * (1 - k)} /></g>);
};
// río Magdalena al atardecer: palmas, pasto alto, letrero amarillo de «PELIGRO HIPOPÓTAMOS», bandera
export const RioCol: React.FC<{t: number}> = ({t}) => (<>
  <defs><linearGradient id="csky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2a35e" /><stop offset="0.6" stopColor="#ffd59a" /><stop offset="1" stopColor="#ffe9bf" /></linearGradient></defs>
  <rect width={1080} height={1920} fill="url(#csky)" />
  <circle cx={300} cy={760} r={120} fill="#fff0c4" opacity={0.85} />
  <path d="M0 820 Q240 760 520 800 Q800 760 1080 790 L1080 900 L0 900 Z" fill="#6e8f4a" />
  {[120, 330, 700, 960].map((x, i) => <g key={i} transform={`translate(${x},${860}) rotate(${Math.sin(t + i) * 1.5})`}>
    <path d="M0 0 Q-6 -160 6 -300" stroke="#6b4a2e" strokeWidth={14} fill="none" />
    {[...Array(7)].map((_, k) => { const a = -150 + k * 50; return <path key={k} d={`M6 -300 q${Math.cos(a * Math.PI / 180) * 70} ${-30 + Math.abs(k - 3) * 20} ${Math.cos(a * Math.PI / 180) * 150} ${40 + Math.abs(k - 3) * 30}`} stroke="#3f7a3a" strokeWidth={18} fill="none" strokeLinecap="round" />; })}</g>)}
  <rect y={880} width={1080} height={700} fill="#4d8a8c" />
  {[...Array(14)].map((_, i) => { const y = 920 + rnd(i) * 600; const x = ((rnd(i + 5) * 1200 + t * 40) % 1300) - 110;
    return <path key={i} d={`M${x} ${y} q20 -8 40 0 q20 8 40 0`} stroke="#ffe2b0" strokeWidth={5} fill="none" opacity={0.5} />; })}
  <path d="M0 1580 Q300 1550 600 1570 Q850 1590 1080 1560 L1080 1920 L0 1920 Z" fill="#7a9a4a" />
  {[...Array(40)].map((_, i) => <path key={i} d={`M${rnd(i) * 1080} ${1600 + rnd(i + 9) * 300} l${-8 + rnd(i + 2) * 16} -60`} stroke="#5d7d36" strokeWidth={7} strokeLinecap="round" />)}
</>);
export const HippoHead: React.FC<{t: number; x: number; y: number; s?: number; k?: number}> = ({t, x, y, s = 1, k = 1}) => {
  if (k <= 0) return null; const up = ease(k); const blink = ((t * 0.7 + x * 0.01) % 3) < 0.1;
  return (<g transform={`translate(${x},${y + (1 - up) * 60}) scale(${s})`} opacity={clamp(k * 3)}>
    <path d="M-70 0 Q-74 -60 -30 -70 Q10 -76 40 -60 Q80 -50 84 -16 L84 0 Z" fill="#8f7b8e" stroke={OUT} strokeWidth={6} />
    <ellipse cx={-40} cy={-74} rx={10} ry={14} fill="#7a687a" stroke={OUT} strokeWidth={4} /><ellipse cx={-6} cy={-70} rx={18} ry={12} fill="#8f7b8e" stroke={OUT} strokeWidth={4} />
    {blink ? <path d="M-14 -70 h16" stroke={OUT} strokeWidth={4} /> : <circle cx={-4} cy={-70} r={6} fill="#2b1a12" />}
    <ellipse cx={58} cy={-48} rx={8} ry={4} fill="#3a2a35" /><path d={`M-90 0 q40 -10 80 0 q40 10 90 0`} stroke="#ffe2b0" strokeWidth={5} fill="none" /></g>);
};
// letrero de vía en rombo amarillo con la silueta del hipopótamo
export const DangerSign: React.FC<{t: number; t0: number; x: number; y: number; s?: number}> = ({t, t0, x, y, s = 1}) => {
  const a = ramp(t, t0, 0.35); if (a <= 0) return null; const sw = Math.sin((t - t0) * 6) * 6 * Math.max(0, 1 - (t - t0) / 1.2);
  return (<g transform={`translate(${x},${y}) scale(${s * (0.6 + 0.4 * a)}) rotate(${sw})`} opacity={a}>
    <rect x={-10} y={0} width={20} height={420} fill="#8a8f96" stroke={OUT} strokeWidth={5} />
    <g transform="translate(0,-10) rotate(45)"><rect x={-150} y={-150} width={300} height={300} rx={22} fill="#ffd23f" stroke={OUT} strokeWidth={10} /></g>
    <g transform="translate(-6,-4) scale(0.3)" fill={OUT}>
      <ellipse cx={-60} cy={0} rx={230} ry={130} />
      <path d="M100 -90 Q150 -150 220 -130 Q300 -110 340 -60 Q370 -10 340 40 Q300 70 230 60 L120 50 Z" />
      <circle cx={150} cy={-140} r={26} /><circle cx={205} cy={-138} r={20} />
      <rect x={-230} y={60} width={70} height={110} rx={18} /><rect x={-120} y={70} width={70} height={100} rx={18} />
      <rect x={20} y={70} width={70} height={100} rx={18} /><rect x={110} y={50} width={70} height={110} rx={18} />
      <path d="M-280 -30 q-40 0 -50 30" stroke={OUT} strokeWidth={22} fill="none" strokeLinecap="round" /></g>
    <rect x={-170} y={170} width={340} height={70} rx={12} fill="#fff" stroke={OUT} strokeWidth={6} />
    <text x={0} y={220} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={42} fill="#c1121f">¡PELIGRO!</text>
  </g>);
};
// balanza: lado izquierdo (pesado) baja con k
export const Seesaw: React.FC<{x: number; y: number; k: number; left: React.ReactNode; right: React.ReactNode}> = ({x, y, k, left, right}) => {
  const ang = -14 * ease(k);
  return (<g transform={`translate(${x},${y})`}>
    <path d="M-60 0 L0 -130 L60 0 Z" fill="#7a5a3a" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
    <g transform={`rotate(${ang} 0 -130)`}>
      <rect x={-460} y={-148} width={920} height={34} rx={10} fill="#a77b4f" stroke={OUT} strokeWidth={7} />
      <g transform="translate(-260,-150)">{left}</g><g transform="translate(260,-150)">{right}</g>
    </g></g>);
};
// medidor «¿QUIÉN GANA?» con dos nombres; p = % del de la izquierda
export const VsMeter: React.FC<{p: number; a?: number; l: string; r: string}> = ({p, a = 1, l, r}) => (
  <div style={{position: 'absolute', top: 60, left: 70, width: 940, opacity: a}}>
    <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: F, fontWeight: 900, fontSize: 36, color: '#fff', WebkitTextStroke: '7px #1b1b1f', paintOrder: 'stroke fill'}}>
      <span>{l} {Math.round(p)}%</span><span>{r} {100 - Math.round(p)}%</span></div>
    <div style={{marginTop: 8, height: 46, borderRadius: 23, border: '6px solid #1b1b1f', background: 'linear-gradient(90deg,#4f7a2e,#7fae4a)', overflow: 'hidden'}}>
      <div style={{width: `${p}%`, height: '100%', background: 'linear-gradient(90deg,#9b6fa0,#d79ea4)', borderRight: '6px solid #1b1b1f'}} /></div>
  </div>);
export const NameTag: React.FC<{t: number; t0: number; x: number; y: number; txt: string; col: string}> = ({t, t0, x, y, txt, col}) => {
  const a = ramp(t, t0, 0.25); if (a <= 0) return null;
  return <div style={{position: 'absolute', left: x - 260, top: y, width: 520, textAlign: 'center', opacity: a, transform: `scale(${0.7 + 0.3 * a})`}}>
    <span style={{background: col, color: '#fff', fontFamily: F, fontWeight: 900, fontSize: 46, padding: '6px 22px', borderRadius: 16, border: '5px solid #1b1b1f'}}>{txt}</span></div>;
};
