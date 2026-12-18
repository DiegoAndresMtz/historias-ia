// «3 pruebas de miedo para hacer ahora mismo» — DATOS DE MIEDO con participación (20-dic). Guion en stories/tres_pruebas/. Kit nuevo: src/prueba.tsx.
import React from 'react';
import {Meta, TL, clamp, ramp, ease} from '../kit';
import {Tag} from '../deep';
import {Negativo, Punto, Cuenta, Claro, Ciego, Pasos, OjoCorte, Bano, Cincuenta, INK} from '../prueba';
import p1 from '../data/tres_pruebas_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>{children}</svg>;
const FIN = L('p03').start - 0.1;                       // aquí se va la imagen y queda la pantalla clara
// prueba 1: el negativo QUIETO (nada se mueve cerca del punto) y la cuenta
const Uno: React.FC<{t: number}> = ({t}) => t < FIN ? (<><V><Negativo /><Cuenta t={t} fin={FIN} y={1660} /><Punto /></V><Tag t={t} t0={-1} x={540} y={80} txt="MIRA EL PUNTO ROJO" bg="#ff1220" col="#fff" fs={78} /><Tag t={t} t0={-1} x={540} y={218} txt="10 SEGUNDOS SIN PARPADEAR" bg={INK} col="#fff" fs={54} /></>)
  : (<><V><Claro /></V><Tag t={t} t0={FIN + 0.9} x={540} y={80} txt="PARPADEA: AHÍ ESTÁ" bg={INK} col="#fff" fs={84} /></>);
const p01: S = ({t}) => <Uno t={t} />;
// prueba 2: punto ciego del ojo derecho
const p04: S = ({t, w}) => { const c = w('Ahí') - 0.15; if (t > c) return (<><V><OjoCorte t={t} k={ramp(t, w('hueco') - 0.15, 0.2)} tapa={ease((t - w('tapa') + 0.15) / 0.2)} /></V><Tag t={t} t0={c} x={540} y={90} txt="TU PUNTO CIEGO" bg="#ffd23f" col={INK} fs={100} /></>);
  return (<><V><Ciego /><Pasos t={t} a={w('tápate') - 0.1} b={w('acércate') - 0.1} /></V><Tag t={t} t0={-1} x={540} y={90} txt="TAPA TU OJO IZQUIERDO" bg="#fff" col={INK} fs={66} /><Tag t={t} t0={w('mira') - 0.1} x={540} y={218} txt="MIRA SOLO LA CRUZ" bg={INK} col="#fff" fs={74} /><Tag t={t} t0={w('despacio') - 0.1} x={540} y={346} txt="Y ACÉRCATE A 20 CM" bg="#e5194f" col="#fff" fs={74} /></>); };
const p05: S = ({t, w}) => { const c = w('experimento') - 0.2; if (t < c) { const s = L('p05').start, m = ramp(t, w('poca') - 0.1, 1.2) * (0.85 + 0.15 * Math.sin(t * 3)); const z = 1 + 0.42 * ease((t - s) / 3.4); return (<><div style={{position: 'absolute', inset: 0, transformOrigin: '540px 800px', transform: `scale(${z})`}}><V><Bano t={t} m={m} /></V></div><Tag t={t} t0={s - 0.1} x={540} y={90} txt="ESPEJO + POCA LUZ" bg="#ffd23f" col={INK} fs={84} /><Tag t={t} t0={w('diez') - 0.1} x={540} y={230} txt="10 MINUTOS" bg={INK} col="#fff" fs={84} /></>); }
  const n = Math.round(24 * ramp(t, w('casi') - 0.1, 1.0)); return (<><V><Cincuenta t={t} t0={c} mon={n} pad={0} /></V><Tag t={t} t0={c} x={540} y={90} txt={`${n} DE 50`} bg="#8fae9a" col={INK} fs={130} /><Tag t={t} t0={w('monstruo') - 0.1} x={540} y={282} txt="VIERON UN MONSTRUO" bg="#fff" col={INK} fs={66} /></>); };
const p06: S = ({t, w}) => { const s = L('p06').start; const n = Math.round(5 * ramp(t, w('uno') - 0.1, 0.8)); return (<><V><Cincuenta t={t} t0={-9} mon={24} pad={Math.max(1, n)} /></V><Tag t={t} t0={s - 0.4} x={540} y={90} txt={`${n} DE 50`} bg="#f4e6c0" col={INK} fs={130} />{t < w('ya') - 0.1 && <Tag t={t} t0={w('papá') - 0.15} x={540} y={282} txt="VIERON A PAPÁ O MAMÁ" bg="#fff" col={INK} fs={66} />}<Tag t={t} t0={w('ya') - 0.1} x={540} y={282} txt="YA ESTABAN MUERTOS" bg="#e5194f" col="#fff" fs={66} /></>); };
const p07: S = ({t, w}) => { const s = L('p07').start; return (<><V><Negativo /><Punto /></V><Tag t={t} t0={s - 0.3} x={540} y={80} txt="¿NO LA VISTE?" bg="#ff1220" col="#fff" fs={100} /><Tag t={t} t0={w('Vuelve') - 0.1} x={540} y={236} txt="VUELVE AL PUNTO ROJO" bg={INK} col="#fff" fs={64} /></>); };

export const TRES_PRUEBAS: Record<number, Meta> = {
  // sin viñeta ni grano: la pantalla clara tiene que ser pareja para que se vea la postimagen; sin subtítulos durante la prueba 1 (leer mueve los ojos)
  1: {title: ['', ''], badge: '', audio: 'tres_pruebas_p1.m4a', tl: TL1, grain: 0, vignette: 0, noEnd: true, noCut: true, capY: (t: number) => t < FIN ? -900 : 1440, endcard: ['', '', '', ''],
    keys: ['ves', 'video', 'ojos', 'tápate', 'izquierdo', 'cruz', 'acércate', 'muñeca', 'desaparece', 'hueco', 'cerebro', 'tapa', 'espejo', 'luz', 'diez', 'minutos', 'mitad', 'monstruo', 'papá', 'mamá', 'muertos'],
    scenes: {p01, p02: p01, p02a: p01, p02b: p01, p02c: p01, p03: p01, p04, p05, p06, p07}} as Meta,
};
