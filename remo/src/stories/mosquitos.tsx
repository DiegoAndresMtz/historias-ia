// «¿Cuántos mosquitos se necesitan para dejarte sin una gota de sangre?» — PREGUNTA GANCHO (21-dic). Guion en stories/mosquitos/. Kit nuevo: src/mosquitos.tsx.
import React from 'react';
import {Meta, TL, ramp, ease, clamp} from '../kit';
import {Cam, Banner} from '../info';
import {Tag} from '../deep';
import {Calor, Zancudo, Nube, Jairo, Cuchara, Gotas, Bolsa, Cuerpo, Tundra, Trono, Brazo, Num, RelojDos, lerp} from '../mosquitos';
import p1 from '../data/mosquitos_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>{children}</svg>;

// cuadro 0 y bucle: el mosquito gigante en la punta de la nariz, la barriga se le llena
const Nariz: React.FC<{t: number; fill: number; pale: number}> = ({t, fill, pale}) => (<V><Calor t={t} /><Jairo t={t} x={420} y={1130} s={1.1} pale={pale} /><Zancudo t={t} x={420} y={1112} s={1.14} fill={fill} /></V>);
const m01: S = ({t}) => (<><Cam t={t} t0={0} d={4.2} z0={1} z1={1.14} cx={540} cy={1000}><Nariz t={t} fill={lerp(0.4, 1, t / 4)} pale={ramp(t, 1.4, 2.6)} /></Cam>
  <Banner t={t} t0={-1} big="¿CUÁNTOS MOSQUITOS" small="TE DEJAN SIN SANGRE?" y={150} col="#d3092f" fs={74} /></>);

const m02: S = ({t, w}) => { const s0 = L('m02').start; const k = ease((t - w('sacan')) / 1.0);
  return (<><Cam t={t} t0={s0 - 0.4} d={2.8} z0={1} z1={1.1} cx={460} cy={1050}><V><Calor t={t} /><Cuchara t={t} k={k} /><Gotas t={t} t0={w('sacan') - 0.2} x={430} y0={720} y1={1040} n={5} /><Nube t={t} cx={430} cy={640} rx={360} ry={150} n={34} s={1.5} red /></V></Cam>
    <Num t={t} t0={s0 - 0.1} txt="1.000" y={190} /><Tag t={t} t0={w('cucharadita') - 0.1} x={540} y={1300} txt="≈ 4 ml" bg="#fff" col="#231526" fs={70} /></>); };
const m03: S = ({t, w}) => { const s0 = L('m03').start; const k = ease((t - s0 + 0.2) / 1.7);
  return (<><Cam t={t} t0={s0 - 0.4} d={2.6} z0={1} z1={1.07} cx={540} cy={950}><V><Calor t={t} /><Nube t={t} cx={540} cy={960} rx={540} ry={560} n={90} s={1.3} hole={0.55} red seed={200} /><Bolsa t={t} k={k} /></V></Cam>
    <Num t={t} t0={s0 - 0.1} txt="100.000" y={190} fs={180} /><Tag t={t} t0={w('donar') - 0.1} x={540} y={1330} txt="MENOS DE MEDIO LITRO" bg="#fff" col="#231526" fs={54} /></>); };
const m04: S = ({t, w}) => { const s0 = L('m04').start, n0 = w('un') - 0.15; const p = 1 - ease((t - s0 - 0.1) / 2.5);
  const n = Math.round(lerp(100000, 1200000, ease((t - n0) / 1.05)) / 10000) * 10000;
  return (<><Cam t={t} t0={s0 - 0.4} d={3.2} z0={1} z1={1.06} cx={540} cy={900} shake={t > n0 && t < n0 + 1 ? 0.25 : 0}><V><Calor t={t} /><Nube t={t} cx={540} cy={920} rx={600} ry={680} n={230} k={0.25 + 0.75 * ease((t - s0) / 2)} s={1.25} hole={0.36} red seed={400} /><Cuerpo t={t} p={p} y={880} s={0.92} sad={p < 0.06} /></V></Cam>
    <Num t={t} t0={n0} txt={n.toLocaleString('es-CO')} y={180} fs={168} col="#ffd23f" /></>); };
const m05: S = ({t, w}) => { const s0 = L('m05').start, c = w('Contaron'), n0 = w('nueve') - 0.15; const k = 0.06 + 0.94 * ease((t - w('dejaron')) / 2.6);
  const n = Math.round(lerp(0, 9000, ease((t - n0) / 0.9)) / 100) * 100;
  return (<><Cam t={t} t0={s0 - 0.4} d={6.6} z0={1.0} z1={1.12} cx={540} cy={980} shake={t > c ? 0.18 : 0}><V><Tundra t={t} k={k} /><Nube t={t} cx={540} cy={900} rx={580} ry={420} n={110} k={k} s={1.2} hole={0.5} red seed={700} /></V></Cam>
    {t < n0 ? <Tag t={t} t0={w('Ártico') - 0.15} x={540} y={210} txt="ÁRTICO, CANADÁ" bg="#fff" col="#231526" fs={64} /> : <Num t={t} t0={n0} txt={n.toLocaleString('es-CO')} y={170} fs={190} col="#ffd23f" small="PICADURAS POR MINUTO" />}</>); };
const m06: S = ({t, w}) => { const s0 = L('m06').start; const k = ease((t - s0) / 2.4);
  return (<><Cam t={t} t0={s0 - 0.4} d={3.4} z0={1} z1={1.06} cx={600} cy={900}><V><Calor t={t} /><Nube t={t} cx={640} cy={900} rx={480} ry={640} n={130} s={1.2} hole={0.5} red seed={900} /><Cuerpo t={t} p={1 - 0.5 * k} x={640} y={880} s={0.92} /><RelojDos k={k} />
    {t > w('mitad') - 0.1 && <g><path d="M330 900 H950" stroke="#231526" strokeWidth={16} strokeDasharray="30 22" /></g>}</V></Cam>
    <Tag t={t} t0={w('dos') - 0.1} x={250} y={760} txt="2 HORAS" bg="#fff" col="#231526" fs={58} /><Tag t={t} t0={w('mitad') - 0.1} x={540} y={190} txt="− LA MITAD" bg="#d3092f" col="#fff" fs={100} /></>); };
const m07: S = ({t, w}) => { const s0 = L('m07').start, e = w('El') - 0.2, y = w('Y') - 0.2, sl = L('m07').end - 0.35; 
  if (t < e) return (<Cam t={t} t0={s0 - 0.4} d={2.6} z0={1} z1={1.2} cx={540} cy={760}><V><rect width={1080} height={1920} fill="#3b1147" /><Nube t={t} cx={540} cy={900} rx={700} ry={860} n={170} k={1 - ease((t - s0 - 0.2) / 1.7) * 0.999} s={1.5} seed={1200} /><circle cx={560} cy={860} r={lerp(900, 330, (t - s0) / 1.6)} fill="#ff5d73" opacity={0.9} /><Zancudo t={t} x={380} y={1080 + Math.sin(t * 5) * 14} s={1.0} fly /></V></Cam>);
  if (t < y) return (<><Cam t={t} t0={e} d={3.2} z0={1} z1={1.06} cx={540} cy={900} shake={t > e + 0.38 && t < e + 0.6 ? 0.8 : 0}><V><Trono t={t} k={(t - e) / 0.4} /></V></Cam><Tag t={t} t0={w('más') - 0.1} x={540} y={200} txt="EL ANIMAL MÁS MORTAL" bg="#ffd23f" col="#231526" fs={66} /></>);
  const f = t > sl ? (t - sl) : 0;
  return (<><Cam t={t} t0={y} d={2.2} z0={1} z1={1.08} cx={540} cy={1050} shake={f > 0.1 && f < 0.3 ? 1 : 0}><V><Calor t={t} /><Brazo t={t} slap={clamp((t - sl) / 0.12)} />{<Zancudo t={t} x={430 - f * 900} y={1110 - f * 1500} s={0.95} fill={lerp(0.1, 0.8, (t - y) / 1.4)} fly={f > 0} rot={f > 0 ? -20 : 0} />}</V></Cam>
    <Tag t={t} t0={y + 0.2} x={540} y={170} txt="COLOMBIA, 2024" bg="#fff" col="#231526" fs={54} /><Tag t={t} t0={y + 0.35} x={540} y={270} txt="+300.000 CASOS DE DENGUE" bg="#d3092f" col="#fff" fs={58} /></>); };
const m08: S = ({t, w}) => { const s0 = L('m08').start, q = w('Cuántos') - 0.1; const k = clamp((t - s0 + 0.4) / 2.6);
  return (<><Cam t={t} t0={q} d={1.6} z0={1.08} z1={1.0} cx={540} cy={1000}><Nariz t={t} fill={lerp(0.1, 0.4, k)} pale={0} /></Cam>
    {t < q ? <Num t={t} t0={w('uno') - 0.12} txt="1" y={110} fs={330} col="#ffd23f" /> : <Banner t={t} t0={q} big="¿CUÁNTOS DIJISTE?" small="COMENTA TU NÚMERO" y={150} col="#d3092f" fs={82} />}</>); };

export const MOSQUITOS: Record<number, Meta> = {
  1: {title: ['¿Cuántos mosquitos para dejarte sin sangre?', ''], badge: '', audio: 'mosquitos_p1.m4a', tl: TL1, grain: 0, vignette: 0.12, noEnd: true, capY: 1440, endcard: ['', '', '', ''],
    keys: ['cuántos', 'mosquitos', 'gota', 'sangre', 'mil', 'cucharadita', 'cien', 'bolsa', 'vaciarte', 'todo', 'millón', 'doscientos', 'ártico', 'picar', 'nueve', 'picaduras', 'minuto', 'dos', 'horas', 'mitad', 'matarte', 'animal', 'mata', 'mundo', 'una', 'picadura', 'uno'],
    scenes: {m01, m02, m03, m04, m05, m06, m07, m08}} as Meta,
};
