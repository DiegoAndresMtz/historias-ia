// Kit «trineo de renos de verdad» (18-dic, pregunta gancho ¿qué pasaría si Papá Noel usara renos de verdad?): cielo a toda velocidad, Reno al galope (burn = en llamas),
// Trineo + Papá Noel, Fire (llamas hacia atrás), Velocimetro, Colombia (mapa con Bogotá → Cartagena), Manada (millones de renos hasta el horizonte),
// NinoDios (pesebre con cobija tricolor y aureola) y SantaBust (primer plano, chamuscado). Paleta: noche azul-morada, rojo, dorado y fuego.
import React from 'react';
import {clamp, ease, ramp} from './kit';
const OUT = '#16101f', F = 'Montserrat';
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const lerp = (a: number, b: number, k: number) => a + (b - a) * clamp(k);
export const Limb: React.FC<{d: string; w: number; c: string; o?: number; cap?: 'round' | 'butt'}> = ({d, w, c, o = 12, cap = 'round'}) => (<>
  <path d={d} stroke={OUT} strokeWidth={w + o} fill="none" strokeLinecap={cap} strokeLinejoin="round" /><path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap={cap} strokeLinejoin="round" /></>);

// cielo con estrellas estiradas por la velocidad (v 0..1) y luna
export const SkyRush: React.FC<{t: number; v?: number; hot?: number}> = ({t, v = 1, hot = 0}) => (<>
  <defs><linearGradient id="trsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={hot ? '#2a0d3a' : '#101a4a'} /><stop offset="0.6" stopColor={hot ? '#7a1f3d' : '#2b3f8c'} /><stop offset="1" stopColor={hot ? '#e8662c' : '#6f8fd6'} /></linearGradient></defs>
  <rect x={-600} y={-600} width={2300} height={3200} fill="url(#trsky)" />
  {!hot && <g><circle cx={190} cy={690} r={120} fill="#fff3cf" /><circle cx={160} cy={655} r={22} fill="#e8d9a8" /><circle cx={222} cy={720} r={17} fill="#e8d9a8" /></g>}
  {[...Array(60)].map((_, i) => { const sp = 500 + rnd(i) * 1600 * v; const x = 1400 - ((rnd(i + 70) * 1900 + t * sp) % 1900), y = rnd(i + 5) * 1900, l = 6 + 190 * v * rnd(i + 2);
    return <path key={i} d={`M${x} ${y} l${l} ${l * 0.06}`} stroke="#fff" strokeWidth={3 + (i % 3) * 2} strokeLinecap="round" opacity={0.35 + 0.4 * rnd(i + 9)} />; })}
  {[...Array(6)].map((_, i) => { const x = 1500 - ((i * 420 + t * (700 + i * 90) * (0.3 + v)) % 2500), y = 1500 + (i % 3) * 130; return <g key={'c' + i} transform={`translate(${x},${y}) scale(${1.2 + (i % 2) * 0.5})`} opacity={0.55}>
    <ellipse cx={0} cy={0} rx={170} ry={42} fill="#dfe8ff" /><ellipse cx={-50} cy={-32} rx={80} ry={46} fill="#dfe8ff" /><ellipse cx={50} cy={-26} rx={66} ry={38} fill="#dfe8ff" /></g>; })}
</>);

// llamas que se van hacia atrás (izquierda). x,y = frente; L largo; H medio alto
export const Fire: React.FC<{t: number; x: number; y: number; L?: number; H?: number; n?: number; seed?: number}> = ({t, x, y, L = 420, H = 90, n = 5, seed = 0}) => (<g transform={`translate(${x},${y})`}>
  {[['#d7263d', 1, 1], ['#ff7a1a', 0.78, 0.76], ['#ffd23f', 0.5, 0.5], ['#fff7c9', 0.26, 0.28]].map(([c, kl, kh], j) => { const h = H * (kh as number), st = (2 * h) / n; let d = `M${h * 0.6} 0 Q${h * 0.5} ${-h} ${-h * 0.2} ${-h}`;
    for (let i = 0; i < n; i++) { const y0 = -h + st * i, len = L * (kl as number) * (0.62 + 0.38 * Math.sin(t * (17 + i * 3) + i * 2.1 + seed + j)) * (1 - 0.35 * Math.abs(i - (n - 1) / 2) / (n / 2));
      d += ` Q${-len * 0.55} ${y0 - 6} ${-len} ${y0 + st * 0.5 + Math.sin(t * 13 + i + seed) * 12} Q${-len * 0.45} ${y0 + st * 0.75} ${-h * 0.35} ${y0 + st}`; }
    return <path key={j} d={d + ` Q${h * 0.5} ${h} ${h * 0.6} 0 Z`} fill={c as string} stroke={j === 0 ? OUT : 'none'} strokeWidth={j === 0 ? 9 : 0} strokeLinejoin="round" />; })}</g>);

// reno de lado (mira a la derecha). gal = velocidad de galope; burn 0..1; eye ok | scared | gone(✗)
export const Reno: React.FC<{t: number; x: number; y: number; s?: number; ph?: number; gal?: number; eye?: 'ok' | 'scared'; burn?: number; tint?: string; rot?: number; flip?: boolean}> = ({t, x, y, s = 1, ph = 0, gal = 1, eye = 'ok', burn = 0, tint, rot = 0, flip}) => {
  const a = t * 15 * gal + ph, B = tint || '#9a6237', D = tint || '#7a4a28', LT = tint || '#e6cfa8'; const g = gal > 0 ? 1 : 0;
  const leg = (lx: number, o: number, c: string, back: boolean) => { const u = g ? Math.sin(a + o) * 0.95 : 0, k = g ? (back ? 0.5 : -0.5) * (0.6 + 0.6 * Math.cos(a + o)) : 0; const x1 = lx + Math.sin(u) * 70, y1 = 46 + Math.cos(u) * 70, x2 = x1 + Math.sin(u + k) * 72, y2 = y1 + Math.cos(u + k) * 72;
    return <g><Limb d={`M${lx} 40 L${x1} ${y1} L${x2} ${y2}`} w={22} c={c} /><circle cx={x2} cy={y2 + 4} r={15} fill="#2a2024" stroke={OUT} strokeWidth={5} /></g>; };
  const bob = g ? Math.sin(a * 1) * 8 : 0;
  return (<g transform={`translate(${x},${y + bob}) scale(${flip ? -s : s},${s}) rotate(${rot + (g ? Math.cos(a) * 3 : 0)})`}>
    {burn > 0 && <Fire t={t} x={130} y={-70} L={760 * burn} H={235 * burn} n={7} seed={ph} />}
    {leg(-104, 0.9, D, true)}{leg(92, 2.6, D, false)}
    <path d="M-150 -42 q-34 -18 -40 -46 q34 -2 56 24 Z" fill="#fff6e6" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-150 -20 Q-150 -82 -60 -78 Q40 -76 110 -92 Q160 -60 140 8 Q120 64 20 62 Q-60 70 -110 58 Q-152 40 -150 -20 Z" fill={B} stroke={OUT} strokeWidth={10} strokeLinejoin="round" />
    <path d="M-90 40 Q0 60 100 34 Q70 62 10 60 Q-60 66 -90 40 Z" fill={LT} opacity={0.8} />
    {leg(-122, 0, B, true)}{leg(74, 3.4, B, false)}
    {/* cuello con pechera clara y cabeza */}
    <path d="M70 -70 Q110 -150 152 -186 L214 -140 Q176 -70 150 0 Q110 10 92 -10 Z" fill={B} stroke={OUT} strokeWidth={10} strokeLinejoin="round" /><path d="M206 -128 Q176 -66 150 -2 Q134 4 124 2 Q150 -80 180 -140 Z" fill={LT} />
    <path d={`M172 -196 Q160 -270 120 -318 M166 -236 Q206 -272 202 -330 M146 -284 Q108 -290 88 -336 M196 -290 Q232 -300 246 -340`} stroke={OUT} strokeWidth={25} fill="none" strokeLinecap="round" /><path d={`M172 -196 Q160 -270 120 -318 M166 -236 Q206 -272 202 -330 M146 -284 Q108 -290 88 -336 M196 -290 Q232 -300 246 -340`} stroke={tint || '#e0c08a'} strokeWidth={13} fill="none" strokeLinecap="round" />
    <path d="M146 -190 Q110 -206 96 -190 Q112 -160 148 -166 Z" fill={D} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
    <path d="M142 -176 Q160 -218 208 -206 Q262 -184 284 -152 Q290 -122 258 -118 Q196 -112 160 -130 Q136 -148 142 -176 Z" fill={B} stroke={OUT} strokeWidth={10} strokeLinejoin="round" />
    <path d="M250 -172 Q290 -152 286 -134 Q276 -114 240 -120 Q232 -150 250 -172 Z" fill={LT} /><ellipse cx={278} cy={-152} rx={15} ry={12} fill="#2a1a1a" />
    {!tint && (eye === 'scared' ? <><circle cx={202} cy={-176} r={21} fill="#fff" stroke={OUT} strokeWidth={6} /><circle cx={208} cy={-174} r={7} fill={OUT} /><path d="M222 -124 q20 14 36 0 q-6 34 -22 30 q-16 -4 -14 -30 Z" fill="#7a1a24" stroke={OUT} strokeWidth={6} /></> : <><circle cx={204} cy={-174} r={10} fill={OUT} /><circle cx={207} cy={-178} r={3.5} fill="#fff" /><path d="M232 -132 q16 8 32 0" stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" /></>)}
    {/* arnés con cascabeles */}
    {!tint && <><path d="M96 -116 Q124 -60 152 -20 M-20 -78 Q-6 0 -16 62" stroke={OUT} strokeWidth={26} fill="none" /><path d="M96 -116 Q124 -60 152 -20 M-20 -78 Q-6 0 -16 62" stroke="#d7263d" strokeWidth={15} fill="none" />{[[108, -88], [128, -54], [-11, -30], [-11, 14]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={10} fill="#ffd23f" stroke={OUT} strokeWidth={4} />)}</>}
    {burn > 0 && [0, 1, 2].map(i => <path key={i} transform={`translate(${-90 + i * 80},${-80 - (i % 2) * 10}) scale(${0.8 + 0.25 * Math.sin(t * 19 + i * 2)})`} d="M-30 10 Q-46 -40 -14 -74 Q-14 -44 4 -56 Q2 -90 28 -110 Q22 -64 40 -40 Q50 -10 30 10 Z" fill="#ff7a1a" stroke={OUT} strokeWidth={7} />)}
    {burn > 0 && [0, 1, 2].map(i => <path key={'y' + i} transform={`translate(${-88 + i * 80},${-78 - (i % 2) * 10}) scale(${0.45 + 0.15 * Math.sin(t * 23 + i)})`} d="M-30 10 Q-46 -40 -14 -74 Q-14 -44 4 -56 Q2 -90 28 -110 Q22 -64 40 -40 Q50 -10 30 10 Z" fill="#ffd23f" />)}
  </g>); };

// trineo con Papá Noel de lado. mood ok | shock ; burn
export const Trineo: React.FC<{t: number; x: number; y: number; s?: number; mood?: 'ok' | 'shock'; burn?: number; rot?: number}> = ({t, x, y, s = 1, mood = 'ok', burn = 0, rot = 0}) => (<g transform={`translate(${x},${y + Math.sin(t * 13) * 7}) scale(${s}) rotate(${rot})`}>
  {burn > 0 && <Fire t={t} x={150} y={-120} L={800 * burn} H={330 * burn} n={7} seed={4} />}
  <path d="M-250 -60 Q-290 -240 -170 -270 Q-120 -320 -60 -262 Q10 -230 -6 -60 Z" fill="#7a5230" stroke={OUT} strokeWidth={11} /><path d="M-176 -262 Q-120 -236 -62 -258" stroke="#ffd23f" strokeWidth={14} fill="none" />
  <rect x={-236} y={-316} width={74} height={74} rx={8} transform="rotate(-14 -200 -280)" fill="#2e9e6b" stroke={OUT} strokeWidth={9} /><path d="M-206 -316 l18 72" stroke="#ffd23f" strokeWidth={11} /><rect x={-110} y={-344} width={66} height={78} rx={8} transform="rotate(12 -80 -300)" fill="#4fa3ff" stroke={OUT} strokeWidth={9} /><path d="M-72 -344 l-10 78" stroke="#fff" strokeWidth={11} />
  {/* Papá Noel */}
  <path d="M0 -40 Q-20 -190 70 -206 Q160 -196 152 -40 Z" fill="#d7263d" stroke={OUT} strokeWidth={11} /><rect x={-2} y={-92} width={156} height={30} fill="#1d1a24" /><rect x={84} y={-98} width={44} height={42} rx={6} fill="#ffd23f" stroke={OUT} strokeWidth={6} />
  <Limb d={mood === 'shock' ? 'M96 -170 Q150 -230 190 -290' : 'M96 -160 Q150 -130 210 -150'} w={40} c="#d7263d" /><circle cx={mood === 'shock' ? 196 : 222} cy={mood === 'shock' ? -302 : -152} r={25} fill="#2a2a33" stroke={OUT} strokeWidth={8} />
  <g transform={`translate(88,-262) rotate(${mood === 'shock' ? -8 : 4})`}><circle r={62} fill="#f0b894" stroke={OUT} strokeWidth={10} />
    <path d="M-56 -4 Q-70 80 -6 124 Q70 116 66 20 Q40 34 14 24 Q-20 34 -56 -4 Z" fill="#fff" stroke={OUT} strokeWidth={9} strokeLinejoin="round" /><circle cx={38} cy={2} r={15} fill="#e58a6a" stroke={OUT} strokeWidth={5} />
    {mood === 'shock' ? <><circle cx={10} cy={-20} r={18} fill="#fff" stroke={OUT} strokeWidth={6} /><circle cx={46} cy={-22} r={16} fill="#fff" stroke={OUT} strokeWidth={6} /><circle cx={14} cy={-20} r={6} fill={OUT} /><circle cx={50} cy={-22} r={6} fill={OUT} /><ellipse cx={26} cy={46} rx={18} ry={22} fill="#7a1a24" stroke={OUT} strokeWidth={6} /></> : <><circle cx={14} cy={-16} r={8} fill={OUT} /><circle cx={46} cy={-18} r={7} fill={OUT} /><path d="M8 36 q18 16 38 0" stroke={OUT} strokeWidth={7} fill="none" strokeLinecap="round" /></>}
    <path d={`M-60 -24 Q-50 -110 20 -108 Q${-60 + Math.sin(t * 16) * 14} -150 ${-150 + Math.sin(t * 16) * 20} -96 Q-100 -90 -62 -24 Z`} fill="#d7263d" stroke={OUT} strokeWidth={10} strokeLinejoin="round" /><path d="M-64 -30 Q0 -70 64 -42" stroke={OUT} strokeWidth={44} strokeLinecap="round" fill="none" /><path d="M-64 -30 Q0 -70 64 -42" stroke="#fff" strokeWidth={28} strokeLinecap="round" fill="none" /><circle cx={-152 + Math.sin(t * 16) * 20} cy={-94} r={24} fill="#fff" stroke={OUT} strokeWidth={8} /></g>
  {/* caja del trineo */}
  <path d="M-290 -110 Q-250 -40 -150 -56 Q0 -80 120 -56 Q200 -40 250 -120 Q290 -170 250 -190 Q320 -200 316 -120 Q300 40 160 50 L-200 50 Q-280 30 -290 -110 Z" fill="#b3122a" stroke={OUT} strokeWidth={12} strokeLinejoin="round" /><path d="M-260 -56 Q-230 10 -190 20 L150 20 Q230 10 270 -70" stroke="#ffd23f" strokeWidth={13} fill="none" strokeLinecap="round" />
  <path d="M-160 50 V104 M110 50 V104" stroke={OUT} strokeWidth={24} /><path d="M-160 50 V104 M110 50 V104" stroke="#ffd23f" strokeWidth={12} /><Limb d="M-260 108 H190 Q300 106 300 30" w={18} c="#ffd23f" />
</g>);

export const Velocimetro: React.FC<{x: number; y: number; s?: number; k: number; t: number}> = ({x, y, s = 1, k, t}) => { const a = -120 + 240 * k + (k >= 1 ? Math.sin(t * 60) * 5 : 0); return (<g transform={`translate(${x},${y}) scale(${s})`}>
  <circle r={210} fill="#1d1a2e" stroke={OUT} strokeWidth={16} /><circle r={190} fill="none" stroke="#3a3560" strokeWidth={10} />
  {[...Array(13)].map((_, i) => { const r = (-120 + i * 20 - 90) * Math.PI / 180; return <path key={i} d={`M${Math.cos(r) * 150} ${Math.sin(r) * 150} L${Math.cos(r) * 180} ${Math.sin(r) * 180}`} stroke={i > 8 ? '#ff4d3d' : '#fff'} strokeWidth={11} strokeLinecap="round" />; })}
  <path d="M0 24 L-14 0 L0 -150 L14 0 Z" transform={`rotate(${a})`} fill="#ff4d3d" stroke={OUT} strokeWidth={6} /><circle r={24} fill="#ffd23f" stroke={OUT} strokeWidth={8} /></g>); };

// mapa de Colombia simplificado (lon/lat → pantalla)
const CO: [number, number][] = [[-77.35, 8.67], [-76.85, 8.0], [-76.4, 8.9], [-75.65, 9.6], [-75.5, 10.4], [-74.85, 11.1], [-74.2, 11.32], [-73.3, 11.3], [-72.6, 11.8], [-71.7, 12.45], [-71.15, 12.1], [-71.4, 11.7], [-72.1, 11.1], [-72.9, 10.0], [-73.1, 9.3], [-72.4, 8.4], [-72.45, 7.5], [-71.9, 7.0], [-70.1, 7.0], [-69.4, 6.1], [-67.5, 6.2], [-67.8, 5.3], [-67.85, 4.0], [-67.35, 3.4], [-67.85, 2.8], [-67.0, 1.2], [-69.8, 1.7], [-69.85, 1.1], [-69.2, 0.6], [-70.05, 0.55], [-69.6, -0.5], [-70.0, -4.2], [-70.7, -3.8], [-70.1, -2.7], [-71.5, -2.3], [-72.9, -2.4], [-74.2, -1.0], [-75.3, -0.1], [-76.3, 0.4], [-77.4, 0.4], [-77.8, 0.8], [-78.9, 1.4], [-78.5, 2.5], [-77.7, 2.7], [-77.0, 3.9], [-77.5, 4.2], [-77.3, 5.6], [-77.45, 6.6], [-77.9, 7.2]];
export const mp = (lon: number, lat: number): [number, number] => [540 + (lon + 73.2) * 77, 1065 - (lat - 4.2) * 77];
export const Colombia: React.FC<{t: number; go: number; trail: number}> = ({t, go, trail}) => { const b = mp(-74.07, 4.71), c = mp(-75.5, 10.4); const px = lerp(b[0], c[0], go), py = lerp(b[1], c[1], go); return (<g>
  <path d={'M' + CO.map(p => mp(p[0], p[1]).map(v => v.toFixed(0)).join(' ')).join(' L') + ' Z'} fill="#2f8f5b" stroke={OUT} strokeWidth={14} strokeLinejoin="round" />
  <path d={`M${mp(-77.2, 1)[0]} ${mp(-77.2, 1)[1]} Q${mp(-76.6, 4)[0]} ${mp(-76.6, 4)[1]} ${mp(-75.6, 7)[0]} ${mp(-75.6, 7)[1]} M${mp(-76.6, 1.6)[0]} ${mp(-76.6, 1.6)[1]} Q${mp(-74, 4.6)[0]} ${mp(-74, 4.6)[1]} ${mp(-72.9, 7.6)[0]} ${mp(-72.9, 7.6)[1]}`} stroke="#236e45" strokeWidth={26} fill="none" strokeLinecap="round" />
  {trail > 0 && <><path d={`M${b[0]} ${b[1]} L${px} ${py}`} stroke={OUT} strokeWidth={46} strokeLinecap="round" opacity={trail} /><path d={`M${b[0]} ${b[1]} L${px} ${py}`} stroke="#ff7a1a" strokeWidth={34} strokeLinecap="round" opacity={trail} /><path d={`M${b[0]} ${b[1]} L${px} ${py}`} stroke="#ffe27a" strokeWidth={14 + 5 * Math.sin(t * 40)} strokeLinecap="round" opacity={trail} /></>}
  {[b, c].map((p, i) => <g key={i} transform={`translate(${p[0]},${p[1]})`}><circle r={22} fill="#fff" stroke={OUT} strokeWidth={9} /><circle r={10} fill="#d7263d" /></g>)}
  {[['BOGOTÁ', b, 44], ['CARTAGENA', c, 250]].map(([n, p, dx], i) => <text key={i} x={(p as number[])[0] + (i ? 44 : 44)} y={(p as number[])[1] + (i ? -34 : 62)} fontFamily={F} fontWeight={900} fontSize={54} fill="#fff" stroke={OUT} strokeWidth={14} paintOrder="stroke">{n as string}</text>)}
</g>); };

// manada hasta el horizonte. half 0..1 = la mitad de atrás/adelante se vuelve silueta gris (no existen)
export const Manada: React.FC<{t: number; k: number; half: number}> = ({t, k, half}) => { const rows = 13; const out: React.ReactElement[] = []; for (let r = 0; r < rows; r++) { const f = r / (rows - 1), y = 760 + Math.pow(f, 1.6) * 1120, s = 0.12 + Math.pow(f, 1.5) * 0.58, per = Math.round(15 - f * 10);
    for (let i = 0; i < per; i++) { const id = r * 20 + i; if (rnd(id + 3) > k * 1.15) continue; const x = ((i + 0.5 + (r % 2) * 0.5) / per) * 1240 - 80 + (rnd(id) - 0.5) * 30; const no = half > 0 && rnd(id + 40) < 0.62; out.push(<g key={id} opacity={no ? 1 - 0.0 * half : 1}><Reno t={t} x={x} y={y - 40 * s} s={s} gal={0} ph={id} flip={id % 3 === 0} tint={no && half > rnd(id + 80) * 0.8 ? '#8fa3c8' : undefined} /></g>); } }
  return (<><defs><linearGradient id="mnsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24356e" /><stop offset="1" stopColor="#f0a98a" /></linearGradient></defs><rect x={-300} y={-300} width={1700} height={1200} fill="url(#mnsky)" /><path d="M-300 760 L-60 600 L140 700 L360 540 L600 700 L820 580 L1040 690 L1400 560 L1400 900 L-300 900 Z" fill="#5a6fae" /><path d="M-300 760 L-60 600 L-20 650 L-100 660 Z M300 584 L360 540 L430 590 L380 600 Z M770 610 L820 580 L880 612 L820 624 Z" fill="#fff" />
    <rect x={-300} y={735} width={1700} height={1500} fill="#eaf2ff" /><path d="M-300 900 Q200 840 700 910 T1400 880 M-300 1200 Q300 1120 800 1210 T1400 1170" stroke="#c9d9f5" strokeWidth={16} fill="none" />{out}</>); };

// el Niño Dios en el pesebre: aureola dorada, cobija con los colores de la bandera, duerme tranquilo
export const NinoDios: React.FC<{t: number; x: number; y: number; s?: number; smile?: boolean}> = ({t, x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  {[...Array(16)].map((_, i) => <path key={i} transform={`rotate(${i * 22.5 + t * 7})`} d="M0 -230 L22 -440 L-22 -440 Z" fill="#fff2b0" opacity={0.5 + 0.2 * Math.sin(t * 3 + i)} />)}<circle r={240} fill="#ffe27a" opacity={0.6} />
  <g transform="translate(0,-70)"><circle cx={0} cy={-40} r={142} fill="none" stroke="#ffc928" strokeWidth={20} /><circle cx={0} cy={-30} r={104} fill="#e9b48a" stroke={OUT} strokeWidth={11} />
    <path d="M-100 -50 Q-96 -138 0 -140 Q96 -138 100 -50 Q84 -90 46 -88 Q30 -112 6 -92 Q-20 -114 -40 -88 Q-82 -92 -100 -50 Z" fill="#4a2c1a" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-58 -24 q18 16 36 0 M22 -24 q18 16 36 0" stroke={OUT} strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M-22 22 q22 20 44 0" stroke={OUT} strokeWidth={9} fill="none" strokeLinecap="round" /><circle cx={-62} cy={14} r={17} fill="#e58a6a" opacity={0.7} /><circle cx={62} cy={14} r={17} fill="#e58a6a" opacity={0.7} /></g>
  <path d="M-118 30 Q0 -20 118 30 L170 190 H-170 Z" fill="#ffd23f" stroke={OUT} strokeWidth={11} strokeLinejoin="round" /><path d="M-146 110 Q0 70 146 110 L158 150 Q0 112 -158 150 Z" fill="#2456c9" /><path d="M-158 150 Q0 112 158 150 L172 192 H-172 Z" fill="#d7263d" />
  {[...Array(15)].map((_, i) => <path key={'h' + i} d={`M${-230 + i * 33} 176 q${(i % 3 - 1) * 20} 30 ${(i % 2 ? 24 : -22)} 66`} stroke="#e2b13c" strokeWidth={13} strokeLinecap="round" fill="none" />)}
  <path d="M-250 196 L250 196 L190 320 L-190 320 Z" fill="#8a5a32" stroke={OUT} strokeWidth={12} strokeLinejoin="round" /><path d="M-226 240 H226 M-206 282 H206" stroke="#5e3a1e" strokeWidth={9} /><path d="M-150 320 L-200 400 M150 320 L200 400 M-190 400 L-130 320 M190 400 L130 320" stroke={OUT} strokeWidth={34} strokeLinecap="round" /><path d="M-150 320 L-200 400 M150 320 L200 400" stroke="#8a5a32" strokeWidth={20} strokeLinecap="round" />
</g>);
export const Gift: React.FC<{x: number; y: number; s?: number; c?: string; r?: string; k?: number; rot?: number}> = ({x, y, s = 1, c = '#2e9e6b', r = '#ffd23f', k = 1, rot = 0}) => k <= 0 ? null : (<g transform={`translate(${x},${y}) scale(${s * (k < 1 ? 1.15 * k : 1)}) rotate(${rot})`}><rect x={-60} y={-100} width={120} height={100} rx={8} fill={c} stroke={OUT} strokeWidth={9} /><path d="M0 -100 V0 M-60 -54 H60" stroke={r} strokeWidth={18} /><path d="M0 -102 Q-54 -160 -50 -112 Q-40 -98 0 -102 Q54 -160 50 -112 Q40 -98 0 -102 Z" fill={r} stroke={OUT} strokeWidth={8} strokeLinejoin="round" /></g>);

// Papá Noel de frente, chamuscado (soot 0..1) con el gorro humeando
export const SantaBust: React.FC<{t: number; x: number; y: number; s?: number; soot?: number}> = ({t, x, y, s = 1, soot = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  {soot > 0 && [0, 1, 2].map(i => { const k = (t * 0.7 + i * 0.33) % 1; return <circle key={i} cx={-40 + i * 50 + Math.sin(t * 2 + i) * 20} cy={-250 - k * 190} r={26 + k * 46} fill="#8b8798" opacity={0.7 * (1 - k)} />; })}
  <path d="M-220 330 Q-210 120 -90 96 L90 96 Q210 120 220 330 Z" fill="#d7263d" stroke={OUT} strokeWidth={13} /><path d="M-34 110 V330" stroke="#fff" strokeWidth={46} /><path d="M-190 210 l40 30 l-20 36 l46 34 M140 170 l30 40 l-26 30 l34 40" stroke="#2b1a1e" strokeWidth={22} fill="none" opacity={soot} />
  <circle r={122} cy={-20} fill="#f0b894" stroke={OUT} strokeWidth={12} /><path d="M-124 -30 Q-150 130 -60 190 Q0 232 60 190 Q150 130 124 -30 Q96 40 40 34 Q0 22 -40 34 Q-96 40 -124 -30 Z" fill={soot ? '#cfcad6' : '#fff'} stroke={OUT} strokeWidth={11} strokeLinejoin="round" />{soot > 0 && <path d="M-80 100 l20 40 M-20 130 l8 50 M50 110 l-12 44 M90 70 l-14 40" stroke="#4a4552" strokeWidth={14} strokeLinecap="round" />}
  <circle cy={6} r={24} fill="#e58a6a" stroke={OUT} strokeWidth={8} /><circle cx={-46} cy={-36} r={25} fill="#fff" stroke={OUT} strokeWidth={8} /><circle cx={46} cy={-36} r={25} fill="#fff" stroke={OUT} strokeWidth={8} /><circle cx={-40 + Math.sin(t * 2) * 5} cy={-34} r={9} fill={OUT} /><circle cx={52 + Math.sin(t * 2) * 5} cy={-34} r={9} fill={OUT} />
  <path d="M-78 -74 L-24 -70 M78 -80 L24 -70" stroke={soot ? '#3a3540' : '#fff'} strokeWidth={18} strokeLinecap="round" /><path d="M-26 66 q26 -18 52 0" stroke={OUT} strokeWidth={10} fill="none" strokeLinecap="round" />{soot > 0 && <path d="M-96 0 q14 -12 30 0 M70 14 q16 -10 28 4 M-20 -90 q20 -10 40 0" stroke="#4a3a3a" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.6} />}
  <path d="M-128 -88 Q-110 -250 30 -262 Q130 -250 176 -120 Q150 -150 116 -160 Q126 -120 128 -88 Z" fill="#d7263d" stroke={OUT} strokeWidth={12} strokeLinejoin="round" /><path d="M-120 -96 Q0 -140 120 -96" stroke={OUT} strokeWidth={60} fill="none" strokeLinecap="round" /><path d="M-120 -96 Q0 -140 120 -96" stroke={soot ? '#d9d4de' : '#fff'} strokeWidth={40} fill="none" strokeLinecap="round" /><circle cx={178} cy={-112} r={32} fill={soot ? '#4a4552' : '#fff'} stroke={OUT} strokeWidth={10} />
</g>);
