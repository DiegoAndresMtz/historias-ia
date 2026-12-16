// «3 lugares donde está prohibido entrar» — DATOS DE MIEDO (18-dic). Guion en stories/prohibidos/. Kit nuevo: src/prohibido.tsx.
import React from 'react';
import {Meta, TL, clamp, ramp, ease} from '../kit';
import {Cam, Banner} from '../info';
import {Rank, Tag} from '../deep';
import {Vibora, ViboraAtaca, Letrero, Selva, Maleza, IslaMar, Suelo, Veneno, Sentinel, Flecha, Playa, Sotano, Radiacion, Reloj, PuertaAcero, Corte, Puertas, lerp} from '../prohibido';
import p1 from '../data/prohibidos_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Y = '#ffcf1f';

// cuadro 0: el letrero con las víboras encima; corte a la puerta del último
const p01: S = ({t, w}) => { const u = w('último') - 0.45; if (t < u) return (<Cam t={t} t0={0} d={2.8} z0={1.0} z1={1.14} cx={540} cy={1000}><V><Selva t={t} /><Letrero x={540} y={420} s={1.12} rot={-3} />
    <Vibora t={t} x={860} y={660} s={1.15} rot={-12} len={900} ph={1} /><Vibora t={t} x={170} y={610} s={0.9} rot={196} len={560} ph={2.6} c="#c8963a" /><Vibora t={t} x={820} y={216} s={0.8} rot={10} len={480} ph={4} c="#e0b860" />
    <ViboraAtaca t={t} x={540} y={1030} s={1.35} open={0.85 + 0.15 * Math.sin(t * 6)} /><Maleza t={t} y={1800} /></V></Cam>);
  return (<><Cam t={t} t0={u} d={2.4} z0={1.0} z1={1.15} cy={1000}><V><PuertaAcero t={t} open={ease((t - u - 0.2) / 1.6)} /></V></Cam><Radiacion t={t} a={0.6} /><Reloj s={300 * (1 - clamp((t - w('cinco')) / 1.1))} y={180} /></>); };

// #3 la isla de las serpientes
const p02: S = ({t, w}) => { const a = w('Hasta') - 0.15, b = w('veneno') - 0.2; const n = Math.round(lerp(0, 4000, ease((t - a) / 1.0)) / 10) * 10;
  if (t < a) return (<><Cam t={t} t0={L('p02').start - 0.4} d={2.4} z0={1.0} z1={1.2} cx={600} cy={900}><V><IslaMar t={t} /></V></Cam><Rank t={t} t0={L('p02').start - 0.1} n={3} col={Y} /><Tag t={t} t0={w('Brasil') - 0.1} x={700} y={210} txt="BRASIL" bg="#2e9e4b" col="#ffdf3a" fs={88} /></>);
  if (t < b) return (<><Cam t={t} t0={a} d={1.8} z0={1.15} z1={1.0} cy={1000}><V><Suelo t={t} k={clamp((t - a + 0.25) / 1.15)} /></V></Cam><Tag t={t} t0={a} x={540} y={170} txt={n.toLocaleString('es-CO')} bg={Y} col="#0d0f12" fs={170} /></>);
  return (<><Cam t={t} t0={b} d={2.2} z0={1.0} z1={1.15} cy={1130}><V><Veneno t={t} t0={b + 0.1} /></V></Cam><Tag t={t} t0={w('derrite') - 0.1} x={540} y={300} txt="DERRITE LA CARNE" bg="#b6ff3a" col="#0d0f12" fs={86} /></>); };

// #2 Sentinel del Norte: se muestra la isla, nunca a su gente
const p03: S = ({t, w}) => { const a = w('En') - 0.1, s = w('Sigue') - 0.2; const fl = w('no') - 0.1;
  if (t < a) return (<><Cam t={t} t0={L('p03').start - 0.4} d={4} z0={1.0} z1={1.12} cy={950}><V><Sentinel t={t} ring={ramp(t, w('Norte') - 0.1, 0.3)} boat={clamp((t - w('tribu')) / 1.6)} />
      <Flecha t={t} t0={fl} x={360} y={1420} rot={24} s={0.6} /><Flecha t={t} t0={fl + 0.28} x={230} y={1350} rot={30} s={0.6} /><Flecha t={t} t0={fl + 0.5} x={440} y={1500} rot={18} s={0.6} /></V></Cam><Rank t={t} t0={L('p03').start - 0.1} n={2} col={Y} /><Tag t={t} t0={w('Sentinel') - 0.1} x={690} y={200} txt="SENTINEL" bg="#fff" col="#0d0f12" fs={84} /></>);
  return (<><Cam t={t} t0={a} d={4} z0={1.0} z1={t > s ? 1.3 : 1.12} cx={540} cy={860}><V><Playa t={t} steps={ramp(t, w('hombre') - 0.1, 0.9)} dark={0.25 * ramp(t, s, 0.4)} /><Flecha t={t} t0={w('insistió') + 0.1} x={760} y={1240} rot={22} s={0.8} /><Flecha t={t} t0={w('insistió') + 0.32} x={880} y={1130} rot={14} s={0.7} /></V></Cam>
    <Tag t={t} t0={a} x={540} y={220} txt="2018" bg="#fff" col="#0d0f12" fs={120} />{t > s && <Tag t={t} t0={s + 0.15} x={540} y={420} txt="SIGUE ALLÁ" bg="#c1121f" col="#fff" fs={90} />}</>); };

// #1 la masa del sótano de Chernóbil
const p04: S = ({t, w}) => { const c = w('cinco') - 0.1, d = w('dos') - 0.15; const man = ramp(t, w('ochenta') - 0.2, 1.0);
  return (<><Cam t={t} t0={L('p04').start - 0.4} d={4} z0={1.35} z1={1.0} cy={1150} shake={0}><V><Sotano t={t} man={man} /></V></Cam><Radiacion t={t} a={0.6 + 0.4 * man} />
    {t < c ? <><Rank t={t} t0={L('p04').start - 0.1} n={1} col="#ff7a1a" /><Tag t={t} t0={w('Chernóbil') - 0.15} x={690} y={200} txt="CHERNÓBIL" bg={Y} col="#0d0f12" fs={78} /></>
      : t < d ? <Reloj s={300 * (1 - clamp((t - c) / (d - c - 0.15)))} y={190} fs={260} /> : <Tag t={t} t0={d} x={540} y={210} txt="2 DÍAS DE VIDA" bg="#c1121f" col="#fff" fs={108} />}</>); };
const p05: S = ({t, w}) => (<><V><Corte t={t} k={ease((t - L('p05').start - 0.1) / 1.5)} /></V><Radiacion t={t} a={0.7 * ramp(t, L('p05').start + 0.6, 0.6)} /></>);
const p06: S = ({t, w}) => { const e = w('entrarías') + 0.5; const h = t < w('dólares') ? -1 : Math.floor((t - w('dólares')) / 0.42) % 3; return (<><Cam t={t} t0={L('p06').start} d={4} z0={1.0} z1={1.05} cy={1200}><V><Puertas t={t} hot={h} /></V></Cam>
  <Banner t={t} t0={L('p06').start - 0.1} big="US$ 1.000.000" small={t > w('cuál') - 0.1 ? '¿A CUÁL ENTRARÍAS?' : undefined} y={190} col="#2e9e4b" fs={96} /></>); };

export const PROHIBIDOS: Record<number, Meta> = {
  1: {title: ['', ''], badge: '', audio: 'prohibidos_p1.m4a', tl: TL1, grain: 0.05, vignette: 0.3, noEnd: true, capY: 1400, endcard: ['', '', '', ''],
    keys: ['tres', 'prohibido', 'entrar', 'último', 'cinco', 'minutos', 'matan', 'brasil', 'cuatro', 'mil', 'víboras', 'veneno', 'derrite', 'carne', 'dos', 'sentinel', 'tribu', 'insistió', 'sigue', 'allá', 'uno', 'sótano',
      'chernóbil', 'reactor', 'días', 'vida', 'todavía', 'abajo', 'millón', 'dólares', 'cuál'],
    scenes: {p01, p02, p03, p04, p05, p06}} as Meta,
};
