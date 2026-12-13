// Kit «pueblo de diciembre» (13-dic) para la historia «En este pueblo, en la novena siempre llega uno de más».
// Paleta NUEVA: ámbar de velitas + verde musgo + blanco de cal + teja (nada del azul oscuro de las historias de reglas).
// Piezas: Calle (pueblo boyacense de noche con faroles y velitas, puerta abierta con luz, siluetas que entran), Sala (sala con la familia sentada en fila,
// pesebre de musgo en primer plano con velitas y las SOMBRAS de cada uno en la pared — el que no tiene sombra no está vivo), Pariente (familiar sentado
// cantando con maracas/pandereta/plato), Mecedora, LuciaFace (niña de 8 años, trenzas con moños rojos, saco navideño), CarmenFace (la abuela:
// trenza blanca, ruana verde, clavel en el pelo, piel un poco gris), Retrato (foto con moño negro de luto), BigNum (número del conteo).
import React from 'react';
import {clamp, ease, ramp} from './kit';

const OUT = '#1c120c';
const F = 'Montserrat';
export const rnd = (i: number) => { const x = Math.sin(i * 33.7 + 4.1) * 43758.5453; return x - Math.floor(x); };

// ---------- familia ----------
export type Hair = 'short' | 'long' | 'bun' | 'bald' | 'curly' | 'pony' | 'braids' | 'cap' | 'gray' | 'white';
export type Item = 'maraca' | 'pandereta' | 'plate' | 'none' | 'natilla';
export type P = {x: number; hair: Hair; skin: string; top: string; pants: string; hairC: string; item: Item; kid?: boolean; name?: string};
export const FAMILY: P[] = [
  {x: 80, hair: 'short', skin: '#c68642', top: '#2e6b3f', pants: '#3a3a4a', hairC: '#1b120c', item: 'maraca', name: 'tío'},
  {x: 147, hair: 'braids', skin: '#b5793f', top: '#c0262d', pants: '#4a2c2a', hairC: '#1b120c', item: 'maraca', kid: true, name: 'lucia'},
  {x: 214, hair: 'curly', skin: '#b5793f', top: '#7a1f3d', pants: '#2c2c3a', hairC: '#1b120c', item: 'none', name: 'mama'},
  {x: 281, hair: 'bald', skin: '#d4a373', top: '#3d5a80', pants: '#2c2c3a', hairC: '#5a3a1a', item: 'pandereta', name: 'papa'},
  {x: 348, hair: 'pony', skin: '#e0ac69', top: '#f2c230', pants: '#3a3a4a', hairC: '#3b2416', item: 'maraca', kid: true},
  {x: 415, hair: 'gray', skin: '#e0ac69', top: '#5c4b8a', pants: '#2c2c3a', hairC: '#9a9a9a', item: 'plate'},
  {x: 482, hair: 'long', skin: '#c68642', top: '#e07a2e', pants: '#2c2c3a', hairC: '#2b1b10', item: 'maraca'},
  {x: 549, hair: 'cap', skin: '#8d5524', top: '#1f7a8c', pants: '#2c2c3a', hairC: '#1b120c', item: 'pandereta', kid: true},
  {x: 616, hair: 'bun', skin: '#d4a373', top: '#8a3b12', pants: '#2c2c3a', hairC: '#2b1b10', item: 'plate'},
  {x: 683, hair: 'short', skin: '#e0ac69', top: '#4f772d', pants: '#2c2c3a', hairC: '#6a4a2a', item: 'maraca'},
  {x: 750, hair: 'long', skin: '#b5793f', top: '#b23a48', pants: '#2c2c3a', hairC: '#1b120c', item: 'none'},
  {x: 817, hair: 'curly', skin: '#8d5524', top: '#e9c46a', pants: '#2c2c3a', hairC: '#1b120c', item: 'maraca', kid: true},
];
export const ABUELA_X = 945;
export const ROW_Y = 1180;

export const Chair: React.FC<{x: number; y: number; s?: number; dark?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-30} y={-180} width={8} height={180} fill="#6b3e1f" /><rect x={22} y={-180} width={8} height={180} fill="#6b3e1f" />
    <rect x={-30} y={-180} width={60} height={14} fill="#7d4a26" /><rect x={-30} y={-140} width={60} height={10} fill="#7d4a26" />
    <rect x={-34} y={-84} width={68} height={12} fill="#8a5530" stroke={OUT} strokeWidth={3} />
  </g>);

export const Pariente: React.FC<{t: number; p: P; i: number; y?: number; s?: number; sing?: boolean; look?: number; sil?: boolean; still?: boolean; scared?: boolean}> =
  ({t, p, i, y = ROW_Y, s = 1, sing = true, look = 0, sil = false, still = false, scared = false}) => {
  const k = p.kid ? 0.78 : 1; const sh = (c: string) => sil ? '#000' : c; const st = sil ? 'none' : OUT; const sw = sil ? 0 : 4;
  const shake = !still && (p.item === 'maraca' || p.item === 'pandereta') && sing ? Math.sin(t * 14 + i) * 10 : 0;
  const mouth = sing && !still ? 6 + 6 * Math.abs(Math.sin(t * 5 + i * 1.3)) : 0;
  const bob = still ? 0 : Math.sin(t * 2.2 + i) * 2;
  const hx = look * 6;
  return (<g transform={`translate(${p.x},${y}) scale(${s * k})`}>
    {/* piernas sentadas */}
    <path d="M-16 -84 L-18 -6 M14 -84 L16 -6" stroke={sh(p.pants)} strokeWidth={16} strokeLinecap="round" />
    <ellipse cx={-20} cy={-4} rx={14} ry={7} fill={sh('#2a1a10')} /><ellipse cx={18} cy={-4} rx={14} ry={7} fill={sh('#2a1a10')} />
    <g transform={`translate(0,${bob})`}>
      {/* torso */}
      <path d="M-30 -84 Q-34 -150 -22 -168 Q0 -176 22 -168 Q34 -150 30 -84 Z" fill={sh(p.top)} stroke={st} strokeWidth={sw} />
      {!sil && <path d="M-26 -130 L26 -130" stroke="#fff" strokeWidth={4} strokeDasharray="6 6" opacity={0.6} />}
      {/* brazos + objeto */}
      <path d={`M-24 -160 Q-44 -120 ${-20} ${-108 + shake}`} stroke={sh(p.top)} strokeWidth={13} fill="none" strokeLinecap="round" />
      <path d={`M24 -160 Q44 -120 ${20} ${-108 - shake}`} stroke={sh(p.top)} strokeWidth={13} fill="none" strokeLinecap="round" />
      {p.item === 'maraca' && <g transform={`translate(20,${-112 - shake}) rotate(${-20 + shake * 2})`}><ellipse cx={0} cy={-26} rx={13} ry={17} fill={sh('#e63946')} stroke={st} strokeWidth={3} /><rect x={-3} y={-12} width={6} height={18} fill={sh('#8a5530')} /></g>}
      {p.item === 'pandereta' && <g transform={`translate(-14,${-118 + shake * 0.6}) rotate(${shake})`}><circle r={22} fill={sh('#f4e4c1')} stroke={sh('#8a5530')} strokeWidth={6} />
        {[0, 1, 2, 3].map(q => <circle key={q} cx={Math.cos(q * 1.57) * 22} cy={Math.sin(q * 1.57) * 22} r={5} fill={sh('#d4af37')} />)}</g>}
      {(p.item === 'plate' || p.item === 'natilla') && <g transform="translate(0,-104)"><ellipse rx={26} ry={8} fill={sh('#f4f1ea')} stroke={st} strokeWidth={3} />
        {p.item === 'natilla' ? <rect x={-12} y={-12} width={24} height={10} fill={sh('#c98a3a')} /> : <><circle cx={-8} cy={-8} r={8} fill={sh('#d99a3c')} /><circle cx={8} cy={-8} r={8} fill={sh('#c98a3a')} /></>}</g>}
      {/* cabeza */}
      <g transform={`translate(0,-200)`}>
        {(p.hair === 'long' || p.hair === 'braids') && <path d="M-26 -10 Q-32 40 -24 52 L24 52 Q32 40 26 -10 Z" fill={sh(p.hairC)} />}
        <circle cx={0} cy={0} r={27} fill={sh(p.skin)} stroke={st} strokeWidth={sw} />
        {p.hair === 'short' && <path d="M-27 -4 Q-26 -30 0 -30 Q26 -30 27 -4 Q14 -18 0 -16 Q-14 -18 -27 -4 Z" fill={sh(p.hairC)} />}
        {(p.hair === 'long' || p.hair === 'pony') && <path d="M-28 4 Q-30 -32 0 -32 Q30 -32 28 4 Q20 -16 0 -18 Q-20 -16 -28 4 Z" fill={sh(p.hairC)} />}
        {p.hair === 'pony' && <path d="M24 -16 Q46 -6 40 26" stroke={sh(p.hairC)} strokeWidth={12} fill="none" strokeLinecap="round" />}
        {p.hair === 'bun' && <><path d="M-28 2 Q-30 -32 0 -32 Q30 -32 28 2 Q18 -16 0 -18 Q-18 -16 -28 2 Z" fill={sh(p.hairC)} /><circle cx={0} cy={-36} r={13} fill={sh(p.hairC)} /></>}
        {p.hair === 'curly' && [...Array(9)].map((_, q) => <circle key={q} cx={-24 + q * 6} cy={-22 + Math.abs(q - 4) * 3} r={11} fill={sh(p.hairC)} />)}
        {p.hair === 'gray' && <path d="M-27 -2 Q-26 -30 0 -30 Q26 -30 27 -2 Q14 -18 0 -16 Q-14 -18 -27 -2 Z" fill={sh(p.hairC)} />}
        {p.hair === 'bald' && <path d="M-27 4 Q-28 -10 -22 -12 M27 4 Q28 -10 22 -12" stroke={sh(p.hairC)} strokeWidth={8} />}
        {p.hair === 'cap' && <><path d="M-28 -4 Q-26 -34 0 -34 Q26 -34 28 -4 Z" fill={sh('#d62828')} /><path d="M0 -8 L40 -6" stroke={sh('#d62828')} strokeWidth={8} /></>}
        {p.hair === 'braids' && <><path d="M-28 2 Q-30 -32 0 -32 Q30 -32 28 2 Q18 -16 0 -16 Q-18 -16 -28 2 Z" fill={sh(p.hairC)} />
          <path d="M-26 6 Q-34 30 -30 54 M26 6 Q34 30 30 54" stroke={sh(p.hairC)} strokeWidth={10} fill="none" strokeLinecap="round" />
          <circle cx={-30} cy={50} r={7} fill={sh('#e01e37')} /><circle cx={30} cy={50} r={7} fill={sh('#e01e37')} /></>}
        {!sil && <g>
          <circle cx={-10 + hx} cy={2} r={scared ? 5 : 3.6} fill={scared ? '#fff' : OUT} stroke={OUT} strokeWidth={scared ? 2 : 0} />
          <circle cx={10 + hx} cy={2} r={scared ? 5 : 3.6} fill={scared ? '#fff' : OUT} stroke={OUT} strokeWidth={scared ? 2 : 0} />
          {scared && <><circle cx={-10 + hx} cy={2} r={2} fill={OUT} /><circle cx={10 + hx} cy={2} r={2} fill={OUT} /></>}
          {mouth > 0 ? <ellipse cx={hx * 0.5} cy={14} rx={5} ry={mouth * 0.6} fill="#5a1a1a" /> : <path d={scared ? `M${-6 + hx} 16 q6 -4 12 0` : `M${-7 + hx} 13 q7 5 14 0`} stroke={OUT} strokeWidth={3} fill="none" />}
          <circle cx={-17} cy={9} r={5} fill="#e06a5a" opacity={0.25} /><circle cx={17} cy={9} r={5} fill="#e06a5a" opacity={0.25} />
        </g>}
      </g>
    </g>
  </g>);
};

// abuela Carmen en la mecedora (cuerpo entero chiquito, para la toma ancha)
export const Mecedora: React.FC<{t: number; x: number; y: number; s?: number; rock?: number; carmen?: boolean; sil?: boolean}> = ({t, x, y, s = 1, rock = 1, carmen = false, sil = false}) => {
  const a = Math.sin(t * 2.1) * 6 * rock; const c = (v: string) => sil ? '#000' : v;
  return (<g transform={`translate(${x},${y}) scale(${s}) rotate(${a} 0 -10)`}>
    <path d="M-60 -4 Q0 14 60 -4" stroke={c('#5a3216')} strokeWidth={9} fill="none" strokeLinecap="round" />
    <rect x={-40} y={-90} width={8} height={88} fill={c('#6b3e1f')} transform="rotate(-6)" /><rect x={32} y={-90} width={8} height={88} fill={c('#6b3e1f')} transform="rotate(6)" />
    <path d="M-42 -90 L-48 -240 L22 -248 L34 -90" fill="none" stroke={c('#6b3e1f')} strokeWidth={9} />
    {[0, 1, 2, 3].map(k => <line key={k} x1={-46 + k * 2} y1={-120 - k * 30} x2={28 - k * 2} y2={-124 - k * 30} stroke={c('#7d4a26')} strokeWidth={6} />)}
    <rect x={-48} y={-96} width={90} height={12} fill={c('#8a5530')} />
    {carmen && <g>
      <path d="M-14 -90 L-16 -10 M14 -90 L18 -10" stroke={c('#3a2a2a')} strokeWidth={16} strokeLinecap="round" />
      <path d="M-34 -92 Q-38 -160 -24 -178 Q0 -186 24 -178 Q38 -160 34 -92 Z" fill={c('#2f5d3a')} stroke={sil ? 'none' : OUT} strokeWidth={4} />
      <path d="M-34 -150 L34 -150 L28 -120 L-28 -120 Z" fill={c('#3e7a4c')} />
      <g transform="translate(0,-110)"><ellipse rx={26} ry={8} fill={c('#f4f1ea')} /><rect x={-12} y={-12} width={24} height={10} fill={c('#c98a3a')} /></g>
      <g transform="translate(0,-210)">
        <circle r={27} fill={c('#c9b8a6')} stroke={sil ? 'none' : OUT} strokeWidth={4} />
        <path d="M-28 2 Q-30 -32 0 -32 Q30 -32 28 2 Q18 -16 0 -16 Q-18 -16 -28 2 Z" fill={c('#eeeeea')} />
        <path d="M22 8 Q34 40 20 70" stroke={c('#eeeeea')} strokeWidth={11} fill="none" strokeLinecap="round" />
        <circle cx={-20} cy={-22} r={8} fill={c('#ff6f91')} />
        {!sil && <><circle cx={-10} cy={2} r={3.6} fill={OUT} /><circle cx={10} cy={2} r={3.6} fill={OUT} /><path d="M-8 13 q8 6 16 0" stroke={OUT} strokeWidth={3} fill="none" /></>}
      </g></g>}
  </g>);
};

// ---------- sala ----------
// light: 1 bombillo prendido, 0 solo velitas; out: velas apagadas (0..1)
export const Sala: React.FC<{t: number; light?: number; out?: number; door?: boolean; children?: any}> = ({t, light = 1, out = 0, door = true, children}) => {
  const fl = (1 - out) * (0.85 + 0.15 * Math.sin(t * 17) * Math.sin(t * 5.3));
  return (<g>
    <defs>
      <radialGradient id="candleGlow" cx="0.5" cy="0.78" r="0.75"><stop offset="0" stopColor="#ffb347" stopOpacity={0.55 * fl} /><stop offset="1" stopColor="#ffb347" stopOpacity="0" /></radialGradient>
      <linearGradient id="wallG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9dcc0" /><stop offset="1" stopColor="#d8c49c" /></linearGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#wallG)" />
    <rect y={0} width={1080} height={90} fill="#6b3e1f" />{[...Array(10)].map((_, i) => <rect key={i} x={i * 115} y={0} width={24} height={90} fill="#5a3216" />)}
    <rect y={ROW_Y - 20} width={1080} height={1920 - ROW_Y + 20} fill="#9a5b34" />
    {[...Array(9)].map((_, i) => <line key={i} x1={0} y1={ROW_Y + 20 + i * 90} x2={1080} y2={ROW_Y + 20 + i * 90} stroke="#7d4627" strokeWidth={4} />)}
    <rect y={ROW_Y - 40} width={1080} height={22} fill="#5a3216" />
    {/* ventana con reja verde */}
    <g transform="translate(700,330)"><rect width={230} height={300} fill="#0e1430" stroke="#2f6b3f" strokeWidth={16} />
      {[1, 2, 3].map(k => <line key={k} x1={k * 57} y1={0} x2={k * 57} y2={300} stroke="#2f6b3f" strokeWidth={8} />)}
      <circle cx={170} cy={70} r={22} fill="#f4f1d8" opacity={0.8} /></g>
    {/* puerta abierta a la calle */}
    {door && <g transform="translate(110,480)"><rect width={230} height={ROW_Y - 520} fill="#070a18" stroke="#5a3216" strokeWidth={18} />
      {[...Array(4)].map((_, k) => <circle key={k} cx={40 + k * 50} cy={ROW_Y - 600 + Math.sin(k) * 10} r={6} fill="#ffcf6a" opacity={0.8} />)}
      <path d={`M230 0 L${300} 30 L300 ${ROW_Y - 560} L230 ${ROW_Y - 520} Z`} fill="#2f6b3f" stroke={OUT} strokeWidth={5} /></g>}
    {/* cuadro de la Virgen y guirnalda */}
    <path d="M0 150 Q270 230 540 150 Q810 230 1080 150" stroke="#2f6b3f" strokeWidth={14} fill="none" />
    {[...Array(16)].map((_, i) => <circle key={i} cx={30 + i * 68} cy={150 + 40 * Math.sin((i * 68 + 30) / 540 * Math.PI) ** 2} r={9}
      fill={['#e63946', '#ffd23f', '#3a86ff', '#7dff6a'][i % 4]} opacity={light > 0.5 ? 0.95 : 0.35 + 0.3 * Math.abs(Math.sin(t * 3 + i))} />)}
    {children}
    {/* oscurecer por luz */}
    <rect width={1080} height={1920} fill="#120804" opacity={(1 - light) * (0.55 + 0.4 * out)} />
    <rect width={1080} height={1920} fill="url(#candleGlow)" opacity={1 - light * 0.6} />
  </g>);
};
// sombras de la familia en la pared (fuente de luz: las velitas en el suelo, adelante)
export const Shadows: React.FC<{t: number; who: number[]; out?: number; a?: number}> = ({t, who, out = 0, a = 1}) => {
  const fl = 1 + 0.02 * Math.sin(t * 13) * Math.sin(t * 4.1);
  return (<g opacity={(1 - out) * a * 0.42} transform={`translate(540,1560) scale(${0.97 * fl},${1.75 * fl}) translate(-540,-1560)`}>
    {who.map(i => <Pariente key={i} t={t} p={FAMILY[i]} i={i} sil />)}</g>);
};
// pesebre de musgo con velitas en primer plano
export const Pesebre: React.FC<{t: number; out?: number; y?: number}> = ({t, out = 0, y = 1640}) => (
  <g transform={`translate(540,${y})`}>
    <ellipse cx={0} cy={60} rx={520} ry={90} fill="#2f4a1e" />
    {[...Array(22)].map((_, i) => <ellipse key={i} cx={-480 + i * 46} cy={30 + rnd(i) * 30} rx={50} ry={34} fill={['#3f6b2a', '#4f7d33', '#355a22'][i % 3]} />)}
    <path d="M-120 20 L-120 -100 L0 -170 L120 -100 L120 20 Z" fill="#7a5530" stroke={OUT} strokeWidth={6} />
    <path d="M-150 -90 L0 -190 L150 -90" stroke="#b08850" strokeWidth={16} fill="none" />
    <ellipse cx={0} cy={0} rx={40} ry={16} fill="#e8d6a0" /><circle cx={-60} cy={-40} r={18} fill="#3a86ff" /><circle cx={60} cy={-40} r={18} fill="#c0262d" />
    <path d="M0 -210 l10 24 l26 2 l-20 16 l8 26 l-24 -14 l-24 14 l8 -26 l-20 -16 l26 -2 Z" fill="#ffd23f" opacity={0.9} />
    {[-430, -330, -230, 230, 330, 430].map((cx, i) => <g key={i} transform={`translate(${cx},${10 + (i % 2) * 20})`}>
      <rect x={-10} y={-50} width={20} height={50} fill="#f4f1ea" stroke={OUT} strokeWidth={3} />
      {out < 1 && <><ellipse cx={0} cy={-64} rx={7 * (1 - out)} ry={(15 + 3 * Math.sin(t * 19 + i)) * (1 - out)} fill="#ffcf4a" />
        <circle cx={0} cy={-62} r={40 * (1 - out)} fill="#ffb347" opacity={0.25} /></>}
      {out > 0 && <path d={`M0 -60 q${10 * Math.sin(t * 3 + i)} -40 0 -80 q-10 -40 0 -80`} stroke="#bbb" strokeWidth={4} fill="none" opacity={0.5 * out * (1 - clamp((out - 0.6) * 2))} />}
    </g>)}
  </g>);

// ---------- calle del pueblo de noche ----------
export const Calle: React.FC<{t: number; who?: 0 | 1 | 2; k?: number}> = ({t, who = 0, k = 0}) => (<g>
  <rect width={1080} height={1920} fill="#0b1026" />
  {[...Array(50)].map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 50) * 500} r={1.5 + rnd(i + 3) * 1.5} fill="#fff" opacity={0.5 + 0.5 * Math.sin(t + i)} />)}
  <path d="M0 520 Q200 380 420 470 Q640 330 860 450 Q980 400 1080 430 L1080 700 L0 700 Z" fill="#141b33" />
  {/* fachada blanca con zócalo verde y teja */}
  <rect x={0} y={560} width={1080} height={900} fill="#d9d4c7" />
  <rect x={0} y={1270} width={1080} height={190} fill="#2f6b3f" />
  <path d="M-20 600 L1100 600 L1060 500 L20 500 Z" fill="#a4472a" />{[...Array(24)].map((_, i) => <path key={i} d={`M${i * 46} 500 L${i * 46 - 4} 600`} stroke="#7d3520" strokeWidth={6} />)}
  {/* ventanas cerradas */}
  {[140, 860].map(x => <g key={x} transform={`translate(${x},760)`}><rect x={-90} y={0} width={180} height={260} fill="#2f6b3f" stroke={OUT} strokeWidth={8} />
    <line x1={0} y1={0} x2={0} y2={260} stroke={OUT} strokeWidth={6} /></g>)}
  {/* puerta abierta con luz */}
  <g transform="translate(540,780)">
    <rect x={-130} y={0} width={260} height={680} fill="#ffb347" />
    <rect x={-130} y={0} width={260} height={680} fill="#ffdd99" opacity={0.4 + 0.1 * Math.sin(t * 9)} />
    <path d="M-130 0 L-200 30 L-200 650 L-130 680 Z" fill="#2f6b3f" stroke={OUT} strokeWidth={6} />
    <rect x={-140} y={-10} width={280} height={20} fill="#5a3216" />
    {/* siluetas que entran (de espaldas, a contraluz) */}
    {who >= 1 && <g transform={`translate(${-10 + (1 - k) * -260},${680}) scale(${1 - 0.25 * k})`} opacity={1 - 0.2 * k}>
      <path d="M-34 0 L-28 -230 Q-40 -330 0 -340 Q40 -330 28 -230 L34 0 Z" fill="#120a06" />
      <circle cx={0} cy={-370} r={34} fill="#120a06" />
      <path d="M22 -380 Q40 -330 30 -280" stroke="#120a06" strokeWidth={12} fill="none" />
    </g>}
    {who === 2 && <g transform={`translate(${60 + (1 - k) * -260},${680}) scale(${1 - 0.25 * k})`} opacity={1 - 0.2 * k}>
      <path d="M-22 0 L-18 -140 Q-26 -200 0 -206 Q26 -200 18 -140 L22 0 Z" fill="#120a06" />
      <circle cx={0} cy={-226} r={24} fill="#120a06" />
      <path d="M-20 -224 Q-30 -190 -24 -170 M20 -224 Q30 -190 24 -170" stroke="#120a06" strokeWidth={8} fill="none" />
      <circle cx={-24} cy={-168} r={6} fill="#120a06" /><circle cx={24} cy={-168} r={6} fill="#120a06" />
      <path d="M-30 -150 L-60 -170" stroke="#120a06" strokeWidth={12} strokeLinecap="round" />
    </g>}
  </g>
  {/* faroles en la pared */}
  {[300, 780].map((x, i) => <g key={x} transform={`translate(${x},700)`}><path d="M0 0 L0 40" stroke={OUT} strokeWidth={6} />
    <path d="M-26 40 L26 40 L20 110 L-20 110 Z" fill="#ffcf6a" stroke={OUT} strokeWidth={5} /><circle cx={0} cy={80} r={90} fill="#ffb347" opacity={0.18 + 0.05 * Math.sin(t * 7 + i)} /></g>)}
  {/* andén con velitas y faroles de papel */}
  <rect x={0} y={1460} width={1080} height={460} fill="#4a4a52" />
  {[...Array(40)].map((_, i) => <ellipse key={i} cx={(i % 10) * 115 + (Math.floor(i / 10) % 2) * 55} cy={1520 + Math.floor(i / 10) * 100} rx={50} ry={26} fill="#3a3a42" />)}
  {[...Array(9)].map((_, i) => <g key={'v' + i} transform={`translate(${60 + i * 120},1500)`}>
    <rect x={-22} y={-60} width={44} height={60} rx={6} fill={['#e63946', '#ffd23f', '#3a86ff', '#7dff6a', '#ff8fab'][i % 5]} opacity={0.85} />
    <ellipse cx={0} cy={-44} rx={6} ry={12 + 2 * Math.sin(t * 15 + i)} fill="#fff3c0" /><circle cx={0} cy={-40} r={40} fill="#ffcf6a" opacity={0.2} /></g>)}
</g>);

// ---------- primeros planos ----------
export type LFace = 'proud' | 'count' | 'shock' | 'happy' | 'worried';
export const LuciaFace: React.FC<{t: number; f: LFace; talk?: number; wave?: number; light?: number}> = ({t, f, talk = 0, wave = 0, light = 1}) => {
  const blink = (t * 0.37) % 1 < 0.04 ? 0.1 : 1; const m = talk * Math.abs(Math.sin(t * 13));
  const big = f === 'shock' || f === 'worried';
  return (<g transform={`translate(540,1020) rotate(${Math.sin(t * 0.8) * 2})`}>
    {/* trenzas */}
    {[-1, 1].map(d => <g key={d}><path d={`M${d * 250} -40 Q${d * 330} 200 ${d * 290} 420`} stroke="#1b120c" strokeWidth={70} fill="none" strokeLinecap="round" />
      {[0, 1, 2, 3].map(k => <path key={k} d={`M${d * (262 + k * 10)} ${30 + k * 95} q${d * 30} 30 0 60`} stroke="#3a2416" strokeWidth={8} fill="none" />)}
      <g transform={`translate(${d * 292},430)`}><path d="M0 0 L-60 -40 L-60 40 Z M0 0 L60 -40 L60 40 Z" fill="#e01e37" stroke={OUT} strokeWidth={6} /><circle r={18} fill="#b5152a" stroke={OUT} strokeWidth={5} /></g></g>)}
    {/* saco navideño */}
    <path d="M-360 900 Q-340 470 -150 420 L150 420 Q340 470 360 900 Z" fill="#c0262d" stroke={OUT} strokeWidth={10} />
    <path d="M-300 600 L300 600" stroke="#f4f1ea" strokeWidth={26} strokeDasharray="30 24" />
    {[...Array(6)].map((_, k) => <path key={k} d={`M${-250 + k * 100} 680 l20 -30 l20 30 l-20 30 z`} fill="#f4f1ea" />)}
    <rect x={-70} y={300} width={140} height={140} fill="#b5793f" />
    {/* cara */}
    <ellipse cx={0} cy={0} rx={270} ry={310} fill="#b5793f" stroke={OUT} strokeWidth={10} />
    <path d="M-275 -20 Q-290 -330 0 -340 Q290 -330 275 -20 Q240 -200 60 -230 Q0 -150 -90 -210 Q-220 -170 -275 -20 Z" fill="#1b120c" />
    <path d="M0 -340 L0 -225" stroke="#3a2416" strokeWidth={8} />
    {/* ojos */}
    {[-1, 1].map(d => <g key={d} transform={`translate(${d * 110},-10)`}>
      <ellipse rx={big ? 62 : 52} ry={(big ? 72 : 60) * blink} fill="#fff" stroke={OUT} strokeWidth={7} />
      <circle cx={f === 'count' ? 14 * Math.sin(t * 2) : 0} cy={f === 'happy' ? 4 : 0} r={(big ? 26 : 32) * Math.min(1, blink * 3)} fill="#2a1408" />
      <circle cx={-10} cy={-14} r={9 * blink} fill="#fff" />
      <path d={f === 'worried' ? `M${-60 * d} -110 L${40 * d} -88` : f === 'shock' ? 'M-56 -120 Q0 -140 56 -120' : f === 'happy' ? 'M-50 -100 Q0 -126 50 -100' : 'M-56 -96 Q0 -112 56 -96'} stroke="#1b120c" strokeWidth={16} fill="none" strokeLinecap="round" />
    </g>)}
    <path d="M-12 60 Q0 90 14 64" stroke="#8a5530" strokeWidth={8} fill="none" />
    {[-1, 1].map(d => <circle key={d} cx={d * 170} cy={110} r={46} fill="#e06a5a" opacity={0.3} />)}
    {[...Array(7)].map((_, i) => <circle key={'p' + i} cx={-60 + (i % 4) * 40 + (i > 3 ? 160 : 0) - 80} cy={70 + (i % 3) * 14} r={5} fill="#7d4a26" opacity={0.6} />)}
    {/* boca */}
    {f === 'shock' ? <ellipse cx={0} cy={170} rx={44} ry={56} fill="#4a0d0d" stroke={OUT} strokeWidth={7} />
      : f === 'happy' ? <path d="M-90 140 Q0 250 90 140 Q0 175 -90 140 Z" fill="#4a0d0d" stroke={OUT} strokeWidth={7} />
      : f === 'worried' ? <path d="M-50 180 Q0 150 50 180" stroke={OUT} strokeWidth={9} fill="none" strokeLinecap="round" />
      : <ellipse cx={0} cy={160} rx={36 + m * 10} ry={8 + m * 26} fill="#4a0d0d" stroke={OUT} strokeWidth={6} />}
    {/* mano que saluda / cuenta */}
    {(wave > 0 || f === 'count') && <g transform={`translate(${f === 'count' ? -330 : 330},${f === 'count' ? 360 : 260}) rotate(${wave ? Math.sin(t * 10) * 18 : 0})`}>
      <path d="M0 160 L0 40" stroke="#c0262d" strokeWidth={110} strokeLinecap="round" />
      <ellipse cx={0} cy={0} rx={70} ry={80} fill="#b5793f" stroke={OUT} strokeWidth={8} />
      {[-45, -15, 15, 45].map((fx, k) => <rect key={k} x={fx - 13} y={-150 + Math.abs(fx) * 0.6} width={26} height={(f === 'count' && k > (Math.floor(t * 2) % 4)) ? 50 : 100} rx={13} fill="#b5793f" stroke={OUT} strokeWidth={6} />)}
    </g>}
    <rect x={-600} y={-800} width={1200} height={1800} fill="#120804" opacity={(1 - light) * 0.5} />
  </g>);
};
export const CarmenFace: React.FC<{t: number; look?: number; dim?: number}> = ({t, look = 0, dim = 0}) => {
  const lx = -26 * look;
  return (<g transform="translate(540,960)">
    {/* trenza blanca sobre el hombro */}
    <path d="M200 -60 Q300 200 230 520" stroke="#eeeeea" strokeWidth={78} fill="none" strokeLinecap="round" />
    {[0, 1, 2, 3, 4].map(k => <path key={k} d={`M${220 + k * 8} ${10 + k * 100} q30 30 -6 66`} stroke="#c9c9c2" strokeWidth={8} fill="none" />)}
    {/* ruana verde */}
    <path d="M-460 1000 Q-420 460 -140 400 L140 400 Q420 460 460 1000 Z" fill="#2f5d3a" stroke={OUT} strokeWidth={10} />
    {[...Array(7)].map((_, k) => <line key={k} x1={-400 + k * 130} y1={560} x2={-430 + k * 140} y2={1000} stroke="#3e7a4c" strokeWidth={14} />)}
    <rect x={-70} y={290} width={140} height={130} fill="#c9b8a6" />
    {/* plato de natilla */}
    <g transform="translate(-40,780)"><ellipse rx={260} ry={70} fill="#f4f1ea" stroke={OUT} strokeWidth={8} />
      {[[-90, -40], [0, -50], [90, -40]].map(([x, y], k) => <rect key={k} x={x - 50} y={y - 30} width={100} height={60} rx={8} fill="#c98a3a" stroke="#8a5a20" strokeWidth={4} />)}
      <circle cx={140} cy={-60} r={40} fill="#e0a64a" stroke="#8a5a20" strokeWidth={4} /></g>
    {/* cara: piel un poco gris */}
    <ellipse cx={0} cy={0} rx={250} ry={290} fill="#c9b8a6" stroke={OUT} strokeWidth={10} />
    <path d="M-255 -10 Q-270 -310 0 -320 Q270 -310 255 -10 Q220 -230 0 -240 Q-220 -230 -255 -10 Z" fill="#eeeeea" />
    <g transform="translate(-180,-210)"><circle r={50} fill="#ff6f91" stroke={OUT} strokeWidth={6} />{[...Array(8)].map((_, k) => <circle key={k} cx={Math.cos(k * 0.8) * 28} cy={Math.sin(k * 0.8) * 28} r={14} fill="#ff8fab" />)}</g>
    {[-1, 1].map(d => <circle key={d} cx={d * 255} cy={60} r={26} fill="none" stroke="#d4af37" strokeWidth={9} />)}
    {/* arrugas y ojos */}
    {[-1, 1].map(d => <g key={d} transform={`translate(${d * 100},-20)`}>
      <path d="M-55 -10 Q0 -45 55 -10" fill="#b5a493" />
      <ellipse rx={44} ry={30} fill="#f0ebe0" stroke={OUT} strokeWidth={6} />
      <circle cx={lx} cy={2} r={20} fill="#3a2a20" /><circle cx={lx - 6} cy={-6} r={6} fill="#fff" opacity={0.6} />
      <path d={`M${d * 50} 14 l${d * 24} 10 M${d * 50} 0 l${d * 28} -2`} stroke="#8a7a6a" strokeWidth={4} />
      <path d="M-50 -60 Q0 -76 50 -60" stroke="#d8d8d2" strokeWidth={12} fill="none" strokeLinecap="round" />
    </g>)}
    <path d="M-14 60 Q0 90 16 62" stroke="#8a7a6a" strokeWidth={7} fill="none" />
    <path d="M-80 150 Q0 200 80 150" stroke={OUT} strokeWidth={9} fill="none" strokeLinecap="round" />
    <path d="M-120 130 q-10 30 10 50 M120 130 q10 30 -10 50" stroke="#a89888" strokeWidth={5} fill="none" />
    <rect x={-600} y={-800} width={1200} height={1800} fill="#0a0604" opacity={dim} />
  </g>);
};
export const Retrato: React.FC<{t: number}> = ({t}) => (<g>
  <rect width={1080} height={1920} fill="#d8c49c" />
  <rect width={1080} height={1920} fill="#120804" opacity={0.45} />
  <g transform="translate(540,820)">
    <rect x={-300} y={-380} width={600} height={760} fill="#6b3e1f" stroke={OUT} strokeWidth={12} />
    <defs><clipPath id="fotoClip"><rect x={-250} y={-330} width={500} height={660} /></clipPath></defs><rect x={-250} y={-330} width={500} height={660} fill="#cdbfa6" />
    <g clipPath="url(#fotoClip)"><g style={{filter: 'grayscale(1)'}} transform="translate(0,40) scale(0.62) translate(-540,-960)"><CarmenFace t={0} /></g></g>
    {/* moño negro de luto */}
    <g transform="translate(220,-330)"><path d="M0 0 L-90 -60 L-90 60 Z M0 0 L90 -60 L90 60 Z" fill="#0a0a0a" /><circle r={26} fill="#0a0a0a" />
      <path d="M-10 20 L-50 150 M10 20 L50 150" stroke="#0a0a0a" strokeWidth={26} /></g>
  </g>
  <g transform="translate(540,1330)"><rect x={-26} y={-110} width={52} height={110} fill="#f4f1ea" stroke={OUT} strokeWidth={4} />
    <ellipse cx={0} cy={-130} rx={12} ry={24 + 4 * Math.sin(t * 17)} fill="#ffcf4a" /><circle cx={0} cy={-120} r={120} fill="#ffb347" opacity={0.22} /></g>
</g>);

// número grande del conteo (ámbar)
export const BigNum: React.FC<{t: number; t0: number; n: string; y?: number; col?: string; s?: number}> = ({t, t0, n, y = 420, col = '#ffcf4a', s = 1}) => {
  const a = ramp(t, t0, 0.2); if (a <= 0) return null; const pop = 1 + 0.4 * Math.max(0, 1 - (t - t0) / 0.3);
  return (<div style={{position: 'absolute', top: y, width: 1080, textAlign: 'center', opacity: a, transform: `scale(${pop * s})`, fontFamily: F, fontWeight: 900, fontSize: 300,
    color: col, WebkitTextStroke: '16px #1c120c', paintOrder: 'stroke fill', lineHeight: 1, textShadow: '0 0 60px rgba(255,180,70,.6)'}}>{n}</div>);
};
// numeritos encima de cada cabeza (conteo)
export const HeadCount: React.FC<{t: number; t0: number; dt: number; xs: number[]; y: number; col?: string}> = ({t, t0, dt, xs, y, col = '#ffcf4a'}) => (<g>
  {xs.map((x, i) => { const a = ramp(t, t0 + i * dt, 0.12); if (a <= 0) return null;
    return <text key={i} x={x} y={y - 12 * a} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={46} fill={col} stroke={OUT} strokeWidth={8} paintOrder="stroke" opacity={a}>{i + 1}</text>; })}</g>);
export {ease};
