// «¿Qué pasaría si Papá Noel usara renos de verdad?» — PREGUNTA GANCHO (18-dic). Guion en stories/santa_renos/. Kit nuevo: src/trineo.tsx.
import React from 'react';
import {Meta, TL, clamp, ramp, ease} from '../kit';
import {Cam, Banner} from '../info';
import {Tag} from '../deep';
import {SkyRush, Reno, Trineo, Velocimetro, Colombia, Manada, NinoDios, Gift, SantaBust, lerp} from '../trineo';
import p1 from '../data/santa_renos_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>{children}</svg>;
const OUT = '#16101f';

// cuadro 0 y bucle: el trineo en llamas
const Llamas: React.FC<{t: number; k?: number}> = ({t, k = 1}) => (<V><SkyRush t={t} hot={1} />
  <g transform="translate(34,190) scale(0.91)"><path d="M400 1080 Q620 1000 900 800" stroke={OUT} strokeWidth={14} fill="none" /><path d="M400 1080 Q620 1000 900 800" stroke="#e0a860" strokeWidth={6} fill="none" />
  <Reno t={t} x={640} y={940} s={0.74} ph={1.4} eye="scared" burn={0.85 * k} rot={-8} />
  <Trineo t={t} x={330} y={1210} s={0.92} mood="shock" burn={k} rot={-8} />
  <Reno t={t} x={840} y={760} s={0.98} eye="scared" burn={k} rot={-9} /></g>
</V>);
const s01: S = ({t}) => (<><Cam t={t} t0={0} d={4.6} z0={1.0} z1={1.12} cx={620} cy={950} shake={0.35}><Llamas t={t} /></Cam>
  <Banner t={t} t0={-1} big="¿Y SI LOS RENOS" small="FUERAN DE VERDAD?" y={215} col="#d7263d" fs={88} /></>);

// 80 km/h en la nieve → necesita 1.000 km por SEGUNDO
const s02: S = ({t, w}) => { const g = w('necesita') - 0.1; const fast = t > g; const k = fast ? clamp((t - g) / 0.7) : 0.12 + 0.02 * Math.sin(t * 5);
  return (<><Cam t={t} t0={L('s02').start} d={6} z0={1.0} z1={1.08} cy={1000} shake={fast ? 0.5 : 0}><V><SkyRush t={t} v={fast ? 1 : 0.1} hot={fast ? 1 : 0} />
    {!fast && <><path d="M-100 1330 Q300 1270 640 1320 T1200 1290 V1950 H-100 Z" fill="#eaf2ff" stroke={OUT} strokeWidth={10} />{[...Array(5)].map((_, i) => { const x = 1300 - ((i * 320 + t * 620) % 1700); return <g key={i} transform={`translate(${x},${1330 + (i % 2) * 30})`}><path d="M0 -210 L70 -90 H36 L92 0 H-92 L-36 -90 H-70 Z" fill="#2f7a58" stroke={OUT} strokeWidth={9} strokeLinejoin="round" /><path d="M0 -210 L30 -156 L0 -140 L-30 -156 Z" fill="#fff" /></g>; })}</>}
    <Reno t={t} x={fast ? 560 + Math.sin(t * 31) * 8 : 470} y={fast ? 1100 : 1180} s={1.35} gal={fast ? 2.2 : 1.1} eye={fast ? 'scared' : 'ok'} rot={fast ? -6 : 0} burn={fast ? clamp((t - g - 0.5) / 0.6) * 0.6 : 0} />
    <Velocimetro t={t} x={850} y={440} s={0.78} k={k} /></V></Cam>
    {!fast ? <Tag t={t} t0={w('ochenta') - 0.1} x={360} y={420} txt="80 km/h" bg="#fff" col="#16101f" fs={104} /> : <><Tag t={t} t0={w('mil') - 0.1} x={330} y={330} txt="1.000 km" bg="#ffd23f" col="#16101f" fs={108} /><Tag t={t} t0={w('segundo') - 0.15} x={330} y={490} txt="POR SEGUNDO" bg="#d7263d" col="#fff" fs={66} /></>}</>); };

// Bogotá → Cartagena en 0,65 s; el aire quema
const s03: S = ({t, w}) => { const a = w('Cartagena') + 0.1, hot = w('velocidad') - 0.35; const go = clamp((t - a) / 0.65);
  if (t > hot) return (<><Cam t={t} t0={hot} d={1.8} z0={1.12} z1={1.42} cx={900} cy={800} shake={0.9}><Llamas t={t} /></Cam><Tag t={t} t0={w('aire') - 0.1} x={540} y={260} txt="EL AIRE QUEMA" bg="#ffd23f" col="#d7263d" fs={100} /></>);
  return (<><Cam t={t} t0={L('s03').start} d={3} z0={1.0} z1={1.05} cy={900} shake={t > a && t < a + 0.9 ? 0.6 : 0}><V><rect x={-200} y={-200} width={1500} height={2400} fill="#1b3f7a" />{[...Array(12)].map((_, i) => <path key={i} d={`M${(i * 300) % 1100 - 60} ${180 + i * 150} q30 -22 60 0 q30 22 60 0`} stroke="#3563a8" strokeWidth={10} fill="none" strokeLinecap="round" />)}
    <Colombia t={t} go={go} trail={go > 0 ? 1 : 0} /></V></Cam>
    <div style={{position: 'absolute', top: 150, width: 1080, textAlign: 'center', fontFamily: 'Montserrat', fontWeight: 900, fontSize: 170, color: '#ffd23f', WebkitTextStroke: '18px #16101f', paintOrder: 'stroke fill'}}>{(0.65 * go).toFixed(2).replace('.', ',')} s</div></>); };

// la carga: 15 millones de renos… y en el mundo no hay ni la mitad
const s04: S = ({t, w}) => { const q = w('quince') - 0.35, m = w('mundo') - 0.2; const n = Math.round(lerp(0, 15, ease((t - q) / 0.75)));
  return (<><Cam t={t} t0={L('s04').start} d={6} z0={1.15} z1={1.0} cy={1300}><V><Manada t={t} k={0.08 + 0.92 * ramp(t, q - 0.2, 0.9)} half={ramp(t, m, 1.1)} />
    {t < q && <g transform={`translate(540,${1180})`}><Gift x={-210} y={0} s={1.9} c="#4fa3ff" r="#fff" k={ramp(t, w('regalos') - 0.2, 0.25)} /><Gift x={210} y={0} s={1.9} c="#d7263d" k={ramp(t, w('kilo') - 0.2, 0.25)} /></g>}</V></Cam>
    {t < q && <Tag t={t} t0={w('kilo') - 0.1} x={540} y={420} txt="1 KILO POR NIÑO" bg="#fff" col="#16101f" fs={84} />}
    {t >= q && <div style={{position: 'absolute', top: 190, width: 1080, textAlign: 'center', fontFamily: 'Montserrat', fontWeight: 900, color: t > m ? '#ff6b5a' : '#ffd23f', WebkitTextStroke: '18px #16101f', paintOrder: 'stroke fill'}}><span style={{fontSize: 210, lineHeight: 1}}>{n}</span><span style={{fontSize: 100}}> MILLONES</span></div>}
    <Tag t={t} t0={w('hay') - 0.1} x={540} y={440} txt="NO HAY NI LA MITAD" bg="#d7263d" col="#fff" fs={74} /></>); };

// en Colombia los trae el Niño Dios
const s05: S = ({t, w}) => { const d = w('Niño') - 0.1; const G: [number, number, number, string, string][] = [[130, 1560, 1.25, '#2e9e6b', '#ffd23f'], [330, 1650, 1.0, '#4fa3ff', '#fff'], [940, 1560, 1.3, '#d7263d', '#ffd23f'], [750, 1655, 1.05, '#8a4fd0', '#ffd23f'], [540, 1690, 1.1, '#ff8f1f', '#fff']];
  return (<><Cam t={t} t0={L('s05').start} d={2.8} z0={1.0} z1={1.12} cy={1000}><V><defs><radialGradient id="ndbg" cx="0.5" cy="0.5"><stop offset="0" stopColor="#ffcf5a" /><stop offset="0.5" stopColor="#c9622a" /><stop offset="1" stopColor="#4a1a3a" /></radialGradient></defs><rect x={-200} y={-200} width={1500} height={2400} fill="url(#ndbg)" /><path d="M120 1480 V760 L540 480 L960 760 V1480" stroke={OUT} strokeWidth={70} fill="none" strokeLinejoin="round" /><path d="M120 1480 V760 L540 480 L960 760 V1480" stroke="#7a4a28" strokeWidth={46} fill="none" strokeLinejoin="round" />
    <path d="M540 340 l26 62 l68 6 l-52 44 l16 66 l-58 -36 l-58 36 l16 -66 l-52 -44 l68 -6 Z" fill="#ffe27a" stroke={OUT} strokeWidth={10} strokeLinejoin="round" /><path d="M-100 1460 Q540 1400 1180 1460 V2000 H-100 Z" fill="#3f7a3f" stroke={OUT} strokeWidth={10} />
    <NinoDios t={t} x={540} y={1080} s={1.12} />{G.map((g, i) => <Gift key={i} x={g[0]} y={g[1] + 40} s={g[2]} c={g[3]} r={g[4]} k={clamp((t - d - i * 0.09) / 0.16)} rot={(i % 2 ? 5 : -5)} />)}</V></Cam>
    <Tag t={t} t0={L('s05').start + 0.2} x={540} y={190} txt="SIN RENOS. SIN TRINEO." bg="#fff" col="#16101f" fs={70} /></>); };

// escoge bando
const s06: S = ({t, w}) => { const a = w('Papá') - 0.15, b = w('Dios') - 0.75; const both = t > w('Dios') + 0.45; const za = t > a && !(t > b) ? 1.08 : 1, zb = t > b && !both ? 1.08 : 1; return (<><V><path d="M-50 -50 H640 L440 1970 H-50 Z" fill="#b3263d" /><path d="M640 -50 H1130 V1970 H440 Z" fill="#f2b632" /><path d="M640 -50 L440 1970" stroke={OUT} strokeWidth={22} />
    <SantaBust t={t} x={265} y={1010} s={1.0 * za} /><NinoDios t={t} x={800} y={1010} s={0.84 * zb} />
    <g transform="translate(508,1300) rotate(-6)"><circle r={84} fill="#fff" stroke={OUT} strokeWidth={14} /><text y={30} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={88} fill="#16101f">O</text></g></V>
    <Banner t={t} t0={L('s06').start - 0.1} big="¿QUIÉN LOS TRAE?" small={both ? 'COMENTA' : 'EN TU CASA'} y={230} col="#16101f" fs={88} />
    <Tag t={t} t0={a} x={250} y={1420} txt="PAPÁ NOEL" bg="#fff" col="#b3263d" fs={62} /><Tag t={t} t0={b} x={800} y={1420} txt="NIÑO DIOS" bg="#fff" col="#16101f" fs={62} /></>); };

export const SANTA_RENOS: Record<number, Meta> = {
  1: {title: ['', ''], badge: '', audio: 'santa_renos_p1.m4a', tl: TL1, grain: 0, vignette: 0.15, noEnd: true, capY: 1380, endcard: ['', '', '', ''],
    keys: ['papá', 'noel', 'renos', 'llamas', 'ochenta', 'mil', 'kilómetros', 'segundo', 'bogotá', 'cartagena', 'aire', 'quema', 'regalos', 'kilo', 'niño', 'quince', 'millones', 'mitad', 'colombia', 'dios'],
    scenes: {s01, s02, s03, s04, s05, s06}} as Meta,
};
