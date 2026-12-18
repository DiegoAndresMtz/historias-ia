// «¿Cuántas personas tienen que saltar para hacer temblar la tierra?» — PREGUNTA GANCHO (20-dic). Guion en stories/saltos_temblor/. Kit nuevo: src/salto.tsx.
import React from 'react';
import {Meta, TL, clamp, ramp, ease} from '../kit';
import {Banner} from '../info';
import {Tag} from '../deep';
import {Rayos, Nubia, Chancla, Grietas, Masa, Tarima, Sismografo, PerroDormido, MapaSalta, Tinto, Mundo, Regla, Edificios, Hincha, Vecino, Globito, brinco, golpe, lerp, rnd, OUT} from '../salto';
import p1 from '../data/saltos_temblor_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const V: React.FC<{children: any; sh?: number; t?: number}> = ({children, sh = 0, t = 0}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible', transform: `translate(${Math.sin(t * 70) * sh * 16}px,${Math.abs(Math.cos(t * 60)) * sh * 22}px)`}}>{children}</svg>;

const Heroe: React.FC<{t: number; k: number}> = ({t, k}) => { const h = brinco(t), g = golpe(t); return (<V t={t} sh={g * 0.9}><Rayos t={t} cy={1000} /><Masa t={t} y0={960} y1={1260} rows={4} s0={0.5} s1={0.8} />
  <rect x={-100} y={1310} width={1300} height={900} fill="#5b2a9d" stroke={OUT} strokeWidth={14} /><Grietas x={540} y={1525} k={k} g={g} /><Masa t={t} y0={1370} y1={1540} rows={2} s0={0.95} s1={1.15} hole={[250, 830]} seed={900} />
  <ellipse cx={540} cy={1530} rx={lerp(210, 120, h)} ry={lerp(40, 22, h)} fill={OUT} opacity={0.55} /><Nubia t={t} x={540} y={1100 - h * 130} s={1.06} h={h} />{h > 0.35 && <Chancla x={735 + h * 40} y={1470 - h * 60} rot={t * 320} />}</V>); };
const s01: S = ({t, w}) => (<><Heroe t={t} k={0.35 + clamp(t / 2.2)} /><Tag t={t} t0={-1} x={540} y={90} txt="¿CUÁNTAS PERSONAS" bg="#d81e8c" col="#fff" fs={80} /><Tag t={t} t0={-1} x={540} y={222} txt="HACEN TEMBLAR LA TIERRA?" bg="#1b1030" col="#ffd23f" fs={62} /><Tag t={t} t0={w('Di')} x={540} y={350} txt="DI UN NÚMERO" bg="#fff" col="#1b1030" fs={72} /></>);

// festival de noche → sismógrafo → nadie lo siente (el perro sigue dormido)
const s02: S = ({t, w}) => { const c = w('sismógrafo') - 0.2, n = w('Eso') - 0.15; const g = golpe(t);
  if (t < c) return (<><V t={t} sh={g * 0.5}><Tarima t={t} /><Masa t={t} y0={1000} y1={1760} rows={8} s0={0.4} s1={1.5} back seed={500} /></V><Banner t={t} t0={w('cincuenta') - 0.1} big="50.000" small="SALTANDO AL TIEMPO" y={150} col="#d81e8c" fs={170} /></>);
  return (<><V><rect x={-100} y={-100} width={1300} height={2200} fill="#ffd23f" />{[...Array(40)].map((_, i) => <circle key={i} cx={(i % 5) * 250 + (Math.floor(i / 5) % 2) * 125} cy={Math.floor(i / 5) * 250} r={26} fill="#ffc21a" />)}<rect x={-100} y={1180} width={1300} height={1000} fill="#16a39a" stroke={OUT} strokeWidth={14} /><Sismografo t={t} x={540} y={820} s={1.12} amp={u => 0.06 + 0.3 * golpe(u)} />{t > n && <g transform={`translate(0,${(1 - ramp(t, n, 0.3)) * 700})`}><PerroDormido t={t} x={520} y={1330} s={1.15} /></g>}</V>
    <Tag t={t} t0={w('cero') - 0.1} x={540} y={130} txt="0,6" bg="#e5194f" col="#fff" fs={230} /><Tag t={t} t0={n} x={540} y={450} txt="NADIE LO SIENTE" bg="#fff" col="#1b1030" fs={72} /></>); };

// Colombia entera salta → el tinto se mueve
const s03: S = ({t, w}) => { const c = w('daría') - 0.2, h = brinco(t), g = golpe(t);
  if (t < c) return (<><V t={t} sh={g * 0.8}><Rayos t={t} cy={900} a="#16a39a" b="#12908a" /><rect x={-100} y={1440} width={1300} height={700} fill="#5b2a9d" stroke={OUT} strokeWidth={14} /><MapaSalta t={t} x={530} y={890} s={0.95} h={h} /></V><Banner t={t} t0={w('cincuenta') - 0.15} big="+50 MILLONES" y={120} col="#d81e8c" fs={110} /></>);
  return (<><V><Tinto t={t} k={0.35 + 0.65 * g} /></V><Tag t={t} t0={w('dos') - 0.12} x={540} y={120} txt="≈ 2,6" bg="#e5194f" col="#fff" fs={210} /><Tag t={t} t0={w('dos') + 0.35} x={540} y={420} txt="SE MUEVE EL TINTO" bg="#fff" col="#1b1030" fs={70} /></>); };

// el planeta entero contra un 8
const s04: S = ({t, w}) => { const s = L('s04').start; return (<><V t={t} sh={golpe(t) * 0.4}><rect x={-100} y={-100} width={1300} height={2200} fill="#1d1147" />{[...Array(60)].map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 70) * 1900} r={2 + rnd(i + 5) * 4} fill="#fff" opacity={0.6} />)}<Mundo t={t} x={540} y={1060} r={240} /><Regla t={t} y={460} marcas={[[4.1, 'EL PLANETA ≈ 4', w('no') - 0.1, '#ffd23f']]} /></V>
  <Tag t={t} t0={s - 0.1} x={540} y={110} txt="¿MAGNITUD 8?" bg="#fff" col="#1b1030" fs={110} /><Tag t={t} t0={w('planeta')} x={540} y={1215} txt="NO ALCANZA" bg="#e5194f" col="#fff" fs={104} /></>); };

// Bogotá, 23-jul-2024: unas decenas de hinchas
const HX: [number, number, number][] = [[90, 1395, 0.74], [250, 1385, 0.74], [410, 1395, 0.74], [570, 1385, 0.74], [730, 1395, 0.74], [890, 1385, 0.74], [1010, 1397, 0.74], [20, 1570, 1.0], [200, 1560, 1.0], [385, 1575, 1.0], [800, 1560, 1.0], [980, 1572, 1.0]];
const s05: S = ({t, w}) => { const a = w('bastaron') - 0.1, e = w('evacuaron') - 0.1, g = golpe(t); const s = L('s05').start; const z = t < a ? 1.0 : 1; const al = ramp(t, e, 0.2);
  return (<><div style={{position: 'absolute', inset: 0, transformOrigin: '540px 1300px', transform: `scale(${z + 0.04 * clamp((t - s) / 6)})`}}><V t={t} sh={t > a ? g * 0.7 : 0}><Edificios t={t} sh={t > a ? 0.25 + g : 0} alarm={al} nums={w('cinco') - 0.1} />
    {t > a - 0.3 && t < e && <g transform={`translate(0,${(1 - ramp(t, a - 0.3, 0.35)) * 900})`}>{HX.slice(0, 7).map(([x, y, q], i) => <Hincha key={i} t={t} x={x} y={y} s={q} i={i} />)}</g>}
    {t > e && [...Array(10)].map((_, i) => { const u = (t - e) * (1.0 + rnd(i) * 0.5) - (i % 5) * 0.12; if (u < 0) return null; const d = i % 2 ? 1 : -1, x0 = 105 + (i % 5) * 218; return <Vecino key={i} t={t} x={x0 + d * u * 210} y={1320 + u * 130} s={0.56 + u * 0.26} i={i} dir={d} />; })}
    {t > a - 0.3 && <g transform={`translate(0,${(1 - ramp(t, a - 0.15, 0.35)) * 900 + 580 * ramp(t, e - 0.1, 0.2)})`}>{HX.slice(7).map(([x, y, q], i) => <Hincha key={i} t={t} x={x} y={y} s={q} i={i + 7} />)}<Hincha t={t} x={592} y={1590} s={1.12} i={4} bombo /></g>}
    <Globito t={t} t0={e + 0.15} x={300} y={1000} txt="¡TEMBLOR!" w={460} fs={68} /></V></div>
    <Tag t={t} t0={s - 0.1} x={540} y={110} txt="BOGOTÁ, 2024" bg="#ffd23f" col="#1b1030" fs={104} /><Tag t={t} t0={w('unas') - 0.1} x={540} y={285} txt="UNAS DECENAS DE HINCHAS" bg="#12a150" col="#fff" fs={58} /></>); };
const s06: S = ({t}) => { const s = L('s06').start; return (<><Heroe t={t} k={1} /><Tag t={t} t0={s - 0.3} x={540} y={90} txt="¿CUÁNTAS DIJISTE?" bg="#d81e8c" col="#fff" fs={92} /><Tag t={t} t0={s + 0.5} x={540} y={238} txt="COMENTA TU NÚMERO" bg="#fff" col="#1b1030" fs={70} /></>); };

export const SALTOS_TEMBLOR: Record<number, Meta> = {
  1: {title: ['', ''], badge: '', audio: 'saltos_temblor_p1.m4a', tl: TL1, grain: 0.05, vignette: 0.2, noEnd: true, capY: 1470, endcard: ['', '', '', ''],
    keys: ['cuántas', 'personas', 'saltar', 'temblar', 'tierra', 'número', 'cincuenta', 'mil', 'cero', 'seis', 'nadie', 'todos', 'colombianos', 'millones', 'dos', 'ocho', 'planeta', 'entero', 'bogotá', 'decenas', 'hinchas', 'evacuaron', 'cinco', 'edificios'],
    scenes: {s01, s02, s03, s04, s05, s06}} as Meta,
};
