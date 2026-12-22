// Kit «chiquitos» (22-dic, para el 24-dic; DATOS DE MIEDO «3 animales chiquitos de Colombia que nunca debes tocar»).
// Estilo NUEVO: lámina de CUADERNO DE NATURALISTA — papel crema con fibras y manchas de café, tinta sepia con achurado,
// nombres científicos en cursiva y UN color fuerte por animal (óxido para la oruga, oro para la rana, café rojizo para la araña).
// La casa de noche va en azul tinta con luz de luna.
// Piezas: Papel (hoja con renglones, mancha y `night` 0–1 se oscurece), Sello (#3/#2/#1 en tinta roja), Nombre (cursiva + flecha),
// Rama, Oruga (`crawl`, `bristle` 0–1 pelos que se erizan), Dedo (`k` se acerca desde un borde, `rot`), Lupa, Tubo (sangre que no cuaja: `slosh`),
// Cronometro (`a` ángulo), Hoja (hoja grande en tinta), Lluvia, Rana (`throat` 0–1 croa, `glow`, `blink`), Regla (escala en cm),
// Hombres (10 siluetas: `off(i)` 0–1 se apagan), Arana (`walk` fase, `rot`), Brazo (`patch` 0–1 mancha violácea), Pared (cuarto de noche),
// Cuadro (marco con paisaje: `lift` se separa de la pared, `legs` 0–1 patas que asoman por detrás, `twitch`).
import React from 'react';
import {clamp, ease} from './kit';
export const SEPIA = '#3a2414', SEPIA2 = '#6b4a2e', PAPER = '#efe3c6', PAPER2 = '#e2cfa4', RED = '#b8321f';
export const ORU = '#b5651d', OLIVA = '#7c7a2c', ORO = '#f2b705', ORO2 = '#ffe27a', ARA = '#7a4325', NOCHE = '#1a2139', NOCHE2 = '#283152', LUNA = '#9fb2d6';
export const rnd = (i: number) => { const x = Math.sin(i * 91.3 + 7.7) * 43758.5453; return x - Math.floor(x); };
export const lerp = (a: number, b: number, k: number) => a + (b - a) * clamp(k);
const F = 'Montserrat', CUR = 'Crimson Text';

// ---------- la hoja de papel ----------
export const Papel: React.FC<{t: number; night?: number; seed?: number}> = ({t, night = 0, seed = 1}) => (<g>
  <defs>
    <radialGradient id="pp-g" cx="0.5" cy="0.45" r="0.8"><stop offset="0" stopColor="#f6ecd3" /><stop offset="0.7" stopColor={PAPER} /><stop offset="1" stopColor="#c9b080" /></radialGradient>
    <filter id="pp-fib" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9 0.04" numOctaves="2" seed={seed} /><feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.22  0 0 0 0 0.1  0 0 0 0.22 0" /></filter>
    <radialGradient id="pp-cafe"><stop offset="0.75" stopColor="#a87a3d" stopOpacity="0" /><stop offset="0.9" stopColor="#a87a3d" stopOpacity="0.35" /><stop offset="1" stopColor="#a87a3d" stopOpacity="0" /></radialGradient>
  </defs>
  <rect x={-200} y={-200} width={1480} height={2320} fill="url(#pp-g)" />
  {[...Array(30)].map((_, i) => <line key={i} x1={-200} x2={1280} y1={120 + i * 62} y2={120 + i * 62} stroke="#9bb0b8" strokeWidth={2} opacity={0.35} />)}
  <line x1={130} x2={130} y1={-200} y2={2120} stroke="#d0756a" strokeWidth={3} opacity={0.45} />
  <rect x={-200} y={-200} width={1480} height={2320} filter="url(#pp-fib)" />
  <circle cx={880} cy={1640} r={170} fill="url(#pp-cafe)" />
  <circle cx={190} cy={330} r={90} fill="url(#pp-cafe)" opacity={0.6} />
  {night > 0 && <rect x={-200} y={-200} width={1480} height={2320} fill={NOCHE} opacity={night * 0.95} />}
</g>);

// sello rojo del conteo (#3, #2, #1): cae y rebota
export const Sello: React.FC<{t: number; t0: number; n: string; x?: number; y?: number; sub?: string}> = ({t, t0, n, x = 540, y = 300, sub}) => {
  const k = clamp((t - t0) / 0.18); if (t < t0) return null; const s = k < 1 ? 2.2 - 1.2 * ease(k) : 1 + 0.06 * Math.exp(-(t - t0 - 0.18) * 10) * Math.sin((t - t0) * 50);
  return (<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(-8deg) scale(${s})`, opacity: k, textAlign: 'center'}}>
    <div style={{display: 'inline-block', fontFamily: F, fontWeight: 900, fontSize: 170, lineHeight: 1, color: RED, border: `12px solid ${RED}`, borderRadius: 30, padding: '6px 40px 0',
      boxShadow: 'inset 0 0 0 6px rgba(239,227,198,.6)', mixBlendMode: 'multiply'}}>{n}</div>
    {sub && <div style={{fontFamily: F, fontWeight: 900, fontSize: 50, color: RED, marginTop: 8, letterSpacing: 4}}>{sub}</div>}
  </div>);
};
// nombre científico escrito a mano
export const Nombre: React.FC<{t: number; t0: number; x: number; y: number; txt: string; col?: string; fs?: number}> = ({t, t0, x, y, txt, col = SEPIA, fs = 64}) => {
  const k = clamp((t - t0) / 0.6); if (k <= 0) return null;
  return <div style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%,0) rotate(-3deg)', fontFamily: CUR, fontStyle: 'italic', fontSize: fs, color: col, whiteSpace: 'nowrap',
    clipPath: `inset(0 ${100 - k * 100}% 0 0)`}}>{txt}</div>;
};

// ---------- oruga ----------
export const Rama: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-700 40 Q-300 -10 0 20 Q300 50 700 0 L700 70 Q300 120 0 90 Q-300 60 -700 110 Z" fill="#c9a36b" stroke={SEPIA} strokeWidth={8} strokeLinejoin="round" />
    {[...Array(26)].map((_, i) => <path key={i} d={`M${-660 + i * 52} ${50 + Math.sin(i) * 10} q20 ${8 + rnd(i) * 10} 40 ${2}`} stroke={SEPIA2} strokeWidth={4} fill="none" />)}
    <path d="M-220 20 Q-260 -80 -340 -130 M-340 -130 q-60 -10 -90 20 M-340 -130 q10 -60 -20 -90" stroke={SEPIA} strokeWidth={10} fill="none" strokeLinecap="round" />
    <ellipse cx={-450} cy={-110} rx={70} ry={30} fill="#9b8b4a" stroke={SEPIA} strokeWidth={6} transform="rotate(-20,-450,-110)" />
  </g>);
// pelito ramificado (las cerdas de la Lonomia)
const Pelo: React.FC<{x: number; y: number; a: number; l: number; c: string}> = ({x, y, a, l, c}) => { const dx = Math.cos(a), dy = Math.sin(a); const ex = x + dx * l, ey = y + dy * l;
  return (<g stroke={c} strokeWidth={5} strokeLinecap="round" fill="none"><path d={`M${x} ${y} L${ex} ${ey}`} />
    {[0.45, 0.7, 0.92].map((f, i) => { const px = x + dx * l * f, py = y + dy * l * f; return <path key={i} d={`M${px} ${py} l${(dx * 0.4 - dy * 0.8) * l * 0.28} ${(dy * 0.4 + dx * 0.8) * l * 0.28} M${px} ${py} l${(dx * 0.4 + dy * 0.8) * l * 0.28} ${(dy * 0.4 - dx * 0.8) * l * 0.28}`} />; })}</g>); };
export const Oruga: React.FC<{t: number; x: number; y: number; s?: number; crawl?: number; bristle?: number; flip?: boolean}> = ({t, x, y, s = 1, crawl = 0, bristle = 0, flip = false}) => {
  const n = 8; const seg = (i: number) => { const ph = t * 6 * crawl - i * 0.55; return {x: -230 + i * 64 + Math.sin(ph) * 6 * crawl, y: -Math.max(0, Math.sin(ph)) * 34 * crawl}; };
  return (<g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
    {[...Array(n)].map((_, i) => { const p = seg(i); const r = i === n - 1 ? 46 : 52; const col = i % 2 ? OLIVA : '#8f8a34';
      return (<g key={i}>
        <ellipse cx={p.x} cy={p.y - 48} rx={r} ry={r * 0.95} fill={col} stroke={SEPIA} strokeWidth={7} />
        <path d={`M${p.x - 18} ${p.y - 78} l18 -14 l18 14 l-18 14 Z`} fill={ORU} stroke={SEPIA} strokeWidth={4} />
        <circle cx={p.x} cy={p.y - 30} r={7} fill="#f0e2b0" />
        {[...Array(6)].map((__, k) => { const a = -Math.PI / 2 + (k - 2.5) * 0.42 + Math.sin(t * 3 + i + k) * 0.05; const l = 70 + 26 * bristle + rnd(i * 7 + k) * 20;
          return <Pelo key={k} x={p.x + Math.cos(a) * r * 0.7} y={p.y - 48 + Math.sin(a) * r * 0.7} a={a} l={l} c={k % 2 ? ORU : '#5b5620'} />; })}
        <path d={`M${p.x - 20} ${p.y} l-6 18 M${p.x + 20} ${p.y} l6 18`} stroke={SEPIA} strokeWidth={8} strokeLinecap="round" />
      </g>); })}
    {(() => { const p = seg(n - 1); return <g><circle cx={p.x + 48} cy={p.y - 36} r={30} fill="#5b4a22" stroke={SEPIA} strokeWidth={6} /><circle cx={p.x + 58} cy={p.y - 44} r={6} fill="#111" /></g>; })()}
  </g>);
};

// dedo/mano que se acerca desde el borde derecho (k 0→1)
export const Dedo: React.FC<{x: number; y: number; k: number; s?: number; rot?: number; back?: number}> = ({x, y, k, s = 1, rot = 0, back = 0}) => {
  const d = lerp(900, 0, ease(k)) + back * 260;
  return (<g transform={`translate(${x + d},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M0 0 Q-10 -46 40 -52 L620 -70 L640 60 L60 52 Q-6 50 0 0 Z" fill="#e7b88f" stroke={SEPIA} strokeWidth={8} strokeLinejoin="round" />
    <path d="M14 -34 Q-6 0 14 36 L70 34 Q56 0 70 -36 Z" fill="#f6d7bd" stroke={SEPIA} strokeWidth={5} />
    <path d="M200 -40 q14 38 0 82 M300 -46 q-12 40 2 88" stroke={SEPIA2} strokeWidth={5} fill="none" />
    <path d="M560 -60 Q520 -150 640 -170 L700 -160 L700 80 L600 70" fill="#e7b88f" stroke={SEPIA} strokeWidth={8} strokeLinejoin="round" />
  </g>);
};

// lupa con lo que se ve adentro (children)
export const Lupa: React.FC<{x: number; y: number; r: number; id: string; children: any}> = ({x, y, r, id, children}) => (<g>
  <defs><clipPath id={id}><circle cx={x} cy={y} r={r} /></clipPath></defs>
  <path d={`M${x + r * 0.72} ${y + r * 0.72} L${x + r * 1.35} ${y + r * 1.35}`} stroke={SEPIA} strokeWidth={46} strokeLinecap="round" />
  <circle cx={x} cy={y} r={r} fill="#f6ecd3" />
  <g clipPath={`url(#${id})`}>{children}</g>
  <circle cx={x} cy={y} r={r} fill="none" stroke={SEPIA} strokeWidth={22} /><circle cx={x} cy={y} r={r - 18} fill="none" stroke="#fff" strokeWidth={6} opacity={0.35} />
  <path d={`M${x - r * 0.6} ${y - r * 0.3} A${r * 0.7} ${r * 0.7} 0 0 1 ${x - r * 0.2} ${y - r * 0.65}`} stroke="#fff" strokeWidth={12} fill="none" opacity={0.6} strokeLinecap="round" />
</g>);

// tubo de ensayo con sangre que NO cuaja: se ladea y la sangre sigue líquida
export const Tubo: React.FC<{t: number; x: number; y: number; s?: number; tilt?: number}> = ({t, x, y, s = 1, tilt = 0}) => {
  const lv = -40 + Math.sin(t * 5) * 14 * Math.abs(tilt) / 30;
  return (<g transform={`translate(${x},${y}) rotate(${tilt}) scale(${s})`}>
    <defs><clipPath id="tb-c"><path d="M-70 -320 V200 A70 70 0 0 0 70 200 V-320 Z" /></clipPath></defs>
    <g clipPath="url(#tb-c)"><g transform={`rotate(${-tilt})`}><path d={`M-300 ${lv} Q-120 ${lv - 20 * Math.sin(t * 6)} 0 ${lv} Q120 ${lv + 20 * Math.sin(t * 6)} 300 ${lv} V600 H-300 Z`} fill="#a3201a" />
      <path d={`M-300 ${lv} Q-120 ${lv - 20 * Math.sin(t * 6)} 0 ${lv} Q120 ${lv + 20 * Math.sin(t * 6)} 300 ${lv}`} stroke="#d9543f" strokeWidth={8} fill="none" />
      {[0, 1, 2].map(i => <circle key={i} cx={-30 + i * 28} cy={lv + 60 + ((t * 60 + i * 50) % 160)} r={6 + i * 2} fill="#d9543f" opacity={0.6} />)}</g></g>
    <path d="M-70 -320 V200 A70 70 0 0 0 70 200 V-320" fill="none" stroke={SEPIA} strokeWidth={10} />
    <rect x={-92} y={-345} width={184} height={36} rx={10} fill={PAPER2} stroke={SEPIA} strokeWidth={8} />
    <path d="M-40 -280 V160" stroke="#fff" strokeWidth={10} opacity={0.4} strokeLinecap="round" />
  </g>);
};
export const Cronometro: React.FC<{x: number; y: number; s?: number; a: number}> = ({x, y, s = 1, a}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-26} y={-190} width={52} height={50} rx={10} fill={SEPIA2} stroke={SEPIA} strokeWidth={8} />
    <circle r={150} fill="#f6ecd3" stroke={SEPIA} strokeWidth={14} />
    {[...Array(12)].map((_, i) => <line key={i} x1={0} y1={-120} x2={0} y2={i % 3 ? -104 : -92} stroke={SEPIA} strokeWidth={i % 3 ? 6 : 10} transform={`rotate(${i * 30})`} />)}
    <line x1={0} y1={14} x2={0} y2={-112} stroke={RED} strokeWidth={10} strokeLinecap="round" transform={`rotate(${a})`} />
    <circle r={14} fill={SEPIA} />
  </g>);

// ---------- rana ----------
export const Hoja: React.FC<{x: number; y: number; s?: number; rot?: number; fill?: string}> = ({x, y, s = 1, rot = 0, fill = '#d9c48f'}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M0 0 Q180 -220 520 -40 Q300 200 0 0 Z" fill={fill} stroke={SEPIA} strokeWidth={8} strokeLinejoin="round" />
    <path d="M0 0 Q260 -60 500 -40" stroke={SEPIA} strokeWidth={6} fill="none" />
    {[...Array(6)].map((_, i) => <path key={i} d={`M${80 + i * 70} ${-22 - i * 4} q40 -60 70 -${70 - i * 6} M${80 + i * 70} ${-22 - i * 4} q40 40 60 ${60 - i * 6}`} stroke={SEPIA2} strokeWidth={4} fill="none" />)}
    {[...Array(14)].map((_, i) => <path key={'h' + i} d={`M${60 + i * 30} ${30 + (i % 3) * 10} l20 -16`} stroke={SEPIA2} strokeWidth={3} opacity={0.7} />)}
  </g>);
export const Lluvia: React.FC<{t: number; o?: number; n?: number}> = ({t, o = 0.5, n = 60}) => (<g opacity={o}>
  {[...Array(n)].map((_, i) => { const x = rnd(i) * 1300 - 100, sp = 1400 + rnd(i + 9) * 600, y = ((rnd(i + 3) * 2200 + t * sp) % 2200) - 200;
    return <line key={i} x1={x} y1={y} x2={x - 26} y2={y + 70} stroke={SEPIA2} strokeWidth={4} strokeLinecap="round" />; })}</g>);
export const Rana: React.FC<{t: number; x: number; y: number; s?: number; throat?: number; glow?: number; blink?: number}> = ({t, x, y, s = 1, throat = 0, glow = 0, blink = 0}) => {
  const br = 1 + Math.sin(t * 2.4) * 0.015; const th = 34 + throat * 40;
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    <defs><radialGradient id="rn-g" cx="0.45" cy="0.35"><stop offset="0" stopColor={ORO2} /><stop offset="0.6" stopColor={ORO} /><stop offset="1" stopColor="#c98800" /></radialGradient>
      <radialGradient id="rn-h"><stop offset="0" stopColor={ORO2} stopOpacity="0.7" /><stop offset="1" stopColor={ORO} stopOpacity="0" /></radialGradient></defs>
    {glow > 0 && <circle cx={0} cy={-120} r={420} fill="url(#rn-h)" opacity={glow * (0.75 + 0.25 * Math.sin(t * 5))} />}
    <ellipse cx={0} cy={18} rx={250} ry={30} fill={SEPIA} opacity={0.18} />
    {/* patas traseras */}
    <path d="M-150 -20 Q-290 -60 -250 10 Q-210 30 -90 14 Z" fill="url(#rn-g)" stroke={SEPIA} strokeWidth={8} />
    <path d="M150 -20 Q290 -60 250 10 Q210 30 90 14 Z" fill="url(#rn-g)" stroke={SEPIA} strokeWidth={8} />
    {[-1, 1].map(sd => <g key={sd}>{[0, 1, 2].map(k => <path key={k} d={`M${sd * (240 + k * 18)} ${8} q${sd * 26} ${-6 + k * 10} ${sd * 44} ${4 + k * 6}`} stroke={SEPIA} strokeWidth={8} fill="none" strokeLinecap="round" />)}</g>)}
    {/* garganta que se infla */}
    <ellipse cx={0} cy={-40} rx={92 + throat * 30} ry={th} fill="#ffe9a6" stroke={SEPIA} strokeWidth={6} />
    {/* cuerpo */}
    <g transform={`scale(${br})`}><path d="M-170 -40 Q-200 -200 -60 -250 Q0 -265 60 -250 Q200 -200 170 -40 Q100 0 0 0 Q-100 0 -170 -40 Z" fill="url(#rn-g)" stroke={SEPIA} strokeWidth={9} />
      {[...Array(9)].map((_, i) => <circle key={i} cx={-110 + rnd(i) * 220} cy={-200 + rnd(i + 4) * 140} r={5 + rnd(i + 2) * 6} fill="#fff6c8" opacity={0.6} />)}
      {/* ojos negros grandes */}
      {[-1, 1].map(sd => <g key={sd}><circle cx={sd * 92} cy={-230} r={54} fill="url(#rn-g)" stroke={SEPIA} strokeWidth={8} />
        <ellipse cx={sd * 96} cy={-234} rx={36} ry={36 * (1 - blink)} fill="#120a04" /><circle cx={sd * 84} cy={-248} r={10 * (1 - blink)} fill="#fff" /></g>)}
      <path d="M-70 -150 Q0 -128 70 -150" stroke={SEPIA} strokeWidth={6} fill="none" strokeLinecap="round" />
      <circle cx={-22} cy={-178} r={5} fill={SEPIA} /><circle cx={22} cy={-178} r={5} fill={SEPIA} /></g>
    {/* patas delanteras */}
    {[-1, 1].map(sd => <g key={'d' + sd}><path d={`M${sd * 90} -30 Q${sd * 110} -6 ${sd * 120} 10`} stroke="#d99a00" strokeWidth={30} strokeLinecap="round" fill="none" />
      <path d={`M${sd * 90} -30 Q${sd * 110} -6 ${sd * 120} 10`} stroke={SEPIA} strokeWidth={6} fill="none" opacity={0.4} />
      {[-1, 0, 1].map(k => <circle key={k} cx={sd * 120 + k * 18} cy={16} r={11} fill={ORO} stroke={SEPIA} strokeWidth={5} />)}</g>)}
  </g>);
};
// regla en centímetros
export const Regla: React.FC<{x: number; y: number; cm?: number; px?: number}> = ({x, y, cm = 6, px = 70}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-20} y={0} width={cm * px + 40} height={70} fill="#f5e7b8" stroke={SEPIA} strokeWidth={6} />
    {[...Array(cm * 2 + 1)].map((_, i) => <line key={i} x1={i * px / 2} x2={i * px / 2} y1={0} y2={i % 2 ? 22 : 38} stroke={SEPIA} strokeWidth={4} />)}
    {[...Array(cm + 1)].map((_, i) => <text key={'n' + i} x={i * px} y={62} fontFamily={F} fontWeight={800} fontSize={22} fill={SEPIA} textAnchor="middle">{i}</text>)}
  </g>);

// 10 hombres: se apagan uno por uno (off(i) 0→1)
export const Hombres: React.FC<{t: number; off: (i: number) => number; x?: number; y?: number; s?: number}> = ({t, off, x = 540, y = 1100, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[...Array(10)].map((_, i) => { const row = i < 5 ? 0 : 1, c = i % 5; const px = (c - 2) * 170 + (row ? 85 : 0) - 42, py = row ? 330 : 0; const k = off(i);
      const col = k > 0.5 ? '#c9b892' : SEPIA; const sw = Math.sin(t * 2 + i) * 2 * (1 - k);
      return (<g key={i} transform={`translate(${px},${py + k * 18}) rotate(${sw})`} opacity={1 - 0.55 * k}>
        <circle cx={0} cy={-250} r={42} fill={col} stroke={SEPIA} strokeWidth={k > 0.5 ? 4 : 0} strokeDasharray={k > 0.5 ? '10 8' : undefined} />
        <path d="M-58 -196 Q0 -216 58 -196 L72 -40 L40 -40 L34 40 L-34 40 L-40 -40 L-72 -40 Z" fill={col} stroke={SEPIA} strokeWidth={k > 0.5 ? 4 : 0} strokeDasharray={k > 0.5 ? '10 8' : undefined} />
      </g>); })}
  </g>);

// ---------- araña de rincón ----------
export const Arana: React.FC<{t: number; x: number; y: number; s?: number; rot?: number; walk?: number; col?: string}> = ({t, x, y, s = 1, rot = 0, walk = 0, col = ARA}) => {
  const leg = (sd: number, i: number) => { const ph = t * 16 * walk + i * 1.6 + (sd > 0 ? Math.PI : 0); const sw = Math.sin(ph) * 12 * walk; const lift = Math.max(0, Math.cos(ph)) * 10 * walk;
    const a0 = (-60 + i * 38 + sw) * Math.PI / 180; const kx = sd * (70 + Math.cos(a0) * 120), ky = -10 + Math.sin(a0) * 110 - lift; const ex = sd * (120 + Math.cos(a0) * 230), ey = Math.sin(a0) * 230 + 40 * (i - 1.5);
    return <path key={sd + '-' + i} d={`M${sd * 34} ${-10 + (i - 1.5) * 16} L${kx} ${ky - 60} L${ex} ${ey}`} stroke={SEPIA} strokeWidth={13} fill="none" strokeLinejoin="round" strokeLinecap="round" />; };
  return (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    {[0, 1, 2, 3].map(i => leg(-1, i))}{[0, 1, 2, 3].map(i => leg(1, i))}
    {[0, 1, 2, 3].map(i => <g key={'c' + i}>{[-1, 1].map(sd => { const ph = t * 16 * walk + i * 1.6 + (sd > 0 ? Math.PI : 0); const sw = Math.sin(ph) * 12 * walk; const a0 = (-60 + i * 38 + sw) * Math.PI / 180;
      return <path key={sd} d={`M${sd * 34} ${-10 + (i - 1.5) * 16} L${sd * (70 + Math.cos(a0) * 120)} ${-10 + Math.sin(a0) * 110 - 60 - Math.max(0, Math.cos(ph)) * 10 * walk}`} stroke={col} strokeWidth={6} fill="none" />; })}</g>)}
    <ellipse cx={0} cy={110} rx={70} ry={96} fill={col} stroke={SEPIA} strokeWidth={8} />
    <path d="M-30 70 q30 20 60 0 M-26 120 q26 18 52 0" stroke="#5a2c16" strokeWidth={6} fill="none" opacity={0.7} />
    <ellipse cx={0} cy={-20} rx={62} ry={66} fill="#a0623b" stroke={SEPIA} strokeWidth={8} />
    {/* el «violín» del lomo */}
    <path d="M0 -70 Q-22 -52 -12 -30 Q-28 -10 -10 10 L10 10 Q28 -10 12 -30 Q22 -52 0 -70 Z" fill="#3d1e0e" />
    <path d="M-14 -82 q14 -22 28 0" stroke={SEPIA} strokeWidth={10} fill="none" strokeLinecap="round" />
    {[-14, 0, 14].map(k => <circle key={k} cx={k} cy={-74} r={5} fill="#120804" />)}
  </g>);
};

// brazo con la mancha violácea (sin herida dibujada: solo color que se extiende)
export const Brazo: React.FC<{x: number; y: number; s?: number; patch: number; t: number}> = ({x, y, s = 1, patch, t}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <defs><radialGradient id="bz-p"><stop offset="0" stopColor="#3b1446" stopOpacity="0.95" /><stop offset="0.45" stopColor="#7b3a8c" stopOpacity="0.75" /><stop offset="0.8" stopColor="#c46a8a" stopOpacity="0.35" /><stop offset="1" stopColor="#c46a8a" stopOpacity="0" /></radialGradient></defs>
    <path d="M-700 -150 Q-200 -190 260 -130 Q420 -110 470 -40 Q500 60 430 110 Q300 170 -200 150 Q-500 140 -700 160 Z" fill="#e7b88f" stroke={SEPIA} strokeWidth={9} strokeLinejoin="round" />
    {[...Array(18)].map((_, i) => <path key={i} d={`M${-560 + i * 54} ${-110 + rnd(i) * 40} l10 -14`} stroke={SEPIA2} strokeWidth={3} opacity={0.5} />)}
    <path d="M-560 100 Q-200 120 200 96" stroke={SEPIA2} strokeWidth={5} fill="none" opacity={0.5} />
    <ellipse cx={20} cy={0} rx={40 + 170 * patch} ry={30 + 110 * patch} fill="url(#bz-p)" opacity={clamp(patch * 3)} transform={`rotate(${Math.sin(t) * 2},20,0)`} />
    {patch > 0 && <g><circle cx={8} cy={-4} r={6} fill="#3b1446" /><circle cx={34} cy={2} r={6} fill="#3b1446" /></g>}
  </g>);

// ---------- el cuarto de noche y el cuadro ----------
export const Pared: React.FC<{t: number; corner?: number}> = ({t, corner = 0}) => (<g>
  <defs>
    <linearGradient id="pr-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141a2e" /><stop offset="0.6" stopColor={NOCHE} /><stop offset="1" stopColor="#10142a" /></linearGradient>
    <radialGradient id="pr-l" cx="0.62" cy="0.42" r="0.55"><stop offset="0" stopColor={LUNA} stopOpacity="0.42" /><stop offset="1" stopColor={LUNA} stopOpacity="0" /></radialGradient>
  </defs>
  <rect x={-200} y={-200} width={1480} height={2320} fill="url(#pr-w)" />
  {[...Array(16)].map((_, i) => <line key={i} x1={-120 + i * 90} x2={-120 + i * 90} y1={-200} y2={1700} stroke={NOCHE2} strokeWidth={22} opacity={0.55} />)}
  {[...Array(16)].map((_, i) => <circle key={'f' + i} cx={-75 + i * 90} cy={((i * 197) % 1500) + 60} r={8} fill={NOCHE2} opacity={0.9} />)}
  {/* luz de la ventana sobre la pared (con la sombra de la reja) */}
  <path d="M520 360 L1120 300 L1160 1220 L560 1200 Z" fill="url(#pr-l)" />
  {[0, 1, 2].map(i => <line key={'r' + i} x1={700 + i * 150} y1={330} x2={720 + i * 150} y2={1210} stroke="#0e1224" strokeWidth={14} opacity={0.5} />)}
  {corner > 0 && <path d={`M${lerp(1300, 900, corner)} -200 L${lerp(1300, 900, corner)} 1700`} stroke="#0b0e1d" strokeWidth={10} opacity={0.9} />}
  {corner > 0 && <rect x={lerp(1300, 900, corner)} y={-200} width={600} height={1900} fill="#0f1326" opacity={0.85} />}
  {/* zócalo y piso */}
  <rect x={-200} y={1690} width={1480} height={50} fill="#2b2420" />
  <rect x={-200} y={1740} width={1480} height={400} fill="#3a2d24" />
  {[...Array(8)].map((_, i) => <line key={'p' + i} x1={-200 + i * 200} x2={-260 + i * 200} y1={1740} y2={2120} stroke="#2a2018" strokeWidth={6} />)}
</g>);
// patas que asoman por detrás del marco (dibujadas ANTES del marco)
const PatasDetras: React.FC<{t: number; legs: number; twitch?: number}> = ({t, legs, twitch = 0}) => {
  if (legs <= 0) return null; const jit = (i: number) => Math.sin(t * 9 + i * 2) * 4 + (twitch > 0 ? Math.sin(t * 60 + i) * 8 * twitch : 0);
  const L = (i: number, x0: number, y0: number, a: number, l: number) => { const e = l * legs; const ax = Math.cos(a), ay = Math.sin(a);
    return <path key={i} d={`M${x0} ${y0} L${x0 + ax * e * 0.55 + jit(i)} ${y0 + ay * e * 0.55 - 30} L${x0 + ax * e + jit(i) * 1.5} ${y0 + ay * e}`} stroke="#120a06" strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" />; };
  return (<g>{L(0, 300, 340, 0.42, 290)}{L(1, 300, 300, 0.08, 330)}{L(2, 300, 262, -0.28, 300)}{L(3, 300, 225, -0.62, 240)}{L(4, 250, 420, 1.15, 230)}{L(5, 190, 420, 1.45, 190)}</g>);
};
export const Cuadro: React.FC<{t: number; x: number; y: number; s?: number; lift?: number; legs?: number; twitch?: number}> = ({t, x, y, s = 1, lift = 0, legs = 0, twitch = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {/* clavo y cuerda */}
    <path d="M-150 -300 L0 -430 L150 -300" stroke="#c9b487" strokeWidth={6} fill="none" /><circle cx={0} cy={-430} r={12} fill="#9a8a6a" />
    {/* sombra y hueco oscuro detrás del cuadro */}
    <rect x={-300 + 12} y={-300 + 22} width={600} height={720} fill="#05060c" opacity={0.6 + 0.3 * lift} />
    <g transform={`translate(0,${-lift * 10}) rotate(${-lift * 6},-300,-300)`}>
      <PatasDetras t={t} legs={legs} twitch={twitch} />
      <rect x={-300} y={-300} width={600} height={720} fill="#6d4728" stroke="#2a1a0e" strokeWidth={10} />
      <rect x={-262} y={-262} width={524} height={644} fill="#8a6038" stroke="#2a1a0e" strokeWidth={6} />
      <rect x={-232} y={-232} width={464} height={584} fill="#c7b48e" />
      {/* paisaje: cerros, casita y palma (cuadro típico de sala colombiana) */}
      <rect x={-232} y={-232} width={464} height={300} fill="#a9b3b0" />
      <path d="M-232 60 Q-120 -80 0 20 Q110 -110 232 30 V352 H-232 Z" fill="#6f7f5d" />
      <path d="M-232 160 Q-60 80 232 170 V352 H-232 Z" fill="#8c8a55" />
      <rect x={-40} y={130} width={110} height={80} fill="#e8dcc0" /><path d="M-56 132 L15 80 L86 132 Z" fill="#9a4a2c" /><rect x={5} y={165} width={24} height={45} fill="#5b3a22" />
      <path d="M150 220 Q156 80 170 -10" stroke="#5b4a30" strokeWidth={10} fill="none" />{[0, 1, 2, 3, 4].map(i => <path key={i} d={`M170 -10 q${-80 + i * 40} ${-30 + Math.abs(i - 2) * 20} ${-110 + i * 55} ${10 + Math.abs(i - 2) * 30}`} stroke="#4e6040" strokeWidth={10} fill="none" />)}
      <rect x={-232} y={-232} width={464} height={584} fill={NOCHE} opacity={0.45} />
      <path d="M-300 -300 L300 -300 L262 -262 L-262 -262 Z" fill="#a07448" opacity={0.6} />
      {legs > 0.5 && [0, 1].map(i => <circle key={i} cx={312 + i * 4} cy={286 + i * 16} r={7} fill="#ffb347" opacity={(legs - 0.5) * 2 * (0.7 + 0.3 * Math.sin(t * 3 + i))} />)}
    </g>
  </g>);
