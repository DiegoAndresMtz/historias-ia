// «¿Cuántas picaduras de abeja aguanta tu cuerpo?» — PREGUNTA GANCHO (27-dic). Guion en stories/abejas/. Kit nuevo: src/abejas.tsx.
import React from 'react';
import {Meta, TL, ramp, ease, clamp} from '../kit';
import {Cam} from '../info';
import {Tag} from '../deep';
import {INK, MIEL, MIEL_L, CERA, ROJO, SAB, Panal, Abeja, Enjambre, Duvan, Contador, Silueta, Cruz, Sello, Sabana, Rio, WL, Cabeza, Perro, Coco, Ondas, Burbujas, Camino, Charco, Corredor, lerp, rnd} from '../abejas';
import p1 from '../data/abejas_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>{children}</svg>;
const F = 'Montserrat';

const Titulo: React.FC<{t: number; t0: number; a: string; b?: string; y?: number; fa?: number; fb?: number; col?: string}> = ({t, t0, a, b, y = 70, fa = 84, fb = 66, col = ROJO}) => {
  const k = t0 < 0 ? 1 : ramp(t, t0, 0.25); if (k <= 0) return null; const pop = 1 + 0.2 * Math.max(0, 1 - (t - t0) / 0.3) * (t0 < 0 ? 0 : 1);
  return (<div style={{position: 'absolute', top: y, width: 1080, textAlign: 'center', opacity: k, transform: `scale(${pop}) rotate(-1.5deg)`}}>
    <span style={{display: 'inline-block', background: col, color: '#fff', fontFamily: F, fontWeight: 900, fontSize: fa, padding: '6px 30px', borderRadius: 22, border: `7px solid ${INK}`, boxShadow: `0 10px 0 ${INK}`}}>{a}</span>
    {b && <div style={{marginTop: 20, fontFamily: F, fontWeight: 900, fontSize: fb, lineHeight: 1.1, color: '#fff', WebkitTextStroke: `11px ${INK}`, paintOrder: 'stroke fill', whiteSpace: 'nowrap'}}>{b}</div>}
  </div>);
};

// cuadro 0 (y el final): Duván cubierto de abejas
const Cero: React.FC<{t: number}> = ({t}) => (<Cam t={t} t0={0} d={4} z0={1.0} z1={1.06} cx={540} cy={950}><V>
  <Panal t={t} />
  <Enjambre t={t} cx={540} cy={1000} rx={520} ry={620} n={46} s={0.5} seed={1} />
  <Duvan t={t} x={540} y={1300} mood="scream" welts={1} arms={1} shake={0.6} />
  <Enjambre t={t} cx={540} cy={1000} rx={300} ry={420} n={30} s={0.42} seed={2} />
</V></Cam>);
const s01: S = ({t, w}) => (<><Cero t={t} />
  <Titulo t={t} t0={-1} a="¿CUÁNTAS PICADURAS" b="AGUANTA TU CUERPO?" />
  <Tag t={t} t0={w('aguantarías') - 0.15} x={540} y={350} txt="¿Y TÚ?" bg={MIEL_L} col={INK} fs={60} /></>);

// una abeja llega y pica: 1 → 15
const s02: S = ({t, w}) => {
  const s0 = L('a02').start - 0.35, ts = w('duele') - 0.05, tq = w('quince');
  const fly = ease((t - s0) / (ts - s0)); const bx = lerp(1250, 700, fly), by = lerp(500, 840, fly) + Math.sin(t * 9) * 20 * (1 - fly);
  const n = t < ts ? 0 : t < tq ? 1 : Math.round(lerp(1, 15, (t - tq) / 0.6));
  const mood = t < ts ? 'calm' : 'ouch';
  return (<><V><Panal t={t} dim={0.15} />
    {t >= tq && <Enjambre t={t} cx={540} cy={950} rx={380} ry={420} n={14} k={(t - tq) / 0.6} s={0.42} seed={3} />}
    <Duvan t={t} x={540} y={1300} mood={mood as any} welts={n / 40} shake={t > ts && t < ts + 0.35 ? 1 : 0} />
    {t < ts + 0.4 && <Abeja t={t} x={bx} y={by} s={1.1} dir={-1} rot={fly * 20} />}
    {t > ts && t < ts + 0.3 && <circle cx={660} cy={870} r={40 + 200 * (t - ts)} fill="none" stroke="#fff" strokeWidth={14} opacity={1 - (t - ts) / 0.3} />}
    <Contador x={540} y={520} n={n} s={0.85} t={t} />
    <Cruz x={880} y={330} s={0.8} k={ramp(t, w('urgencias') - 0.15, 0.3)} /></V>
    <Tag t={t} t0={w('quince') - 0.05} x={420} y={260} txt="15 = URGENCIAS" bg={ROJO} col="#fff" fs={58} /></>);
};

// 500: un niño
const s03: S = ({t, w}) => {
  const t0 = w('Quinientas') - 0.1, n = ramp(t, t0, 0.9), dead = ramp(t, w('matar'), 0.5);
  return (<><V><Panal t={t} dim={0.35} />
    <Silueta t={t} x={540} y={1170} s={0.72} n={n} dead={dead} id="nino" />
    <Enjambre t={t} cx={540} cy={900} rx={380} ry={460} n={22} s={0.4} seed={4} />
    <Contador x={540} y={330} n={lerp(15, 500, (t - t0) / 0.9)} s={0.85} t={t} /></V>
    <Tag t={t} t0={w('niño') - 0.2} x={540} y={470} txt="PUEDEN MATAR A UN NIÑO" bg={INK} col={MIEL_L} fs={54} /></>);
};

// 1.100: un adulto
const s04: S = ({t, w}) => {
  const t0 = w('adulto') - 0.1, t1 = w('cien') + 0.2, k = ease((t - t0) / (t1 - t0));
  return (<><V><Panal t={t} dim={0.35} />
    <Silueta t={t} x={230} y={1330} s={0.5} n={1} dead={1} id="nino2" />
    <Silueta t={t} x={650} y={1230} s={0.92} n={k * 0.95} id="adulto" />
    <Contador x={540} y={330} n={lerp(500, 1100, k)} s={0.85} t={t} /></V>
    <Tag t={t} t0={w('cien') - 0.1} x={540} y={470} txt="ADULTO: UNAS 1.100" bg={MIEL_L} col={INK} fs={58} /></>);
};

// 1962, Zimbabue: 2.443… y vivió
const s05: S = ({t, w}) => {
  const t0 = w('dos'), t1 = w('tres') + 0.15, k = ease((t - t0) / (t1 - t0)); const n = t < t0 ? 1100 : lerp(1100, 2443, k);
  const sh = t > t1 - 0.05 && t < t1 + 0.3 ? 0.8 : 0;
  return (<><Cam t={t} t0={t1} d={0.3} z0={1.03} z1={1} cx={540} cy={1000} shake={sh}><V>
    <Sabana t={t} sepia={0.6} horizon={1150} />
    <Silueta t={t} x={540} y={1260} s={0.92} n={0.95} over={k} id="record" col="#f3e2bc" />
    <Enjambre t={t} cx={540} cy={950} rx={480} ry={520} n={Math.round(18 + 30 * k)} s={0.42} seed={5} />
    <Contador x={540} y={520} n={n} s={0.9} hot={k > 0.05} t={t} />
    <Sello x={800} y={1250} txt="VIVIÓ" k={ramp(t, w('vivió') - 0.1, 0.25)} col={SAB} /></V></Cam>
    <Tag t={t} t0={w('sesenta') - 0.1} x={540} y={150} txt="1962 · ZIMBABUE" bg={CERA} col={INK} fs={64} />
    <Tag t={t} t0={w('tres') - 0.2} x={540} y={270} txt="EL RÉCORD" bg={ROJO} col="#fff" fs={52} /></>);
};

// se tiró al río: las abejas esperan afuera… y el cocodrilo
const Splash: React.FC<{t: number; t0: number; x: number; y: number}> = ({t, t0, x, y}) => { const k = (t - t0) / 0.7; if (k < 0 || k > 1) return null;
  return (<g>{[...Array(14)].map((_, i) => { const a = -Math.PI * (0.1 + 0.8 * rnd(i + 20)), v = 260 + rnd(i) * 260;
    return <circle key={i} cx={x + Math.cos(a) * v * k} cy={y + Math.sin(a) * v * k + 600 * k * k} r={16 * (1 - k) + 6} fill="#e8f4e0" stroke={INK} strokeWidth={4} />; })}</g>); };
const s06: S = ({t, w}) => {
  const tj = w('río') - 0.15, tw = w('esperaron') - 0.2, tc = w('cocodrilo') - 0.75, tp = w('comió') - 0.05;
  const up = ramp(t, tj + 0.6, 0.4); const sink = ramp(t, tp, 0.7);
  const cx = lerp(1550, 960, (t - tc) / (tp - tc));
  return (<><Cam t={t} t0={0} d={1} z0={1.3} z1={1.3} cx={560} cy={1010}><V><Rio t={t}>
    <Enjambre t={t} cx={520} cy={lerp(700, 900, ramp(t, tj, 0.6))} rx={460} ry={130} n={60} k={ramp(t, tj - 0.4, 0.6)} s={0.4} seed={6} />
    {up > 0 && <Cabeza t={t} x={360} y={WL + 120 - 120 * up} s={1} gasp={1} />}
    {up > 0 && sink < 1 && <Perro t={t} x={720} y={WL + 120 - 120 * up} s={0.95} sink={sink} />}
    {t > tc && <Coco t={t} x={cx} y={WL - 8} s={1.35} dir={-1} k={ramp(t, tc, 0.4) * (1 - ramp(t, tp + 0.9, 0.5))} />}
    <Ondas t={t} x={540} y={WL + 30} t0={tj} n={3} s={1.2} />
    {t > tp && <Ondas t={t} x={720} y={WL + 30} t0={tp} n={3} s={0.8} />}
    <Burbujas t={t} x={720} y={WL + 20} k={(t - tp) / 1.4} />
    <Splash t={t} t0={tj} x={540} y={WL} />
  </Rio></V></Cam>
    <Tag t={t} t0={tw} x={540} y={170} txt="TE ESPERAN AFUERA" bg={MIEL_L} col={INK} fs={60} />
    <Tag t={t} t0={w('cocodrilo') - 0.15} x={540} y={290} txt="…Y UN COCODRILO" bg={INK} col={MIEL_L} fs={58} /></>);
};

// si te persiguen: nada de agua, corre derecho
const s07: S = ({t, w}) => {
  const tr = w('corre') - 0.1, tm = w('metros') + 0.2, pos = ease((t - tr) / (tm - tr)) * (t > tr ? 1 : 0);
  return (<><V><Camino t={t} pos={pos} k400={ramp(t, w('cuatrocientos') - 0.1, 0.3)} />
    <Charco x={260 - pos * 1100} y={1215} k={ramp(t, w('agua') - 0.15, 0.25)} />
    <Corredor t={t} x={640} y={1240} s={0.95} run={t > tr ? 1 : 0} />
    <Enjambre t={t} cx={lerp(160, 300, pos)} cy={760} rx={240} ry={220} n={34} s={0.4} seed={7} /></V>
    <Tag t={t} t0={w('agua') - 0.15} x={540} y={150} txt="NO TE METAS AL AGUA" bg={ROJO} col="#fff" fs={58} />
    <Tag t={t} t0={tr} x={540} y={270} txt="¡CORRE!" bg={SAB} col="#fff" fs={76} />
    <Tag t={t} t0={w('cuatrocientos') - 0.1} x={540} y={420} txt="TE SIGUEN +400 m" bg={MIEL_L} col={INK} fs={58} /></>);
};

// vuelve al cuadro 0
const s08: S = ({t, w}) => { const q = L('a08').start - 0.3;
  return (<><Cero t={t - q} /><Titulo t={t} t0={q} a="¿CUÁNTAS PICADURAS" b="AGUANTARÍAS TÚ?" fb={84} /></>); };

export const ABEJAS: Record<number, Meta> = {
  1: {title: ['¿Cuántas picaduras de abeja aguanta tu cuerpo?', ''], badge: '', audio: 'abejas_p1.m4a', tl: TL1, grain: 0, vignette: 0.15, noEnd: true, noCut: true, endcard: ['', '', '', ''], capY: 1460,
    keys: ['cuántas', 'picaduras', 'abeja', 'aguanta', 'cuerpo', 'número', 'una', 'duele', 'quince', 'urgencias', 'quinientas', 'matar', 'niño', 'adulto', 'mil', 'cien',
      'sesenta', 'dos', 'zimbabue', 'cuatrocientas', 'cuarenta', 'tres', 'vivió', 'río', 'esperaron', 'afuera', 'cocodrilo', 'perro', 'agua', 'corre', 'cuatrocientos', 'metros', 'dijiste'],
    scenes: {a01: s01, a02: s02, a03: s03, a04: s04, a05: s05, a06: s06, a07: s07, a08: s08}} as Meta,
};
