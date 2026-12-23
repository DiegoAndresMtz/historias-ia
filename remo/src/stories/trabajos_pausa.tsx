// «Pausa el video: ese es tu trabajo esta noche» — DATOS DE MIEDO (25-dic). Guion en stories/trabajos_pausa/. Kit nuevo: src/pausa.tsx.
import React from 'react';
import {Meta, TL, ramp, ease} from '../kit';
import {Cam, Banner} from '../info';
import {Tag} from '../deep';
import {OUT, INK, STAMP, SALMON, PALE, CELESTE, Escritorio, Ficha, Baraja, Comedor, Mesa, Plato, Probadora, Drenaje, Burbujas, Buzo, ManoTurbia, Granja, Lona, Moscas, Cerca, Investigadora, Formulario, Pila, lerp} from '../pausa';
import p1 from '../data/trabajos_pausa_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>{children}</svg>;
const SHUF_END = 4.2;   // las cartas barajan desde el cuadro 0 hasta aquí (≈4 por segundo)

// cuadro 0 y bucle: el escritorio con las 3 fichas barajando
const Mesa0: React.FC<{t: number; on?: boolean}> = ({t, on = true}) => (<V><Escritorio t={t} /><Baraja t={on ? t : SHUF_END} rate={4} x={540} y={960} s={0.98} on /></V>);
const Pausa0: React.FC<{t: number; t0: number}> = ({t, t0}) => <Banner t={t} t0={t0} big="PAUSA EL VIDEO" small="ESE ES TU TRABAJO ESTA NOCHE" y={120} col={STAMP} fs={104} />;
const s01: S = ({t}) => (<><Mesa0 t={Math.min(t, SHUF_END)} /><Pausa0 t={t} t0={-1} /></>);

// encabezado de cada dato: la ficha chiquita arriba a la izquierda + «SI TE SALIÓ…»
const Head: React.FC<{t: number; t0: number; kind: number; txt: string; bg: string}> = ({t, t0, kind, txt, bg}) => {
  const a = ramp(t, t0, 0.3);
  return (<><svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible', opacity: a}}>
    <Ficha x={150} y={lerp(-200, 215, a)} s={0.27} rot={-7} kind={kind} stamp={false} /></svg>
    <Tag t={t} t0={t0 + 0.1} x={640} y={150} txt={txt} bg={bg} col={OUT} fs={60} /></>);
};

// #3 el plato: la probadora prueba la comida
const s02: S = ({t, w}) => { const s0 = L('t02').start - 0.4; const up = ramp(t, w('comida') - 0.35, 0.55) * (1 - ramp(t, w('veneno') + 0.5, 0.5));
  const chew = ramp(t, w('Hitler') - 0.1, 0.2) * (1 - ramp(t, w('veneno') - 0.05, 0.15)); const gulp = (t - w('veneno')) / 0.5; const fear = ramp(t, w('veneno') - 0.1, 0.3);
  return (<><Cam t={t} t0={s0} d={3.8} z0={1.0} z1={1.07} cx={540} cy={900}><V><Comedor t={t} tick={1} />
    <Probadora t={t} x={190} y={840} s={0.55} hair="#c9a050" dress="#7a8590" look={Math.sin(t * 1.3)} chew={0.6} />
    <Probadora t={t + 1.3} x={890} y={840} s={0.55} hair="#2a1a12" dress="#66727e" look={-0.8} />
    <Probadora t={t} x={540} y={770} s={1.0} lift={up} chew={chew} look={0.8 * Math.sin(t * 2.1)} gulp={gulp > 0 && gulp < 1 ? gulp : 0} fear={fear} />
    <Mesa y={1120} /><Plato t={t} x={190} y={1170} s={0.42} /><Plato t={t} x={890} y={1170} s={0.42} />
    <Plato t={t} x={540} y={1260} s={1.15} skull={ramp(t, w('veneno') - 0.1, 0.3)} food={1 - 0.25 * up} /></V></Cam>
    <Head t={t} t0={s0 + 0.05} kind={0} txt="SI TE SALIÓ EL PLATO…" bg={SALMON} />
    <Tag t={t} t0={s0 + 0.5} x={640} y={270} txt="ALEMANIA · 1943" bg="#fff" col={OUT} fs={48} />
    {t > w('Hitler') - 0.1 && <Tag t={t} t0={w('Hitler') - 0.1} x={540} y={400} txt="ERAN 15 MUCHACHAS" bg="#5d6670" col="#fff" fs={56} />}
    {t > w('veneno') - 0.1 && <Tag t={t} t0={w('veneno') - 0.1} x={540} y={520} txt="¿TENDRÁ VENENO?" bg={STAMP} col="#fff" fs={64} />}</>); };

// #2 el casco: el buzo baja al agua negra, la luz se apaga y la mano toca algo
const s03: S = ({t, w}) => { const s0 = L('t03').start - 0.4; const by = lerp(720, 930, (t - s0) / 3.6); const off = ramp(t, w('No') - 0.1, 0.5);
  const reach = ramp(t, w('veces') - 0.2, 0.6); const touch = ramp(t, w('tocas') - 0.2, 0.35);
  return (<><Cam t={t} t0={w('tocas') - 0.3} d={1.2} z0={1.0} z1={1.18} cx={820} cy={1080} shake={t > w('cuerpo') && t < w('cuerpo') + 0.3 ? 0.5 : 0}><V>
    <Drenaje t={t} level={620} dark={off * 0.9} />
    <Burbujas t={t} x={470} y={by - 120} n={9} />
    <Buzo t={t} x={420} y={by} s={0.85} reach={reach} beam={lerp(1, 0.12, off)} />
    <ManoTurbia t={t} x={880} y={1130} k={touch} s={0.9} />
    {off > 0 && <rect x={-200} y={620} width={1480} height={1500} fill="#000" opacity={0.35 * off * (1 - 0.6 * touch)} />}</V></Cam>
    <Head t={t} t0={s0 + 0.05} kind={1} txt="SI TE SALIÓ EL CASCO…" bg={PALE} />
    <Tag t={t} t0={s0 + 0.6} x={640} y={270} txt="CIUDAD DE MÉXICO" bg="#fff" col={OUT} fs={48} />
    {t > w('No') - 0.1 && <Tag t={t} t0={w('No') - 0.1} x={540} y={400} txt="A 10 CM YA NO VES NADA" bg="#2b2a18" col="#ffe27a" fs={58} />}</>); };

// #1 la libreta: la granja de Tennessee detrás del alambre de púas
const s04: S = ({t, w}) => { const s0 = L('t04').start - 0.4; const pan = lerp(0, 240, (t - s0) / 6.6); const wr = ramp(t, w('pudren') - 0.5, 1.0);
  return (<><Cam t={t} t0={w('cuerpos') - 0.2} d={3} z0={1.0} z1={1.06} cx={600} cy={1050}><V><Granja t={t} pan={pan} />
    <Lona x={60 - pan * 0.7} y={960} s={0.5} c="#d9682a" /><Moscas t={t} x={60 - pan * 0.7} y={950} n={4} r={60} />
    <Lona x={720 - pan * 0.75} y={990} s={0.65} /><Moscas t={t + 3} x={720 - pan * 0.75} y={975} n={5} r={80} />
    <Lona x={330 - pan * 0.8} y={1110} s={0.95} c="#ef7d30" /><Moscas t={t + 5} x={330 - pan * 0.8} y={1090} n={8} r={120} />
    <Lona x={1180 - pan * 0.8} y={1130} s={0.9} c="#e06a26" /><Moscas t={t + 7} x={1180 - pan * 0.8} y={1110} n={7} r={110} />
    <Investigadora t={t} x={860 - pan * 0.8} y={1010} s={0.72} write={wr} />
    <Cerca t={t} y={1330} pan={pan * 1.4} /></V></Cam>
    <Head t={t} t0={s0 + 0.05} kind={2} txt="SI TE SALIÓ LA LIBRETA…" bg={CELESTE} />
    <Tag t={t} t0={s0 + 0.6} x={640} y={270} txt="TENNESSEE · EE. UU." bg="#fff" col={OUT} fs={48} />
    {t > w('granja') - 0.1 && <Tag t={t} t0={w('granja') - 0.1} x={540} y={400} txt="LA «GRANJA DE CUERPOS»" bg="#e8732a" col={OUT} fs={60} />}
    {t > w('pudren') && <Tag t={t} t0={w('pudren')} x={540} y={520} txt="ASÍ RESUELVEN CRÍMENES" bg="#5c6b4f" col="#fff" fs={56} />}</>); };

// cada año, hasta 50 formularios «DONO MI CUERPO» caen en la pila; el último lleva el sello LA GRANJA
const s05: S = ({t, w}) => { const a = w('hasta') - 0.1, b = w('personas') + 0.6; const n = lerp(0, 50, ease((t - a) / (b - a)));
  const top = ramp(t, w('cuerpo') - 0.3, 0.35);
  return (<><Cam t={t} t0={w('terminar') - 0.3} d={1.2} z0={1.0} z1={1.1} cx={540} cy={1040}><V><Escritorio t={t} />
    <Pila t={t} n={n} x={540} y={1120} />
    {top > 0 && <Formulario x={540} y={lerp(300, 1030, top)} s={1.02} rot={lerp(25, -3, top)} name={ramp(t, w('cuerpo'), 0.5)} stamp={ramp(t, w('ahí') - 0.05, 0.12)} />}</V></Cam>
    {t > w('año') - 0.2 && <Tag t={t} t0={w('año') - 0.2} x={540} y={170} txt="CADA AÑO" bg="#fff" col={OUT} fs={64} />}
    {t > a && <Tag t={t} t0={a} x={540} y={300} txt={n < 49.5 ? `${Math.round(n)} PERSONAS` : 'HASTA 50 PERSONAS'} bg={STAMP} col="#fff" fs={84} />}
    {t > w('donan') - 0.1 && <Tag t={t} t0={w('donan') - 0.1} x={540} y={450} txt="DONAN SU CUERPO" bg="#efe9d8" col={INK} fs={60} />}</>); };

// ¿cuál te salió? → vuelve al principio y pausa otra vez (termina igual que el cuadro 0)
const s06: S = ({t, w}) => { const s0 = L('t06').start - 0.4; const lp = w('pausa') + 0.35;
  const tt = t < lp ? t : t - lp;   // la baraja vuelve a arrancar igual que en el cuadro 0
  return (<><V><Escritorio t={t} /><Baraja t={t < lp ? t : tt} rate={4} x={540} y={960} s={0.98} /></V>
    {t < w('Vuelve') - 0.1 && <Banner t={t} t0={s0 + 0.1} big="¿CUÁL TE SALIÓ?" small={t > w('¿No') - 0.1 ? '¿NO TE GUSTÓ?' : ''} y={120} col={INK} fs={96} />}
    {t >= w('Vuelve') - 0.1 && t < lp && <Banner t={t} t0={w('Vuelve') - 0.1} big="VUELVE AL PRINCIPIO" small="Y PAUSA OTRA VEZ" y={120} col={STAMP} fs={84} />}
    {t >= lp && <Pausa0 t={t} t0={lp - 1} />}</>); };

export const TRABAJOS_PAUSA: Record<number, Meta> = {
  1: {title: ['Pausa el video: ese es tu trabajo', ''], badge: '', audio: 'trabajos_pausa_p1.m4a', tl: TL1, grain: 0.06, vignette: 0.3, noEnd: true, endcard: ['', '', '', ''], capY: 1460,
    keys: ['pausa', 'video', 'carta', 'trabajo', 'noche', 'plato', 'comida', 'hitler', 'veneno', 'casco', 'aguas', 'negras', 'méxico', 'nada', 'cuerpo',
      'libreta', 'granja', 'tennessee', 'cuerpos', 'pudren', 'año', 'cincuenta', 'personas', 'donan', 'ahí'],
    scenes: {t01: s01, t02: s02, t03: s03, t04: s04, t05: s05, t06: s06}} as Meta,
};
