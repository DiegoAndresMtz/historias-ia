// «¿Cuántos globos de helio se necesitan para hacerte volar?» — PREGUNTA GANCHO (22-dic). Guion en stories/globos/. Kit nuevo: src/globos.tsx.
import React from 'react';
import {Meta, TL, ramp, ease, clamp} from '../kit';
import {Cam, Banner} from '../info';
import {Tag} from '../deep';
import {OUT, Cielo, Nubes, Racimo, Globo, Penol, Kelly, Tenis, Moneda, Arroz, Bascula, Prado, Casita, Silla, Altimetro, Gps, MarTarde, Gavilan, Num, lerp, rnd} from '../globos';
import p1 from '../data/globos_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>{children}</svg>;

// cuadro 0 y bucle: Kelly colgada de un montón de globos sobre el embalse de Guatapé; se le cae un tenis
const Colgada: React.FC<{t: number; pops?: (i: number) => number; mood?: 'scream' | 'worry'; far?: number; dy?: number; shoe?: boolean}> = ({t, pops, mood = 'scream', far = 0, dy = 0, shoe = false}) => (<V><Cielo t={t} /><Nubes t={t} n={4} seed={3} o={0.8} /><Penol t={t} y={far * 120} s={1 - far * 0.22} />
  <Racimo t={t} cx={540} cy={380 + dy} rx={560} ry={330} n={74} s={0.92} hx={540} hy={850 + dy} seed={2} pops={pops} strings={74} /><Kelly t={t} x={540} y={850 + dy} s={0.95} mood={mood} shoe={shoe} /></V>);
const g01: S = ({t}) => (<><Cam t={t} t0={0} d={3.9} z0={1.0} z1={1.1} cx={540} cy={1060}><Colgada t={t + 0.3} far={ease(t / 4)} /><V><Tenis x={640 + t * 40} y={1480 + t * t * 210 + t * 60} rot={t * 190} s={Math.max(0.2, 1 - t * 0.3)} /></V></Cam>
  <Banner t={t} t0={-1} big="¿CUÁNTOS GLOBOS" small="PARA HACERTE VOLAR?" y={190} col="#ff3d5a" fs={88} /></>);

// uno: dos monedas en una canastica
const g02: S = ({t, w}) => { const s0 = L('g02').start, m1 = w('dos') + 0.05, m2 = w('monedas') + 0.15; const up = ease((t - s0 + 0.3) / 0.8); const y = 1010 - up * 60 + Math.sin(t * 2) * 12 + (t > m1 ? 22 : 0) + (t > m2 ? 22 : 0);
  const c = (t0: number, tx: number) => { const k = clamp((t - t0 + 0.28) / 0.28); return k <= 0 ? null : <Moneda x={tx} y={lerp(-100, y + 222, k * k)} s={0.82} rot={tx < 540 ? -12 : 14} />; };
  return (<><Cam t={t} t0={s0 - 0.4} d={2.6} z0={1} z1={1.08} cx={540} cy={1000}><V><Cielo t={t} /><Nubes t={t} n={5} seed={20} /><path d={`M540 ${y - 60} L360 ${y + 290} M540 ${y - 60} L720 ${y + 290} M540 ${y - 60} V${y + 250}`} stroke={OUT} strokeWidth={7} fill="none" /><Globo x={540} y={y - 60} s={2.5} col="#ff3d5a" rot={Math.sin(t * 2) * 3} out={5} />
    {c(m1, 470)}{c(m2, 618)}<path d={`M340 ${y + 290} H740 L700 ${y + 430} Q540 ${y + 470} 380 ${y + 430} Z`} fill="#ffb703" stroke={OUT} strokeWidth={12} strokeLinejoin="round" />{[0, 1, 2, 3, 4].map(i => <path key={i} d={`M${400 + i * 70} ${y + 298} l-10 130`} stroke="#c98200" strokeWidth={8} />)}</V></Cam>
    <Num t={t} t0={s0 - 0.05} txt="1" y={170} fs={230} /><Tag t={t} t0={w('diez') - 0.1} x={820} y={760} txt="10 g" bg="#fff" col={OUT} fs={92} /></>); };
const g03: S = ({t, w}) => { const s0 = L('g03').start, a = w('kilo') - 0.15; const fall = clamp((t - a + 0.2) / 0.3); const y = 950 + (t > a + 0.1 ? Math.exp(-(t - a - 0.1) * 5) * 40 * Math.sin((t - a) * 22) : 0);
  return (<><Cam t={t} t0={s0 - 0.4} d={2.4} z0={1} z1={1.06} cx={540} cy={1000}><V><Cielo t={t} /><Nubes t={t} n={5} seed={40} /><Racimo t={t} cx={540} cy={610} rx={400} ry={240} n={100} s={0.58} hx={540} hy={y} seed={5} k={ease((t - s0 + 0.3) / 0.9)} out={11} /><g opacity={clamp(fall * 4)}><Arroz t={t} x={540} y={lerp(1500, y + 8, fall)} s={0.95} /></g></V></Cam>
    <Num t={t} t0={s0 - 0.1} txt="100" y={150} fs={210} /></>); };
// 70 kg: cuenta hasta 7.000 y se levanta de la báscula
const g04: S = ({t, w}) => { const s0 = L('g04').start, n0 = w('necesitas') - 0.05, lift = w('mil'); const n = Math.round(lerp(100, 7000, ease((t - n0) / (lift - n0 + 0.1))) / 50) * 50; const u = ease((t - lift) / 0.9); const k = clamp((t - n0) / (lift - n0)); const y = 1330 - u * 290;
  const kg = t < w('setenta') ? Math.round(lerp(0, 70, (t - s0 + 0.3) / 0.8)) : Math.round(lerp(70, 0, u * 3));
  return (<><Cam t={t} t0={s0 - 0.4} d={3.5} z0={1} z1={1.07} cx={540} cy={1100} shake={t > n0 && t < lift ? 0.25 : 0}><V><Cielo t={t} /><Nubes t={t} n={4} seed={60} /><Prado y={1330} /><Bascula x={520} y={1330} n={kg} />
    <Racimo t={t} cx={560} cy={430 - u * 60} rx={720} ry={470} n={330} s={0.5} hx={741} hy={y - 634} seed={7} k={0.03 + 0.97 * k} strings={60} out={12} /><Kelly t={t} x={520} y={y} s={0.9} pose="stand" mood={u > 0.05 ? 'happy' : 'worry'} /></V></Cam>
    {t < n0 ? <Tag t={t} t0={w('setenta') - 0.1} x={540} y={200} txt="70 kg" bg="#fff" col={OUT} fs={78} /> : <Num t={t} t0={n0} txt={n.toLocaleString('es-CO')} y={150} fs={236} col="#ffe14a" />}</>); };
// la casa de California: 609 globos gigantes
const g05: S = ({t, w}) => { const s0 = L('g05').start, gi = w('Pero') - 0.15; 
  if (t < gi) return (<><Cam t={t} t0={s0 - 0.4} d={4} z0={1.04} z1={1.0} cx={540} cy={900}><V><Cielo t={t} a="#f58a4b" b="#ffe9b0" /><Nubes t={t} n={4} seed={80} col="#fff3d6" /><path d="M-100 1640 L120 1500 L300 1590 L520 1440 L760 1600 L930 1510 L1200 1640 V2100 H-100 Z" fill="#b7623f" stroke={OUT} strokeWidth={9} strokeLinejoin="round" /><path d="M-100 1760 Q400 1660 1200 1780 V2100 H-100 Z" fill="#8f4630" />
    <Racimo t={t} cx={540} cy={640 - ease((t - s0) / 3.5) * 50} rx={430} ry={330} n={200} s={0.5} hx={540} hy={1110 - ease((t - s0) / 3.5) * 50} seed={4} out={12} strings={70} /><Casita t={t} x={540} y={1290 - ease((t - s0) / 3.5) * 50} s={0.62} /></V></Cam>
    <Tag t={t} t0={w('California') - 0.15} x={540} y={170} txt="CALIFORNIA, 11 DIC 2026" bg="#fff" col={OUT} fs={58} /><Num t={t} t0={w('seiscientos') - 0.1} txt="609" y={290} fs={220} col="#ffe14a" /></>);
  const g = ease((t - gi) / 0.5);
  return (<><Cam t={t} t0={gi} d={1.8} z0={1} z1={1.08} cx={540} cy={1000}><V><Cielo t={t} a="#f58a4b" b="#ffe9b0" /><Prado y={1500} /><Globo x={640} y={1400} s={lerp(0.4, 4.6, g)} col="#ff7a1a" rot={Math.sin(t * 2) * 2} out={3.5} /><path d="M640 1400 Q660 1480 630 1560" stroke={OUT} strokeWidth={8} fill="none" /><Kelly t={t} x={230} y={1570} s={0.52} pose="stand" mood="worry" /><Globo x={358} y={1206} s={0.42} col="#2f7bff" out={14} /></V></Cam>
    <Tag t={t} t0={gi + 0.3} x={540} y={190} txt="CADA UNO: MÁS DE 4 kg" bg="#fff" col={OUT} fs={64} /></>); };
// el cura de los globos: silueta, altímetro
const g06: S = ({t, w}) => { const s0 = L('g06').start, u0 = w('Subió') - 0.1; const h = Math.round(lerp(0, 5800, ease((t - u0) / 1.6)) / 50) * 50; const k = ease((t - u0) / 1.8);
  return (<><Cam t={t} t0={s0 - 0.4} d={4.2} z0={1} z1={1.08} cx={460} cy={1000}><V><Cielo t={t} a="#4b2a86" b="#ff9a76" /><circle cx={250} cy={1330 + k * 300} r={130} fill="#ffe7a8" opacity={0.95} /><Nubes t={Math.max(0, t - u0) + 0.2} v={520} n={7} seed={100} col="#ffd3c0" o={0.75} />
    <Racimo t={t} cx={450} cy={600} rx={330} ry={230} n={110} s={0.5} hx={450} hy={960} seed={6} out={12} k={1} /><Silla t={t} x={450} y={950} s={0.78} />{t > u0 && <g opacity={ramp(t, u0, 0.25)}><Altimetro h={h} max={6000} x={790} y={460} /></g>}</V></Cam>
    <Tag t={t} t0={w('Brasil') - 0.1} x={540} y={170} txt="BRASIL, 2008" bg="#fff" col={OUT} fs={64} /><Tag t={t} t0={w('mil') - 0.1} x={450} y={290} txt={t < u0 ? '1.000 GLOBOS MÁS GRANDES' : `${h.toLocaleString('es-CO')} METROS`} bg="#ff3d5a" col="#fff" fs={t < u0 ? 48 : 70} /></>); };
const g07: S = ({t, w}) => { const s0 = L('g07').start, m = w('Apareció') - 0.2, no = w('no') - 0.05;
  if (t < m) return (<><Cam t={t} t0={s0 - 0.4} d={2.8} z0={1} z1={1.12} cx={540} cy={860} shake={t > no && t < no + 0.3 ? 0.7 : 0}><V><Cielo t={t} a="#4b2a86" b="#ff9a76" /><Nubes t={t} v={60} n={6} seed={140} col="#ffd3c0" o={0.6} /><Gps t={t} x={530} y={930} s={0.92} lost={t > no ? 1 : 0} />
    <g stroke={OUT} strokeWidth={12} strokeLinejoin="round" fill="#7a4a6e"><path d="M1240 2060 Q1120 1500 790 1150 Q700 1080 690 1170 Q690 1240 740 1300 Q760 1420 700 1480 L620 1540 Q640 1760 800 2060 Z" />{[0, 1, 2, 3].map(q => <path key={q} d={`M${250 + q * 18} ${1010 + q * 92} Q${190 + q * 18} ${1010 + q * 92} ${200 + q * 18} ${1056 + q * 92} Q${214 + q * 18} ${1096 + q * 92} ${270 + q * 18} ${1092 + q * 92} L${360 + q * 14} ${1080 + q * 92} Q${392 + q * 14} ${1040 + q * 92} ${350 + q * 14} ${1014 + q * 92} Z`} />)}</g></V></Cam><Tag t={t} t0={no} x={540} y={190} txt="NO SABÍA USARLO" bg="#ff3d5a" col="#fff" fs={76} /></>);
  return (<><Cam t={t} t0={m} d={2.6} z0={1} z1={1.07} cx={540} cy={980}><V><MarTarde t={t} />{[[400, 1180, 0.62, '#ff3d5a'], [560, 1240, 0.75, '#ffb703'], [700, 1150, 0.5, '#8a4fff'], [290, 1290, 0.55, '#19c3b2']].map(([x, y, s, c], i) => { const b = Math.sin(t * 1.6 + i * 1.7) * 14; return <g key={i}><Globo x={(x as number) + Math.sin(t + i) * 10} y={(y as number) + b + 30} s={s as number} col={c as string} rot={58 + i * 22} out={12} /><path d={`M${(x as number) - 90} ${(y as number) + 46} q90 26 250 0`} stroke="#8fa4ff" strokeWidth={8} fill="none" strokeLinecap="round" /></g>; })}</V></Cam></>); };
// más arriba de las nubes: ¿y para bajar? El gavilán
const g08: S = ({t, w}) => { const s0 = L('g08').start, q = w('Y') - 0.1; const p0 = L('g08').end - 0.15; const peck = t > p0 - 0.25 && t < p0 + 0.2 ? Math.sin(clamp((t - p0 + 0.25) / 0.45) * Math.PI) : 0;
  const pops = (i: number) => { const ti = p0 + 0.02 + (i % 7 === 3 ? 0.0 : 0.25 + rnd(i) * 0.95); return rnd(i + 50) < 0.5 || i % 7 === 3 ? clamp((t - ti) / 0.16) : 0; };
  const drop = Math.max(0, t - p0 - 0.35);
  return (<><Cam t={t} t0={s0 - 0.4} d={3.4} z0={1} z1={1.05} cx={540} cy={1000} shake={t > p0 ? 0.35 : 0}><Colgada t={t} mood={t > p0 ? 'scream' : 'worry'} far={1 - drop * 0.5} dy={-30 + drop * drop * 60} pops={pops} /><V><Nubes t={t} n={3} seed={170} o={0.9} /><Gavilan t={t} x={lerp(-340, 150, ease((t - s0) / 1.3))} y={640 + Math.sin(t * 3) * 18} s={0.95} peck={peck} /></V></Cam>
    {t < q ? <Num t={t} t0={s0 - 0.05} txt="7.000" y={190} fs={210} col="#ffe14a" small="PARA SUBIR" /> : <Banner t={t} t0={q} big="¿Y PARA BAJAR?" small="COMENTA TU NÚMERO" y={190} col="#ff3d5a" fs={88} />}</>); };

export const GLOBOS: Record<number, Meta> = {
  1: {title: ['¿Cuántos globos para hacerte volar?', ''], badge: '', audio: 'globos_p1.m4a', tl: TL1, grain: 0, vignette: 0.12, noEnd: true, capY: 1440, endcard: ['', '', '', ''],
    keys: ['cuántos', 'globos', 'helio', 'volar', 'uno', 'diez', 'gramos', 'monedas', 'cien', 'kilo', 'arroz', 'setenta', 'siete', 'mil', 'california', 'casa', 'seiscientos', 'nueve', 'gigantes', 'cura', 'seis', 'metros', 'gps', 'no', 'mar', 'subir', 'bajar'],
    scenes: {g01, g02, g03, g04, g05, g06, g07, g08}} as Meta,
};
