// «Baja a mi hermanito del techo» — TERROR CORTO (20-dic): una carta al Niño Dios en crayola. Guion en stories/carta_techo/. Kit nuevo: src/carta.tsx.
import React from 'react';
import {Meta, TL, clamp, ramp, ease} from '../kit';
import {Tag} from '../deep';
import {Crayon, Hoja, Letra, Mateo, Abril, Mama, Cama, Cuarto, Nube, Noche, CaraMateo, Punteado, ManoLarga, Arriba, Colgando, lerp, ROJO, AZUL, NEG, ROSA, AMA} from '../carta';
import p1 from '../data/carta_techo_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL & {amp: number[]};
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const amp = (t: number) => TL1.amp[Math.round(t * 30)] ?? 0;
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>{children}</svg>;
const Z: React.FC<{z: number; x: number; y: number; children: any}> = ({z, x, y, children}) => <div style={{position: 'absolute', inset: 0, transformOrigin: `${x}px ${y}px`, transform: `scale(${z})`}}>{children}</div>;

// cuadro 0: la carta entera, con el hermanito en el techo
const c01: S = ({t, w}) => { const z = w('bajes') - 0.1; return (<Z z={1 + 0.5 * ramp(t, z, 0.9) + 0.03 * clamp(t / 4)} x={390} y={860}><V><Hoja /><Crayon t={t}><Letra x={120} y={196} s="Querido Niño Dios:" c={AZUL} fs={118} rot={-1.5} /><Letra x={130} y={330} s="BAJA A MI HERMANITO" c={ROJO} fs={91} /><Letra x={130} y={470} s="DEL TECHO" c={ROJO} fs={150} />
  <Cuarto techo={540} piso={1400} /><Mateo x={390} y={552} rot={180} s={1.04} /><Abril x={385} y={1425} s={0.78} bust mood="miedo" /><Cama x={520} y={1392} s={1.25} /></Crayon></V></Z>); };
// se va para el cielo… y pega contra el techo
const c02: S = ({t, w}) => { const a = w('fue') - 0.1, hit = w('llegó') - 0.05, k = ease((t - a) / (hit - a)); const st = t > hit; const boom = st ? Math.exp(-(t - hit) * 5) : 0; return (<Z z={1 + 0.35 * ramp(t, w('pegado') - 0.2, 0.6)} x={400} y={760}><div style={{position: 'absolute', inset: 0, transform: `translate(0,${boom * 24 * Math.sin(t * 60)}px)`}}><V><Hoja /><Crayon t={t}><Nube x={420} y={210} s={1.15} /><Cuarto techo={620} piso={1380} casa luna={false} />
  <path d={`M400 ${st ? 620 : lerp(1230, 660, k)} V1230`} stroke={AMA} strokeWidth={13} strokeDasharray="4 34" strokeLinecap="round" /><Cama x={385} y={1372} s={0.86} vacia />{st ? <><Mateo x={400} y={632} rot={180} s={1.02} />{[...Array(7)].map((_, i) => <path key={i} d={`M${400 + Math.cos(i / 6 * 3.14) * 130} ${650 + Math.sin(i / 6 * 3.14) * 60} l${Math.cos(i / 6 * 3.14) * 90} ${Math.sin(i / 6 * 3.14) * 70}`} stroke={ROJO} strokeWidth={14} strokeLinecap="round" opacity={clamp(1.6 - (t - hit) * 1.2)} />)}</> : <Mateo x={400} y={lerp(1300, 1072, k)} s={0.98} up={1} />}
  <Mama t={t} x={790} y={1372} s={1.06} /></Crayon></V></div></Z>); };
// de noche: la cara al revés que habla pasito → «cabe otro»
const c03: S = ({t, w}) => { const f = w('Dice') - 0.1, o = w('Y') - 0.15; const fr = ramp(t, f, 0.4);
  if (t < o) return (<Z z={1 + 0.12 * clamp((t - L('c03').start) / 3)} x={540} y={800}><V><Crayon t={t} d={16}><Noche t={t} /><CaraMateo t={t} x={540} y={790} s={1.22} talk={amp(t)} frio={fr} />{fr > 0 && <Letra x={540} y={270} s="tengo frío" c="#8fd0ff" fs={150 } mid k={(t - f) / 0.7} rot={-3} />}</Crayon></V></Z>);
  return (<V><Crayon t={t} d={16}><Noche t={t} /><path d="M-40 300 H1120" stroke="#f4f1ea" strokeWidth={24} /><Mateo x={310} y={318} rot={180} s={1.62} /><Punteado t={t} x={770} y={318} s={1.62} k={ramp(t, w('cabe') - 0.1, 0.3)} /><Letra x={770} y={1190} s="tú" c="#ff8fc4" fs={230} mid k={ramp(t, w('otro') - 0.05, 0.1)} /></Crayon></V>); };
// el brazo que baja
const c04: S = ({t, w}) => { const a = w('estiró') - 0.1, b = w('tocó') - 0.05; const k = 0.1 + 0.78 * ease((t - a) / (b - a - 0.25)) + 0.12 * ramp(t, b - 0.08, 0.1); const hit = ramp(t, b, 0.12); const j = t > b ? Math.exp(-(t - b) * 4) : 0; return (<Z z={1 + 0.16 * clamp((t - a) / 2) + 0.05 * hit} x={600} y={1000}><div style={{position: 'absolute', inset: 0, transform: `translate(${Math.sin(t * 80) * 14 * j}px,0)`}}><V><Hoja /><Crayon t={t}><path d="M-40 190 H1120" stroke={NEG} strokeWidth={24} /><Mateo x={300} y={204} rot={180} s={0.95} armL={null} /><Cama x={500} y={1750} s={1.7} /><Abril x={500} y={1690} s={1.75} bust mood="miedo" jala={hit} /><ManoLarga t={t} x0={352} y0={425} x1={735} y1={590} k={k} /></Crayon></V></div></Z>); };
// posdata: la cama vacía… y dos en el techo
const c05: S = ({t, w}) => { const s = L('c05').start, r = w('alcanzó') - 0.15, k = ease((t - r) / 0.32); const sw = Math.sin(t * 3) * 3 * k; return (<Z z={1 + 0.12 * ramp(t, r, 0.5)} x={540} y={800}><V><Hoja /><Crayon t={t}><Letra x={130} y={206} s="P.D.: ya no" c={AZUL} fs={150} k={(t - s + 0.35) / 0.8} /><Letra x={130} y={352} s="lo bajes." c={AZUL} fs={150} k={(t - w('lo') + 0.1) / 0.5} /><Cuarto techo={540} piso={1380} luna={false} /><Cama x={520} y={1372} s={1.2} vacia />
  <Mateo x={330} y={554} rot={180 + sw} s={1.02} armL={k > 0.9 ? [-160, -200] : undefined} /><g>{t > r - 0.05 ? <Abril x={lerp(470, 620, k)} y={lerp(1330, 554, k)} rot={180 * k - sw} s={1.02} mood={k > 0.95 ? 'feliz' : 'miedo'} /> : <Abril x={420} y={1400} s={0.72} bust mood="miedo" />}</g></Crayon></V></Z>); };
// el cuarto de verdad, visto desde el techo. Se le cae la crayola → la mamá mira para arriba
const CAE = L('c07').end + 0.1, MIRA = CAE + 0.95;
const c06: S = ({t}) => { const s = L('c06').start; const look = ramp(t, MIRA, 0.4); return (<><Z z={1.0 + 0.1 * clamp((t - s) / 3.4) + 0.42 * ramp(t, MIRA + 0.1, 0.5)} x={560} y={880}><V><Arriba t={t} look={look} cr={t > CAE ? clamp((t - CAE) / 0.55) : 0} /></V></Z><V><Colgando t={t} hold={t < CAE} /></V>{t < MIRA && <Tag t={t} t0={L('c07').start - 0.05} x={540} y={1480} txt="«Querido Niño Dios…»" fs={84} />}</>); };

export const CARTA_TECHO: Record<number, Meta> = {
  1: {title: ['', ''], badge: '', audio: 'carta_techo_p1.m4a', tl: TL1, grain: 0.05, vignette: 0.3, noEnd: true, noCut: true, capY: 1480, endcard: ['', '', '', ''],
    keys: ['niño', 'dios', 'bajes', 'hermanito', 'techo', 'cielo', 'llegó', 'pegado', 'cama', 'pasito', 'frío', 'cabe', 'otro', 'mano', 'tocó', 'pelo', 'alcanzó', 'arriba', 'mamá', 'carta'],
    scenes: {c01, c02, c03, c04, c05, c06, c07: c06}} as Meta,
};
