// «¿Cuántos días aguantarías sin dormir?» — PREGUNTA GANCHO (23-dic). Guion en stories/sin_dormir/. Kit nuevo: src/desvelo.tsx.
import React from 'react';
import {Meta, TL, ramp, ease, clamp} from '../kit';
import {Cam, Banner} from '../info';
import {Tag} from '../deep';
import {OUT, Cuarto, Yeison, Reloj, Copita, Periodico, Taco, Rata, Viejo, Resta, Zzz, lerp} from '../desvelo';
import p1 from '../data/sin_dormir_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>{children}</svg>;
const BLK0 = 12.33, BLK1 = 12.95;   // microsueño: la pantalla se apaga

// cuadro 0 y bucle: la cara de Yeison con los ojos rojos abiertísimos
const Cara: React.FC<{t: number; big: string; small: string; t0: number}> = ({t, big, small, t0}) => (<>
  <Cam t={t} t0={t0} d={3.4} z0={1.0} z1={1.07} cx={540} cy={900}><V><Cuarto t={t} /><Yeison t={t} x={540} y={1010} s={1.22} wide={1} red={1} sleepy={0} blink={false} mouth="flat" look={Math.sin(t * 7) * 0.12} /></V></Cam>
  <Banner t={t} t0={t0 - 1} big={big} small={small} y={150} col="#ff4b3e" fs={92} /></>);
const s01: S = ({t}) => <Cara t={t} t0={0} big="¿CUÁNTOS DÍAS" small="AGUANTARÍAS SIN DORMIR?" />;

// 17 horas: el reloj sube y aparecen dos copitas que chocan
const Medio: React.FC<{t: number; h: number; sleepy: number; red: number; wob: number; mouth: any; cups: number; clink: number; z?: number}> = ({t, h, sleepy, red, wob, mouth, cups, clink, z = 0}) => {
  const c = (i: number, x0: number, x1: number, y: number, rot: number) => { const k = ease((t - clink + 0.45 - i * 0.05) / 0.45); const hit = t > clink ? Math.exp(-(t - clink) * 8) * Math.sin((t - clink) * 40) * 10 : 0;
    return k <= 0 ? null : <Copita key={i} x={lerp(x0, x1, k) + (x1 > 540 ? hit : -hit)} y={y} s={1.15} rot={rot * k} full={1} />; };
  return (<V><Cuarto t={t} dark={sleepy * 0.6} /><Reloj x={540} y={330} s={0.8} txt={`${h} h`} />
    {cups >= 1 && c(0, -150, 230, 1060, 14)}{cups >= 1 && c(1, 1230, 850, 1060, -14)}{cups >= 2 && c(2, -150, 140, 1330, 8)}{cups >= 2 && c(3, 1230, 940, 1330, -8)}
    <Yeison t={t} x={540} y={1160} s={0.74} sleepy={sleepy} red={red} wob={wob} mouth={mouth} />{z > 0 && <Zzz t={t} x={760} y={760} a={z} />}</V>);
};
const s02: S = ({t, w}) => { const a = w('diecisiete') - 0.2, b = w('horas'); const h = Math.round(lerp(0, 17, (t - a) / (b - a))); const tr = w('tragos');
  return (<><Medio t={t} h={h} sleepy={lerp(0.05, 0.3, (t - a) / 3)} red={lerp(0.1, 0.4, (t - a) / 3)} wob={t > tr ? 0.45 : 0} mouth={t > tr ? 'drunk' : 'flat'} cups={1} clink={tr + 0.05} />
    <Tag t={t} t0={w('despierto') + 0.1} x={540} y={560} txt="17 h = 0,05 % DE ALCOHOL" bg="#fff" col={OUT} fs={54} /></>); };
const s03: S = ({t, w}) => { const s0 = L('s03').start, b = w('veinticuatro') + 0.25; const h = Math.round(lerp(17, 24, (t - s0 + 0.2) / (b - s0 + 0.2))); const br = w('borracho');
  return (<><Medio t={t} h={h} sleepy={0.45} red={0.7} wob={t > br ? 1.2 : 0.7} mouth="drunk" cups={2} clink={s0 - 0.3} />
    <Tag t={t} t0={b} x={540} y={560} txt="24 h = 0,10 %" bg="#ff4b3e" col="#fff" fs={64} /></>); };
// microsueños: cabecea… y el video se apaga 0,6 s
const s04: S = ({t, w}) => { const s0 = L('s04').start, d0 = w('duermes'); const h = 24 + Math.floor(clamp((t - s0 + 0.4) / 5) * 8);
  const after = t >= BLK1; const sl = after ? 0 : t > BLK0 - 0.5 ? 1 : lerp(0.5, 0.85, (t - s0) / (d0 - s0));
  return (<>{!after ? <Medio t={t} h={h} sleepy={sl} red={0.8} wob={0.9} mouth={t > d0 - 0.4 ? 'yawn' : 'drunk'} cups={0} clink={99} z={ramp(t, w('microsueños'), 0.4)} />
    : <Cam t={t} t0={BLK1} d={0.25} z0={1.08} z1={1} cx={540} cy={1000}><V><Cuarto t={t} /><Reloj x={540} y={330} s={0.8} txt={`${h} h`} /><Yeison t={t} x={540} y={1160} s={0.74} sleepy={0} wide={1} red={0.8} mouth="o" blink={false} /></V></Cam>}
    {t >= BLK0 && t < BLK1 && <div style={{position: 'absolute', inset: 0, background: '#000'}} />}
    {after && <Tag t={t} t0={BLK1 + 0.05} x={540} y={540} txt="¿LO NOTASTE?" bg="#ffd54a" col={OUT} fs={72} />}
    {after && <Tag t={t} t0={BLK1 + 0.35} x={540} y={680} txt="ASÍ ES UN MICROSUEÑO" bg="#fff" col={OUT} fs={50} />}</>); };

// Randy Gardner, 1964: el periódico y el calendario que pasa hasta el 11
const s05: S = ({t, w}) => { const s0 = L('s05').start, f0 = w('aguantó'), f1 = w('días') + 0.1; const p = clamp((t - f0) / (f1 - f0)) * 10; const n = Math.min(11, 1 + Math.floor(p)); const k = n < 11 ? p - Math.floor(p) : 0;
  return (<><Cam t={t} t0={s0 - 0.4} d={4} z0={1.02} z1={1.08} cx={460} cy={800}><V><rect x={-200} y={-200} width={1480} height={2320} fill="#123540" /><ellipse cx={460} cy={820} rx={640} ry={700} fill="#ffd54a" opacity={0.08} />
    <Periodico t={t} x={470} y={840} s={0.9} rot={-4} /><Taco x={860} y={1230} s={0.6} n={n} next={n + 1} k={k} /></V></Cam>
    {t < w('once') - 0.1 ? <Tag t={t} t0={w('diecisiete') - 0.1} x={540} y={150} txt="17 AÑOS" bg="#fff" col={OUT} fs={70} /> : <Tag t={t} t0={w('once') - 0.1} x={540} y={150} txt="1964 · 11 DÍAS" bg="#ff4b3e" col="#fff" fs={76} />}</>); };

// veía cosas que no existían + la resta que se le olvida
const Pez: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (<g transform={`translate(${x},${y}) scale(${s}) rotate(${Math.sin(t * 3) * 8})`}><path d="M-90 0 Q-20 -70 70 0 Q-20 70 -90 0 Z" fill="#ff8a3d" stroke={OUT} strokeWidth={9} /><path d={`M70 0 L130 ${-40 + Math.sin(t * 9) * 10} L130 ${40 - Math.sin(t * 9) * 10} Z`} fill="#ff8a3d" stroke={OUT} strokeWidth={9} strokeLinejoin="round" /><circle cx={-50} cy={-10} r={10} fill={OUT} /></g>);
const s06: S = ({t, w}) => { const s0 = L('s06').start, o = w('olvidaba') - 0.3; const hal = ramp(t, w('veía') - 0.2, 0.4) * (1 - ramp(t, o, 0.4));
  return (<><V><rect x={-200} y={-200} width={1480} height={2320} fill="#123540" /><ellipse cx={540} cy={700} rx={640} ry={600} fill="#ffd54a" opacity={0.07} />
    <Periodico t={t} x={540} y={lerp(720, 470, ramp(t, o, 0.5))} s={lerp(0.62, 0.36, ramp(t, o, 0.5))} rot={-3 + Math.sin(t * 2) * 2 * hal} />
    <g opacity={hal}><Pez t={t} x={lerp(-160, 1240, (t - s0) / 3)} y={300 + Math.sin(t * 2) * 30} s={1.5} /><Pez t={t + 1} x={lerp(1240, -160, (t - s0) / 3.4)} y={1200} s={1.2} />
      {[0, 1, 2, 3, 4].map(i => <g key={i} transform={`translate(${[150, 930, 120, 950, 540][i]},${[760, 700, 1230, 1260, 1330][i] + Math.sin(t * 2 + i) * 20})`}><ellipse rx={66} ry={42} fill="#fff" stroke={OUT} strokeWidth={9} /><circle cx={Math.sin(t * 3 + i) * 20} r={20} fill={OUT} /></g>)}</g>
    {t > o && <Resta t={t} t0={o + 0.1} x={540} y={780} stop={o + 1.75} />}</V>
    {t > o && <Tag t={t} t0={o + 0.1} x={540} y={150} txt="CUENTA DE 7 EN 7…" bg="#fff" col={OUT} fs={60} />}</>); };

// ratas sin dormir: se acuestan; el calendario pasa de 11 a 32
const s07: S = ({t, w}) => { const s0 = L('s07').start, m = w('murieron'), a = w('once'), b = w('treinta') + 0.1; const n = t < b - 0.35 ? 11 : 32; const k = t > b - 0.35 && t < b ? (t - b + 0.35) / 0.35 : 0;
  return (<><Cam t={t} t0={s0 - 0.4} d={4.2} z0={1} z1={1.06} cx={540} cy={1000}><V><rect x={-200} y={-200} width={1480} height={2320} fill="#0f3b46" />{[...Array(12)].map((_, i) => <path key={i} d={`M${i * 100 - 60} -200 V2120`} stroke="#13505e" strokeWidth={6} />)}
    <rect x={-200} y={-200} width={1480} height={2320} fill="#000" opacity={ramp(t, m + 0.4, 1.4) * 0.35} />
    <Rata t={t} x={500} y={1040} s={1.1} sleepy={lerp(0.2, 1, (t - s0) / 1.6)} down={ramp(t, m, 0.6)} />{t > a - 0.2 && <Taco x={820} y={560} s={0.6} n={t < b - 0.35 ? 11 : 11} next={32} k={k > 0 ? k : t >= b ? 1 : 0} />}</V></Cam>
    <Tag t={t} t0={a - 0.15} x={540} y={150} txt={t < b ? '11 DÍAS…' : '11 a 32 DÍAS'} bg={t < b ? '#fff' : '#ff4b3e'} col={t < b ? OUT : '#fff'} fs={74} /></>); void n; };

// años después: Randy viejo con los ojos abiertos a las 3:00 → bucle a la cara de Yeison
const s08: S = ({t, w}) => { const s0 = L('s08').start, q = w('¿Cuántos') - 0.1;
  if (t >= q) return <Cara t={t} t0={q} big="¿CUÁNTOS DÍAS" small="DIJISTE TÚ?" />;
  return (<><Cam t={t} t0={s0 - 0.4} d={3} z0={1} z1={1.1} cx={360} cy={880}><V><Cuarto t={t} lamp={0} dark={1} /><Viejo t={t} x={660} y={1200} s={1.3} look={Math.sin(t * 0.7)} /><Reloj x={790} y={790} s={0.5} txt="3:00" label="A. M." /></V></Cam>
    <Tag t={t} t0={w('después') - 0.4} x={540} y={150} txt="AÑOS DESPUÉS" bg="#fff" col={OUT} fs={70} /><Tag t={t} t0={w('dormir') - 0.2} x={540} y={290} txt="INSOMNIO" bg="#ff4b3e" col="#fff" fs={70} /></>); };

export const SIN_DORMIR: Record<number, Meta> = {
  1: {title: ['¿Cuántos días aguantarías sin dormir?', ''], badge: '', audio: 'sin_dormir_p1.m4a', tl: TL1, grain: 0, vignette: 0.15, noEnd: true, endcard: ['', '', '', ''],
    capY: (t: number) => (t >= BLK0 - 0.05 && t < BLK1 ? 4000 : 1440),
    keys: ['cuántos', 'días', 'dormir', 'número', 'diecisiete', 'horas', 'tragos', 'veinticuatro', 'borracho', 'microsueños', 'segundos', 'randy', 'once', 'existían', 'olvidaba', 'ratas', 'treinta', 'dos', 'podía', 'tú'],
    scenes: {s01, s02, s03, s04, s05, s06, s07, s08}} as Meta,
};
void ease;
