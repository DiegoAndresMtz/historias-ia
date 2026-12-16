// «La voz de mi papá en el GPS» — TERROR CORTO (18-dic). Guion en stories/gps_papa/. Kit nuevo: src/ruta.tsx.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Meta, TL, clamp, ramp, ease} from '../kit';
import {Cam, Banner} from '../info';
import {Tag} from '../deep';
import {Camino, Tablero, Retrovisor, Gps, Cementerio, Copiloto, Alvaro, lerp} from '../ruta';
import p1 from '../data/gps_papa_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>{children}</svg>;
const on = (t: number, sc: string) => { const l = L(sc); return t > l.start && t < l.end ? 1 : 0; };
const bump = (t: number, a = 1) => `translate(${Math.sin(t * 23) * 4 * a},${Math.abs(Math.sin(t * 17)) * 9 * a})`;

// cuadro 0: el celular con «Voz: PAPÁ» y la carretera de noche
const g01: S = ({t, w}) => { const z = w('GPS') - 0.3; return (<><Cam t={t} t0={0} d={4.2} z0={1.0} z1={1.1} cx={560} cy={1100}><V><g transform={bump(t, 0.4)}><Camino t={t} d={t * 3} fog={0.35} paved={1} /></g><Retrovisor t={t} /><Tablero t={t} steer={Math.sin(t * 1.3) * 3} y={120} /><Gps t={t} x={690} y={1010} s={0.98} rot={4} mode="guia" l1="200 m" l2="a la derecha" talk={1} /></V></Cam>
  <Banner t={t} t0={-1} big="MI PAPÁ MURIÓ" small="Y ME HABLA POR EL GPS" y={230} col="#7a1fd0" fs={92} /></>); };
const g02: S = ({t}) => { const k = ramp(t, L('g02').end - 0.7, 0.8); return (<V><g transform={bump(t, 0.4) + ` translate(${-220 * k},0)`}><Camino t={t} d={t * 3} fog={0.35} paved={1} /></g><Retrovisor t={t} swing={1 + k * 2} /><Tablero t={t} steer={k * 60} /><Gps t={t} x={800} y={1090} s={0.74} rot={5} mode="guia" l1="200 m" l2="a la derecha" talk={on(t, 'g02')} /></V>); };
// la foto: él grabándola
const g03: S = ({t, w}) => (<Cam t={t} t0={L('g03').start - 0.4} d={3.4} z0={1.0} z1={1.12} cy={1000}><V><rect x={-200} y={-200} width={1500} height={2400} fill="#3a1f4a" /><circle cx={540} cy={980} r={760} fill="#c97a3a" opacity={0.6} /><circle cx={540} cy={980} r={520} fill="#ffc766" opacity={0.55} />
  <g transform={`translate(540,1010) rotate(${Math.sin(t * 2) * 2})`}><Alvaro s={1.75} smile={0.5 + 0.9 * Math.abs(Math.sin(t * 8)) * (t < w('Siempre') ? 1 : 0.3)} blink={Math.sin(t * 2.3) > 0.97 ? 1 : 0} /></g>
  <g transform="translate(830,1270) rotate(-16)"><path d="M30 140 L170 520" stroke="#0b0814" strokeWidth={170} strokeLinecap="round" /><path d="M30 140 L170 520" stroke="#f4f1ea" strokeWidth={146} strokeLinecap="round" /><rect x={-86} y={-190} width={172} height={340} rx={30} fill="#15101f" stroke="#0b0814" strokeWidth={12} /><rect x={-68} y={-164} width={136} height={280} rx={16} fill="#1d1636" /><circle cx={0} cy={60} r={30} fill="#ff4d6a" opacity={0.6 + 0.4 * Math.sin(t * 8)} />{[...Array(6)].map((_, i) => { const h = 16 + 70 * Math.abs(Math.sin(t * 14 + i * 1.7)); return <rect key={i} x={-54 + i * 19} y={-60 - h / 2} width={11} height={h} rx={5} fill="#23e0d0" />; })}<path d="M-96 60 Q-50 30 -10 60 M-96 110 Q-50 84 -6 108" stroke="#b97a50" strokeWidth={44} strokeLinecap="round" fill="none" /></g></V></Cam>);
// la trocha
const g04: S = ({t, w}) => { const sl = w('luces') - 0.1, ss = w('señal') - 0.2; return (<><V><g transform={bump(t, 1.8)}><Camino t={t} d={t * 2.4} fog={0.9} lit={0.85} /></g><g transform={bump(t + 0.1, 0.8)}><Retrovisor t={t} swing={2.4} /><Tablero t={t} steer={Math.sin(t * 5) * 9} /><Gps t={t} x={800} y={1090} s={0.74} rot={5 + Math.sin(t * 11)} mode={t > sl ? 'trocha' : 'guia'} l1={t > ss ? 'SIN SEÑAL' : t > sl ? 'CAMINO' : 'TROCHA'} l2={t > ss ? undefined : t > sl ? 'sin nombre' : 'siga derecho'} /></g></V></>); };
const g05: S = ({t}) => (<Cam t={t} t0={L('g05').start - 0.4} d={2.4} z0={1.0} z1={1.35} cx={790} cy={1100}><V><g transform={bump(t, 1.2)}><Camino t={t} d={t * 1.8} fog={1.1} lit={0.7} /></g><Retrovisor t={t} swing={1.6} /><Tablero t={t} steer={Math.sin(t * 4) * 5} /><Gps t={t} x={760} y={1090} s={0.8} rot={4} mode="trocha" l1="SIN SEÑAL" talk={on(t, 'g05')} /></V></Cam>);
// llegó: el carro para, la pantalla es lo único que alumbra
const g06: S = ({t}) => (<Cam t={t} t0={L('g06').start - 0.4} d={2.4} z0={1.04} z1={1.0} cy={1100}><V><Cementerio t={t} k={0.05} /><rect x={-200} y={-200} width={1500} height={2400} fill="#0c0820" opacity={0.72} /><ellipse cx={540} cy={1000} rx={900} ry={240} fill="#b9a8dc" opacity={0.1} /><Retrovisor t={t} swing={0.5} /><Tablero t={t} y={60} /><Gps t={t} x={600} y={1110} s={0.9} rot={3} mode="llego" l1="HA LLEGADO" l2="a su destino" talk={on(t, 'g06')} /></V></Cam>);
// las luces altas: la tumba (con el sombrero colgado)
const HI = () => L('g07').words[3][1] + 0.15;
const Sepulcro: React.FC<{t: number; k: number; hat: boolean}> = ({t, k, hat}) => (<V><rect x={-200} y={-200} width={1500} height={2400} fill="#0c0820" /><rect x={-200} y={-200} width={1500} height={1300} fill="#32205a" opacity={0.5} /><Cementerio t={t} k={k} hat={hat} />{[0, 1, 2].map(i => <ellipse key={i} cx={540 + Math.sin(t * 0.4 + i * 2) * 200} cy={1080 + i * 150} rx={800} ry={80} fill="#d9ccff" opacity={0.1 + 0.05 * k} />)}</V>);
const g07: S = ({t}) => { const a = HI(); const k = t < a ? 0.04 : 1; return (<><Cam t={t} t0={a} d={2.2} z0={1.0} z1={1.22} cx={540} cy={1060}><Sepulcro t={t} k={k} hat /></Cam>{t < a && <V><rect x={-200} y={-200} width={1500} height={2400} fill="#0c0820" opacity={0.72} /><Tablero t={t} y={160} /></V>}{t >= a && t < a + 0.12 && <AbsoluteFill style={{background: 'rgba(255,240,200,.75)'}} />}</>); };
const g08: S = ({t}) => { const e = L('g08').end; return (<Cam t={t} t0={L('g08').start - 0.4} d={3.6} z0={1.22} z1={1.6} cx={540} cy={1120}><Sepulcro t={t} k={t > e + 0.35 ? (Math.sin(t * 47) > 0 ? 0.25 : 0.9) : 1} hat={t < e + 0.45} /></Cam>); };
// el puesto de al lado: el cinturón se abrocha solo y él aparece con el sombrero puesto
export const TB = () => L('g08').end + 1.0;
const g09: S = ({t, w}) => { const s0 = L('g09').start - 0.4; const b = clamp((t - s0 - 0.02) / 0.36), m = ramp(t, s0 + 0.42, 0.3); const c = L('g09').end + 0.15;
  if (t > c) return (<><Cam t={t} t0={c} d={1.7} z0={1.0} z1={1.1} cy={1000}><V><g transform={bump(t, 0.4)}><Camino t={t} d={t * 3} fog={0.35} paved={1} /></g><Retrovisor t={t} /><Tablero t={t} steer={Math.sin(t * 1.3) * 3} y={120} /><Gps t={t} x={690} y={1010} s={0.98} rot={4} mode="casa" l1="CASA" l2="llegan a las 3:00" pax={2} /></V></Cam>
    <Banner t={t} t0={c + 0.25} big="¿LO LLEVARÍAS?" small="COMENTA SÍ O NO" y={230} col="#7a1fd0" fs={88} /></>);
  return (<><Cam t={t} t0={s0} d={2.8} z0={1.0} z1={1.16} cy={960}><V><Copiloto t={t} belt={ease(b)} man={m} turn={ramp(t, w('Lléveme') - 0.5, 0.5)} talk={on(t, 'g09')} /></V></Cam>
    <Tag t={t} t0={w('Bueno')} x={540} y={400} txt={t > w('Lléveme') - 0.05 ? '«LLÉVEME A LA CASA»' : '«BUENO…»'} fs={80} col="#ffe27a" /></>); };

export const GPS_PAPA: Record<number, Meta> = {
  1: {title: ['', ''], badge: '', audio: 'gps_papa_p1.m4a', tl: TL1, grain: 0.09, vignette: 0.35, noEnd: true, capY: t => t < TL1.lines[1].start - 0.2 ? 1530 : 420, endcard: ['', '', '', ''],
    keys: ['papá', 'murió', 'año', 'voz', 'gps', 'derecha', 'mijo', 'grabó', 'casa', 'trocha', 'luces', 'señal', 'derecho', 'casi', 'destino', 'altas', 'verme'],
    scenes: {g01, g02, g03, g04, g05, g06, g07, g08, g09}} as Meta,
};
