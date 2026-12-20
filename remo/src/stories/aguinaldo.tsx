// «Hablar y no contestar» — TERROR CORTO en notas de voz (22-dic). Guion en stories/aguinaldo/. Kit nuevo: src/nota.tsx.
import React from 'react';
import {Meta, TL, ramp, ease, clamp} from '../kit';
import {Cam, Banner} from '../info';
import {Tag} from '../deep';
import {AZ, CR, LI, NE, G, Azul, Onda, Anda, Alto, Play, Encab, Burbuja, PauCara, Luces, CuartoNico, Pantalla, lerp, rnd} from '../nota';
import p1 from '../data/aguinaldo_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>{children}</svg>;
const hab = (i: number, m = 1) => (50 + 230 * Math.abs(Math.sin(i * 0.9) * Math.sin(i * 0.37 + 1)) + rnd(i) * 70) * m;
const tiempo = (t: number, t0: number, tot: number) => `0:${String(Math.max(0, Math.min(tot, Math.floor(t - t0)))).padStart(2, '0')}`;

// cuadro 0: Nico corre por la onda y el alto, del ancho de una barra, ya lo alcanza
const h01: S = ({t, w}) => { const b1 = w('tres') - 0.15, no = w('No') - 0.1; const z = t < b1;
  if (z) return (<><Cam t={t} t0={0} d={1.5} z0={1.04} z1={1.14} cx={560} cy={1120}><V><Azul /><Onda t={t} h={i => hab(i, 0.75) * (i > 8 && i < 18 ? 0.25 : 1)} pos={17} x0={-((t * 120) % 40)} /><Alto t={t} x={300 + t * 26} alt={760} bend={15} arm={1} step={9} w={30} /><Anda t={t} x={690} s={1.25} who="nico" run={1} voltea /></V></Cam>
    <Banner t={t} t0={-1} big="MI HERMANO PIDIÓ AYUDA" small="Y NO LE CONTESTÉ" y={130} col="#ff3d5a" fs={62} /></>);
  return (<><Cam t={t} t0={b1} d={2.8} z0={1} z1={1.05} cx={540} cy={900}><V><Azul /><Encab n={3} seg="" a={0.999} /><g transform="translate(-45,20) scale(1.12)"><Burbuja y={420} n={1} seg="0:03" a={ramp(t, b1, 0.2)} /><Burbuja y={610} n={2} seg="0:02" a={ramp(t, b1 + 0.3, 0.2)} /><Burbuja y={800} n={3} seg="0:40" a={ramp(t, b1 + 0.6, 0.2)} /></g>
    {t > no && <g opacity={ramp(t, no, 0.2)}><rect x={90} y={1150} width={900} height={130} rx={60} fill={NE} /><text x={150} y={1234} fontFamily="Montserrat" fontWeight={700} fontSize={50} fill="#7d8cff">Escribe un mensaje…</text>{(t * 2) % 1 < 0.5 && <rect x={132} y={1182} width={6} height={64} fill={LI} />}</g>}</V></Cam></>); };
const h02: S = ({t, w}) => { const s0 = L('h02').start, e = w('El') - 0.15; return (<><Cam t={t} t0={s0 - 0.4} d={5.2} z0={1} z1={1.1} cx={540} cy={900}><V><Azul /><g transform={`rotate(${t * 4} 540 900)`}>{[...Array(12)].map((_, i) => i % 2 ? null : <path key={i} d="M540 900 L400 -900 H680 Z" transform={`rotate(${i * 30} 540 900)`} fill="#2d45f5" />)}</g><PauCara t={t} mood="juego" y={940} s={0.95} /><Luces t={t} y={60} /></V></Cam>
  {t < e ? <Banner t={t} t0={w('hablar') - 0.15} big="HABLAR Y NO CONTESTAR" y={230} col="#ff3d5a" fs={64} /> : <Banner t={t} t0={e} big="EL QUE CONTESTE, PIERDE" y={230} col={NE} fs={60} />}</>); };
// nota 1: camina; una de las barras de atrás tiene ojos
const h03: S = ({t, w}) => { const s0 = L('h03').start, e = L('h03').end; const pos = lerp(3, 19, (t - s0) / (e - s0)); const x = -40 + pos * 40; const d = w('detrás') - 0.1; const sale = ease((t - d) / 1.2);
  return (<><Cam t={t} t0={d} d={1.6} z0={1} z1={1.16} cx={360} cy={1080}><V><Azul k={0.12} /><circle cx={880} cy={520} r={92} fill={CR} opacity={0.92} /><Onda t={t} h={i => Math.abs(i - pos) < 2.3 ? 18 : hab(i) * (i === 5 ? 0 : 1)} pos={pos} /><Alto t={t} x={160 + sale * 70} alt={lerp(330, 470, sale)} w={22} eyes={ramp(t, d, 0.25)} step={t > d ? 4 : 0} look={1} /><Anda t={t} x={x + 20} s={0.86} who="nico" /><Play x={130} y={1400} r={0.1} /></V></Cam><V><Encab n={1} seg={tiempo(t, s0, 3)} /></V></>); };
const h04: S = ({t}) => { const s0 = L('h04').start; return (<Cam t={t} t0={s0 - 0.4} d={2.2} z0={1} z1={1.08} cx={540} cy={900}><V><rect x={-200} y={-200} width={1480} height={2320} fill="#12b59b" /><g transform={`rotate(${t * 4} 540 900)`}>{[...Array(12)].map((_, i) => i % 2 ? null : <path key={i} d="M540 900 L400 -900 H680 Z" transform={`rotate(${i * 30} 540 900)`} fill="#2cc9ae" />)}</g><PauCara t={t} mood="risa" y={900} s={0.98} /><Luces t={t} y={40} /></V></Cam>); };
// nota 2: corre, el alto pegado atrás, las barras más altas que él
const h05: S = ({t}) => { const s0 = L('h05').start, e = L('h05').end; const pos = lerp(8, 20, (t - s0) / (e - s0)); const x = -40 + pos * 40; return (<><Cam t={t} t0={s0 - 0.4} d={2.4} z0={1.04} z1={1.2} cx={620} cy={1120} shake={0.5}><V><Azul k={0.3} /><Onda t={t} h={i => Math.abs(i - pos) < 2.6 || (i > pos - 9 && i < pos) ? 26 : hab(i, 1.5)} pos={pos} x0={-((t * 260) % 40)} /><Alto t={t} x={x - 250} alt={760} bend={14} arm={ease((t - s0) / 1.4)} step={12} w={28} /><Anda t={t} x={x + 40} s={1.0} who="nico" run={1} voltea={t > s0 + 1.1} /></V></Cam><V><Encab n={2} seg={tiempo(t, s0, 2)} /></V></>); };
// nota 3: cuarenta segundos de nada. Él quieto; el alto llega caminando por la línea, se agacha… y cuando pasa el cursor no queda nadie
const h06: S = ({t}) => { const s0 = L('h06').start, z = L('h07').start - 0.4; const k = clamp((t - s0 + 0.3) / (z - s0 - 0.6)); const px = 640; const ax = lerp(-40, px - 120, ease(k * 1.15)); const bend = ease((k - 0.8) / 0.16) * 34; const go = t > z - 0.42; const seg = Math.round(lerp(0, 40, k));
  return (<><Cam t={t} t0={s0 - 0.4} d={z - s0 + 0.4} z0={1} z1={1.24} cx={580} cy={1010}><V><Azul k={lerp(0.35, 0.72, k)} /><Onda t={t} h={() => 16} pos={lerp(1, 28, k)} live={0} w={18} />{!go && <><Anda t={t} x={px} s={1.05} who="nico" quieto voltea={k > 0.3 && k < 0.8} tel /><Alto t={t} x={ax} alt={760} w={28} step={k < 0.8 ? 3.9 : 0} bend={bend} arm={ease((k - 0.84) / 0.12)} /></>}{go && <g transform={`translate(${px - 10},${G - 18})`}><rect x={-12} y={-6} width={24} height={50} rx={5} fill="#05071f" transform="rotate(78)" /><rect x={-9} y={-2} width={18} height={40} rx={3} fill={LI} transform="rotate(78)" /></g>}</V></Cam><V><Encab n={3} seg={`0:${String(seg).padStart(2, '0')}`} /></V></>); };
const h07: S = ({t, w}) => { const s0 = L('h07').start, c = w('Nico') - 0.2, e = L('h07').end, n0 = e + 0.55, g0 = e + 1.15;
  if (t < c) return (<><Cam t={t} t0={s0 - 0.4} d={4} z0={1} z1={1.16} cx={700} cy={1000}><V><CuartoNico t={t} k={0.6 + 0.2 * Math.sin(t * 3)} /></V></Cam></>);
  if (t < n0) return (<Cam t={t} t0={c} d={1.8} z0={1.05} z1={1.14} cx={540} cy={860}><V><rect x={-200} y={-200} width={1480} height={2320} fill="#0b1268" /><PauCara t={t} mood="llanto" y={900} s={0.98} glow={0.3} /></V></Cam>);
  return (<Cam t={t} t0={n0} d={2.4} z0={1} z1={1.12} cx={540} cy={880}><V><rect x={-200} y={-200} width={1480} height={2320} fill={NE} /><Pantalla t={t} k={ease((t - n0) / 0.35)} grab={t > g0 ? 1 : 0} /></V></Cam>); };
// nota nueva: la que va por la onda es ELLA
const h08: S = ({t, w}) => { const s0 = L('h08').start, p = w('Perdiste') - 0.05, e = L('h08').end; const pos = lerp(4, 17, (t - s0) / (e - s0 + 0.4)); const z = ease((t - p) / 0.5); const px = 700; const mira = t > e + 0.45;
  return (<><Cam t={t} t0={p} d={2.6} z0={1} z1={1.26} cx={470} cy={900}><V><Azul k={0.45 + 0.25 * z} /><Onda t={t} h={i => Math.abs(i - 18.5) < 2.2 || (i > 8 && i < 18) ? 18 : hab(i, 0.8)} pos={pos + 8} live={t < e ? 1 : 0} />
    <Alto t={t} x={lerp(210, 400, ease((t - s0) / 1.6))} alt={780} w={30} step={t < p ? 4 : 0} bend={lerp(2, 24, z)} arm={z} look={mira ? 0 : 1} /><Anda t={t} x={px} s={1.1} who="pau" quieto={t > p - 0.2} tel voltea={t > p + 0.15} /></V></Cam>
    {t < e + 0.5 && <V><Encab n={4} seg={tiempo(t, s0, 2)} nuevo /></V>}{t < p ? <Tag t={t} t0={s0} x={540} y={1440} txt="«CONTESTASTE»" col={CR} fs={104} /> : <Tag t={t} t0={p} x={540} y={1430} txt="«PERDISTE»" col="#ff3d5a" fs={138} />}
    <Tag t={t} t0={e + 0.5} x={540} y={140} txt="¿TÚ LE HABRÍAS CONTESTADO?" bg={LI} col={NE} fs={52} /></>); };
void AZ;

export const AGUINALDO: Record<number, Meta> = {
  1: {title: ['Hablar y no contestar', ''], badge: '', audio: 'aguinaldo_p1.m4a', tl: TL1, grain: 0.04, vignette: 0.25, noEnd: true, capY: 1440, endcard: ['', '', '', ''],
    keys: ['tres', 'notas', 'voz', 'ayuda', 'no', 'contesté', 'aguinaldos', 'hablar', 'contestar', 'conteste', 'pierde', 'alguien', 'detrás', 'contéstame', 'actor', 'jugando', 'tercera', 'habla', 'enterramos', 'cuarto', 'nico', 'perdóname'],
    scenes: {h01, h02, h03, h04, h05, h06, h07, h08}} as Meta,
};
