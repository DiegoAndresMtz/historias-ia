// «¿Cuántas horas puede estar el recalentado afuera de la nevera?» — PREGUNTA GANCHO (26-dic). Guion en stories/recalentado/. Kit nuevo: src/recalentado.tsx.
import React from 'react';
import {Meta, TL, ramp, ease, clamp} from '../kit';
import {Cam} from '../info';
import {Tag} from '../deep';
import {OUT, Comedor, Lechona, Tamal, Natilla, Bunuelos, Bacteria, Swarm, Contador, Reloj, Fercho, Nube, Micro, Plato, Sol, Palmera, Nevera, lerp, ACID, TOX, AMA, AZR} from '../recalentado';
import p1 from '../data/recalentado_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>{children}</svg>;
const F = 'Montserrat';
const LX = 520, LY = 1040, LS = 0.86;               // la lechona en la mesa
const SW = {cx: 560, cy: 1005, rx: 330, ry: 115};   // dónde caben las bacterias

// título grande en 2 renglones (desde el cuadro 0)
const Titulo: React.FC<{t: number; t0: number; a: string; b?: string; c?: string; y?: number; fa?: number; fb?: number; col?: string}> = ({t, t0, a, b, c, y = 80, fa = 70, fb = 54, col = '#ff4a4a'}) => {
  const k = t0 < 0 ? 1 : ramp(t, t0, 0.25); if (k <= 0) return null; const pop = 1 + 0.2 * Math.max(0, 1 - (t - t0) / 0.3) * (t0 < 0 ? 0 : 1);
  return (<div style={{position: 'absolute', top: y, width: 1080, textAlign: 'center', opacity: k, transform: `scale(${pop}) rotate(-1.5deg)`}}>
    <span style={{display: 'inline-block', background: col, color: '#fff', fontFamily: F, fontWeight: 900, fontSize: fa, padding: '6px 30px', borderRadius: 22, border: '7px solid #1b1b1f', boxShadow: '0 10px 0 #1b1b1f'}}>{a}</span>
    {[b, c].filter(Boolean).map((x, i) => <div key={i} style={{marginTop: i ? 2 : 20, fontFamily: F, fontWeight: 900, fontSize: fb, lineHeight: 1.12, color: '#fff', WebkitTextStroke: '10px #1b1b1f', paintOrder: 'stroke fill', whiteSpace: 'nowrap'}}>{x}</div>)}
  </div>);
};

// la mesa del comedor con la lechona, tamales, natilla y buñuelos
const Mesa: React.FC<{t: number; night?: number; sky?: 'noche' | 'alba' | 'dia'; n?: number; t0?: number; dur?: number; reloj?: number; rx?: number; ry?: number; rs?: number}> =
  ({t, night = 0, sky = 'noche', n = 0, t0 = -10, dur = 1, reloj = -1, rx = 880, ry = 720, rs = 0.62}) => (<>
  <Comedor t={t} night={night} sky={sky} />
  {reloj >= 0 && <Reloj x={rx} y={ry} h={reloj} s={rs} night={night} />}
  <Lechona x={LX} y={LY} s={LS} night={night * 0.6} />
  <Tamal x={150} y={1340} s={0.9} /><Natilla x={540} y={1345} s={0.9} /><Bunuelos x={910} y={1340} s={0.85} />
  <rect x={0} y={1230} width={1080} height={300} fill="#0f1d45" opacity={0.55 * night} />
  {n > 0 && <Swarm t={t} {...SW} n={n} t0={t0} dur={dur} />}
</>);

// cuadro 0 (y el final): la lechona tapada de bacterias a las 6 a. m., contador en 16.777.216
const Cero: React.FC<{t: number}> = ({t}) => (<Cam t={t} t0={0} d={4.5} z0={1.0} z1={1.07} cx={560} cy={1000}><V>
  <Mesa t={t} night={0.45} sky="alba" n={220} reloj={6} rx={900} ry={750} rs={0.55} />
  <Contador x={540} y={590} n={16777216} s={0.9} hot />
</V></Cam>);
const s01: S = ({t, w}) => (<><Cero t={t} />
  <Titulo t={t} t0={-1} a="¿CUÁNTAS HORAS" b="AGUANTA LA LECHONA" c="FUERA DE LA NEVERA?" y={60} fa={92} fb={54} />
  <Tag t={t} t0={w('comiste') - 0.15} x={400} y={730} txt="Y TE LA COMISTE" bg={AMA} col={OUT} fs={62} /></>);

// anoche, 10 p. m.: la lechona limpia en la mesa y se apaga la luz
const s02: S = ({t, w}) => { const off = ramp(t, w('mesa') - 0.1, 0.35);
  return (<><V><Mesa t={t} night={0.15 + 0.75 * off} sky="noche" reloj={22} rx={540} ry={560} rs={0.95} /></V>
    <Tag t={t} t0={w('anoche') - 0.1} x={540} y={140} txt="ANOCHE" bg="#fff" col={OUT} fs={70} />
    <Tag t={t} t0={w('diez') - 0.1} x={540} y={760} txt="10:00 P. M." bg={AZR} col="#fff" fs={64} /></>); };

// cae UNA bacteria y se parte en dos, y en cuatro
const s03: S = ({t, w}) => {
  const tc = w('cae'), td = w('duplicarse'), tm = w('minutos'); const fall = ease((t - tc + 0.1) / 0.55);
  const y0 = lerp(420, 960, fall); const sp1 = ramp(t, td, 0.45), sp2 = ramp(t, tm - 0.05, 0.45); const r = 46;
  const n = sp2 > 0.5 ? 4 : sp1 > 0.5 ? 2 : 1; const d = r * 1.05;
  return (<><Cam t={t} t0={L('r03').start - 0.4} d={1.2} z0={1} z1={1.7} cx={560} cy={960}><V><Mesa t={t} night={0.9} sky="noche" />
    {t > tc - 0.15 && (sp1 < 1 ? <Bacteria t={t} x={560} y={y0} r={r} split={sp1} mood="happy" />
      : [-1, 1].map(k => <Bacteria key={k} t={t} x={560 + k * d * 2} y={960} r={r} split={sp2} seed={k} mood="happy" />))}
  </V></Cam>
    <V><Contador x={540} y={300} n={n} s={0.8} /></V>
    <Tag t={t} t0={td - 0.1} x={540} y={470} txt="×2 CADA 20 MINUTOS" bg={ACID} col={OUT} fs={56} /></>); };

// 10 → 12: el reloj corre y ya son 64
const s04: S = ({t, w}) => { const s0 = L('r04').start - 0.4, k = ease((t - s0) / (w('doce') + 0.3 - s0));
  const n = Math.round(Math.pow(2, 2 + 4 * k));
  return (<><V><Mesa t={t} night={0.9} sky="noche" n={n} t0={s0} dur={w('doce') + 0.3 - s0} reloj={22 + 2 * k} rx={880} ry={760} rs={0.66} />
    <Contador x={540} y={520} n={n} s={0.9} /></V>
    <Tag t={t} t0={w('doce') - 0.1} x={330} y={680} txt="12:00 → 64" bg={AZR} col="#fff" fs={60} /></>); };

// 12 → 6 a. m.: se llena la lechona, 16 millones
const s05: S = ({t, w}) => { const s0 = L('r05').start - 0.4, t1 = w('millones') + 0.2, k = ease((t - s0) / (t1 - s0));
  const n = Math.pow(2, 6 + 18 * k); const dawn = ramp(t, w('seis'), 0.8);
  return (<><Cam t={t} t0={w('millones') - 0.1} d={0.25} z0={1.04} z1={1} cx={540} cy={900} shake={t > w('millones') && t < w('millones') + 0.35 ? 0.6 : 0}><V>
    <Mesa t={t} night={0.9 - 0.45 * dawn} sky={dawn > 0.5 ? 'alba' : 'noche'} n={64 + 156 * k} t0={s0} dur={t1 - s0} reloj={24 + 6 * k} rx={880} ry={760} rs={0.66} />
    <Contador x={540} y={520} n={n} s={0.95} hot={k > 0.95} /></V></Cam>
    <Tag t={t} t0={w('seis') - 0.1} x={330} y={680} txt="6:00 A. M." bg="#ff9a3a" col={OUT} fs={60} />
    <Tag t={t} t0={w('millones') - 0.1} x={540} y={150} txt="+16 MILLONES" bg="#ff4a4a" col="#fff" fs={76} /></>); };

// el tío lo mete al microondas: las bacterias mueren… pero el veneno se queda
const s06: S = ({t, w}) => { const on = ramp(t, w('recalentarlo') - 0.1, 0.2) * (1 - ramp(t, w('mata') + 0.15, 0.15));
  const dead = ramp(t, w('salva') - 0.05, 0.3); const tox = ramp(t, w('veneno') - 0.15, 0.45);
  return (<><V><Comedor t={t} night={0.25} sky="alba" table={false} />
    <rect x={-50} y={1120} width={1180} height={60} fill="#8a4a2a" stroke={OUT} strokeWidth={12} /><rect x={-50} y={1180} width={1180} height={800} fill="#c9734f" />
    {[...Array(6)].map((_, i) => <rect key={i} x={20 + i * 180} y={1230} width={150} height={260} rx={14} fill="#d98a62" stroke={OUT} strokeWidth={8} />)}
    <defs><clipPath id="mw"><rect x={-380} y={-220} width={560} height={440} rx={26} /></clipPath></defs>
    <Micro t={t} x={660} y={900} s={0.64} on={on}><g clipPath="url(#mw)">
      <Plato t={t} x={-100} y={70} s={0.95} spin={on > 0.5 ? 1.6 : 0} />
      <Swarm t={t} cx={-100} cy={70} rx={130} ry={45} n={28} r={20} dead={dead} />
      <Nube t={t} x={-100} y={-40} s={0.8} k={tox} />
    </g></Micro>
    <Fercho t={t} x={225} y={1900} s={0.78} mood={tox > 0.5 ? 'shock' : 'hungry'} look={1} /></V>
    <Tag t={t} t0={w('salva') - 0.1} x={540} y={140} txt="LA BACTERIA MUERE…" bg="#fff" col={OUT} fs={60} />
    <Tag t={t} t0={w('veneno') - 0.1} x={540} y={250} txt="…EL VENENO NO" bg={TOX} col="#fff" fs={70} /></>); };

// la respuesta: 2 horas; en tierra caliente, 1
const s07: S = ({t, w}) => { const two = ramp(t, w('dos') - 0.2, 0.5), hot = ramp(t, w('tierra') - 0.2, 0.4);
  return (<><V><Comedor t={t} sky="dia" win={false} />
    <Lechona x={540} y={1300} s={0.55} />
    <g opacity={two}><Reloj x={hot > 0 ? lerp(540, 290, hot) : 540} y={lerp(640, 600, hot)} h={22 + 2 * two} s={lerp(1.1, 0.78, hot)} arc={[22, 22 + 2 * two + 0.001, '#3fae5f']} /></g>
    <g opacity={hot}><Palmera x={1010} y={1150} s={0.8} t={t} /><Sol t={t} x={720} y={600} s={0.55} v={0.85} /></g></V>
    <Tag t={t} t0={L('r07').start - 0.2} x={540} y={130} txt="LA RESPUESTA" bg="#fff" col={OUT} fs={64} />
    <Tag t={t} t0={w('dos') - 0.1} x={hot > 0 ? lerp(540, 290, hot) : 540} y={lerp(870, 800, hot)} txt="2 HORAS" bg="#3fae5f" col="#fff" fs={lerp(90, 64, hot)} />
    <Tag t={t} t0={w('tierra') - 0.1} x={790} y={800} txt="1 HORA" bg="#ff4a4a" col="#fff" fs={64} />
    <Tag t={t} t0={w('tierra') - 0.1} x={790} y={910} txt="TIERRA CALIENTE" bg={AMA} col={OUT} fs={40} /></>); };

// ¿a qué hora guardaste el tuyo? → vuelve al cuadro 0
const s08: S = ({t, w}) => { const q = w('guardaste') - 0.6, s0 = L('r08').start - 0.4;
  if (t >= q) return (<><Cero t={t - q} />
    <Titulo t={t} t0={q} a="¿A QUÉ HORA" b="LA GUARDASTE?" fa={82} fb={70} /></>);
  const op = ramp(t, s0 + 0.15, 0.5);
  return (<><V><Comedor t={t} night={0.55} fridge={op} sky="alba" table={false} />
    <rect x={-50} y={1500} width={1180} height={500} fill="#6a4a3a" />
    <Nevera t={t} x={330} y={1560} s={0.95} open={op} />
    <g transform="translate(1600,0) scale(-1,1)"><Fercho t={t} x={800} y={1920} s={0.8} mood="ugh" plate look={1} /></g></V>
    <Tag t={t} t0={s0 + 0.2} x={540} y={140} txt="¿A QUÉ HORA" bg="#fff" col={OUT} fs={70} />
    <Tag t={t} t0={w('guardaste') - 0.1} x={540} y={260} txt="GUARDASTE EL TUYO?" bg={AMA} col={OUT} fs={62} /></>); };

export const RECALENTADO: Record<number, Meta> = {
  1: {title: ['¿Cuántas horas puede estar el recalentado afuera de la nevera?', ''], badge: '', audio: 'recalentado_p1.m4a', tl: TL1, grain: 0, vignette: 0.2, noEnd: true, noCut: true, endcard: ['', '', '', ''], capY: 1460,
    keys: ['cuántas', 'horas', 'recalentado', 'nevera', 'número', 'anoche', 'mesa', 'diez', 'bacteria', 'duplicarse', 'veinte', 'minutos', 'doce', 'sesenta', 'cuatro', 'seis', 'mañana',
      'dieciséis', 'millones', 'veneno', 'calor', 'dos', 'tierra', 'caliente', 'una', 'guardaste', 'tuyo', 'dijiste'],
    scenes: {r01: s01, r02: s02, r03: s03, r04: s04, r05: s05, r06: s06, r07: s07, r08: s08}} as Meta,
};
