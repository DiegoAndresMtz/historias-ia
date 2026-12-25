// Kit «abejas» (25-dic, para el 27-dic: pregunta gancho ¿cuántas picaduras de abeja aguanta tu cuerpo?).
// Paleta NUEVA: MIEL ÁMBAR + NEGRO CARBÓN + VERDE SABANA, crema de cera, rojo picadura; África de 1962 en ocre atardecer. Contorno negro carbón.
// Panal (fondo de celdas hexagonales de miel), Abeja (personaje: cuerpo ámbar con rayas, alas que aletean, cejas bravas, aguijón; `dir`, `rot`, `angry`),
// Enjambre (`n` abejas que dan vueltas alrededor de un centro, elipse rx/ry; `k` 0–1 cuántas se ven; `spread`),
// Duvan (turista de safari: sombrero de pescador verde oliva, gafas redondas de carey, patillas, chaqueta caqui con bolsillos y pañoleta roja;
//   `mood` calm/ouch/scream, `welts` 0–1 ronchas rojas, `arms` 0–1 brazos arriba, `shake`), Contador (marcador «PICADURAS» ámbar con puntos de miles; `hot`),
// Silueta (cuerpo de niño o adulto que se llena de puntos rojos: `n` 0–1, `over` puntos que se salen), Cruz (cruz de urgencias), Sello (sello circular con texto),
// Sabana (cielo ocre, sol, colinas, acacias; `sepia`), Rio (río Gwaii: orillas, agua verde café con líneas; hijos = lo que flota; `front` tapa lo de abajo del agua),
// Cabeza (hombre con sombrero que saca la cabeza del agua; `gasp`), Perro (cabeza de perro nadando; `sink` 0–1 se hunde), Coco (cocodrilo: solo ojos, fosas y crestas que asoman; `k` avanza),
// Ondas (anillos en el agua), Burbujas (`k`), Camino (camino recto de tierra con regla 0–400 m; `pos` dónde va el corredor), Corredor (Duván de perfil corriendo; `run`), Charco (agua con ✗ roja).
import React from 'react';
import {clamp, ease} from './kit';
export const INK = '#17120b';
const F = 'Montserrat';
export const lerp = (a: number, b: number, k: number) => a + (b - a) * clamp(k);
export const rnd = (i: number) => { const x = Math.sin(i * 77.7 + 13.1) * 43758.5453; return x - Math.floor(x); };
export const MIEL = '#f2a81d', MIEL_L = '#ffc94a', MIEL_D = '#c27a0e', CERA = '#fff1cf', SAB = '#6f8f3a', SAB_D = '#4b6626', ROJO = '#e0352b', OCRE = '#e98a3c';
export const fmt = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

// ---------- fondo de panal ----------
export const Panal: React.FC<{t: number; dim?: number}> = ({t, dim = 0}) => {
  const R = 74, cells: React.ReactElement[] = []; const hw = R * Math.sqrt(3);
  for (let r = -1; r < 18; r++) for (let c = -1; c < 9; c++) {
    const x = c * hw + (r % 2 ? hw / 2 : 0), y = r * R * 1.5; const k = rnd(r * 31 + c);
    const pts = [...Array(6)].map((_, i) => { const a = Math.PI / 6 + i * Math.PI / 3; return `${x + Math.cos(a) * (R - 6)},${y + Math.sin(a) * (R - 6)}`; }).join(' ');
    cells.push(<polygon key={`${r}-${c}`} points={pts} fill={k > 0.7 ? MIEL_D : k > 0.35 ? MIEL : MIEL_L} stroke="#9a5a06" strokeWidth={8} />);
    if (k > 0.82) cells.push(<ellipse key={`h${r}-${c}`} cx={x - 18} cy={y - 22} rx={16} ry={9} fill="#fff6c8" opacity={0.6 + 0.2 * Math.sin(t * 2 + k * 9)} />);
  }
  return (<g><rect x={-200} y={-200} width={1480} height={2320} fill={MIEL} />{cells}
    <rect x={-200} y={-200} width={1480} height={2320} fill="#2a1600" opacity={dim} /></g>);
};

// ---------- la abeja ----------
export const Abeja: React.FC<{t: number; x: number; y: number; s?: number; dir?: number; rot?: number; seed?: number; angry?: boolean}> = ({t, x, y, s = 1, dir = 1, rot = 0, seed = 0, angry = true}) => {
  const fl = Math.sin(t * 70 + seed * 5);
  return (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s * dir},${s})`}>
    <g transform={`translate(-6,-26) scale(1,${0.55 + 0.45 * Math.abs(fl)})`}>
      <ellipse cx={-18} cy={-30} rx={26} ry={40} fill="#e9f6ff" opacity={0.85} stroke={INK} strokeWidth={5} transform="rotate(-25)" />
      <ellipse cx={14} cy={-34} rx={22} ry={36} fill="#e9f6ff" opacity={0.85} stroke={INK} strokeWidth={5} transform="rotate(20)" />
    </g>
    <path d="M-62 4 L-84 10 L-62 16 Z" fill={INK} />
    <defs><clipPath id={`bb${seed}`}><ellipse cx={-6} cy={8} rx={56} ry={40} /></clipPath></defs>
    <ellipse cx={-6} cy={8} rx={56} ry={40} fill={MIEL_L} />
    <g clipPath={`url(#bb${seed})`}>{[-36, -10, 16].map(k => <rect key={k} x={k} y={-40} width={14} height={100} fill={INK} />)}</g>
    <ellipse cx={-6} cy={8} rx={56} ry={40} fill="none" stroke={INK} strokeWidth={7} />
    <circle cx={50} cy={2} r={30} fill={INK} />
    <circle cx={58} cy={-4} r={11} fill="#fff" /><circle cx={61 + Math.sin(t * 3 + seed) * 2} cy={-3} r={5.5} fill={INK} />
    {angry ? <path d="M44 -20 L70 -10" stroke={MIEL_L} strokeWidth={6} strokeLinecap="round" /> : null}
    <path d="M44 -26 Q36 -52 22 -58 M58 -26 Q62 -54 76 -62" stroke={INK} strokeWidth={5} fill="none" />
    <circle cx={22} cy={-58} r={5} fill={INK} /><circle cx={76} cy={-62} r={5} fill={INK} />
  </g>);
};

// ---------- enjambre ----------
export const Enjambre: React.FC<{t: number; cx: number; cy: number; rx: number; ry: number; n: number; k?: number; s?: number; spread?: number; seed?: number}> =
  ({t, cx, cy, rx, ry, n, k = 1, s = 0.42, spread = 1, seed = 0}) => {
  const shown = Math.round(n * clamp(k));
  return (<g>{[...Array(shown)].map((_, i) => {
    const a = rnd(i + seed * 100) * 6.283, w = (0.6 + rnd(i + 7) * 1.4) * (rnd(i + 3) > 0.5 ? 1 : -1), r = 0.25 + 0.75 * Math.sqrt(rnd(i + 11));
    const th = a + t * w; const x = cx + Math.cos(th) * rx * r * spread + Math.sin(t * 7 + i) * 8, y = cy + Math.sin(th) * ry * r * spread + Math.cos(t * 9 + i) * 8;
    return <Abeja key={i} t={t} x={x} y={y} s={s * (0.7 + 0.5 * rnd(i + 5))} dir={Math.cos(th) * w > 0 ? -1 : 1} rot={Math.sin(t * 4 + i) * 15} seed={i + seed * 100} />;
  })}</g>);
};

// ---------- Duván, el turista de safari (busto grande, de frente) ----------
export const Duvan: React.FC<{t: number; x: number; y: number; s?: number; mood?: 'calm' | 'ouch' | 'scream'; welts?: number; arms?: number; shake?: number}> =
  ({t, x, y, s = 1, mood = 'calm', welts = 0, arms = 0, shake = 0}) => {
  const SK = '#b97a4f', SKD = '#93593a', KHK = '#c9a86a', KHD = '#a3854a', HAT = '#5f6f2e';
  const jx = shake * Math.sin(t * 47) * 10, jr = shake * Math.sin(t * 31) * 2.5;
  const nW = Math.round(40 * clamp(welts));
  const wl = [...Array(nW)].map((_, i) => { const zone = rnd(i + 50); const px = zone < 0.45 ? (rnd(i) - 0.5) * 230 : (rnd(i) - 0.5) * 520; const py = zone < 0.45 ? -480 + rnd(i + 2) * 230 : -150 + rnd(i + 2) * 330;
    return <g key={i}><circle cx={px} cy={py} r={9 + rnd(i + 4) * 8} fill={ROJO} opacity={0.75} /><circle cx={px} cy={py} r={3} fill={INK} /></g>; });
  const armUp = clamp(arms);
  const Arm = ({side}: {side: number}) => { const a = lerp(12, -150, armUp) * side; return (<g transform={`translate(${side * 205},-120) rotate(${a + Math.sin(t * 9 + side) * 12 * armUp})`}>
    <rect x={-48} y={-10} width={96} height={300} rx={46} fill={KHK} stroke={INK} strokeWidth={10} />
    <circle cx={0} cy={300} r={52} fill={SK} stroke={INK} strokeWidth={10} /></g>); };
  return (<g transform={`translate(${x + jx},${y}) rotate(${jr}) scale(${s})`}>
    <Arm side={-1} /><Arm side={1} />
    {/* torso con chaqueta de safari */}
    <path d="M-250 400 L-235 -60 Q-220 -170 -110 -190 L110 -190 Q220 -170 235 -60 L250 400 Z" fill={KHK} stroke={INK} strokeWidth={12} />
    <path d="M0 -185 L0 400" stroke={KHD} strokeWidth={10} />
    {[-130, 130].map(px => <g key={px}><rect x={px - 60} y={-60} width={120} height={95} rx={10} fill={KHD} stroke={INK} strokeWidth={8} /><path d={`M${px - 60} -40 H${px + 60}`} stroke={INK} strokeWidth={6} /><circle cx={px} cy={-50} r={8} fill={INK} /></g>)}
    <path d="M-90 -190 L0 -100 L90 -190 Z" fill={ROJO} stroke={INK} strokeWidth={9} />
    {/* cuello y cabeza */}
    <rect x={-55} y={-260} width={110} height={90} fill={SKD} />
    <ellipse cx={0} cy={-390} rx={150} ry={175} fill={SK} stroke={INK} strokeWidth={12} />
    <ellipse cx={-150} cy={-380} rx={26} ry={40} fill={SK} stroke={INK} strokeWidth={10} /><ellipse cx={150} cy={-380} rx={26} ry={40} fill={SK} stroke={INK} strokeWidth={10} />
    <path d="M-132 -450 Q-140 -360 -120 -330 L-108 -330 L-108 -450 Z M132 -450 Q140 -360 120 -330 L108 -330 L108 -450 Z" fill={INK} />
    {/* gafas redondas de carey */}
    {[-62, 62].map(px => <circle key={px} cx={px} cy={-410} r={46} fill="#fff" stroke="#6b3a12" strokeWidth={13} />)}
    <path d="M-16 -414 Q0 -426 16 -414" stroke="#6b3a12" strokeWidth={10} fill="none" />
    {mood === 'ouch' ? <><path d="M-90 -410 L-36 -400 M-36 -420 L-88 -396" stroke={INK} strokeWidth={9} strokeLinecap="round" /><circle cx={62} cy={-408} r={14} fill={INK} /></>
      : <>{[-62, 62].map(px => <circle key={px} cx={px + Math.sin(t * 2) * 4} cy={-408} r={mood === 'scream' ? 9 : 15} fill={INK} />)}</>}
    <path d={mood === 'scream' ? 'M-100 -490 Q-62 -520 -24 -488 M24 -488 Q62 -520 100 -490' : mood === 'ouch' ? 'M-100 -470 L-26 -478 M26 -486 Q62 -500 100 -480' : 'M-98 -474 Q-62 -488 -26 -476 M26 -476 Q62 -488 98 -474'} stroke={INK} strokeWidth={13} fill="none" strokeLinecap="round" />
    <path d="M-14 -380 Q-30 -330 -2 -322 Q16 -322 18 -336" stroke={SKD} strokeWidth={10} fill="none" strokeLinecap="round" />
    {mood === 'scream' ? <ellipse cx={0} cy={-275} rx={48} ry={62 + 6 * Math.sin(t * 20)} fill="#3a0d0d" stroke={INK} strokeWidth={9} />
      : mood === 'ouch' ? <><rect x={-60} y={-298} width={120} height={46} rx={20} fill="#fff" stroke={INK} strokeWidth={9} /><path d="M-60 -275 H60 M-30 -298 V-252 M0 -298 V-252 M30 -298 V-252" stroke={INK} strokeWidth={5} /></>
      : <path d="M-52 -292 Q0 -250 52 -292" stroke={INK} strokeWidth={11} fill="none" strokeLinecap="round" />}
    {/* sombrero de pescador verde oliva */}
    <path d="M-200 -500 Q-190 -470 -150 -478 L150 -478 Q190 -470 200 -500 Q190 -530 150 -528 L-150 -528 Q-190 -530 -200 -500 Z" fill={HAT} stroke={INK} strokeWidth={11} />
    <path d="M-135 -520 Q-130 -640 0 -650 Q130 -640 135 -520 Z" fill={HAT} stroke={INK} strokeWidth={11} />
    <path d="M-135 -548 Q0 -566 135 -548" stroke="#3f4b1c" strokeWidth={14} fill="none" />
    {mood !== 'calm' && [0, 1].map(i => <path key={i} d={`M${-170 + i * 340} -440 q${i ? 14 : -14} 30 0 46 q${i ? -14 : 14} -16 0 -46`} fill="#9fdcff" stroke={INK} strokeWidth={5} opacity={0.6 + 0.4 * Math.sin(t * 6 + i)} />)}
    {wl}
  </g>);
};

// ---------- contador de picaduras ----------
export const Contador: React.FC<{x: number; y: number; n: number; s?: number; hot?: boolean; t?: number}> = ({x, y, n, s = 1, hot = false, t = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s * (hot ? 1 + 0.03 * Math.sin(t * 18) : 1)})`}>
    <rect x={-330} y={-95} width={660} height={190} rx={36} fill={INK} stroke={CERA} strokeWidth={10} />
    <rect x={-310} y={-75} width={620} height={150} rx={26} fill={hot ? '#3a0c08' : '#2a1d08'} />
    <text x={0} y={42} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={118} fill={hot ? '#ff5a46' : MIEL_L} letterSpacing={2}>{fmt(n)}</text>
    <rect x={-160} y={-128} width={320} height={56} rx={18} fill={hot ? ROJO : MIEL} stroke={INK} strokeWidth={8} />
    <text x={0} y={-88} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={34} fill={hot ? '#fff' : INK}>PICADURAS</text>
  </g>);

// ---------- silueta que se llena de puntos rojos ----------
const BODY = 'M-95 -480 a95 95 0 1 0 190 0 a95 95 0 1 0 -190 0 Z M-150 -420 Q-190 -420 -200 -360 L-250 -40 Q-255 -10 -225 -5 Q-200 0 -190 -30 L-150 -250 L-150 40 L-160 400 Q-160 430 -125 430 L-55 430 Q-25 430 -25 400 L-15 80 L15 80 L25 400 Q25 430 55 430 L125 430 Q160 430 160 400 L150 40 L150 -250 L190 -30 Q200 0 225 -5 Q255 -10 250 -40 L200 -360 Q190 -420 150 -420 Z';
export const Silueta: React.FC<{t: number; x: number; y: number; s?: number; n?: number; over?: number; col?: string; id: string; label?: string; dead?: number}> =
  ({t, x, y, s = 1, n = 0, over = 0, col = CERA, id, label, dead = 0}) => {
  const N = 260, shown = Math.round(N * clamp(n)), ov = Math.round(70 * clamp(over));
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    <defs><clipPath id={`sil${id}`}><path d={BODY} /></clipPath></defs>
    <path d={BODY} fill={col} />
    <g clipPath={`url(#sil${id})`}>{[...Array(shown)].map((_, i) => <circle key={i} cx={(rnd(i * 3 + 1) - 0.5) * 520} cy={-660 + rnd(i * 3 + 2) * 1100} r={14 + rnd(i) * 6} fill={ROJO} />)}
      <rect x={-300} y={-700} width={600} height={1200} fill="#3a3a3a" opacity={0.55 * dead} /></g>
    <path d={BODY} fill="none" stroke={INK} strokeWidth={14} />
    {[...Array(ov)].map((_, i) => { const a = rnd(i + 500) * 6.283, r = 300 + rnd(i + 600) * 180; return <circle key={'o' + i} cx={Math.cos(a) * r * 0.8} cy={-60 + Math.sin(a) * r * 1.2} r={14 + rnd(i) * 6} fill={ROJO} stroke={INK} strokeWidth={4} />; })}
    {label && <text x={0} y={520} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={64} fill={INK}>{label}</text>}
  </g>);
};

export const Cruz: React.FC<{x: number; y: number; s?: number; k?: number}> = ({x, y, s = 1, k = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s * (0.6 + 0.4 * ease(k))})`} opacity={clamp(k * 3)}>
    <circle r={120} fill="#fff" stroke={INK} strokeWidth={12} />
    <path d="M-30 -80 H30 V-30 H80 V30 H30 V80 H-30 V30 H-80 V-30 H-30 Z" fill={ROJO} stroke={INK} strokeWidth={8} /></g>);

export const Sello: React.FC<{x: number; y: number; txt: string; k: number; col?: string; s?: number; rot?: number}> = ({x, y, txt, k, col = SAB, s = 1, rot = -12}) => {
  if (k <= 0) return null; const z = 1 + 1.2 * (1 - ease(k));
  return (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s * z})`} opacity={clamp(k * 2)}>
    <circle r={150} fill={col} stroke={INK} strokeWidth={14} /><circle r={122} fill="none" stroke={CERA} strokeWidth={8} strokeDasharray="18 12" />
    <text y={24} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={txt.length > 6 ? 60 : 74} fill="#fff">{txt}</text></g>);
};

// ---------- sabana africana (1962) ----------
const Acacia: React.FC<{x: number; y: number; s?: number; col?: string}> = ({x, y, s = 1, col = INK}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} fill={col}>
    <path d="M-12 0 L-8 -160 Q-40 -200 -90 -215 L-84 -225 Q-30 -210 0 -180 Q30 -215 90 -232 L94 -222 Q40 -200 10 -160 L14 0 Z" />
    <ellipse cx={0} cy={-250} rx={210} ry={48} /><ellipse cx={-90} cy={-275} rx={110} ry={36} /><ellipse cx={100} cy={-280} rx={100} ry={34} /></g>);
export const Sabana: React.FC<{t: number; sepia?: number; horizon?: number}> = ({t, sepia = 0, horizon = 1000}) => (<g>
  <defs><linearGradient id="cieloAf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6c25a" /><stop offset="1" stopColor={OCRE} /></linearGradient></defs>
  <rect x={-200} y={-200} width={1480} height={horizon + 200} fill="url(#cieloAf)" />
  <circle cx={780} cy={horizon - 260} r={150} fill="#fff0b8" opacity={0.95} />
  <path d={`M-200 ${horizon} Q100 ${horizon - 120} 380 ${horizon - 40} Q700 ${horizon - 160} 1280 ${horizon - 30} V2200 H-200 Z`} fill="#9a6a2a" opacity={0.6} />
  <rect x={-200} y={horizon} width={1480} height={2200 - horizon} fill="#b6a04a" />
  <Acacia x={170} y={horizon + 10} s={1.1} /><Acacia x={960} y={horizon + 30} s={0.75} />
  {[...Array(30)].map((_, i) => <path key={i} d={`M${rnd(i) * 1080} ${horizon + 40 + rnd(i + 9) * 900} l10 -40 l10 40`} stroke="#7d6a24" strokeWidth={6} fill="none" />)}
  <rect x={-200} y={-200} width={1480} height={2400} fill="#6b4a1a" opacity={0.25 * sepia} style={{mixBlendMode: 'multiply'}} />
</g>);

// ---------- el río ----------
export const WL = 1060;   // línea del agua
export const Rio: React.FC<{t: number; children?: any; front?: any}> = ({t, children, front}) => (<g>
  <Sabana t={t} horizon={760} />
  <path d="M-200 880 Q300 840 560 900 Q820 950 1280 880 V2200 H-200 Z" fill={SAB_D} />
  <rect x={-200} y={WL} width={1480} height={1200} fill="#55704a" />
  <rect x={-200} y={WL} width={1480} height={30} fill="#86a06a" />
  {[...Array(12)].map((_, i) => <path key={i} d={`M${((rnd(i) * 1300 + t * 40 * (0.5 + rnd(i + 4))) % 1400) - 200} ${WL + 60 + rnd(i + 2) * 500} h${60 + rnd(i + 3) * 80}`} stroke="#9fb88a" strokeWidth={7} strokeLinecap="round" opacity={0.6} />)}
  {children}
  <defs><clipPath id="bajoAgua"><rect x={-200} y={WL + 6} width={1480} height={1200} /></clipPath></defs>
  <g clipPath="url(#bajoAgua)"><rect x={-200} y={WL + 6} width={1480} height={1200} fill="#3f5a3a" opacity={0.82} />{front}</g>
</g>);
export const Cabeza: React.FC<{t: number; x: number; y: number; s?: number; gasp?: number}> = ({t, x, y, s = 1, gasp = 0}) => (
  <g transform={`translate(${x},${y + Math.sin(t * 3) * 6}) scale(${s})`}>
    <ellipse cx={0} cy={-70} rx={78} ry={88} fill="#d6a274" stroke={INK} strokeWidth={10} />
    <path d="M-120 -120 Q-110 -100 -80 -104 L80 -104 Q110 -100 120 -120 Q110 -138 80 -136 L-80 -136 Q-110 -138 -120 -120 Z" fill="#e8dcc0" stroke={INK} strokeWidth={9} />
    <path d="M-72 -130 Q-70 -200 0 -205 Q70 -200 72 -130 Z" fill="#e8dcc0" stroke={INK} strokeWidth={9} />
    {[-28, 28].map(px => <circle key={px} cx={px} cy={-74} r={gasp > 0.5 ? 7 : 10} fill={INK} />)}
    <ellipse cx={0} cy={-26} rx={18 + 14 * gasp} ry={10 + 20 * gasp} fill="#3a0d0d" />
    {[...Array(9)].map((_, i) => <circle key={i} cx={(rnd(i) - 0.5) * 130} cy={-120 + rnd(i + 3) * 110} r={7} fill={ROJO} />)}
  </g>);
export const Perro: React.FC<{t: number; x: number; y: number; s?: number; sink?: number}> = ({t, x, y, s = 1, sink = 0}) => (
  <g transform={`translate(${x},${y + 130 * ease(sink) + Math.sin(t * 4) * 5}) scale(${s})`}>
    <ellipse cx={0} cy={-56} rx={70} ry={64} fill="#8a5a2e" stroke={INK} strokeWidth={10} />
    <path d="M-60 -100 Q-110 -80 -96 -10 Q-70 -30 -56 -70 Z M60 -100 Q110 -80 96 -10 Q70 -30 56 -70 Z" fill="#5a3a1a" stroke={INK} strokeWidth={8} />
    <ellipse cx={0} cy={-20} rx={40} ry={28} fill="#c8925a" stroke={INK} strokeWidth={8} />
    <ellipse cx={0} cy={-34} rx={16} ry={11} fill={INK} />
    {[-26, 26].map(px => <circle key={px} cx={px} cy={-70} r={9} fill={INK} />)}
    <path d="M-18 -6 Q0 8 18 -6" stroke={INK} strokeWidth={6} fill="none" />
  </g>);
export const Coco: React.FC<{t: number; x: number; y: number; s?: number; k?: number; dir?: number}> = ({t, x, y, s = 1, k = 1, dir = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s * dir},${s})`} opacity={clamp(k * 2)}>
    <path d="M140 30 L-560 -30 M140 30 L-560 90" stroke="#c8dcb0" strokeWidth={9} strokeLinecap="round" opacity={0.7} />
    <path d="M-520 22 Q-300 -10 -60 12 Q40 -6 120 14 L120 40 L-520 40 Z" fill="#2c3b22" opacity={0.85} />
    {[...Array(9)].map((_, i) => <path key={i} d={`M${-480 + i * 55} 22 l18 -30 l18 30`} fill="#3d5230" stroke="#c8dcb0" strokeWidth={5} />)}
    <ellipse cx={40} cy={4} rx={36} ry={22} fill="#33452a" stroke={INK} strokeWidth={6} /><ellipse cx={95} cy={8} rx={30} ry={18} fill="#33452a" stroke={INK} strokeWidth={6} />
    <ellipse cx={40} cy={0} rx={13} ry={9} fill="#e8d23a" /><rect x={37} y={-7} width={6} height={15} fill={INK} />
    <ellipse cx={95} cy={4} rx={11} ry={8} fill="#e8d23a" /><rect x={92} y={-2} width={5} height={13} fill={INK} />
    <circle cx={200} cy={14} r={7} fill={INK} /><circle cx={222} cy={14} r={7} fill={INK} />
    <path d="M150 20 Q190 6 240 20" stroke="#2c3b22" strokeWidth={14} fill="none" />
  </g>);
export const Ondas: React.FC<{t: number; x: number; y: number; t0: number; n?: number; s?: number}> = ({t, x, y, t0, n = 3, s = 1}) => {
  if (t < t0) return null;
  return (<g>{[...Array(n)].map((_, i) => { const k = ((t - t0) * 0.8 + i / n) % 1; return <ellipse key={i} cx={x} cy={y} rx={(40 + 260 * k) * s} ry={(10 + 60 * k) * s} fill="none" stroke="#c8dcb0" strokeWidth={8} opacity={1 - k} />; })}</g>);
};
export const Burbujas: React.FC<{t: number; x: number; y: number; k: number}> = ({t, x, y, k}) => (<g opacity={clamp(k * 3) * (1 - clamp((k - 0.8) * 5))}>
  {[...Array(10)].map((_, i) => { const ph = (t * 1.6 + rnd(i)) % 1; return <circle key={i} cx={x + (rnd(i + 3) - 0.5) * 120 + Math.sin(t * 6 + i) * 8} cy={y - ph * 90} r={8 + rnd(i + 8) * 10} fill="none" stroke="#e2f0d0" strokeWidth={5} opacity={1 - ph} />; })}</g>);

// ---------- el camino recto con la regla de 400 m ----------
export const Charco: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => (<g transform={`translate(${x},${y})`}>
  <ellipse rx={170} ry={50} fill="#5aa0b0" stroke={INK} strokeWidth={10} /><ellipse cx={-40} cy={-10} rx={60} ry={12} fill="#a8e0ea" />
  {k > 0 && <path d="M-90 -90 L90 60 M90 -90 L-90 60" stroke={ROJO} strokeWidth={30 * ease(k)} strokeLinecap="round" />}</g>);
export const Corredor: React.FC<{t: number; x: number; y: number; s?: number; run?: number}> = ({t, x, y, s = 1, run = 1}) => {
  const ph = t * 13 * run, a = Math.sin(ph) * 38 * run, b = Math.sin(ph + Math.PI) * 38 * run, bob = -Math.abs(Math.sin(ph)) * 18 * run;
  const leg = (ang: number, col: string) => (<g transform={`rotate(${ang})`}><rect x={-22} y={0} width={44} height={200} rx={20} fill={col} stroke={INK} strokeWidth={9} /><path d="M-22 190 H52 Q62 216 30 220 H-26 Z" fill="#6b3a12" stroke={INK} strokeWidth={8} /></g>);
  return (<g transform={`translate(${x},${y + bob}) scale(${s})`}>
    <g transform="translate(0,-210)">{leg(b, '#4b5a22')}</g>
    <g transform="translate(-10,-420) rotate(14)"><rect x={-70} y={-10} width={140} height={230} rx={40} fill="#c9a86a" stroke={INK} strokeWidth={10} /></g>
    <g transform="translate(0,-210)">{leg(a, '#5f6f2e')}</g>
    <g transform={`translate(10,-400) rotate(${-a * 1.4})`}><rect x={-20} y={0} width={40} height={170} rx={20} fill="#a3854a" stroke={INK} strokeWidth={8} /><circle cx={0} cy={172} r={26} fill="#b97a4f" stroke={INK} strokeWidth={8} /></g>
    <g transform="translate(40,-500)"><ellipse rx={70} ry={78} fill="#b97a4f" stroke={INK} strokeWidth={10} />
      <circle cx={34} cy={-8} r={24} fill="#fff" stroke="#6b3a12" strokeWidth={9} /><circle cx={40} cy={-8} r={8} fill={INK} />
      <ellipse cx={46} cy={36} rx={14} ry={18} fill="#3a0d0d" />
      <path d="M-96 -40 Q-90 -26 -60 -30 L80 -30 Q110 -26 116 -44 Q100 -58 80 -56 L-60 -56 Q-90 -58 -96 -40 Z" fill="#5f6f2e" stroke={INK} strokeWidth={8} />
      <path d="M-62 -52 Q-56 -116 10 -120 Q72 -114 78 -52 Z" fill="#5f6f2e" stroke={INK} strokeWidth={8} /></g>
  </g>);
};
export const Camino: React.FC<{t: number; pos: number; k400?: number}> = ({t, pos, k400 = 0}) => (<g>
  <Sabana t={t} horizon={900} />
  <path d="M-200 1120 L1280 1120 L1280 1330 L-200 1330 Z" fill="#c98f4a" stroke={INK} strokeWidth={10} />
  {[...Array(14)].map((_, i) => <ellipse key={i} cx={((i * 110 - pos * 900) % 1540 + 1540) % 1540 - 200} cy={1220 + rnd(i) * 70} rx={18} ry={7} fill="#a8723a" />)}
  {/* regla 0 → 400 m */}
  <rect x={90} y={1360} width={820} height={36} rx={18} fill={CERA} stroke={INK} strokeWidth={8} />
  <rect x={90} y={1360} width={820 * clamp(pos)} height={36} rx={18} fill={MIEL} stroke={INK} strokeWidth={8} />
  {[0, 100, 200, 300, 400].map((m, i) => <g key={m}><path d={`M${90 + i * 205} 1350 v56`} stroke={INK} strokeWidth={8} />
    <text x={90 + i * 205} y={1340} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={i === 4 ? 44 * (1 + 0.4 * ease(k400)) : 36} fill={i === 4 && k400 > 0 ? ROJO : INK}>{m} m</text></g>)}
</g>);
