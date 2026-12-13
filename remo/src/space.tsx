// Kit «espacio» (13-dic) para preguntas gancho de supervivencia: fondo de estrellas con la Tierra, el que flota sin traje (Flotador, con
// hinchazón, cachetes inflados, soltar el aire, saliva que hierve, desmayo), estación con la escotilla abierta, cámara de vacío de 1965 (sepia),
// manómetro, cronómetro grande, corazón que se frena, perro de laboratorio, termo y línea de tiempo con zonas.
import React from 'react';
import {clamp, ease, ramp} from './kit';

const OUT = '#14121c';
const F = 'Montserrat';
export const rnd = (i: number) => { const x = Math.sin(i * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };

// ---------- fondo ----------
export const SpaceBg: React.FC<{t: number; earth?: number; tint?: string}> = ({t, earth = 1, tint = '#0b0c2a'}) => (<>
  <defs>
    <radialGradient id="neb1" cx="0.25" cy="0.3" r="0.6"><stop offset="0" stopColor="#5a2a86" stopOpacity="0.55" /><stop offset="1" stopColor="#5a2a86" stopOpacity="0" /></radialGradient>
    <radialGradient id="neb2" cx="0.8" cy="0.55" r="0.5"><stop offset="0" stopColor="#1f6f8b" stopOpacity="0.45" /><stop offset="1" stopColor="#1f6f8b" stopOpacity="0" /></radialGradient>
    <linearGradient id="earthG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3fa7e0" /><stop offset="0.6" stopColor="#1c5fa8" /><stop offset="1" stopColor="#0e2f63" /></linearGradient>
    <radialGradient id="atmo" cx="0.5" cy="0.5" r="0.5"><stop offset="0.86" stopColor="#7fd3ff" stopOpacity="0" /><stop offset="0.93" stopColor="#7fd3ff" stopOpacity="0.55" /><stop offset="1" stopColor="#7fd3ff" stopOpacity="0" /></radialGradient>
  </defs>
  <rect width={1080} height={1920} fill={tint} />
  <rect width={1080} height={1920} fill="url(#neb1)" /><rect width={1080} height={1920} fill="url(#neb2)" />
  {[...Array(140)].map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 300) * 1920} r={0.8 + rnd(i + 7) * 2.6}
    fill="#fff" opacity={0.35 + 0.65 * Math.abs(Math.sin(t * (0.6 + rnd(i + 2)) + i))} />)}
  {earth > 0 && <g transform={`translate(540,${2550 - 220 * earth}) rotate(${t * 1.5})`}>
    <circle r={1150} fill="url(#atmo)" />
    <circle r={1060} fill="url(#earthG)" />
    {[...Array(9)].map((_, i) => <path key={i} transform={`rotate(${i * 40})`} d={`M${-200 + rnd(i) * 300} -1000 q120 -40 260 10 q90 40 40 110 q-140 60 -230 -20 z`} fill="#3f9d4c" opacity={0.85} />)}
    {[...Array(12)].map((_, i) => <ellipse key={'c' + i} transform={`rotate(${i * 31 + 10})`} cx={rnd(i + 5) * 200 - 100} cy={-1010} rx={150} ry={22} fill="#fff" opacity={0.55} />)}
  </g>}
</>);

// ---------- estación con escotilla ----------
export const Station: React.FC<{t: number; x: number; y: number; s?: number; open?: number}> = ({t, x, y, s = 1, open = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-560} y={-150} width={240} height={300} fill="#2c4a7a" stroke={OUT} strokeWidth={8} />
    {[0, 1, 2].map(i => <rect key={i} x={-545 + i * 75} y={-130} width={60} height={260} fill={i % 2 ? '#3c6cb0' : '#2f5a99'} stroke={OUT} strokeWidth={4} />)}
    <rect x={-330} y={-120} width={60} height={240} fill="#9aa3b5" stroke={OUT} strokeWidth={6} />
    <rect x={-280} y={-230} width={560} height={460} rx={110} fill="#d9dde6" stroke={OUT} strokeWidth={10} />
    {[-180, -60, 60, 180].map(k => <line key={k} x1={k} y1={-226} x2={k} y2={226} stroke="#a9b0bf" strokeWidth={6} />)}
    <rect x={-240} y={-40} width={480} height={22} fill="#e4572e" />
    <circle cx={-170} cy={-120} r={40} fill="#0d1530" stroke={OUT} strokeWidth={8} /><circle cx={-178} cy={-128} r={10} fill="#7fd3ff" opacity={0.7} />
    {/* escotilla: marco y puerta que se abre */}
    <rect x={40} y={-150} width={200} height={300} rx={40} fill="#0b0c14" stroke={OUT} strokeWidth={10} />
    <rect x={40} y={-150} width={200} height={300} rx={40} fill="#ffcf7a" opacity={0.25 + 0.1 * Math.sin(t * 9)} />
    <g transform={`translate(240,-150) scale(${1 - 0.9 * open},1)`}><rect x={-200} y={0} width={200} height={300} rx={40} fill="#c3c9d6" stroke={OUT} strokeWidth={10} />
      <circle cx={-100} cy={150} r={34} fill="none" stroke={OUT} strokeWidth={8} /></g>
    <circle cx={260} cy={-190} r={14} fill={Math.sin(t * 8) > 0 ? '#ff3b30' : '#5a1010'} stroke={OUT} strokeWidth={4} />
  </g>);

// ---------- el que flota sin traje ----------
export type FFace = 'shock' | 'puff' | 'exhale' | 'boil' | 'faint' | 'calm' | 'worried';
export const Floater: React.FC<{t: number; x: number; y: number; s?: number; rot?: number; swell?: number; face?: FFace; frost?: number}> =
  ({t, x, y, s = 1, rot = 0, swell = 0, face = 'shock', frost = 0}) => {
  const sw = 1 + 0.32 * swell; const drift = (k: number) => Math.sin(t * 1.3 + k) * 14;
  const skin = '#e0ac69', shirt = '#f3a712', pants = '#2d4a7a', hair = '#2b1b10';
  const limb = (x0: number, y0: number, a: number, len: number, w: number, c: string) => {
    const ex = x0 + Math.sin(a * Math.PI / 180) * len, ey = y0 + Math.cos(a * Math.PI / 180) * len;
    return (<g><path d={`M${x0} ${y0} L${ex} ${ey}`} stroke={OUT} strokeWidth={w * sw + 10} strokeLinecap="round" />
      <path d={`M${x0} ${y0} L${ex} ${ey}`} stroke={c} strokeWidth={w * sw} strokeLinecap="round" /></g>);
  };
  const closed = face === 'faint';
  return (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    {/* piernas y brazos a la deriva */}
    {limb(-40, 120, 20 + drift(1), 230, 64, pants)}{limb(40, 120, -25 + drift(2), 230, 64, pants)}
    <ellipse cx={-40 + Math.sin((20 + drift(1)) * Math.PI / 180) * 250} cy={120 + Math.cos((20 + drift(1)) * Math.PI / 180) * 250} rx={44} ry={26} fill="#f4f1ea" stroke={OUT} strokeWidth={8} />
    <ellipse cx={40 + Math.sin((-25 + drift(2)) * Math.PI / 180) * 250} cy={120 + Math.cos((-25 + drift(2)) * Math.PI / 180) * 250} rx={44} ry={26} fill="#f4f1ea" stroke={OUT} strokeWidth={8} />
    {limb(-95, -90, -125 + drift(3), 200, 46, skin)}{limb(95, -90, 120 + drift(4), 200, 46, skin)}
    {/* torso */}
    <path d={`M${-110 * sw} -130 Q0 ${-160} ${110 * sw} -130 L${100 * sw} 140 Q0 165 ${-100 * sw} 140 Z`} fill={shirt} stroke={OUT} strokeWidth={10} strokeLinejoin="round" />
    <path d="M-40 -40 q40 30 80 0" stroke="#c97f00" strokeWidth={8} fill="none" />
    {/* cabeza */}
    <g transform={`translate(0,-250) rotate(${Math.sin(t * 0.9) * 6})`}>
      <ellipse cx={0} cy={0} rx={115 * (1 + 0.18 * swell)} ry={125 * (1 + 0.12 * swell)} fill={skin} stroke={OUT} strokeWidth={10} />
      {[...Array(11)].map((_, i) => <circle key={i} cx={-100 + i * 20} cy={-108 + Math.abs(i - 5) * 6 + Math.sin(t * 3 + i) * 3} r={30} fill={hair} />)}
      {face === 'puff' && <><circle cx={-70} cy={40} r={48} fill="#f08c7a" opacity={0.75} /><circle cx={70} cy={40} r={48} fill="#f08c7a" opacity={0.75} /></>}
      {closed ? <path d="M-70 -8 q25 14 50 0 M20 -8 q25 14 50 0" stroke={OUT} strokeWidth={9} fill="none" strokeLinecap="round" />
        : <g><ellipse cx={-45} cy={-10} rx={face === 'shock' || face === 'boil' ? 30 : 22} ry={face === 'shock' || face === 'boil' ? 36 : 26} fill="#fff" stroke={OUT} strokeWidth={7} />
          <ellipse cx={45} cy={-10} rx={face === 'shock' || face === 'boil' ? 30 : 22} ry={face === 'shock' || face === 'boil' ? 36 : 26} fill="#fff" stroke={OUT} strokeWidth={7} />
          <circle cx={-42 + Math.sin(t * 2) * 5} cy={-6} r={11} fill={OUT} /><circle cx={48 + Math.sin(t * 2) * 5} cy={-6} r={11} fill={OUT} />
          {face === 'worried' && <path d="M-75 -55 L-20 -40 M75 -55 L20 -40" stroke={OUT} strokeWidth={8} strokeLinecap="round" />}</g>}
      {face === 'shock' && <ellipse cx={0} cy={70} rx={30} ry={38 + 4 * Math.sin(t * 6)} fill="#3a0d0d" stroke={OUT} strokeWidth={7} />}
      {face === 'puff' && <path d="M-22 70 q22 -8 44 0" stroke={OUT} strokeWidth={8} fill="none" strokeLinecap="round" />}
      {face === 'exhale' && <ellipse cx={0} cy={70} rx={20} ry={24} fill="#3a0d0d" stroke={OUT} strokeWidth={7} />}
      {face === 'calm' && <path d="M-30 64 q30 18 60 0" stroke={OUT} strokeWidth={8} fill="none" strokeLinecap="round" />}
      {face === 'worried' && <path d="M-30 78 q30 -16 60 0" stroke={OUT} strokeWidth={8} fill="none" strokeLinecap="round" />}
      {face === 'faint' && <path d="M-26 72 q26 10 52 0" stroke={OUT} strokeWidth={7} fill="none" />}
      {face === 'boil' && <g><ellipse cx={0} cy={72} rx={40} ry={34} fill="#3a0d0d" stroke={OUT} strokeWidth={7} />
        <path d="M-26 78 Q0 62 26 78 Q22 100 0 102 Q-22 100 -26 78 Z" fill="#e86a7a" />
        {[0, 1, 2, 3, 4, 5].map(k => { const ph = (t * 1.6 + k * 0.37) % 1; return <circle key={k} cx={-22 + k * 9 + Math.sin(k * 3 + t * 5) * 6} cy={70 - ph * 90} r={4 + ph * 9}
          fill="none" stroke="#dff6ff" strokeWidth={3} opacity={1 - ph} />; })}</g>}
      {frost > 0 && <g opacity={frost}>{[...Array(8)].map((_, i) => <path key={i} transform={`rotate(${i * 45}) translate(0,-118)`} d="M0 0 l0 -24 M-8 -10 l8 -6 l8 6" stroke="#bfefff" strokeWidth={5} fill="none" />)}</g>}
    </g>
    {face === 'exhale' && [0, 1, 2, 3].map(k => { const ph = (t * 1.2 + k * 0.25) % 1; return <g key={k} opacity={1 - ph}>
      <circle cx={30 + ph * 220} cy={-180 - ph * 60 + Math.sin(k + t * 4) * 12} r={14 + ph * 30} fill="#dff6ff" opacity={0.6} /></g>; })}
  </g>);
};

// ---------- cronómetro grande ----------
export const Clock: React.FC<{sec: number; x?: number; y?: number; s?: number; col?: string; a?: number}> = ({sec, x = 540, y = 330, s = 1, col = '#ffd23f', a = 1}) => {
  const m = Math.floor(sec / 60), ss = Math.floor(sec % 60);
  return (<div style={{position: 'absolute', left: x - 260 * s, top: y - 90 * s, width: 520 * s, textAlign: 'center', opacity: a,
    fontFamily: F, fontWeight: 900, fontSize: 150 * s, color: col, WebkitTextStroke: `${12 * s}px #14121c`, paintOrder: 'stroke fill', letterSpacing: 4}}>
    {String(m).padStart(2, '0')}:{String(ss).padStart(2, '0')}</div>);
};

// ---------- sello ✓ / ✗ ----------
export const Stamp: React.FC<{t: number; t0: number; x: number; y: number; txt: string; ok?: boolean; s?: number; rot?: number}> = ({t, t0, x, y, txt, ok = false, s = 1, rot = -6}) => {
  const a = ramp(t, t0, 0.18); if (a <= 0) return null; const pop = 1 + 0.5 * Math.max(0, 1 - (t - t0) / 0.22);
  const c = ok ? '#29bf12' : '#e63946';
  return (<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s * pop})`, opacity: a,
    display: 'flex', alignItems: 'center', gap: 18, background: '#fffaf0', border: `9px solid ${c}`, borderRadius: 26, padding: '10px 30px',
    boxShadow: '0 10px 0 #14121c', fontFamily: F, fontWeight: 900, fontSize: 70, color: '#14121c', whiteSpace: 'nowrap'}}>
    <span style={{color: c, fontSize: 86}}>{ok ? '✓' : '✗'}</span>{txt}</div>);
};

// ---------- termo (el vacío aísla) ----------
export const Thermos: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-80} y={-230} width={160} height={400} rx={40} fill="#c0392b" stroke={OUT} strokeWidth={9} />
    <rect x={-56} y={-200} width={112} height={340} rx={28} fill="#f4f1ea" stroke={OUT} strokeWidth={6} />
    <rect x={-46} y={-190} width={92} height={320} rx={22} fill="none" stroke="#9aa3b5" strokeWidth={4} strokeDasharray="10 10" />
    <rect x={-60} y={-290} width={120} height={70} rx={18} fill="#2d3047" stroke={OUT} strokeWidth={8} />
    {[0, 1, 2].map(k => <path key={k} d={`M${-30 + k * 30} -310 q-14 -30 0 -60 q14 -30 0 -60`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.3 + 0.3 * Math.sin(t * 3 + k)} />)}
  </g>);

// ---------- pulmones ----------
export const Lungs: React.FC<{t: number; x: number; y: number; s?: number; inflate?: number; crack?: number}> = ({t, x, y, s = 1, inflate = 0, crack = 0}) => {
  const k = 1 + 0.35 * inflate + 0.03 * Math.sin(t * 9) * inflate;
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M0 -220 L0 -60 M0 -60 Q-40 -30 -70 -40 M0 -60 Q40 -30 70 -40" stroke="#e8e0d0" strokeWidth={26} fill="none" strokeLinecap="round" />
    {[-1, 1].map(d => <g key={d} transform={`translate(${d * 130},40) scale(${d * k},${k})`}>
      <path d="M-40 -150 Q60 -170 90 -40 Q110 120 20 170 Q-60 190 -70 60 Q-80 -60 -40 -150 Z" fill="#f28b9b" stroke={OUT} strokeWidth={9} />
      <path d="M-30 -60 q40 30 70 10 M-40 40 q50 20 90 -10" stroke="#c9566a" strokeWidth={6} fill="none" />
      {crack > 0 && <path d="M0 -120 l20 50 l-25 30 l30 40 l-20 50" stroke="#14121c" strokeWidth={7} fill="none" opacity={crack} />}
    </g>)}
  </g>);
};

// ---------- cámara de vacío de 1965 (sepia) ----------
export const Chamber: React.FC<{t: number; leak?: number; air?: number; faint?: number}> = ({t, leak = 0, air = 0, faint = 0}) => {
  const P = 1 - leak * (1 - air);   // presión 1 → 0 → vuelve
  return (<g>
    <rect width={1080} height={1920} fill="#2a2118" />
    <rect y={1300} width={1080} height={620} fill="#3a2e22" />
    {[...Array(12)].map((_, i) => <line key={i} x1={i * 100} y1={1300} x2={i * 100 - 200} y2={1920} stroke="#2a2118" strokeWidth={4} />)}
    {/* cilindro */}
    <rect x={190} y={420} width={700} height={940} rx={60} fill="#5c5245" stroke="#1a140e" strokeWidth={12} />
    <rect x={240} y={480} width={600} height={820} rx={40} fill="#1b1712" />
    <ellipse cx={540} cy={430} rx={350} ry={60} fill="#6d6253" stroke="#1a140e" strokeWidth={10} />
    {[520, 900, 1260].map(yy => <rect key={yy} x={176} y={yy} width={728} height={26} fill="#4a4136" stroke="#1a140e" strokeWidth={6} />)}
    {/* técnico con traje plateado */}
    <g transform={`translate(540,1240) rotate(${faint * -8})`}>
      <rect x={-60} y={-200} width={50} height={200} rx={22} fill="#b9b3a6" stroke="#1a140e" strokeWidth={6} />
      <rect x={10} y={-200} width={50} height={200} rx={22} fill="#b9b3a6" stroke="#1a140e" strokeWidth={6} />
      <rect x={-100} y={-470} width={200} height={290} rx={60} fill="#cfc8b8" stroke="#1a140e" strokeWidth={7} />
      <path d={`M-100 -430 Q-170 -340 ${-150 + faint * 30} ${-250 + faint * 60}`} stroke="#cfc8b8" strokeWidth={50} fill="none" strokeLinecap="round" />
      <path d={`M100 -430 Q170 -340 ${150 - faint * 30} ${-250 + faint * 60}`} stroke="#cfc8b8" strokeWidth={50} fill="none" strokeLinecap="round" />
      <circle cx={0} cy={-560} r={100} fill="#d9d2c2" stroke="#1a140e" strokeWidth={7} />
      <ellipse cx={0} cy={-555} rx={70} ry={58} fill="#3a3229" />
      <ellipse cx={-22} cy={-575} rx={20} ry={10} fill="#fff" opacity={0.35} />
      {/* manguera que se suelta */}
      <path d={`M60 -380 Q220 -330 ${300 - leak * 40} ${-260 + leak * 90}`} stroke="#6b5f4f" strokeWidth={22} fill="none" strokeLinecap="round" />
      {leak > 0 && air < 0.5 && [0, 1, 2, 3, 4].map(k => { const ph = (t * 3 + k * 0.2) % 1;
        return <circle key={k} cx={70 + ph * 120} cy={-370 - ph * 80 + Math.sin(k * 5) * 20} r={6 + ph * 18} fill="#e8dcc0" opacity={(1 - ph) * 0.8} />; })}
    </g>
    {/* manómetro */}
    <g transform="translate(880,330)">
      <circle r={120} fill="#e8dcc0" stroke="#1a140e" strokeWidth={12} />
      {[...Array(9)].map((_, i) => { const a = (-130 + i * 32.5) * Math.PI / 180; return <line key={i} x1={Math.sin(a) * 88} y1={-Math.cos(a) * 88} x2={Math.sin(a) * 106} y2={-Math.cos(a) * 106} stroke="#1a140e" strokeWidth={6} />; })}
      <path d="M-80 70 A110 110 0 0 1 -60 -96" stroke="#c0392b" strokeWidth={10} fill="none" />
      <line x1={0} y1={0} x2={Math.sin((-130 + 260 * P) * Math.PI / 180) * 90} y2={-Math.cos((-130 + 260 * P) * Math.PI / 180) * 90} stroke="#1a140e" strokeWidth={10} strokeLinecap="round" />
      <circle r={14} fill="#1a140e" />
    </g>
  </g>);
};

// ---------- corazón que se frena ----------
export const Heart: React.FC<{t: number; x: number; y: number; s?: number; rate?: number}> = ({t, x, y, s = 1, rate = 1}) => {
  const b = Math.pow(Math.max(0, Math.sin(t * Math.PI * 2 * 1.2 * rate)), 8) * rate;
  return (<g transform={`translate(${x},${y}) scale(${s * (1 + 0.12 * b)})`}>
    <path d="M0 120 C-200 -20 -150 -180 -60 -170 C-20 -165 0 -130 0 -110 C0 -130 20 -165 60 -170 C150 -180 200 -20 0 120 Z" fill="#d62839" stroke={OUT} strokeWidth={10} />
    <path d="M-80 -120 q-40 20 -40 70" stroke="#ff8a9a" strokeWidth={14} fill="none" strokeLinecap="round" />
  </g>);
};

// ---------- perro de laboratorio (sin heridas) ----------
export const Dog: React.FC<{t: number; x: number; y: number; s?: number; sleep?: boolean; col?: string}> = ({t, x, y, s = 1, sleep = false, col = '#c49a6c'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={8} rx={170} ry={20} fill="#000" opacity={0.25} />
    {!sleep && [-90, -50, 60, 100].map((lx, i) => <rect key={i} x={lx - 14} y={-80} width={28} height={88} rx={12} fill={col} stroke={OUT} strokeWidth={6} />)}
    <ellipse cx={0} cy={sleep ? -40 : -110} rx={150} ry={sleep ? 50 : 66} fill={col} stroke={OUT} strokeWidth={8} />
    <path d={`M140 ${sleep ? -50 : -130} q50 ${-30 + Math.sin(t * 6) * (sleep ? 2 : 20)} 70 -10`} stroke={col} strokeWidth={20} fill="none" strokeLinecap="round" />
    <g transform={`translate(-150,${sleep ? -50 : -160})`}>
      <ellipse cx={0} cy={0} rx={70} ry={60} fill={col} stroke={OUT} strokeWidth={8} />
      <ellipse cx={-60} cy={30} rx={40} ry={28} fill="#e2c4a0" stroke={OUT} strokeWidth={6} />
      <circle cx={-92} cy={22} r={12} fill={OUT} />
      <path d="M30 -40 q40 40 10 90" fill="#8a6440" stroke={OUT} strokeWidth={6} />
      {sleep ? <path d="M-30 -10 q12 8 24 0" stroke={OUT} strokeWidth={6} fill="none" /> : <circle cx={-20} cy={-10} r={10} fill={OUT} />}
    </g>
  </g>);

// ---------- línea de tiempo con zonas ----------
export const Timeline: React.FC<{t: number; t0: number; y: number; p: number}> = ({t, t0, y, p}) => {
  const a = ramp(t, t0, 0.3); if (a <= 0) return null; const X = (s: number) => 90 + 900 * s / 150;
  return (<g opacity={a} transform={`translate(0,${y})`}>
    <rect x={X(0)} y={0} width={X(15) - X(0)} height={90} fill="#29bf12" stroke={OUT} strokeWidth={6} />
    <rect x={X(15)} y={0} width={X(90) - X(15)} height={90} fill="#f3a712" stroke={OUT} strokeWidth={6} />
    <rect x={X(90)} y={0} width={X(120) - X(90)} height={90} fill="#e4572e" stroke={OUT} strokeWidth={6} />
    <rect x={X(120)} y={0} width={X(150) - X(120)} height={90} fill="#5a1010" stroke={OUT} strokeWidth={6} />
    {[[0, '0 s'], [15, '15 s'], [90, '90 s'], [120, '2 min']].map(([s, l]) => <text key={l as string} x={X(s as number)} y={160} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={46} fill="#fff" stroke={OUT} strokeWidth={8} paintOrder="stroke">{l}</text>)}
    <g transform={`translate(${X(clamp(p, 0, 150))},-30)`}><path d="M-26 -40 L26 -40 L0 0 Z" fill="#fff" stroke={OUT} strokeWidth={6} /></g>
  </g>);
};
export const Label: React.FC<{t: number; t0: number; x: number; y: number; txt: string; col?: string; fs?: number}> = ({t, t0, x, y, txt, col = '#fff', fs = 54}) => {
  const a = ramp(t, t0, 0.25); if (a <= 0) return null;
  return (<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,0) scale(${0.8 + 0.2 * a})`, opacity: a, fontFamily: F, fontWeight: 900, fontSize: fs,
    color: col, WebkitTextStroke: '10px #14121c', paintOrder: 'stroke fill', whiteSpace: 'nowrap', textAlign: 'center'}}>{txt}</div>);
};
export {ease};
