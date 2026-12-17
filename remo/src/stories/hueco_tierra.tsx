// «¿Cuánto te demoras en caer al otro lado del mundo?» — PREGUNTA GANCHO (19-dic). Guion en stories/hueco_tierra/. Kit nuevo: src/hueco.tsx.
import React from 'react';
import {Meta, TL, clamp, ramp, ease} from '../kit';
import {Cam, Banner} from '../info';
import {Tag} from '../deep';
import {Tunel, Caedor, Gotas, Termo, Bogota, Globo, MarJava, Chorro, Trancon, lerp} from '../hueco';
import p1 from '../data/hueco_tierra_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>{children}</svg>;
const INK = '#1a1216';

const Cae: React.FC<{t: number; heat?: number; v?: number; mood?: any}> = ({t, heat = 0.35, v = 0.62, mood = 'scream'}) => (<V><Tunel t={t} v={v} heat={heat} /><Caedor t={t} x={540 + Math.sin(t * 2.3) * 34} y={1010 + Math.cos(t * 1.9) * 26} s={1.26} rot={Math.sin(t * 1.4) * 13} mood={mood} />{mood === 'hot' && <Gotas t={t} x={540} y={760} />}</V>);

const h01: S = ({t, w}) => { const d = t > w('Di') - 0.12; return (<><Cam t={t} t0={0} d={4.2} z0={1.16} z1={1.04} cy={1010} shake={0.35}><Cae t={t} /></Cam>
  <Banner t={t} t0={-1} big="¿CUÁNTO TE DEMORAS" small={d ? 'DI UN NÚMERO' : 'EN ATRAVESAR LA TIERRA?'} y={190} col="#e4572e" fs={74} /></>); };

// Bogotá: se asoma, salta y baja por el hueco
const h02: S = ({t, w}) => { const j = w('Bogotá') + 0.42, k = t - j; const y = k < 0 ? 720 : 720 - 620 * k + 1900 * k * k, x = k < 0 ? 300 : lerp(300, 540, k / 0.34); const air = w('aire') - 0.1;
  const seco = t > air; const inside = k > 0.95;
  return (<><Cam t={t} t0={L('h02').start - 0.4} d={4.4} z0={1.0} z1={1.07} cy={1080}>{inside ? <Cae t={t} v={lerp(0.5, 1.0, (k - 0.95) / 1.5)} heat={0.35} mood="puff" /> : <V><Bogota t={t} bus={ramp(t, L('h02').start - 0.4, 1.4)} />
    <defs><clipPath id="hoyo"><path d="M-200 -200 H1300 V1080 H660 V2200 H420 V1080 H-200 Z" /></clipPath></defs><g clipPath="url(#hoyo)"><Caedor t={t} x={x} y={y} s={0.86} pose={k < 0 ? 'stand' : 'fall'} mood={k < -0.5 ? 'calm' : k < 0 ? 'puff' : 'scream'} rot={k < 0 ? 0 : Math.min(14, k * 30)} /></g></V>}</Cam>
    {!inside && <Tag t={t} t0={w('Bogotá') - 0.15} x={540} y={200} txt="BOGOTÁ" bg="#ffd23f" col={INK} fs={120} />}
    {inside && <><Tag t={t} t0={air} x={540} y={200} txt="SIN AIRE" bg="#fff" col={INK} fs={112} /><Tag t={t} t0={w('nada') - 0.1} x={540} y={380} txt="NADA TE FRENA" bg="#e4572e" col="#fff" fs={68} /></>}</>); };

// la Tierra cortada → el núcleo: 6.000 °C y más de 28.000 km/h
const h03: S = ({t, w}) => { const c = w('hace') - 0.1, v = w('más') - 0.15; const s0 = L('h03').start - 0.4;
  if (t < c) return (<><Cam t={t} t0={s0} d={1.1} z0={1.0} z1={1.35} cy={1010}><V><Globo t={t} k={lerp(-0.95, 0, ease((t - s0) / (c - s0)))} /></V></Cam><Tag t={t} t0={w('centro') - 0.15} x={540} y={300} txt="EL CENTRO" bg="#ffd23f" col={INK} fs={96} /></>);
  const n = Math.round(lerp(9, 28.8, ease((t - v) / (w('kilómetros') - v))) * 10) * 100; const fast = t > v;
  return (<><Cam t={t} t0={c} d={4} z0={1.05} z1={1.14} cy={1010} shake={fast ? 0.8 : 0.35}><Cae t={t} heat={1} v={fast ? 1.5 : 0.9} mood="hot" />{!fast && <V><Termo t={t} x={930} y={1480} s={1.05} k={(t - c) / 0.75} /></V>}</Cam>
    {!fast ? <Tag t={t} t0={w('seis') - 0.12} x={540} y={200} txt="6.000 °C" bg="#fff" col="#d7263d" fs={150} /> : <><Tag t={t} t0={v} x={540} y={180} txt={`+${n.toLocaleString('es-CO')}`} bg="#ffd23f" col={INK} fs={170} /><Tag t={t} t0={w('kilómetros') - 0.1} x={540} y={420} txt="KILÓMETROS POR HORA" bg={INK} col="#fff" fs={56} /></>}</>); };

// sale disparado del mar de Indonesia: 38 minutos
const Sale: React.FC<{t: number; t0: number}> = ({t, t0}) => { const k = t - t0; const y = k < 0 ? 2100 : 930 + 900 * Math.exp(-k * 3.6) + Math.sin(t * 2.2) * 14; return (<V><MarJava t={t} /><Chorro t={t} t0={t0} s={1.35} /><defs><clipPath id="mar1"><path d="M-200 -300 H1300 V1490 H718 A178 48 0 0 1 362 1490 H-200 Z" /></clipPath></defs><g clipPath="url(#mar1)"><Caedor t={k < 1 ? t : t * 0.35} x={540} y={y} s={1.12} rot={Math.sin(t * 1.6) * 5} mood={k < 1 ? 'scream' : 'puff'} /></g></V>); };
const h04: S = ({t, w}) => { const t0 = L('h04').start - 0.05; const m = w('Treinta') - 0.15; const n = Math.round(lerp(0, 38, ease((t - m) / 0.85))); return (<><Cam t={t} t0={L('h04').start - 0.4} d={3.8} z0={1.04} z1={1.1} cy={1200} shake={t > t0 && t < t0 + 0.5 ? 0.7 : 0}><Sale t={t} t0={t0} /></Cam>
  {t < m ? <Tag t={t} t0={w('Indonesia') - 0.15} x={540} y={200} txt="INDONESIA" bg="#e4572e" col="#fff" fs={120} /> : <><Tag t={t} t0={m} x={540} y={150} txt={`${n} MIN`} bg="#ffd23f" col={INK} fs={200} /></>}</>); };

// el trancón
const h05: S = ({t, w}) => (<><Cam t={t} t0={L('h05').start - 0.4} d={3.6} z0={1.0} z1={1.07} cy={1100}><V><Trancon t={t} pito={t > L('h05').start ? 1 : 0} /></V></Cam>
  <Tag t={t} t0={w('diez') - 0.15} x={540} y={170} txt="10 km" bg="#fff" col={INK} fs={150} /><Tag t={t} t0={w('trancón') - 0.12} x={540} y={380} txt="EN HORA PICO: 39 MIN" bg="#d7263d" col="#fff" fs={64} /></>);

// se queda un instante en el aire… y otra vez para abajo
const h06: S = ({t, w}) => { const d = w('devuelves') - 0.2, g = w('vuelves') - 0.2; const k = t - d; const y = k < 0 ? 900 + Math.sin(t * 2.4) * 14 : 900 + 1700 * k * k;
  if (t > g) return (<Cam t={t} t0={g} d={1.4} z0={1.0} z1={1.0} cy={1010}><V><Globo t={t} k={-Math.cos((t - g) * 4.6 + 2.6)} arrows={1} /></V></Cam>);
  return (<><Cam t={t} t0={L('h06').start - 0.4} d={2} z0={1.1} z1={1.04} cy={1300} shake={k > 0.5 && k < 0.8 ? 0.6 : 0}><V><MarJava t={t} /><defs><clipPath id="mar2"><path d="M-200 -300 H1300 V1490 H718 A178 48 0 0 1 362 1490 H-200 Z" /></clipPath></defs>
    <g clipPath="url(#mar2)"><Caedor t={k < 0 ? t * 0.4 : t} x={540} y={y} s={1.12} rot={k < 0 ? Math.sin(t * 2) * 5 : 0} mood={k < -0.15 ? 'puff' : 'scream'} /></g><Chorro t={t} t0={d + 0.56} s={0.8} /></V></Cam>
    <Tag t={t} t0={d} x={540} y={200} txt="TE DEVUELVES" bg="#e4572e" col="#fff" fs={100} /></>); };

const h07: S = ({t, w}) => (<><Cam t={t} t0={L('h07').start - 0.4} d={3.2} z0={1.04} z1={1.16} cy={1010} shake={0.35}><Cae t={t} /></Cam>
  <Banner t={t} t0={L('h07').start - 0.1} big="¿CUÁNTO DIJISTE?" small={t > w('Comenta') - 0.1 ? 'COMENTA TU NÚMERO' : undefined} y={190} col="#e4572e" fs={84} /></>);

export const HUECO_TIERRA: Record<number, Meta> = {
  1: {title: ['', ''], badge: '', audio: 'hueco_tierra_p1.m4a', tl: TL1, grain: 0, vignette: 0.15, noEnd: true, capY: 1560, endcard: ['', '', '', ''],
    keys: ['cuánto', 'caer', 'mundo', 'número', 'bogotá', 'hueco', 'aire', 'centro', 'seis', 'mil', 'grados', 'veintiocho', 'kilómetros', 'hora', 'indonesia', 'treinta', 'ocho', 'minutos', 'trancón', 'agarra', 'devuelves', 'vuelves'],
    scenes: {h01, h02, h03, h04, h05, h06, h07}} as Meta,
};
