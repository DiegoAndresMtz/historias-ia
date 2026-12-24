// Kit «recalentado» (24-dic, para el 26-dic: pregunta gancho ¿cuántas horas puede estar el recalentado afuera de la nevera?).
// Paleta NUEVA: pared ROSA SALMÓN, mantel de cuadros AZUL REY y blanco, lechona dorada; de noche todo en AZUL MARINO con la luz fría de la nevera;
// bacterias verde ácido, veneno morado. Contorno café oscuro.
// Comedor (pared salmón con ventana `sky` noche/amanecer/día, guirnalda, mantel de cuadros; `night` 0–1 apaga la luz, `fridge` 0–1 luz de la nevera desde la izquierda),
// Lechona (lechona entera dorada abierta por el lomo con arroz y arvejas, sobre hojas de plátano; `bite` mordisco que le falta),
// Tamal (envuelto en hoja de plátano y amarrado), Natilla (plato con cuadritos), Bunuelos (plato de buñuelos),
// Bacteria (bolita verde ácido con ojitos y pelitos: `split` 0→1 se parte en dos, `dead` 0→1 ojos en X y se apaga, `mood` ok/happy),
// Swarm (enjambre de bacterias sobre la lechona: `n` cuántas se ven, `k` pop de las nuevas),
// Contador (contador grande «BACTERIAS» con puntos de miles), Reloj (reloj de pared: `h` hora decimal, `arc` [h0,h1,color] sector pintado),
// Fercho (el tío: bigote canoso, calvo con canas a los lados, gafas en la frente, barriga, camiseta amarilla sin logos, pantaloneta verde oliva, chanclas;
//   `mood` calm/hungry/shock/ugh, `fork` 0–1 estira el tenedor, `plate` lleva el plato), Micro (microondas: `on` luz y plato que gira, `dead`, `tox` nube adentro),
// Nube (nube morada de veneno con ojitos bravos: `k` aparece, `wob`), Sol (sol + termómetro 32 °C + palmera de tierra caliente), Nevera (`open` 0–1, luz adentro).
import React from 'react';
import {clamp, ease} from './kit';
export const OUT = '#3a1f1a';
const F = 'Montserrat';
export const lerp = (a: number, b: number, k: number) => a + (b - a) * clamp(k);
export const rnd = (i: number) => { const x = Math.sin(i * 91.3 + 7.7) * 43758.5453; return x - Math.floor(x); };
export const SAL = '#f4917a', SAL_L = '#f8a993', AZR = '#1f4fd1', BLN = '#f7f4ee', NAVY = '#0f1d45', ACID = '#a6f03a', ACID_D = '#4f9a14', TOX = '#9a45e0', ORO = '#e8a23a', AMA = '#ffd23a';

// ---------- comedor ----------
export const Comedor: React.FC<{t: number; night?: number; fridge?: number; sky?: 'noche' | 'alba' | 'dia'; table?: boolean; win?: boolean}> = ({t, night = 0, fridge = 0, sky = 'noche', table = true, win = true}) => {
  const sk = sky === 'noche' ? ['#0b1640', '#23306b'] : sky === 'alba' ? ['#ffb48a', '#ffe3a8'] : ['#8fd8f5', '#dff6ff'];
  return (<g>
    <defs>
      <pattern id="mantel" width={120} height={120} patternUnits="userSpaceOnUse">
        <rect width={120} height={120} fill={BLN} /><rect width={60} height={60} fill={AZR} /><rect x={60} y={60} width={60} height={60} fill={AZR} />
        <rect x={60} width={60} height={60} fill="#7f9cf0" opacity={0.55} /><rect y={60} width={60} height={60} fill="#7f9cf0" opacity={0.55} /></pattern>
      <radialGradient id="nevLuz" cx="0" cy="0.55" r="1"><stop offset="0" stopColor="#d8f3ff" stopOpacity={0.75} /><stop offset="0.6" stopColor="#9fd8ff" stopOpacity={0.2} /><stop offset="1" stopColor="#9fd8ff" stopOpacity={0} /></radialGradient>
    </defs>
    <rect x={-300} y={-300} width={1680} height={2520} fill={SAL} />
    {[...Array(14)].map((_, i) => <rect key={i} x={-300 + i * 120} y={-300} width={40} height={2520} fill={SAL_L} opacity={0.55} />)}
    {/* ventana */}
    {win && <g transform="translate(90,330)"><rect width={340} height={420} rx={16} fill={sk[0]} stroke={OUT} strokeWidth={14} />
      <rect y={210} width={340} height={210} fill={sk[1]} opacity={0.7} />
      {sky === 'noche' && [...Array(9)].map((_, i) => <circle key={i} cx={30 + rnd(i) * 280} cy={20 + rnd(i + 9) * 180} r={4} fill="#fff" opacity={0.5 + 0.5 * Math.sin(t * 3 + i)} />)}
      {sky === 'alba' && <circle cx={240} cy={330} r={70} fill="#ffef9a" />}
      <path d="M0 340 Q60 300 120 330 Q190 280 250 320 Q300 300 340 320 V420 H0 Z" fill={sky === 'noche' ? '#0a1230' : '#6aa86a'} />
      <path d="M170 0 V420 M0 210 H340" stroke={OUT} strokeWidth={12} /></g>}
    {/* guirnalda con bolitas */}
    <path d="M-40 150 Q300 270 560 170 T1140 160" stroke="#2f8a4a" strokeWidth={26} fill="none" strokeLinecap="round" />
    {[...Array(9)].map((_, i) => <circle key={i} cx={50 + i * 120} cy={190 + 40 * Math.sin(i * 1.3)} r={15} fill={[AZR, AMA, '#ff4a4a'][i % 3]} stroke={OUT} strokeWidth={5} opacity={Math.sin(t * 4 + i * 2) > -0.3 ? 1 : 0.5} />)}
    {table && <g>
      <rect x={-300} y={1150} width={1680} height={900} fill="url(#mantel)" />
      <rect x={-300} y={1150} width={1680} height={900} fill="#000" opacity={0.08} />
      <path d={`M-300 1150 H1380`} stroke={OUT} strokeWidth={12} />
      {[...Array(18)].map((_, i) => <path key={i} d={`M${-300 + i * 100} 1690 q50 40 100 0`} stroke={OUT} strokeWidth={6} fill={BLN} />)}
    </g>}
    {/* noche: azul marino por encima; luz de la nevera desde la izquierda */}
    <rect x={-300} y={-300} width={1680} height={2520} fill={NAVY} opacity={0.72 * night} style={{mixBlendMode: 'multiply'}} />
    <rect x={-300} y={-300} width={1680} height={2520} fill={NAVY} opacity={0.35 * night} />
    {fridge > 0 && <rect x={-300} y={-300} width={1680} height={2520} fill="url(#nevLuz)" opacity={fridge} />}
  </g>);
};

// ---------- comida ----------
// Lechona: centro del lomo en (x,y); mira a la derecha. ~760 px de largo con s=1
export const Lechona: React.FC<{x: number; y: number; s?: number; bite?: number; night?: number}> = ({x, y, s = 1, bite = 0, night = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <defs><linearGradient id="piel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd07a" /><stop offset="0.45" stopColor={ORO} /><stop offset="1" stopColor="#b8641c" /></linearGradient></defs>
    {/* hojas de plátano y bandeja */}
    <ellipse cx={0} cy={150} rx={470} ry={95} fill="#d9d4cc" stroke={OUT} strokeWidth={12} />
    {[-300, -100, 100, 300].map((hx, i) => <path key={i} d={`M${hx - 170} 140 Q${hx} ${70 + i * 6} ${hx + 170} 140 Q${hx} 190 ${hx - 170} 140 Z`} fill={i % 2 ? '#3f9a3c' : '#2f7d32'} stroke={OUT} strokeWidth={6} />)}
    {/* patas */}
    <ellipse cx={-230} cy={120} rx={60} ry={30} fill="#c8782a" stroke={OUT} strokeWidth={10} /><ellipse cx={170} cy={125} rx={60} ry={30} fill="#c8782a" stroke={OUT} strokeWidth={10} />
    {/* cuerpo */}
    <path d="M-370 40 Q-390 -120 -220 -150 Q0 -185 230 -140 Q330 -120 360 -40 L380 60 Q300 140 0 140 Q-330 140 -370 40 Z" fill="url(#piel)" stroke={OUT} strokeWidth={14} />
    {[-240, -120, 0, 120, 240].map((sx, i) => <path key={i} d={`M${sx} -150 Q${sx + 20} -20 ${sx} 120`} stroke="#c9741f" strokeWidth={8} fill="none" opacity={0.55} />)}
    <path d="M-300 -60 Q-100 -120 220 -100" stroke="#fff3c4" strokeWidth={14} fill="none" opacity={0.6} strokeLinecap="round" />
    {/* lomo abierto con el relleno: arroz amarillo, arvejas y carne */}
    <path d="M-290 -110 Q-280 -175 -150 -178 Q50 -200 230 -160 Q270 -150 260 -110 Q120 -70 -100 -78 Q-250 -80 -290 -110 Z" fill="#f2cf3e" stroke={OUT} strokeWidth={10} />
    {[...Array(26)].map((_, i) => <circle key={i} cx={-260 + rnd(i) * 500} cy={-165 + rnd(i + 40) * 70} r={i % 3 ? 9 : 12} fill={i % 3 ? '#4fae3a' : '#a85a2a'} stroke={OUT} strokeWidth={3} />)}
    {/* cola */}
    <path d="M-370 -10 q-60 -10 -50 -60 q30 10 20 40" stroke={OUT} strokeWidth={10} fill="#c8782a" />
    {/* cabeza */}
    <g transform="translate(360,-20)">
      <path d="M-40 -110 L10 -190 L60 -100 Z" fill="#c8782a" stroke={OUT} strokeWidth={12} strokeLinejoin="round" />
      <path d="M-30 -120 Q60 -160 140 -80 Q190 -20 170 50 Q120 110 20 110 Q-60 100 -60 0 Z" fill="url(#piel)" stroke={OUT} strokeWidth={14} />
      <ellipse cx={170} cy={20} rx={42} ry={52} fill="#f0a35a" stroke={OUT} strokeWidth={12} />
      <ellipse cx={160} cy={5} rx={8} ry={13} fill={OUT} /><ellipse cx={182} cy={30} rx={8} ry={13} fill={OUT} />
      <path d="M50 -40 Q75 -25 100 -40" stroke={OUT} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d="M60 70 Q100 90 130 70" stroke={OUT} strokeWidth={8} fill="none" />
    </g>
    {bite > 0 && <g opacity={bite}><path d="M-60 140 q20 -60 60 -50 q30 -40 70 -10 q40 -20 60 40 Z" fill="#f2cf3e" stroke={OUT} strokeWidth={8} /></g>}
    <rect x={-480} y={-220} width={1000} height={420} fill={NAVY} opacity={0.45 * night} />
  </g>);
export const Tamal: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-110 30 Q-130 -60 -40 -80 Q60 -95 110 -50 Q140 10 100 50 Q0 80 -110 30 Z" fill="#3f8f3a" stroke={OUT} strokeWidth={10} />
  <path d="M-90 -20 Q0 -60 100 -30" stroke="#2c6b2a" strokeWidth={8} fill="none" />
  <path d="M-20 -88 Q-10 0 -30 60 M30 -92 Q40 0 30 64" stroke="#d9c79a" strokeWidth={10} fill="none" />
  <path d="M-100 0 Q0 30 120 0" stroke="#d9c79a" strokeWidth={10} fill="none" /></g>);
export const Natilla: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <ellipse cx={0} cy={20} rx={150} ry={50} fill={BLN} stroke={OUT} strokeWidth={10} />
  {[[-70, -10], [0, -20], [70, -10], [-35, 25], [40, 25]].map(([a, b], i) => <g key={i}><rect x={a - 34} y={b - 30} width={68} height={50} rx={6} fill="#b77a3e" stroke={OUT} strokeWidth={7} /><rect x={a - 34} y={b - 30} width={68} height={14} rx={6} fill="#8a5426" /></g>)}
</g>);
export const Bunuelos: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <ellipse cx={0} cy={30} rx={150} ry={48} fill={BLN} stroke={OUT} strokeWidth={10} />
  {[[-70, 5], [0, -5], [70, 5], [-35, -50], [35, -50], [0, -95]].map(([a, b], i) => <g key={i}><circle cx={a} cy={b} r={44} fill="#e09a3a" stroke={OUT} strokeWidth={8} /><circle cx={a - 12} cy={b - 14} r={12} fill="#ffd38a" /></g>)}
</g>);

// ---------- bacterias ----------
export const Bacteria: React.FC<{t: number; x: number; y: number; r?: number; seed?: number; split?: number; dead?: number; mood?: 'ok' | 'happy'}> =
  ({t, x, y, r = 40, seed = 0, split = 0, dead = 0, mood = 'happy'}) => {
  const sp = ease(split); const d = sp * r * 1.05; const wob = Math.sin(t * 6 + seed) * 0.06;
  const one = (cx: number, k: number) => {
    const rr = r * (sp > 0 ? (0.82 + 0.18 * (1 - Math.abs(sp - 0.5) * 2)) : 1);
    return (<g key={k} transform={`translate(${cx},0)`}>
      {[...Array(8)].map((_, i) => { const a = i / 8 * 6.283 + seed + t * 0.6; return <path key={i} d={`M${Math.cos(a) * rr} ${Math.sin(a) * rr} l${Math.cos(a) * rr * 0.35} ${Math.sin(a) * rr * 0.35}`} stroke={ACID_D} strokeWidth={r * 0.12} strokeLinecap="round" />; })}
      <ellipse rx={rr * (1 + wob)} ry={rr * (1 - wob)} fill={dead > 0.5 ? '#8f9a7a' : ACID} stroke={OUT} strokeWidth={Math.max(3, r * 0.13)} />
      <ellipse cx={-rr * 0.3} cy={-rr * 0.35} rx={rr * 0.28} ry={rr * 0.16} fill="#e6ffb0" opacity={0.8} />
      {dead > 0.5 ? <g stroke={OUT} strokeWidth={r * 0.1} strokeLinecap="round">
        {[-1, 1].map(s => <path key={s} d={`M${s * rr * 0.32 - rr * 0.12} ${-rr * 0.12} l${rr * 0.24} ${rr * 0.24} M${s * rr * 0.32 + rr * 0.12} ${-rr * 0.12} l${-rr * 0.24} ${rr * 0.24}`} />)}</g> : <g>
        {[-1, 1].map(s => <g key={s}><circle cx={s * rr * 0.32} cy={0} r={rr * 0.22} fill="#fff" stroke={OUT} strokeWidth={r * 0.06} /><circle cx={s * rr * 0.32 + rr * 0.05} cy={rr * 0.04} r={rr * 0.11} fill={OUT} /></g>)}
        <path d={mood === 'happy' ? `M${-rr * 0.25} ${rr * 0.38} Q0 ${rr * 0.62} ${rr * 0.25} ${rr * 0.38}` : `M${-rr * 0.2} ${rr * 0.45} H${rr * 0.2}`} stroke={OUT} strokeWidth={r * 0.09} fill="none" strokeLinecap="round" /></g>}
    </g>);
  };
  return (<g transform={`translate(${x},${y})`} opacity={1 - dead * 0.35}>
    {sp > 0 && sp < 1 && <rect x={-d} y={-r * 0.35} width={d * 2} height={r * 0.7} fill={ACID} stroke={OUT} strokeWidth={r * 0.1} rx={r * 0.3} />}
    {sp > 0 ? [one(-d, 0), one(d, 1)] : one(0, 0)}
  </g>);
};
// enjambre sobre la lechona: puntos dentro de una elipse (cx,cy,rx,ry); `n` cuántas, `born(i)` cuándo nació cada una para el pop
export const Swarm: React.FC<{t: number; cx: number; cy: number; rx: number; ry: number; n: number; r?: number; t0?: number; dur?: number; dead?: number}> =
  ({t, cx, cy, rx, ry, n, r = 26, t0 = -10, dur = 1, dead = 0}) => {
  const N = Math.min(220, Math.floor(n));
  return (<g>{[...Array(N)].map((_, i) => {
    const a = rnd(i * 3 + 1) * 6.283, q = Math.sqrt(rnd(i * 3 + 2)); const x = cx + Math.cos(a) * rx * q, y = cy + Math.sin(a) * ry * q;
    const born = t0 + dur * (i / Math.max(1, N)); const k = ease((t - born) / 0.18);
    if (k <= 0) return null;
    const rr = r * (0.75 + 0.5 * rnd(i * 3 + 3)) * (0.3 + 0.7 * k) * (1 + 0.25 * Math.max(0, 1 - (t - born) / 0.25));
    return <Bacteria key={i} t={t} x={x} y={y + Math.sin(t * 5 + i) * 3} r={rr} seed={i} dead={dead} mood={i % 3 ? 'happy' : 'ok'} />;
  })}</g>);
};

// ---------- contador y reloj ----------
export const fmt = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
export const Contador: React.FC<{x: number; y: number; n: number; s?: number; hot?: boolean}> = ({x, y, n, s = 1, hot = false}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-360} y={-95} width={720} height={190} rx={36} fill="#13202e" stroke={OUT} strokeWidth={12} />
    <rect x={-340} y={-75} width={680} height={150} rx={26} fill={hot ? '#2a1636' : '#0b1a12'} />
    <text x={0} y={42} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={112} fill={hot ? '#ff6aa8' : ACID} letterSpacing={2}>{fmt(n)}</text>
    <rect x={-150} y={-128} width={300} height={56} rx={18} fill={ACID} stroke={OUT} strokeWidth={8} />
    <text x={0} y={-88} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={34} fill={OUT}>BACTERIAS</text>
  </g>);
export const Reloj: React.FC<{x: number; y: number; h: number; s?: number; arc?: [number, number, string]; night?: number}> = ({x, y, h, s = 1, arc, night = 0}) => {
  const ah = (h % 12) / 12 * 360, am = (h % 1) * 360; const R = 150;
  const pt = (hh: number, rr: number) => { const a = ((hh % 12) / 12) * 6.283 - 1.5708; return [Math.cos(a) * rr, Math.sin(a) * rr]; };
  let sector = null;
  if (arc) { const [h0, h1, c] = arc; const [x0, y0] = pt(h0, R - 18), [x1, y1] = pt(h1, R - 18); const big = ((h1 - h0 + 12) % 12) > 6 ? 1 : 0;
    sector = <path d={`M0 0 L${x0} ${y0} A${R - 18} ${R - 18} 0 ${big} 1 ${x1} ${y1} Z`} fill={c} opacity={0.85} />; }
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={R + 22} fill="#8a4a2a" stroke={OUT} strokeWidth={12} />
    <circle r={R} fill={night ? '#cfd6ea' : '#fffaf0'} stroke={OUT} strokeWidth={8} />
    {sector}
    {[...Array(12)].map((_, i) => { const [a, b] = pt(i, R - 22), [c, d] = pt(i, R - 6); return <path key={i} d={`M${a} ${b} L${c} ${d}`} stroke={OUT} strokeWidth={i % 3 ? 6 : 12} strokeLinecap="round" />; })}
    {[12, 3, 6, 9].map(n => { const [a, b] = pt(n, R - 52); return <text key={n} x={a} y={b + 14} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={40} fill={OUT}>{n}</text>; })}
    <path d={`M0 0 L0 ${-R * 0.5}`} stroke={OUT} strokeWidth={16} strokeLinecap="round" transform={`rotate(${ah})`} />
    <path d={`M0 0 L0 ${-R * 0.78}`} stroke={OUT} strokeWidth={9} strokeLinecap="round" transform={`rotate(${am})`} />
    <circle r={14} fill="#ff4a4a" stroke={OUT} strokeWidth={5} />
  </g>);
};

// ---------- el tío Fercho (de frente; origen = entre los pies, en el piso) ----------
const SKF = '#c98b5f', SKF_D = '#a8693f', CAM = '#ffcf2e', PAN = '#5b6b3a';
export const Fercho: React.FC<{t: number; x: number; y: number; s?: number; mood?: 'calm' | 'hungry' | 'shock' | 'ugh'; fork?: number; plate?: boolean; look?: number}> =
  ({t, x, y, s = 1, mood = 'calm', fork = 0, plate = false, look = 0}) => {
  const br = Math.sin(t * 2.2) * 4; const bl = ((t + 1.3) % 3.4) < 0.12; const sh = mood === 'shock' ? Math.sin(t * 40) * 3 : 0;
  const fk = ease(fork);
  return (<g transform={`translate(${x + sh},${y}) scale(${s})`}>
    {/* piernas y chanclas */}
    {[-1, 1].map(k => <g key={k}><rect x={k * 70 - 30} y={-330} width={60} height={300} rx={26} fill={SKF} stroke={OUT} strokeWidth={10} />
      <path d={`M${k * 70 - 55} -40 h110 q20 0 20 22 v14 h-150 v-14 q0 -22 20 -22 Z`} fill="#2fa8d8" stroke={OUT} strokeWidth={9} />
      <path d={`M${k * 70 - 25} -40 L${k * 70} -70 L${k * 70 + 25} -40`} stroke="#2fa8d8" strokeWidth={12} fill="none" strokeLinecap="round" /></g>)}
    {/* pantaloneta */}
    <path d="M-150 -560 H150 L170 -320 H20 L0 -400 L-20 -320 H-170 Z" fill={PAN} stroke={OUT} strokeWidth={12} strokeLinejoin="round" />
    {/* barriga con camiseta amarilla */}
    <g transform={`translate(0,${br * 0.5})`}>
      <path d="M-170 -980 Q-240 -900 -230 -760 Q-240 -580 -150 -540 Q0 -500 150 -540 Q240 -580 230 -760 Q240 -900 170 -980 Q0 -1020 -170 -980 Z" fill={CAM} stroke={OUT} strokeWidth={14} />
      <path d="M-90 -600 Q0 -570 90 -600" stroke="#e0a800" strokeWidth={8} fill="none" />
      <ellipse cx={0} cy={-560} rx={12} ry={7} fill="#e0a800" />
      {/* brazo izquierdo */}
      <path d="M-200 -930 Q-290 -800 -250 -640" stroke={CAM} strokeWidth={80} strokeLinecap="round" fill="none" />
      <path d="M-262 -760 Q-260 -680 -245 -620" stroke={SKF} strokeWidth={56} strokeLinecap="round" fill="none" />
      <circle cx={-243} cy={-600} r={34} fill={SKF} stroke={OUT} strokeWidth={8} />
      {/* brazo derecho con tenedor (se estira hacia la izquierda/adelante con fork) o plato */}
      <g transform={`rotate(${plate ? -50 : -10 - fk * 70},200,-920)`}>
        <path d="M200 -930 Q290 -800 250 -660" stroke={CAM} strokeWidth={80} strokeLinecap="round" fill="none" />
        <path d="M262 -760 Q262 -690 250 -630" stroke={SKF} strokeWidth={56} strokeLinecap="round" fill="none" />
        <circle cx={248} cy={-610} r={34} fill={SKF} stroke={OUT} strokeWidth={8} />
        {plate ? <g transform="translate(250,-650) rotate(50)"><ellipse rx={150} ry={40} fill={BLN} stroke={OUT} strokeWidth={9} /><ellipse cy={-25} rx={90} ry={34} fill={ORO} stroke={OUT} strokeWidth={7} /></g>
          : <g transform="translate(250,-600)"><path d="M0 0 V170" stroke="#c9ccd6" strokeWidth={14} strokeLinecap="round" />
            {[-18, -6, 6, 18].map(dx => <path key={dx} d={`M${dx} 170 V230`} stroke="#c9ccd6" strokeWidth={7} strokeLinecap="round" />)}</g>}
      </g>
    </g>
    {/* cuello y cabeza */}
    <rect x={-50} y={-1050} width={100} height={90} fill={SKF_D} stroke={OUT} strokeWidth={10} />
    <g transform={`translate(${look * 10},-1200) rotate(${Math.sin(t * 1.4) * 2})`}>
      <ellipse rx={170} ry={185} fill={SKF} stroke={OUT} strokeWidth={14} />
      {/* canas a los lados y calva brillante */}
      <path d="M-170 -30 Q-190 -110 -140 -130 Q-150 -40 -135 30 Z M170 -30 Q190 -110 140 -130 Q150 -40 135 30 Z" fill="#e8e6e0" stroke={OUT} strokeWidth={8} />
      <ellipse cx={-50} cy={-140} rx={50} ry={18} fill="#e7b08a" opacity={0.8} />
      {/* orejas */}
      {[-1, 1].map(k => <ellipse key={k} cx={k * 175} cy={10} rx={30} ry={46} fill={SKF} stroke={OUT} strokeWidth={10} />)}
      {/* gafas en la frente */}
      <g transform="translate(0,-110)"><circle cx={-60} r={42} fill="#bfe6ff" opacity={0.55} stroke={OUT} strokeWidth={9} /><circle cx={60} r={42} fill="#bfe6ff" opacity={0.55} stroke={OUT} strokeWidth={9} /><path d="M-18 0 H18" stroke={OUT} strokeWidth={9} /></g>
      {/* cejas, ojos */}
      <path d={mood === 'shock' ? 'M-100 -60 Q-60 -85 -25 -62 M25 -62 Q60 -85 100 -60' : mood === 'ugh' ? 'M-100 -45 Q-60 -40 -25 -55 M25 -55 Q60 -40 100 -45' : 'M-100 -50 Q-60 -68 -25 -52 M25 -52 Q60 -68 100 -50'} stroke="#e8e6e0" strokeWidth={16} fill="none" strokeLinecap="round" />
      {bl && mood !== 'shock' ? <path d="M-85 -10 Q-60 0 -35 -10 M35 -10 Q60 0 85 -10" stroke={OUT} strokeWidth={8} fill="none" strokeLinecap="round" /> : [-1, 1].map(k => <g key={k}>
        <ellipse cx={k * 60} cy={-12} rx={mood === 'shock' ? 30 : 24} ry={mood === 'shock' ? 34 : 26} fill="#fff" stroke={OUT} strokeWidth={7} />
        <circle cx={k * 60 + look * 8} cy={-8} r={mood === 'shock' ? 9 : 12} fill={OUT} /></g>)}
      {/* nariz */}
      <ellipse cx={0} cy={45} rx={36} ry={30} fill={SKF_D} stroke={OUT} strokeWidth={8} />
      {/* bigote canoso */}
      <path d="M-110 95 Q-60 60 0 82 Q60 60 110 95 Q80 120 0 105 Q-80 120 -110 95 Z" fill="#ecebe6" stroke={OUT} strokeWidth={8} />
      {/* boca */}
      {mood === 'shock' ? <ellipse cx={0} cy={140} rx={30} ry={30} fill="#5a1a1a" stroke={OUT} strokeWidth={7} />
        : mood === 'hungry' ? <path d="M-55 125 Q0 175 55 125 Q0 150 -55 125 Z" fill="#5a1a1a" stroke={OUT} strokeWidth={7} />
        : mood === 'ugh' ? <path d="M-45 140 Q0 120 45 140" stroke={OUT} strokeWidth={8} fill="none" /> : <path d="M-40 130 Q0 150 40 130" stroke={OUT} strokeWidth={8} fill="none" />}
      {mood === 'hungry' && <path d="M40 150 q8 30 -4 50" stroke="#8fd8ff" strokeWidth={10} fill="none" strokeLinecap="round" />}
    </g>
  </g>);
};

// ---------- microondas, nube de veneno, sol, nevera ----------
export const Nube: React.FC<{t: number; x: number; y: number; s?: number; k?: number}> = ({t, x, y, s = 1, k = 1}) => {
  const a = ease(k); if (a <= 0) return null; const wb = Math.sin(t * 3) * 6;
  return (<g transform={`translate(${x},${y + wb}) scale(${s * (0.4 + 0.6 * a)})`} opacity={a}>
    {[[-120, 10, 90], [-40, -50, 110], [70, -30, 100], [140, 30, 80], [0, 40, 110]].map(([cx, cy, r], i) => <circle key={i} cx={cx + Math.sin(t * 2 + i) * 5} cy={cy} r={r} fill={TOX} stroke={OUT} strokeWidth={10} />)}
    {[[-120, 10, 90], [-40, -50, 110], [70, -30, 100], [140, 30, 80], [0, 40, 110]].map(([cx, cy, r], i) => <circle key={'i' + i} cx={cx + Math.sin(t * 2 + i) * 5} cy={cy} r={r - 9} fill={TOX} />)}
    <ellipse cx={-60} cy={-40} rx={60} ry={24} fill="#c890ff" opacity={0.7} />
    <path d="M-80 -10 L-30 10 M80 -10 L30 10" stroke={OUT} strokeWidth={12} strokeLinecap="round" />
    <circle cx={-48} cy={25} r={14} fill={OUT} /><circle cx={48} cy={25} r={14} fill={OUT} />
    <path d="M-40 75 Q0 55 40 75" stroke={OUT} strokeWidth={10} fill="none" strokeLinecap="round" />
  </g>);
};
export const Micro: React.FC<{t: number; x: number; y: number; s?: number; on?: number; children?: any}> = ({t, x, y, s = 1, on = 0, children}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-420} y={-260} width={840} height={520} rx={40} fill="#e9e4dc" stroke={OUT} strokeWidth={14} />
    <rect x={-380} y={-220} width={560} height={440} rx={26} fill={on ? '#5a3a10' : '#1b1b22'} stroke={OUT} strokeWidth={10} />
    {on > 0 && <rect x={-380} y={-220} width={560} height={440} rx={26} fill="#ffcf5a" opacity={0.45 * on} />}
    <g>{children}</g>
    <rect x={-380} y={-220} width={560} height={440} rx={26} fill="#fff" opacity={0.08} />
    <path d="M-330 -180 L-250 -180" stroke="#fff" strokeWidth={10} opacity={0.3} strokeLinecap="round" />
    <rect x={220} y={-200} width={160} height={110} rx={14} fill="#0c1a12" stroke={OUT} strokeWidth={8} />
    <text x={300} y={-128} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={54} fill={on ? ACID : '#3a5a3a'}>{on ? `0:${String(Math.max(0, 30 - Math.floor(t * 10) % 30)).padStart(2, '0')}` : '0:00'}</text>
    {[...Array(9)].map((_, i) => <rect key={i} x={230 + (i % 3) * 50} y={-60 + Math.floor(i / 3) * 50} width={40} height={36} rx={8} fill="#cfc8bc" stroke={OUT} strokeWidth={5} />)}
    <rect x={230} y={110} width={140} height={70} rx={14} fill="#3fae5f" stroke={OUT} strokeWidth={6} />
  </g>);
export const Plato: React.FC<{t: number; x: number; y: number; s?: number; spin?: number}> = ({t, x, y, s = 1, spin = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={60} rx={230} ry={55} fill="#d8d2c8" stroke={OUT} strokeWidth={9} />
    <g transform={`translate(${Math.sin(t * spin) * 30},0)`}>
      <ellipse cx={0} cy={40} rx={180} ry={40} fill={BLN} stroke={OUT} strokeWidth={8} />
      <path d="M-130 30 Q-120 -60 -20 -70 Q100 -80 130 20 Q0 50 -130 30 Z" fill={ORO} stroke={OUT} strokeWidth={9} />
      <path d="M-90 -20 Q0 -50 90 -25" stroke="#fff3c4" strokeWidth={8} fill="none" opacity={0.6} />
      {[...Array(9)].map((_, i) => <circle key={i} cx={-100 + i * 25} cy={25 + (i % 2) * 8} r={8} fill={i % 2 ? '#f2cf3e' : '#4fae3a'} stroke={OUT} strokeWidth={3} />)}
    </g></g>);
export const Sol: React.FC<{t: number; x: number; y: number; s?: number; v?: number}> = ({t, x, y, s = 1, v = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <g transform={`rotate(${t * 20})`}>{[...Array(12)].map((_, i) => <path key={i} d="M0 -150 L22 -205 L-22 -205 Z" fill="#ffb21a" stroke={OUT} strokeWidth={7} transform={`rotate(${i * 30})`} />)}</g>
  <circle r={130} fill={AMA} stroke={OUT} strokeWidth={12} />
  <circle cx={-45} cy={-20} r={14} fill={OUT} /><circle cx={45} cy={-20} r={14} fill={OUT} /><path d="M-50 40 Q0 75 50 40" stroke={OUT} strokeWidth={10} fill="none" strokeLinecap="round" />
  <path d="M-80 10 q-10 30 0 40" stroke="#8fd8ff" strokeWidth={10} fill="none" />
  {/* termómetro */}
  <g transform="translate(260,60)"><rect x={-34} y={-230} width={68} height={300} rx={34} fill="#fff" stroke={OUT} strokeWidth={10} />
    <rect x={-16} y={-210 + 200 * (1 - v)} width={32} height={200 * v + 40} rx={14} fill="#ff4a4a" /><circle cy={90} r={60} fill="#ff4a4a" stroke={OUT} strokeWidth={10} />
    <text x={0} y={-260} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={60} fill={OUT}>32 °C</text></g>
</g>);
export const Palmera: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M0 0 Q30 -200 10 -420" stroke="#8a5a2a" strokeWidth={46} fill="none" strokeLinecap="round" />
  <g transform={`translate(10,-420) rotate(${Math.sin(t * 1.5) * 4})`}>{[-160, -110, -50, 10, 70, 130, 180].map((a, i) => <path key={i} d="M0 0 Q120 -60 240 30 Q120 -20 0 0 Z" fill={i % 2 ? '#2f8a4a' : '#3fae5f'} stroke={OUT} strokeWidth={7} transform={`rotate(${a})`} />)}
    <circle cx={-15} cy={20} r={22} fill="#8a5a2a" /><circle cx={20} cy={25} r={22} fill="#8a5a2a" /></g></g>);
export const Nevera: React.FC<{t: number; x: number; y: number; s?: number; open?: number}> = ({t, x, y, s = 1, open = 0}) => {
  const o = ease(open);
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-260} y={-1100} width={520} height={1100} rx={40} fill="#dfe6ee" stroke={OUT} strokeWidth={14} />
    <rect x={-235} y={-1075} width={470} height={1050} rx={24} fill="#eaf7ff" />
    {o > 0 && <g opacity={o}>
      {[-800, -560, -320].map(yy => <rect key={yy} x={-235} y={yy} width={470} height={12} fill="#b9d4e8" />)}
      <rect x={-200} y={-1000} width={110} height={180} rx={14} fill="#ffefc0" stroke={OUT} strokeWidth={6} /><rect x={-60} y={-950} width={130} height={130} rx={14} fill="#bfe8c0" stroke={OUT} strokeWidth={6} />
      <ellipse cx={40} cy={-600} rx={170} ry={40} fill={BLN} stroke={OUT} strokeWidth={6} />
      <rect x={-235} y={-1075} width={470} height={1050} rx={24} fill="#fff" opacity={0.25 + 0.1 * Math.sin(t * 20)} />
    </g>}
    {/* puerta que se abre hacia la izquierda */}
    <g transform={`translate(-260,0) scale(${1 - 0.88 * o},1)`}>
      <rect x={0} y={-1100} width={520} height={1100} rx={40} fill="#f2f6fa" stroke={OUT} strokeWidth={14} />
      <path d="M0 -760 H520" stroke={OUT} strokeWidth={10} /><rect x={440} y={-700} width={26} height={220} rx={12} fill="#9aa8b8" stroke={OUT} strokeWidth={6} />
      <rect x={440} y={-1020} width={26} height={160} rx={12} fill="#9aa8b8" stroke={OUT} strokeWidth={6} />
      {/* imanes de la nevera */}
      <circle cx={140} cy={-900} r={30} fill="#ff4a4a" stroke={OUT} strokeWidth={6} /><rect x={220} y={-560} width={120} height={80} rx={10} fill={AMA} stroke={OUT} strokeWidth={6} transform="rotate(-6 280 -520)" />
    </g>
  </g>);
};
