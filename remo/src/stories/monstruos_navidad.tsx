// «3 monstruos de Navidad de verdad» — DATOS DE MIEDO (23-dic). Guion en stories/monstruos_navidad/. Kit nuevo: src/sombras.tsx (teatro de sombras).
import React from 'react';
import {Meta, TL, ease, clamp} from '../kit';
import {Cam} from '../info';
import {Tag} from '../deep';
import {INK, Pantalla, Marco, Papel, Aurora, Nieve, Luna, Pueblo, Ventana, GatoNav, MariLwyd, Cantor, Notas, Cabana, Montes, Abetos, Perchta, Polvo, CasaAlpina, Trapo, Nino, Espejo, Pesebre, OjosGato, lerp} from '../sombras';
import p1 from '../data/monstruos_navidad_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const F = 'Montserrat';
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>{children}</svg>;
const Frame: React.FC<{t: number}> = ({t}) => <V><Marco t={t} /></V>;
// título en tiras de papel recortado
const Tiras: React.FC<{t: number; t0: number; lines: string[]; y?: number; fs?: number; sub?: string}> = ({t, t0, lines, y = 190, fs = 112, sub}) => (
  <div style={{position: 'absolute', top: y, width: 1080, textAlign: 'center'}}>{lines.map((l, i) => { const a = ease((t - t0 - i * 0.12) / 0.22); if (a <= 0) return null;
    return <div key={i} style={{display: 'block', margin: '0 auto 14px', width: 'fit-content', background: '#f6ead2', padding: '4px 34px 0', fontFamily: F, fontWeight: 900, fontSize: fs, color: INK, lineHeight: 1.05, letterSpacing: -3,
      clipPath: 'polygon(1% 8%, 34% 0%, 70% 6%, 99% 2%, 100% 90%, 64% 100%, 30% 94%, 0% 100%)', transform: `rotate(${i % 2 ? 1.5 : -2}deg) scale(${a * (1 + 0.2 * Math.max(0, 1 - (t - t0 - i * 0.12) / 0.3))})`, opacity: a, filter: 'drop-shadow(8px 10px 0 rgba(0,0,0,.5))'}}>{l}</div>; })}
    {sub && t > t0 + 0.4 && <div style={{marginTop: 10, fontFamily: F, fontWeight: 900, fontSize: 58, color: '#f6ead2', WebkitTextStroke: `11px ${INK}`, paintOrder: 'stroke fill', opacity: ease((t - t0 - 0.4) / 0.25)}}>{sub}</div>}
  </div>);
// mandíbula: se abre despacio y se cierra DE GOLPE en cada tiempo de la lista (ahí suena "mandibula")
const snap = (t: number, ts: number[]) => Math.max(0, ...ts.map(tc => (t > tc - 0.5 && t < tc ? ease((t - tc + 0.5) / 0.38) : 0)));
export const JAWS = [5.5, 8.47, 10.42, 11.98];
export const KNOCKS = [6.5, 6.8];
const bump = (t: number, ts: number[]) => Math.max(0, ...ts.map(tc => (t > tc - 0.14 && t < tc + 0.12 ? Math.sin(clamp((t - tc + 0.14) / 0.26) * Math.PI) : 0)));
// pata gigante del gato (sale de la izquierda hacia (x,y))
const Pata: React.FC<{t: number; k: number; x: number; y: number}> = ({t, k, x, y}) => { if (k <= 0) return null; const tx = lerp(-200, x, k), ty = lerp(y + 200, y, k);
  return (<g fill={INK}><path d={`M-200 ${y + 520} Q${(tx - 200) / 2} ${ty + 60} ${tx - 60} ${ty - 40} Q${tx + 20} ${ty - 70} ${tx + 70} ${ty - 10} Q${tx + 60} ${ty + 70} ${tx - 30} ${ty + 110} Q${(tx - 200) / 2} ${ty + 260} -200 ${y + 760} Z`} />
    {[0, 1, 2, 3].map(i => <path key={i} d={`M${tx + 40 + i * 4} ${ty - 40 + i * 30} q40 -6 56 12`} stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />)}
    {[0, 1, 2, 3].map(i => <path key={'f' + i} d={`M${tx - 130 - i * 70} ${ty + 10 + i * 40} l-20 -30`} stroke={INK} strokeWidth={6} />)}</g>); };

// 0: el gato gigante asomado detrás de los techos, ojos amarillos, mirando la ventana encendida
const Asomado: React.FC<{t: number; rise?: number; look?: number}> = ({t, rise = 1, look = 0.55}) => { const bl = Math.max(0, 1 - Math.abs(t - 2.3) / 0.09);
  return (<><Pantalla t={t} tint="hielo" cy={700} /><Aurora t={t} /><Luna x={850} y={420} r={70} /><GatoNav t={t} x={520} y={lerp(1500, 850, rise)} s={1.2} look={look} blink={bl} /><Pueblo t={t} base={1330} skip={[30]} /><Ventana t={t} x={570} y={1145} s={0.42} /><Nieve t={t} /></>); };
const d01: S = ({t}) => (<><Cam t={t} t0={0} d={3.8} z0={1.0} z1={1.08} cx={540} cy={1000}><V><Asomado t={t} rise={0.9 + 0.1 * ease(t / 1.2)} /></V></Cam><Frame t={t} />
  <Tiras t={t} t0={-1} lines={['3 MONSTRUOS', 'DE NAVIDAD']} y={180} fs={118} sub="DE TRADICIONES REALES" /></>);

// #3 Gales: la Mari Lwyd llega a la puerta y toca con el hocico
const Gales: React.FC<{t: number; mx: number; walk: number; jaw: number; door: number; sing: number; bumpk: number}> = ({t, mx, walk, jaw, door, sing, bumpk}) => (<>
  <Pantalla t={t} tint="ambar" cx={640} cy={900} /><Luna x={240} y={420} r={64} />
  <path d="M-20 1340 Q300 1300 600 1330 Q850 1350 1100 1320 V1900 H-20 Z" fill={INK} />
  <Cabana t={t} x={790} y={1335} s={0.8} door={door} />
  <Cantor t={t} x={mx - 180} y={1335} s={0.66} sing={sing} seed={1} /><Cantor t={t} x={mx - 300} y={1335} s={0.6} sing={sing * 0.8} seed={3} />
  <g transform={`translate(${mx + bumpk * 34},0) scale(-1,1)`}><MariLwyd t={t} x={0} y={1335} s={0.75} jaw={jaw} walk={walk} /></g>
  <Nieve t={t} n={24} o={0.35} /></>);
const d02: S = ({t, w}) => { const s0 = L('d02').start, a = w('calavera') - 0.4; const k = ease((t - a) / 1.3); const mx = lerp(-200, 400, k);
  return (<><Cam t={t} t0={s0 - 0.4} d={3.6} z0={1.0} z1={1.06} cx={520} cy={1100}><V><Gales t={t} mx={mx} walk={k > 0 && k < 1 ? 1 : 0} jaw={snap(t, JAWS)} door={0} sing={0} bumpk={bump(t, KNOCKS)} /></V></Cam><Frame t={t} />
    <Papel t={t} t0={s0 - 0.05} txt="#3" y={330} sub="GALES" /></>); };
const d03: S = ({t, w}) => { const s0 = L('d03').start, c = w('cantando') - 0.1, g = w('gana') - 0.1, e = w('ella'); const door = ease((t - g) / 0.6); const sing = t > c - 0.2 && t < g ? 0.6 + 0.4 * Math.abs(Math.sin(t * 7)) : 0;
  return (<><Cam t={t} t0={s0 - 0.4} d={4.6} z0={1.06} z1={1.16} cx={600} cy={1050}><V><Gales t={t} mx={400 + ease((t - e + 0.1) / 0.6) * 130} walk={t > e - 0.1 && t < e + 0.5 ? 1 : 0} jaw={snap(t, JAWS)} door={door} sing={sing} bumpk={0} />
    <Notas t={t} t0={c} x={160} y={880} dir={1} n={6} /><Notas t={t} t0={c + 0.55} x={830} y={980} dir={-1} n={5} /></V></Cam><Frame t={t} />
    <Tag t={t} t0={c} x={540} y={250} txt="DUELO DE VERSOS" bg="#f6ead2" col={INK} fs={70} />{t > g - 0.05 && <Tag t={t} t0={g} x={540} y={370} txt="CASI SIEMPRE GANA" bg={INK} col="#f6ead2" fs={58} />}</>); };

// #2 los Alpes: Frau Perchta revisa con la escoba
export const SWEEPS = [15.1, 15.55, 16.0];
const d04: S = ({t, w}) => { const s0 = L('d04').start, p = w('Perchta') - 0.25, r = w('revisa');
  if (t < p) return (<><Cam t={t} t0={s0 - 0.4} d={2} z0={1} z1={1.06} cx={540} cy={1000}><V><Pantalla t={t} tint="vino" cy={600} /><Montes y={1180} o={0.55} /><Abetos y={1335} n={8} o={0.8} seed={2} />
    <path d="M-20 1330 H1100 V1900 H-20 Z" fill={INK} /><g transform="translate(560,1335) scale(0.55)"><path d="M-260 0 V-300 L0 -520 L260 -300 V0 Z" fill={INK} /><rect x={60} y={-240} width={110} height={120} fill="#ffe0c0" opacity={0.85} /></g><Nieve t={t} o={0.45} /></V></Cam><Frame t={t} />
    <Papel t={t} t0={s0 - 0.05} txt="#2" y={330} sub="LOS ALPES" /></>);
  const wk = ease((t - p) / 0.9); const sweep = t > r ? Math.sin((t - r) * 7.5) : 0;
  return (<><Cam t={t} t0={p} d={2.8} z0={1.04} z1={1.1} cx={500} cy={1100}><V><Pantalla t={t} tint="vino" cx={400} cy={800} /><CasaAlpina t={t} />
    <Perchta t={t} x={lerp(-160, 300, wk)} y={1305} s={0.88} walk={wk < 1 ? 1 : 0} sweep={sweep} lean={t > r ? 0.5 : 0} />
    {SWEEPS.map((sw, i) => <Polvo key={i} t={t} t0={sw} x={430 + i * 30} y={1290} />)}</V></Cam><Frame t={t} />
    <Tag t={t} t0={p} x={540} y={250} txt="FRAU PERCHTA" bg="#f6ead2" col={INK} fs={76} /></>); };
const d05: S = ({t, w}) => { const s0 = L('d05').start, a = w('abre'), pj = w('paja') - 0.05, pd = w('piedras');
  return (<><Cam t={t} t0={s0 - 0.4} d={3.4} z0={1.04} z1={1.14} cx={600} cy={1000} shake={t > a && t < a + 0.25 ? 0.4 : 0}><V><Pantalla t={t} tint="vino" cx={600} cy={900} /><path d="M-20 1330 H1100 V1900 H-20 Z" fill={INK} />
    <Trapo t={t} x={660} y={1180} s={0.9} open={ease((t - a) / 0.4)} paja={clamp((t - pj) / 0.6)} piedras={clamp((t - pd) / 0.9)} />
    <Perchta t={t} x={250} y={1305} s={0.82} scissors={1} lean={0.4} /></V></Cam><Frame t={t} />
    <Tag t={t} t0={pj} x={540} y={250} txt="PAJA Y PIEDRAS" bg="#f6ead2" col={INK} fs={76} /></>); };

// #1 Islandia: el gato de Navidad sube detrás de las casas y mira por las ventanas
const d06: S = ({t, w}) => { const s0 = L('d06').start, g = w('gato') - 0.2, v = w('ventanas') - 0.3; const rise = ease((t - g) / 1.1); const lk = t > v ? 1 : 0.2;
  return (<><Cam t={t} t0={s0 - 0.4} d={4.6} z0={1.0} z1={1.07} cx={540} cy={1050} shake={t > g && t < g + 1.1 ? 0.2 : 0}><V><Pantalla t={t} tint="hielo" cy={650} /><Aurora t={t} /><Luna x={230} y={470} r={66} />
    <GatoNav t={t} x={430 + ease((t - v) / 0.8) * 90} y={lerp(1650, 940, rise)} s={1.0} look={lk} />
    <Pueblo t={t} base={1330} skip={[30, 40]} /><Ventana t={t} x={830} y={1130} s={0.5} saco /><Nieve t={t} /></V></Cam><Frame t={t} />
    <Papel t={t} t0={s0 - 0.05} txt="#1" y={330} sub="ISLANDIA" /></>); };
const d07: S = ({t, w}) => { const s0 = L('d07').start, est = w('estrenó'), c = w('cena') - 0.05, el = w('él') - 0.15;
  const pk = t < c - 0.25 ? 0 : t < c + 0.15 ? ease((t - c + 0.25) / 0.3) : 1 - ease((t - c - 0.15) / 0.35); const plato = t < c ? 1 : 0; const off = ease((t - el) / 0.18);
  return (<><Cam t={t} t0={s0 - 0.4} d={3.8} z0={1.02} z1={1.12} cx={600} cy={1000} shake={t > c - 0.05 && t < c + 0.3 ? 0.5 : 0}><V><Pantalla t={t} tint="hielo" cx={640} cy={1000} /><Aurora t={t} o={0.6} />
    <GatoNav t={t} x={200} y={780} s={1.0} look={1} blink={Math.max(0, 1 - Math.abs(t - est - 0.6) / 0.08)} />
    <path d="M420 1500 V720 L660 520 L900 720 V1500 Z" fill={INK} /><rect x={760} y={540} width={60} height={140} fill={INK} />
    <Ventana t={t} x={660} y={1040} s={1.15} plato={plato} off={off} kid={1 - off} />
    <Pata t={t} k={pk} x={540} y={1120} /><path d="M-20 1330 H1100 V1900 H-20 Z" fill={INK} /><Nieve t={t} n={30} /></V></Cam><Frame t={t} />
    <Tag t={t} t0={est} x={620} y={250} txt="SIN ROPA NUEVA" bg="#f6ead2" col={INK} fs={74} /></>); };

// aquí: el niño estrena frente al espejo, junto al pesebre; detrás, en la ventana, se prenden los ojos del gato
const d08: S = ({t, w}) => { const s0 = L('d08').start, y = w('Ya') - 0.1, e = w('estrenar'); const ojos = ease((t - e) / 0.5); const turn = Math.sin(t * 1.5) * 0.6 + 0.4;
  return (<><Cam t={t} t0={s0 - 0.4} d={5} z0={1.0} z1={1.06} cx={300} cy={800}><V><Pantalla t={t} tint="casa" cx={560} cy={900} />
    <rect x={110} y={540} width={300} height={360} fill={INK} /><rect x={134} y={564} width={252} height={312} fill="#1c2d55" opacity={0.9} /><path d="M260 540 V900 M110 720 H410" stroke={INK} strokeWidth={18} />
    <OjosGato x={260} y={650} s={0.8} o={ojos} look={0.6} />
    {/* guirnalda de luces */}
    <path d="M80 470 Q540 560 1000 470" stroke={INK} strokeWidth={6} fill="none" />{[...Array(12)].map((_, i) => { const x = 110 + i * 78; const yy = 470 + Math.sin((x - 80) / 920 * Math.PI) * 90; return <circle key={i} cx={x} cy={yy + 16} r={14} fill={['#ff5a4a', '#ffe08a', '#7dffb0', '#7ab8ff'][i % 4]} opacity={0.55 + 0.4 * Math.abs(Math.sin(t * 3 + i))} />; })}
    <path d="M-20 1330 H1100 V1900 H-20 Z" fill={INK} /><Pesebre t={t} x={220} y={1330} s={0.75} />
    <Espejo x={830} y={920} s={0.92}><g transform="translate(-830,-920)"><Nino t={t} x={850} y={1350} s={0.92} turn={turn} flip /></g></Espejo>
    <Nino t={t} x={430} y={1330} s={0.95} turn={turn} tag={1} /></V></Cam><Frame t={t} />
    {t > y && <Tiras t={t} t0={y} lines={['¿YA TIENES', 'QUÉ ESTRENAR?']} y={170} fs={104} />}</>); };

export const MONSTRUOS_NAVIDAD: Record<number, Meta> = {
  1: {title: ['3 monstruos de Navidad de verdad', ''], badge: '', audio: 'monstruos_navidad_p1.m4a', tl: TL1, grain: 0.05, vignette: 0.2, noEnd: true, capY: 1440, endcard: ['', '', '', ''],
    keys: ['tres', 'monstruos', 'navidad', 'verdad', 'uno', 'ti', 'gales', 'calavera', 'caballo', 'puerta', 'versos', 'ella', 'dos', 'alpes', 'perchta', 'limpia', 'barriga', 'paja', 'piedras', 'islandia', 'gato', 'casas', 'ventanas', 'estrenó', 'ropa', 'cena', 'él', 'veinticuatro', 'estrenar'],
    scenes: {d01, d02, d03, d04, d05, d06, d07, d08}} as Meta,
};
void Asomado;
