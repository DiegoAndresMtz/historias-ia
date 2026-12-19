// «Encuentra las cuatro diferencias» — TERROR CORTO en formato pasatiempo (21-dic). Guion en stories/diferencias/. Kit nuevo: src/pasatiempo.tsx.
import React from 'react';
import {Meta, TL, ease, clamp, ramp} from '../kit';
import {Pagina, Lapiz, Nota, YoSale, Flecha, RelojReal, PuertaReal, CortinaReal, PX, PA, PB, OUT, lerp} from '../pasatiempo';
import {Tag} from '../deep';
import p1 from '../data/diferencias_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
// lleva el punto (x,y) de la hoja al centro de la pantalla con zoom z
type K = [number, number, number, number]; // t, z, x, y
const Z: React.FC<{t: number; ks: K[]; d?: number; children: any}> = ({t, ks, d = 0.5, children}) => { let [, z, x, y] = ks[0]; for (let i = 1; i < ks.length; i++) { const k = ease((t - ks[i][0]) / d); z = lerp(z, ks[i][1], k); x = lerp(x, ks[i][2], k); y = lerp(y, ks[i][3], k); }
  return <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}><g transform={`translate(540,800) scale(${z}) translate(${-x},${-y})`}>{children}</g></svg>; };
const A = (x: number, y: number): [number, number] => [PX + x, PA + y], B = (x: number, y: number): [number, number] => [PX + x, PB + y];
const FULL: [number, number, number] = [1, 540, 800];
const R: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>{children}</svg>;
const T3 = 2.75;
const Conteo: React.FC<{t: number}> = ({t}) => { const k = (t - T3) / 0.53; if (k < 0 || k >= 3) return null; return <g transform={`translate(930,130) scale(${1 + 0.4 * Math.max(0, 1 - (k % 1) / 0.35)})`}><circle r={92} fill="#ffe45e" stroke={OUT} strokeWidth={12} /><text y={42} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={120} fill={OUT}>{3 - Math.floor(k)}</text></g>; };

const g01: S = ({t}) => (<Z t={t} ks={[[0, ...FULL]]}><Pagina t={t}><Conteo t={t} /></Pagina></Z>);
const g02: S = ({t, w}) => (<Z t={t} ks={[[0, ...FULL], [L('g02').start - 0.35, 1.5, 540, PA + 290], [w('sofá') - 0.25, 2.5, ...A(480, 260)]]}><Pagina t={t} /></Z>);
const Marks: React.FC<{t: number; upto?: number}> = ({t}) => (<><Lapiz t={t} t0={TLW('g03', 'reloj')} x={PX + 300} y={PA + 128} rx={82} ry={80} /><Lapiz t={t} t0={TLW('g03', 'Abajo') + 0.15} x={PX + 300} y={PB + 128} rx={82} ry={80} n="1" nx={112} ny={-44} /><Nota t={t} t0={TLW('g03', 'doce') - 0.3} x={PX + 300} y={PA + 268} txt="9:12" /><Nota t={t} t0={TLW('g03', 'quince') - 0.3} x={PX + 300} y={PB + 268} txt="9:15" />
  <Lapiz t={t} t0={TLW('g04', 'puerta')} x={PX + 112} y={PB + 268} rx={128} ry={206} n="2" nx={146} ny={150} /><Lapiz t={t} t0={TLW('g05', 'alguien') + 0.2} x={PX + 856} y={PB + 170} rx={88} ry={104} n="3" nx={-112} ny={-40} /><Lapiz t={t} t0={TLW('g06', 'yo')} x={PX + 474} y={PB + 290} rx={120} ry={130} n="4" nx={142} ny={-66} /></>);
const nn = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zñ0-9]/g, '');
const TLW = (sc: string, tok: string) => { const l = L(sc); return l.words.find(x => nn(x[0]) === nn(tok))![1]; };
const g03: S = ({t, w}) => (<Z t={t} ks={[[0, 2.5, ...A(480, 260)], [L('g03').start - 0.35, 3.2, ...A(300, 150)], [w('Abajo') - 0.3, 3.2, ...B(300, 150)]]}><Pagina t={t}><Marks t={t} /></Pagina></Z>);
const g04: S = ({t}) => (<Z t={t} ks={[[0, 3.2, ...B(300, 150)], [L('g04').start - 0.35, 2.2, ...B(170, 270)]]}><Pagina t={t}><Marks t={t} /></Pagina></Z>);
const g05: S = ({t, w}) => (<Z t={t} d={0.9} ks={[[0, 2.2, ...B(170, 270)], [L('g05').start - 0.4, 2.1, ...B(770, 250)], [w('detrás') - 0.1, 4.4, ...B(856, 190)]]}><Pagina t={t} b={{blink: t > w('árbol') + 0.35 && t < w('árbol') + 0.5}}><Marks t={t} /></Pagina></Z>);
const g06: S = ({t}) => (<Z t={t} ks={[[0, 4.4, ...B(856, 190)], [L('g06').start - 0.35, 2.3, ...B(480, 290)]]}><Pagina t={t}><Marks t={t} /></Pagina></Z>);
const g07: S = ({t, w}) => { const s0 = L('g07').start - 0.4, d = w('Le') - 0.15; const z = 1 + 0.07 * clamp((t - s0) / 2.2);
  return t < d ? <R><g transform={`translate(540,800) scale(${z}) translate(-540,-800)`}><RelojReal t={t} m={14} sec={40 + Math.floor(t - s0) + 0.0} /></g></R> : <R><g transform={`translate(330,960) scale(${1 + 0.08 * ramp(t, d, 1.8)}) translate(-330,-960)`}><PuertaReal t={t} turn={ease((t - w('llave') - 0.1) / 0.3)} /></g></R>; };
const g08: S = ({t, w}) => { const e = w('él') - 0.1, s = w('sino') + 0.2;
  return (<Z t={t} ks={[[0, 1.06, 540, PB + 260], [w('La') - 0.3, 2.15, ...B(190, 270)]]}><Pagina t={t}><g transform={`translate(${PX},${PB})`}>{t < s && <Flecha t={t} t0={e} d="M136 220 Q220 190 330 250" head="M280 204 L334 252 L272 280" x={t > w('entró') + 0.1} />}</g>
    {t > s && <g transform={`translate(${PX},${PB})`}><rect x={62} y={100} width={146} height={332} fill="#22335e" /><path d="M62 360 H208 V432 H62 Z" fill="#5a6ea8" /><circle cx={176} cy={138} r={15} fill="#fff3b0" /><YoSale k={ease((t - s - 0.1) / 1.1)} /></g>}</Pagina></Z>); };
const g09: S = ({t, w}) => { const c = L('g09').end + 0.0, f = TL1.END - 0.55;
  if (t >= f) return <Z t={t} ks={[[0, ...FULL]]}><Pagina t={t} /></Z>;
  if (t >= c) return <R><g transform={`translate(480,1000) scale(${1 + 0.1 * clamp((t - c) / 1.8)}) translate(-480,-1000)`}><CortinaReal t={t} k={clamp((t - c - 0.45) / 0.9)} /></g></R>;
  return (<><Z t={t} d={0.9} ks={[[0, ...FULL], [L('g09').start - 0.3, 1.5, 620, PA + 290], [w('Él') - 0.5, 4.6, ...A(934, 400)]]}><Pagina t={t} a={{toes: t > w('ya') ? 1 : 0}}><Lapiz t={t} t0={w('estaba')} x={PX + 941} y={PA + 448} rx={58} ry={36} w={7} /></Pagina></Z>{t < w('Él') - 0.1 ? <Tag t={t} t0={w('Mira') - 0.05} x={540} y={1440} txt="MIRA EL DE ARRIBA" fs={80} /> : <Tag t={t} t0={w('Él') - 0.1} x={540} y={1440} txt="YA ESTABA ADENTRO" col="#ffd23a" fs={80} />}</>); };

export const DIFERENCIAS: Record<number, Meta> = {
  1: {title: ['Encuentra las 4 diferencias', ''], badge: '', audio: 'diferencias_p1.m4a', tl: TL1, grain: 0.05, vignette: 0.18, noEnd: true, noCut: true, capY: 1440, endcard: ['', '', '', ''],
    keys: ['cuatro', 'diferencias', 'tres', 'segundos', 'casa', 'yo', 'reloj', 'doce', 'quince', 'puerta', 'abierta', 'alguien', 'detrás', 'árbol', 'no', 'estoy', 'catorce', 'llave', 'entró', 'salir', 'arriba', 'adentro'],
    scenes: {g01, g02, g03, g04, g05, g06, g07, g08, g09}} as Meta,
};
