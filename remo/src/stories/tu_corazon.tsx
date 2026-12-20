// «Pon dos dedos en tu cuello» — DATOS DE MIEDO que se sienten (22-dic). Guion en stories/tu_corazon/. Kit nuevo: src/corazon.tsx (papel recortado).
import React from 'react';
import {Meta, TL, ramp, ease, clamp} from '../kit';
import {Cam, Banner} from '../info';
import {Tag} from '../deep';
import {Num} from '../globos';
import {INK, Fondo, Corazon, Vera, Chispa, Caja, Dormida, Extrano, Onda, RelojNoche, Hojita, Cuenta, lat, lerp, rnd} from '../corazon';
import p1 from '../data/tu_corazon_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>{children}</svg>;
export const BPM = 72;
const LILA = ['#8f74e8', '#a78df0', '#bda8f7', '#d3c4fc', '#e6dcff'], ROJO = ['#4a0f35', '#6d1740', '#94204a', '#b92b52', '#d93a5a'], AZUL = ['#16104a', '#221a66', '#2f2482', '#3d309c', '#4c3db4'];

const c01: S = ({t, w}) => { const b = lat(t + 0.05, BPM), o = w('fuera') - 0.45; const k = ease((t - o) / 0.7);
  return (<><Cam t={t} t0={0} d={3.4} z0={1.0} z1={1.12} cx={620} cy={1180}><V><Fondo t={t} cols={LILA} cy={760} b={b} /><Vera t={t} b={b} mood={t > o ? 'shock' : 'calm'} look={t > o ? -0.6 : 0.5} /></V></Cam>
    {t > o && <V><g opacity={clamp((t - o) * 6)}><Corazon t={t} x={lerp(540, 290, k)} y={lerp(1500, 760, k)} s={lerp(0.15, 0.92, k)} b={b} rot={lerp(-40, -8, k)} /></g></V>}
    {t < o && <Banner t={t} t0={-1} big="PON DOS DEDOS" small="EN TU CUELLO" y={150} col="#e8304f" fs={100} />}</>); };
const c02: S = ({t, w}) => { const s0 = L('c02').start, j = w('En') - 0.2; const b = lat(t + 0.05, BPM); const el = w('electricidad');
  if (t < j) return (<Cam t={t} t0={s0 - 0.4} d={2.6} z0={1} z1={1.1} cx={540} cy={900}><V><Fondo t={t} cols={ROJO} b={b} r0={440} /><Corazon t={t} x={530} y={960} s={1.25} b={b} />{[...Array(6)].map((_, i) => <Chispa key={i} t={t} i={i} x={540 + Math.cos(i * 1.05) * 330} y={930 + Math.sin(i * 1.05) * 400} s={1.1} k={t > w('propia') - 0.1 ? clamp(Math.sin(t * 31 + i * 2) * 2 + (t > el ? 0.6 : 0)) : 0} />)}</V></Cam>);
  return (<><Cam t={t} t0={j} d={3.4} z0={1} z1={1.07} cx={540} cy={920}><V><Fondo t={t} cols={['#0c5f6b', '#12808a', '#1c9ea3', '#3cbcb9', '#74d6cd']} b={0} r0={560} /><Caja t={t} b={b} /></V></Cam><Tag t={t} t0={w('Taiwán') - 0.1} x={540} y={170} txt="TAIWÁN" bg="#fff8ec" col={INK} fs={72} /><Tag t={t} t0={w('nunca') - 0.1} x={540} y={292} txt="NUNCA DEJÓ DE LATIR" bg="#e8304f" col="#fff" fs={60} /></>); };
const c03: S = ({t, w}) => { const s0 = L('c03').start, sy = w('su') - 0.1; const k = ease((t - sy) / 1.1); const b = lat(t, BPM);
  return (<><Cam t={t} t0={s0 - 0.4} d={4.6} z0={1.0} z1={1.05} cx={540} cy={960}><V><Dormida t={t} /><Extrano t={t} /><rect x={-100} y={944} width={1280} height={32} fill="#fff8ec" />
    <g opacity={ramp(t, w('oye') - 0.3, 0.4)}><Onda t={t} y={860} col="#ffe14a" ph={0} /><Onda t={t} y={1075} col="#fff8ec" ph={lerp(0.46, 0, k)} /></g></V></Cam>
    {k > 0.9 && <Tag t={t} t0={sy + 0.95} x={540} y={170} txt="AUNQUE NO SE CONOZCAN" bg="#fff8ec" col={INK} fs={58} />}{void b}</>); };
const c04: S = ({t, w}) => { const s0 = L('c04').start, v = w('veinticuatro') - 0.15, su = w('Lo') - 0.15; const b = lat(t, t > v ? 96 : BPM); const k = ease((t - s0) / (w('diez') - s0 + 0.1));
  return (<><Cam t={t} t0={s0 - 0.4} d={6} z0={1} z1={1.1} cx={540} cy={860} shake={t > w('diez') && t < w('diez') + 0.35 ? 0.7 : 0}><V><Fondo t={t} cols={t > w('diez') ? ['#7d1230', '#5a1048', '#3d1560', '#2f2482', '#3d309c'] : AZUL} r0={470} b={b} cy={830} /><RelojNoche t={t} k={k} b={b} /></V></Cam>
    {t < su ? <Tag t={t} t0={v} x={540} y={170} txt="24 DE DICIEMBRE" bg="#fff8ec" col={INK} fs={76} /> : <><Tag t={t} t0={su} x={540} y={150} txt="+37 % DE INFARTOS" bg="#e8304f" col="#fff" fs={80} /><Tag t={t} t0={su + 0.25} x={540} y={282} txt="283.014 casos, 16 años" bg="#fff8ec" col={INK} fs={50} /></>}
    {t > v && <Tag t={t} t0={w('diez') - 0.1} x={540} y={930} txt="10:00 p. m." bg="#e8304f" col="#fff" fs={78} />}</>); };
const c05: S = ({t, w}) => { const s0 = L('c05').start; const k = clamp((t - w('dos') + 0.1) / 0.9);
  return (<Cam t={t} t0={s0 - 0.4} d={2} z0={1} z1={1.08} cx={540} cy={880}><V><Fondo t={t} cols={LILA} r0={520} /><Hojita t={t} k={k} /></V></Cam>); };
// los 6 segundos: nada late en pantalla (para no contagiar el ritmo), solo el aro
const c06: S = ({t, w}) => { const s0 = L('c06').start, e = L('c06').end, t0 = e + 0.15; void w; const on = t > t0 - 0.12; const g = ease((t - t0 + 0.3) / 0.3);
  if (!on) return (<><Cam t={t} t0={s0 - 0.4} d={3.6} z0={1.08} z1={1.22} cx={640} cy={1190}><V><Fondo t={t} cols={LILA} cy={760} /><Vera t={t} b={lat(t, BPM)} mood="count" look={0.5} /></V></Cam><Tag t={t} t0={w('seis') - 0.1} x={540} y={170} txt="6 SEGUNDOS × 10" bg="#e8304f" col="#fff" fs={84} /></>);
  return (<><V><Fondo t={0} cols={['#12a67c', '#3fbd95', '#74d3b1', '#a5e6cd', '#cff5e6']} r0={lerp(300, 470, g)} cy={900} /><Cuenta t={t} t0={t0} n={6} /></V><Banner t={t} t0={t0 - 0.1} big={t < t0 + 6 ? 'CUENTA TUS LATIDOS' : 'PONLE UN CERO'} y={190} col="#e8304f" fs={74} />
    <Tag t={t} t0={t0 + 0.6} x={540} y={1440} txt="No quites los dedos" bg="#fff8ec" col={INK} fs={56} /><Tag t={t} t0={t0 + 2.6} x={540} y={1550} txt="¿Dolor en el pecho? No esperes: a urgencias" bg={INK} col="#fff" fs={34} /></>); };
const c07: S = ({t}) => { const s0 = L('c07').start; const b = lat(t + 0.05, BPM);
  return (<><Cam t={t} t0={s0 - 0.4} d={1.6} z0={1.1} z1={1.0} cx={620} cy={1180}><V><Fondo t={t} cols={LILA} cy={760} b={b} /><Vera t={t} b={b} mood="calm" look={0} /></V></Cam><Banner t={t} t0={s0 - 0.35} big="¿CUÁNTO TE DIO?" small="COMENTA TU NÚMERO" y={150} col="#e8304f" fs={92} /></>); };
void Num; void rnd;

export const TU_CORAZON: Record<number, Meta> = {
  1: {title: ['Pon dos dedos en tu cuello', ''], badge: '', audio: 'tu_corazon_p1.m4a', tl: TL1, grain: 0.03, vignette: 0.1, noEnd: true, capY: 1440, endcard: ['', '', '', ''],
    keys: ['dos', 'dedos', 'cuello', 'late', 'latiendo', 'fuera', 'electricidad', 'nunca', 'latir', 'historia', 'corazón', 'tuyo', 'más', 'infartos', 'noche', 'veinticuatro', 'diciembre', 'diez', 'faltan', 'días', 'latidos', 'seis', 'cero'],
    scenes: {c01, c02, c03, c04, c05, c06, c07}} as Meta,
};
