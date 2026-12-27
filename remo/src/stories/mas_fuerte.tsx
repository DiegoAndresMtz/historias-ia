// «¿Y si cada día fueras 10 % más fuerte?» — QUÉ PASARÍA SI contado como historia, TODO en 3D (Blender: engine/blender/mas_fuerte.py → public/mas_fuerte3d/).
// Personajes 3D propios de bloques: tú, el entrenador, el rival de barrio, el campeón, el árbitro y el público. Aquí solo marcador, textos y golpes de cámara.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {Meta, TL, ramp, ease, Flash} from '../kit';
import {Tag} from '../deep';
import p1 from '../data/mas_fuerte_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const NF = Math.round((p1 as any).END * 30);
const F = 'Montserrat', GOLD = '#ffcf3f', RED = '#e0312b', INK = '#14141a';
const hit = (t: number, ts: number[], k = 7) => ts.reduce((a, h) => a + (t >= h ? Math.exp(-(t - h) * k) : 0), 0);
const Fondo: React.FC<{t: number; punch?: number[]; shake?: number[]}> = ({t, punch = [], shake = []}) => {
  const fr = Math.min(NF, Math.max(1, Math.round(t * 30) + 1)), p = hit(t, punch), q = hit(t, shake, 5) * 24;
  return (<div style={{position: 'absolute', inset: 0, overflow: 'hidden', background: '#000'}}>
    <Img src={staticFile(`mas_fuerte3d/f${String(fr).padStart(4, '0')}.jpg`)} style={{width: 1080, height: 1920, transform: `translate(${Math.sin(t * 91) * q}px,${Math.cos(t * 77) * q}px) scale(${1.02 + 0.07 * p})`}} />
  </div>); };
const Txt: React.FC<{t: number; t0: number; y: number; txt: string; fs?: number; col?: string}> = ({t, t0, y, txt, fs = 120, col = '#fff'}) => {
  const k = ease(ramp(t, t0 - 0.08, 0.18)); if (k <= 0) return null;
  return <div style={{position: 'absolute', top: y, width: 1080, textAlign: 'center', fontFamily: F, fontWeight: 900, fontSize: fs, color: col, transform: `scale(${0.6 + 0.4 * k + 0.25 * Math.exp(-(t - t0) * 6)}) rotate(${-3 + 3 * k}deg)`, opacity: k,
    WebkitTextStroke: `${Math.round(fs / 9)}px #0b0b14`, paintOrder: 'stroke fill', lineHeight: 1}}>{txt}</div>; };
const Viñeta: React.FC<{col: string; a: number}> = ({col, a}) => <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at center, transparent 40%, ${col} 100%)`, opacity: a}} />;
// marcador: DÍA y FUERZA (10 % diario compuesto)
const fmt = (v: number) => v < 10 ? v.toFixed(1).replace('.', ',') : Math.round(v).toLocaleString('es-CO');
const Marcador: React.FC<{t: number; w: (tok: string) => number; sc: string}> = ({t, w, sc}) => {
  const steps: [number, number, number][] = [[0, 1, 1.0], [L('m01').start + 3.2, 7, 1.95], [L('m03').start - 0.4, 30, 17.4], [L('m04').start - 0.4, 60, 304], [L('m06').start + 1.6, 61, 335]];
  let i = 0; steps.forEach((p, j) => { if (t >= p[0]) i = j; });
  const [t0, dia, f] = steps[i], prev = i ? steps[i - 1][2] : 1, k = ease(ramp(t, t0, 0.8)), v = prev * Math.pow(f / prev, k), pop = 1 + 0.2 * Math.exp(-Math.max(0, t - t0) * 5);
  const last = i === steps.length - 1;
  return (<div style={{position: 'absolute', top: 80, left: 0, width: 1080, display: 'flex', justifyContent: 'center', gap: 24, transform: `scale(${pop})`}}>
    <div style={{background: '#fff', border: '8px solid #0b0b14', borderRadius: 26, padding: '10px 26px', fontFamily: F, fontWeight: 900, fontSize: 56, color: INK}}>DÍA {dia}</div>
    <div style={{background: last ? RED : GOLD, border: '8px solid #0b0b14', borderRadius: 26, padding: '10px 26px', fontFamily: F, fontWeight: 900, fontSize: 56, color: last ? '#fff' : INK}}>FUERZA ×{fmt(v)}</div>
  </div>); };

const s01: S = ({t, w}) => { const cu = w('cuchara');
  return (<><Fondo t={t} punch={[w('diez'), cu]} />
    <Marcador t={t} w={w} sc="m01" />
    <Tag t={t} t0={w('diez') - 0.1} x={540} y={290} txt="+10 % CADA MAÑANA" bg={GOLD} col={INK} fs={56} />
    <Txt t={t} t0={cu + 0.1} y={1250} txt="¡SIN QUERER!" fs={110} col={GOLD} /></>); };
const s02: S = ({t, w}) => { const b = w('revientas') + 0.12;
  return (<><Fondo t={t} punch={[w('boxear.'), b]} shake={[b, b + 0.2]} />
    <Marcador t={t} w={w} sc="m02" />
    <Tag t={t} t0={w('ríe…') - 0.1} x={540} y={290} txt="EL ENTRENADOR SE RÍE…" bg="#fff" col={INK} fs={52} />
    <Txt t={t} t0={b} y={1220} txt="¡BOOM!" fs={160} col={GOLD} />
    <Flash t={t} at={b} col="255,220,150" d={0.25} /></>); };
const s03: S = ({t, w}) => { const g = w('Ganas') + 0.05;
  return (<><Fondo t={t} punch={[w('treinta:'), g]} shake={[g, g + 0.15]} />
    <Marcador t={t} w={w} sc="m03" />
    <Txt t={t} t0={g + 0.1} y={300} txt="K.O." fs={200} col={RED} />
    <Tag t={t} t0={w('segundo.') - 0.1} x={540} y={540} txt="EN UN SEGUNDO" bg="#fff" col={INK} fs={56} />
    <Flash t={t} at={g} d={0.2} /></>); };
const s04: S = ({t, w}) => { const ca = w('campana…'), pe = w('pegas,'), en = w('entiendes');
  return (<><Fondo t={t} punch={[w('campeón.'), ca, pe, w('matas.')]} />
    {t > en && <Viñeta col="rgba(120,0,0,0.95)" a={0.45 * ramp(t, en, 0.6)} />}
    <Marcador t={t} w={w} sc="m04" />
    <Tag t={t} t0={w('campeón.') - 0.1} x={540} y={290} txt="EL CAMPEÓN" bg={GOLD} col={INK} fs={56} />
    {t < en && <Txt t={t} t0={ca} y={1150} txt="¡DING DING!" fs={110} col="#fff" />}
    <Txt t={t} t0={pe} y={1180} txt="SI LE PEGAS…" fs={96} col="#fff" />
    <Txt t={t} t0={w('matas.')} y={1310} txt="LO MATAS" fs={140} col={RED} /></>); };
const s05: S = ({t, w}) => { const ma = w('mano'), go = w('golpe…') + 0.25;
  return (<><Fondo t={t} punch={[w('bajas'), go, ma]} shake={[go, ma, ma + 0.2]} />
    <Marcador t={t} w={w} sc="m05" />
    <Tag t={t} t0={w('bajas') - 0.1} x={540} y={290} txt="BAJAS LOS BRAZOS" bg="#fff" col={INK} fs={56} />
    <Txt t={t} t0={ma} y={1200} txt="¡CRACK!" fs={160} col={GOLD} />
    <Tag t={t} t0={ma + 0.4} x={540} y={1400} txt="SE ROMPIÓ LA MANO" bg={RED} col="#fff" fs={52} />
    <Flash t={t} at={go} d={0.2} /></>); };
const s06: S = ({t, w}) => { const mn = w('mañana…') - 0.15, di = w('diez');
  return (<><Fondo t={t} punch={[w('Ganas'), mn, di]} />
    {t >= mn && <Viñeta col="rgba(0,0,0,0.9)" a={0.5 * ramp(t, mn, 1)} />}
    <Marcador t={t} w={w} sc="m06" />
    {t < mn && <><Txt t={t} t0={w('Ganas')} y={300} txt="¡CAMPEÓN!" fs={140} col={GOLD} /><Tag t={t} t0={w('tirar') - 0.1} x={540} y={470} txt="SIN TIRAR UN SOLO GOLPE" bg="#fff" col={INK} fs={50} /></>}
    {t >= mn && <Tag t={t} t0={mn + 0.1} x={540} y={290} txt="Y MAÑANA…" bg="#fff" col={INK} fs={56} />}
    <Txt t={t} t0={di} y={1250} txt="+10 %" fs={180} col={RED} /></>); };

export const MAS_FUERTE: Record<number, Meta> = {
  1: {title: ['¿Y si cada día fueras 10 % más fuerte?', ''], badge: '', audio: 'mas_fuerte_p1.m4a', tl: TL1, grain: 0, vignette: 0.15, noEnd: true, endcard: ['', '', '', ''], capY: 1640,
    keys: ['diez', 'ciento', 'fuerte', 'siete', 'cuchara', 'boxear', 'entrenador', 'ríe', 'revientas', 'saco', 'golpe', 'treinta', 'diecisiete', 'pelea', 'segundo', 'sesenta',
      'campeón', 'campana', 'pegas', 'matas', 'brazos', 'mejor', 'mano', 'cara', 'ganas', 'solo', 'mañana'],
    scenes: {m01: s01, m02: s02, m03: s03, m04: s04, m05: s05, m06: s06}} as Meta,
};
