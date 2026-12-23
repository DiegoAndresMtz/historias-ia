// Kit «pausa» (23-dic, para el 25-dic: datos de miedo «Pausa el video: ese es tu trabajo esta noche»).
// Estilo NUEVO: FICHAS DE CARTULINA DE UNA OFICINA DE EMPLEO RETRO sobre un escritorio de nogal con lámpara de banquero verde;
// letra de máquina de escribir (Courier 10 Pitch), tinta azul, sello rojo «TURNO DE NOCHE», huecos de archivador.
// Cada trabajo es un DUOTONO propio: Alemania 1943 gris acero + rojo; drenaje café verdoso + amarillo de lámpara; Tennessee verde grisáceo de madrugada + lona naranja.
// Piezas: Escritorio (`lamp`), Ficha (`kind` 0 plato / 1 casco / 2 libreta, `stamp`), Baraja (cartas que barajan a `rate` por segundo; la que quede quieta es «la que te salió»),
// Comedor (comedor de madera con ventana al bosque nevado, reloj `tick`), Probadora (mujer de los años 40 con rulos: `lift` sube el tenedor, `chew`, `look`, `gulp`), Plato (`skull` reflejo),
// Drenaje (pozo de ladrillo con agua negra: `level`, `dark` se apaga la luz), Buzo (traje negro y casco amarillo: `y`, `reach`, `beam`), ManoTurbia (`k` aparece al tocarla), Burbujas,
// Granja (madrugada con bosque: `pan`), Lona (bulto tapado), Moscas (`n`), Cerca (alambre de púas en primer plano), Investigadora (overol, tapabocas, libreta: `write`),
// Formulario (ficha «DONO MI CUERPO» `stamp` destino la granja), Pila (`n` formularios cayendo), Contador.
import React from 'react';
import {clamp, ease} from './kit';
export const OUT = '#1a1110';
export const INK = '#23307a', STAMP = '#d2352b', SALMON = '#f4b29a', PALE = '#f2dc94', CELESTE = '#a8c8de';
const TW = "'Courier 10 Pitch', 'Courier', monospace";
export const lerp = (a: number, b: number, k: number) => a + (b - a) * clamp(k);
export const rnd = (i: number) => { const x = Math.sin(i * 77.3 + 19.1) * 43758.5453; return x - Math.floor(x); };

// ---------- escritorio de nogal ----------
export const Escritorio: React.FC<{t: number; lamp?: number}> = ({t, lamp = 1}) => (<g>
  <defs><radialGradient id="pz-lamp" cx="0.78" cy="0.1" r="0.85"><stop offset="0" stopColor="#ffe7a8" stopOpacity={0.55 * lamp} /><stop offset="0.5" stopColor="#ffc46a" stopOpacity={0.12 * lamp} /><stop offset="1" stopColor="#000" stopOpacity={0} /></radialGradient></defs>
  <rect x={-200} y={-200} width={1480} height={2320} fill="#3b2417" />
  {[...Array(9)].map((_, i) => <g key={i}><rect x={-200} y={-200 + i * 270} width={1480} height={262} fill={i % 2 ? '#43291a' : '#3a2316'} />
    {[...Array(4)].map((_, j) => <path key={j} d={`M-200 ${-140 + i * 270 + j * 55} Q 300 ${-170 + i * 270 + j * 55 + rnd(i * 7 + j) * 40} 700 ${-130 + i * 270 + j * 55} T 1300 ${-150 + i * 270 + j * 55}`} stroke="#2c1a10" strokeWidth={3} fill="none" opacity={0.6} />)}
    <rect x={-200} y={58 + i * 270} width={1480} height={8} fill="#22140c" /></g>)}
  {/* lámpara de banquero (pantalla verde) asomando arriba a la derecha */}
  <g transform="translate(930,-40)"><path d="M-230 120 Q0 -20 230 120 L200 170 L-200 170 Z" fill="#1f6b4a" stroke={OUT} strokeWidth={10} /><rect x={-200} y={160} width={400} height={18} fill="#e8c46a" stroke={OUT} strokeWidth={6} /></g>
  <rect x={-200} y={-200} width={1480} height={2320} fill="url(#pz-lamp)" />
  {/* un lápiz y un clip sobre el escritorio */}
  <g transform="translate(150,1650) rotate(-18)"><rect x={-220} y={-14} width={420} height={28} fill="#f2c230" stroke={OUT} strokeWidth={6} /><path d="M200 -14 L250 0 L200 14 Z" fill="#e9c9a0" stroke={OUT} strokeWidth={6} /><rect x={-250} y={-14} width={34} height={28} fill="#e98aa0" stroke={OUT} strokeWidth={6} /></g>
  <path d="M860 1720 h90 a22 22 0 0 1 0 44 h-110 a16 16 0 0 1 0 -32 h100" stroke="#b9c0c8" strokeWidth={8} fill="none" />
</g>);

// ---------- iconos de cada ficha (en una caja de 500 x 440 centrada en 0,0) ----------
const IconPlato: React.FC = () => (<g>
  <rect x={-250} y={-220} width={500} height={440} fill="#5d6670" /><rect x={-250} y={60} width={500} height={160} fill="#7a4a2c" />
  <ellipse cx={0} cy={70} rx={200} ry={80} fill="#f4f1e8" stroke={OUT} strokeWidth={8} /><ellipse cx={0} cy={66} rx={130} ry={48} fill="#e4dfd0" />
  <ellipse cx={-30} cy={58} rx={70} ry={26} fill="#fffaf0" />{[...Array(5)].map((_, i) => <path key={i} d={`M${10 + i * 14} 70 L${-60 + i * 30} 40`} stroke="#6f9a3a" strokeWidth={10} strokeLinecap="round" />)}
  <path d="M170 -120 L150 60 M150 -120 V -60 M170 -120 V -60 M190 -120 V -60 M150 -60 Q170 -40 190 -60" stroke="#c9ced6" strokeWidth={9} fill="none" strokeLinecap="round" />
  <text x={0} y={-120} textAnchor="middle" fontFamily={TW} fontWeight={700} fontSize={64} fill="#fff" opacity={0.85}>?</text>
</g>);
const IconCasco: React.FC = () => (<g>
  <rect x={-250} y={-220} width={500} height={440} fill="#2b2a18" />{[...Array(7)].map((_, i) => <circle key={i} cx={-200 + rnd(i) * 400} cy={-180 + rnd(i + 9) * 360} r={8 + rnd(i + 3) * 10} fill="none" stroke="#8a8a5a" strokeWidth={4} />)}
  <circle cx={0} cy={10} r={150} fill="#f2c230" stroke={OUT} strokeWidth={10} /><rect x={-95} y={-50} width={190} height={130} rx={40} fill="#1b2128" stroke={OUT} strokeWidth={9} />
  <path d="M-70 -30 L-20 -30" stroke="#6a7a88" strokeWidth={10} strokeLinecap="round" /><rect x={-40} y={-200} width={80} height={60} fill="#c9ced6" stroke={OUT} strokeWidth={7} />
  <path d="M0 -200 Q 120 -260 250 -230" stroke="#111" strokeWidth={18} fill="none" /><rect x={-120} y={150} width={240} height={50} fill="#3a3f46" stroke={OUT} strokeWidth={7} />
</g>);
const IconLibreta: React.FC = () => (<g>
  <rect x={-250} y={-220} width={500} height={440} fill="#5c6b4f" /><path d="M-250 120 Q-80 80 250 130 V220 H-250 Z" fill="#7f8a5a" />
  <g transform="rotate(-6)"><rect x={-150} y={-160} width={280} height={320} fill="#efe6cf" stroke={OUT} strokeWidth={9} />
    {[...Array(7)].map((_, i) => <path key={i} d={`M-120 ${-110 + i * 38} H100`} stroke="#9aa6c8" strokeWidth={4} />)}
    {[...Array(6)].map((_, i) => <circle key={i} cx={-150} cy={-130 + i * 55} r={12} fill="none" stroke="#444" strokeWidth={6} />)}
    <path d="M-100 -95 Q-40 -110 20 -95 M-100 -57 Q-60 -64 -10 -57" stroke={INK} strokeWidth={6} fill="none" /></g>
  <g transform="translate(150,40) rotate(30)"><rect x={-14} y={-150} width={28} height={250} fill="#f2c230" stroke={OUT} strokeWidth={6} /><path d="M-14 100 L0 140 L14 100 Z" fill="#333" /></g>
  {[...Array(4)].map((_, i) => <g key={i} transform={`translate(${-180 + i * 110},${-180 + (i % 2) * 40})`}><ellipse rx={9} ry={6} fill="#111" /><ellipse cx={-6} cy={-6} rx={7} ry={4} fill="#cde" opacity={0.7} /></g>)}
</g>);
export const TITLES: [string, string][] = [['PROBADORA', 'DE COMIDA'], ['BUZO DE', 'AGUAS NEGRAS'], ['GRANJA DE', 'CUERPOS']];
export const NAMES = ['EL PLATO', 'EL CASCO', 'LA LIBRETA'];
const CARD = [SALMON, PALE, CELESTE];
const PLACE = ['ALEMANIA · 1943', 'CIUDAD DE MÉXICO', 'TENNESSEE · EE. UU.'];
export const Ficha: React.FC<{x: number; y: number; s?: number; rot?: number; kind: number; stamp?: boolean; shadow?: number}> = ({x, y, s = 1, rot = 0, kind, stamp = true, shadow = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-350} y={-420} width={720} height={880} rx={18} fill="#000" opacity={0.35 * shadow} transform="translate(22,26)" />
    <rect x={-360} y={-440} width={720} height={880} rx={18} fill={CARD[kind]} stroke={OUT} strokeWidth={9} />
    <rect x={-360} y={-440} width={720} height={86} rx={18} fill="#fff" opacity={0.35} />
    <text x={-320} y={-382} fontFamily={TW} fontWeight={700} fontSize={34} fill={INK}>OFICINA DE EMPLEO</text>
    <text x={320} y={-382} textAnchor="end" fontFamily={TW} fontWeight={700} fontSize={34} fill={INK}>{`N.º 00${kind + 1}`}</text>
    <circle cx={-310} cy={-310} r={16} fill="#2a1a12" /><circle cx={310} cy={-310} r={16} fill="#2a1a12" />
    <g transform="translate(0,-60)"><g transform="scale(0.94)">{kind === 0 ? <IconPlato /> : kind === 1 ? <IconCasco /> : <IconLibreta />}</g>
      <rect x={-235} y={-207} width={470} height={414} fill="none" stroke={OUT} strokeWidth={8} /></g>
    <text x={0} y={240} textAnchor="middle" fontFamily={TW} fontWeight={700} fontSize={74} fill={OUT}>{TITLES[kind][0]}</text>
    <text x={0} y={318} textAnchor="middle" fontFamily={TW} fontWeight={700} fontSize={74} fill={OUT}>{TITLES[kind][1]}</text>
    <path d="M-300 352 H300 M-300 402 H300" stroke={INK} strokeWidth={3} opacity={0.6} />
    <text x={-300} y={392} fontFamily={TW} fontSize={30} fill={INK}>{`LUGAR: ${PLACE[kind]}`}</text>
    {stamp && <g transform="translate(130,105) rotate(-12)" opacity={0.9}><rect x={-195} y={-42} width={390} height={84} rx={10} fill={CARD[kind]} fillOpacity={0.5} stroke={STAMP} strokeWidth={9} />
      <text x={0} y={16} textAnchor="middle" fontFamily="Anton" fontSize={44} fill={STAMP} letterSpacing={2}>TURNO DE NOCHE</text></g>}
  </g>);

// cartas que barajan: cada 1/rate s entra la siguiente desde la derecha (rápido) y se queda quieta el resto del tiempo
export const Baraja: React.FC<{t: number; rate?: number; x?: number; y?: number; s?: number; on?: boolean}> = ({t, rate = 4, x = 540, y = 960, s = 1, on = true}) => {
  const q = on ? Math.floor(t * rate) : 0; const p = on ? t * rate - q : 1; const cur = ((q % 3) + 3) % 3, prev = (((q - 1) % 3) + 3) % 3;
  const k = ease(clamp(p / 0.32)); const r1 = (rnd(q) - 0.5) * 8, r0 = (rnd(q - 1) - 0.5) * 8;
  return (<g>
    <Ficha x={x - 8} y={y + 14} s={s} rot={r0 - 3} kind={(cur + 1) % 3} shadow={0.6} />
    <Ficha x={x + lerp(0, -760, k)} y={y + lerp(0, 120, k)} s={s} rot={r0 + lerp(0, -24, k)} kind={prev} />
    <Ficha x={x + lerp(760, 0, k)} y={y + lerp(-80, 0, k)} s={s} rot={r1 + lerp(22, 0, k)} kind={cur} />
  </g>);
};

// ---------- #3 Alemania, 1943: el comedor de las probadoras ----------
export const Comedor: React.FC<{t: number; tick?: number}> = ({t, tick = 0}) => (<g>
  <rect x={-200} y={-200} width={1480} height={2320} fill="#5d6670" />
  {[...Array(8)].map((_, i) => <rect key={i} x={-200 + i * 200} y={-200} width={14} height={1300} fill="#4f5760" />)}
  <rect x={-200} y={760} width={1480} height={30} fill="#3f474f" />
  {/* ventana al bosque nevado */}
  <g transform="translate(780,420)"><rect x={-170} y={-200} width={340} height={360} fill="#c6ccd4" stroke={OUT} strokeWidth={10} />
    {[...Array(5)].map((_, i) => <path key={i} d={`M${-150 + i * 75} 160 L${-110 + i * 75} ${30 - (i % 2) * 50} L${-70 + i * 75} 160 Z`} fill="#3f474f" />)}
    {[...Array(14)].map((_, i) => <circle key={i} cx={-160 + rnd(i) * 320} cy={-190 + ((rnd(i + 5) * 350 + t * 40 * (0.6 + rnd(i))) % 350)} r={4} fill="#fff" />)}
    <path d="M0 -200 V160 M-170 -20 H170" stroke={OUT} strokeWidth={10} /></g>
  {/* reloj de pared */}
  <g transform="translate(200,420)"><circle r={110} fill="#efe9dc" stroke={OUT} strokeWidth={10} />
    {[...Array(12)].map((_, i) => <path key={i} d={`M0 -92 V-76`} stroke={OUT} strokeWidth={6} transform={`rotate(${i * 30})`} />)}
    <path d="M0 0 V-60" stroke={OUT} strokeWidth={10} strokeLinecap="round" transform="rotate(330)" />
    <path d="M0 0 V-84" stroke="#c8322a" strokeWidth={5} strokeLinecap="round" transform={`rotate(${Math.floor(t * (tick ? 1 : 0)) * 6 + 90})`} /><circle r={10} fill={OUT} /></g>
</g>);
// la mesa larga (va DELANTE de las probadoras)
export const Mesa: React.FC<{y?: number}> = ({y = 1120}) => (<g>
  <path d={`M-200 ${y} L1280 ${y} L1280 2200 L-200 2200 Z`} fill="#7a4a2c" /><rect x={-200} y={y - 10} width={1480} height={22} fill="#5b351f" />
  <rect x={-200} y={y + 12} width={1480} height={40} fill="#f4f1e8" opacity={0.92} /></g>);
export const Plato: React.FC<{t: number; x: number; y: number; s?: number; skull?: number; food?: number}> = ({t, x, y, s = 1, skull = 0, food = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={8} cy={18} rx={300} ry={100} fill="#000" opacity={0.25} />
    <ellipse rx={300} ry={100} fill="#f7f4ec" stroke={OUT} strokeWidth={9} /><ellipse rx={200} ry={62} fill="#e9e4d6" />
    <g opacity={food}><ellipse cx={-50} cy={-6} rx={110} ry={34} fill="#fffaf0" stroke="#d8cfb8" strokeWidth={4} />
      {[...Array(6)].map((_, i) => <path key={i} d={`M${40 + i * 18} 14 L${-50 + i * 34} -32`} stroke="#6f9a3a" strokeWidth={13} strokeLinecap="round" />)}
      {[...Array(6)].map((_, i) => <circle key={i} cx={-50 + i * 34} cy={-32} r={9} fill="#557a2a" />)}</g>
    {/* reflejo en el esmalte: una calavera que aparece y se va */}
    {skull > 0 && <g transform="translate(170,-10) scale(0.5)" opacity={skull * (0.55 + 0.25 * Math.sin(t * 9))}>
      <path d="M-50 -10 Q-50 -70 0 -70 Q50 -70 50 -10 Q50 20 30 30 V50 H-30 V30 Q-50 20 -50 -10 Z" fill="#cfc8b8" />
      <ellipse cx={-20} cy={-15} rx={14} ry={16} fill="#5d6670" /><ellipse cx={20} cy={-15} rx={14} ry={16} fill="#5d6670" /><path d="M-15 40 V50 M0 40 V50 M15 40 V50" stroke="#5d6670" strokeWidth={5} /></g>}
  </g>);
// mujer de los años 40 (inventada; no es la persona real): rulos de la época, vestido gris con cuello blanco
export const Probadora: React.FC<{t: number; x: number; y: number; s?: number; lift?: number; chew?: number; look?: number; gulp?: number; hair?: string; dress?: string; fear?: number}> =
  ({t, x, y, s = 1, lift = 0, chew = 0, look = 0, gulp = 0, hair = '#4a2a18', dress = '#6f7c8c', fear = 0}) => {
  const bl = ((t + x * 0.003) % 3.1) < 0.12 ? 0.12 : 1; const jaw = chew > 0 ? (0.5 + 0.5 * Math.sin(t * 16)) * chew : 0;
  const sk = '#ecc4a2', skd = '#d4a07c'; const tr = fear * Math.sin(t * 40) * 2;
  const fy = lerp(470, 115, lift), fx = lerp(120, 40, lift);
  return (<g transform={`translate(${x + tr},${y}) scale(${s})`}>
    {/* pelo de atrás */}
    <path d="M-190 -60 Q-230 160 -150 250 L150 250 Q230 160 190 -60 Z" fill={hair} stroke={OUT} strokeWidth={9} />
    {/* vestido */}
    <path d="M-280 560 Q-270 300 -130 250 L130 250 Q270 300 280 560 Z" fill={dress} stroke={OUT} strokeWidth={10} />
    <path d="M-110 255 Q-60 330 0 290 Q60 330 110 255 Q60 240 0 262 Q-60 240 -110 255 Z" fill="#f5f2ea" stroke={OUT} strokeWidth={7} />
    <rect x={-50} y={170} width={100} height={90} fill={skd} />
    {/* cara */}
    <ellipse cx={0} cy={20} rx={150} ry={178} fill={sk} stroke={OUT} strokeWidth={10} />
    <ellipse cx={-70} cy={85} rx={34} ry={20} fill="#e88a80" opacity={0.4} /><ellipse cx={70} cy={85} rx={34} ry={20} fill="#e88a80" opacity={0.4} />
    {/* rulos «victory rolls» */}
    <path d="M-150 -40 Q-160 -170 0 -170 Q160 -170 150 -40 Q120 -110 40 -120 Q0 -90 -40 -120 Q-120 -110 -150 -40 Z" fill={hair} stroke={OUT} strokeWidth={9} />
    <circle cx={-105} cy={-150} r={62} fill={hair} stroke={OUT} strokeWidth={9} /><circle cx={105} cy={-150} r={62} fill={hair} stroke={OUT} strokeWidth={9} />
    <path d="M-125 -150 a22 22 0 1 1 30 18 M85 -150 a22 22 0 1 0 -30 18" stroke="#2c180c" strokeWidth={6} fill="none" />
    {/* ojos (miran de lado, nerviosos) */}
    {[-58, 58].map(cx => <g key={cx}><ellipse cx={cx} cy={-5} rx={32} ry={26 * bl} fill="#fff" stroke={OUT} strokeWidth={6} />
      {bl > 0.5 && <circle cx={cx + look * 14} cy={-3} r={14} fill="#3a2a1e" />}</g>)}
    <path d={`M-92 ${-52 - fear * 10} Q-58 ${-70 - fear * 6} -26 -50 M26 -50 Q58 ${-70 - fear * 6} 92 ${-52 - fear * 10}`} stroke="#2c180c" strokeWidth={9} fill="none" strokeLinecap="round" />
    <path d="M-8 30 Q0 58 12 40" stroke={skd} strokeWidth={7} fill="none" />
    {/* boca con labial rojo: mastica */}
    <ellipse cx={0} cy={110} rx={40 - 8 * jaw} ry={8 + 18 * jaw} fill="#b8322e" stroke={OUT} strokeWidth={6} />
    {/* garganta: tragar */}
    {gulp > 0 && <ellipse cx={0} cy={lerp(190, 250, gulp)} rx={18} ry={12} fill={skd} opacity={Math.sin(Math.PI * gulp)} />}
    {/* mano con el tenedor */}
    <g transform={`translate(${fx},${fy})`}><path d="M0 0 L0 -150" stroke="#c9ced6" strokeWidth={10} strokeLinecap="round" />
      <path d="M-16 -150 V-200 M0 -150 V-205 M16 -150 V-200 M-16 -150 Q0 -135 16 -150" stroke="#c9ced6" strokeWidth={7} fill="none" strokeLinecap="round" />
      {lift < 0.95 && <path d="M-20 -195 L24 -170" stroke="#6f9a3a" strokeWidth={14} strokeLinecap="round" />}
      <path d={`M10 50 Q${120 + 60 * lift} ${120 + 80 * (1 - lift)} ${230 - fx} ${330 - fy}`} stroke={dress} strokeWidth={70} fill="none" strokeLinecap="round" />
      <path d={`M10 50 Q${120 + 60 * lift} ${120 + 80 * (1 - lift)} ${230 - fx} ${330 - fy}`} stroke={OUT} strokeWidth={82} fill="none" strokeLinecap="round" opacity={0} />
      <ellipse cx={0} cy={20} rx={46} ry={56} fill={sk} stroke={OUT} strokeWidth={8} /></g>
  </g>);
};

// ---------- #2 el drenaje de Ciudad de México ----------
export const Drenaje: React.FC<{t: number; level?: number; dark?: number}> = ({t, level = 620, dark = 0}) => (<g>
  <rect x={-200} y={-200} width={1480} height={2320} fill="#1c2116" />
  {[...Array(30)].map((_, i) => <rect key={i} x={(i % 5) * 220 - 160 + (Math.floor(i / 5) % 2) * 110} y={-200 + Math.floor(i / 5) * 140} width={200} height={124} fill="#2a2a1a" stroke="#141710" strokeWidth={8} />)}
  <rect x={-200} y={level} width={1480} height={2200} fill="#3a3a1e" />
  <rect x={-200} y={level} width={1480} height={2200} fill="#0d0f08" opacity={0.35 + 0.6 * dark} />
  <path d={`M-200 ${level} ${[...Array(12)].map((_, i) => `Q ${-110 + i * 130} ${level + 14 * Math.sin(t * 2 + i)} ${-50 + i * 130} ${level}`).join(' ')}`} stroke="#6a6a3a" strokeWidth={8} fill="none" />
  {[...Array(40)].map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={level + 60 + ((rnd(i + 3) * 1300 + t * 30 * (0.4 + rnd(i))) % 1300)} r={3 + rnd(i + 2) * 6} fill="#8a8a5a" opacity={0.35 * (1 - dark)} />)}
  {/* basura que flota */}
  <g opacity={1 - 0.7 * dark}><rect x={140} y={level + 10} width={70} height={30} fill="#7a6a4a" transform={`rotate(${10 + Math.sin(t) * 6} 175 ${level})`} /><circle cx={880} cy={level + 8} r={22} fill="#a33" /></g>
</g>);
export const Burbujas: React.FC<{t: number; x: number; y: number; n?: number}> = ({t, x, y, n = 8}) => (<g>
  {[...Array(n)].map((_, i) => { const p = ((t * 0.8) + rnd(i + 30)) % 1; return <circle key={i} cx={x + (rnd(i) - 0.5) * 60 + Math.sin(t * 4 + i) * 12} cy={y - p * 500} r={6 + rnd(i + 1) * 12} fill="none" stroke="#c8c890" strokeWidth={4} opacity={1 - p} />; })}</g>);
export const Buzo: React.FC<{t: number; x: number; y: number; s?: number; reach?: number; beam?: number}> = ({t, x, y, s = 1, reach = 0, beam = 1}) => {
  const sw = Math.sin(t * 1.4) * 4;
  return (<g transform={`translate(${x},${y}) rotate(${sw}) scale(${s})`}>
    <path d="M0 -150 Q -40 -500 60 -1100" stroke="#111" strokeWidth={22} fill="none" />
    {/* haz de la lámpara */}
    {beam > 0 && <path d={`M40 -140 L${40 + 520 * beam} ${-40 + 260 * beam} L${40 + 380 * beam} ${160 + 420 * beam} Z`} fill="#ffe27a" opacity={0.22 * beam} />}
    {/* cuerpo */}
    <path d="M-150 60 Q-160 400 -110 560 L110 560 Q160 400 150 60 Q80 20 0 20 Q-80 20 -150 60 Z" fill="#2a2c2e" stroke={OUT} strokeWidth={10} />
    <rect x={-120} y={150} width={240} height={46} fill="#f2c230" stroke={OUT} strokeWidth={7} />
    {/* brazo izquierdo colgando y derecho que estira */}
    <path d="M-140 90 Q-230 260 -200 420" stroke="#2a2c2e" strokeWidth={70} fill="none" strokeLinecap="round" />
    <path d={`M140 90 Q${230 + 120 * reach} ${200 - 60 * reach} ${220 + 260 * reach} ${360 - 180 * reach}`} stroke="#2a2c2e" strokeWidth={70} fill="none" strokeLinecap="round" />
    <circle cx={220 + 260 * reach} cy={360 - 180 * reach} r={44} fill="#e3b23c" stroke={OUT} strokeWidth={8} />
    {/* casco */}
    <circle cx={0} cy={-60} r={130} fill="#f2c230" stroke={OUT} strokeWidth={10} />
    <rect x={-82} y={-110} width={164} height={110} rx={34} fill="#141a20" stroke={OUT} strokeWidth={8} /><path d="M-60 -92 L-20 -92" stroke="#6a7a88" strokeWidth={9} strokeLinecap="round" />
    <rect x={20} y={-200} width={60} height={46} rx={8} fill="#fff6c0" stroke={OUT} strokeWidth={6} />
    <rect x={-110} y={60} width={220} height={40} fill="#3a3f46" stroke={OUT} strokeWidth={7} />
  </g>);
};
// una mano pálida que sale de lo turbio (nada gráfico: solo la silueta)
export const ManoTurbia: React.FC<{t: number; x: number; y: number; k: number; s?: number}> = ({t, x, y, k, s = 1}) => k <= 0 ? null : (
  <g transform={`translate(${x},${y}) rotate(-35) scale(${s})`} opacity={k * 0.9}>
    <path d="M-40 260 L-40 40 Q-50 0 -40 -30 L-38 -120 Q-30 -140 -18 -120 L-14 -40 L-8 -150 Q2 -170 14 -150 L16 -40 L24 -140 Q34 -158 44 -138 L42 -30 L56 -100 Q66 -116 74 -96 L62 20 Q60 80 40 120 L40 260 Z" fill="#9aa08c" stroke="#0d0f08" strokeWidth={7} />
    <rect x={-60} y={170} width={120} height={120} fill="#3a3a1e" opacity={0.9} />
  </g>);

// ---------- #1 la granja de Tennessee ----------
export const Granja: React.FC<{t: number; pan?: number}> = ({t, pan = 0}) => (<g>
  <defs><linearGradient id="pz-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a9b39c" /><stop offset="1" stopColor="#e3dcc4" /></linearGradient></defs>
  <rect x={-200} y={-200} width={1480} height={2320} fill="url(#pz-sky)" />
  <g transform={`translate(${-pan * 0.3},0)`}>{[...Array(16)].map((_, i) => <path key={i} d={`M${-200 + i * 110} 860 L${-140 + i * 110} ${520 - rnd(i) * 180} L${-80 + i * 110} 860 Z`} fill={i % 2 ? '#5c6b4f' : '#4c5a41'} />)}</g>
  <rect x={-200} y={840} width={1480} height={1400} fill="#7f8a5a" />
  {[...Array(30)].map((_, i) => <path key={i} d={`M${rnd(i) * 1300 - 100 - pan * 0.6} ${900 + rnd(i + 4) * 900} l10 -30 l10 30`} stroke="#5f6a40" strokeWidth={5} fill="none" />)}
  <rect x={-200} y={-200} width={1480} height={2320} fill="#e8e0c8" opacity={0.12 + 0.05 * Math.sin(t)} />
</g>);
export const Lona: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#e8732a'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={40} rx={260} ry={40} fill="#000" opacity={0.2} />
    <path d="M-250 40 Q-240 -20 -170 -40 Q-120 -70 -60 -40 Q10 -60 80 -38 Q170 -50 230 -10 Q260 10 250 40 Z" fill={c} stroke={OUT} strokeWidth={8} />
    <path d="M-170 -30 Q-120 0 -90 36 M60 -36 Q90 0 70 38" stroke="#b5521a" strokeWidth={5} fill="none" />
    {[-200, 200].map(cx => <circle key={cx} cx={cx} cy={30} r={9} fill="#c9ced6" stroke={OUT} strokeWidth={4} />)}
  </g>);
export const Moscas: React.FC<{t: number; x: number; y: number; n?: number; r?: number}> = ({t, x, y, n = 7, r = 120}) => (<g>
  {[...Array(n)].map((_, i) => { const a = t * (2.2 + rnd(i) * 2) + i * 1.7; const px = x + Math.cos(a) * r * (0.5 + rnd(i + 2)), py = y + Math.sin(a * 1.3) * r * 0.5 - 60;
    return <g key={i} transform={`translate(${px},${py})`}><ellipse rx={8} ry={6} fill="#111" /><ellipse cx={-5} cy={-6} rx={7} ry={4} fill="#dde" opacity={0.5 + 0.5 * Math.sin(t * 60 + i)} /><ellipse cx={5} cy={-6} rx={7} ry={4} fill="#dde" opacity={0.5 + 0.5 * Math.cos(t * 60 + i)} /></g>; })}</g>);
export const Cerca: React.FC<{t: number; y?: number; pan?: number}> = ({t, y = 1180, pan = 0}) => (<g transform={`translate(${-pan},0)`}>
  {[...Array(7)].map((_, i) => <rect key={i} x={-160 + i * 300} y={y - 330} width={30} height={480} fill="#8a8f94" stroke={OUT} strokeWidth={7} />)}
  {[0, 1, 2].map(j => <path key={j} d={`M-200 ${y - 280 + j * 120} H1900`} stroke="#5a5f64" strokeWidth={6} />)}
  {/* espiral de alambre de púas arriba */}
  {[...Array(46)].map((_, i) => <ellipse key={i} cx={-200 + i * 46} cy={y - 360} rx={40} ry={34} fill="none" stroke="#6a6f74" strokeWidth={5} />)}
  {[...Array(46)].map((_, i) => <path key={'p' + i} d={`M${-190 + i * 46} ${y - 396} l10 -14 M${-180 + i * 46} ${y - 326} l-10 14`} stroke="#6a6f74" strokeWidth={5} />)}
</g>);
export const Investigadora: React.FC<{t: number; x: number; y: number; s?: number; write?: number}> = ({t, x, y, s = 1, write = 0}) => {
  const wr = write > 0 ? Math.sin(t * 14) * 8 * write : 0;
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    {/* agachada de perfil: overol beige, gorra, tapabocas */}
    <path d="M-90 0 Q-130 -150 -40 -230 L60 -230 Q120 -150 90 -20 L140 120 L-120 120 Z" fill="#d8c9a0" stroke={OUT} strokeWidth={9} />
    <path d="M-120 120 L-150 200 L60 200 L80 120 Z" fill="#c2b28a" stroke={OUT} strokeWidth={8} />
    <rect x={-160} y={190} width={110} height={36} rx={14} fill="#3a3f46" /><rect x={20} y={190} width={110} height={36} rx={14} fill="#3a3f46" />
    <circle cx={10} cy={-300} r={80} fill="#c9946a" stroke={OUT} strokeWidth={9} />
    <path d="M-72 -320 Q10 -400 92 -320 L150 -310 L90 -300 Z" fill="#2f5f8a" stroke={OUT} strokeWidth={8} />
    <path d="M-10 -280 Q60 -300 90 -270 L80 -230 Q30 -220 -10 -240 Z" fill="#e8f0f2" stroke={OUT} strokeWidth={6} />
    <circle cx={40} cy={-310} r={8} fill="#1a1110" />
    {/* libreta y lápiz */}
    <g transform={`translate(120,-120) rotate(-20)`}><rect x={-60} y={-80} width={120} height={150} fill="#efe6cf" stroke={OUT} strokeWidth={6} />
      {[...Array(4)].map((_, i) => <path key={i} d={`M-40 ${-50 + i * 30} H${-40 + Math.min(80, Math.max(0, (write * 4 - i) * 80))}`} stroke={INK} strokeWidth={4} />)}</g>
    <path d="M60 -170 Q100 -150 120 -120" stroke="#d8c9a0" strokeWidth={46} fill="none" strokeLinecap="round" />
    <g transform={`translate(${130 + wr},${-110})`}><rect x={-6} y={-60} width={12} height={70} fill="#f2c230" stroke={OUT} strokeWidth={4} /></g>
  </g>);
};

// ---------- el formulario de donación ----------
export const Formulario: React.FC<{x: number; y: number; s?: number; rot?: number; stamp?: number; name?: number}> = ({x, y, s = 1, rot = 0, stamp = 0, name = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-330} y={-200} width={660} height={400} fill="#000" opacity={0.3} transform="translate(14,16)" />
    <rect x={-330} y={-200} width={660} height={400} fill="#efe9d8" stroke={OUT} strokeWidth={8} />
    <text x={-300} y={-150} fontFamily={TW} fontWeight={700} fontSize={34} fill={INK}>FORMULARIO DE DONACIÓN</text>
    <text x={-300} y={-95} fontFamily={TW} fontWeight={700} fontSize={44} fill={OUT}>DONO MI CUERPO</text>
    {[0, 1, 2].map(i => <path key={i} d={`M-300 ${-30 + i * 60} H300`} stroke={INK} strokeWidth={3} opacity={0.6} />)}
    <text x={-300} y={-40} fontFamily={TW} fontSize={28} fill={INK}>NOMBRE:</text>
    {name > 0 && <path d={`M-160 -48 q30 -30 50 0 t50 -6 t60 4 t60 -10`} stroke={INK} strokeWidth={5} fill="none" opacity={name} />}
    <text x={-300} y={20} fontFamily={TW} fontSize={28} fill={INK}>DESTINO:</text>
    {stamp > 0 && <g transform={`translate(80,90) rotate(-10) scale(${1 + 0.4 * (1 - stamp)})`} opacity={stamp}><rect x={-210} y={-52} width={420} height={104} rx={10} fill="none" stroke={STAMP} strokeWidth={10} />
      <text x={0} y={20} textAnchor="middle" fontFamily="Anton" fontSize={58} fill={STAMP} letterSpacing={2}>LA GRANJA</text></g>}
  </g>);
export const Pila: React.FC<{t: number; n: number; x?: number; y?: number}> = ({t, n, x = 540, y = 1100}) => {
  const N = Math.floor(n); const fr = n - N;
  return (<g>{[...Array(Math.min(N, 14))].map((_, i) => { const j = N - Math.min(N, 14) + i; return <Formulario key={j} x={x + (rnd(j) - 0.5) * 60} y={y - i * 6} s={0.95} rot={(rnd(j + 5) - 0.5) * 14} />; })}
    {fr > 0 && <Formulario x={x + (rnd(N) - 0.5) * 60} y={y - Math.min(N, 14) * 6 - 700 * (1 - ease(fr))} s={0.95} rot={(rnd(N + 5) - 0.5) * 14 + 30 * (1 - fr)} />}</g>);
};
