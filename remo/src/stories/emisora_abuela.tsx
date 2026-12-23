// «Mi abuela llamó a la emisora» — TERROR CORTO en «llamada a la emisora del pueblo» (25-dic). Guion en stories/emisora_abuela/. Kit nuevo: src/emisora.tsx.
import React from 'react';
import {Meta, TL, ramp, ease, clamp} from '../kit';
import {Cam, Banner} from '../info';
import {Cocina, Cabina, Radio, RadioDefs, Gafas, Mama, Astillas, Esteban, Pasillo, Telefono, ANIL, ANIL2, YEMA, lerp} from '../emisora';
import p1 from '../data/emisora_abuela_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL & {amp: number[]};
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>{children}</svg>;
// la rejilla del radio late solo con las voces que salen por el radio (locutor, abuela, la voz de Esteban por el radio)
const RADIO_V = new Set(['C', 'D', 'O']);
const ampAt = (t: number) => { const l = TL1.lines.find(x => t >= x.start && t < x.end); if (!l || !RADIO_V.has((l as any).voice)) return 0; return TL1.amp[Math.floor(t * 30)] ?? 0; };

// cuadro 0 y bucle: la cocina antes del amanecer, el radio prendido adelante… y al fondo la puerta de atrás ya abierta, con las pantuflas en el umbral
const s01: S = ({t, w}) => (<><Cam t={t} t0={0} d={3.9} z0={1} z1={1.06} cx={480} cy={1000}><V><Cocina t={t} door={1} slip={1} tune={ramp(t, w('emisora') - 0.1, 0.7)} amp={0.15 + 0.1 * Math.sin(t * 9)} /></V></Cam>
  <Banner t={t} t0={-1} big="MI ABUELA MURIÓ EN MARZO" y={120} col="#c8302c" fs={60} />
  <Banner t={t} t0={-1} big="HOY LLAMÓ A LA EMISORA" y={290} col={ANIL2} fs={58} /></>);

// la emisora: AL AIRE
const s02: S = ({t}) => { const s0 = L('e02').start - 0.4; return (<Cam t={t} t0={s0} d={3} z0={1} z1={1.08} cx={540} cy={800}><V><Cabina t={t} fader={lerp(0.2, 0.8, (t - s0) / 0.5)} line={1} /></V></Cam>); };

// la voz de la abuela sale por el radio; al lado, sus gafas y su camándula
const s03: S = ({t}) => { const s0 = L('e03').start - 0.4; const a = ampAt(t);
  return (<Cam t={t} t0={s0} d={3.4} z0={1} z1={1.1} cx={500} cy={1000}><V><RadioDefs /><rect x={-200} y={-200} width={1480} height={2320} fill={ANIL} />
    <rect x={-200} y={1180} width={1480} height={940} fill="url(#em-crochet)" /><rect x={-200} y={1180} width={1480} height={940} fill="#000" opacity={0.25} />
    <circle cx={480} cy={900} r={640} fill="url(#em-yema)" />
    <Radio t={t} x={470} y={900} s={1.25} amp={a} glow={1} />
    <Gafas x={700} y={1330} s={1.05} /></V></Cam>); };

// la mamá suelta la taza: se revienta en la baldosa
const s04: S = ({t, w}) => { const so = w('soltó') - 0.05, imp = so + 0.42, era = w('Era') - 0.15;
  const Wall = () => (<><RadioDefs /><rect x={-200} y={-200} width={1480} height={2320} fill={ANIL} /><rect x={-200} y={1420} width={1480} height={700} fill="url(#em-tile)" />
    <rect x={640} y={1080} width={600} height={340} fill="#d9d2c4" stroke="#1b1530" strokeWidth={10} /><rect x={660} y={1100} width={560} height={30} fill="#3a3a44" /></>);
  if (t < imp || t >= era) { const sh = t >= era ? 1 : ramp(t, w('mamá') - 0.2, 0.3);
    return (<Cam t={t} t0={t >= era ? era : L('e04').start - 0.4} d={t >= era ? 1.5 : 2} z0={t >= era ? 1.12 : 1} z1={t >= era ? 1.2 : 1.05} cx={480} cy={700}><V><Wall />
      <Mama t={t} x={470} y={520} s={0.95} shock={sh} drop={t >= era ? 1 : clamp((t - so) / 0.5)} />{t >= era && <Astillas k={1} x={700} y={1560} />}</V></Cam>); }
  return (<Cam t={t} t0={imp} d={0.25} z0={1.06} z1={1} cx={540} cy={1300} shake={t < imp + 0.3 ? 0.7 : 0}><V><RadioDefs /><rect x={-200} y={-200} width={1480} height={2320} fill="url(#em-tile)" /><rect x={-200} y={-200} width={1480} height={2320} fill="#000" opacity={0.2} />
    <path d="M200 -200 Q260 300 300 600 L460 600 Q420 300 420 -200 Z" fill="#8c4a2a" opacity={0.0} />
    <Astillas k={(t - imp) / 0.9} x={540} y={1150} /></V></Cam>); };

// el locutor se acerca al micrófono
const s05: S = ({t}) => { const s0 = L('e05').start - 0.4; return (<Cam t={t} t0={s0} d={2.4} z0={1.08} z1={1.2} cx={540} cy={760}><V><Cabina t={t} fader={0.8} lean={ease((t - s0) / 1)} line={1} /></V></Cam>); };

// «del cuarto de atrás»: el pasillo, la puerta cerrada
const s06: S = ({t, w}) => { const s0 = L('e06').start - 0.4; return (<Cam t={t} t0={s0} d={3.2} z0={1} z1={1.16} cx={540} cy={950}><V><RadioDefs /><Pasillo t={t} open={0} /></V></Cam>); };

// Esteban en la cocina, junto al teléfono de la pared
const s07: S = ({t, w}) => { const s0 = L('e07').start - 0.4, c = w('cocina') - 0.2; const look = t < w('Y') - 0.1 ? -1 : t < c ? -0.3 : 0;
  return (<Cam t={t} t0={s0} d={3.6} z0={1} z1={1.06} cx={600} cy={800}><V><RadioDefs /><rect x={-200} y={-200} width={1480} height={2320} fill={ANIL} />
    {[...Array(8)].map((_, i) => <rect key={i} x={(i * 337) % 1080} y={(i * 211) % 1100} width={140} height={26} rx={12} fill="#5d64a3" opacity={0.45} />)}
    <rect x={-200} y={1240} width={1480} height={900} fill={ANIL2} />
    <Telefono t={t} x={190} y={640} s={0.95} ring={0} />
    <Esteban t={t} x={640} y={560} s={0.95} look={look} mouth={t < L('e07').end ? 'talk' : 'closed'} amp={TL1.amp[Math.floor(t * 30)] ?? 0} fear={0.35} /></V></Cam>); };

// «que salude el nieto, pues»… y silencio en la emisora
const s08: S = ({t}) => { const s0 = L('e08').start - 0.4, e = L('e08').end; return (<Cam t={t} t0={s0} d={2.2} z0={1.12} z1={1.26} cx={540} cy={1700}><V><Cabina t={t} fader={0.8} lean={1} line={1} dark={0.5 * ramp(t, e + 0.1, 0.4)} /></V></Cam>); };

// sale MI voz por el radio. Yo tengo la boca cerrada.
const s09: S = ({t}) => { const s0 = L('e09').start - 0.4; const a = ampAt(t);
  return (<Cam t={t} t0={s0} d={2.4} z0={1} z1={1.12} cx={600} cy={640}><V><RadioDefs /><rect x={-200} y={-200} width={1480} height={2320} fill="#2a2d57" />
    <circle cx={260} cy={1500} r={700} fill="url(#em-yema)" />
    <Esteban t={t} x={620} y={560} s={1.45} look={-0.6} mouth="tight" glow={1} fear={1} />
    <Radio t={t} x={170} y={1720} s={0.95} amp={a} glow={1} /></V></Cam>); };

// la puerta de atrás se abre sola: en el umbral, las pantuflas de la abuela
const s10: S = ({t, w}) => { const s0 = L('e10').start - 0.4, p = w('puerta') - 0.2, ab = w('abriendo'); const op = ease((t - p) / 1.8);
  return (<Cam t={t} t0={p} d={3.2} z0={1} z1={1.22} cx={540} cy={1100}><V><RadioDefs /><Pasillo t={t} open={op} slip={ramp(t, ab - 0.2, 0.6)} step={ramp(t, ab + 0.9, 0.5)} /></V></Cam>); };

// ahora suena el teléfono de la cocina → vuelve a la imagen del cuadro 0
const s11: S = ({t, w}) => { const s0 = L('e11').start - 0.4, r = w('suena') - 0.15, q = w('¿Contestarías?') - 0.1;
  return (<><Cam t={t} t0={s0} d={4} z0={1.08} z1={1} cx={300} cy={800}><V><Cocina t={t} door={1} slip={1} ring={t > r ? 1 : 0} amp={0.15 + 0.1 * Math.sin(t * 9)} /></V></Cam>
    <Banner t={t} t0={q} big="¿CONTESTARÍAS?" y={150} col="#c8302c" fs={84} /></>); };
void YEMA;

export const EMISORA_ABUELA: Record<number, Meta> = {
  1: {title: ['Mi abuela llamó a la emisora', ''], badge: '', audio: 'emisora_abuela_p1.m4a', tl: TL1, grain: 0.05, vignette: 0.35, noEnd: true, capY: 1450, endcard: ['', '', '', ''],
    keys: ['abuela', 'murió', 'marzo', 'emisora', 'pueblo', 'navidad', 'llama', 'eloísa', 'nieto', 'esteban', 'taza', 'voz', 'dónde', 'cuarto', 'atrás', 'él', 'teléfono', 'cocina', 'salude', 'nada', 'puerta', 'abriendo'],
    scenes: {e01: s01, e02: s02, e03: s03, e04: s04, e05: s05, e06: s06, e07: s07, e08: s08, e09: s09, e10: s10, e11: s11}} as Meta,
};
