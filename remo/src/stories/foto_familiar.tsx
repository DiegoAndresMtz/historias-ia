// «El señor de las fotos de Navidad» — TERROR CORTO (19-dic). Guion en stories/foto_familiar/. Kit nuevo: src/album.tsx.
import React from 'react';
import {Meta, TL, clamp, ramp, ease} from '../kit';
import {Tag} from '../deep';
import {Mesa, Foto, Sala1, Circulo, Bola, Celular, Espalda, PW, PH, BOLA, lerp} from '../album';
import p1 from '../data/foto_familiar_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>{children}</svg>;
// zoom: lleva el punto (cx,cy) al punto (540,ty) con escala z
const Zoom: React.FC<{z: number; cx: number; cy: number; ty?: number; children: any}> = ({z, cx, cy, ty = 900, children}) => { const k = clamp((z - 1) / 0.5); const tx = lerp(cx, 540, k), tyy = lerp(cy, ty, k); return <div style={{position: 'absolute', inset: 0, transformOrigin: '0 0', transform: `translate(${tx - cx * z}px,${tyy - cy * z}px) scale(${z})`}}>{children}</div>; };
const CY = 900, SC = 0.98;
// punto de la foto → pantalla
const px = (x: number, y: number): [number, number] => [540 + (x - PW / 2) * SC, CY + (y - PH / 2) * SC];
const Grande: React.FC<{t: number; era: any; who: any; date: string; look?: number; down?: number; circ?: React.ReactNode; rot?: number}> = ({t, era, who, date, look, down, circ, rot = 0}) => (<V><Mesa /><Foto x={540} y={CY} s={SC} rot={rot} date={date} id={'g' + era}><Sala1 t={t} era={era} who={who} look={look} down={down} />{circ}</Foto></V>);

// tres fotos sobre la mesa, en todas hay un círculo rojo
const f01: S = ({t, w}) => { const a = 0.75, b = 1.4, z = w('nadie') - 0.25; const drop = (t0: number) => ease((t - t0) / 0.22); const s0 = t < a ? 1 : 1;
  const zz = 1 + 2.1 * ramp(t, z, 0.55) + 0.05 * clamp((t - z) / 1.5);
  return (<><Zoom z={t < z ? 1.0 + 1.15 * (1 - ease((t - 0.2) / 0.5)) + 0.04 * clamp(t / 4) : zz} cx={px(790, 400)[0]} cy={px(790, 400)[1]} ty={860}>
    <V><Mesa /><Foto x={540} y={CY} s={SC * s0} date="24 12 '15" id="m1"><Sala1 t={t} era={115} who="back" look={0} /><Circulo x={790} y={392} rx={130} ry={176} /></Foto></V></Zoom>
    {t < z && <V><g opacity={drop(a)} transform={`translate(0,${-300 * (1 - drop(a))})`}><Foto x={270} y={1290} s={0.54} rot={-7} date="24 12 '98" id="m2"><Sala1 t={t} era={98} who="win" /><Circulo x={248} y={250} rx={112} ry={128} /></Foto></g>
      <g opacity={drop(b)} transform={`translate(0,${-300 * (1 - drop(b))})`}><Foto x={790} y={1330} s={0.54} rot={6} date="24 12 '06" id="m3"><Sala1 t={t} era={106} who="door" /><Circulo x={756} y={300} rx={104} ry={150} /></Foto></g></V>}
    {t < z ? <Tag t={t} t0={-1} x={540} y={70} txt="¿QUIÉN ES ÉL?" bg="#ff1f2d" col="#fff" fs={104} /> : <Tag t={t} t0={z + 0.3} x={540} y={130} txt="NADIE SABE" bg="#fff" col="#1d1418" fs={104} />}</>); };
const f02: S = ({t, w}) => { const z = w('afuera') - 0.2; const k = ramp(t, z, 0.5); const [x, y] = px(235, 260); return (<><Zoom z={1.02 + 1.75 * k + 0.06 * clamp((t - z) / 2)} cx={x} cy={y} ty={900}><Grande t={t} era={98} who="win" date="24 12 '98" look={lerp(0, 1, 0)} rot={-1} circ={<Circulo x={248} y={250} rx={104} ry={122} k={ramp(t, w('ventana') - 0.1, 0.45)} />} /></Zoom><Tag t={t} t0={L('f02').start - 0.2} x={540} y={90} txt="1998" bg="#ffb347" col="#1d1418" fs={150} /></>); };
const f03: S = ({t, w}) => { const z = w('en') - 0.15; const k = ramp(t, z, 0.45); const [x, y] = px(750, 330); return (<><Zoom z={1.02 + 1.3 * k + 0.05 * clamp((t - z) / 1.5)} cx={x} cy={y} ty={860}><Grande t={t} era={106} who="door" date="24 12 '06" rot={1} circ={<Circulo x={756} y={300} rx={100} ry={150} k={ramp(t, w('puerta') - 0.05, 0.4)} />} /></Zoom><Tag t={t} t0={L('f03').start - 0.2} x={540} y={90} txt="2006" bg="#8fd0ff" col="#1d1418" fs={150} /></>); };
// detrás de mí; los ojos de la foto se mueven hacia ella
const f04: S = ({t, w}) => { const z1 = w('detrás') - 0.15, z2 = w('Todos') - 0.1, z3 = w('Él') - 0.15; const m = w('mira') - 0.05; const [x, y] = px(742, 480);
  const z = t < z2 ? 1.02 + 0.8 * ramp(t, z1, 0.4) : t < z3 ? 1.82 - 0.8 * ramp(t, z2, 0.35) : 1.02 + 1.75 * ramp(t, z3, 0.35) + 0.12 * clamp((t - z3) / 1.4); const k3 = ramp(t, z3, 0.35);
  const c3 = px(756, 440); return (<><Zoom z={z} cx={lerp(x, c3[0], k3)} cy={lerp(y, c3[1], k3)} ty={860}><Grande t={t} era={115} who="back" date="24 12 '15" look={-0.75 * ramp(t, m, 0.16)} down={0.9 * ramp(t, m, 0.16)} /></Zoom><Tag t={t} t0={L('f04').start - 0.2} x={540} y={90} txt="2015" bg="#ff9ab8" col="#1d1418" fs={150} /></>); };
// la de anoche: se busca en la ventana, en la puerta y detrás del sofá… nada
const f05: S = ({t}) => { const s = L('f05').start - 0.3, d = 0.62; const P: [number, number][] = [px(235, 260), px(750, 360), px(742, 470)]; const i = Math.min(2, Math.max(0, Math.floor((t - s - 0.45) / d))); const k = ease((t - s - 0.45 - i * d) / 0.2); const a = i ? P[i - 1] : P[0], b = P[i]; const z = 1 + 0.85 * ramp(t, s + 0.25, 0.3);
  return (<><Zoom z={z} cx={lerp(a[0], b[0], k)} cy={lerp(a[1], b[1], k)} ty={900}><V><Mesa /><Celular x={540} y={CY + 10} s={0.98}><Sala1 t={t} era={126} who="none" /></Celular></V></Zoom><Tag t={t} t0={s + 0.1} x={540} y={90} txt="ANOCHE" bg="#fff" col="#1d1418" fs={130} /></>); };
const f06: S = ({t, w}) => { const c = w('nos') - 0.1; const n = Math.max(0, Math.min(5, Math.floor((t - c) / 0.2) + 1)); return (<><Zoom z={1.0 + 0.06 * clamp((t - c) / 2)} cx={540} cy={900}><V><Mesa /><Celular x={540} y={CY + 10} s={0.98}><Sala1 t={t} era={126} who="none" n={t > c ? n : 0} /></Celular></V></Zoom><Tag t={t} t0={w('salimos') - 0.1} x={540} y={90} txt="ESTAMOS TODOS" bg="#ffd23f" col="#1d1418" fs={96} /></>); };
// la bola del árbol → el reflejo → se oye cargar un flash → la última foto
const FLASH = L('f07').end + 2.35;
const f07: S = ({t, w}) => { const z = w('quién') - 0.1, b = w('foto') + 0.1, o = L('f07').end + 1.05; const [x, y] = px(BOLA.x, BOLA.y); const q = <Tag t={t} t0={w('quién') - 0.1} x={540} y={110} txt="¿QUIÉN LA TOMÓ?" bg="#ff1f2d" col="#fff" fs={100} />;
  if (t < b) return (<><Zoom z={1.03 + 7.6 * ease((t - z) / (b - z)) ** 1.6} cx={x} cy={y} ty={960}><V><Mesa /><Celular x={540} y={CY + 0.0001} s={SC}><Sala1 t={t} era={126} who="none" /></Celular></V></Zoom>{q}</>);
  if (t < o) return <><Zoom z={1 + 0.1 * clamp((t - b) / 1.6)} cx={540} cy={960} ty={960}><V><Bola t={t} k={ramp(t, b + 0.25, 0.6)} /></V></Zoom>{q}</>;
  if (t < FLASH) { const r = clamp((t - o) / (FLASH - o)); return (<div style={{position: 'absolute', inset: 0, background: '#05060a'}}><div style={{position: 'absolute', left: 540 - 13, top: 900 - 13, width: 26, height: 26, borderRadius: 13, background: '#ff3b30', opacity: Math.sin(t * (14 + r * 30)) > 0 ? 1 : 0.12, boxShadow: '0 0 60px 20px #ff3b3088'}} /></div>); }
  const k = t - FLASH; return (<><Zoom z={1.12 - 0.12 * ease(k / 0.5)} cx={540} cy={900}><V><Mesa /><Foto x={540} y={CY} s={SC} rot={-2} date="HOY" id="fin"><Espalda t={t} /></Foto></V></Zoom><div style={{position: 'absolute', inset: 0, background: '#fff', opacity: clamp(1 - (k - 0.08) / 0.5)}} /></>); };

export const FOTO_FAMILIAR: Record<number, Meta> = {
  1: {title: ['', ''], badge: '', audio: 'foto_familiar_p1.m4a', tl: TL1, grain: 0.08, vignette: 0.4, noEnd: true, capY: 1590, endcard: ['', '', '', ''],
    keys: ['fotos', 'navidad', 'familia', 'mismo', 'señor', 'nadie', 'ventana', 'puerta', 'detrás', 'mira', 'mí', 'anoche', 'conté', 'todos', 'quién', 'foto'],
    scenes: {f01, f02, f03, f04, f05, f06, f07}} as Meta,
};
