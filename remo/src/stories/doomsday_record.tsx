// «4 detalles de Avengers: Doomsday que se te pasaron» (spoilers) — DATOS CURIOSOS de tendencia (26-dic), cuenta regresiva 4→1, muy dinámico.
// Protagonista: un FAN propio en el cine que reacciona. NUNCA se dibuja a un personaje de Marvel; objetos genéricos propios.
import React from 'react';
import {Meta, TL, ramp, ease, Flash} from '../kit';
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


// ---------- dinamismo: golpes de zoom y temblor ----------
const hit = (t: number, ts: number[], k = 7) => ts.reduce((a, h) => a + (t >= h ? Math.exp(-(t - h) * k) : 0), 0);
const Shk: React.FC<{t: number; punch?: number[]; shake?: number[]; children: any}> = ({t, punch = [], shake = [], children}) => {
  const p = hit(t, punch), q = hit(t, shake, 6) * 26;
  return (<div style={{position: 'absolute', inset: 0, transform: `translate(${Math.sin(t * 91) * q}px,${Math.cos(t * 77) * q}px) scale(${1 + 0.09 * p}) rotate(${Math.sin(t * 53) * q * 0.04}deg)`, transformOrigin: '50% 45%'}}>{children}</div>); };
// rayos que giran detrás (fondo de reacción)
const Rayos: React.FC<{t: number; c1: string; c2: string; cx?: number; cy?: number}> = ({t, c1, c2, cx = 540, cy = 900}) => (<g>
  <rect width={1080} height={1920} fill={c1} />
  {[...Array(18)].map((_, i) => { const a = (i / 18) * Math.PI * 2 + t * 0.6, b = a + Math.PI / 18;
    return <polygon key={i} points={`${cx},${cy} ${cx + Math.cos(a) * 2400},${cy + Math.sin(a) * 2400} ${cx + Math.cos(b) * 2400},${cy + Math.sin(b) * 2400}`} fill={c2} />; })}
</g>);
// chispas / brasas que suben
const Brasas: React.FC<{t: number; n?: number; col?: string}> = ({t, n = 40, col = GOLD}) => (<g>{[...Array(n)].map((_, i) => {
  const p = (t * (0.25 + rnd(i) * 0.4) + rnd(i + 9)) % 1; return <circle key={i} cx={rnd(i + 3) * 1080 + Math.sin(t * 2 + i) * 30} cy={1950 - p * 2100} r={3 + rnd(i + 1) * 6} fill={col} opacity={0.7 * (1 - p)} />; })}</g>);

// ---------- el FAN (personaje propio): gorra al revés, hoodie, balde de crispetas ----------
type Exp = 'come' | 'wow' | 'grito' | 'risa' | 'miedo';
const SKIN = '#f0b48a', HOOD = '#2bb3a3', LINE = '#14141a';
const Fan: React.FC<{t: number; x: number; y: number; s?: number; exp: Exp; up?: number; pop?: number; t0?: number}> = ({t, x, y, s = 1, exp, up = 0, pop = 0, t0 = 0}) => {
  const blink = (t % 3.1) < 0.12 && exp !== 'risa' ? 0.1 : 1;
  const tremble = exp === 'miedo' ? Math.sin(t * 60) * 5 : 0, bob = exp === 'risa' ? Math.abs(Math.sin(t * 14)) * -14 : Math.sin(t * 2.2) * 4;
  const ey = exp === 'wow' || exp === 'grito' ? 46 : 32, pr = exp === 'wow' ? 9 : 13;
  const by = exp === 'wow' || exp === 'grito' ? -52 : exp === 'miedo' ? -34 : -26;
  const hand = (sx: number) => [sx * (112 + 40 * up), -120 - 470 * up] as [number, number];
  const arm = (sx: number) => { const [hx, hy] = hand(sx); return <g key={sx}><path d={`M${sx * 175} -240 Q${sx * (230 + 40 * up)} ${-200 - 260 * up} ${hx} ${hy}`} stroke={HOOD} strokeWidth={66} fill="none" strokeLinecap="round" />
    <path d={`M${sx * 175} -240 Q${sx * (230 + 40 * up)} ${-200 - 260 * up} ${hx} ${hy}`} stroke={LINE} strokeWidth={80} fill="none" strokeLinecap="round" opacity={0} />
    <circle cx={hx} cy={hy} r={34} fill={SKIN} stroke={LINE} strokeWidth={7} /></g>; };
  return (<g transform={`translate(${x + tremble},${y + bob}) scale(${s})`}>
    <path d="M-235 40 Q-240 -250 -120 -300 L120 -300 Q240 -250 235 40 Z" fill={HOOD} stroke={LINE} strokeWidth={9} />
    <path d="M-60 -300 L0 -210 L60 -300" fill="none" stroke="#1d7f74" strokeWidth={12} />
    <line x1={-40} y1={-250} x2={-46} y2={-150} stroke="#f4f0e0" strokeWidth={8} strokeLinecap="round" /><line x1={40} y1={-250} x2={46} y2={-150} stroke="#f4f0e0" strokeWidth={8} strokeLinecap="round" />
    <rect x={-48} y={-345} width={96} height={60} fill={SKIN} stroke={LINE} strokeWidth={8} />
    <g transform={`rotate(${exp === 'risa' ? Math.sin(t * 14) * 4 : exp === 'grito' ? -4 : 0} 0 -320)`}>
      <circle cx={-152} cy={-465} r={30} fill={SKIN} stroke={LINE} strokeWidth={8} /><circle cx={152} cy={-465} r={30} fill={SKIN} stroke={LINE} strokeWidth={8} />
      <ellipse cx={0} cy={-470} rx={155} ry={160} fill={SKIN} stroke={LINE} strokeWidth={9} />
      <path d="M-158 -500 Q-170 -640 0 -650 Q170 -640 158 -500 Q120 -560 0 -565 Q-120 -560 -158 -500 Z" fill="#2a1a12" />
      <path d="M-150 -540 Q-150 -660 0 -665 Q150 -660 150 -540 Z" fill={RED} stroke={LINE} strokeWidth={8} />
      <path d="M-150 -540 L-240 -520 Q-250 -545 -150 -570" fill="#b0221d" stroke={LINE} strokeWidth={8} />
      {[-58, 58].map(ex => (<g key={ex}>
        {exp === 'risa' ? <path d={`M${ex - 30} -478 Q${ex} -510 ${ex + 30} -478`} stroke={LINE} strokeWidth={10} fill="none" strokeLinecap="round" />
          : <><ellipse cx={ex} cy={-480} rx={34} ry={ey * blink} fill="#fff" stroke={LINE} strokeWidth={7} />
            {blink > 0.5 && <circle cx={ex + Math.sin(t * 1.3) * 6} cy={-478} r={pr} fill={LINE} />}</>}
        <path d={`M${ex - 32} ${-480 + by - (exp === 'grito' ? 0 : 0)} L${ex + 32} ${-480 + by + (exp === 'grito' ? (ex < 0 ? 14 : -14) : exp === 'miedo' ? (ex < 0 ? -12 : 12) : 0)}`} stroke={LINE} strokeWidth={12} strokeLinecap="round" />
      </g>))}
      <ellipse cx={-95} cy={-410} rx={26} ry={14} fill="#ff8f8f" opacity={0.6} /><ellipse cx={95} cy={-410} rx={26} ry={14} fill="#ff8f8f" opacity={0.6} />
      {exp === 'come' && <ellipse cx={0} cy={-385} rx={30} ry={10 + 8 * Math.abs(Math.sin(t * 9))} fill="#5a1d1d" stroke={LINE} strokeWidth={6} />}
      {exp === 'wow' && <ellipse cx={0} cy={-380} rx={26} ry={36} fill="#5a1d1d" stroke={LINE} strokeWidth={7} />}
      {exp === 'grito' && <g><path d="M-62 -405 Q0 -415 62 -405 Q58 -310 0 -305 Q-58 -310 -62 -405 Z" fill="#5a1d1d" stroke={LINE} strokeWidth={7} />
        <ellipse cx={0} cy={-330} rx={30} ry={16} fill="#e86a6a" /><rect x={-40} y={-405} width={80} height={14} fill="#fff" /></g>}
      {exp === 'risa' && <path d="M-70 -410 Q0 -400 70 -410 Q50 -330 0 -328 Q-50 -330 -70 -410 Z" fill="#5a1d1d" stroke={LINE} strokeWidth={7} />}
      {exp === 'miedo' && <><path d="M-46 -385 q12 -12 23 0 q12 12 23 0 q12 -12 23 0 q12 12 23 0" stroke={LINE} strokeWidth={8} fill="none" />
        <path d="M128 -560 q16 30 0 44 q-16 -14 0 -44" fill="#8fd3ff" stroke={LINE} strokeWidth={5} /></>}
    </g>
    {up < 0.5 && <g transform="translate(0 -40)">
      <path d="M-120 -170 L120 -170 L95 60 L-95 60 Z" fill="#fff" stroke={LINE} strokeWidth={8} />
      {[-80, -20, 40].map(xx => <path key={xx} d={`M${xx} -170 L${xx + 30} -170 L${xx + 22} 60 L${xx - 6} 60 Z`} fill={RED} />)}
      {[...Array(9)].map((_, i) => <circle key={i} cx={-100 + i * 25} cy={-175 - (i % 3) * 18} r={24} fill="#fff6c8" stroke={LINE} strokeWidth={5} />)}
    </g>}
    {[-1, 1].map(arm)}
    {pop > 0 && [...Array(26)].map((_, i) => { const k = pop; const vx = (rnd(i) - 0.5) * 1400, vy = -900 - rnd(i + 4) * 700;
      return <circle key={'p' + i} cx={vx * k} cy={-200 + vy * k + 1600 * k * k} r={20} fill="#fff6c8" stroke={LINE} strokeWidth={5} />; })}
  </g>);
};
// burbuja con la reacción del fan (aparece en el dato clave)
const FanPop: React.FC<{t: number; t0: number; exp: Exp; x?: number; y?: number}> = ({t, t0, exp, x = 820, y = 1340}) => {
  const k = ease(ramp(t, t0, 0.18)); if (k <= 0) return null; const sc = k * (1 + 0.25 * Math.exp(-(t - t0) * 6));
  return (<svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
    <g transform={`translate(${x} ${y}) scale(${sc}) rotate(${Math.sin(t * 3) * 3})`}>
      <circle r={190} fill={GOLD} stroke={LINE} strokeWidth={12} />
      <clipPath id={`fp${exp}${Math.round(t0 * 10)}`}><circle r={184} /></clipPath>
      <g clipPath={`url(#fp${exp}${Math.round(t0 * 10)})`}><Fan t={t} x={0} y={330} s={0.62} exp={exp} /></g>
    </g></svg>); };
// número grande que entra golpeando
const Num: React.FC<{t: number; t0: number; n: number}> = ({t, t0, n}) => { const k = ease(ramp(t, t0 - 0.12, 0.22)); if (k <= 0) return null;
  const sc = 0.3 + 0.7 * k + 0.5 * Math.exp(-Math.max(0, t - t0) * 5);
  return (<div style={{position: 'absolute', top: 120, left: 0, width: 1080, display: 'flex', justifyContent: 'center', transform: `scale(${sc}) rotate(${(1 - k) * -30}deg)`, opacity: k}}>
    <div style={{width: 250, height: 250, borderRadius: 130, background: GOLD, border: '14px solid #0b0b14', boxShadow: '0 0 60px #ffcf3f99', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F, fontWeight: 900, fontSize: 170, color: INK}}>{n}</div></div>); };

// 0: el fan comiendo crispetas en el cine → cinta de SPOILER que entra golpeando
const s01: S = ({t, w}) => { const sp = w('spoilers!'), g = w('gallina.');
  const exp: Exp = t >= g - 0.1 ? 'miedo' : t >= sp ? 'wow' : 'come';
  return (<><Shk t={t} punch={[sp, w('cuatro'), g]} shake={[sp, g]}>
    <Cam t={t} t0={0} d={7} z0={1.08} z1={1.0} cx={540} cy={900}><V><Sala t={t} />
      <Fan t={t} x={540} y={1700} s={1.25} exp={exp} />
      {[0, 1].map(i => { const k = ease(ramp(t, sp + i * 0.12, 0.22)); return k > 0 && (<g key={i} transform={`translate(${540 + (1 - k) * (i ? 1400 : -1400)} ${560 + i * 260}) rotate(${i ? 8 : -10})`}>
        <rect x={-800} y={-70} width={1600} height={140} fill={GOLD} stroke={INK} strokeWidth={10} />
        {[...Array(12)].map((_, j) => <text key={j} x={-760 + j * 450} y={30} fontFamily={F} fontWeight={900} fontSize={78} fill={INK}>SPOILER</text>)}</g>); })}
    </V></Cam></Shk>
    <Flash t={t} at={sp} col="255,60,40" d={0.3} />
    <Tag t={t} t0={w('cuatro') - 0.1} x={540} y={170} txt="4 DETALLES QUE SE TE PASARON" bg={NAVY} col="#fff" fs={56} />
    <Tag t={t} t0={g - 0.15} x={540} y={300} txt="EL ÚLTIMO TE DA ESCALOFRÍOS" bg={RED} col="#fff" fs={50} /></>); };
// #4: el reloj gira loco y se clava en 12:28 → hoja de calendario 28 DIC
const s02: S = ({t, w}) => { const d = w('doce'), c = w('diciembre') - 0.6, lock = ramp(t, d - 0.6, 0.7);
  const ang = (1 - lock) * t * 900 + lock * 0, hh = 12 + 28 / 60, cal = ease(ramp(t, c, 0.25));
  return (<><Shk t={t} punch={[w('Cuatro:'), d + 0.3, c, w('Lee.')]} shake={[d + 0.3, c]}><V bg="#0d1530"><Rayos t={t} c1="#0d1530" c2="#12204a" cy={960} />
    <g opacity={1 - cal} transform={`translate(540 980) rotate(${Math.sin(t * 2) * 5})`}>
      <rect x={-150} y={-560} width={300} height={1120} rx={60} fill="#3a2a1a" stroke={LINE} strokeWidth={10} />
      <circle r={330} fill="#c9ced8" stroke={LINE} strokeWidth={14} /><circle r={290} fill="#14324a" stroke={LINE} strokeWidth={8} />
      {[...Array(12)].map((_, i) => <rect key={i} x={-8} y={-280} width={16} height={i % 3 ? 26 : 50} fill="#fff" transform={`rotate(${i * 30})`} />)}
      <line x1={0} y1={0} x2={0} y2={-160} stroke="#fff" strokeWidth={22} strokeLinecap="round" transform={`rotate(${ang * 0.083 + lock * (hh % 12) * 30})`} />
      <line x1={0} y1={0} x2={0} y2={-240} stroke={GOLD} strokeWidth={14} strokeLinecap="round" transform={`rotate(${ang + lock * 28 * 6})`} />
      <circle r={22} fill={GOLD} stroke={LINE} strokeWidth={6} />
      {lock > 0.95 && <text x={0} y={170} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={70} fill={GOLD}>12:28</text>}
    </g>
    {cal > 0 && <g transform={`translate(540 ${1000 - (1 - cal) * 900}) rotate(${-6 + (1 - cal) * 30})`}>
      <rect x={-300} y={-330} width={600} height={620} rx={30} fill="#f4f0e0" stroke={LINE} strokeWidth={10} />
      <rect x={-300} y={-330} width={600} height={150} rx={30} fill={RED} />
      <text x={0} y={-225} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={70} fill="#fff">DICIEMBRE</text>
      <text x={0} y={180} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={300} fill={INK}>28</text></g>}
    {cal > 0 && <Brasas t={t} n={50} col="#ff6fb1" />}
  </V></Shk>
    <Flash t={t} at={c} d={0.2} />
    <Num t={t} t0={w('Cuatro:')} n={4} />
    <Tag t={t} t0={w('Mobius') - 0.1} x={540} y={420} txt="EL RELOJ DE MOBIUS" bg="#fff" col={INK} fs={56} />
    <Tag t={t} t0={w('nació') - 0.1} x={540} y={1380} txt="NACIÓ STAN LEE" bg={GOLD} col={INK} fs={70} />
    <FanPop t={t} t0={w('nació') + 0.05} exp="wow" x={860} y={1240} /></>); };
// #3: oficina oscura, foco sobre un pedestal con un casco roto (diseño genérico propio)
const s03: S = ({t, w}) => { const t0 = L('c03').start, kg = w('Kang…'), lit = ramp(t, w('casco') - 0.3, 0.3);
  return (<><Shk t={t} punch={[w('Tres:'), w('casco'), kg, w('villano')]} shake={[kg]}>
    <Cam t={t} t0={t0} d={6} z0={1.0} z1={1.18} cx={540} cy={1000}><V bg="#08060e"><rect width={1080} height={1920} fill="#08060e" />
      {[...Array(9)].map((_, i) => <rect key={i} x={40 + i * 115} y={200} width={90} height={700} fill="#140f22" stroke="#1f1833" strokeWidth={4} />)}
      <polygon points="470,0 610,0 860,1500 220,1500" fill="#fff4c8" opacity={0.16 * lit} />
      {[...Array(30)].map((_, i) => <circle key={i} cx={300 + rnd(i) * 480 + Math.sin(t + i) * 20} cy={(rnd(i + 3) * 1400 + t * 30) % 1400} r={3} fill="#fff" opacity={0.5 * lit} />)}
      <rect x={340} y={1300} width={400} height={360} fill="#2a2338" stroke={LINE} strokeWidth={10} /><rect x={300} y={1260} width={480} height={60} fill="#3a3150" stroke={LINE} strokeWidth={10} />
      <g transform={`translate(540 1250)`} opacity={0.25 + 0.75 * lit}>
        <path d="M-200 0 Q-210 -330 0 -360 Q210 -330 200 0 L130 0 Q120 -60 60 -70 L-60 -70 Q-120 -60 -130 0 Z" fill="#6b6f86" stroke={LINE} strokeWidth={10} />
        <path d="M-150 -150 L150 -150 L120 -90 L-120 -90 Z" fill="#14141a" />
        <path d="M30 -355 L-10 -260 L50 -200 L0 -120 L40 -90" stroke={LINE} strokeWidth={10} fill="none" />
        <path d="M-90 -300 L-50 -250 L-110 -210" stroke={LINE} strokeWidth={8} fill="none" />
        <path d="M120 -260 Q160 -220 150 -150" stroke="#c9cfe6" strokeWidth={10} fill="none" opacity={0.6} />
      </g>
      <path d="M700 1255 l60 -10 l20 14 l-50 16 z" fill="#6b6f86" stroke={LINE} strokeWidth={6} />
      <rect x={420} y={1380} width={240} height={70} rx={8} fill={GOLD} stroke={LINE} strokeWidth={6} opacity={ramp(t, w('trofeo.') - 0.1, 0.2)} />
      <text x={540} y={1430} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={42} fill={INK} opacity={ramp(t, w('trofeo.') - 0.1, 0.2)}>TROFEO</text>
    </V></Cam></Shk>
    <Flash t={t} at={kg} col="150,80,255" d={0.35} />
    <Num t={t} t0={w('Tres:')} n={3} />
    <Tag t={t} t0={w('oficina') - 0.1} x={540} y={420} txt="LA OFICINA DEL VILLANO" bg="#fff" col={INK} fs={54} />
    <Tag t={t} t0={kg - 0.05} x={540} y={540} txt="ES DE KANG" bg="#7b3cff" col="#fff" fs={84} />
    <Tag t={t} t0={w('villano') - 0.1} x={540} y={680} txt="EL VILLANO QUE IBA A SER" bg={RED} col="#fff" fs={50} />
    <FanPop t={t} t0={w('película.') - 0.1} exp="grito" x={860} y={1430} /></>); };
// #2: el chat de la pregunta → explosión de fuego
const Burbuja: React.FC<{t: number; t0: number; y: number; left: boolean; who: string; txt: string[]}> = ({t, t0, y, left, who, txt}) => { const k = ease(ramp(t, t0, 0.2)); if (k <= 0) return null;
  return (<div style={{position: 'absolute', top: y, left: left ? 70 : undefined, right: left ? undefined : 70, transform: `scale(${0.5 + 0.5 * k + 0.12 * Math.exp(-(t - t0) * 6)})`, transformOrigin: left ? '0 100%' : '100% 100%', opacity: k}}>
    <div style={{fontFamily: F, fontWeight: 900, fontSize: 34, color: left ? '#ff8a3d' : '#7fb0ff', marginBottom: 8, textAlign: left ? 'left' : 'right'}}>{who}</div>
    <div style={{background: left ? '#fff' : '#2f6fdf', color: left ? INK : '#fff', border: '8px solid #0b0b14', borderRadius: 40, padding: '24px 36px', fontFamily: F, fontWeight: 800, fontSize: 54, lineHeight: 1.15, maxWidth: 820}}>
      {txt.map((l, i) => <div key={i}>{l}</div>)}</div></div>); };
const Fuego: React.FC<{t: number; k: number}> = ({t, k}) => (<g opacity={k}>{[...Array(16)].map((_, i) => { const x = rnd(i) * 1180 - 50, h = (700 + rnd(i + 2) * 900) * k * (0.85 + 0.15 * Math.sin(t * 9 + i));
  return (<g key={i}><path d={`M${x - 120} 1920 Q${x - 90} ${1920 - h * 0.5} ${x + Math.sin(t * 7 + i) * 40} ${1920 - h} Q${x + 90} ${1920 - h * 0.5} ${x + 120} 1920 Z`} fill="#ff5a1f" />
    <path d={`M${x - 70} 1920 Q${x - 50} ${1920 - h * 0.35} ${x + Math.sin(t * 9 + i) * 25} ${1920 - h * 0.65} Q${x + 50} ${1920 - h * 0.35} ${x + 70} 1920 Z`} fill={GOLD} /></g>); })}</g>);
const s04: S = ({t, w}) => { const fa = w('Antorcha'), fk = ease(ramp(t, fa - 0.15, 0.3));
  return (<><Shk t={t} punch={[w('Dos:'), w('pregunta'), w('sí:'), fa]} shake={[fa]}><V bg="#141028"><Rayos t={t} c1="#141028" c2="#1c1638" cy={900} />
    <Fuego t={t} k={fk} /><Brasas t={t} n={fk > 0 ? 70 : 0} col="#ffb03a" /></V></Shk>
    <Flash t={t} at={fa} col="255,140,40" d={0.35} />
    <Num t={t} t0={w('Dos:')} n={2} />
    <Burbuja t={t} t0={w('pregunta')} y={520} left={true} who="JOHNNY STORM" txt={['¿Tú estuviste en', 'los 4 Fantásticos?']} />
    <Burbuja t={t} t0={w('sí:')} y={880} left={false} who="EL CAPI" txt={['…']} />
    <Tag t={t} t0={w('Chris') - 0.1} x={540} y={1060} txt="CHRIS EVANS" bg="#fff" col={INK} fs={70} />
    <Tag t={t} t0={fa - 0.05} x={540} y={1190} txt="FUE LA ANTORCHA HUMANA (2005)" bg="#ff5a1f" col="#fff" fs={48} />
    <FanPop t={t} t0={w('Antorcha') + 0.15} exp="risa" x={820} y={1460} /></>); };
// #1: la cápsula cae del cielo con fuego y se estrella; suena la canción
const s05: S = ({t, w}) => { const t0 = L('c05').start, ca = w('cae'), im = w('Stark…'), k = clamp01((t - ca + 0.2) / (im - ca + 0.2)), land = t >= im;
  const px = land ? 540 : 980 - 440 * k, py = land ? 1300 : -200 + 1500 * k * k, mus = ramp(t, w('Back') - 0.1, 0.2);
  return (<><Shk t={t} punch={[w('uno:'), im, w('Back'), w('Iron')]} shake={[im, im + 0.25]}><V bg="#070a1c"><rect width={1080} height={1920} fill="#070a1c" />
    {[...Array(60)].map((_, i) => { const y = (rnd(i) * 1920 + t * 900 * (land ? 0.1 : 1)) % 1920; return <line key={i} x1={rnd(i + 5) * 1080} y1={y} x2={rnd(i + 5) * 1080} y2={y + (land ? 4 : 60)} stroke="#cfe3ff" strokeWidth={3} opacity={0.6} />; })}
    <path d="M0 1480 Q300 1420 540 1440 Q800 1420 1080 1480 L1080 1920 L0 1920 Z" fill="#1c1a2a" />
    {!land && k > 0 && <path d={`M${px} ${py} L${px + 380} ${py - 900} L${px + 300} ${py - 980} Z`} fill="#ff8a3d" opacity={0.7} />}
    {land && [...Array(14)].map((_, i) => { const a = (i / 14) * Math.PI, r = 80 + (t - im) * 900; return <circle key={i} cx={540 + Math.cos(a) * r * 1.6} cy={1440 - Math.sin(a) * r * 0.4} r={40 + (t - im) * 60} fill="#6a6478" opacity={Math.max(0, 0.7 - (t - im) * 0.5)} />; })}
    <g transform={`translate(${px} ${py}) rotate(${land ? 6 : -28})`} opacity={k > 0 || land ? 1 : 0}>
      <ellipse cx={0} cy={-20} rx={150} ry={210} fill="#c9ced8" stroke={LINE} strokeWidth={12} />
      <ellipse cx={0} cy={-80} rx={70} ry={60} fill="#14324a" stroke={LINE} strokeWidth={8} />
      <rect x={-110} y={40} width={220} height={70} rx={12} fill="#14141a" />
      <text x={0} y={92} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={50} fill={GOLD}>STARK</text>
    </g>
    {mus > 0 && [...Array(10)].map((_, i) => { const p = ((t - w('Back')) * 0.6 + i / 10) % 1; return <text key={i} x={120 + (i * 97) % 860 + Math.sin(t * 3 + i) * 30} y={1300 - p * 900} fontSize={90} fill={i % 2 ? GOLD : '#fff'} opacity={mus * (1 - p)} fontFamily="DejaVu Sans">{i % 2 ? '♪' : '♫'}</text>; })}
    {mus > 0 && [...Array(14)].map((_, i) => { const h = 40 + Math.abs(Math.sin(t * 12 + i * 1.7)) * 160; return <rect key={'b' + i} x={95 + i * 65} y={1780 - h} width={44} height={h} rx={8} fill={GOLD} opacity={0.8 * mus} />; })}
  </V></Shk>
    <Flash t={t} at={im} d={0.3} />
    <Num t={t} t0={w('uno:')} n={1} />
    <Tag t={t} t0={w('cápsula') - 0.1} x={540} y={420} txt="UNA CÁPSULA CAE…" bg="#fff" col={INK} fs={56} />
    <Tag t={t} t0={w('Back') - 0.1} x={540} y={540} txt="♪ BACK IN BLACK" bg={INK} col={GOLD} fs={64} />
    <Tag t={t} t0={w('Iron') - 0.15} x={540} y={680} txt="LA DE IRON MAN (2008)" bg={RED} col="#fff" fs={52} /></>); };
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
// final: la escotilla se abre, un ojo se abre… y el fan explota en el cine
const s06: S = ({t, w}) => { const ab = w('abre'), oj = w('ojos.'), op = ease(ramp(t, ab - 0.1, 0.5)), reac = t >= oj + 0.35;
  return (<>{!reac ? (<Shk t={t} punch={[w('Tony'), ab]} shake={[]}><Cam t={t} t0={L('c06').start} d={2.5} z0={1.0} z1={1.25} cx={540} cy={900}><V bg="#05060c"><rect width={1080} height={1920} fill="#05060c" />
      <ellipse cx={540} cy={900} rx={420} ry={300} fill="#1b2030" stroke="#2c3448" strokeWidth={20} />
      <ellipse cx={540} cy={900} rx={300} ry={160 * op + 4} fill="#f4f0e0" />
      {op > 0.05 && <><circle cx={540 + Math.sin(t * 2) * 10} cy={900} r={110 * Math.min(1, op * 1.3)} fill="#5a7a9a" /><circle cx={540} cy={900} r={50 * op} fill={LINE} /><circle cx={575} cy={870} r={16 * op} fill="#fff" /></>}
      <path d={`M240 900 Q540 ${900 - 170 * op - 10} 840 900`} stroke={LINE} strokeWidth={16} fill="none" />
      <path d={`M240 900 Q540 ${900 + 170 * op + 10} 840 900`} stroke={LINE} strokeWidth={12} fill="none" />
    </V></Cam></Shk>)
    : (<Shk t={t} punch={[oj + 0.35]} shake={[oj + 0.35, oj + 0.6]}><V><Rayos t={t} c1={RED} c2="#ff5a4a" cy={1000} /><Brasas t={t} n={50} col="#fff6c8" />
      <Fan t={t} x={540} y={1950} s={1.45} exp="grito" up={ease(ramp(t, oj + 0.35, 0.25))} pop={Math.min(1, (t - oj - 0.35) * 0.9)} /></V></Shk>)}
    <Flash t={t} at={oj + 0.35} d={0.25} />
    <Tag t={t} t0={w('Tony') - 0.1} x={540} y={300} txt="Y ADENTRO…" bg="#fff" col={INK} fs={60} />
    {reac && <Tag t={t} t0={oj + 0.4} x={540} y={300} txt="¡TONY STARK ABRE LOS OJOS!" bg={GOLD} col={INK} fs={56} />}</>); };

export const DOOMSDAY_RECORD: Record<number, Meta> = {
  1: {title: ['4 detalles de Avengers: Doomsday que se te pasaron', ''], badge: '', audio: 'doomsday_record_p1.m4a', tl: TL1, grain: 0, vignette: 0.25, noEnd: true, endcard: ['', '', '', ''], capY: 1640,
    keys: ['spoilers', 'avengers', 'doomsday', 'cuatro', 'gallina', 'reloj', 'doce', 'veintiocho', 'diciembre', 'stan', 'lee', 'tres', 'casco', 'trofeo', 'kang', 'villano',
      'dos', 'johnny', 'capi', 'fantásticos', 'chris', 'evans', 'antorcha', 'humana', 'uno', 'cápsula', 'stark', 'back', 'black', 'iron', 'man', 'tony', 'ojos'],
    scenes: {c01: s01, c02: s02, c03: s03, c04: s04, c05: s05, c06: s06}} as Meta,
};
