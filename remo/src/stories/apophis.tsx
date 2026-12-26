// «Viernes 13: la roca del dios del caos» — DATOS DE MIEDO, 28-dic (reemplaza a «El Sol se apagó»).
// TODO el fondo es 3D de Blender a pantalla completa (engine/blender/apophis.py → public/apophis3d/fNNNN.jpg); aquí van textos, medidores y siluetas 2D.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {Meta, TL, ramp, ease, Flash} from '../kit';
import {Tag} from '../deep';
import p1 from '../data/apophis_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const NF = Math.round((p1 as any).END * 30);
const F = 'Montserrat', GOLD = '#ffcf3f', RED = '#e0312b', GREEN = '#2fbf71', INK = '#14141a';
const hit = (t: number, ts: number[], k = 7) => ts.reduce((a, h) => a + (t >= h ? Math.exp(-(t - h) * k) : 0), 0);
// fondo 3D con golpes de zoom y temblor
const Fondo: React.FC<{t: number; punch?: number[]; shake?: number[]}> = ({t, punch = [], shake = []}) => {
  const fr = Math.min(NF, Math.max(1, Math.round(t * 30) + 1)), p = hit(t, punch), q = hit(t, shake, 5) * 24;
  return (<div style={{position: 'absolute', inset: 0, overflow: 'hidden', background: '#000'}}>
    <Img src={staticFile(`apophis3d/f${String(fr).padStart(4, '0')}.jpg`)} style={{width: 1080, height: 1920, transform: `translate(${Math.sin(t * 91) * q}px,${Math.cos(t * 77) * q}px) scale(${1.02 + 0.07 * p})`}} />
  </div>); };
const Txt: React.FC<{t: number; t0: number; y: number; txt: string; fs?: number; col?: string}> = ({t, t0, y, txt, fs = 120, col = '#fff'}) => {
  const k = ease(ramp(t, t0 - 0.08, 0.18)); if (k <= 0) return null;
  return <div style={{position: 'absolute', top: y, width: 1080, textAlign: 'center', fontFamily: F, fontWeight: 900, fontSize: fs, color: col, transform: `scale(${0.6 + 0.4 * k + 0.25 * Math.exp(-(t - t0) * 6)})`, opacity: k,
    WebkitTextStroke: `${Math.round(fs / 9)}px #0b0b14`, paintOrder: 'stroke fill', letterSpacing: -2, lineHeight: 1}}>{txt}</div>; };
const Viñeta: React.FC<{col: string; a: number}> = ({col, a}) => <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at center, transparent 45%, ${col} 100%)`, opacity: a}} />;

// 1: la roca y la Tierra · comparación con la Torre Eiffel
const s01: S = ({t, w}) => { const e = w('Eiffel'), bk = ease(ramp(t, e - 0.1, 0.5)), off = 1 - ramp(t, w('telescopio.') - 0.3, 0.3);
  return (<><Fondo t={t} punch={[w('viernes'), e, w('telescopio.')]} />
    <Txt t={t} t0={w('viernes')} y={150} txt="VIERNES 13" fs={130} col={GOLD} />
    {bk > 0 && off > 0 && <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: off}}>
      {[['APOPHIS', 375, 330, '#c9b8a6'], ['TORRE EIFFEL', 330, 650, '#9fb4d6']].map(([n, h, x, c], i) => { const H = (h as number) * 1.6 * bk;
        return (<g key={i}><rect x={(x as number) - 60} y={1260 - H} width={120} height={H} rx={12} fill={c as string} stroke={INK} strokeWidth={8} />
          <text x={x as number} y={1250 - H - 20} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={54} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke">{`${h} m`}</text>
          <text x={x as number} y={1320} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={38} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">{n as string}</text></g>); })}
    </svg>}
    <Tag t={t} t0={w('telescopio.') - 0.05} x={540} y={330} txt="SE VA A VER SIN TELESCOPIO" bg="#fff" col={INK} fs={50} /></>); };
// 2: «dios del caos» · 2004 · 2,7 %
const s02: S = ({t, w}) => { const c = w('chocarnos.'), pc = ease(ramp(t, w('tres') - 0.1, 1.0));
  return (<><Fondo t={t} punch={[w('Apophis,'), w('caos.'), c]} shake={[c]} />
    <Txt t={t} t0={w('Apophis,')} y={150} txt="APOPHIS" fs={140} col="#fff" />
    <Tag t={t} t0={w('caos.') - 0.1} x={540} y={330} txt="EL DIOS EGIPCIO DEL CAOS" bg={RED} col="#fff" fs={50} />
    <Tag t={t} t0={w('2004') - 0.1} x={540} y={1180} txt="EN 2004…" bg="#fff" col={INK} fs={56} />
    {pc > 0 && <div style={{position: 'absolute', top: 1270, width: 1080, textAlign: 'center', fontFamily: F, fontWeight: 900, fontSize: 170, color: RED, WebkitTextStroke: '16px #0b0b14', paintOrder: 'stroke fill'}}>{(2.7 * pc).toFixed(1).replace('.', ',')} %</div>}
    <Tag t={t} t0={c - 0.05} x={540} y={1490} txt="DE CHOCAR CONTRA LA TIERRA" bg={RED} col="#fff" fs={44} />
    <Flash t={t} at={c} col="255,40,30" d={0.4} /></>); };
// 3: la alarma · medidor de peligro al máximo
const s03: S = ({t, w}) => { const t0 = L('a03').start, k = ease(ramp(t, t0, 1.2)), ang = -90 + 180 * k + Math.sin(t * 40) * 3 * k;
  return (<><Fondo t={t} punch={[t0, w('asustado')]} shake={[w('asustado')]} />
    <Viñeta col="rgba(255,0,0,0.9)" a={0.35 + 0.25 * Math.sin(t * 9)} />
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <g transform="translate(540 560)">
        <path d="M-300 0 A300 300 0 0 1 300 0" fill="none" stroke="#0b0b14" strokeWidth={84} />
        {[['#2fbf71', -180, -120], ['#ffcf3f', -120, -60], ['#ff8a3d', -60, -25], [RED, -25, 0]].map(([c, a0, a1], i) => { const r = 300, x0 = r * Math.cos((a0 as number) * Math.PI / 180), y0 = r * Math.sin((a0 as number) * Math.PI / 180), x1 = r * Math.cos((a1 as number) * Math.PI / 180), y1 = r * Math.sin((a1 as number) * Math.PI / 180);
          return <path key={i} d={`M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}`} fill="none" stroke={c as string} strokeWidth={60} />; })}
        <line x1={0} y1={0} x2={0} y2={-260} stroke="#fff" strokeWidth={18} strokeLinecap="round" transform={`rotate(${ang})`} />
        <circle r={34} fill="#fff" stroke={INK} strokeWidth={8} />
        <text x={0} y={90} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={44} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke">ESCALA DE PELIGRO</text>
      </g></svg>
    <Txt t={t} t0={w('asustado') - 0.1} y={760} txt="RÉCORD" fs={150} col={RED} /></>); };
// 4: no choca · pasa por dentro del anillo de satélites
const s04: S = ({t, w}) => { const sa = w('satélites');
  return (<><Fondo t={t} punch={[w('choca…'), sa]} />
    <Txt t={t} t0={w('choca…')} y={150} txt="NO CHOCA" fs={130} col={GREEN} />
    <Tag t={t} t0={w('pero') - 0.05} x={540} y={320} txt="PERO PASA AQUÍ ↓" bg="#fff" col={INK} fs={54} />
    <Tag t={t} t0={sa - 0.1} x={540} y={1250} txt="SATÉLITES DE LA TELE: 36.000 km" bg="#2f6fdf" col="#fff" fs={42} />
    <Tag t={t} t0={sa + 0.5} x={540} y={1370} txt="APOPHIS: 32.000 km" bg={GREEN} col="#fff" fs={56} /></>); };
// 5: la Tierra lo estira · temblores y derrumbes
const s05: S = ({t, w}) => { const te = w('temblores'), de = w('derrumbes.');
  return (<><Fondo t={t} punch={[w('estirar'), te, de]} shake={[te, te + 0.3, de, de + 0.25]} />
    <Tag t={t} t0={w('estirar') - 0.1} x={540} y={220} txt="LA TIERRA LO ESTIRA" bg="#fff" col={INK} fs={60} />
    <Txt t={t} t0={te} y={1180} txt="TEMBLORES" fs={120} col={GOLD} />
    <Txt t={t} t0={de} y={1320} txt="DERRUMBES" fs={120} col="#ff8a3d" />
    <Flash t={t} at={te} d={0.2} /><Flash t={t} at={de} d={0.2} /></>); };
// 6: de noche, la gente mirando el punto que cruza · en América será de día
const Persona: React.FC<{x: number; h: number; apunta?: boolean; t: number; i: number}> = ({x, h, apunta, t, i}) => { const s = h / 300, b = Math.sin(t * 1.5 + i) * 2;
  return (<g transform={`translate(${x} ${1500 + b}) scale(${s})`} fill="#000">
    <circle cx={0} cy={-270} r={42} /><path d="M-60 -225 Q0 -240 60 -225 L72 -70 L40 -70 L36 0 L-36 0 L-40 -70 L-72 -70 Z" />
    {apunta ? <path d="M48 -215 L150 -330 L168 -316 L70 -190 Z" /> : <path d="M54 -215 L82 -90 L62 -86 L40 -190 Z" />}
    <path d="M-54 -215 L-82 -90 L-62 -86 L-40 -190 Z" /></g>); };
const s06: S = ({t, w}) => { const am = w('América,');
  return (<><Fondo t={t} punch={[w('abril'), w('millones'), am]} shake={[am]} />
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <rect x={0} y={1495} width={1080} height={425} fill="#000" />
      {[[170, 300, false], [360, 330, true], [560, 250, false], [760, 320, false], [930, 290, true]].map(([x, h, a], i) => <Persona key={i} x={x as number} h={h as number} apunta={a as boolean} t={t} i={i} />)}
    </svg>
    <Txt t={t} t0={w('abril')} y={150} txt="13 · ABRIL · 2029" fs={96} col={GOLD} />
    <Tag t={t} t0={w('millones') - 0.1} x={540} y={300} txt="2.000 MILLONES LO VAN A VER" bg="#fff" col={INK} fs={50} />
    <Txt t={t} t0={am} y={1590} txt="EN AMÉRICA" fs={96} col={RED} />
    <Tag t={t} t0={am + 0.4} x={540} y={1720} txt="SERÁ DE DÍA: NO SE VE" bg={RED} col="#fff" fs={50} />
    <Flash t={t} at={am} col="255,40,30" d={0.3} /></>); };

export const APOPHIS: Record<number, Meta> = {
  1: {title: ['Viernes 13: la roca del dios del caos', ''], badge: '', audio: 'apophis_p1.m4a', tl: TL1, grain: 0, vignette: 0.15, noEnd: true, endcard: ['', '', '', ''], capY: 1640,
    keys: ['viernes', 'trece', 'roca', 'torre', 'eiffel', 'telescopio', 'apophis', 'caos', '2004', 'tres', 'ciento', 'chocarnos', 'nunca', 'asteroide', 'asustado',
      'choca', 'satélites', 'tele', 'estirar', 'apretar', 'temblores', 'derrumbes', 'abril', '2029', 'mil', 'millones', 'américa', 'pierdes'],
    scenes: {a01: s01, a02: s02, a03: s03, a04: s04, a05: s05, a06: s06}} as Meta,
};
