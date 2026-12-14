// «La cámara del taxi» — HISTORIA DE TERROR corta (16-dic). Guion en stories/taxi_camara/. Kit nuevo: src/cabina.tsx.
// Todo es la grabación de la cámara de cabina (visión nocturna). La cosa está en la silla de atrás DESDE EL PRIMER CUADRO, casi invisible;
// el retrovisor (colores reales) la muestra vacía; al final la cámara «realza» la imagen y se ve; luego rebobina al segundo 0 (bucle).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Meta, TL, clamp, ramp} from '../kit';
import {Cam, Banner} from '../info';
import {Cabin, Hud, clockAt, PhoneApp, Mirror} from '../cabina';
import p1 from '../data/taxi_camara_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>{children}</svg>;
const GIN = 6.55;          // la puerta se abre y Daniela entra
const Noise: React.FC<{t: number; a?: number}> = ({t, a = 0.12}) => <AbsoluteFill style={{opacity: a, mixBlendMode: 'screen',
  background: `repeating-radial-gradient(circle at ${(t * 997) % 1080}px ${(t * 613) % 1920}px, rgba(255,255,255,.35) 0 1px, transparent 1px 3px)`}} />;

// cuadro 0: la cabina con la banca de atrás «vacía» (la cosa casi invisible detrás del conductor) + la orden en grande
const t01: S = ({t}) => (<><Cam t={t} t0={0} d={3.8} z0={1.0} z1={1.07} cx={700} cy={1000}><V><Cabin t={t} girl={0} thing={0.3} /></V></Cam>
  <Hud t={t} clock={clockAt(t)} /><Noise t={t} />
  <Banner t={t} t0={-1} big="MIRA LA SILLA" small="DE ATRÁS 👀" y={250} col="#c1121f" /></>);
// se sube Daniela
const t02: S = ({t}) => { const door = t < GIN ? 0 : t < GIN + 1.2 ? ramp(t, GIN, 0.3) : 1 - ramp(t, GIN + 1.2, 0.3);
  return (<><V><Cabin t={t} door={door} girl={ramp(t, GIN + 0.2, 1.0)} thing={0.3} /></V><Hud t={t} clock={clockAt(t)} /><Noise t={t} /></>); };
// la app: viaje para DOS pasajeros
const t03: S = ({t, w}) => (<><Cam t={t} t0={L('t03').start} d={3} z0={1.0} z1={1.08} cy={1150}><V><PhoneApp t={t} t0={w('app') - 0.15} pax={2} /></V></Cam>
  <Hud t={t} clock={clockAt(t)} /><Noise t={t} /></>);
// diálogo: ella mira la silla de al lado (donde está la cosa)
const t04: S = ({t}) => (<><Cam t={t} t0={L('t04').start} d={4} z0={1.04} z1={1.1} cx={540} cy={1000}><V><Cabin t={t} thing={0.3} girlLook={0.6} look={0.2} /></V></Cam>
  <Hud t={t} clock={clockAt(t)} /><Noise t={t} /></>);
const t05: S = ({t}) => (<><Cam t={t} t0={L('t05').start} d={2} z0={1.1} z1={1.3} cx={360} cy={900}><V><Cabin t={t} thing={0.32} girlLook={1} talk={t < L('t05').end ? 1 : 0} /></V></Cam>
  <Hud t={t} clock={clockAt(t)} /><Noise t={t} /></>);
// el retrovisor: colores reales, la silla de al lado vacía
const t06: S = ({t, w}) => (<><Cam t={t} t0={L('t06').start} d={3} z0={1.3} z1={1.45} cy={900}><V><Mirror t={t} /></V></Cam>
  </>);
// la cámara sí: realce → se ve entera, inclinada hacia el conductor; luego rebobina al segundo 0
const t07: S = ({t, w}) => { const g = w('grabó'), rv = w('Vuelve');
  const en = ramp(t, g - 0.1, 0.5); const rewind = t > rv - 0.1;
  if (!rewind) return (<><Cam t={t} t0={g - 0.1} d={1.2} z0={1.0} z1={1.35} cx={760} cy={900}><V><Cabin t={t} thing={0.32 + 0.68 * en} lean={0.55 * en} bright={0.5 * en} girlLook={1} /></V></Cam>
    <Hud t={t} clock={clockAt(g)} freeze /><Noise t={t} a={0.18} /></>);
  const rk = clamp((t - rv) / 0.9); const tt = (1 - rk) * 20;
  return (<><AbsoluteFill style={{transform: `translateY(${rk < 1 ? Math.sin(t * 90) * 8 : 0}px)`}}><V><Cabin t={rk < 1 ? tt : 0.3} girl={rk < 1 ? 1 - rk : 0} thing={0.3} /></V></AbsoluteFill>
    {rk < 1 && <AbsoluteFill style={{background: 'repeating-linear-gradient(0deg, rgba(220,255,230,.25) 0 6px, transparent 6px 70px)', transform: `translateY(${(t * 1400) % 76}px)`}} />}
    <Hud t={t} clock={clockAt(rk < 1 ? tt : 0)} rew={rk < 1 ? 1 : 0} /><Noise t={t} a={0.2} />
    {rk >= 1 && <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}><ellipse cx={890} cy={900} rx={190} ry={480} fill="none" stroke="#ff2a2a" strokeWidth={10} strokeDasharray="34 20" opacity={0.5 + 0.5 * Math.sin(t * 8)} /></svg>}
    <Banner t={t} t0={rv + 0.9} big="¿LO VISTE?" small="VUELVE AL SEGUNDO 0" y={250} col="#c1121f" /></>);
};

export const TAXI_CAMARA: Record<number, Meta> = {
  1: {title: ['La cámara del taxi', ''], badge: '', audio: 'taxi_camara_p1.m4a', tl: TL1, grain: 0.12, vignette: 0.2, noEnd: true, capY: 1560,
    endcard: ['', '', '', ''],
    keys: ['cámara', 'taxi', 'bogotá', 'silla', 'atrás', 'dos', 'cuarenta', 'siete', 'sola', 'app', 'pasajeros', 'primero', 'retrovisor', 'nadie', 'grabó', 'primer', 'segundo', 'comenta'],
    scenes: {t01, t02, t03, t04, t05, t06, t07}} as Meta,
};
