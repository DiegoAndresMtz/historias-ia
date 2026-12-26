// «Tu boleta rompió un récord» — dato de tendencia (26-dic): el estreno récord de Avengers: Doomsday.
// SIN personajes, logos, pósters ni escenas de la película: cine visto por detrás, contadores, gráficas y boletas propias.
import React from 'react';
import {Meta, TL, ramp, ease} from '../kit';
import {Cam, Banner} from '../info';
import {Tag} from '../deep';
import p1 from '../data/doomsday_record_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const V: React.FC<{children: any; bg?: string}> = ({children, bg}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible', background: bg}}>{children}</svg>;
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const F = 'Montserrat';
const NAVY = '#0d1530', GOLD = '#ffcf3f', RED = '#e0312b', GREEN = '#2fbf71', INK = '#14141a';
const fmt = (n: number) => Math.round(n).toLocaleString('es-CO');

// sala de cine vista por detrás: filas de cabezas, la pantalla encendida (sin imagen) y el haz del proyector
const Sala: React.FC<{t: number; glow?: number; full?: number}> = ({t, glow = 1, full = 1}) => (<g>
  <rect width={1080} height={1920} fill="#07091a" />
  <rect x={90} y={250} width={900} height={500} rx={10} fill="#cfe3ff" opacity={0.55 + 0.35 * glow + 0.1 * Math.sin(t * 7)} />
  <rect x={90} y={250} width={900} height={500} rx={10} fill="none" stroke="#1d2340" strokeWidth={14} />
  <polygon points="540,1900 120,260 960,260" fill="#cfe3ff" opacity={0.07 * glow} />
  {[...Array(30)].map((_, i) => <circle key={i} cx={540 + (rnd(i) - 0.5) * 700 * rnd(i + 2)} cy={600 + rnd(i + 5) * 1100} r={2 + rnd(i) * 3} fill="#fff" opacity={0.15 * glow} />)}
  {[0, 1, 2, 3, 4].map(r => { const y = 1000 + r * 190, n = 6 + r, w = 860 + r * 120;
    return (<g key={r}>
      <rect x={540 - w / 2 - 40} y={y + 60} width={w + 80} height={200} fill="#1a1030" />
      {[...Array(n)].map((_, c) => { const x = 540 - w / 2 + (c + 0.5) * (w / n), s = 0.9 + r * 0.16, empty = rnd(r * 10 + c) > full;
        return empty ? <rect key={c} x={x - 50 * s} y={y + 10} width={100 * s} height={120 * s} rx={18} fill="#3a1f4a" /> : (<g key={c} transform={`translate(${x},${y + Math.sin(t * 3 + c + r) * 1.5}) scale(${s})`}>
          <path d="M-62 140 Q-60 60 0 55 Q60 60 62 140 Z" fill="#0a0712" />
          <ellipse cx={0} cy={18} rx={34} ry={40} fill="#0a0712" />
          {rnd(r * 7 + c) > 0.8 && <path d="M30 60 L58 20 L78 30 L56 70 Z" fill="#f4f0e0" />}
        </g>); })}
    </g>); })}
</g>);
// contador grande
const Cifra: React.FC<{v: number; y: number; pre?: string; post?: string; fs?: number; col?: string}> = ({v, y, pre = '', post = '', fs = 120, col = GOLD}) => (
  <div style={{position: 'absolute', top: y, width: 1080, textAlign: 'center', fontFamily: F, fontWeight: 900, fontSize: fs, color: col, WebkitTextStroke: '12px #0b0b14', paintOrder: 'stroke fill', letterSpacing: -2}}>{pre}{fmt(v)}{post}</div>);
// billete
const Billete: React.FC<{x: number; y: number; r?: number; s?: number}> = ({x, y, r = 0, s = 1}) => (<g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
  <rect x={-90} y={-42} width={180} height={84} rx={8} fill="#7fc98f" stroke="#1f5a33" strokeWidth={5} />
  <circle cx={0} cy={0} r={26} fill="#a9e0b4" stroke="#1f5a33" strokeWidth={4} />
  <text x={0} y={11} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={30} fill="#1f5a33">$</text>
  <text x={-70} y={-18} fontFamily={F} fontWeight={900} fontSize={18} fill="#1f5a33">100</text>
</g>);
// boleta de cine propia
const Boleta: React.FC<{t: number; stamp: number}> = ({t, stamp}) => (<g transform={`translate(540 980) rotate(${-6 + Math.sin(t * 1.5) * 1.5})`}>
  <path d="M-360 -170 L360 -170 L360 -50 Q320 0 360 50 L360 170 L-360 170 L-360 50 Q-320 0 -360 -50 Z" fill="#fff6dc" stroke={INK} strokeWidth={8} />
  <line x1={200} y1={-160} x2={200} y2={160} stroke={INK} strokeWidth={5} strokeDasharray="14 12" />
  <text x={-320} y={-95} fontFamily={F} fontWeight={900} fontSize={40} fill={INK}>ADMITE 1</text>
  <text x={-320} y={-25} fontFamily={F} fontWeight={800} fontSize={34} fill="#6a5a3a">SALA 3 · FILA F · SILLA 12</text>
  <text x={-320} y={40} fontFamily={F} fontWeight={800} fontSize={34} fill="#6a5a3a">ESTRENO · DIC 2026</text>
  <text x={280} y={20} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={60} fill={INK} transform="rotate(-90 280 0)">N.º 0001</text>
  {stamp > 0 && <g transform={`rotate(-14) scale(${1 + 0.6 * (1 - stamp)})`} opacity={stamp}>
    <rect x={-250} y={-80} width={440} height={150} rx={18} fill="none" stroke={RED} strokeWidth={14} />
    <text x={-30} y={30} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={96} fill={RED}>RÉCORD</text></g>}
</g>);

// cuadro 0: la sala llena por detrás + la boleta con el sello (mismo remate del final)
const s01: S = ({t, w}) => (<><Cam t={t} t0={0} d={6} z0={1.12} z1={1.0} cx={540} cy={900}><V><Sala t={t} /></V></Cam>
  <Banner t={t} t0={-1} big="¿FUISTE A VERLA?" y={150} col={RED} fs={84} />
  <Tag t={t} t0={w('Avengers:') - 0.1} x={540} y={820} txt="AVENGERS: DOOMSDAY" bg={NAVY} col="#fff" fs={64} />
  <Tag t={t} t0={w('una') - 0.1} x={540} y={940} txt="SOLO HABÍA PASADO 1 VEZ" bg={GOLD} col={INK} fs={54} /></>);
// la plata sube: 0 → 975.000.000 en 3 días, con billetes que caen y se apilan
const s02: S = ({t, w}) => { const t0 = L('d02').start, k = ease(ramp(t, w('novecientos') - 0.2, w('mundo.') - w('novecientos') + 0.2));
  return (<><V bg="#0e1a12"><rect width={1080} height={1920} fill="#0e1a12" />
    {[...Array(Math.floor(k * 60))].map((_, i) => <Billete key={i} x={140 + (i % 6) * 160 + (rnd(i) - 0.5) * 30} y={1760 - Math.floor(i / 6) * 70} r={(rnd(i + 3) - 0.5) * 16} s={0.95} />)}
    {[...Array(12)].map((_, i) => { const p = ((t - t0) * 0.8 + i / 12) % 1; return <Billete key={'f' + i} x={80 + rnd(i) * 920} y={-100 + p * 1200} r={p * 360 + i * 30} s={0.8} />; })}
  </V>
    <Tag t={t} t0={w('tres') - 0.15} x={540} y={230} txt="EN 3 DÍAS" bg="#fff" col={INK} fs={70} />
    <Cifra v={975000000 * k} y={420} pre="US$ " fs={104} />
    <Tag t={t} t0={w('mundo.') - 0.1} x={540} y={600} txt="EN TODO EL MUNDO" bg={GREEN} col="#fff" fs={56} /></>); };
// cada segundo: un reloj que corre y monedas que caen al ritmo
const s03: S = ({t, w}) => { const t0 = L('d03').start, sec = Math.max(0, t - t0);
  return (<><V bg={NAVY}><rect width={1080} height={1920} fill={NAVY} />
    <circle cx={540} cy={1050} r={300} fill="#f4f0e0" stroke={INK} strokeWidth={16} />
    {[...Array(12)].map((_, i) => <line key={i} x1={540 + Math.cos(i / 6 * Math.PI) * 250} y1={1050 + Math.sin(i / 6 * Math.PI) * 250} x2={540 + Math.cos(i / 6 * Math.PI) * 280} y2={1050 + Math.sin(i / 6 * Math.PI) * 280} stroke={INK} strokeWidth={10} />)}
    <line x1={540} y1={1050} x2={540 + Math.sin(sec * Math.PI * 2 / 60 * 6) * 250} y2={1050 - Math.cos(sec * Math.PI * 2 / 60 * 6) * 250} stroke={RED} strokeWidth={10} strokeLinecap="round" />
    <circle cx={540} cy={1050} r={18} fill={INK} />
    {[...Array(Math.floor(sec * 2))].map((_, i) => <Billete key={i} x={200 + (i * 137) % 700} y={1500 + Math.floor(i / 6) * -40} r={(i * 37) % 30 - 15} s={0.75} />)}
  </V>
    <Cifra v={3761} y={300} pre="US$ " post=" " fs={130} />
    <Tag t={t} t0={w('segundo,') - 0.1} x={540} y={480} txt="CADA SEGUNDO" bg={GOLD} col={INK} fs={64} />
    <Tag t={t} t0={w('noche.') - 0.2} x={540} y={1430} txt="DE DÍA Y DE NOCHE" bg="#fff" col={INK} fs={52} /></>); };
// gráfica de los estrenos más grandes del mundo
const BARRAS: [string, number, string][] = [['ENDGAME', 1223, '#8a8fa8'], ['DOOMSDAY', 975, GOLD], ['SPIDER-MAN', 932, '#8a8fa8']];
const s04: S = ({t, w}) => { const k1 = ramp(t, w('Estados') - 0.1, 0.8), k2 = ramp(t, w('mundo,') - 0.2, 1.0);
  return (<><V bg="#101426"><rect width={1080} height={1920} fill="#101426" />
    <g opacity={1 - k2}><rect x={140} y={700} width={800} height={520} rx={30} fill="#1b2240" stroke="#2d3766" strokeWidth={6} />
      <text x={540} y={830} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={54} fill="#fff">ESTADOS UNIDOS</text>
      <text x={540} y={1010} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={170} fill={GOLD}>{`#${k1 > 0.5 ? 1 : 2}`}</text>
      <text x={540} y={1130} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={44} fill="#cfd6f0">US$ 365 millones</text></g>
    <g opacity={k2}>{BARRAS.map(([n, v, c], i) => { const h = (v / 1223) * 760 * ease(ramp(t, w('mundo,') + i * 0.15, 0.8)), x = 180 + i * 260;
      return (<g key={n}><rect x={x} y={1500 - h} width={200} height={h} rx={14} fill={c} stroke={INK} strokeWidth={6} />
        <text x={x + 100} y={1490 - h - 20} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={44} fill="#fff">{`${fmt(v)} M`}</text>
        <text x={x + 100} y={1560} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} fill={c === GOLD ? GOLD : '#cfd6f0'}>{n}</text>
        <text x={x + 100} y={1600} textAnchor="middle" fontFamily={F} fontWeight={700} fontSize={26} fill="#8a92b8">{['2019', '2026', '2026'][i]}</text></g>); })}</g>
  </V>
    <Tag t={t} t0={w('estreno') - 0.15} x={540} y={250} txt="EL ESTRENO MÁS GRANDE" bg={GOLD} col={INK} fs={56} />
    <Tag t={t} t0={w('Endgame') - 0.15} x={540} y={360} txt="EN EL MUNDO: 2.º" bg="#fff" col={INK} fs={56} /></>); };
// la crítica: reseñas que caen con pulgar abajo y el sello «REPROBADA»
const s05: S = ({t, w}) => { const t0 = L('d05').start, st = ramp(t, w('reprueba.') - 0.1, 0.2);
  return (<><V bg="#1a0f12"><rect width={1080} height={1920} fill="#1a0f12" />
    {[...Array(9)].map((_, i) => { const k = ease(ramp(t, t0 + 0.2 + i * 0.25, 0.4)); const x = 160 + (i % 3) * 380, y = 600 + Math.floor(i / 3) * 330;
      return k > 0 && (<g key={i} transform={`translate(${x},${y - (1 - k) * 200}) rotate(${(rnd(i) - 0.5) * 14})`} opacity={k}>
        <rect x={-150} y={-120} width={300} height={240} rx={16} fill="#f4f0e0" stroke={INK} strokeWidth={5} />
        {[0, 1, 2, 3].map(l => <rect key={l} x={-120} y={-80 + l * 34} width={220 - l * 30} height={14} rx={7} fill="#c9c0a8" />)}
        <g transform="translate(95 70)"><circle r={34} fill={RED} stroke={INK} strokeWidth={4} /><path d="M-14 -14 L14 14 M14 -14 L-14 14" stroke="#fff" strokeWidth={8} strokeLinecap="round" /></g>
      </g>); })}
    {st > 0 && <g transform={`translate(540 1000) rotate(-12) scale(${1 + 0.5 * (1 - st)})`} opacity={st}>
      <rect x={-380} y={-110} width={760} height={220} rx={24} fill="#1a0f12" stroke={RED} strokeWidth={18} />
      <text x={0} y={42} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={104} fill={RED}>REPROBADA</text></g>}
  </V>
    <Tag t={t} t0={w('primera') - 0.15} x={540} y={250} txt="LA PRIMERA DE LOS AVENGERS" bg="#fff" col={INK} fs={50} />
    <Tag t={t} t0={w('crítica') - 0.15} x={540} y={360} txt="CON MALA NOTA DE LA CRÍTICA" bg={RED} col="#fff" fs={50} /></>); };
// y aun así: la sala se llena (asientos vacíos → llenos) y el letrero de AGOTADO
const s06: S = ({t, w}) => { const f = ramp(t, w('gente') - 0.2, 1.0);
  return (<><Cam t={t} t0={L('d06').start} d={3.4} z0={1.0} z1={1.08} cx={540} cy={1300}><V><Sala t={t} full={0.25 + 0.75 * f} glow={0.6 + 0.4 * f} /></V></Cam>
    <Tag t={t} t0={w('salas.') - 0.15} x={540} y={420} txt="AGOTADO" bg={RED} col="#fff" fs={96} /></>); };
// final: mi boleta recibe el sello RÉCORD
const s07: S = ({t, w}) => { const st = ramp(t, w('récord.') - 0.15, 0.25);
  return (<><Cam t={t} t0={L('d07').start} d={3.5} z0={1.05} z1={1.12} cx={540} cy={980}><V bg="#07091a"><Sala t={t} glow={0.5} />
    <rect width={1080} height={1920} fill="#000" opacity={0.45} /><Boleta t={t} stamp={st} /></V></Cam>
    <Tag t={t} t0={w('tu') - 0.1} x={540} y={300} txt="TU BOLETA" bg="#fff" col={INK} fs={70} /></>); };

export const DOOMSDAY_RECORD: Record<number, Meta> = {
  1: {title: ['Tu boleta rompió un récord', ''], badge: '', audio: 'doomsday_record_p1.m4a', tl: TL1, grain: 0, vignette: 0.25, noEnd: true, endcard: ['', '', '', ''], capY: 1640,
    keys: ['avengers', 'doomsday', 'vez', 'tres', 'días', 'millones', 'dólares', 'mundo', 'segundo', 'estreno', 'historia', 'endgame', 'primera', 'crítica', 'reprueba',
      'destrozaron', 'salas', 'boleta', 'récord'],
    scenes: {d01: s01, d02: s02, d03: s03, d04: s04, d05: s05, d06: s06, d07: s07}} as Meta,
};
