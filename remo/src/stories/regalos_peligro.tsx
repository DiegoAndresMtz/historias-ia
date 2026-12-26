// «3 cosas que vinieron en los regalos de ayer» — DATOS DE MIEDO (26-dic). Guion en stories/regalos_peligro/. Kit nuevo: src/unboxing.tsx (unboxing de miedo, vista cenital).
import React from 'react';
import {Meta, TL, ramp, ease} from '../kit';
import {Cam, Banner} from '../info';
import {Tag} from '../deep';
import {Defs, Piso, Caja, Manos, Pila, Bolitas, Vaso, Barriga, Intestino, Iman, Cuello, Crono, Juguete, Adorno, Control, Arbol, OUT, BRASA, MOS, JADE, MID} from '../unboxing';
import p1 from '../data/regalos_peligro_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}><Defs />{children}</svg>;
const B3 = {x: 290, y: 660}, B2 = {x: 790, y: 660}, B1 = {x: 540, y: 1110};

// la alfombra con las tres cajas (#3 bolitas, #2 imanes, #1 pila)
const Mesa: React.FC<{t: number; o3?: number; o2?: number; hot?: number; h3?: number; h2?: number; out?: number; dim?: number}> = ({t, o3 = 0, o2 = 0, hot = 1, h3 = -1, h2 = -1, out = 0, dim = 0}) => (<V>
  <Piso t={t} dim={dim} />
  <Caja t={t} x={B3.x} y={B3.y} n={3} paper="kraft" open={o3}><Bolitas x={0} y={0} r={9} n={26} spread={110} /></Caja>
  <Caja t={t} x={B2.x} y={B2.y} n={2} paper="mid" open={o2}>{[[-40, -20], [30, 10], [-10, 50], [55, -45], [-60, 40], [10, -60]].map(([x, y], i) => <Iman key={i} x={x} y={y} r={22} />)}</Caja>
  <Caja t={t} x={B1.x} y={B1.y} L={440} n={1} paper="mid" open={1} glow={hot * 0.8}><Pila t={t} x={0} y={0} r={88} hot={hot} /></Caja>
  {h3 >= 0 && <Manos t={t} x={B3.x} y={B3.y} k={h3} out={out} />}
  {h2 >= 0 && <Manos t={t} x={B2.x} y={B2.y} k={h2} out={out} />}
</V>);

const Burst: React.FC<{t: number; t0: number; txt: string; x: number; y: number; col?: string}> = ({t, t0, txt, x, y, col = '#fff'}) => {
  const k = (t - t0) / 0.5; if (k < 0 || k > 1.6) return null; const s = 0.6 + 0.6 * ease(k * 2); const a = k < 1 ? 1 : 1 - (k - 1) / 0.6;
  return (<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${s}) rotate(-6deg)`, opacity: a, fontFamily: 'Montserrat', fontWeight: 900, fontSize: 130,
    color: col, WebkitTextStroke: '16px #141026', paintOrder: 'stroke fill', whiteSpace: 'nowrap'}}>{txt}</div>);
};

// cuadro 0: la pila al rojo vivo echando vapor adentro de la caja #1
const Cero: React.FC<{t: number}> = ({t}) => (<Cam t={t} t0={0} d={3} z0={1.85} z1={1.75} cx={B1.x} cy={B1.y}><Mesa t={t} /></Cam>);
const sg01: S = ({t, w}) => { const z = ramp(t, w('dentro') - 0.2, 0.9);
  return (<>{z <= 0 ? <Cero t={t} /> : <Cam t={t} t0={w('dentro') - 0.2} d={0.9} z0={1.75} z1={1} cx={B1.x} cy={B1.y}><Mesa t={t} /></Cam>}
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 520, background: 'linear-gradient(rgba(10,6,20,.85), rgba(10,6,20,0))'}} />
    <Banner t={t} t0={-1} big="PUEDE QUEMAR POR DENTRO" y={110} col={BRASA} fs={56} />
    <Tag t={t} t0={-1} x={540} y={270} txt="EN 2 HORAS" bg={MOS} col={OUT} fs={92} /></>); };

// #3 bolitas de hidrogel: se abre la caja → vaso con agua → barriga
const sg02: S = ({t, w}) => {
  const tv = w('Con') - 0.15, tb = w('y') - 0.08;
  if (t < tv) { const h = ramp(t, L('g02').start - 0.35, 1.1);
    return (<><Cam t={t} t0={L('g02').start - 0.4} d={0.6} z0={1} z1={1.55} cx={B3.x} cy={B3.y + 80}><Mesa t={t} o3={ramp(h, 0.35, 0.65)} h3={h} out={ramp(t, L('g02').start + 0.85, 0.5)} /></Cam>
      <Tag t={t} t0={w('bolitas') - 0.1} x={540} y={170} txt="#3 BOLITAS DE HIDROGEL" bg={MOS} col={OUT} fs={58} /></>); }
  if (t < tb) return (<><V><Piso t={t} dim={0.55} /><Vaso t={t} x={540} y={1180} water={ramp(t, tv + 0.05, 0.7)} g={ramp(t, w('crecen') - 0.05, 0.75)} /></V>
    <Tag t={t} t0={tv + 0.1} x={540} y={170} txt="CON AGUA…" bg="#fff" col={OUT} fs={64} />
    <Burst t={t} t0={w('cien') - 0.05} txt="×100" x={540} y={420} col={MOS} /></>);
  return (<><V><Piso t={t} dim={0.7} /><Barriga t={t} x={540} y={1120} g={ramp(t, tb + 0.1, 1.2)} /></V>
    <Tag t={t} t0={w('barriga') - 0.1} x={540} y={140} txt="…Y EN LA BARRIGA TAMBIÉN" bg={MOS} col={OUT} fs={52} /></>);
};

// #2 imanes: se abre la caja → dos asas de intestino, los imanes se pegan y dejan un huequito
const sg03: S = ({t, w}) => {
  const ti = w('Si') - 0.15, snap = w('pegan') + 0.05;
  if (t < ti) { const h = ramp(t, L('g03').start - 0.35, 1.1);
    return (<><Cam t={t} t0={L('g03').start - 0.4} d={0.6} z0={1} z1={1.55} cx={B2.x} cy={B2.y + 80}><Mesa t={t} o3={1} o2={ramp(h, 0.35, 0.65)} h2={h} out={ramp(t, L('g03').start + 0.85, 0.5)} /></Cam>
      <Tag t={t} t0={w('imanes') - 0.1} x={540} y={170} txt="#2 IMANES CHIQUITOS" bg="#c9ccd6" col={OUT} fs={58} /></>); }
  const k = ramp(t, ti + 0.3, snap - ti - 0.3); const sh = t > snap && t < snap + 0.3 ? 0.8 : 0;
  return (<><Cam t={t} t0={snap} d={0.3} z0={1.04} z1={1} cx={540} cy={900} shake={sh}><V><Piso t={t} dim={0.7} /><Intestino t={t} x={540} y={900} k={k} hole={ramp(t, w('rompen') - 0.1, 0.4)} /></V></Cam>
    <Tag t={t} t0={ti + 0.1} x={540} y={140} txt="SI SE TRAGAN DOS…" bg="#fff" col={OUT} fs={60} />
    <Burst t={t} t0={snap} txt="¡CLAC!" x={540} y={560} col="#c9ccd6" />
    <Tag t={t} t0={w('rompen') - 0.1} x={540} y={290} txt="…PERFORAN EL INTESTINO" bg="#ff8fb1" col={OUT} fs={52} /></>);
};

// #1 la pila de botón: zoom a la caja → perfil del cuello con la pila atascada y el cronómetro 0:00 → 2:00
const sg04: S = ({t, w}) => {
  const tc = w('Atascada') - 0.15;
  if (t < tc) return (<><Cam t={t} t0={L('g04').start - 0.4} d={1.0} z0={1} z1={2.1} cx={B1.x} cy={B1.y}><Mesa t={t} o3={1} o2={1} /></Cam>
    <Tag t={t} t0={w('pila') - 0.1} x={540} y={170} txt="#1 PILA DE BOTÓN" bg={BRASA} col="#fff" fs={64} /></>);
  const v = ramp(t, w('dos') - 0.25, w('quema') - w('dos') + 0.45);
  return (<><V><Piso t={t} dim={0.7} /><Cuello t={t} x={470} y={1170} hot={0.25 + 0.75 * v} s={1.0} /><Crono x={820} y={560} v={v} s={0.85} /></V>
    <Tag t={t} t0={tc + 0.1} x={540} y={140} txt="ATASCADA EN LA GARGANTA" bg="#fff" col={OUT} fs={54} />
    <Tag t={t} t0={w('quema') - 0.1} x={360} y={300} txt="YA QUEMA" bg={BRASA} col="#fff" fs={60} /></>);
};

// dónde viene: juguete con luces, adorno de Navidad, control remoto (la pila resaltada)
const sg05: S = ({t, w}) => { const a1 = ramp(t, w('juguetes') - 0.2, 0.3), a2 = ramp(t, w('adornos') - 0.2, 0.3), a3 = ramp(t, w('controles') - 0.2, 0.3);
  const pop = (a: number) => 0.6 + 0.4 * a + 0.12 * Math.sin(Math.min(1, a) * Math.PI);
  return (<><V><Piso t={t} dim={0.45} />
    <g opacity={a1} transform={`translate(270,820) scale(${pop(a1) * 0.95}) translate(-270,-820)`}><Juguete t={t} x={270} y={820} /></g>
    <g opacity={a2} transform={`translate(800,780) scale(${pop(a2) * 0.95}) translate(-800,-780)`}><Adorno t={t} x={800} y={780} /></g>
    <g opacity={a3} transform={`translate(540,1180) scale(${pop(a3) * 0.75}) translate(-540,-1180)`}><Control t={t} x={540} y={1180} /></g></V>
    <Tag t={t} t0={L('g05').start - 0.2} x={540} y={120} txt="AQUÍ VIENEN LAS PILAS" bg={BRASA} col="#fff" fs={56} />
    <Tag t={t} t0={w('juguetes')} x={270} y={1040} txt="JUGUETES CON LUZ" bg="#fff" col={OUT} fs={38} />
    <Tag t={t} t0={w('adornos')} x={800} y={990} txt="ADORNOS" bg="#fff" col={OUT} fs={38} />
    <Tag t={t} t0={w('controles')} x={820} y={1270} txt="CONTROLES" bg="#fff" col={OUT} fs={38} /></>); };

// ¿cuál hay en tu casa? → debajo del árbol → vuelve al cuadro 0 (bucle)
const sg06: S = ({t, w}) => { const ta = w('Mira') - 0.12, t0b = w('árbol') + 0.45;
  if (t < ta) return (<><Mesa t={t} o3={1} o2={1} />
    <Banner t={t} t0={L('g06').start - 0.3} big="¿CUÁNTAS PILAS" small="HAY DEBAJO DE TU ÁRBOL?" y={130} col={BRASA} fs={84} /></>);
  if (t < t0b) return (<><Cam t={t} t0={ta} d={1.4} z0={1} z1={1.12} cx={540} cy={1200}><V><Arbol t={t} /></V></Cam>
    <Banner t={t} t0={ta} big="MIRA DEBAJO" small="DEL ÁRBOL" y={130} col={JADE} fs={84} /></>);
  return (<><Cero t={t - t0b} />
    <Banner t={t} t0={t0b} big="¿CUÁNTAS PILAS" small="HAY DEBAJO DE TU ÁRBOL?" y={130} col={BRASA} fs={84} /></>);
};

export const REGALOS_PELIGRO: Record<number, Meta> = {
  1: {title: ['3 cosas que vinieron en los regalos de ayer', ''], badge: '', audio: 'regalos_peligro_p1.m4a', tl: TL1, grain: 0.04, vignette: 0.35, noEnd: true, endcard: ['', '', '', ''], capY: 1470,
    keys: ['regalos', 'ayer', 'quemar', 'dentro', 'dos', 'horas', 'tres', 'bolitas', 'hidrogel', 'agua', 'cien', 'veces', 'barriga', 'imanes', 'chiquitos', 'intestino', 'rompen',
      'uno', 'pila', 'botón', 'garganta', 'quema', 'juguetes', 'luces', 'adornos', 'navidad', 'controles', 'casa', 'árbol'],
    scenes: {g01: sg01, g02: sg02, g03: sg03, g04: sg04, g05: sg05, g06: sg06}} as Meta,
};
