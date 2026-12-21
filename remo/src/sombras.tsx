// Kit «sombras» (21-dic, para el 23-dic; DATOS DE MIEDO «3 monstruos de Navidad de verdad»): TEATRO DE SOMBRAS.
// Pantalla de papel iluminada por detrás con velas (textura de papel + luz que titila), marco de madera con cortinas,
// siluetas negras recortadas con agujeros por donde pasa la luz (ojos, ventanas, patrones del saco).
// Piezas: Teatro (marco + pantalla con tinte), Papel (número del conteo recortado en papel), Aurora, Nieve, Pueblo (techos con ventanas),
// Ventana (ventana iluminada con niño adentro: `saco` estrenado con patrón, `plato`, `off`), GatoNav (el gato de Navidad gigante: `rise`, `eyes`, `look`, `paw`),
// MariLwyd (calavera de caballo en palo con sábana y cintas: `jaw` 0–1), Cantor (silueta con farol y sombrero), Notas, Cabana (casa de piedra galesa con `door` 0–1),
// Montes (Alpes), Perchta (encorvada, nariz larga, pañoleta, escoba: `sweep`), Polvo, Trapo (muñeco de trapo: `open` 0–1 la costura, `paja`, `piedras`),
// Nino (niño colombiano de perfil estrenando: `turn`), Espejo, Pesebre.
import React from 'react';
import {clamp, ease} from './kit';
export const INK = '#120b08';
const F = 'Montserrat';
export const rnd = (i: number) => { const x = Math.sin(i * 71.7 + 13.3) * 43758.5453; return x - Math.floor(x); };
export const lerp = (a: number, b: number, k: number) => a + (b - a) * clamp(k);
export type Tinte = 'ambar' | 'vino' | 'hielo' | 'casa';
const TINTS: Record<Tinte, [string, string, string]> = {
  ambar: ['#fff1c4', '#ffc067', '#9a4f17'],
  vino: ['#ffd9c7', '#e9776a', '#5e1220'],
  hielo: ['#f2fcff', '#9fd6ee', '#1f4a78'],
  casa: ['#fff0d8', '#ffab7a', '#8a3324'],
};

// ---------- marco del teatro + pantalla de papel ----------
// la pantalla va de x 70–1010, y 150–1760; el resto es madera y cortinas
export const SX0 = 70, SX1 = 1010, SY0 = 150, SY1 = 1760;
export const Pantalla: React.FC<{t: number; tint: Tinte; cx?: number; cy?: number}> = ({t, tint, cx = 540, cy = 760}) => {
  const [a, b, c] = TINTS[tint]; const fl = 0.86 + 0.06 * Math.sin(t * 11.3) + 0.04 * Math.sin(t * 27.1 + 1) + 0.03 * Math.sin(t * 5.2);
  const id = `pa-${tint}`;
  return (<g>
    <defs>
      <radialGradient id={id} cx={cx / 1080} cy={cy / 1920} r="0.75"><stop offset="0" stopColor={a} /><stop offset="0.45" stopColor={b} /><stop offset="1" stopColor={c} /></radialGradient>
      <filter id="papelTex" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.9" numOctaves="2" seed="7" /><feColorMatrix values="0 0 0 0 0.25  0 0 0 0 0.16  0 0 0 0 0.08  0 0 0 0.55 0" /></filter>
      <filter id="papelTex2" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="3" seed="3" /><feColorMatrix values="0 0 0 0 0.2  0 0 0 0 0.12  0 0 0 0 0.05  0 0 0 0.35 0" /></filter>
    </defs>
    <rect x={-200} y={-200} width={1480} height={2320} fill={c} />
    <rect x={-200} y={-200} width={1480} height={2320} fill={`url(#${id})`} opacity={fl} />
  </g>);
};
// textura y marco ENCIMA de las siluetas (la textura del papel también se ve sobre la sombra)
export const Marco: React.FC<{t: number}> = ({t}) => (<g>
  <rect x={SX0} y={SY0} width={SX1 - SX0} height={SY1 - SY0} filter="url(#papelTex)" opacity={0.55} />
  <rect x={SX0} y={SY0} width={SX1 - SX0} height={SY1 - SY0} filter="url(#papelTex2)" opacity={0.6} />
  {/* madera */}
  <path fillRule="evenodd" d={`M-20 -20 H1100 V1940 H-20 Z M${SX0} ${SY0} V${SY1} H${SX1} V${SY0} Z`} fill="#4a2512" />
  <path fillRule="evenodd" d={`M${SX0 - 26} ${SY0 - 26} H${SX1 + 26} V${SY1 + 26} H${SX0 - 26} Z M${SX0} ${SY0} V${SY1} H${SX1} V${SY0} Z`} fill="#7a4220" />
  {[...Array(9)].map((_, i) => <path key={i} d={`M-20 ${1800 + i * 14} H1100`} stroke="#3a1c0c" strokeWidth={3} opacity={0.6} />)}
  {/* cortinas recogidas */}
  {[0, 1].map(s => { const sg = s ? -1 : 1, x0 = s ? 1100 : -20; const sw = Math.sin(t * 0.9 + s) * 6;
    return <g key={s}><path d={`M${x0} -20 L${x0 + sg * 175} -20 Q${x0 + sg * (110 + sw)} 380 ${x0 + sg * 66} 760 Q${x0 + sg * 40} 1100 ${x0 + sg * 60} 1960 L${x0} 1960 Z`} fill="#8e1420" />
      {[0, 1, 2, 3].map(k => <path key={k} d={`M${x0 + sg * (30 + k * 36)} -20 Q${x0 + sg * (30 + k * 30 + sw)} 400 ${x0 + sg * (20 + k * 12)} 760`} stroke="#5c0a12" strokeWidth={10} fill="none" opacity={0.7} />)}
      <path d={`M${x0 + sg * 30} 740 q${sg * 50} 30 ${sg * 90} 0`} stroke="#e0b04a" strokeWidth={14} fill="none" strokeLinecap="round" /></g>; })}
  {/* bambalina de arriba con flecos */}
  <path d={`M-20 -20 H1100 V110 ${[...Array(12)].map((_, i) => `Q${1100 - i * 93.3 - 46} 190 ${1100 - (i + 1) * 93.3} 110`).join(' ')} Z`} fill="#a3182a" />
  <path d={`M-20 100 ${[...Array(12)].map((_, i) => `Q${i * 93.3 + 46 - 20} 180 ${(i + 1) * 93.3 - 20} 100`).join(' ')}`} stroke="#e0b04a" strokeWidth={9} fill="none" />
  {/* velitas al pie (las que iluminan la pantalla, vistas por delante como bultos) */}
</g>);

// número del conteo recortado en papel
export const Papel: React.FC<{t: number; t0: number; txt: string; x?: number; y?: number; rot?: number; fs?: number; sub?: string}> = ({t, t0, txt, x = 540, y = 300, rot = -4, fs = 210, sub}) => {
  const a = ease((t - t0) / 0.22); if (a <= 0) return null; const p = 1 + 0.25 * Math.max(0, 1 - (t - t0) / 0.3);
  return (<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot + (1 - a) * 12}deg) scale(${p * a})`, opacity: a}}>
    <div style={{background: '#f6ead2', padding: '6px 46px 2px', clipPath: 'polygon(2% 6%, 30% 0%, 62% 4%, 98% 1%, 100% 52%, 97% 96%, 66% 100%, 34% 95%, 3% 100%, 0% 48%)',
      boxShadow: '0 0 0 #000', fontFamily: F, fontWeight: 900, fontSize: fs, color: INK, lineHeight: 1, letterSpacing: -6, filter: 'drop-shadow(10px 14px 0 rgba(0,0,0,.45))'}}>{txt}</div>
    {sub && <div style={{marginTop: 18, textAlign: 'center', fontFamily: F, fontWeight: 900, fontSize: 64, color: '#f6ead2', WebkitTextStroke: `12px ${INK}`, paintOrder: 'stroke fill', whiteSpace: 'nowrap'}}>{sub}</div>}
  </div>);
};

// ---------- cielo ----------
export const Aurora: React.FC<{t: number; o?: number}> = ({t, o = 1}) => (<g opacity={o}>
  <defs><linearGradient id="aur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5dffb0" stopOpacity="0" /><stop offset="0.5" stopColor="#5dffb0" stopOpacity="0.55" /><stop offset="1" stopColor="#7dd7ff" stopOpacity="0" /></linearGradient></defs>
  {[0, 1, 2].map(i => { const y0 = 330 + i * 120; const d = [...Array(9)].map((_, k) => `${k * 150 - 50} ${y0 + Math.sin(t * 0.7 + k * 0.9 + i * 2) * 60}`);
    return <path key={i} d={`M${d.join(' L')} L1150 ${y0 + 260} L-50 ${y0 + 260} Z`} fill="url(#aur)" opacity={0.6 - i * 0.12} style={{mixBlendMode: 'screen'}} />; })}
</g>);
export const Nieve: React.FC<{t: number; n?: number; o?: number}> = ({t, n = 46, o = 0.55}) => (<g fill={INK} opacity={o}>{[...Array(n)].map((_, i) => {
  const y = ((rnd(i) * 1700 + t * (60 + rnd(i + 4) * 50)) % 1650) + 150; const x = 80 + rnd(i + 9) * 920 + Math.sin(t + i) * 16;
  return <circle key={i} cx={x} cy={y} r={3 + rnd(i + 2) * 5} />; })}</g>);
export const Luna: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 90}) => (<g><circle cx={x} cy={y} r={r * 1.8} fill="#fff" opacity={0.16} /><circle cx={x} cy={y} r={r} fill="#fffbe9" opacity={0.75} /></g>);

// ---------- pueblo: techos con ventanas encendidas ----------
type Casa = {x: number; w: number; h: number; roof: number; win?: [number, number][]};
export const casas: Casa[] = [
  {x: 60, w: 210, h: 260, roof: 120, win: [[150, 1180]]},
  {x: 270, w: 180, h: 330, roof: 150, win: [[340, 1120], [395, 1210]]},
  {x: 450, w: 240, h: 230, roof: 110, win: [[560, 1220]]},
  {x: 690, w: 170, h: 300, roof: 140, win: [[760, 1150]]},
  {x: 860, w: 220, h: 250, roof: 120, win: [[940, 1190]]},
];
export const Pueblo: React.FC<{t: number; base?: number; lit?: number; skip?: number[]; far?: boolean}> = ({t, base = 1400, lit = 1, skip = [], far = false}) => (<g>
  {far && <path d={`M60 ${base - 230} ${[...Array(10)].map((_, i) => `L${80 + i * 100} ${base - 270 - rnd(i + 30) * 90} L${130 + i * 100} ${base - 230}`).join(' ')} V${base} H60 Z`} fill={INK} opacity={0.35} />}
  {casas.map((c, i) => { const y0 = base - c.h; return (<g key={i}>
    <path d={`M${c.x} ${base} V${y0} L${c.x + c.w / 2} ${y0 - c.roof} L${c.x + c.w} ${y0} V${base} Z`} fill={INK} />
    <rect x={c.x + c.w * 0.68} y={y0 - c.roof * 0.75} width={26} height={c.roof * 0.6} fill={INK} />
    {(c.win || []).map(([wx, wy], j) => skip.includes(i * 10 + j) ? null : <rect key={j} x={wx - 26} y={wy - (1400 - base) - 32} width={52} height={64} fill="#ffe28a" opacity={lit * (0.85 + 0.1 * Math.sin(t * 7 + i + j))} />)}
  </g>); })}
  <rect x={-20} y={base - 2} width={1120} height={600} fill={INK} />
</g>);

// ventana grande iluminada con un niño adentro (el gato mira por aquí)
export const Ventana: React.FC<{t: number; x: number; y: number; s?: number; saco?: boolean; plato?: number; off?: number; kid?: number; glow?: string}> = ({t, x, y, s = 1, saco = false, plato = 0, off = 0, kid = 1, glow = '#ffe08a'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-150} y={-180} width={300} height={360} fill={INK} />
    <rect x={-120} y={-150} width={240} height={300} fill={glow} opacity={(1 - off) * (0.92 + 0.05 * Math.sin(t * 9))} />
    {off > 0 && <rect x={-120} y={-150} width={240} height={300} fill={INK} opacity={off * 0.92} />}
    {kid > 0 && <g opacity={kid} transform={plato > 0 ? 'translate(50,22) scale(0.85)' : undefined}>
      {/* niño de frente: cabeza, pelo, hombros */}
      <ellipse cx={0} cy={0} rx={44} ry={50} fill={INK} /><path d="M-46 -10 Q-40 -66 0 -62 Q44 -66 46 -12 Q30 -40 0 -38 Q-28 -40 -46 -10 Z" fill={INK} />
      <path d="M-100 150 Q-96 64 -40 48 L40 48 Q96 64 100 150 Z" fill={INK} />
      {saco && <g fill={glow}>{[...Array(7)].map((_, k) => <path key={k} d={`M${-78 + k * 26} 92 l13 -18 l13 18 l-13 18 Z`} />)}{[...Array(6)].map((_, k) => <circle key={'c' + k} cx={-65 + k * 26} cy={128} r={5} />)}</g>}
      {saco && <g transform={`translate(70,-70) scale(${0.8 + 0.25 * Math.sin(t * 6)})`}><path d="M0 -26 L7 -7 L26 0 L7 7 L0 26 L-7 7 L-26 0 L-7 -7 Z" fill="#fffbe0" /></g>}
    </g>}
    <path d="M-120 150 V118 H120 V150 Z" fill={INK} opacity={plato > 0 || saco ? 1 : 0} />
    {plato > 0 && <g opacity={plato}><ellipse cx={-70} cy={112} rx={44} ry={10} fill={INK} /><path d="M-104 108 Q-70 60 -36 108 Z" fill={INK} /><ellipse cx={-70} cy={84} rx={22} ry={7} fill="#ff8a2a" opacity={0.85} />
      {[0, 1, 2].map(k => <path key={k} d={`M${-86 + k * 16} ${70 - ((t * 30 + k * 10) % 30)} q8 -10 0 -20`} stroke={INK} strokeWidth={4} fill="none" opacity={0.6} />)}</g>}
    <path d="M0 -150 V150 M-120 0 H120" stroke={INK} strokeWidth={14} />
  </g>);

// ---------- el gato de Navidad (Jólakötturinn) ----------
// (x,y) = centro de la cabeza; rise 0 = escondido 1 = asomado; look = pupilas -1..1; paw = 0..1 pata que entra
export const GatoNav: React.FC<{t: number; x: number; y: number; s?: number; eyes?: number; look?: number; blink?: number; paw?: number; px?: number; py?: number}> = ({t, x, y, s = 1, eyes = 1, look = 0, blink = 0, paw = 0, px = 0, py = 0}) => {
  const br = Math.sin(t * 1.6) * 6; const ear = Math.sin(t * 0.8) * 3;
  const fur = (cx: number, cy: number, r: number, n: number, a0: number, a1: number) => [...Array(n)].map((_, i) => { const a = a0 + (a1 - a0) * i / (n - 1); return `L${cx + Math.cos(a) * r * (i % 2 ? 1.1 : 0.98)} ${cy + Math.sin(a) * r * (i % 2 ? 1.1 : 0.98)}`; }).join(' ');
  return (<g transform={`translate(${x},${y + br}) scale(${s})`}>
    {/* hombros y lomo peludo */}
    <path d={`M-560 520 Q-520 220 -300 160 ${fur(0, 260, 330, 21, Math.PI * 1.08, Math.PI * 1.92)} Q520 220 560 520 Z`} fill={INK} />
    {/* cabeza */}
    <path d={`M-250 60 Q-268 -40 -230 -120 L-250 -330 L-110 -205 Q0 -235 110 -205 L250 -330 L230 -120 Q268 -40 250 60 ${fur(0, 60, 250, 13, 0, Math.PI)} Z`} fill={INK} transform={`rotate(${ear * 0.3})`} />
    {/* orejas: hueco interno */}
    <path d="M-205 -250 L-205 -150 L-140 -195 Z" fill="#000" opacity={0.5} /><path d="M205 -250 L205 -150 L140 -195 Z" fill="#000" opacity={0.5} />
    {/* bigotes: hilos */}
    {[-1, 1].map(sg => [0, 1, 2].map(k => <path key={sg + '' + k} d={`M${sg * 120} ${40 + k * 22} Q${sg * 260} ${20 + k * 34} ${sg * 400} ${10 + k * 52}`} stroke={INK} strokeWidth={5} fill="none" />))}
    {/* ojos: almendras amarillas con pupila de rendija */}
    {eyes > 0 && [-1, 1].map(sg => { const ex = sg * 105, ey = -60; const op = clamp(1 - blink);
      return <g key={sg} opacity={eyes}>
        <ellipse cx={ex} cy={ey} rx={110} ry={80} fill="#ffd21f" opacity={0.25} />
        <path d={`M${ex - 70} ${ey} Q${ex} ${ey - 56 * op} ${ex + 70} ${ey} Q${ex} ${ey + 56 * op} ${ex - 70} ${ey} Z`} fill="#ffd21f" />
        <ellipse cx={ex + look * 26} cy={ey} rx={9} ry={44 * op} fill={INK} />
        <circle cx={ex + look * 26 - 14} cy={ey - 16 * op} r={7 * op} fill="#fffbe0" /></g>; })}
    {/* nariz y boca (hueco fino) */}
    <path d="M-22 40 L22 40 L0 64 Z" fill="#000" /><path d="M0 64 Q-30 96 -60 82 M0 64 Q30 96 60 82" stroke="#2a1a10" strokeWidth={6} fill="none" />
    {/* pata que entra */}
    {paw > 0 && <g transform={`translate(${px},${py})`}><path d={`M${-420 + paw * 260} 460 Q${-300 + paw * 220} ${260 - paw * 160} ${-80 + paw * 200} ${220 - paw * 210} Q${-20 + paw * 200} ${190 - paw * 210} ${-10 + paw * 200} ${260 - paw * 200} Q${-120 + paw * 220} ${380 - paw * 120} ${-260 + paw * 260} 520 Z`} fill={INK} />
      {[0, 1, 2, 3].map(k => <path key={k} d={`M${-40 + paw * 200 + k * 14} ${220 - paw * 210 + k * 8} l${18 + k * 2} -26`} stroke={INK} strokeWidth={7} strokeLinecap="round" />)}</g>}
  </g>);
};

// ---------- Mari Lwyd: calavera de caballo en un palo, sábana y cintas ----------
// (x,y) = punta del palo en el piso; jaw 0 cerrada 1 abierta; walk = balanceo
export const MariLwyd: React.FC<{t: number; x: number; y: number; s?: number; jaw?: number; walk?: number; look?: number}> = ({t, x, y, s = 1, jaw = 0, walk = 0, look = 0}) => {
  const sw = Math.sin(t * 6) * 4 * walk; const bob = -Math.abs(Math.sin(t * 6)) * 12 * walk;
  return (<g transform={`translate(${x},${y + bob}) scale(${s})`}>
    {/* sábana que tapa al que la carga (con dos pies que asoman) */}
    <path d={`M-150 0 Q-170 -260 -110 -420 Q-60 -560 20 -590 Q120 -560 150 -420 Q190 -250 170 0 Q120 -20 80 6 Q30 -20 -20 6 Q-80 -20 -150 0 Z`} fill={INK} />
    <ellipse cx={-50} cy={6} rx={40} ry={14} fill={INK} /><ellipse cx={70} cy={6} rx={40} ry={14} fill={INK} />
    {/* cintas de celofán de colores que cuelgan del cuello */}
    {[['#e0303a', -40], ['#2fbf71', 0], ['#f2c230', 40], ['#3a7bd5', 80], ['#e0303a', 120]].map(([c, dx], i) => <path key={i} d={`M${(dx as number) - 40} -560 q${12 + Math.sin(t * 5 + i) * 18} 120 ${-6 + Math.sin(t * 4 + i * 2) * 26} 260`} stroke={c as string} strokeWidth={16} fill="none" opacity={0.7} strokeLinecap="round" />)}
    {/* calavera: cráneo largo inclinado hacia la izquierda; la mandíbula gira en (40,-620) */}
    <g transform={`translate(0,-600) rotate(${sw + look * 6})`}>
      <path d="M90 -60 Q60 -150 -40 -140 Q-150 -128 -260 -60 Q-330 -26 -340 10 Q-330 40 -280 40 L-120 30 Q-20 40 60 40 Q120 20 90 -60 Z" fill={INK} />
      {/* orejas de tela */}
      <path d="M40 -120 L70 -220 L95 -100 Z" fill={INK} /><path d="M0 -130 L10 -230 L45 -120 Z" fill={INK} />
      {/* cuenca con ojo de botella de vidrio verde */}
      <ellipse cx={-30} cy={-70} rx={34} ry={26} fill="#9dff9a" opacity={0.85} /><circle cx={-24} cy={-72} r={9} fill={INK} />
      <path d="M-300 -8 l18 -10 M-260 -14 l20 -8" stroke="#ffe8a0" strokeWidth={6} opacity={0.7} />
      {/* dientes de arriba (agujeros) */}
      {[...Array(6)].map((_, k) => <rect key={k} x={-300 + k * 36} y={26} width={20} height={14} fill="#ffe8a0" opacity={0.75} />)}
      {/* mandíbula de abajo */}
      <g transform={`rotate(${-jaw * 26} 40 30)`}>
        <path d="M60 40 Q0 110 -120 100 Q-250 90 -320 50 Q-300 36 -280 40 L-120 44 Q-20 50 60 40 Z" fill={INK} />
        {[...Array(6)].map((_, k) => <rect key={k} x={-296 + k * 36} y={44} width={20} height={12} fill="#ffe8a0" opacity={0.75} />)}
      </g>
      {/* rosetas y cascabeles */}
      <circle cx={30} cy={-40} r={22} fill="#e0303a" opacity={0.75} /><circle cx={-140} cy={-112} r={16} fill="#f2c230" opacity={0.75} />
    </g>
  </g>);
};
// cantor: silueta con sombrero y farol; sing = boca abierta (cabeza para atrás)
export const Cantor: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; sing?: number; seed?: number}> = ({t, x, y, s = 1, flip = false, sing = 0, seed = 0}) => {
  const b = Math.sin(t * 3 + seed) * 4; const tilt = -sing * 10;
  return (<g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
    <path d="M-60 0 L-50 -170 Q-56 -300 0 -320 Q56 -300 50 -170 L60 0 Z" fill={INK} />
    <g transform={`translate(0,${-340 + b}) rotate(${tilt})`}><circle r={44} fill={INK} /><path d="M-70 -24 H70 V-34 H40 V-100 H-40 V-34 H-70 Z" fill={INK} />
      {sing > 0.1 && <ellipse cx={40} cy={14} rx={9} ry={12 * sing} fill="#ffe8a0" opacity={0.85} />}</g>
    {/* brazo con farol */}
    <path d="M40 -260 Q110 -220 120 -150" stroke={INK} strokeWidth={26} fill="none" strokeLinecap="round" />
    <g transform={`translate(122,${-120 + Math.sin(t * 2 + seed) * 6}) rotate(${Math.sin(t * 2 + seed) * 6})`}><rect x={-26} y={-30} width={52} height={70} fill={INK} /><rect x={-16} y={-18} width={32} height={46} fill="#fff3b0" opacity={0.9} /><path d="M-18 -30 L0 -50 L18 -30" fill={INK} /></g>
  </g>);
};
export const Notas: React.FC<{t: number; t0: number; x: number; y: number; dir?: number; n?: number; d?: number}> = ({t, t0, x, y, dir = 1, n = 5, d = 1.6}) => (<g fill={INK}>{[...Array(n)].map((_, i) => {
  const k = (t - t0 - i * 0.22) / d; if (k < 0 || k > 1) return null; const o = Math.sin(k * Math.PI);
  return <g key={i} opacity={o} transform={`translate(${x + dir * k * 260 + Math.sin(k * 9 + i) * 26},${y - k * 300}) rotate(${Math.sin(k * 6 + i) * 18}) scale(${0.9 + (i % 2) * 0.3})`}>
    <ellipse cx={0} cy={0} rx={22} ry={16} transform="rotate(-20)" /><rect x={16} y={-80} width={8} height={80} />{i % 2 ? <path d="M24 -80 q30 10 30 40 q-8 -20 -30 -22 Z" /> : <><ellipse cx={60} cy={-10} rx={22} ry={16} transform="rotate(-20 60 -10)" /><rect x={76} y={-90} width={8} height={80} /><rect x={20} y={-90} width={64} height={12} /></>}</g>; })}</g>);
// cabaña galesa de piedra con puerta que se abre
export const Cabana: React.FC<{t: number; x: number; y: number; s?: number; door?: number}> = ({t, x, y, s = 1, door = 0}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-330 0 V-420 L-360 -420 L0 -720 L360 -420 L330 -420 V0 Z" fill={INK} />
  <rect x={150} y={-780} width={70} height={200} fill={INK} />
  {/* humo de la chimenea */}
  {[0, 1, 2].map(k => { const q = ((t * 0.35 + k / 3) % 1); return <circle key={k} cx={185 + Math.sin(q * 6) * 30} cy={-800 - q * 260} r={20 + q * 40} fill={INK} opacity={0.4 * (1 - q)} />; })}
  {/* ventana con corona */}
  <rect x={130} y={-330} width={130} height={140} fill="#ffe08a" opacity={0.9} /><path d="M195 -330 V-190 M130 -260 H260" stroke={INK} strokeWidth={12} />
  <circle cx={195} cy={-260} r={40} fill="none" stroke={INK} strokeWidth={14} strokeDasharray="10 6" />
  {/* puerta: hueco de luz + hoja que gira hacia adentro */}
  <rect x={-200} y={-330} width={170} height={330} fill="#fff4c0" opacity={door > 0 ? 0.95 : 0} />
  <path d={`M-200 0 V-330 H${-200 + 170 * (1 - door * 0.85)} V0 Z`} fill={INK} />
  <circle cx={-200 + 170 * (1 - door * 0.85) - 22} cy={-160} r={9} fill="#ffe08a" opacity={0.7 * (1 - door)} />
</g>);

// ---------- Alpes y Frau Perchta ----------
export const Montes: React.FC<{y?: number; o?: number}> = ({y = 1150, o = 0.5}) => (<g>
  <path d={`M-20 ${y} L120 ${y - 300} L210 ${y - 200} L360 ${y - 520} L480 ${y - 300} L560 ${y - 380} L700 ${y - 160} L830 ${y - 460} L960 ${y - 220} L1100 ${y - 330} V${y + 400} H-20 Z`} fill={INK} opacity={o} />
  <path d={`M330 ${y - 470} L360 ${y - 520} L392 ${y - 466} L372 ${y - 480} L360 ${y - 462} L346 ${y - 482} Z M800 ${y - 412} L830 ${y - 460} L862 ${y - 410} L840 ${y - 424} L828 ${y - 404} Z`} fill="#fff" opacity={0.5} />
</g>);
export const Abetos: React.FC<{y: number; n?: number; o?: number; seed?: number}> = ({y, n = 7, o = 1, seed = 0}) => (<g fill={INK} opacity={o}>{[...Array(n)].map((_, i) => { const x = 90 + (i + rnd(i + seed) * 0.6) * (900 / n); const h = 160 + rnd(i + seed + 5) * 120;
  return <path key={i} d={`M${x} ${y - h} L${x + h * 0.3} ${y - h * 0.55} L${x + h * 0.16} ${y - h * 0.55} L${x + h * 0.4} ${y - h * 0.15} L${x + h * 0.08} ${y - h * 0.15} L${x + h * 0.08} ${y} L${x - h * 0.08} ${y} L${x - h * 0.08} ${y - h * 0.15} L${x - h * 0.4} ${y - h * 0.15} L${x - h * 0.16} ${y - h * 0.55} L${x - h * 0.3} ${y - h * 0.55} Z`} />; })}</g>);
// Perchta de perfil mirando a la derecha; (x,y) = pies; sweep -1..1 la escoba barre; lean = se agacha a mirar
export const Perchta: React.FC<{t: number; x: number; y: number; s?: number; sweep?: number; lean?: number; walk?: number; scissors?: number}> = ({t, x, y, s = 1, sweep = 0, lean = 0, walk = 0, scissors = 0}) => {
  const bob = -Math.abs(Math.sin(t * 4.5)) * 10 * walk;
  return (<g transform={`translate(${x},${y + bob}) scale(${s})`}>
    {/* falda larga con remiendos */}
    <path d="M-150 0 Q-130 -200 -70 -330 L70 -330 Q140 -160 160 0 Q100 -18 40 4 Q-40 -16 -150 0 Z" fill={INK} />
    <g transform={`rotate(${18 + lean * 14} 0 -330)`}>
      {/* torso encorvado con joroba y chal */}
      <path d="M-80 -330 Q-140 -470 -60 -580 Q20 -640 90 -590 Q130 -520 80 -330 Z" fill={INK} />
      <path d="M-100 -520 Q-20 -470 110 -540 L90 -470 Q0 -420 -110 -470 Z" fill={INK} />
      {/* flecos del chal */}
      {[...Array(8)].map((_, k) => <path key={k} d={`M${-100 + k * 26} ${-470 + Math.abs(k - 4) * 4} l${Math.sin(t * 3 + k) * 6} 40`} stroke={INK} strokeWidth={5} />)}
      {/* cabeza con pañoleta y nariz larga ganchuda */}
      <g transform={`translate(70,-640) rotate(${10 + lean * 10})`}>
        <path d="M-80 30 Q-100 -70 -10 -96 Q70 -104 92 -30 L170 -6 Q190 4 178 16 Q150 18 120 14 Q120 50 96 60 L100 84 L70 74 Q20 90 -40 70 Z" fill={INK} />
        <path d="M-80 30 Q-130 70 -150 140 L-60 80 Z" fill={INK} />
        <circle cx={46} cy={-26} r={9} fill="#ffe8a0" opacity={0.9} />
        <path d="M178 16 q12 18 4 36" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      </g>
      {/* brazo con la escoba */}
      <path d="M40 -520 Q120 -440 150 -340" stroke={INK} strokeWidth={30} fill="none" strokeLinecap="round" />
      {scissors > 0 ? <g transform={`translate(160,-330) rotate(${-30 + Math.sin(t * 14) * 12 * scissors})`} opacity={scissors}>
        <path d="M0 0 L160 -20 L10 14 Z M0 0 L160 20 L10 -14 Z" fill={INK} /><circle cx={-20} cy={-16} r={18} fill="none" stroke={INK} strokeWidth={9} /><circle cx={-20} cy={16} r={18} fill="none" stroke={INK} strokeWidth={9} /></g>
        : <g transform={`translate(150,-340) rotate(${-8 + sweep * 16 - (18 + lean * 14)})`}>
          <rect x={-8} y={-60} width={16} height={430} fill={INK} />
          <path d="M-60 360 L60 360 L110 470 L-110 470 Z" fill={INK} />
          {[...Array(11)].map((_, k) => <path key={k} d={`M${-100 + k * 20} 470 l${(k - 5) * 3} 34`} stroke={INK} strokeWidth={6} />)}</g>}
    </g>
  </g>);
};
// nubecitas de polvo que levanta la escoba
export const Polvo: React.FC<{t: number; t0: number; x: number; y: number; n?: number}> = ({t, t0, x, y, n = 7}) => { const k = (t - t0) / 1.1; if (k < 0 || k > 1) return null;
  return <g fill={INK}>{[...Array(n)].map((_, i) => { const a = -Math.PI * (0.15 + 0.7 * rnd(i + t0 * 10)); const r = 40 + k * (120 + rnd(i) * 140);
    return <circle key={i} cx={x + Math.cos(a) * r} cy={y + Math.sin(a) * r * 0.6} r={14 + k * 34} opacity={0.42 * (1 - k)} />; })}</g>; };
// casa alpina por dentro: piso, mesa, rueca
export const CasaAlpina: React.FC<{t: number}> = ({t}) => (<g>
  <path d="M-20 1300 H1100 V1800 H-20 Z" fill={INK} />
  {/* ventana de cruz con nieve */}
  <rect x={640} y={480} width={240} height={300} fill={INK} /><rect x={664} y={504} width={192} height={252} fill="#fff" opacity={0.25} /><path d="M760 480 V780 M640 630 H880" stroke={INK} strokeWidth={22} />
  {/* rueca */}
  <g transform={`translate(830,1300)`}><circle cx={0} cy={-300} r={140} fill="none" stroke={INK} strokeWidth={18} />{[...Array(8)].map((_, k) => <path key={k} d={`M0 -300 L${Math.cos(k * 0.785 + t * 0.6) * 140} ${-300 + Math.sin(k * 0.785 + t * 0.6) * 140}`} stroke={INK} strokeWidth={8} />)}
    <path d="M-120 0 L-20 -300 M120 0 L20 -300 M-160 0 H160" stroke={INK} strokeWidth={18} /></g>
  {/* mesa */}

</g>);
// muñeco de trapo (la «barriga» sin gore): open 0..1 la costura se abre; paja 0..1 sale; piedras 0..1 caen
export const Trapo: React.FC<{t: number; x: number; y: number; s?: number; open?: number; paja?: number; piedras?: number}> = ({t, x, y, s = 1, open = 0, paja = 0, piedras = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {/* cuerpo de costal */}
    <path d="M-150 0 Q-190 -200 -130 -360 Q-60 -420 0 -420 Q60 -420 130 -360 Q190 -200 150 0 Q0 30 -150 0 Z" fill={INK} />
    {/* brazos y piernas de trapo */}
    <path d="M-140 -320 Q-260 -260 -280 -150" stroke={INK} strokeWidth={60} fill="none" strokeLinecap="round" /><path d="M140 -320 Q260 -260 280 -150" stroke={INK} strokeWidth={60} fill="none" strokeLinecap="round" />
    <path d="M-80 -10 Q-90 80 -110 150 M80 -10 Q90 80 110 150" stroke={INK} strokeWidth={62} fill="none" strokeLinecap="round" />
    {/* cabeza con ojos de botón (agujeros con cruz) y boca cosida */}
    <g transform={`translate(0,${-540 + Math.sin(t * 2) * 6}) rotate(${Math.sin(t * 1.3) * 4})`}>
      <circle r={140} fill={INK} />
      <path d="M-150 -40 Q-170 -150 -60 -170 Q0 -210 80 -170 Q170 -150 150 -40 Q110 -120 0 -126 Q-110 -120 -150 -40 Z" fill={INK} />
      {[-55, 55].map(ex => <g key={ex}><circle cx={ex} cy={-14} r={26} fill="#ffe8a0" opacity={0.85} /><path d={`M${ex - 10} -24 l20 20 M${ex + 10} -24 l-20 20`} stroke={INK} strokeWidth={7} /></g>)}
      <path d="M-60 60 H60" stroke="#ffe8a0" strokeWidth={5} opacity={0.75} />{[...Array(7)].map((_, k) => <path key={k} d={`M${-54 + k * 18} 48 v24`} stroke="#ffe8a0" strokeWidth={4} opacity={0.75} />)}
    </g>
    {/* costura de la barriga (puntadas de luz) que se abre */}
    <path d={`M-10 -330 Q${-10 - open * 70} -200 -10 -70 Q${-10 + open * 70} -200 -10 -330 Z`} fill="#ffe8a0" opacity={0.9 * clamp(open * 3)} />
    {open < 0.2 && [...Array(9)].map((_, k) => <path key={k} d={`M-26 ${-320 + k * 30} l32 12`} stroke="#ffe8a0" strokeWidth={5} opacity={0.75} />)}
    {/* paja dorada (celofán) que sale */}
    {paja > 0 && [...Array(26)].map((_, k) => { const a = -Math.PI / 2 + (rnd(k) - 0.5) * 2.6; const L = (60 + rnd(k + 3) * 200) * ease(paja * 1.4 - rnd(k + 1) * 0.4); const y0 = -300 + rnd(k + 7) * 220;
      return <path key={k} d={`M-10 ${y0} q${Math.cos(a) * L * 0.5 + 10} ${Math.sin(a) * L * 0.3} ${Math.cos(a) * L} ${Math.sin(a) * L * 0.6 + 30}`} stroke={k % 3 ? '#f2c230' : '#d79a1e'} strokeWidth={6} fill="none" opacity={0.85} strokeLinecap="round" />; })}
    {/* piedritas que caen y rebotan */}
    {piedras > 0 && [...Array(9)].map((_, k) => { const d = piedras * 1.4 - k * 0.09; if (d <= 0) return null; const fall = Math.min(1, d); const yy = -150 + fall * fall * 330 - (d > 1 ? Math.abs(Math.sin((d - 1) * 9)) * 30 * Math.exp(-(d - 1) * 4) : 0);
      return <ellipse key={k} cx={-10 + (rnd(k + 20) - 0.5) * 200 * fall} cy={yy} rx={20 + rnd(k) * 12} ry={15 + rnd(k + 2) * 8} fill={INK} />; })}
  </g>);

// ---------- Colombia: niño estrenando frente al espejo, pesebre ----------
// niño de perfil (mira a la derecha); (x,y) = pies; turn = gira un poquito para mirarse; tag = etiqueta de la ropa nueva
export const Nino: React.FC<{t: number; x: number; y: number; s?: number; turn?: number; tag?: number; flip?: boolean}> = ({t, x, y, s = 1, turn = 0, tag = 0, flip = false}) => {
  const b = Math.sin(t * 2.4) * 4;
  return (<g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
    {/* tenis nuevos */}
    <path d="M-70 0 Q-74 -30 -40 -34 L10 -34 Q40 -20 50 0 Z" fill={INK} /><path d="M10 0 Q8 -30 40 -34 L90 -34 Q120 -20 130 0 Z" fill={INK} />
    {/* pantalón */}
    <path d="M-40 -30 L-30 -300 L90 -300 L90 -30 L50 -30 L30 -230 L10 -30 Z" fill={INK} />
    {/* camisa con cuello y botones de luz */}
    <g transform={`translate(30,0) rotate(${turn * 6})`}>
      <path d="M-90 -290 Q-100 -470 -40 -520 L60 -520 Q120 -470 110 -290 Z" fill={INK} />
      <path d="M-20 -520 L10 -480 L40 -520 Z" fill="#ffe8c0" opacity={0.6} />
      {[0, 1, 2].map(k => <circle key={k} cx={10} cy={-460 + k * 50} r={6} fill="#ffe8c0" opacity={0.7} />)}
      {/* brazo que se arregla el cuello */}
      <path d={`M70 -500 Q${130 + turn * 10} -420 ${96 + turn * 8} ${-320 + b}`} stroke={INK} strokeWidth={30} fill="none" strokeLinecap="round" />
      {/* cabeza con copete */}
      <g transform={`translate(10,${-600 + b * 0.5})`}><circle r={74} fill={INK} /><path d="M-70 -20 Q-60 -100 10 -104 Q70 -110 96 -60 Q60 -70 40 -50 Q0 -90 -70 -20 Z" fill={INK} /><path d="M70 0 L96 12 L72 22 Z" fill={INK} /></g>
      {tag > 0 && <g opacity={tag} transform={`translate(-96,-330) rotate(${Math.sin(t * 5) * 10})`}><path d="M0 0 L-10 40" stroke={INK} strokeWidth={3} /><rect x={-40} y={40} width={60} height={42} rx={6} fill="#ffe8c0" stroke={INK} strokeWidth={5} /><circle cx={-24} cy={52} r={5} fill={INK} /></g>}
    </g>
  </g>);
};
export const Espejo: React.FC<{x: number; y: number; s?: number; children?: any}> = ({x, y, s = 1, children}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <defs><clipPath id="espejoClip"><ellipse cx={0} cy={0} rx={150} ry={250} /></clipPath></defs>
  <ellipse cx={0} cy={0} rx={176} ry={276} fill={INK} /><ellipse cx={0} cy={0} rx={150} ry={250} fill="#ffe7d0" opacity={0.55} />
  <g clipPath="url(#espejoClip)">{children}</g>
  <path d="M-100 -120 L-40 -200 M-110 -40 L-20 -160" stroke="#fff" strokeWidth={10} opacity={0.4} />
  <path d="M-30 276 L-50 420 M30 276 L50 420 M-90 420 H90" stroke={INK} strokeWidth={16} />
</g>);
export const Pesebre: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-200 0 L-200 -150 L0 -260 L200 -150 L200 0 Z" fill={INK} /><path d="M-150 0 V-140 L0 -220 L150 -140 V0 Z" fill="#ffe08a" opacity={0.55} />
  {/* figuritas: María, José, el Niño en la cuna */}
  <path d="M-110 0 Q-120 -90 -80 -120 Q-60 -150 -40 -120 Q-20 -90 -30 0 Z" fill={INK} /><path d="M40 0 Q30 -110 70 -140 Q96 -170 116 -136 Q130 -100 120 0 Z" fill={INK} /><path d="M140 -170 L150 0" stroke={INK} strokeWidth={8} />
  <path d="M-30 0 L-20 -40 H30 L40 0 Z" fill={INK} /><ellipse cx={6} cy={-46} rx={26} ry={14} fill={INK} />
  <g transform={`translate(0,${-320}) scale(${0.9 + 0.1 * Math.sin(t * 4)})`}><path d="M0 -40 L10 -10 L40 0 L10 10 L0 40 L-10 10 L-40 0 L-10 -10 Z" fill="#fff6c8" /></g>
  {/* musgo */}
  {[...Array(10)].map((_, k) => <circle key={k} cx={-200 + k * 44} cy={4} r={26 + rnd(k) * 12} fill={INK} />)}
</g>);
// ojos del gato en lo oscuro (para la ventana de atrás en d08)
export const OjosGato: React.FC<{x: number; y: number; s?: number; o: number; look?: number}> = ({x, y, s = 1, o, look = 0}) => o <= 0 ? null : (<g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
  {[-1, 1].map(sg => <g key={sg}><ellipse cx={sg * 60} cy={0} rx={70} ry={52} fill="#ffd21f" opacity={0.3} /><path d={`M${sg * 60 - 44} 0 Q${sg * 60} -34 ${sg * 60 + 44} 0 Q${sg * 60} 34 ${sg * 60 - 44} 0 Z`} fill="#ffd21f" /><ellipse cx={sg * 60 + look * 14} cy={0} rx={6} ry={28} fill={INK} /></g>)}
</g>);
