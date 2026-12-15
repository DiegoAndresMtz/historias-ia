// «La puerta 17» — TERROR CORTO (17-dic). Guion en stories/calendario/. Kit nuevo: src/adviento.tsx.
// Un calendario de adviento idéntico al edificio: cada chocolate que Mariana se come es un vecino que desaparece… y ella vive en el 17.
// Susto sin grito: la pared del cuarto es una puertica de cartón y la abren desde afuera. Bucle: la última imagen es la del cuadro 0.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Meta, TL, clamp, ramp, ease} from '../kit';
import {Cam, Banner} from '../info';
import {Tag} from '../deep';
import {Calendar, RealBuilding, NightSky, Table, Choco, Mariana, Portero, Bubble, EmptyApt, Room17, GiantFingers, GiantEye, cell, ORD} from '../adviento';
import p1 from '../data/calendario_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const lerp = (a: number, b: number, k: number) => a + (b - a) * clamp(k);
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>{children}</svg>;
// zoom a un punto (px,py) que queda en (540, ty)
const At: React.FC<{px: number; py: number; z: number; ty?: number; sh?: number; children: any}> = ({px, py, z, ty = 1100, sh = 0, children}) => (
  <div style={{position: 'absolute', inset: 0, transformOrigin: '0 0', transform: `translate(${540 - px * z + sh}px,${ty - py * z}px) scale(${z})`}}>{children}</div>);
const C17 = cell(17), C1 = cell(1);
const Hook: React.FC<{t: number; z: number; eyes?: number}> = ({t, z, eyes = 1}) => (<At px={C17.x} py={C17.y} z={z} ty={1180}><V><Table t={t} />
  <Calendar t={t} open={n => n === 17 ? 0.82 : 0} inside={n => n === 17 ? <Choco t={t} x={C17.x} y={C17.y + 6} s={0.44} who="mariana" eyes={eyes} wig={0.35} /> : null} /></V></At>);

// cuadro 0: la puerta 17 abierta, una figurita de chocolate que parpadea → se aleja: el calendario completo y cerrado / el edificio de verdad
const k01: S = ({t, w}) => { const a = w('calendario') + 0.1, b = w('idéntico') - 0.1;
  if (t < a) return (<><Hook t={t} z={lerp(3.6, 3.2, t / a)} /><Banner t={t} t0={-1} big="LA PUERTA 17" y={190} col="#8f1d2c" fs={116} /><Tag t={t} t0={-1} x={540} y={385} txt="ERA YO" bg="#f2c14e" col="#1a0d12" fs={92} /></>);
  if (t < b) { const z = lerp(2.2, 0.98, ease((t - a) / 0.6)); return (<At px={540} py={lerp(C17.y, 1000, (t - a) / 0.6)} z={z} ty={1060}><V><Table t={t} /><Calendar t={t} open={() => 0} /></V></At>); }
  return (<Cam t={t} t0={b} d={1.8} z0={0.98} z1={1.06} cy={1000}><V><NightSky t={t} /><RealBuilding t={t} lit={() => 1} /></V></Cam>); };

// puerta 1: la señora de chocolate → mordisco
const k02: S = ({t, w}) => { const op = w('puerta') + 0.1, sh = w('señora') - 0.2, bt = w('comí') - 0.02;
  if (t < sh) return (<At px={C1.x} py={C1.y} z={lerp(2.2, 3.1, (t - L('k02').start + 0.4) / 1.4)} ty={1150}><V><Table t={t} /><Calendar t={t} open={n => n === 1 ? 0.85 * ramp(t, op, 0.5) : 0} inside={n => n === 1 ? <Choco t={t} x={C1.x} y={C1.y + 6} s={0.42} who="senora" /> : null} /></V></At>);
  const up = ramp(t, bt - 0.6, 0.55);
  return (<Cam t={t} t0={sh} d={2.4} z0={1.0} z1={1.08} cy={1200}><V><Table t={t} /><Mariana t={t} x={540} y={1150} s={1.15} mood={t > bt ? 'chew' : 'smile'} lookY={0.6 * (1 - up)} />
    <g transform={`translate(${lerp(540, 560, up)},${lerp(1610, 1440, up)})`}><Choco t={t} x={0} y={0} s={1.05} who="senora" bite={t > bt ? 1 : 0} />
      {[-1, 1].map(d => <g key={d}><path d={`M${d * 300} 420 Q${d * 190} 260 ${d * 84} 130`} stroke="#1a0d12" strokeWidth={108} strokeLinecap="round" fill="none" /><path d={`M${d * 300} 420 Q${d * 190} 260 ${d * 84} 130`} stroke="#d9a02e" strokeWidth={88} strokeLinecap="round" fill="none" /><ellipse cx={d * 74} cy={112} rx={50} ry={40} fill="#f0c49c" stroke="#1a0d12" strokeWidth={10} /></g>)}</g>
    {t > bt && t < bt + 0.8 && [...Array(9)].map((_, i) => { const k = (t - bt) / 0.8; return <circle key={i} cx={560 + (i - 4) * 46 * k * 1.6} cy={1310 + 330 * k * k - 60 * k} r={10 + (i % 3) * 3} fill="#6b3a1e" opacity={1 - k} />; })}</V></Cam>); };

// el apartamento 1 vacío y el portero que no se acuerda
const k03: S = ({t, w}) => { const nd = w('Nadie') - 0.15;
  if (t < nd) return (<Cam t={t} t0={L('k03').start} d={3} z0={1.0} z1={1.22} cx={540} cy={1050}><V><EmptyApt t={t} k={ramp(t, w('apartamento') - 0.2, 0.6)} /></V></Cam>);
  return (<Cam t={t} t0={nd} d={2.4} z0={1.0} z1={1.08} cy={1200}><V><EmptyApt t={t} k={1} /><rect width={1080} height={1920} fill="#0c1112" opacity={0.45} /><Portero t={t} x={540} y={1330} s={1.15} /><Bubble x={540} y={900} txt="¿CUÁL SEÑORA?" a={ramp(t, w('acordaba') - 0.1, 0.25)} fs={62} /></V></Cam>); };

// cada noche una puerta, cada mañana un vecino menos: calendario a la izquierda, edificio a la derecha, en sincronía
const SEQ = [...Array(15)].map((_, i) => i + 2);
export const tOpen = (n: number) => { const a = L('k04').start + 0.1, b = L('k04').end - 0.3; return a + (b - a) * Math.pow((n - 2) / 14, 0.8); };
const k04: S = ({t}) => { const op = (n: number) => n === 1 ? 0.85 : n <= 16 ? 0.85 * ramp(t, tOpen(n), 0.22) : 0; const li = (n: number) => n === 1 ? 0 : n <= 16 ? 1 - ramp(t, tOpen(n) + 0.12, 0.12) : 1; const cnt = Math.min(24, 23 - SEQ.filter(n => t > tOpen(n) + 0.12).length);
  return (<><div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1010, overflow: 'hidden'}}><At px={540} py={1130} z={0.7} ty={590}><V><Table t={t} /><Calendar t={t} open={op} inside={n => n <= 16 ? <Choco t={t} x={cell(n).x} y={cell(n).y + 6} s={0.4} who={n % 2 ? 'hombre' : 'senora'} bite={1} /> : null} /></V></At></div>
    <div style={{position: 'absolute', left: 0, top: 1010, width: 1080, height: 910, overflow: 'hidden', borderTop: '12px solid #1a0d12'}}><At px={540} py={1130} z={0.7} ty={470}><V><NightSky t={t} /><RealBuilding t={t} lit={li} /></V></At></div>
    <Tag t={t} t0={L('k04').start + 0.2} x={540} y={1840 - 130} txt={`VECINOS: ${cnt}`} bg="#8f1d2c" col="#fff" fs={66} /></>); };

// hoy es 17 … y yo vivo en el 17
const k05: S = ({t, w}) => { const y = w('Y') - 0.15; const op = (n: number) => n <= 16 ? 0.85 : 0;
  if (t < y) return (<At px={C17.x} py={C17.y} z={lerp(1.0, 3.0, ease((t - L('k05').start + 0.4) / 1.1))} ty={1150}><V><Table t={t} /><Calendar t={t} open={op} hot={n => n === 17 ? 1 : 0} /></V></At>);
  return (<Cam t={t} t0={y} d={2.2} z0={1.0} z1={1.12} cx={540} cy={1000}><V><rect width={1080} height={1920} fill="#2a3f3a" /><rect y={1620} width={1080} height={300} fill="#4a3326" stroke="#1a0d12" strokeWidth={10} />
    <rect x={190} y={360} width={700} height={1270} fill="#8f5a34" stroke="#6b4a32" strokeWidth={34} /><rect x={260} y={1180} width={560} height={380} fill="none" stroke="#6b3f22" strokeWidth={12} /><rect x={430} y={425} width={220} height={170} rx={16} fill="#f2c14e" stroke="#1a0d12" strokeWidth={10} /><text x={540} y={557} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={136} fill="#1a0d12">17</text>
    <Mariana t={t} x={540} y={1220} s={1.05} mood="worry" look={0} /></V></Cam>); };

// no la abrió: en su cuarto, silencio… y aparece una línea punteada en la pared
const k06: S = ({t}) => { const e = L('k06').end; return (<Cam t={t} t0={L('k06').start} d={3.4} z0={1.0} z1={1.07} cx={540} cy={1200}><V><Room17 t={t} rip={0} seam={ramp(t, e + 0.1, 0.5)} girl="worry" /></V></Cam>); };
// la abren desde afuera: la pared se despega, luz, dos dedos gigantes
const RIP = L('k07').start + 0.0;
const k07: S = ({t}) => (<Cam t={t} t0={RIP} d={2.4} z0={1.07} z1={1.0} cx={540} cy={1200} shake={t > RIP + 0.5 && t < RIP + 0.95 ? 0.9 : 0}><V>
  <Room17 t={t} seam={1} rip={ease((t - RIP) / 0.85)} eye={ramp(t, RIP + 0.45, 0.5)} girl={t > RIP + 0.2 ? 'terror' : 'worry'} fingers={ramp(t, RIP + 1.05, 0.9)} /></V></Cam>);
// afuera: el niño gigante tiene la figurita entre los dedos; ella se mueve → vuelve a la imagen del cuadro 0
const k08: S = ({t}) => { const e = L('k08').end + 0.1;
  if (t < e) return (<><Cam t={t} t0={L('k08').start} d={1.8} z0={1.0} z1={1.1} cy={1000} shake={0.12}><V><GiantEye t={t} x={540} y={760} s={1.25} k={1} /><g transform="translate(540,1500)"><Choco t={t} x={0} y={20} s={1.15} who="mariana" eyes={1} wig={1} /></g><g transform="rotate(180 540 1500)"><GiantFingers t={t} x={540} y={1400} k={1} pinch={1} s={0.8} /></g></V></Cam>
    {/* la última línea no lleva subtítulo automático: va aquí */}<Tag t={t} t0={L('k08').start - 0.02} x={540} y={170} txt="¡MAMÁ!" col="#ffd23a" fs={120} /><Tag t={t} t0={L('k08').words[1][1] - 0.05} x={540} y={310} txt="¡ESTE SE MUEVE!" col="#fff" fs={92} /></>);
  return (<><Hook t={t} z={lerp(3.0, 3.6, (t - e) / 1.6)} /><Banner t={t} t0={e} big="¿TÚ LA ABRIRÍAS?" y={190} col="#8f1d2c" fs={92} /><Tag t={t} t0={e + 0.25} x={540} y={370} txt="COMENTA SÍ O NO" bg="#f2c14e" col="#1a0d12" fs={66} /></>); };

export const CALENDARIO: Record<number, Meta> = {
  1: {title: ['La puerta 17', ''], badge: '', audio: 'calendario_p1.m4a', tl: TL1, grain: 0.08, vignette: 0.45, noEnd: true, capY: 640,
    endcard: ['', '', '', ''],
    keys: ['calendario', 'adviento', 'idéntico', 'edificio', 'uno', 'chocolate', 'comí', 'vacío', 'nadie', 'parar', 'noche', 'puerta', 'vecino', 'menos', 'diecisiete', 'abrí',
      'abrieron', 'afuera', 'mamá', 'mueve'],
    scenes: {k01, k02, k03, k04, k05, k06, k07, k08}} as Meta,
};
