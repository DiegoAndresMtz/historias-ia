// «Reglas de la finca» (El que imita, estilo vector plano). Guion y voz en stories/reglas_finca/.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Meta, TL, wordTime, clamp, ramp, Flash} from '../kit';
import {Push, Glitch, Young, Abuelo, Door, Bedroom, UnderTable, WindowOut, Portrait, Clock, Timer, Rule, Inset, Canela, UnderBed, Phone, CosaPerra, Collar, Finca} from '../flat';
import p1 from '../data/reglas_finca_p1.json'; import p2 from '../data/reglas_finca_p2.json'; import p3 from '../data/reglas_finca_p3.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL & {amp: number[]}, TL2 = p2 as unknown as TL, TL3 = p3 as unknown as TL;
const ALL = [TL1, TL2, TL3];
const tlOf = (sc: string) => ALL.find(x => x.lines.some(l => l.scene === sc))!;
const WT = (sc: string, tok: string) => wordTime(tlOf(sc), sc, tok);
const L = (sc: string) => tlOf(sc).lines.find(l => l.scene === sc)!;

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

// interfaz: reloj arriba a la izquierda; cuenta regresiva arriba a la derecha (de a «desde» hasta b «hasta» entre dos palabras, luego a 0 al final)
const mkHud = (tl: TL, clock: (t: number) => string, from: [string, string, number], to: [string, string, number], hide: [string, string][] = [], stop?: [string, string]): React.FC<{t: number}> => ({t}) => {
  const t0 = WT(from[0], from[1]), t1 = WT(to[0], to[1]), end = tl.END;
  const secs = t < t1 ? from[2] - (from[2] - to[2]) * clamp((t - t0) / (t1 - t0)) : to[2] - to[2] * clamp((t - t1) / (end - t1));
  for (const [sc, tok] of hide) { const h = WT(sc, tok); if (t > h - 0.05 && t < h + 1.3) return null; }
  const stopped = stop && t > WT(stop[0], stop[1]);
  return (<><Clock label={clock(t)} />{t > t0 - 0.1 && !stopped && <Timer secs={secs} a={ramp(t, t0 - 0.1, 0.3)} />}</>);
};
const Hud1 = mkHud(TL1, () => '3:00', ['r03', 'minuto', 60], ['r11', 'diez', 10], [['r10', 'Mirándote']]);

// ================= PARTE 2 =================
const s01: S = ({t}) => <Push t={t} t0={0} d={5} z0={1.05} z1={1.15} cy={1500}><UnderBed t={t} /></Push>;
const s02: S = ({t}) => <Push t={t} t0={L('s02').start} d={5} z0={1.0} z1={1.1}><WindowOut t={t} show={false} pass={(t - L('s02').start - 1.2) / 2.6} /></Push>;
const s03: S = ({t, w}) => (<><Push t={t} t0={L('s03').start} d={5.5} z0={1.0} z1={1.12}><Young t={t} expr="scared" look={-0.4} bg="#070a14" light="#6f8cff" /></Push>
  <Rule t={t} t0={w('cuatro') - 0.1} n={4} title="NO PRENDAS EL CELULAR" sub="LA LUZ LE DICE DÓNDE ESTÁS" /></>);
const s04: S = ({t, w}) => <Push t={t} t0={L('s04').start} d={4.5} z0={1.0} z1={1.15} cy={850}><Phone t={t} t0={w('vibra') - 0.1} from="Mamá" msg="mijo, voy llegando|a la finca" /></Push>;
const s05: S = ({t, w}) => (<><Push t={t} t0={L('s05').start} d={5} z0={1.05} z1={1.2} cy={1200}><Door t={t} feet="none" light={0.5} /></Push>
  <Rule t={t} t0={w('cinco') - 0.1} n={5} title="NADIE LLEGA ANTES DEL GALLO" sub="NADIE" /></>);
const s06: S = ({t, w}) => { const c = w('carro'), co = w('corredor');
  return <Push t={t} t0={L('s06').start} d={4.8} z0={1.0} z1={1.12}><WindowOut t={t} show={false} car={ramp(t, c - 1.2, 1.2)} mom={t > co - 0.4 ? ramp(t, co - 0.4, 2.5) : -1} /></Push>; };
const s07: S = ({t, w}) => <Push t={t} t0={L('s07').start} d={3.4} z0={1.15} z1={1.3} cy={1450} shake={0.15}><Door t={t} feet="feet" light={1} /></Push>;
const s08: S = ({t, w}) => { const co = w('corriendo'), run = ramp(t, co, 1.0);
  if (t > co - 0.05 && t < co + 0.45) return <Glitch t={t} on={1}><CosaPerra t={t} scream={1} bg="#2a0505" /></Glitch>;
  return (<Push t={t} t0={L('s08').start} d={4.6} z0={1.0} z1={1.1} cy={1400}><Door t={t} feet="feet">
    <Canela t={t} mode="stand" x={820 - 280 * run} y={1640} s={0.9} flip={false} /></Door></Push>); };
const s09: S = ({t}) => <Push t={t} t0={L('s09').start} d={8} z0={1.0} z1={1.06} cy={1400}><Door t={t} feet="feet" scratch={1}><Canela t={t} mode="stand" x={540} y={1640} s={0.9} /></Door></Push>;
const Hud2 = mkHud(TL2, () => '3:15', ['s01', 'cuarto', 50], ['s09', 'cinco', 5], [['s08', 'corriendo']]);

// ================= PARTE 3 =================
const t01: S = ({t}) => <Push t={t} t0={0} d={5} z0={1.0} z1={1.12} cy={1450}><Door t={t} feet="feet" scratch={1}><Canela t={t} mode="stand" x={540} y={1640} s={0.9} /></Door></Push>;
const t02: S = ({t, w}) => <Push t={t} t0={L('t02').start} d={4.5} z0={1.0} z1={1.18} cy={900}><Door t={t} feet="none" light={0} open={ramp(t, w('sola') - 0.3, 1.6)} /></Push>;
const t03: S = ({t, w}) => (<><Push t={t} t0={L('t03').start} d={6} z0={1.0} z1={1.12}><Young t={t} expr="sleep" bg="#05060b" light="#6f8cff" /></Push>
  <Rule t={t} t0={w('seis') - 0.1} n={6} title="CIERRA LOS OJOS" sub="HASTA QUE CANTE EL GALLO" /></>);
const t04: S = ({t, w}) => { const pe = w('persona');
  return <UnderBed t={t} dog={false} legs={t < pe - 0.2 ? 'paws' : 'feet'} walk={t < pe - 0.2 ? ramp(t, L('t04').start, pe - L('t04').start) : ramp(t, pe - 0.2, 2.6) * 0.7} />; };
const t05: S = ({t, w}) => { const ca = w('cara');
  if (t > ca - 0.05) return <Push t={t} t0={ca} d={0.4} z0={1.2} z1={1.5} cy={900} shake={t < ca + 1.1 ? 1 : 0.2}><Glitch t={t} on={t < ca + 1.1 ? 1 : 0.4}><CosaPerra t={t} scream={ramp(t, ca, 0.2) * (t < ca + 1.6 ? 1 : 0.3)} /></Glitch></Push>;
  return <UnderBed t={t} dog={false} legs="feet" walk={0.7} peek={ramp(t, w('agacha'), 1.4)}><CosaPerra t={t} bg="#00000000" /></UnderBed>; };
const t06: S = ({t}) => <Push t={t} t0={L('t06').start} d={2.4} z0={1.3} z1={1.45} cy={1000}><Glitch t={t} on={0.4}><CosaPerra t={t} talk={Math.abs(Math.sin(t * 9))} /></Glitch></Push>;
const t07: S = ({t, w}) => { const g = w('gallo'); const beat = Math.pow(Math.abs(Math.sin(t * 3.2)), 8);
  if (t < g - 0.1) return <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 50%, rgba(120,0,0,${0.15 + 0.35 * beat}) 0%, #000 70%)`}} />;
  return <AbsoluteFill style={{opacity: ramp(t, g - 0.1, 1.2)}}><Bedroom t={t} day empty /></AbsoluteFill>; };
const t08: S = ({t, w}) => <Push t={t} t0={L('t08').start} d={6.5} z0={1.0} z1={1.1}>{t < w('nunca') - 0.3 ? <Bedroom t={t} day empty /> : <Door t={t} feet="none" day open={1} light={0} />}</Push>;
const t09: S = ({t}) => <Push t={t} t0={L('t09').start} d={6.5} z0={1.0} z1={1.18} cy={1400}><Collar t={t} /></Push>;
const t10: S = ({t}) => <Push t={t} t0={L('t10').start} d={11} z0={1.0} z1={1.08}><Finca t={t} /></Push>;
const Hud3 = mkHud(TL3, (t) => t > WT('t07', 'gallo') ? '5:30' : '3:40', ['t01', 'ir', 30], ['t07', 'gallo', 0.4], [['t05', 'cara']], ['t07', 'gallo']);

export const REGLAS_FINCA: Record<number, Meta> = {
  1: {title: ['Reglas de la finca', ''], badge: 'PARTE 1', audio: 'reglas_finca_p1.m4a', tl: TL1, grain: 0.05,
    endcard: ['¿QUÉ HACES?', 'Le contestas', 'Apagas todo y te escondes con Canela', 'PARTE 2 HOY · SÍGUEME'],
    keys: ['tres', 'mañana', 'perra', 'llorando', 'rascando', 'aquí', 'dormida', 'pies', 'reglas', 'minuto', 'uno', 'abras', 'nombre', 'dos', 'voz', 'contestes',
      'aprende', 'canela', 'temblando', 'murió', 'meses', 'ventana', 'asomaste', 'abuelo', 'cuatro', 'patas', 'mirándote', 'diez', 'segundos', 'a', 'b', 'comenta'],
    scenes: {r01, r02, r03, r04, r05, r06, r07, r08, r09, r10, r11}, overlay: Hud1} as Meta,
  2: {title: ['Reglas de la finca', ''], badge: 'PARTE 2', audio: 'reglas_finca_p2.m4a', tl: TL2, grain: 0.05,
    endcard: ['¿QUÉ HACES?', 'Agarras a Canela', 'La dejas ir', 'EL FINAL SALE HOY · SÍGUEME'],
    keys: ['cama', 'cuatro', 'luz', 'celular', 'vibra', 'mamá', 'llegando', 'cinco', 'gallo', 'nadie', 'carro', 'frío', 'cola', 'corriendo', 'segundos', 'a', 'b', 'comenta'],
    scenes: {s01, s02, s03, s04, s05, s06, s07, s08, s09}, overlay: Hud2} as Meta,
  3: {title: ['Reglas de la finca', ''], badge: 'FINAL', audio: 'reglas_finca_p3.m4a', tl: TL3, grain: 0.05,
    endcard: ['¿LE HABRÍAS ABIERTO?', 'Sí, era Canela', 'Nunca', 'SÍGUEME PARA MÁS REGLAS'],
    keys: ['sola', 'cadena', 'quitaste', 'seis', 'ojos', 'gallo', 'perro', 'persona', 'cama', 'cara', 'canela', 'llegué', 'trescientos', 'vacía', 'nunca', 'collar', 'forma', 'nadie', 'a', 'b', 'comenta'],
    scenes: {t01, t02, t03, t04, t05, t06, t07, t08, t09, t10}, overlay: Hud3} as Meta,
};
