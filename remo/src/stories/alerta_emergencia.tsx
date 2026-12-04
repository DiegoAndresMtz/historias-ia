// «Alerta de emergencia» (formato 1f: vector plano + reglas). Guion y voz en stories/alerta_emergencia/.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Meta, TL, wordTime, clamp, ramp, Flash} from '../kit';
import {Push, Glitch, Young, Door, Clock, Timer, Rule, Inset, AlertPhone, Building, FlacoFace, Gloria, Peephole, Keys, Fingers, CandleHall} from '../flat';
import p1 from '../data/alerta_emergencia_p1.json'; import p2 from '../data/alerta_emergencia_p2.json'; import p3 from '../data/alerta_emergencia_p3.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL, TL2 = p2 as unknown as TL, TL3 = p3 as unknown as TL;
const ALL = [TL1, TL2, TL3];
const tlOf = (sc: string) => ALL.find(x => x.lines.some(l => l.scene === sc))!;
const WT = (sc: string, tok: string) => wordTime(tlOf(sc), sc, tok);
const L = (sc: string) => tlOf(sc).lines.find(l => l.scene === sc)!;

const ALERTA1 = ['NO MIRE POR', 'LA VENTANA.', 'Siga las reglas', 'hasta el amanecer.', 'No responda a nadie.'];
// susto: la cosa flaca en primer plano, gritando, con glitch y flash rojo
const Scare: React.FC<{t: number; at: number}> = ({t, at}) => (<AbsoluteFill style={{background: '#000'}}>
  <Push t={t} t0={at} d={0.35} z0={1.2} z1={1.5} cy={900} shake={t < at + 1.2 ? 1 : 0.3}>
    <Glitch t={t} on={t < at + 1.2 ? 1 : 0.5}><FlacoFace t={t} scream={ramp(t, at, 0.2) * (t < at + 1.6 ? 1 : 0.4)} bg="#2a0505" /></Glitch></Push>
  <Flash t={t} at={at} col="255,30,30" d={0.4} /></AbsoluteFill>);

// ================= PARTE 1 =================
const a01: S = ({t, w}) => <Push t={t} t0={0} d={6} z0={1.2} z1={1.35} cy={820}><AlertPhone t={t} t0={0} head="ALERTA DE EMERGENCIA" time="3:00" lines={ALERTA1} /></Push>;
const a02: S = ({t, w}) => { const pa = w('pared'), fl = w('flaco');
  if (t > pa - 0.05) return <Scare t={t} at={pa} />;
  return <Push t={t} t0={L('a02').start} d={pa - L('a02').start} z0={1.0} z1={1.35} cx={640} cy={1500}><Building t={t} climb={0.05 + 0.12 * ramp(t, fl - 1, 2.5)} /></Push>; };
const a03: S = ({t, w}) => <Push t={t} t0={L('a03').start} d={5} z0={1.2} z1={1.3} cy={820}>
  <AlertPhone t={t} t0={L('a03').start - 1} head="ALERTA DE EMERGENCIA" time="3:00" lines={['LLEGAN A SU', 'PISO EN:']} big={t > w('minuto') - 0.2 ? '01:00' : '...'} /></Push>;
const a04: S = ({t, w}) => { const off = t > w('luces');
  return (<><Push t={t} t0={L('a04').start} d={5} z0={1.0} z1={1.1}><Young t={t} expr={off ? 'scared' : 'worry'} look={-0.3} bg={off ? '#05070e' : '#2a2018'} light={off ? '#5f7cff' : '#ffcf8a'} /></Push>
    {off && <AbsoluteFill style={{background: 'rgba(0,0,10,.35)'}} />}
    <Rule t={t} t0={w('uno') - 0.1} n={1} title="APAGA LAS LUCES" sub="ELLOS SUBEN HACIA LA LUZ" /></>); };
const a05: S = ({t, w}) => { const ap = w('Apagas'), na = w('Navidad');
  return <Push t={t} t0={L('a05').start} d={L('a05').end - L('a05').start} z0={1.0} z1={t > na - 1 ? 1.25 : 1.05} cx={640} cy={620}><Building t={t} off={ramp(t, ap + 0.5, w('Menos') - ap)} /></Push>; };
const a06: S = ({t, w}) => <Push t={t} t0={L('a06').start} d={3.5} z0={1.15} z1={1.3} cx={640} cy={900}><Glitch t={t} on={0.15}><Building t={t} off={1} climb={0.4 + 0.55 * ramp(t, L('a06').start, 3.2)} /></Glitch></Push>;
const a07: S = ({t, w}) => (<><Push t={t} t0={L('a07').start} d={5} z0={1.05} z1={1.15} cy={1300}><Door t={t} feet="none" light={0.25} /></Push>
  <Rule t={t} t0={w('dos') - 0.1} n={2} title="NO ABRAS" sub="APRENDEN LAS VOCES DE TUS VECINOS" /></>);
const a08: S = ({t, w}) => { const tc = w('Tocan'), gl = w('Gloria');
  return (<><Push t={t} t0={L('a08').start} d={3} z0={1.15} z1={1.25} cy={900} shake={t > tc && t < tc + 1.2 ? 0.5 : 0}><Door t={t} feet="feet" light={0.35} shake={t > tc && t < tc + 1.2 ? 1 : 0} /></Push>
    <Inset t={t} t0={gl - 0.2} red={false}><Gloria t={t} bg="#2c2030" /></Inset></>); };
const a09: S = ({t}) => (<><Push t={t} t0={L('a09').start} d={3} z0={1.25} z1={1.35} cy={1450}><Door t={t} feet="feet" light={0.35} /></Push>
  <Inset t={t} t0={L('a09').start - 1} red={false}><Gloria t={t} cry talk={Math.abs(Math.sin(t * 9))} bg="#2c2030" /></Inset></>);
const a10: S = ({t}) => <Push t={t} t0={L('a10').start} d={8} z0={1.0} z1={1.08} cy={600}><Door t={t} feet="feet" light={0.35} /></Push>;

// interfaz: reloj arriba a la izquierda; cuenta regresiva arriba a la derecha
const mkHud = (tl: TL, clock: (t: number) => string, from: [string, string, number], to: [string, string, number], hide: [string, string][] = [], stop?: [string, string]): React.FC<{t: number}> => ({t}) => {
  const t0 = WT(from[0], from[1]), t1 = WT(to[0], to[1]), end = tl.END;
  const secs = t < t1 ? from[2] - (from[2] - to[2]) * clamp((t - t0) / (t1 - t0)) : to[2] - to[2] * clamp((t - t1) / (end - t1));
  for (const [sc, tok] of hide) { const h = WT(sc, tok); if (t > h - 0.05 && t < h + 1.3) return null; }
  const stopped = stop && t > WT(stop[0], stop[1]);
  return (<><Clock label={clock(t)} />{t > t0 - 0.1 && !stopped && <Timer secs={secs} a={ramp(t, t0 - 0.1, 0.3)} />}</>);
};
const Hud1 = mkHud(TL1, () => '3:00', ['a03', 'minuto', 60], ['a10', 'diez', 10], [['a02', 'pared']]);

// ================= PARTE 2 =================
const b01: S = ({t}) => <Push t={t} t0={0} d={5} z0={1.0} z1={1.15} cy={820}><Peephole t={t} /></Push>;
const b02: S = ({t}) => <Push t={t} t0={L('b02').start} d={3.8} z0={1.0} z1={1.1} cy={900}><AbsoluteFill style={{background: '#1a0f0a'}} /><div style={{position: 'absolute', inset: 0, transform: 'translateY(-170px)'}}><Gloria t={t} cry candle={1} talk={Math.abs(Math.sin(t * 10))} bg="#1a0f0a" /></div></Push>;
const b03: S = ({t, w}) => (<><Push t={t} t0={L('b03').start} d={4.5} z0={1.0} z1={1.12}><Young t={t} expr={t > w('ellos') ? 'terror' : 'hush'} look={0.5} bg="#05070e" light="#5f7cff" /></Push>
  <Rule t={t} t0={w('tres') - 0.1} n={3} title="NO PRENDAS LA LUZ" sub="SI TE LO PIDEN, ES UNO DE ELLOS" /></>);
const b04: S = ({t, w}) => <Push t={t} t0={L('b04').start} d={5.5} z0={1.0} z1={1.6} cy={800}><Peephole t={t} unfold={ramp(t, w('desdobla') - 0.3, w('techo') - w('desdobla') + 0.6)} /></Push>;
const b05: S = ({t, w}) => <Push t={t} t0={L('b05').start} d={5.5} z0={1.2} z1={1.3} cy={820}>
  <AlertPhone t={t} t0={w('vibra') - 0.1} head="ALERTA DE EMERGENCIA" time="3:20" lines={['La alerta anterior', 'fue un ERROR.', '', 'PRENDA TODAS', 'LAS LUCES.']} /></Push>;
const b06: S = ({t, w}) => (<><Push t={t} t0={L('b06').start} d={6} z0={1.0} z1={1.12}><Young t={t} expr={t > w('una') - 0.2 ? 'terror' : 'scared'} look={-0.4} bg="#0a0305" light="#ff3b3b" /></Push>
  <Rule t={t} t0={w('cuatro') - 0.1} n={4} title="IGNORA OTRA ALERTA" sub="NOSOTROS SOLO ENVIAMOS UNA" /></>);
const b07: S = ({t, w}) => { const gr = w('gritar'), ap = w('apaga');
  if (t > gr - 0.05) return <Scare t={t} at={gr} />;
  return <Push t={t} t0={L('b07').start} d={3} z0={1.1} z1={1.3} cy={820}><Peephole t={t} candle={1 - ramp(t, ap, 0.3)} unfold={1} /></Push>; };
const b08: S = ({t, w}) => { const ca = w('calmada');
  return (<><Push t={t} t0={L('b08').start} d={6} z0={1.0} z1={1.15} cy={1400}><Door t={t} feet={t > w('puerta') ? 'feet' : 'none'} light={0.12} /></Push>
    <Inset t={t} t0={ca - 0.2}><Glitch t={t} on={0.5}><Gloria t={t} cosa bg="#140808" /></Glitch></Inset></>); };
const b09: S = ({t}) => <Push t={t} t0={L('b09').start} d={3} z0={1.1} z1={1.25} cy={950}><AbsoluteFill style={{background: '#0c0606'}} /><div style={{position: 'absolute', inset: 0, transform: 'translateY(-200px)'}}><Glitch t={t} on={0.45}><Gloria t={t} cosa talk={Math.abs(Math.sin(t * 8))} bg="#0c0606" /></Glitch></div></Push>;
const b10: S = ({t}) => <Push t={t} t0={L('b10').start} d={9} z0={1.0} z1={1.06} cy={1400}><Door t={t} feet="feet" light={0.12} scratch={1} /></Push>;
const Hud2 = mkHud(TL2, () => '3:20', ['b01', 'mirilla', 50], ['b10', 'cinco', 5], [['b07', 'gritar']]);

// ================= PARTE 3 =================
const c01: S = ({t}) => <Push t={t} t0={0} d={6} z0={1.0} z1={1.12}><Young t={t} expr="hush" look={-0.5} bg="#03040a" light="#3d55c0" /></Push>;
const c02: S = ({t, w}) => { const ll = w('llaves'), ab = w('abre');
  return <Push t={t} t0={L('c02').start} d={5.5} z0={1.25} z1={1.05} cx={725} cy={930}><Door t={t} feet="none" light={0} open={ramp(t, ab + 0.2, 2.5) * 0.7}>{t < ab + 0.3 && <Keys t={t} k={ramp(t, ll, ab - ll + 0.2)} />}</Door></Push>; };
const c03: S = ({t, w}) => (<><Push t={t} t0={L('c03').start} d={4.2} z0={1.0} z1={1.1} cy={1300}><Door t={t} feet="none" light={0} /></Push>
  <Rule t={t} t0={w('cinco') - 0.1} n={5} title="NINGUNA LUZ" sub="PASE LO QUE PASE" /></>);
const c04: S = ({t, w}) => { const de = w('dedos');
  return <Push t={t} t0={L('c04').start} d={6.5} z0={1.0} z1={1.25} cy={1600}><Door t={t} feet={t > w('detienen') - 0.3 ? 'feet' : 'none'} light={0.15}>{t > de - 0.4 && <Fingers t={t} k={ramp(t, de - 0.4, 2.2)} />}</Door></Push>; };
const c05: S = ({t}) => (<><Push t={t} t0={L('c05').start} d={2.4} z0={1.25} z1={1.35} cy={1650}><Door t={t} feet="feet" light={0.15}><Fingers t={t} k={1} /></Door></Push>
  <Inset t={t} t0={L('c05').start}><Glitch t={t} on={0.5}><Gloria t={t} cosa talk={Math.abs(Math.sin(t * 8))} bg="#140808" /></Glitch></Inset></>);
const c06: S = ({t, w}) => { const ab = w('abre');
  if (t > ab - 0.05) return <Scare t={t} at={ab} />;
  return <Push t={t} t0={L('c06').start} d={2.5} z0={1.35} z1={1.6} cy={1750}><Door t={t} feet="feet" light={0.15}><Fingers t={t} k={1 + 0.15 * ramp(t, w('pie') - 0.3, 0.6)} /></Door></Push>; };
const c07: S = ({t, w}) => { const li = w('linterna'), hu = w('huye');
  if (t < li - 0.1) return <Glitch t={t} on={0.4}><FlacoFace t={t} bg="#020203" /></Glitch>;
  return (<AbsoluteFill style={{background: '#000'}}><Push t={t} t0={li} d={0.3} z0={1.1} z1={1.0} shake={t < hu ? 0.7 : 0}>
    <div style={{opacity: 1 - ramp(t, hu, 0.6)}}><FlacoFace t={t} burn={ramp(t, li, 0.3)} scream={t > w('chilla') - 0.1 ? 0.8 : 0.3} s={1 - 0.45 * ramp(t, w('encoge') - 0.2, 1)} bg="#0a0a0a" /></div></Push>
    <Flash t={t} at={li} col="255,250,230" d={0.6} /></AbsoluteFill>); };
const c08: S = ({t}) => <Push t={t} t0={L('c08').start} d={5} z0={1.2} z1={1.3} cy={820}>
  <AlertPhone t={t} t0={L('c08').start + 0.3} kind="blue" day head="NOTICIAS · 6:10 A. M." time="6:10" lines={['Anoche hubo UNA', 'sola alerta oficial:', 'la de las 3:20 a. m.', '«Prenda las luces».', 'La de las 3:00 a. m.', 'no la envió nadie.']} /></Push>;
const c09: S = ({t}) => <Push t={t} t0={L('c09').start} d={4.5} z0={1.0} z1={1.12} cy={1000}><Glitch t={t} on={0.2}><Building t={t} off={1} many /></Glitch></Push>;
const c10: S = ({t, w}) => { const pi = w('piso');
  if (t < pi - 0.3) return <Push t={t} t0={L('c10').start} d={4} z0={1.0} z1={1.12} cy={1550}><CandleHall t={t} /></Push>;
  return <Push t={t} t0={pi - 0.3} d={6} z0={1.0} z1={1.3} cx={640} cy={620}><Building t={t} dawn /></Push>; };
const c11: S = ({t}) => <Push t={t} t0={L('c11').start} d={9} z0={1.3} z1={1.35} cx={640} cy={620}><Building t={t} dawn /></Push>;
const Hud3 = mkHud(TL3, (t) => t > WT('c08', 'Amanece') - 0.3 ? '6:10' : '3:30', ['c01', 'baño', 30], ['c07', 'linterna', 0.4], [['c06', 'abre']], ['c07', 'linterna']);

const KEYS = ['tres', 'mañana', 'grita', 'emergencia', 'ventana', 'mirando', 'flaco', 'pared', 'reglas', 'contador', 'minuto', 'piso', 'uno', 'luces', 'luz',
  'oscuros', 'árbol', 'navidad', 'dos', 'abra', 'voces', 'vecinos', 'tocan', 'gloria', 'llaves', 'sola', 'diez', 'segundos',
  'mirilla', 'vela', 'llorando', 'mentira', 'ellos', 'desdobla', 'techo', 'vibra', 'segunda', 'error', 'cuatro', 'ignórela', 'una',
  'apaga', 'gritar', 'silencio', 'calmada', 'nadie', 'cinco', 'baño', 'oscuras', 'pecho', 'copia', 'ninguna', 'dedos', 'larguísimos',
  'pie', 'abre', 'linterna', 'cara', 'chilla', 'huye', 'amanece', 'oficial', 'primera', 'bogotá', 'nueve', 'completa', 'nunca', 'a', 'b', 'comenta'];

export const ALERTA_EMERGENCIA: Record<number, Meta> = {
  1: {title: ['Alerta de emergencia', ''], badge: 'PARTE 1', audio: 'alerta_emergencia_p1.m4a', tl: TL1, grain: 0.05,
    endcard: ['¿QUÉ HACES?', 'Le abres a doña Gloria', 'Miras por la mirilla', 'PARTE 2 HOY · SÍGUEME'],
    keys: KEYS, scenes: {a01, a02, a03, a04, a05, a06, a07, a08, a09, a10}, overlay: Hud1} as Meta,
  2: {title: ['Alerta de emergencia', ''], badge: 'PARTE 2', audio: 'alerta_emergencia_p2.m4a', tl: TL2, grain: 0.05,
    endcard: ['¿QUÉ HACES?', 'Prendes la luz (2.ª alerta)', 'Obedeces la 1.ª y te encierras', 'EL FINAL SALE HOY · SÍGUEME'],
    keys: KEYS, scenes: {b01, b02, b03, b04, b05, b06, b07, b08, b09, b10}, overlay: Hud2} as Meta,
  3: {title: ['Alerta de emergencia', ''], badge: 'FINAL', audio: 'alerta_emergencia_p3.m4a', tl: TL3, grain: 0.05,
    endcard: ['¿LE HABRÍAS ABIERTO?', 'Sí, era doña Gloria', 'Nunca', 'SÍGUEME PARA MÁS REGLAS'],
    keys: KEYS, scenes: {c01, c02, c03, c04, c05, c06, c07, c08, c09, c10, c11}, overlay: Hud3} as Meta,
};
