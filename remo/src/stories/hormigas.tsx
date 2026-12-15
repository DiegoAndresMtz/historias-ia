// «¿Cuántas hormigas se necesitan para levantarte?» — PREGUNTA GANCHO (17-dic). Guion en stories/hormigas/. Kit nuevo: src/hormigas.tsx.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Meta, TL, clamp, ramp, ease} from '../kit';
import {Cam, Banner} from '../info';
import {Tag} from '../deep';
import {Dust} from '../fighters';
import {Park, Ant, Mini, Carpet, BetoLying, BetoHead, BigN, Planet, Hill, Canyon, Culona} from '../hormigas';
import p1 from '../data/hormigas_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const lerp = (a: number, b: number, k: number) => a + (b - a) * clamp(k);
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>{children}</svg>;
const OUT = '#1b1b1f';

// Beto en el aire sobre la ola de hormigas (cuadro 0 y bucle final)
const Lifted: React.FC<{t: number}> = ({t}) => { const b = Math.sin(t * 7) * 9; return (<V><Park t={t} blanket={false} />
  <ellipse cx={540} cy={1610} rx={520} ry={60} fill="#000" opacity={0.22} />
  <path d={`M60 1650 Q150 1330 330 ${1270 + b} L800 ${1270 + b} Q940 1340 1030 1650 Z`} fill="#4a1a0a" />
  <BetoLying t={t} x={505} y={1290 + b} s={0.98} rot={Math.sin(t * 3.4) * 3} />
  <Carpet t={t} cx={560} y={1322 + b * 0.6} w={640} rows={11} per={15} up s={1.15} dy={30} taper={0.05} />
  <Ant t={t} x={170} y={1800} s={0.95} walk={16} /><Ant t={t + 0.4} x={910} y={1820} s={0.9} face={-1} walk={16} />
</V>); };
// Beto en la cobija: duerme, las hormigas empujan sin lograrlo
const a01: S = ({t, w}) => { const m1 = w('Mil') - 0.12, m2 = w('Diez') - 0.1;
  if (t < m1) return (<><Cam t={t} t0={0} d={2.8} z0={1.1} z1={1.0} cy={1200}><Lifted t={t} /></Cam>
    <Banner t={t} t0={-1} big="¿CUÁNTAS HORMIGAS" small="PARA LEVANTARTE?" y={210} col="#e4572e" fs={76} /></>);
  const two = t >= m2;
  return (<><Cam t={t} t0={m1} d={2.4} z0={1.04} z1={1.12} cy={1450} shake={0}><V><Park t={t} />
    <BetoLying t={t} x={505} y={1560} s={0.98} mood="sleep" panic={0} />
    <Carpet t={t} cx={560} y={1592} w={two ? 860 : 700} rows={two ? 4 : 1} per={two ? 18 : 10} up s={1.05} dy={26} k={two ? ramp(t, m2, 0.5) * 0.45 + 0.55 : 1} />
    <Ant t={t} x={130} y={1800} s={0.85} eyes="push" lift={0.6} /><Ant t={t} x={960} y={1800} s={0.85} face={-1} eyes="push" lift={0.6} /></V></Cam>
    {two ? <BigN key="b" t={t} t0={m2} txt="10.000" tMark={w('tampoco') - 0.05} /> : <BigN key="a" t={t} t0={m1} txt="1.000" tMark={w('pueden') - 0.05} />}</>); };

// la levantadora de pesas: 5 mg, carga 100 veces su peso
const a02: S = ({t, w}) => { const c = w('cien'), up = ramp(t, w('carga') - 0.1, 0.45), g = w('medio');
  const push = t > c - 0.1; const jy = push ? Math.sin(t * 40) * 3 : 0;
  return (<><Cam t={t} t0={L('a02').start} d={4.4} z0={1.0} z1={1.1} cy={1350}><V>
    <defs><linearGradient id="lfbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe9ff" /><stop offset="1" stopColor="#d9f2b8" /></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#lfbg)" />
    {[...Array(7)].map((_, i) => <circle key={i} cx={(i * 211) % 1080} cy={620 + (i * 173) % 700} r={70 + (i % 3) * 50} fill="#fff" opacity={0.25} />)}
    <path d="M-60 1620 Q300 1500 620 1560 Q940 1600 1160 1500 L1160 1920 L-60 1920 Z" fill="#4f9a35" stroke={OUT} strokeWidth={9} />
    <path d="M-40 1700 Q400 1600 1140 1640 M200 1660 l-60 180 M480 1625 l-30 260 M780 1640 l40 240" stroke="#8ccf57" strokeWidth={11} fill="none" strokeLinecap="round" />
    <Ant t={t} x={530} y={1585} s={1.75} lift={up} eyes={push ? 'push' : 'ok'} rot={-3} />
    {/* pesa de 1/2 gramo que le cae encima y la sostiene */}
    {up > 0.05 && <g transform={`translate(655,${lerp(560, 1040, (t - w('carga') + 0.1) / 0.35) + jy})`}>
      <rect x={-250} y={-16} width={500} height={32} rx={14} fill="#c9ced6" stroke={OUT} strokeWidth={8} />
      {[-1, 1].map(d => <g key={d}><rect x={d * 220 - 48} y={-150} width={96} height={300} rx={30} fill="#3a3f4b" stroke={OUT} strokeWidth={9} /><rect x={d * 300 - 32} y={-105} width={64} height={210} rx={24} fill="#e4572e" stroke={OUT} strokeWidth={9} /><path d={`M${d * 220 - 22} -110 v180`} stroke="#6b7280" strokeWidth={14} strokeLinecap="round" /></g>)}
    </g>}
    {push && [0, 1, 2].map(i => { const k = ((t * 1.6 + i * 0.33) % 1); return <path key={i} d={`M${820 + i * 24 + k * 60} ${1240 - k * 90} q12 -24 0 -34 q-14 12 0 34 Z`} fill="#4fb3e8" stroke={OUT} strokeWidth={4} opacity={1 - k} />; })}
  </V></Cam>
    <Tag t={t} t0={w('cinco') - 0.15} x={540} y={200} txt="PESA 5 mg" bg="#fff" col="#1b1b1f" fs={66} />
    <Tag t={t} t0={c - 0.1} x={540} y={310} txt="CARGA ×100" bg="#ffd23f" col="#1b1b1f" fs={92} />
    <Tag t={t} t0={g - 0.1} x={540} y={460} txt="= ½ GRAMO" bg="#e4572e" col="#fff" fs={76} /></>); };

// la cuenta: 70 kg ÷ ½ g = 140.000, y al aire
const a03: S = ({t, w}) => { const n0 = w('bastan') - 0.3, air = w('aire') - 0.05; const n = Math.round(lerp(10000, 140000, ease((t - n0) / (w('mil') + 0.1 - n0))) / 1000) * 1000;
  const k = clamp((t - L('a03').start + 0.4) / 3.4); const h = t < air ? 0 : ease((t - air) / 0.28) * 280 + Math.sin((t - air) * 9) * 10;
  const tremble = t > w('mil') - 0.4 && t < air ? Math.sin(t * 50) * 5 : 0;
  return (<><Cam t={t} t0={L('a03').start} d={4.6} z0={1.0} z1={1.06} cy={1450} shake={t > air && t < air + 0.25 ? 0.8 : 0}><V><Park t={t} />
    {t > air && <path d={`M60 1670 Q150 ${1600 - h * 0.7} 330 ${1560 - h} L800 ${1560 - h} Q940 ${1610 - h * 0.7} 1030 1670 Z`} fill="#4a1a0a" />}
    <BetoLying t={t} x={505 + tremble} y={1560 - h} s={0.98} mood={t > air - 0.15 ? 'shock' : 'sleep'} panic={t > air ? 1 : 0} rot={t > air ? Math.sin(t * 5) * 4 : 0} />
    {t > air ? <Carpet t={t} cx={560} y={1590 - h} w={680} rows={12} per={15} up s={1.15} dy={(h + 60) / 12} /> : <Carpet t={t} cx={560} y={1592} w={900} rows={8} per={17} k={k} up s={1.1} dy={27} />}
    <Dust t={t} t0={air} x={120} y={1690} s={1.1} /><Dust t={t} t0={air} x={960} y={1690} s={1.1} /></V></Cam>
    <Tag t={t} t0={w('setenta') - 0.1} x={540} y={190} txt="70 kg ÷ ½ g" bg="#fff" col="#1b1b1f" fs={72} />
    <BigN t={t} t0={n0} txt={n.toLocaleString('es-CO')} y={320} fs={200} ok tMark={air} col="#ffd23f" small="HORMIGAS" /></>); };

// ¿de dónde salen? el planeta y tu montaña personal
const a04: S = ({t, w}) => { const d = w('dos') - 0.15, p = w('por') - 0.25; const n = Math.round(lerp(0, 2500000, ease((t - d) / (w('hormigas') - d))) / 10000) * 10000;
  return (<><AbsoluteFill style={{background: 'linear-gradient(#0d1b3d,#25508a)'}} />
    {t < p ? <Cam t={t} t0={L('a04').start} d={4} z0={0.96} z1={1.12} cy={1200}><V>{[...Array(50)].map((_, i) => <circle key={i} cx={(i * 337) % 1080} cy={(i * 613) % 1920} r={2 + (i % 3)} fill="#fff" opacity={0.4 + 0.4 * Math.sin(t * 3 + i)} />)}
      <Planet t={t} x={540} y={1260} r={360} n={44} /></V></Cam>
      : <Cam t={t} t0={p} d={1.6} z0={1.0} z1={1.06} cy={1500}><V><Park t={t} blanket={false} /><Hill t={t} x={680} y={1660} k={0.6 + 0.4 * ramp(t, p, 0.45)} />
        <g transform="translate(190,1660)"><path d="M-22 -120 L-28 0 M22 -120 L28 0" stroke={OUT} strokeWidth={46} strokeLinecap="round" /><path d="M-22 -120 L-28 -60 M22 -120 L28 -60" stroke="#3a66ad" strokeWidth={34} strokeLinecap="round" /><path d="M-28 -50 L-28 0 M28 -50 L28 0" stroke="#d79b6c" strokeWidth={24} strokeLinecap="round" />
          <path d="M-46 -200 L-96 -290 M46 -200 L96 -290" stroke={OUT} strokeWidth={38} strokeLinecap="round" /><path d="M-46 -200 L-96 -290 M46 -200 L96 -290" stroke="#d79b6c" strokeWidth={24} strokeLinecap="round" />
          <rect x={-60} y={-240} width={120} height={140} rx={34} fill="#f2c230" stroke={OUT} strokeWidth={8} /><rect x={-60} y={-200} width={120} height={24} fill="#1f7a5a" /><rect x={-60} y={-150} width={120} height={24} fill="#1f7a5a" />
          <g transform="translate(0,-310) scale(0.75)"><BetoHead t={t} mood="shock" /></g></g></V></Cam>}
    <BigN t={t} t0={d} txt={n.toLocaleString('es-CO')} y={230} fs={170} col="#ffd23f" small={t > p ? 'POR CADA PERSONA' : 'HORMIGAS'} /></>); };

// en Santander nos las comemos primero
const a05: S = ({t, w}) => { const c = w('comemos'); const mv = ramp(t, c - 0.55, 0.45); const bite = t > c; const ch = bite ? Math.abs(Math.sin((t - c) * 13)) : mv;
  return (<><Cam t={t} t0={L('a05').start} d={2.8} z0={1.0} z1={1.1} cy={1150}><V><Canyon />
    <g transform="translate(560,1170)">
      <path d="M-330 800 Q-340 300 -170 250 L170 250 Q340 300 330 800 Z" fill="#f2c230" stroke={OUT} strokeWidth={12} /><path d="M-318 420 L318 420 L324 500 L-324 500 Z M-328 600 L328 600 L330 680 L-330 680 Z" fill="#1f7a5a" />
      <rect x={-60} y={170} width={120} height={110} fill="#c98a5c" stroke={OUT} strokeWidth={9} />
      <g transform={`scale(2.05) rotate(${Math.sin(t * 3) * 3})`}><BetoHead t={t} mood="eat" chew={ch} /></g>
    </g>
    <g transform={`translate(${lerp(890, 640, mv)},${lerp(1560, 1325, mv)})`}><Culona x={-40} y={-10} s={1.15} rot={-8} bite={bite} />
      <path d="M170 130 L420 560" stroke={OUT} strokeWidth={150} strokeLinecap="round" /><path d="M170 130 L420 560" stroke="#d79b6c" strokeWidth={130} strokeLinecap="round" />
      <path d="M300 360 L460 640" stroke={OUT} strokeWidth={214} strokeLinecap="butt" /><path d="M306 372 L460 640" stroke="#f2c230" strokeWidth={194} strokeLinecap="butt" />
      <path d="M96 60 Q60 130 110 180 Q170 220 230 170 Q260 110 210 40 Q150 -10 96 60 Z" fill="#d79b6c" stroke={OUT} strokeWidth={10} />
      <path d="M190 60 Q120 -50 46 -34 Q14 -22 34 6 Q84 10 110 70" fill="#d79b6c" stroke={OUT} strokeWidth={10} strokeLinejoin="round" /><path d="M120 120 Q70 100 34 50 Q16 24 40 18 Q80 22 130 70" fill="#d79b6c" stroke={OUT} strokeWidth={10} strokeLinejoin="round" />
      <path d="M130 150 q40 20 80 0" stroke={OUT} strokeWidth={8} fill="none" strokeLinecap="round" /></g>
    {bite && [...Array(8)].map((_, i) => { const k = clamp((t - c) / 0.7); return <circle key={i} cx={560 + (i - 4) * 34 * k * 2} cy={1340 + 260 * k * k + (i % 3) * 20} r={9} fill="#5b2a14" opacity={1 - k} />; })}
    <path d="M60 1600 L360 1600 L330 1880 L90 1880 Z" fill="#e8d3a6" stroke={OUT} strokeWidth={10} /><path d="M60 1600 l30 -24 l34 24 l38 -24 l38 24 l38 -24 l40 24 l40 -24 l42 24" fill="#e8d3a6" stroke={OUT} strokeWidth={8} />
    {[0, 1, 2].map(i => <Culona key={i} x={130 + i * 80} y={1575 - (i % 2) * 26} s={0.5} rot={i * 50 - 60} />)}
    <Ant t={t} x={900} y={1830} s={1.0} face={-1} eyes="scared" walk={bite ? 26 : 0} /></V></Cam>
    <Banner t={t} t0={w('Santander') - 0.1} big="SANTANDER" small="HORMIGAS CULONAS TOSTADAS" y={210} col="#c1121f" /></>); };

const a06: S = ({t, w}) => (<><Lifted t={t} />
  <Banner t={t} t0={L('a06').start - 0.1} big="¿CUÁNTAS DIJISTE?" small={t > w('Comenta') - 0.1 ? 'COMENTA TU NÚMERO' : undefined} y={210} col="#e4572e" fs={82} /></>);

export const HORMIGAS: Record<number, Meta> = {
  1: {title: ['¿Cuántas hormigas para levantarte?', ''], badge: '', audio: 'hormigas_p1.m4a', tl: TL1, grain: 0, vignette: 0.12, noEnd: true, capY: 690,
    endcard: ['', '', '', ''],
    keys: ['cuántas', 'hormigas', 'mil', 'diez', 'cinco', 'miligramos', 'cien', 'veces', 'medio', 'gramo', 'setenta', 'kilos', 'fuerza', 'ciento', 'cuarenta', 'aire',
      'dos', 'millones', 'persona', 'santander', 'comemos', 'número', 'comenta'],
    scenes: {a01, a02, a03, a04, a05, a06}} as Meta,
};
