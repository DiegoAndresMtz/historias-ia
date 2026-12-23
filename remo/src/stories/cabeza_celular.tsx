// «¿Cuánto pesa tu cabeza cuando miras el celular?» — PREGUNTA GANCHO (25-dic). Guion en stories/cabeza_celular/. Kit nuevo: src/cuello.tsx.
import React from 'react';
import {Meta, TL, ramp, ease} from '../kit';
import {Cam, Banner} from '../info';
import {Tag} from '../deep';
import {OUT, Sala, Kevin, Tomasito, nuca, Dial, Arco, Flecha, Pariente, Reloj, KG, lerp, TOM, AMA, BER} from '../cuello';
import p1 from '../data/cabeza_celular_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>{children}</svg>;
const KX = 250, KY = 1330, KS = 0.92;

// Kevin en el sofá con la cabeza a `a` grados; `kid` 0→1 Tomasito cae sentado en la nuca
const Escena: React.FC<{t: number; a: number; kid?: number; mood?: 'calm' | 'ugh' | 'happy'; dial?: number; arco?: boolean; flecha?: boolean; dim?: number}> =
  ({t, a, kid = 0, mood = 'calm', dial = -1, arco = false, flecha = false, dim = 0}) => {
  const n = nuca(KX, KY, KS, a);
  const drop = 1 - ease(kid); const v = KG(a);
  return (<V><Sala t={t} dim={dim} />
    {arco && <Arco x={n.bx} y={n.by} a={a} r={300} />}
    <Kevin t={t} x={KX} y={KY} s={KS} a={a} mood={mood} />
    {flecha && kid < 0.5 && <Flecha x={n.x - 8} y={n.y + 6} v={v} rot={-58 + a * 0.35} />}
    {kid > 0 && <g opacity={Math.min(1, kid * 3)}><Tomasito t={t} x={n.x - 70} y={n.y + 10 - drop * 520} s={0.78} rot={a * 0.55 - 20} arms={kid > 0.95 ? 1 : 0.3} /></g>}
    {dial >= 0 && <Dial t={t} x={850} y={590} v={dial} s={0.72} />}
  </V>);
};

// cuadro 0: Kevin con la cabeza a 60° y el primito sentado en la nuca
const s01: S = ({t, w}) => (<><Cam t={t} t0={0} d={3.8} z0={1.14} z1={1.2} cx={400} cy={820}><Escena t={t} a={60} kid={1} mood="ugh" /></Cam>
  <Banner t={t} t0={-1} big="¿CUÁNTO PESA TU CABEZA" small="CUANDO MIRAS EL CELULAR?" y={150} col={TOM} fs={62} />
  <Tag t={t} t0={w('número') - 0.15} x={540} y={430} txt="DI UN NÚMERO" bg={AMA} col={OUT} fs={64} /></>);

// escalera: la cabeza se agacha y la báscula sube
const lad = (a0: number, a1: number, t0: number, t1: number, t: number) => lerp(a0, a1, ease((t - t0) / (t1 - t0)));
const s02: S = ({t, w}) => (<><Escena t={t} a={0} dial={KG(0) * ramp(t, L('c02').start - 0.2, 0.6)} arco mood="calm" />
  <Tag t={t} t0={w('cinco') - 0.1} x={540} y={170} txt="DERECHA: ≈ 5 KG" bg="#fff" col={OUT} fs={64} /></>);
const s03: S = ({t, w}) => { const a = lad(0, 15, w('agachas'), w('doce') + 0.2, t);
  return (<><Escena t={t} a={a} dial={KG(a)} arco flecha />
    <Tag t={t} t0={L('c03').start - 0.1} x={540} y={150} txt="ESTUDIO DE UN CIRUJANO DE COLUMNA" bg={BER} col="#fff" fs={40} />
    <Tag t={t} t0={w('doce')} x={540} y={230} txt="15°: ≈ 12 KG" bg={AMA} col={OUT} fs={64} /></>); };
const s04: S = ({t, w}) => { const a = lad(15, 30, w('poco'), w('dieciocho') + 0.3, t);
  return (<><Escena t={t} a={a} dial={KG(a)} arco flecha mood="ugh" />
    <Tag t={t} t0={w('dieciocho')} x={540} y={200} txt="30°: ≈ 18 KG" bg={AMA} col={OUT} fs={64} /></>); };
const s05: S = ({t, w}) => { const a = lad(30, 45, L('c05').start - 0.1, w('veintidós') + 0.3, t);
  return (<><Escena t={t} a={a} dial={KG(a)} arco flecha mood="ugh" />
    <Tag t={t} t0={w('veintidós')} x={540} y={200} txt="45°: ≈ 22 KG" bg={AMA} col={OUT} fs={64} /></>); };
// 60°: 27 kg y cae el primito en la nuca
const s06: S = ({t, w}) => { const a = lad(45, 60, L('c06').start - 0.1, w('veintisiete') + 0.2, t); const kid = ramp(t, w('niño') - 0.45, 0.45);
  return (<><Cam t={t} t0={w('niño') - 0.1} d={0.25} z0={1.03} z1={1} cx={420} cy={800} shake={t > w('niño') && t < w('niño') + 0.3 ? 0.7 : 0}>
    <Escena t={t} a={a} dial={KG(a)} arco={kid < 0.5} flecha kid={kid} mood={kid > 0.9 ? 'ugh' : 'calm'} /></Cam>
    <Tag t={t} t0={w('veintisiete')} x={540} y={140} txt="60°: ≈ 27 KG" bg={TOM} col="#fff" fs={70} />
    <Tag t={t} t0={w('niño') - 0.1} x={540} y={250} txt="MÁS QUE UN NIÑO DE 8 AÑOS" bg={AMA} col={OUT} fs={52} /></>); };

// Colombia: toda la familia en el sofá, cada uno con 27 kg en el cuello, y el reloj de 4 horas
const FAM: [number, 'bun' | 'cap' | 'bald' | 'long', string, string][] = [[100, 'bun', '#ff7ab0', '#c98e62'], [345, 'cap', '#3a8fd6', '#a8714a'], [590, 'long', '#3fae5f', '#d8a27a'], [835, 'bald', TOM, '#8a5a3a']];
const s07: S = ({t, w}) => { const k = ramp(t, w('cuatro') - 0.3, 0.9);
  return (<><Cam t={t} t0={L('c07').start - 0.3} d={3.5} z0={1} z1={1.06} cx={540} cy={1000}><V><Sala t={t} wide />
    {FAM.map(([x, h, c, sk], i) => <g key={i}><Pariente t={t + i} x={x} y={1330} s={0.62} a={60} hair={h} col={c} skin={sk} tilt={Math.sin(t * 1.3 + i) * 2} />
      <g opacity={ramp(t, w('cargamos') - 0.1 + i * 0.12, 0.2)}><rect x={x - 45} y={840} width={150} height={66} rx={16} fill={TOM} stroke={OUT} strokeWidth={6} />
        <text x={x + 30} y={890} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill="#fff">27 KG</text></g></g>)}
    <g opacity={ramp(t, w('cuatro') - 0.4, 0.3)}><Reloj x={540} y={520} k={k} /></g></V></Cam>
    <Tag t={t} t0={w('Colombia') - 0.1} x={540} y={150} txt="EN COLOMBIA" bg="#fff" col={OUT} fs={64} />
    <Tag t={t} t0={w('horas') - 0.1} x={540} y={720} txt="+4 HORAS AL DÍA" bg={TOM} col="#fff" fs={58} /></>); };

// mira cómo tienes la cabeza ahora mismo → vuelve al cuadro 0
const s08: S = ({t, w}) => { const q = w('¿Cuántos') - 0.1, s0 = L('c08').start - 0.4;
  if (t >= q) return (<><Cam t={t} t0={q} d={3.8} z0={1.14} z1={1.2} cx={400} cy={820}><Escena t={t} a={60} kid={1} mood="ugh" /></Cam>
    <Banner t={t} t0={q} big="¿CUÁNTOS KILOS" small="DIJISTE TÚ?" y={150} col={TOM} fs={70} /></>);
  return (<><Cam t={t} t0={s0} d={2.4} z0={1} z1={1.15} cx={380} cy={760}><Escena t={t} a={60} arco mood="calm" /></Cam>
    <Tag t={t} t0={s0 + 0.2} x={540} y={150} txt="MIRA TU CABEZA" bg="#fff" col={OUT} fs={70} />
    <Tag t={t} t0={w('ahora') - 0.1} x={540} y={290} txt="AHORA MISMO" bg={AMA} col={OUT} fs={64} /></>); };

export const CABEZA_CELULAR: Record<number, Meta> = {
  1: {title: ['¿Cuánto pesa tu cabeza cuando miras el celular?', ''], badge: '', audio: 'cabeza_celular_p1.m4a', tl: TL1, grain: 0, vignette: 0.2, noEnd: true, noCut: true, endcard: ['', '', '', ''], capY: 1460,
    keys: ['cuánto', 'pesa', 'cabeza', 'celular', 'número', 'cinco', 'kilos', 'doce', 'dieciocho', 'veintidós', 'veintisiete', 'niño', 'ocho', 'años', 'colombia', 'cuatro', 'horas', 'día', 'ahora', 'mismo', 'cuántos', 'tú', 'cuello'],
    scenes: {c01: s01, c02: s02, c03: s03, c04: s04, c05: s05, c06: s06, c07: s07, c08: s08}} as Meta,
};
