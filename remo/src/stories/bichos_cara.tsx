// «3 cosas que viven en tu cama y en tu cara» — DATOS DE MIEDO (16-dic). Guion en stories/bichos_cara/. Kit nuevo: src/micro.tsx.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Meta, TL, clamp, ramp, ease} from '../kit';
import {Cam, Banner} from '../info';
import {Rank, Tag} from '../deep';
import {Bed, Valentina, Lens, SkinTex, DustMite, Demodex, Bacteria, BodyOutline, PoreCut} from '../micro';
import p1 from '../data/bichos_cara_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const lerp = (a: number, b: number, k: number) => a + (b - a) * clamp(k);
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>{children}</svg>;
const PORES: [number, number][] = [[-160, -120], [120, -60], [-40, 150], [210, 170], [-230, 90], [60, -230]];

// la cara dormida con la lupa sobre la mejilla, donde camina un Demodex
const Face: React.FC<{t: number; eyes?: number; n?: number}> = ({t, eyes = 0, n = 1}) => (<V><Bed t={t} />
  <Valentina t={t} x={500} y={1010} s={1.25} eyes={eyes} />
  <Lens x={760} y={1300} r={230} id="lf" a={1}>
    <SkinTex pores={PORES} />
    {[...Array(n)].map((_, i) => { const p = ((t * 0.06 + 0.42 + i * 0.37) % 1); return <Demodex key={i} t={t} i={i} x={lerp(-200, 220, p) + i * 40 - 40} y={lerp(200, -170, p) - i * 60 + 40} s={0.95} a={50} />; })}
  </Lens></V>);
const d01: S = ({t}) => (<><Cam t={t} t0={0} d={3.6} z0={1.12} z1={1.0} cx={760} cy={1300}><Face t={t} /></Cam>
  <Banner t={t} t0={-1} big="ALGO CAMINARÁ" small="POR TU CARA ESTA NOCHE" y={230} col="#7b4bd6" /></>);

// #3 ácaros del polvo en la almohada
const d02: S = ({t, w}) => { const t0 = L('d02').start, z = ramp(t, w('piel') - 0.3, 0.8);
  return (<><AbsoluteFill style={{opacity: 1 - z}}><Cam t={t} t0={t0} d={2} z0={1} z1={1.6} cx={300} cy={850}><V><Bed t={t} />
    <Valentina t={t} x={560} y={1010} s={1.25} /></V></Cam></AbsoluteFill>
    {z > 0 && <AbsoluteFill style={{opacity: z}}><V><rect width={1080} height={1920} fill="#1b2a1e" />
      <Lens x={540} y={1250} r={430} id="l2" a={1} tint="#d8d0e8">
        {[...Array(26)].map((_, i) => <path key={i} d={`M${-420 + (i * 173) % 840} ${-420 + (i * 251) % 840} l${30 + (i % 4) * 14} ${-12 + (i % 3) * 10} l${10} ${30} l${-36} ${12} Z`} fill="#f3e9d6" stroke="#c2b59a" strokeWidth={3} />)}
        {[...Array(Math.round(lerp(3, 9, ramp(t, w('millón') - 0.3, 0.8))))].map((_, i) => { const p = (t * 0.08 + i * 0.29) % 1;
          return <DustMite key={i} t={t} i={i} x={-380 + ((i * 197) % 760) + Math.sin(t + i) * 20} y={lerp(380, -380, (p + i * 0.13) % 1)} s={0.9 - (i % 3) * 0.15} a={(i % 2 ? 1 : -1) * 15} />; })}
      </Lens></V></AbsoluteFill>}
    <Rank t={t} t0={w('tres') - 0.1} n={3} col="#ffd23f" />
    <Tag t={t} t0={w('piel') - 0.1} x={540} y={430} txt="1,5 g DE PIEL AL DÍA" bg="#ffd23f" col="#05080f" fs={54} />
    <Tag t={t} t0={w('millón') - 0.1} x={540} y={540} txt="= COMIDA PARA 1.000.000" col="#fff" fs={56} /></>);
};

// #2 casi tantas bacterias como células
const d03: S = ({t, w}) => { const t0 = L('d03').start, f = ramp(t, w('bacterias') - 0.4, 1.2);
  return (<><Cam t={t} t0={t0} d={3.6} z0={1.0} z1={1.06} cy={1250}><V><rect width={1080} height={1920} fill="#0e1430" />
    {[...Array(30)].map((_, i) => <circle key={i} cx={(i * 337) % 1080} cy={(i * 613) % 1920} r={2} fill="#9fb0ff" opacity={0.4} />)}
    <BodyOutline x={540} y={1250} s={1.05} id="bo">
      <Bacteria t={t} n={Math.round(260 * f)} w={420} h={940} x={-210} y={-440} />
    </BodyOutline></V></Cam>
    <Rank t={t} t0={w('dos') - 0.1} n={2} col="#7ee081" />
    <Tag t={t} t0={w('bacterias') - 0.1} x={540} y={420} txt="BACTERIAS ≈ 38 BILLONES" bg="#7ee081" col="#05080f" fs={50} />
    <Tag t={t} t0={w('células') - 0.1} x={540} y={530} txt="CÉLULAS TUYAS ≈ 30 BILLONES" bg="#ffffff" col="#05080f" fs={50} /></>);
};

// #1 el corte del poro: Demodex cabeza abajo dentro del folículo
const d04: S = ({t, w}) => { const t0 = L('d04').start, z = ramp(t, w('poros') - 0.5, 0.7);
  return (<><AbsoluteFill style={{opacity: 1 - z}}><Cam t={t} t0={t0} d={1.6} z0={1.0} z1={2.2} cx={760} cy={1300}><Face t={t} n={0} /></Cam></AbsoluteFill>
    {z > 0 && <AbsoluteFill style={{opacity: z}}><Cam t={t} t0={w('poros')} d={4} z0={1.0} z1={1.12} cy={1000}><V><PoreCut t={t}>
      {[0, 1, 2].map(i => <Demodex key={i} t={t} i={i} x={505 + i * 36} y={780 + i * 150} s={0.9} a={180 + (i - 1) * 6} wig={1} />)}
    </PoreCut></V></Cam></AbsoluteFill>}
    <Rank t={t} t0={w('uno') - 0.1} n={1} col="#ff6b6b" />
    <Tag t={t} t0={w('bichos') - 0.1} x={540} y={430} txt="DEMODEX · 0,3 mm" bg="#ff6b6b" col="#05080f" fs={56} />
    <Tag t={t} t0={w('ocho') - 0.1} x={540} y={1650} txt="8 PATAS" col="#ffd23f" fs={70} />
    <Tag t={t} t0={w('Casi') - 0.1} x={540} y={1760} txt="CASI TODOS LOS ADULTOS" col="#fff" fs={56} /></>);
};

// de día escondidos; de noche salen de los poros y caminan por la piel
const d05: S = ({t, w}) => { const nt = w('noche'), so = w('sobre'), ca = w('cara'); const out = ramp(t, nt + 0.2, 1.0); const dark = ramp(t, nt - 0.2, 0.4);
  const back = ramp(t, ca - 0.1, 0.6);
  const mites = [[-200, 70, 30], [130, 130, -40], [-40, 340, 70], [220, 370, -120]].map(([px, py, a], i) => {
    const wk = clamp((t - nt - 0.6 - i * 0.2) / 3); const mx = px + Math.sin((a as number) * Math.PI / 180) * 300 * wk, my = py - Math.cos((a as number) * Math.PI / 180) * 300 * wk;
    return <Demodex key={i} t={t} i={i} x={mx} y={my} s={lerp(0.8, 1.3, out)} a={a as number} wig={out} />; });
  return (<><AbsoluteFill style={{opacity: 1 - back}}><Cam t={t} t0={L('d05').start} d={3.5} z0={1.0} z1={1.1} cy={1150}><V>
    <g transform="translate(540,960)"><SkinTex w={1400} h={2300} pores={[[-200, 70], [130, 130], [-40, 340], [220, 370], [-300, 610], [300, -230], [0, -70]]} col={dark > 0.5 ? '#9e6f62' : '#e2a88a'} />
      {out < 0.05 ? [[-200, 70], [130, 130], [-40, 340], [220, 370]].map(([px, py], i) => <path key={i} d={`M${px - 4} ${py} q${Math.sin(t * 6 + i) * 8} -30 0 -46`} stroke="#f0c98a" strokeWidth={9} strokeLinecap="round" fill="none" />) : mites}</g>
    <rect width={1080} height={1920} fill="#0a0f2a" opacity={0.45 * dark} />
  </V></Cam></AbsoluteFill>
    {back > 0 && <AbsoluteFill style={{opacity: back}}><Cam t={t} t0={ca - 0.1} d={0.8} z0={1.6} z1={1.0} cx={760} cy={1300}><Face t={t} n={3} /></Cam></AbsoluteFill>}
    <Tag t={t} t0={w('día') - 0.1} x={540} y={430} txt="☀ DE DÍA: ESCONDIDOS" bg="#ffd23f" col="#05080f" fs={52} />
    <Tag t={t} t0={nt - 0.1} x={540} y={540} txt="DE NOCHE: SALEN" bg="#3b2a7a" col="#fff" fs={56} /></>);
};

// remate: Valentina abre los ojos; siguen ahí
const d06: S = ({t, w}) => (<><Cam t={t} t0={L('d06').start} d={4} z0={1.0} z1={1.08} cx={500} cy={1000}><Face t={t} n={3} eyes={ramp(t, w('ahí') - 0.2, 0.5)} /></Cam>
  <Banner t={t} t0={w('ahora') - 0.1} big="SIGUEN AHÍ" small={t > w('asco') - 0.2 ? '¿CUÁL TE DIO MÁS ASCO?' : undefined} y={230} col="#c1121f" />
  <Tag t={t} t0={w('Comenta') - 0.1} x={540} y={1720} txt="COMENTA: 3, 2 o 1" bg="#ffd23f" col="#05080f" fs={60} /></>);

export const BICHOS_CARA: Record<number, Meta> = {
  1: {title: ['3 cosas que viven en tu cama y en tu cara', ''], badge: '', audio: 'bichos_cara_p1.m4a', tl: TL1, grain: 0.06, vignette: 0.35, noEnd: true, capY: 720,
    endcard: ['', '', '', ''],
    keys: ['noche', 'cara', 'duermes', 'tres', 'piel', 'muerta', 'millón', 'ácaros', 'dos', 'bacterias', 'células', 'uno', 'poros', 'ocho', 'patas', 'adultos',
      'día', 'esconden', 'aparearse', 'ahora', 'mismo', 'ahí', 'asco', 'comenta', 'número'],
    scenes: {d01, d02, d03, d04, d05, d06}} as Meta,
};
