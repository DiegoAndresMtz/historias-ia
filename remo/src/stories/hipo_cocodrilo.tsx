// «¿Quién gana: un hipopótamo o un cocodrilo?» — PREGUNTA GANCHO (16-dic). Guion en stories/hipo_cocodrilo/.
// Personajes nuevos: Hippo y Croc (fighters.tsx). Kit nuevo: rio.tsx (río, balanza, medidor con nombres, letrero de peligro, río Magdalena).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Meta, TL, clamp, ramp} from '../kit';
import {Cam, Banner, Stat} from '../info';
import {Hippo, Croc, Burst, Dust, Speed, flight} from '../fighters';
import {River, WaterFront, Splash, RioCol, HippoHead, DangerSign, Seesaw, VsMeter, NameTag} from '../rio';
import p1 from '../data/hipo_cocodrilo_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const lerp = (a: number, b: number, k: number) => a + (b - a) * clamp(k);
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>{children}</svg>;
const M = (t: number) => <VsMeter l="HIPOPÓTAMO" r="COCODRILO" p={
  t < 4.4 ? 50 : t < 6.9 ? lerp(50, 28, (t - 4.4) / 1.2) : t < 13.5 ? lerp(28, 62, (t - 8.9) / 3.5) : t < 19.3 ? lerp(62, 88, (t - 16.9) / 0.8) : 88} />;

// gancho: frente a frente en la orilla + la pregunta en grande desde el cuadro 0
const FaceOff: React.FC<{t: number}> = ({t}) => (<V><River t={t} bank={1260} />
  <Croc t={t} x={850} y={1640} s={0.78} face={-1} open={0.55 + 0.25 * Math.sin(t * 3)} />
  <Hippo t={t} x={230} y={1660} s={1.0} open={0.75 + 0.2 * Math.sin(t * 2.2)} head={16 + 4 * Math.sin(t * 2.2)} />
  <Dust t={t} t0={0} x={540} y={1600} s={0.8} /></V>);
const h01: S = ({t, w}) => (<><Cam t={t} t0={0} d={3.4} z0={1.12} z1={1.0} cy={1500}><FaceOff t={t} /></Cam>
  {M(t)}
  <Banner t={t} t0={-1} big="¿QUIÉN GANA?" small="HIPOPÓTAMO O COCODRILO" y={230} col="#e4572e" />
  <NameTag t={t} t0={-1} x={270} y={1700} txt="HIPOPÓTAMO" col="#9b6fa0" /><NameTag t={t} t0={-1} x={820} y={1700} txt="COCODRILO" col="#4f7a2e" />
  <Banner t={t} t0={w('Escoge') - 0.1} big="¡ESCOGE YA!" y={1790} col="#2e86ab" /></>);

// la mordida: primer plano del cocodrilo que cierra la boca
const h02: S = ({t, w}) => { const m = w('muerde'); const snap = t < m - 0.4 ? 0.2 : t < m ? lerp(0.2, 1, (t - m + 0.4) / 0.4) : t < m + 0.12 ? lerp(1, 0, (t - m) / 0.12) : t < 5.6 ? 0 : 0.5 + 0.5 * Math.sin((t - 5.6) * 8);
  return (<><Cam t={t} t0={L('h02').start} d={3} z0={1.0} z1={1.1} cy={1200} shake={t > m && t < m + 0.2 ? 1 : 0}><V><River t={t} bank={1360} />
    <Croc t={t} x={720} y={1330} s={1.25} face={-1} open={snap} />
    <Splash t={t} t0={m} x={150} y={1300} s={0.9} />
    <Burst t={t} t0={m} x={180} y={1180} s={1} txt="¡CRAC!" /></V></Cam>
    {M(t)}
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}><Stat t={t} t0={w('más') - 0.3} y={1440} label="MORDIDA" left={['Hipo', 1800, '1.800 psi']} right={['Cocodrilo', 3700, '+3.700 psi']} max={4600} /></svg>
    <Banner t={t} t0={w('doble') - 0.1} big="x2" small="MÁS DEL DOBLE" y={230} col="#4f7a2e" /></>);
};

// el peso: balanza con 1 hipopótamo vs 6 cocodrilos, luego el bostezo con colmillos
const MiniCrocs: React.FC<{t: number}> = ({t}) => <g>{[0, 1, 2, 3, 4, 5].map(i => <Croc key={i} t={t + i} x={(i % 3 - 1) * 120} y={-(Math.floor(i / 3)) * 40} s={0.15} face={i % 2 ? 1 : -1} />)}</g>;
const h03: S = ({t, w}) => { const ton = w('toneladas'), col = w('colmillos');
  if (t < col - 0.15) return (<><Cam t={t} t0={L('h03').start} d={4} z0={1.0} z1={1.06} cy={1400}><V><River t={t} bank={1300} />
    <Seesaw x={540} y={1720} k={ramp(t, ton - 0.15, 0.5)} left={<Hippo t={t} x={-40} y={0} s={0.5} />} right={<MiniCrocs t={t} />} />
    <Dust t={t} t0={ton + 0.3} x={290} y={1700} s={0.7} /></V></Cam>
    {M(t)}
    <Banner t={t} t0={w('cuatro') - 0.1} big="4,5 TONELADAS" small={t > w('seis') - 0.1 ? '6 VECES MÁS' : undefined} y={230} col="#9b6fa0" /></>);
  const o = ramp(t, col - 0.1, 0.5);
  return (<><Cam t={t} t0={col - 0.15} d={1.6} z0={1.0} z1={1.1} cy={1250}><V><River t={t} bank={1360} />
    <Hippo t={t} x={250} y={1700} s={1.1} open={o} head={22 * o} /></V></Cam>
    {M(t)}
    <Banner t={t} t0={w('medio') - 0.1} big="COLMILLOS: 50 cm" y={230} col="#c1121f" /></>);
};

// el choque: el cocodrilo se lanza, el hipopótamo carga con la boca abierta y lo devuelve al agua
const LUNGE = 14.25, CH = 16.45, HIT = 16.9;
const h04: S = ({t}) => {
  const lk = ramp(t, LUNGE - 0.1, 0.45);
  const f = flight(t, HIT, 650, 1560, 330, 1400, 1330);
  let cx = lerp(900, 650, lk), cy = lerp(1350, 1560, lk), cpose: any = t < LUNGE ? 'swim' : 'lunge', crot = t < LUNGE ? 0 : -10 * (1 - ramp(t, LUNGE + 0.4, 0.4)), cface: 1 | -1 = -1, cwat = t < LUNGE ? 1 : 0;
  if (t >= HIT) { cx = f.x; cy = f.y; cpose = 'flip'; crot = f.landed ? 0 : (t - HIT) * 420; cwat = 0;
    if (f.landed) { cpose = 'swim'; cface = 1; cx = f.x + (t - f.tl) * 300; cy = 1350; cwat = 1; } }
  const hx = t < CH ? 260 : lerp(260, 400, (t - CH) / 0.45);
  const hOpen = t < CH - 0.2 ? 0 : t < HIT + 0.5 ? ramp(t, CH - 0.2, 0.3) : t < 17.9 ? 0.3 : ramp(t, 17.9, 0.4);
  const hHead = t < 17.9 ? 8 * hOpen : 24 * hOpen;
  return (<><Cam t={t} t0={L('h04').start} d={5} z0={1.0} z1={1.08} cy={1450} shake={t > HIT && t < HIT + 0.3 ? 1 : 0}><V><River t={t} bank={1400} />
    <Croc t={t} x={cx} y={cy} s={0.62} face={cface} pose={cpose} open={t < LUNGE ? 0 : t < HIT ? 0.8 : 0.3} rot={crot} />
    {(t < LUNGE || f.landed) && <WaterFront t={t} y={cy - 22} h={1400 - cy + 22} />}
    <Hippo t={t} x={hx} y={1640} s={0.85} pose={t > CH && t < HIT + 0.3 ? 'charge' : 'idle'} open={hOpen} head={hHead} />
    {t > CH && t < HIT && <Speed x={hx + 200} y={1440} dir={1} />}
    <Splash t={t} t0={LUNGE} x={820} y={1380} s={0.8} />
    <Burst t={t} t0={HIT} x={640} y={1360} s={1.2} txt="¡PAM!" />
    <Splash t={t} t0={f.tl} x={f.x} y={1350} s={1.1} /></V></Cam>
    {M(t)}
    <Banner t={t} t0={17.95} big="GANA EL HIPOPÓTAMO" y={230} col="#9b6fa0" /></>);
};

// Colombia: río Magdalena, letrero de peligro, cabezas que se multiplican; 260 → 1.200
const SPOTS = [...Array(26)].map((_, i) => ({x: 80 + ((i * 397) % 920), y: 960 + ((i * 211) % 560), s: 0.5 + ((i * 7) % 5) * 0.08}));
const h05: S = ({t, w}) => { const c0 = w('Colombia'), dz = w('diez'), mil = w('mil');
  const n = t < dz ? 260 : Math.round(lerp(260, 1200, (t - dz) / (mil - dz + 0.2)));
  const shown = t < dz ? 6 : Math.round(lerp(6, 26, (t - dz) / (mil - dz)));
  const fs = SPOTS.slice(0, shown).sort((a, b) => a.y - b.y);
  return (<><Cam t={t} t0={L('h05').start} d={5.6} z0={1.0} z1={1.08} cy={1200}><V><RioCol t={t} />
    {fs.map((p, i) => <HippoHead key={p.x} t={t} x={p.x} y={p.y} s={p.s * 1.2} k={ramp(t, i < 6 ? c0 + i * 0.15 : dz + (i - 6) * ((mil - dz) / 20), 0.3)} />)}
    <DangerSign t={t} t0={c0 + 0.2} x={830} y={1290} s={0.85} /></V></Cam>
    <div style={{position: 'absolute', top: 980, left: 50, fontFamily: 'Montserrat', fontWeight: 900, fontSize: 190, color: t >= mil - 0.05 ? '#ffd23f' : '#fff',
      WebkitTextStroke: '14px #1b1b1f', paintOrder: 'stroke fill', opacity: ramp(t, w('doscientos') - 0.2, 0.3)}}>{n.toLocaleString('es-CO')}</div>
    <Banner t={t} t0={c0 - 0.1} big="COLOMBIA" small="MAGDALENA MEDIO" y={230} col="#f3a712" /></>);
};

const h06: S = ({t, w}) => (<><FaceOff t={t} />
  <AbsoluteFill style={{background: 'rgba(0,0,0,.25)'}} />
  {M(t)}
  <Banner t={t} t0={L('h06').start - 0.2} big="¿ACERTASTE?" small="COMENTA QUÉ ESCOGISTE" y={230} col="#e4572e" />
  <NameTag t={t} t0={0} x={270} y={1700} txt="HIPOPÓTAMO" col="#9b6fa0" /><NameTag t={t} t0={0} x={820} y={1700} txt="COCODRILO" col="#4f7a2e" /></>);

export const HIPO_COCODRILO: Record<number, Meta> = {
  1: {title: ['¿Quién gana: un hipopótamo o un cocodrilo?', ''], badge: '', audio: 'hipo_cocodrilo_p1.m4a', tl: TL1, grain: 0, vignette: 0.15, noEnd: true, capY: 700,
    endcard: ['', '', '', ''],
    keys: ['hipopótamo', 'cocodrilo', 'doble', 'fuerza', 'cuatro', 'toneladas', 'seis', 'colmillos', 'medio', 'metro', 'nunca', 'territorio', 'colombia',
      'doscientos', 'sesenta', 'mil', 'acertaste', 'comenta', 'escoge'],
    scenes: {h01, h02, h03, h04, h05, h06}} as Meta,
};
