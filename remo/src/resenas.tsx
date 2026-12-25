// Kit «RESEÑAS DE LA FINCA» (27-dic): finca de tierra caliente de noche con la piscina TURQUESA, la cosa que nada (solo sombra bajo el agua),
// el celular con la app INVENTADA «VERANEO» (tarjetas de reseña con estrellas), manos de Sebastián y gotas que caen SOBRE la pantalla (lentes que deforman).
// Paleta: verde selva casi negro + turquesa de piscina + amarillo farol + app crema con estrellas mostaza.
import React from 'react';
import {clamp, ease, ramp} from './kit';

export const NOCHE = '#06130e', SELVA = '#0e271c', TURQ = '#36e0d6', TURQ2 = '#0f8f96', FAROL = '#ffd24a', CREMA = '#fbf3e1', MOSTAZA = '#e2a62a', INK = '#1b1a17', GRIS = '#c9c2b2', CORAL = '#ef6f5a';
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

// ---------------- la piscina en perspectiva ----------------
export const POOL = {ty: 1080, by: 1760, tl: 250, tr: 830, bl: 40, br: 1040};
const poolPt = (u: number, v: number) => { // u 0..1 izq→der, v 0..1 fondo→cerca
  const y = lerp(POOL.ty, POOL.by, v); const l = lerp(POOL.tl, POOL.bl, v), r = lerp(POOL.tr, POOL.br, v); return {x: lerp(l, r, u), y, s: lerp(0.55, 1.15, v)}; };
const POOL_D = `M${POOL.tl} ${POOL.ty} L${POOL.tr} ${POOL.ty} L${POOL.br} ${POOL.by} L${POOL.bl} ${POOL.by} Z`;

// la cosa que nada: silueta larguísima bajo el agua, brazos estirados adelante (solo sombra + ondas en la superficie)
export const Cosa: React.FC<{t: number; x: number; y: number; s?: number; rot?: number; a?: number; id?: string}> = ({t, x, y, s = 1, rot = 0, a = 0.8, id = 'c'}) => {
  const sw = Math.sin(t * 3.1) * 6, kick = Math.sin(t * 4.4);
  return (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={a}>
    <defs><filter id={`blur${id}`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={7} /></filter></defs>
    <g filter={`url(#blur${id})`} fill="#03282a">
      {/* brazos larguísimos hacia adelante, con dedos abiertos */}
      <path d={`M60 -14 Q260 ${-40 + sw} 430 ${-30 + sw} L450 ${-22 + sw} Q260 ${-22 + sw} 60 2 Z`} />
      <path d={`M60 14 Q260 ${40 - sw} 440 ${34 - sw} L455 ${44 - sw} Q260 ${30 - sw} 60 26 Z`} />
      {[-1, 0, 1].map(k => <path key={'a' + k} d={`M440 ${-28 + sw} l60 ${k * 18 - 6}`} stroke="#03282a" strokeWidth={8} strokeLinecap="round" />)}
      {[-1, 0, 1].map(k => <path key={'b' + k} d={`M450 ${38 - sw} l60 ${k * 18 + 8}`} stroke="#03282a" strokeWidth={8} strokeLinecap="round" />)}
      <ellipse cx={30} cy={0} rx={48} ry={34} />
      <ellipse cx={-190} cy={0} rx={230} ry={38} />
      <path d={`M-400 -10 Q-560 ${-30 + kick * 18} -700 ${-20 + kick * 26} L-700 ${-6 + kick * 26} Q-560 ${-12 + kick * 18} -400 10 Z`} />
      <path d={`M-400 10 Q-560 ${34 - kick * 18} -690 ${40 - kick * 26} L-690 ${54 - kick * 26} Q-560 ${46 - kick * 18} -400 26 Z`} />
    </g>
  </g>);
};

// finca de tierra caliente de noche: palmas, cordillera, kiosko con la familia y la piscina iluminada
export const Finca: React.FC<{t: number; thing?: number; thingA?: number; fam?: number; empty?: number; floats?: number; pull?: number; light?: number; id?: string}> =
  ({t, thing = -1, thingA = 0.8, fam = 6, empty = 0, floats = 0, pull = 0, light = 1, id = 'f'}) => {
  const th = thing >= 0 ? poolPt(lerp(0.08, 0.9, thing), lerp(0.25, 0.7, thing)) : null;
  return (<g>
    <defs>
      <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#030b08" /><stop offset="1" stopColor="#123324" /></linearGradient>
      <linearGradient id={`agua${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#14a9ad" /><stop offset="0.55" stopColor={TURQ} /><stop offset="1" stopColor="#7ff5ea" /></linearGradient>
      <radialGradient id={`glow${id}`}><stop offset="0" stopColor={FAROL} stopOpacity={0.75} /><stop offset="1" stopColor={FAROL} stopOpacity={0} /></radialGradient>
      <radialGradient id={`pglow${id}`}><stop offset="0" stopColor={TURQ} stopOpacity={0.5} /><stop offset="1" stopColor={TURQ} stopOpacity={0} /></radialGradient>
      <radialGradient id={`lamp${id}`}><stop offset="0" stopColor="#ffffff" stopOpacity={0.95} /><stop offset="0.3" stopColor="#c9fff9" stopOpacity={0.6} /><stop offset="1" stopColor="#c9fff9" stopOpacity={0} /></radialGradient>
      <clipPath id={`pool${id}`}><path d={POOL_D} /></clipPath>
    </defs>
    <rect x={-200} y={-200} width={1480} height={2400} fill={`url(#sky${id})`} />
    {[...Array(40)].map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 50) * 560} r={1.5 + rnd(i + 9) * 2.5} fill="#e9fff4" opacity={0.25 + 0.5 * Math.abs(Math.sin(t * (0.6 + rnd(i)) + i))} />)}
    <path d="M-100 760 L80 640 L210 700 L360 590 L520 690 L650 610 L820 700 L960 630 L1180 720 L1180 900 L-100 900 Z" fill="#0b2219" />
    {/* palmas */}
    {[[110, 1120, 1.0, -1], [960, 1100, 1.15, 1], [1040, 1180, 0.8, 1]].map(([px, py, ps, dir], i) => (<g key={i} transform={`translate(${px},${py}) scale(${ps})`}>
      <path d={`M-14 0 Q${dir * 40} -350 ${dir * 20} -700 L${dir * 20 + 22} -700 Q${dir * 60} -350 14 0 Z`} fill="#071a12" />
      {[...Array(7)].map((_, k) => { const a = -170 + k * 28 + Math.sin(t * 0.9 + k) * 3; const r = 260;
        return <path key={k} d={`M${dir * 30} -700 Q${dir * 30 + Math.cos(a * Math.PI / 180) * r * 0.6} ${-700 + Math.sin(a * Math.PI / 180) * r * 0.6 - 40} ${dir * 30 + Math.cos(a * Math.PI / 180) * r} ${-700 + Math.sin(a * Math.PI / 180) * r + 60}`}
          stroke="#071a12" strokeWidth={26} fill="none" strokeLinecap="round" />; })}
    </g>))}
    <rect x={-200} y={960} width={1480} height={1200} fill={SELVA} />
    {/* kiosko con techo de palma y la familia */}
    <g transform="translate(300,0)">
      <circle cx={0} cy={760} r={260} fill={`url(#glow${id})`} opacity={0.55 * light} />
      <path d="M-230 720 L0 590 L230 720 Z" fill="#4a3216" stroke="#2a1b0b" strokeWidth={6} />
      {[...Array(9)].map((_, k) => <path key={k} d={`M${-200 + k * 50} 712 L0 600`} stroke="#6b4a22" strokeWidth={4} opacity={0.7} />)}
      {[-190, 190].map(x => <rect key={x} x={x - 8} y={715} width={16} height={260} fill="#2a1b0b" />)}
      <line x1={0} y1={700} x2={0} y2={745} stroke="#222" strokeWidth={3} />
      <circle cx={0} cy={752} r={12} fill={FAROL} />
      <path d="M-180 800 Q-100 850 -20 800" stroke="#d65f4a" strokeWidth={10} fill="none" />
      {[0, 1, 2, 3, 4, 5].map(i => { const x = -160 + i * 64; const vis = i < fam; const col = ['#f2c14e', CORAL, '#7bc96f', '#9a7be0', '#5fb7e0', '#e88fb4'][i];
        const isEmpty = empty > 0 && i === 5;
        return (<g key={i}>
          <rect x={x - 22} y={930} width={44} height={8} fill="#c9b48a" opacity={0.8} />
          <rect x={x - 20} y={938} width={6} height={36} fill="#c9b48a" opacity={0.8} /><rect x={x + 14} y={938} width={6} height={36} fill="#c9b48a" opacity={0.8} />
          {vis && !isEmpty && <g opacity={light * 0.95}>
            <rect x={x - 18} y={868} width={36} height={64} rx={14} fill={col} />
            <circle cx={x} cy={850 + Math.sin(t * 1.3 + i) * 1.5} r={18} fill="#7a4a2c" />
          </g>}
        </g>); })}
    </g>
    {/* huellas mojadas de la silla vacía hasta la piscina */}
    {empty > 0 && [...Array(9)].map((_, k) => { const p = k / 8; const x = lerp(470, 600, p) + (k % 2 ? 16 : -16), y = lerp(990, 1090, p);
      return <ellipse key={k} cx={x} cy={y} rx={9 + p * 5} ry={5 + p * 3} fill="#6fd6cc" opacity={empty * 0.55} />; })}
    {/* borde de baldosa */}
    <path d={`M${POOL.tl - 60} ${POOL.ty - 30} L${POOL.tr + 60} ${POOL.ty - 30} L${POOL.br + 120} ${POOL.by + 60} L${POOL.bl - 120} ${POOL.by + 60} Z`} fill="#6f8a80" />
    <ellipse cx={540} cy={1420} rx={720} ry={520} fill={`url(#pglow${id})`} />
    <path d={POOL_D} fill={`url(#agua${id})`} />
    <g clipPath={`url(#pool${id})`}>
      <ellipse cx={540} cy={1700} rx={260} ry={90} fill={`url(#lamp${id})`} />
      <ellipse cx={540} cy={1110} rx={130} ry={40} fill={`url(#lamp${id})`} opacity={0.7} />
      {th && <Cosa t={t} x={th.x} y={th.y} s={th.s} rot={8} a={thingA} id={id} />}
      {[...Array(14)].map((_, k) => { const y = lerp(POOL.ty + 20, POOL.by - 10, k / 13); const ph = t * 1.4 + k * 0.7;
        return <path key={k} d={`M0 ${y} ${[...Array(12)].map((__, j) => `Q${j * 100 + 50} ${y + Math.sin(ph + j) * (4 + k * 0.6)} ${j * 100 + 100} ${y}`).join(' ')}`}
          stroke="#e8fffb" strokeWidth={2 + k * 0.25} fill="none" opacity={0.35} />; })}
      {th && [0, 1, 2].map(k => { const ph = ((t * 0.9 + k / 3) % 1); return <ellipse key={k} cx={th.x + 30 * th.s} cy={th.y} rx={(40 + ph * 160) * th.s} ry={(10 + ph * 40) * th.s} stroke="#e8fffb" strokeWidth={4} fill="none" opacity={(1 - ph) * 0.6 * thingA} />; })}
      {/* flotadores */}
      {floats > 0 && <g opacity={floats}>
        <g transform={`translate(${380},${1330 + Math.sin(t * 1.7) * 6}) scale(${1 - 0.6 * pull}) translate(0,${pull * 60})`} opacity={1 - pull}>
          <ellipse cx={0} cy={0} rx={70} ry={28} fill="none" stroke="#ff8a3d" strokeWidth={26} />
          {[0, 1, 2, 3].map(k => <path key={k} d={`M${Math.cos(k * 1.57) * 70} ${Math.sin(k * 1.57) * 28} l0 0`} stroke="#fff" strokeWidth={26} strokeLinecap="round" />)}
        </g>
        <g transform={`translate(${690},${1250 + Math.sin(t * 1.5 + 1) * 6})`}>
          <ellipse cx={0} cy={0} rx={66} ry={30} fill="#ffd94a" stroke="#b8901c" strokeWidth={4} />
          <circle cx={46} cy={-34} r={24} fill="#ffd94a" stroke="#b8901c" strokeWidth={4} /><path d="M66 -34 l22 4 l-22 6 Z" fill="#ff8a3d" /><circle cx={52} cy={-40} r={4} fill={INK} />
        </g>
        {pull > 0 && [0, 1].map(k => { const ph = clamp(pull * 1.2 - k * 0.2); return <ellipse key={k} cx={380} cy={1335} rx={40 + ph * 140} ry={14 + ph * 40} stroke="#fff" strokeWidth={5} fill="none" opacity={(1 - ph) * 0.8} />; })}
      </g>}
    </g>
    {/* faroles */}
    {[[600, 1010, 0.8], [1010, 1210, 1.2], [80, 1260, 1.1]].map(([x, y, s], i) => (<g key={i} transform={`translate(${x},${y}) scale(${s})`}>
      <circle cx={0} cy={-150} r={120} fill={`url(#glow${id})`} opacity={(0.75 + 0.1 * Math.sin(t * 7 + i * 3)) * light} />
      <rect x={-5} y={-140} width={10} height={140} fill="#1a1410" />
      <path d="M-22 -150 L22 -150 L16 -186 L-16 -186 Z" fill={FAROL} stroke="#1a1410" strokeWidth={5} />
      <path d="M-26 -186 L26 -186 L0 -204 Z" fill="#1a1410" />
    </g>))}
  </g>);
};

// ---------------- la app «VERANEO» ----------------
export const Star: React.FC<{x: number; y: number; r: number; on: boolean; k?: number}> = ({x, y, r, on, k = 1}) => {
  const d = [...Array(10)].map((_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; return `${i ? 'L' : 'M'}${(x + Math.cos(a) * rr).toFixed(1)} ${(y + Math.sin(a) * rr).toFixed(1)}`; }).join(' ') + 'Z';
  const sc = 1 + 0.5 * Math.max(0, 1 - k) * (k > 0 ? 1 : 0);
  return <path d={d} fill={on ? MOSTAZA : '#d9d2c3'} stroke={on ? '#9c6e12' : '#bdb5a5'} strokeWidth={3} transform={`translate(${x},${y}) scale(${sc}) translate(${-x},${-y})`} opacity={k > 0 ? 1 : 0.0} />;
};
export const Stars: React.FC<{x: number; y: number; n: number; r?: number; t?: number; t0?: number; gap?: number}> = ({x, y, n, r = 22, t = 99, t0 = -99, gap = 0.12}) => (<g>
  {[0, 1, 2, 3, 4].map(i => <Star key={i} x={x + i * r * 2.3} y={y} r={r} on={i < n} k={t0 < -50 ? 1 : ramp(t, t0 + i * gap, 0.15)} />)}</g>);

export type AvatarKind = 'patricia' | 'fabio' | 'liliana' | 'ortiz' | 'sebas';
export const Avatar: React.FC<{kind: AvatarKind; x: number; y: number; r?: number}> = ({kind, x, y, r = 44}) => {
  const s = r / 44; const bg = {patricia: '#f6c9b8', fabio: '#bfe3d0', liliana: '#d9cff6', ortiz: '#ffe3a3', sebas: '#bfeef0'}[kind];
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={44} fill={bg} stroke={INK} strokeWidth={4} />
    {kind === 'ortiz' ? [[-20, -8], [0, -12], [20, -8], [-26, 14], [0, 12], [26, 14]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={9} fill={['#7a4a2c', '#5c3a22', '#a36a44'][i % 3]} />) : <g>
      <path d="M-30 44 Q-30 18 0 18 Q30 18 30 44 Z" fill={{patricia: '#8a5bc4', fabio: '#3d7a5a', liliana: CORAL, sebas: CORAL, ortiz: ''}[kind]} />
      {kind === 'sebas' && [0, 1].map(k => <rect key={k} x={-30} y={28 + k * 9} width={60} height={4} fill={CREMA} />)}
      <circle cx={0} cy={-4} r={18} fill={kind === 'fabio' ? '#c58a5c' : kind === 'patricia' ? '#e0ac86' : '#a36a44'} />
      {kind === 'patricia' && <><path d="M-22 -4 Q-24 -28 0 -28 Q24 -28 22 -4 L18 -12 Q0 -20 -18 -12 Z" fill="#b9b4ae" /><rect x={-15} y={-9} width={12} height={8} rx={3} fill="none" stroke="#d0302a" strokeWidth={3} /><rect x={3} y={-9} width={12} height={8} rx={3} fill="none" stroke="#d0302a" strokeWidth={3} /></>}
      {kind === 'fabio' && <><path d="M-10 5 Q0 1 10 5" stroke="#eee" strokeWidth={5} fill="none" /><path d="M-18 -8 Q-20 -18 -14 -20 M18 -8 Q20 -18 14 -20" stroke="#ddd" strokeWidth={4} fill="none" /></>}
      {kind === 'liliana' && <><path d="M-19 -4 Q-20 -24 0 -24 Q20 -24 19 -4 L14 -14 Q0 -20 -14 -14 Z" fill="#2a1a12" /><circle cx={0} cy={-30} r={10} fill="#2a1a12" /><circle cx={-18} cy={4} r={3} fill={MOSTAZA} /><circle cx={18} cy={4} r={3} fill={MOSTAZA} /></>}
      {kind === 'sebas' && <><path d="M-19 -6 Q-20 -24 0 -24 Q20 -24 19 -6 L14 -15 Q0 -19 -14 -15 Z" fill="#1d120c" /><circle cx={6} cy={-28} r={8} fill="#1d120c" /><path d="M-14 4 Q0 18 14 4 Q12 12 0 14 Q-12 12 -14 4 Z" fill="#1d120c" /></>}
    </g>}
  </g>);
};

export type Review = {year: string; stars: number; name: string; who: AvatarKind; text: string[]; photo?: 'dia' | 'familia'};
const CARD_W = 700;
export const cardH = (r: Review) => 200 + r.text.length * 50 + (r.photo ? 230 : 0);
// tarjeta de reseña; `typed` 0..1 escribe el texto letra por letra; `hl` resalta el nombre; `t0s` hace saltar las estrellas
export const Card: React.FC<{r: Review; x: number; y: number; t?: number; typed?: number; hl?: number; t0s?: number; dateHl?: number; fam?: number; glow?: number}> =
  ({r, x, y, t = 0, typed = 1, hl = 0, t0s = -99, dateHl = 0, fam = 5, glow = 0}) => {
  const h = cardH(r); const all = r.text.join('\n'); const nch = Math.floor(all.length * clamp(typed)); let left = nch;
  return (<g transform={`translate(${x},${y})`}>
    {glow > 0 && <rect x={-10} y={-10} width={CARD_W + 20} height={h + 20} rx={40} fill="none" stroke={CORAL} strokeWidth={10} opacity={glow} />}
    <rect x={0} y={6} width={CARD_W} height={h} rx={32} fill="#00000033" />
    <rect x={0} y={0} width={CARD_W} height={h} rx={32} fill="#fffaf0" stroke="#e7dcc4" strokeWidth={3} />
    <Avatar kind={r.who} x={70} y={74} r={44} />
    {hl > 0 && <rect x={128} y={34} width={300 * hl} height={52} rx={10} fill="#ffe08a" opacity={0.9} />}
    <text x={136} y={74} fontFamily="Montserrat" fontWeight={800} fontSize={36} fill={INK}>{r.name}</text>
    {dateHl > 0 && <rect x={128} y={92} width={260 * dateHl} height={40} rx={10} fill="#ffb3a6" opacity={0.9} />}
    <text x={136} y={122} fontFamily="Montserrat" fontWeight={600} fontSize={28} fill="#7d7566">{r.year}</text>
    <Stars x={460} y={70} n={r.stars} r={20} t={t} t0={t0s} />
    {r.text.map((ln, i) => { const show = ln.slice(0, Math.max(0, left)); left -= ln.length + 1;
      return <text key={i} x={36} y={200 + i * 50} fontFamily="Montserrat" fontWeight={700} fontSize={38} fill={INK}>{show}{typed < 1 && show.length < ln.length && show.length > 0 && Math.floor(t * 3) % 2 ? '|' : ''}</text>; })}
    {r.photo === 'dia' && <g transform={`translate(36,${200 + r.text.length * 50 - 10})`}>
      <rect width={628} height={200} rx={18} fill="#9fe3f6" /><rect y={110} width={628} height={90} rx={0} fill="#46d3ea" /><rect y={100} width={628} height={14} fill="#e9e1cc" />
      <circle cx={540} cy={50} r={30} fill="#fff1a0" /><path d="M80 110 Q90 30 70 10 M70 10 q-40 -6 -60 10 M70 10 q40 -10 60 8 M70 10 q-20 20 -40 40 M70 10 q24 18 34 44" stroke="#2c7a3a" strokeWidth={10} fill="none" strokeLinecap="round" />
      {[0, 1, 2].map(k => <path key={k} d={`M${200 + k * 120} 150 q30 -10 60 0`} stroke="#fff" strokeWidth={5} fill="none" />)}
    </g>}
    {r.photo === 'familia' && <g transform={`translate(36,${200 + r.text.length * 50 - 10})`}>
      {[0, 1].map(k => <g key={k} transform={`translate(${k * 324},0)`}>
        <rect width={304} height={200} rx={18} fill={k ? '#24453a' : '#ffd98a'} />
        <text x={152} y={40} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={24} fill={k ? '#cfe' : '#6b4a12'}>{k ? '1 ENE · SALIMOS' : '30 DIC · LLEGAMOS'}</text>
        {[0, 1, 2, 3, 4, 5].map(i => { const on = k === 0 || i < fam; const cx = 32 + i * 48;
          return on ? <g key={i}><circle cx={cx} cy={98} r={16} fill="#7a4a2c" /><rect x={cx - 18} y={116} width={36} height={58} rx={12} fill={['#f2c14e', CORAL, '#7bc96f', '#9a7be0', '#5fb7e0', '#e88fb4'][i]} /></g>
            : <g key={i}><circle cx={cx} cy={98} r={16} fill="none" stroke="#9fd" strokeWidth={3} strokeDasharray="5 5" /><rect x={cx - 18} y={116} width={36} height={58} rx={12} fill="none" stroke="#9fd" strokeWidth={3} strokeDasharray="5 5" /></g>; })}
      </g>)}
    </g>}
  </g>);
};

// pantalla de la app: encabezado, ficha de la finca y lista de reseñas que se desplaza (scroll en px)
export const SCR_W = 760, SCR_H = 1440;
export const AppScreen: React.FC<{t: number; scroll?: number; children?: any; head?: boolean}> = ({t, scroll = 0, children, head = true}) => (<g>
  <rect width={SCR_W} height={SCR_H} fill={CREMA} />
  <g transform={`translate(0,${-scroll})`}>
    {head && <g>
      <rect x={0} y={90} width={SCR_W} height={360} fill="#0f6f74" />
      <rect x={0} y={330} width={SCR_W} height={120} fill={TURQ} /><rect x={0} y={320} width={SCR_W} height={14} fill="#e9e1cc" />
      <path d="M90 330 Q100 200 80 150 M80 150 q-50 -6 -70 14 M80 150 q50 -12 74 10 M80 150 q-24 26 -50 50 M80 150 q30 22 40 54" stroke="#0b2a1e" strokeWidth={12} fill="none" strokeLinecap="round" />
      <circle cx={640} cy={160} r={34} fill={FAROL} opacity={0.9} />
      <text x={36} y={520} fontFamily="Montserrat" fontWeight={900} fontSize={44} fill={INK}>Finca Los Guayacanes</text>
      <text x={36} y={572} fontFamily="Montserrat" fontWeight={600} fontSize={30} fill="#7d7566">Piscina · Kiosko · 6 huéspedes</text>
      <Star x={50} y={622} r={20} on /><text x={82} y={634} fontFamily="Montserrat" fontWeight={800} fontSize={32} fill={INK}>2,1 · Reseñas</text>
    </g>}
    {children}
  </g>
  {/* barra de la app (fija) */}
  <rect width={SCR_W} height={90} fill="#fffaf0" /><rect y={88} width={SCR_W} height={3} fill="#e7dcc4" />
  <circle cx={56} cy={48} r={22} fill={MOSTAZA} /><path d="M30 56 q13 -10 26 0 t26 0" stroke="#0f8f96" strokeWidth={6} fill="none" />
  <text x={94} y={62} fontFamily="Montserrat" fontWeight={900} fontSize={36} fill={INK} letterSpacing={3}>VERANEO</text>
  <text x={710} y={60} textAnchor="end" fontFamily="Montserrat" fontWeight={700} fontSize={28} fill="#7d7566">{`11:4${Math.min(9, 7 + Math.floor(t / 12))} p. m.`}</text>
</g>);

// notificación que baja
export const Notif: React.FC<{t: number; t0: number}> = ({t, t0}) => { const k = ramp(t, t0, 0.3); if (k <= 0) return null;
  return (<g transform={`translate(20,${lerp(-200, 110, k)})`}>
    <rect width={720} height={150} rx={30} fill="#1b1a17" opacity={0.95} />
    <circle cx={64} cy={75} r={30} fill={MOSTAZA} /><path d="M38 84 q13 -10 26 0 t26 0" stroke="#0f8f96" strokeWidth={6} fill="none" />
    <text x={116} y={62} fontFamily="Montserrat" fontWeight={800} fontSize={30} fill="#fff">VERANEO · ahora</text>
    <text x={116} y={110} fontFamily="Montserrat" fontWeight={600} fontSize={27} fill="#e9e1cc">Nueva reseña: Finca Los Guayacanes</text>
  </g>); };

// reflejo de Sebastián en el vidrio (pelo mojado pegado a la frente, gotas que escurren)
export const Reflejo: React.FC<{t: number; a: number}> = ({t, a}) => a <= 0 ? null : (<g opacity={a}>
  <ellipse cx={380} cy={600} rx={210} ry={270} fill="#bff" opacity={0.08} /><ellipse cx={380} cy={600} rx={210} ry={270} fill="none" stroke="#bff" strokeWidth={8} opacity={0.8} /><path d="M240 860 Q380 960 520 860 L560 1100 L200 1100 Z" fill="#bff" opacity={0.1} />
  <path d="M175 500 Q170 320 380 320 Q590 320 585 500 Q560 400 380 395 Q200 400 175 500 Z" fill="#cffffb" opacity={0.45} />
  {[[205, 470, 560], [250, 420, 570], [300, 405, 545], [350, 400, 565], [400, 400, 545], [450, 405, 560], [500, 420, 540], [550, 460, 565]].map(([x, y0, y1], i) => (
    <path key={'h' + i} d={`M${x} ${y0} Q${x + (i % 2 ? 10 : -10)} ${(y0 + y1) / 2} ${x + (i < 4 ? -4 : 4)} ${y1}`} stroke="#cffffb" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.6} />))}
  {[[246, 575], [346, 570], [450, 565], [500, 545], [554, 570]].map(([x, y], i) => { const d = ((t * 0.8 + i * 0.37) % 1);
    return <circle key={i} cx={x} cy={y + d * 120} r={7} fill="#e8ffff" opacity={1 - d} />; })}
  <path d="M276 640 Q310 620 344 640 Q310 652 276 640 Z" fill="none" stroke="#cffffb" strokeWidth={5} opacity={0.7} /><path d="M416 640 Q450 620 484 640 Q450 652 416 640 Z" fill="none" stroke="#cffffb" strokeWidth={5} opacity={0.7} />
  <path d="M320 730 Q380 760 440 730" stroke="#cffffb" strokeWidth={6} fill="none" opacity={0.6} />
</g>);

// celular con la pantalla recortada y GOTAS que caen sobre el vidrio: cada gota es una lente que agranda lo que hay debajo
export type Drop = {x: number; y: number; t0: number; r: number};
export const Phone: React.FC<{t: number; x: number; y: number; s?: number; rot?: number; screen: React.ReactNode; drops?: Drop[]; dim?: number; id?: string; over?: React.ReactNode}> =
  ({t, x, y, s = 1, rot = 0, screen, drops = [], dim = 0, id = 'p', over}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <defs><clipPath id={`scr${id}`}><rect x={20} y={30} width={SCR_W} height={SCR_H} rx={50} /></clipPath>
    {drops.map((d, i) => { const k = ramp(t, d.t0, 0.12); const yy = d.y + Math.min(70, Math.max(0, t - d.t0 - 0.3) * 18); return <clipPath key={i} id={`dr${id}${i}`}><ellipse cx={20 + d.x} cy={30 + yy} rx={d.r * k} ry={d.r * k * 1.08} /></clipPath>; })}
  </defs>
  <rect x={-6} y={6} width={812} height={1512} rx={76} fill="#00000066" />
  <rect x={0} y={0} width={800} height={1500} rx={72} fill="#111214" stroke="#2c2e33" strokeWidth={6} />
  <g clipPath={`url(#scr${id})`}>
    <g transform="translate(20,30)">{screen}</g>
    <rect x={20} y={30} width={SCR_W} height={SCR_H} fill="#000" opacity={dim} />
    {over && <g transform="translate(20,30)">{over}</g>}
    {drops.map((d, i) => { if (t < d.t0) return null; const yy = d.y + Math.min(70, Math.max(0, t - d.t0 - 0.3) * 18); const cx = 20 + d.x, cy = 30 + yy;
      return (<g key={i}>
        <g clipPath={`url(#dr${id}${i})`}><g transform={`translate(${cx},${cy}) scale(1.45) translate(${-cx},${-cy})`}><g transform="translate(20,30)">{screen}</g>
          <rect x={20} y={30} width={SCR_W} height={SCR_H} fill="#000" opacity={dim} /></g>
          <rect x={cx - d.r} y={cy - d.r} width={d.r * 2} height={d.r * 2} fill="#7fe8f0" opacity={0.12} /></g>
        <ellipse cx={cx} cy={cy} rx={d.r * ramp(t, d.t0, 0.12)} ry={d.r * 1.08 * ramp(t, d.t0, 0.12)} fill="none" stroke="#0b3a40" strokeWidth={3} opacity={0.45} />
        <ellipse cx={cx - d.r * 0.35} cy={cy - d.r * 0.4} rx={d.r * 0.22} ry={d.r * 0.14} fill="#fff" opacity={0.85} />
        <path d={`M${cx - d.r * 0.6} ${cy + d.r * 0.55} Q${cx} ${cy + d.r * 0.95} ${cx + d.r * 0.6} ${cy + d.r * 0.55}`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.5} />
        {t - d.t0 > 0.3 && <path d={`M${cx} ${30 + d.y} L${cx} ${cy - d.r * 0.8}`} stroke="#bff6ff" strokeWidth={d.r * 0.5} strokeLinecap="round" opacity={0.25} />}
      </g>); })}
  </g>
  <rect x={300} y={44} width={200} height={34} rx={17} fill="#111214" />
</g>);

// manos de Sebastián agarrando el celular (dedos arrugados de agua con `wet`)
export const Manos: React.FC<{x: number; y: number; s?: number; wet?: number}> = ({x, y, s = 1, wet = 0}) => {
  const sk = wet > 0.5 ? '#a8968c' : '#9a6a4a', sk2 = wet > 0.5 ? '#8c7a72' : '#7d5236';
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    {/* muñecas y mangas de rayas coral */}
    <path d="M-120 1700 L-40 1250 L120 1280 L60 1760 Z" fill={sk} />
    <path d="M920 1700 L840 1250 L680 1280 L740 1760 Z" fill={sk} />
    {[0, 1, 2, 3].map(k => <path key={k} d={`M${-150 + k * 4} ${1560 + k * 50} L${70 + k * 4} ${1590 + k * 50}`} stroke={k % 2 ? CREMA : CORAL} strokeWidth={50} />)}
    {[0, 1, 2, 3].map(k => <path key={'r' + k} d={`M${950 - k * 4} ${1560 + k * 50} L${730 - k * 4} ${1590 + k * 50}`} stroke={k % 2 ? CREMA : CORAL} strokeWidth={50} />)}
    {/* pulgares sobre el borde */}
    <path d="M-30 1270 Q20 1180 70 1120 Q100 1090 120 1120 Q120 1160 80 1220 L40 1300 Z" fill={sk} stroke={sk2} strokeWidth={5} />
    <path d="M830 1270 Q780 1180 730 1120 Q700 1090 680 1120 Q680 1160 720 1220 L760 1300 Z" fill={sk} stroke={sk2} strokeWidth={5} />
    {/* dedos por detrás en los bordes */}
    {[0, 1, 2].map(k => <g key={k}><rect x={-34} y={900 + k * 110} width={60} height={90} rx={30} fill={sk} stroke={sk2} strokeWidth={5} />
      <rect x={774} y={880 + k * 110} width={60} height={90} rx={30} fill={sk} stroke={sk2} strokeWidth={5} />
      {wet > 0 && [0, 1, 2].map(j => <path key={j} d={`M${-24 + j * 8} ${918 + k * 110 + j * 4} q10 6 20 0 M${784 + j * 8} ${898 + k * 110 + j * 4} q10 6 20 0`} stroke="#5f514a" strokeWidth={3} fill="none" opacity={wet} />)}
    </g>)}
    {wet > 0 && [0, 1, 2].map(j => <path key={'w' + j} d={`M${84 + j * 6} ${1130 + j * 12} q12 6 24 0 M${706 - j * 6} ${1130 + j * 12} q-12 6 -24 0`} stroke="#5f514a" strokeWidth={3} fill="none" opacity={wet} />)}
  </g>);
};
