// «3 animales chiquitos de Colombia que nunca debes tocar» — DATOS DE MIEDO (24-dic). Guion en stories/no_toques/. Kit nuevo: src/chiquitos.tsx.
import React from 'react';
import {Meta, TL, ease, clamp, ramp} from '../kit';
import {Cam, Banner} from '../info';
import {Tag} from '../deep';
import {SEPIA, RED, ORO, Papel, Sello, Nombre, Rama, Oruga, Dedo, Lupa, Tubo, Cronometro, Hoja, Lluvia, Rana, Regla, Hombres, Arana, Brazo, Pared, Cuadro, lerp} from '../chiquitos';
import p1 from '../data/no_toques_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>{children}</svg>;

// cuadro 0 y bucle: el cuadro de la pared de noche con las patas asomando por detrás
const Pegado: React.FC<{t: number; legs: number; twitch?: number; lift?: number}> = ({t, legs, twitch = 0, lift = 0}) => (
  <V><Pared t={t} /><Cuadro t={t} x={500} y={1010} s={1.05} legs={legs} twitch={twitch} lift={lift} /></V>);
const n01: S = ({t, w}) => { const u = w('último'); const tw = t > u - 0.1 && t < u + 0.5 ? 1 : 0;
  return (<><Cam t={t} t0={0} d={4.2} z0={1.0} z1={1.1} cx={620} cy={1000}><Pegado t={t} legs={t > u + 0.5 ? 0.7 : 1} twitch={tw} /></Cam>
    <Banner t={t} t0={-1} big="NO LO TOQUES" small="3 ANIMALES CHIQUITOS DE COLOMBIA" y={150} col={RED} fs={110} /></>); };

// #3 la oruga que parece un peluche: el dedo se acerca
const n02: S = ({t, w}) => { const s0 = L('n02').start, p = w('peluche'); const k = ramp(t, p - 0.5, 0.9);
  return (<><Cam t={t} t0={s0 - 0.4} d={2.8} z0={1.0} z1={1.08} cx={540} cy={1050}><V><Papel t={t} />
    <Rama x={540} y={1180} s={1} rot={-4} /><Oruga t={t} x={480} y={1170} s={1.05} crawl={1} bristle={0} />
    <Dedo x={860} y={1000} k={k} s={0.9} rot={-8} /></V></Cam>
    <Sello t={t} t0={s0 - 0.35} n="#3" x={540} y={330} />
    <Nombre t={t} t0={s0 + 0.3} x={540} y={450} txt="Lonomia sp. — «gusano peludo»" fs={60} />
    {t > p && <Tag t={t} t0={p} x={540} y={590} txt="PARECE UN PELUCHE…" bg="#fff6dd" col={SEPIA} fs={64} />}</>); };

// los pelitos bajo la lupa + la sangre que no cuaja
const n03: S = ({t, w}) => { const s0 = L('n03').start, v = w('veneno'), c = w('coagular'); const back = ramp(t, s0 - 0.3, 0.35);
  return (<><V><Papel t={t} seed={2} />
    <Lupa x={540} y={600} r={290} id="lp1"><g transform="translate(540,600)"><Oruga t={t} x={-40} y={260} s={2.6} crawl={0} bristle={ramp(t, s0, 0.6)} /></g>
      {t > v && [0, 1, 2, 3].map(i => { const k = (t - v - i * 0.25) % 1.2; return k > 0 ? <circle key={i} cx={430 + i * 80} cy={420 + k * 90} r={10} fill="#9fbf3a" stroke={SEPIA} strokeWidth={3} opacity={1 - k / 1.2} /> : null; })}</Lupa>
    <Dedo x={800} y={860} k={1} back={1 - back} s={0.6} rot={-20} />
    <g opacity={ramp(t, c - 0.6, 0.4)}><Tubo t={t} x={360} y={1240} s={0.72} tilt={Math.sin((t - c) * 2.2) * 34} /><Cronometro x={760} y={1220} s={0.85} a={(t - c + 0.6) * 260} /></g></V>
    <Nombre t={t} t0={v - 0.1} x={540} y={905} txt="veneno en las cerdas" fs={58} col={RED} />
    {t > c && <Tag t={t} t0={c} x={540} y={170} txt="LA SANGRE NO COAGULA" bg={RED} col="#fff" fs={66} />}</>); };

// #2 la rana dorada, del tamaño de tu dedo, en la selva del Cauca
const n04: S = ({t, w}) => { const s0 = L('n04').start, r = w('rana'), d = w('dedo'), c = w('Cauca'); const pop = ramp(t, r - 0.15, 0.25);
  const th = Math.max(0, Math.sin(clamp((t - r - 0.35) / 0.5) * Math.PI)) + Math.max(0, Math.sin(clamp((t - c - 0.2) / 0.5) * Math.PI));
  return (<><Cam t={t} t0={s0 - 0.4} d={4} z0={1.0} z1={1.12} cx={540} cy={1150}><V><Papel t={t} seed={3} />
    <Hoja x={-60} y={1350} s={1.7} rot={-8} /><Hoja x={1140} y={1000} s={1.0} rot={200} fill="#cdb77f" /><Hoja x={-120} y={600} s={0.9} rot={-30} fill="#cdb77f" />
    <g transform={`translate(0,${(1 - pop) * 60})`} opacity={pop}><Rana t={t} x={430} y={1290} s={0.92 * (0.7 + 0.3 * pop)} throat={th} glow={pop} blink={Math.abs(t - (r + 1.6)) < 0.08 ? 1 : 0} /></g>
    {t > d - 0.4 && <g opacity={ramp(t, d - 0.4, 0.3)}><Dedo x={700} y={1240} k={ramp(t, d - 0.45, 0.4)} s={0.62} rot={0} /><Regla x={250} y={1360} cm={6} px={62} /></g>}
    <Lluvia t={t} o={0.45} /></V></Cam>
    <Sello t={t} t0={s0 - 0.35} n="#2" x={540} y={330} />
    <Nombre t={t} t0={r} x={540} y={520} txt="Phyllobates terribilis" fs={66} />
    {t > d && t < c - 0.1 && <Tag t={t} t0={d} x={540} y={640} txt="2,5 A 5 CM" bg="#fff6dd" col={SEPIA} fs={60} />}
    {t > c - 0.1 && <Tag t={t} t0={c - 0.1} x={540} y={640} txt="SELVA DEL CAUCA · PACÍFICO" bg={ORO} col={SEPIA} fs={56} />}</>); };

// veneno para matar a diez hombres: se apagan uno por uno
const n05: S = ({t, w}) => { const s0 = L('n05').start, m = w('matar'), h = w('hombres') + 0.5; const off = (i: number) => ramp(t, lerp(m, h, i / 9), 0.18);
  const n = Math.round(clamp((t - m) / (h - m)) * 10);
  return (<><V><Papel t={t} seed={4} /><Hombres t={t} off={off} x={540} y={1010} s={0.95} />
    <Rana t={t} x={540} y={480} s={0.45} glow={0.8} throat={Math.max(0, Math.sin(clamp((t - s0 + 0.2) / 0.5) * Math.PI))} /></V>
    <div style={{position: 'absolute', top: 500, width: 1080, textAlign: 'center', fontFamily: 'Montserrat', fontWeight: 900, fontSize: 140, color: RED, opacity: ramp(t, m - 0.2, 0.2),
      transform: `rotate(-4deg) scale(${1 + 0.15 * Math.exp(-((t - m) % 0.2) * 20)})`}}>× {Math.max(1, n)}</div>
    <Tag t={t} t0={s0 - 0.3} x={540} y={170} txt="UNA SOLA RANA" bg="#fff6dd" col={SEPIA} fs={66} /></>); };

// #1 la araña café, chiquita, que sale de noche: cruza la hoja y la hoja se vuelve noche
const n06: S = ({t, w}) => { const s0 = L('n06').start, a = w('araña'), nc = w('noche'); const k = clamp((t - a + 0.3) / 1.7); const x = lerp(-250, 560, ease(k)); const walk = k > 0 && k < 1 ? 1 : 0;
  const night = ramp(t, nc - 0.3, 0.5);
  return (<><Cam t={t} t0={s0 - 0.4} d={3} z0={1.0} z1={1.1} cx={540} cy={1100}><V><Papel t={t} seed={5} night={night} />
    {night > 0 && <circle cx={860} cy={420} r={70} fill="#dfe6f5" opacity={night * 0.9} />}
    <Arana t={t} x={x} y={1150} s={1.15} rot={90} walk={walk} /></V></Cam>
    <Sello t={t} t0={s0 - 0.35} n="#1" x={540} y={330} />
    <Nombre t={t} t0={a} x={540} y={450} txt="Loxosceles — «araña de rincón»" fs={58} col={night > 0.5 ? '#efe3c6' : SEPIA} />
    {t > nc - 0.2 && <Tag t={t} t0={nc - 0.2} x={540} y={590} txt="SALE DE NOCHE" bg="#efe3c6" col={SEPIA} fs={64} />}</>); };

// su mordida puede matar la piel (mancha que se extiende) → vive en las casas: sube por la pared y se mete detrás del cuadro
const n07: S = ({t, w}) => { const s0 = L('n07').start, mt = w('matar'), y = w('Y') - 0.25, ri = w('rincones'), cu = w('cuadros');
  if (t < y) return (<><Cam t={t} t0={s0 - 0.4} d={2.2} z0={1.0} z1={1.12} cx={540} cy={1000}><V><Papel t={t} seed={6} night={0.15} /><Brazo t={t} x={540} y={1000} s={1.05} patch={ramp(t, mt - 0.2, 1.1)} /></V></Cam>
    {t > mt - 0.1 && <Tag t={t} t0={mt - 0.1} x={540} y={420} txt="LA PIEL SE MUERE (NECROSIS)" bg="#fff6dd" col={SEPIA} fs={56} />}</>);
  // trayectoria: entra por abajo a la derecha, sube por el rincón y se mete por el borde del cuadro
  const k1 = clamp((t - y) / (cu - y + 0.1)); const ax = k1 < 0.5 ? lerp(1000, 960, k1 * 2) : lerp(960, 790, (k1 - 0.5) * 2), ay = k1 < 0.5 ? lerp(1900, 1250, k1 * 2) : lerp(1250, 1100, (k1 - 0.5) * 2);
  const hide = ramp(t, cu, 0.35);
  return (<><Cam t={t} t0={y} d={3.5} z0={1.0} z1={1.06} cx={700} cy={1100}><V><Pared t={t} /><Cuadro t={t} x={500} y={1010} s={1.05} legs={hide} />
    {hide < 1 && <g opacity={1 - hide}><Arana t={t} x={ax} y={ay} s={0.5} rot={k1 < 0.5 ? 0 : -60} walk={k1 < 1 ? 1 : 0} col="#b0703f" /></g>}</V></Cam>
    <Tag t={t} t0={w('vive') - 0.1} x={540} y={170} txt="VIVE EN CASAS DE COLOMBIA" bg="#efe3c6" col={SEPIA} fs={58} />
    {t > ri - 0.1 && <Tag t={t} t0={ri - 0.1} x={540} y={290} txt="RINCONES · DETRÁS DE LOS CUADROS" bg={RED} col="#fff" fs={46} />}</>); };

// final: el cuadro de tu cuarto, con las patas asomando (igual al cuadro 0)
const n08: S = ({t, w}) => { const s0 = L('n08').start, d = w('detrás'), c = w('Comenta'); const lift = Math.max(0, Math.sin(clamp((t - d) / 1.2) * Math.PI)) * 0.25;
  return (<><Cam t={t} t0={s0 - 0.4} d={3.5} z0={1.1} z1={1.0} cx={620} cy={1000}><Pegado t={t} legs={ramp(t, s0 - 0.3, 0.6)} lift={lift} twitch={Math.abs(t - c) < 0.3 ? 1 : 0} /></Cam>
    <Banner t={t} t0={s0 - 0.2} big="¿YA MIRASTE" small="DETRÁS DEL CUADRO DE TU CUARTO?" y={150} col={RED} fs={110} />
    {t > c - 0.1 && <Tag t={t} t0={c - 0.1} x={540} y={1560} txt="COMENTA SI TE ATREVES 👇" bg="#efe3c6" col={SEPIA} fs={58} />}</>); };

export const NO_TOQUES: Record<number, Meta> = {
  1: {title: ['3 animales chiquitos que nunca debes tocar', ''], badge: '', audio: 'no_toques_p1.m4a', tl: TL1, grain: 0.06, vignette: 0.35, noEnd: true, endcard: ['', '', '', ''],
    capY: 1460,
    keys: ['toques', 'tres', 'último', 'casa', 'oruga', 'peluche', 'pelitos', 'veneno', 'coagular', 'sangre', 'dos', 'rana', 'dorada', 'dedo', 'cauca', 'diez', 'hombres', 'uno', 'araña', 'noche', 'mordida', 'piel', 'casas', 'colombia', 'rincones', 'cuadros', 'cuadro', 'cuarto'],
    scenes: {n01, n02, n03, n04, n05, n06, n07, n08}} as Meta,
};
void ORO; void ease;
