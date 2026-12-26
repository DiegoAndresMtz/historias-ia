// «El aviso del muñeco de año viejo» — TERROR CORTO (26-dic). Guion en stories/ano_viejo/. Kit nuevo: src/anoviejo.tsx.
// Formato: avisos clasificados del periódico del pueblo, uno por año; el cuadro 0 y el final son la misma imagen (bucle).
import React from 'react';
import {Meta, TL, ramp, ease} from '../kit';
import {Cam, Banner} from '../info';
import {Tag} from '../deep';
import {Esquina, Pagina, Pecho, Marcela, Cuarto, breath, AVISO_XY, AZUL, INK, PAPEL, ROJO2, CIRUELA} from '../anoviejo';
import p1 from '../data/ano_viejo_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>{children}</svg>;
const MX = 560, MY = 1195, MS = 0.9;   // el muñeco de la esquina

// recorte del aviso de hoy, pegado arriba (cuadro 0 y final)
const Recorte: React.FC<{t: number; a?: number}> = ({t, a = 1}) => {
  const R = [...Array(61)].map((_, i) => { const g = -2.4 + (i / 60) * Math.PI * 2.15; const r = 1 + 0.04 * Math.sin(i * 0.9);
    return `${i ? 'L' : 'M'}${(540 + Math.cos(g) * 430 * r).toFixed(1)} ${(300 + Math.sin(g) * 120 * r).toFixed(1)}`; }).join(' ');
  return (<g opacity={a} transform={`rotate(${-2.5 + Math.sin(t * 0.8) * 0.4} 540 300)`}>
    <path d="M90 175 L990 165 L1000 420 L80 432 Z" fill={PAPEL} stroke="#8a8272" strokeWidth={4} />
    <text x={540} y={238} textAnchor="middle" fontFamily="Gelasio" fontWeight={700} fontSize={40} fill="#333">…muñeco de año viejo. Ya relleno.</text>
    <text x={540} y={318} textAnchor="middle" fontFamily="Archivo Black" fontSize={64} fill={INK}>CON LA ROPA</text>
    <text x={540} y={392} textAnchor="middle" fontFamily="Archivo Black" fontSize={64} fill={ROJO2}>DE MARCELA</text>
    <path d={R} stroke={AZUL} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.9} />
  </g>);
};
const Hook: React.FC<{t: number; b: number; dusk?: number}> = ({t, b, dusk = 0.55}) => (<V>
  <Esquina t={t} dusk={dusk} who="marcela" b={b} mx={MX} ms={MS} /></V>);

// cuadro 0: el muñeco con mi chaqueta, apenas respirando; luego la página de clasificados
const s01: S = ({t, w}) => {
  const p0 = w('periódico') - 0.25;
  if (t < p0) return <><Cam t={t} t0={0} d={2} z0={1.16} z1={1.12} cx={560} cy={760}><Hook t={t} b={breath(t, 0, 2.6) * 0.35} /></Cam><V><Recorte t={t} /></V></>;
  return <Cam t={t} t0={p0} d={3} z0={0.92} z1={1.0} cx={540} cy={900}><V><Pagina t={t} year={2024} who="julio" /></V></Cam>;
};
// 2024: «con la ropa de don Julio», el esfero lo encierra
const s02: S = ({t, w}) => (<><Cam t={t} t0={L('a02').start - 0.4} d={1.2} z0={1} z1={1.22} cx={AVISO_XY.x} cy={AVISO_XY.y}>
  <V><Pagina t={t} year={2024} who="julio" k={ramp(t, w('Con') - 0.1, 0.9)} /></V></Cam>
  <Tag t={t} t0={L('a02').start - 0.3} x={540} y={560} txt="DIC. 2024" bg="#fff" col={INK} fs={56} /></>);
// la silla vacía con el sombrero y la ceniza
const s03: S = ({t}) => (<><Cam t={t} t0={L('a03').start - 0.4} d={2.6} z0={1} z1={1.1} cx={MX} cy={1200}>
  <V><Esquina t={t} dusk={0.25} who="none" left="julio" ash={1} mx={MX} ms={MS} /></V></Cam>
  <Tag t={t} t0={L('a03').start - 0.2} x={540} y={140} txt="1 DE ENERO" bg={INK} col="#fff" fs={56} /></>);
// 2025: doña Ofelia; «tampoco volvió»: las gafas en la silla
const s04: S = ({t, w}) => { const tv = w('Tampoco') - 0.15;
  if (t < tv) return (<><Cam t={t} t0={L('a04').start - 0.4} d={1.2} z0={1} z1={1.22} cx={AVISO_XY.x} cy={AVISO_XY.y}>
    <V><Pagina t={t} year={2025} who="ofelia" k={ramp(t, w('«con') - 0.1, 0.9)} /></V></Cam>
    <Tag t={t} t0={L('a04').start - 0.3} x={540} y={560} txt="DIC. 2025" bg="#fff" col={INK} fs={56} /></>);
  return (<><Cam t={t} t0={tv} d={1.6} z0={1.05} z1={1.12} cx={MX} cy={1150}><V><Esquina t={t} dusk={0.35} who="none" left="ofelia" ash={1} mx={MX} ms={MS} /></V></Cam>
    <Tag t={t} t0={tv} x={540} y={140} txt="1 DE ENERO" bg={INK} col="#fff" fs={56} /></>); };
// hoy: el periódico en mis manos, que tiemblan
const s05: S = ({t, w}) => (<><Cam t={t} t0={L('a05').start - 0.4} d={1.6} z0={1} z1={1.2} cx={AVISO_XY.x} cy={AVISO_XY.y}>
  <V><Pagina t={t} year={2026} who="marcela" k={ramp(t, w('«con') - 0.05, 0.85)} hands={1} tremble={ramp(t, w('Marcela»') - 0.1, 0.3)} /></V></Cam>
  <Tag t={t} t0={L('a05').start - 0.3} x={540} y={560} txt="HOY · DIC. 2026" bg={AZUL} col="#fff" fs={56} /></>);
// yo soy Marcela: el gancho vacío en el armario
const s06: S = ({t, w}) => { const ch = w('chaqueta') - 0.1;
  return (<><Cam t={t} t0={ch} d={1.2} z0={1} z1={1.1} cx={720} cy={760}><V><Cuarto t={t} />
    <Marcela t={t} x={330} y={980} s={1.05} mood={t > ch ? 'fear' : 'worry'} shiver={0.6} look={t > ch ? 0.8 : 0} /></V></Cam>
    <Tag t={t} t0={ch} x={790} y={300} txt="FALTA" bg={AZUL} col="#fff" fs={52} /></>); };
// el muñeco ya está en la esquina
const s07: S = ({t}) => { const t0 = L('a07').start - 0.4;
  return <Cam t={t} t0={t0} d={3.8} z0={1} z1={1.45} cx={MX} cy={880}><V><Esquina t={t} dusk={0.75} who="marcela" b={0} mx={MX} ms={MS} /></V></Cam>; };
// y está respirando
const T8 = L('a08').start - 0.05;
const s08: S = ({t}) => <V><Pecho t={t} b={breath(t, T8)} t0={T8} /></V>;
// final = cuadro 0
const s09: S = ({t}) => { const q = L('a09').start; const wq = TL1.lines[TL1.lines.length - 1].words; const tc = (wq.find(x => x[0].startsWith('cerca')) || wq[wq.length - 1])[1];
  return (<><Cam t={t} t0={0} d={2} z0={1.12} z1={1.12} cx={560} cy={760}><Hook t={t} b={breath(t, q - 0.3, 2.6) * 0.35} /></Cam><V><Recorte t={t} /></V>
    <Tag t={t} t0={q - 0.1} x={540} y={1450} txt="EL 31 LO QUEMAN" bg={INK} col="#fff" fs={62} />
    <Banner t={t} t0={tc - 0.1} big="CADA DÍA MÁS CERCA" y={1570} col={AZUL} fs={76} /></>); };

export const ANO_VIEJO: Record<number, Meta> = {
  1: {title: ['El aviso del muñeco de año viejo', ''], badge: '', audio: 'ano_viejo_p1.m4a', tl: TL1, grain: 0.08, vignette: 0.45, noEnd: true, endcard: ['', '', '', ''], capY: 1460,
    keys: ['diciembre', 'periódico', 'pueblo', 'aviso', 'muñeco', 'año', 'viejo', 'ropa', 'julio', 'nadie', 'ofelia', 'volvió', 'hoy', 'marcela', 'chaqueta', 'roja', 'esquina', 'respirando'],
    scenes: {a01: s01, a02: s02, a03: s03, a04: s04, a05: s05, a06: s06, a07: s07, a08: s08, a09: s09}} as Meta,
};
