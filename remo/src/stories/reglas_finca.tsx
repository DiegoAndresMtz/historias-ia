// «Reglas de la finca» (El que imita, estilo vector plano). Guion y voz en stories/reglas_finca/.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Meta, TL, wordTime, clamp, ramp, Flash} from '../kit';
import {Push, Glitch, Young, Abuelo, Door, Bedroom, UnderTable, WindowOut, Portrait, Clock, Timer, Rule, Inset} from '../flat';
import p1 from '../data/reglas_finca_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL & {amp: number[]};
const WT = (sc: string, tok: string) => wordTime(TL1, sc, tok);
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;

const r01: S = ({t, w}) => (   // la puerta: algo rasca y llora; luz por debajo con sombras de patas
  <Push t={t} t0={0} d={5.2} z0={1.0} z1={1.18} cy={1300}><Door t={t} feet="paws" scratch={t > w('rascando') - 0.2 ? 1 : 0.3} shake={t > w('rascando') && t < w('rascando') + 1.2 ? 0.8 : 0} /></Push>);
const r02: S = ({t, w}) => (   // pero tu perra está aquí, dormida a tus pies
  <Push t={t} t0={L('r02').start} d={2.6} z0={1.0} z1={1.25} cx={800} cy={1060}><Bedroom t={t} /></Push>);
const r03: S = ({t, w}) => { const ab = w('abuelo');   // te despiertas: tu cara, y el abuelo en el círculo
  return (<><Push t={t} t0={L('r03').start} d={6} z0={1.05} z1={1.15}><Young t={t} expr={t < L('r03').start + 0.6 ? 'sleep' : t < L('r03').start + 2 ? 'worry' : 'scared'} look={t > ab ? 0.6 : -0.2} /></Push>
    <Inset t={t} t0={ab} red={false}><div style={{filter: 'sepia(0.85)'}}><Abuelo t={t} bg="#3a2c1c" /></div></Inset></>); };
const r04: S = ({t, w}) => (   // regla 1 sobre la puerta con cadena
  <><Push t={t} t0={L('r04').start} d={4} z0={1.1} z1={1.2} cy={1000}><Door t={t} feet="paws" scratch={0.5} /></Push>
    <Rule t={t} t0={w('uno') - 0.1} n={1} title="NO LE ABRAS" sub="LO QUE LLORA AFUERA NO ES TU PERRA" /></>);
const r05: S = ({t, w}) => { const nm = w('nombre');   // el llanto se detiene… las sombras ahora son de pies
  return (<Push t={t} t0={L('r05').start} d={4.2} z0={1.15} z1={1.4} cy={1480}><Door t={t} feet={t > nm - 0.3 ? 'feet' : 'none'} light={t > nm - 0.3 ? 1 : 0.6} /></Push>); };
const r06: S = ({t, w}) => { const mj = w('Mijo');   // «Mijo, ábrame»: golpes en la puerta; en el círculo, lo que hay afuera
  return (<><Push t={t} t0={L('r06').start} d={2.6} z0={1.2} z1={1.3} cy={900} shake={t > mj && t < mj + 1.1 ? 0.6 : 0}><Door t={t} feet="feet" shake={t > mj && t < mj + 1.1 ? 1 : 0} /></Push>
    <Inset t={t} t0={L('r06').start + 0.3}><Glitch t={t} on={0.6}><Abuelo t={t} cosa /></Glitch></Inset></>); };
const r07: S = ({t, w}) => (   // regla 2: no contestes; te tapas la boca
  <><Push t={t} t0={L('r07').start} d={6} z0={1.0} z1={1.12}><Young t={t} expr={t > w('aprende') ? 'terror' : 'hush'} look={0.5} /></Push>
    <Rule t={t} t0={w('dos') - 0.1} n={2} title="NO CONTESTES" sub="AUNQUE SUENE A ALGUIEN QUE QUIERES" /></>);
const r08: S = ({t, w}) => { const mu = w('murió');   // Canela temblando debajo de la mesa → el retrato del abuelo
  if (t < mu - 0.5) return <Push t={t} t0={L('r08').start} d={3.5} z0={1.0} z1={1.15} cx={560} cy={1750}><UnderTable t={t} /></Push>;
  return <Push t={t} t0={mu - 0.5} d={3} z0={1.0} z1={1.1}><Portrait t={t} flick={1} /></Push>; };
const r09: S = ({t, w}) => (   // regla 3: no te asomes por la ventana
  <><Push t={t} t0={L('r09').start} d={3.2} z0={1.0} z1={1.1}><WindowOut t={t} show={false} /></Push>
    <Rule t={t} t0={w('tres') - 0.1} n={3} title="NO TE ASOMES" sub="POR LA VENTANA" /></>);
const r10: S = ({t, w}) => { const mi = w('Mirándote'), as = w('asomaste');   // ya te asomaste: en cuatro patas en el corredor → susto
  if (t >= mi - 0.05) { const k = ramp(t, mi, 0.25);
    return (<AbsoluteFill style={{background: '#000'}}><Push t={t} t0={mi} d={0.35} z0={1.25} z1={1.6} cy={950} shake={1}>
      <Glitch t={t} on={1}><Abuelo t={t} cosa scream={k} tilt={Math.sin(t * 20) * 4} bg="#2a0505" /></Glitch></Push>
      <Flash t={t} at={mi} col="255,30,30" d={0.35} /></AbsoluteFill>); }
  return <Push t={t} t0={as} d={3} z0={1.0} z1={1.25} cx={760} cy={1050}><WindowOut t={t} crawl={ramp(t, as, mi - as)} near={ramp(t, mi - 1.2, 1.1) * 0.25} /></Push>; };
const r11: S = ({t}) => (   // pregunta final sobre la cosa quieta, mirándote
  <Push t={t} t0={L('r11').start} d={8} z0={1.0} z1={1.08}><Glitch t={t} on={0.25}><Abuelo t={t} cosa tilt={8} bg="#0c0606" /></Glitch></Push>);

// interfaz: reloj 3:00 todo el tiempo; cuenta regresiva desde «un minuto» hasta 10 s en «diez segundos»
const Hud: React.FC<{t: number}> = ({t}) => {
  const t0 = WT('r03', 'minuto'), t1 = WT('r11', 'diez'), end = TL1.END;
  const secs = t < t1 ? 60 - 50 * clamp((t - t0) / (t1 - t0)) : 10 - 10 * clamp((t - t1) / (end - t1));
  const mi = WT('r10', 'Mirándote'); if (t > mi - 0.05 && t < mi + 1.3) return null;
  return (<><Clock />{t > t0 - 0.1 && <Timer secs={secs} a={ramp(t, t0 - 0.1, 0.3)} />}</>);
};

export const REGLAS_FINCA: Record<number, Meta> = {
  1: {title: ['Reglas de la finca', ''], badge: 'PARTE 1', audio: 'reglas_finca_p1.m4a', tl: TL1, grain: 0.05,
    endcard: ['¿QUÉ HACES?', 'Le contestas', 'Apagas todo y te escondes con Canela', 'PARTE 2 HOY · SÍGUEME'],
    keys: ['tres', 'mañana', 'perra', 'llorando', 'rascando', 'aquí', 'dormida', 'pies', 'reglas', 'minuto', 'uno', 'abras', 'nombre', 'dos', 'voz', 'contestes',
      'aprende', 'canela', 'temblando', 'murió', 'meses', 'ventana', 'asomaste', 'abuelo', 'cuatro', 'patas', 'mirándote', 'diez', 'segundos', 'a', 'b', 'comenta'],
    scenes: {r01, r02, r03, r04, r05, r06, r07, r08, r09, r10, r11}, overlay: Hud} as Meta,
};
