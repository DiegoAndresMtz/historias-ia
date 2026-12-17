// «3 sonidos que no deberías oír de noche» — DATOS DE MIEDO (19-dic). Guion en stories/sonidos_miedo/. Kit nuevo: src/sonido.tsx (afiche impreso).
import React from 'react';
import {Meta, TL, clamp, ramp, ease} from '../kit';
import {Cam} from '../info';
import {Papel, Ondas, Barras, Calavera, Volumen, Mar, Hielo, Cabezas, Desvelado, Entierro, Cerebro, Oreja, PAPER, INK, RED, lerp} from '../sonido';
import p1 from '../data/sonidos_miedo_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>{children}</svg>;
// letrero de afiche: bloque recto, sin bordes redondos
const Cartel: React.FC<{t: number; t0: number; y: number; txt: string; bg?: string; col?: string; fs?: number; x?: number; rot?: number}> = ({t, t0, y, txt, bg = INK, col = PAPER, fs = 90, x = 540, rot = -2}) => { const a = ramp(t, t0, 0.14); if (a <= 0) return null; return (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,0) rotate(${rot}deg) scale(${1.25 - 0.25 * a})`, opacity: a, background: bg, color: col, fontFamily: 'Montserrat', fontWeight: 900, fontSize: fs, lineHeight: 1.05, padding: '10px 30px 14px', whiteSpace: 'nowrap', letterSpacing: -1}}>{txt}</div>); };
const Num: React.FC<{t: number; t0: number; n: string; c?: string}> = ({t, t0, n, c = RED}) => { const a = ramp(t, t0, 0.14); return a <= 0 ? null : <div style={{position: 'absolute', left: 56, top: 70, opacity: a, transform: `scale(${1.5 - 0.5 * a})`, transformOrigin: '0 0', fontFamily: 'Montserrat', fontWeight: 900, fontSize: 290, lineHeight: 1, color: c, WebkitTextStroke: `16px ${INK}`, paintOrder: 'stroke fill'}}>{n}</div>; };
const Recreado: React.FC<{c?: string}> = ({c = INK}) => <div style={{position: 'absolute', left: 40, bottom: 34, fontFamily: 'Montserrat', fontWeight: 800, fontSize: 30, color: c}}>SONIDO RECREADO</div>;

// segundo 0: el silbato soplando y el volumen que sube
const s01: S = ({t, w}) => { const b = t < 0.75 ? 1 - t / 1.1 : 0.12; return (<><Cam t={t} t0={0} d={4.4} z0={1.12} z1={1.0} cy={1050}><V><Papel id="a" /><Ondas t={t} x={540} y={1090} v={0.45} rough={0.02} w={24} /><Calavera t={t} x={520} y={1080} s={1.14} blow={b} rot={-5} /></V></Cam><V><Volumen t={t} x={530} y={1770} s={0.95} k={0.2 + ramp(t, 0.2, 1.1) * 0.8} /></V>
  <Cartel t={t} t0={-1} y={120} txt="SÚBELE AL VOLUMEN" fs={82} bg={RED} col="#fff" /><Cartel t={t} t0={w('tercer') - 0.15} y={262} txt="ESPERA EL Nº 3" fs={70} rot={1} /></>); };

// 1. el Bloop
const s02: S = ({t, w}) => { const b0 = L('s02').end + 0.05, loud = t < b0 ? 0 : clamp((t - b0) / 0.5) * clamp((b0 + 1.9 - t) / 0.5); const si = 0.28 * ramp(t, w('Lo'), 0.8) + 0.72 * ramp(t, b0, 0.6);
  return (<><Cam t={t} t0={L('s02').start - 0.4} d={6.5} z0={1.04} z1={1.14} cx={560} cy={1250} shake={loud * 0.5}><V><Mar t={t} loud={loud} sil={si} /></V></Cam>
    <Num t={t} t0={L('s02').start - 0.1} n="1" /><Cartel t={t} t0={w('Bloop') - 0.12} x={640} y={110} txt="EL BLOOP" fs={104} /><Cartel t={t} t0={w('Mil') - 0.1} x={640} y={262} txt="1997" fs={84} bg={RED} col="#fff" rot={1} />
    <Cartel t={t} t0={w('tres') - 0.15} y={1690} txt="A +3.000 km" fs={104} bg={PAPER} col={INK} />{t > b0 - 0.2 && <Recreado c={PAPER} />}</>); };
const s03: S = ({t, w}) => { const c = w('rompiéndose') - 0.1; return (<><Cam t={t} t0={L('s03').start - 0.4} d={2.8} z0={1.04} z1={1.1} cy={1100} shake={t > c && t < c + 0.8 ? 0.8 : 0}><V><Hielo t={t} k={clamp((t - c) / 1.35)} /></V></Cam>
  <Num t={t} t0={-1} n="1" /><Cartel t={t} t0={w('Antártida') - 0.12} x={650} y={130} txt="ERA HIELO" fs={112} /></>); };

// 2. el zumbido
const s04: S = ({t, w}) => { const on = ramp(t, w('cada') - 0.35, 0.2), z = w('Nadie') - 0.2; const hum = t > w('zumbido') - 0.1 ? 1 : 0.1;
  if (t > z) return (<><Cam t={t} t0={z} d={3} z0={1.04} z1={1.16} cx={600} cy={1030}><V><Papel id="c" /><Desvelado t={t} /></V></Cam><Num t={t} t0={-1} n="2" /><Cartel t={t} t0={w('dónde') - 0.3} x={650} y={130} txt="¿DE DÓNDE SALE?" fs={70} /><Recreado c={INK} /></>);
  return (<><Cam t={t} t0={L('s04').start - 0.4} d={4} z0={1.0} z1={1.04} cy={1000}><V><Papel id="b" /><Cabezas t={t} on={on} /><Barras t={t} y={1770} amp={hum * 0.6} kind="hum" c={RED} /></V></Cam>
    <Num t={t} t0={L('s04').start - 0.1} n="2" /><Cartel t={t} t0={w('zumbido') - 0.12} x={650} y={120} txt="EL ZUMBIDO" fs={92} /><Cartel t={t} t0={w('cada') - 0.35} x={650} y={258} txt="2 DE CADA 100" fs={78} bg={RED} col="#fff" rot={1} /></>); };

// 3. el silbato de la muerte
const s05: S = ({t, w}) => { const h = w('hallaron') - 0.25, r = w('réplicas') - 0.3, s = L('s05').end - 0.15; const m = w('manos') - 0.15;
  if (t < h) return (<><Cam t={t} t0={L('s05').start - 0.4} d={2} z0={1.0} z1={1.12} cy={1080}><V><Papel inv={2} id="d" /><Calavera t={t} x={530} y={1100} s={1.2} rot={-4} /></V></Cam><Num t={t} t0={L('s05').start - 0.1} n="3" /><Cartel t={t} t0={w('silbato') - 0.12} x={660} y={110} txt="EL SILBATO" fs={88} bg={PAPER} col={INK} /><Cartel t={t} t0={w('muerte') - 0.3} x={660} y={240} txt="DE LA MUERTE" fs={78} bg={RED} col="#fff" rot={1} /></>);
  if (t < r) return (<><Cam t={t} t0={h} d={2.4} z0={1.0} z1={1.0}><div style={{position: 'absolute', inset: 0, transformOrigin: '540px 1130px', transform: `scale(${1 + 0.75 * ramp(t, m, 0.5)})`}}><V><Entierro t={t} glow={ramp(t, m + 0.2, 0.3)} /></V></div></Cam><Cartel t={t} t0={m + 0.1} y={130} txt="EN SUS MANOS" fs={104} bg={RED} col="#fff" /></>);
  const go = t > s; const b = go ? clamp((t - s) / 0.08) * clamp((s + 2.3 - t) / 0.5) : 0.05;
  return (<><Cam t={t} t0={r} d={3.6} z0={1.02} z1={1.12} cy={1080} shake={b * 1.1}><V><Papel inv={go && Math.sin(t * 34) > -0.55 ? 1 : 2} id="e" /><Ondas t={t} x={540} y={1100} c={go ? INK : RED} v={go ? 1.5 : 0.3} rough={go ? 0.05 : 0.01} w={go ? 30 : 14} a={go ? 1 : 0.4} /><Calavera t={t} x={530} y={1090} s={lerp(0.95, 1.32, (t - s) / 0.15)} blow={b} rot={-3} />{go && <Cerebro t={t} x={300} y={350} s={1.05} hot={b} />}{go && <Barras t={t} y={1650} amp={b} kind="scream" c={PAPER} />}</V></Cam>
    {!go ? <Cartel t={t} t0={r} y={180} txt="SUENA ASÍ…" fs={120} bg={PAPER} col={INK} /> : <Recreado c={PAPER} />}</>); };

// ¿todavía oyes el zumbido?
const s06: S = ({t, w}) => { const off = w('ya') - 0.06, on = t < off; let d = ''; for (let i = 0; i <= 70; i++) d += `${i ? 'L' : 'M'}${-20 + i * 8} ${1010 + (on ? Math.sin(i * 0.55 - t * 26) * 46 * Math.min(1, i / 8) : 0)}`;
  return (<><Cam t={t} t0={L('s06').start - 0.4} d={5} z0={1.0} z1={1.14} cx={640} cy={1000}><V><Papel inv={2} id="f" /><path d={d} stroke={RED} strokeWidth={22} fill="none" strokeLinecap="round" opacity={on ? 1 : 0.28 * (1 - ramp(t, off, 0.5))} /><Oreja x={650} y={1030} s={1.1} /></V></Cam>
    {on ? <Cartel t={t} t0={w('todavía') - 0.15} y={190} txt="¿TODAVÍA LO OYES?" fs={88} bg={RED} col="#fff" /> : <><Cartel t={t} t0={-1} y={190} txt="¿TODAVÍA LO OYES?" fs={88} bg={RED} col="#fff" /><Cartel t={t} t0={off} y={340} txt="YA NO ES EL VIDEO" fs={88} bg={PAPER} col={INK} rot={1} /></>}</>); };

export const SONIDOS_MIEDO: Record<number, Meta> = {
  1: {title: ['', ''], badge: '', audio: 'sonidos_miedo_p1.m4a', tl: TL1, grain: 0.05, vignette: 0.12, noEnd: true, capY: t => t < 4.1 ? 1440 : 1540, endcard: ['', '', '', ''],
    keys: ['súbele', 'volumen', 'tercer', 'cerebro', 'alerta', 'bloop', 'tres', 'mil', 'kilómetros', 'antártida', 'rompiéndose', 'zumbido', 'dos', 'cien', 'noche', 'nadie', 'silbato', 'muerte', 'manos', 'sacrificado', 'azteca', 'así', 'video'],
    scenes: {s01, s02, s03, s04, s05, s06}} as Meta,
};
