// «Reglas de la clínica» (formato 1f: vector plano + reglas). Guion y voz en stories/reglas_clinica/.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Meta, TL, wordTime, clamp, ramp, Flash} from '../kit';
import {Push, Glitch, Young, Door, Clock, Timer, Rule, Inset, Rosa, NurseFace, Hall, DoorPlate, Room, Hands, Note, Gap} from '../flat';
import p1 from '../data/reglas_clinica_p1.json'; import p2 from '../data/reglas_clinica_p2.json'; import p3 from '../data/reglas_clinica_p3.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL, TL2 = p2 as unknown as TL, TL3 = p3 as unknown as TL;
const ALL = [TL1, TL2, TL3];
const tlOf = (sc: string) => ALL.find(x => x.lines.some(l => l.scene === sc))!;
const WT = (sc: string, tok: string) => wordTime(tlOf(sc), sc, tok);
const L = (sc: string) => tlOf(sc).lines.find(l => l.scene === sc)!;
const talkW = (t: number) => Math.abs(Math.sin(t * 9)) * 0.9;

// susto: la enfermera de blanco (o la cosa con la cara de la abuela) en primer plano, gritando, con glitch y flash rojo
const Scare: React.FC<{t: number; at: number; rosa?: boolean}> = ({t, at, rosa = false}) => {
  const k = ramp(t, at, 0.2) * (t < at + 1.6 ? 1 : 0.45);
  return (<AbsoluteFill style={{background: '#000'}}>
    <Push t={t} t0={at} d={0.35} z0={1.2} z1={1.5} cy={900} shake={t < at + 1.2 ? 1 : 0.3}>
      <Glitch t={t} on={t < at + 1.2 ? 1 : 0.5}>{rosa ? <Rosa t={t} cosa grin={k} tilt={Math.sin(t * 20) * 3} bg="#2a0505" /> : <NurseFace t={t} scream={k} tilt={Math.sin(t * 20) * 3} bg="#2a0505" />}</Glitch></Push>
    <Flash t={t} at={at} col="255,30,30" d={0.4} /></AbsoluteFill>);
};
// pantalla partida: la abuela de la cama (izquierda) y la puerta (derecha)
const Split: React.FC<{left: any; right: any}> = ({left, right}) => (<AbsoluteFill style={{background: '#000'}}>
  <div style={{position: 'absolute', left: 0, top: 0, width: 536, height: 1920, overflow: 'hidden'}}><div style={{position: 'absolute', left: -270, top: 0, width: 1080, height: 1920}}>{left}</div></div>
  <div style={{position: 'absolute', left: 544, top: 0, width: 536, height: 1920, overflow: 'hidden'}}><div style={{position: 'absolute', left: -270, top: 0, width: 1080, height: 1920}}>{right}</div></div>
  <div style={{position: 'absolute', left: 536, top: 0, width: 8, height: 1920, background: '#e0303a'}} /></AbsoluteFill>);

// ================= PARTE 1 =================
const a01: S = ({t, w}) => <Push t={t} t0={0} d={5.6} z0={1.0} z1={1.9} cx={540} cy={760}><Hall t={t} flicker={1} extra={ramp(t, w('más') - 0.4, 0.6)} /></Push>;
const a02: S = ({t, w}) => { const d = w('Doce'), tr = w('Trece'), ex = w('existe');
  const n = t < d - 0.1 ? '411' : t < tr - 0.1 ? '412' : '413'; const t0 = n === '411' ? L('a02').start : n === '412' ? d - 0.1 : tr - 0.1;
  return <Push t={t} t0={t0} d={n === '413' ? 3.5 : 1.4} z0={1.0} z1={n === '413' ? 1.25 : 1.08} cy={560}><Glitch t={t} on={t > ex - 0.1 ? 0.35 : 0}><DoorPlate t={t} n={n} red={n === '413'} /></Glitch></Push>; };
const a03: S = ({t, w}) => { const en = w('encima'), ab = w('abre'), bl = w('blanco');
  if (t > en - 0.05) return <Scare t={t} at={en} />;
  return <Push t={t} t0={L('a03').start} d={en - L('a03').start} z0={1.05} z1={1.45} cx={600} cy={820} shake={t > bl ? 0.4 : 0}>
    <DoorPlate t={t} n="413" red open={0.08 + 0.55 * ramp(t, ab - 0.2, 1.4)} eyes={ramp(t, bl - 0.3, 0.5)} /></Push>; };
const a04: S = ({t, w}) => { const ho = w('hoja');
  if (t > ho - 0.3) return <Push t={t} t0={ho - 0.3} d={3} z0={1.1} z1={1.0} cy={700}><Note t={t} shake={0.6} /></Push>;
  return <Push t={t} t0={L('a04').start} d={3} z0={1.3} z1={1.0} cx={540} cy={760} shake={0.9}><Hall t={t} flicker={1} extra={1} glow={1} nurse={0.05 + 0.1 * ramp(t, L('a04').start, 3)} /></Push>; };
const a05: S = ({t, w}) => { const un = w('uno');
  if (t < un - 0.4) return <Push t={t} t0={L('a05').start} d={4} z0={1.0} z1={1.12} cy={600}><Note t={t} hi={1} /></Push>;
  return (<><Push t={t} t0={un - 0.4} d={4} z0={1.15} z1={1.8} cx={540} cy={760}><Hall t={t} flicker={1} extra={1} /></Push>
    <Rule t={t} t0={un - 0.1} n={1} title="NO MIRES LA 13" sub="SI CUENTAS TRECE PUERTAS" /></>); };
const a06: S = ({t, w}) => { const bl = w('blanco');
  return (<><Push t={t} t0={L('a06').start} d={5.5} z0={1.0} z1={1.12}><Young t={t} expr={t > bl ? 'terror' : 'scared'} look={0.4} bg="#0d1420" light="#9fd0ff" /></Push>
    <Rule t={t} t0={w('dos') - 0.1} n={2} title="NO LE HABLES" sub="SI LA ENFERMERA ES DE BLANCO" />
    <Inset t={t} t0={bl - 0.2}><Glitch t={t} on={0.5}><NurseFace t={t} bg="#140808" /></Glitch></Inset></>); };
const a07: S = ({t, w}) => { const ca = w('camándula');
  if (t > ca - 0.4) return <Push t={t} t0={ca - 0.4} d={3} z0={1.0} z1={1.25} cx={690} cy={950}><Hands t={t} side="r" /></Push>;
  return <Push t={t} t0={L('a07').start} d={4} z0={1.0} z1={1.15} cx={300} cy={950}><Room t={t} who="rosa" /></Push>; };
const a08: S = ({t, w}) => { const tc = w('tocan');
  return <Push t={t} t0={L('a08').start} d={2.7} z0={1.1} z1={1.25} cy={1000} shake={t > tc && t < tc + 1.4 ? 0.6 : 0}><Door t={t} feet="feet" light={0.7} shake={t > tc && t < tc + 1.4 ? 1 : 0} /></Push>; };
const a09: S = ({t}) => (<><Push t={t} t0={L('a09').start} d={4.5} z0={1.15} z1={1.25} cy={1200}><Door t={t} feet="feet" light={0.7} /></Push>
  <Inset t={t} t0={L('a09').start + 0.2}><Glitch t={t} on={0.45}><NurseFace t={t} talk={talkW(t)} bg="#140808" /></Glitch></Inset></>);
const a10: S = ({t, w}) => <Push t={t} t0={L('a10').start} d={2.6} z0={1.0} z1={1.6} cy={1460}><Door t={t} feet="feet" light={0.8}><Gap t={t} what="nurse" /></Door></Push>;
const a11: S = ({t}) => <Push t={t} t0={L('a11').start} d={6} z0={1.6} z1={1.5} cy={1460}><Door t={t} feet="feet" light={0.8}><Gap t={t} what="nurse" /></Door></Push>;

// interfaz: reloj arriba a la izquierda; cuenta regresiva arriba a la derecha
const mkHud = (tl: TL, clock: (t: number) => string, from: [string, string, number], to: [string, string, number], hide: [string, string][] = [], stop?: [string, string]): React.FC<{t: number}> => ({t}) => {
  const t0 = WT(from[0], from[1]), t1 = WT(to[0], to[1]), end = tl.END;
  const secs = t < t1 ? from[2] - (from[2] - to[2]) * clamp((t - t0) / (t1 - t0)) : to[2] - to[2] * clamp((t - t1) / (end - t1));
  for (const [sc, tok] of hide) { const h = WT(sc, tok); if (t > h - 0.05 && t < h + 1.3) return null; }
  const stopped = stop && t > WT(stop[0], stop[1]);
  return (<><Clock label={clock(t)} />{t > t0 - 0.1 && !stopped && <Timer secs={secs} a={ramp(t, t0 - 0.1, 0.3)} />}</>);
};
const Hud1 = mkHud(TL1, () => '3:00', ['a04', 'Corres', 60], ['a11', 'diez', 10], [['a03', 'encima']]);

// ================= PARTE 2 =================
const b01: S = ({t, w}) => (<><Push t={t} t0={0} d={5.5} z0={1.0} z1={1.12}><Young t={t} expr="hush" look={0.6} bg="#0d1420" light="#9fd0ff" /></Push>
  <Inset t={t} t0={w('ríe') - 0.2}><Glitch t={t} on={0.45}><NurseFace t={t} bg="#140808" /></Glitch></Inset></>);
const b02: S = ({t}) => <Push t={t} t0={L('b02').start} d={3} z0={1.05} z1={1.25} cy={900}><Glitch t={t} on={0.4}><NurseFace t={t} talk={talkW(t)} tilt={14} bg="#0a0606" /></Glitch></Push>;
const b03: S = ({t, w}) => { const lz = w('luz');
  return <Push t={t} t0={L('b03').start} d={5} z0={1.0} z1={1.15} cx={760} cy={600}><Room t={t} who="rosa" dark={t > lz ? 1 : 0} /></Push>; };
const b04: S = ({t, w}) => (<><Push t={t} t0={L('b04').start} d={4.5} z0={1.15} z1={1.25} cx={400} cy={950}><Room t={t} who="rosa" dark={0.85} /></Push>
  <Rule t={t} t0={w('tres') - 0.1} n={3} title="NO LA SUELTES" sub="SI SE VA LA LUZ, AGARRA SU MANO" /></>);
const b05: S = ({t, w}) => { const ag = w('agarras'), he = w('helada'), fu = w('fuerza');
  return <Push t={t} t0={L('b05').start} d={5} z0={1.0} z1={1.15} cy={1000} shake={t > fu - 0.2 ? 0.9 : 0}>
    <Hands t={t} side="r" dark={0.75} cold={t > he - 0.2} you={ramp(t, ag - 0.8, 0.8)} pull={ramp(t, fu - 0.3, 1.2) * 0.35} /></Push>; };
const b06: S = ({t, w}) => { const lz = w('luz'), mi = w('Mirándote');
  if (t > mi - 0.05) return <Scare t={t} at={mi} />;
  const lit = t > lz - 0.05;
  return (<Push t={t} t0={lz} d={mi - lz} z0={1.0} z1={1.6} cx={240} cy={920}><Glitch t={t} on={lit ? 0.25 : 0}><Room t={t} who={lit ? 'nurse' : 'rosa'} dark={lit ? 0.15 : 0.95} /></Glitch></Push>); };
const b07: S = ({t, w}) => { const vu = w('vuelve');
  if (t < vu) return <Room t={t} who="odd" dark={0.97} />;
  return <Push t={t} t0={vu} d={3} z0={1.0} z1={1.1} cy={900}><Rosa t={t} odd bg="#1a2230" /></Push>; };
const b08: S = ({t}) => <Push t={t} t0={L('b08').start} d={3} z0={1.1} z1={1.2} cy={900}><Rosa t={t} odd talk={talkW(t)} bg="#1a2230" /></Push>;
const b09: S = ({t, w}) => { const go = w('golpea');
  if (t < go - 0.2) return <Push t={t} t0={L('b09').start} d={2.5} z0={1.0} z1={1.35} cx={390} cy={1000}><Glitch t={t} on={t > w('izquierda') - 0.1 ? 0.3 : 0}><Hands t={t} side="l" /></Glitch></Push>;
  return <Push t={t} t0={go - 0.2} d={2.5} z0={1.1} z1={1.2} cy={1000} shake={0.6}><Door t={t} feet="feet" light={0.6} shake={1} /></Push>; };
const b10: S = ({t}) => (<><Push t={t} t0={L('b10').start} d={3.5} z0={1.15} z1={1.25} cy={1000} shake={0.4}><Door t={t} feet="feet" light={0.6} shake={0.8} /></Push>
  <Inset t={t} t0={L('b10').start} red={false}><Rosa t={t} cry talk={talkW(t)} bg="#2c2030" /></Inset></>);
const b11: S = ({t}) => <Push t={t} t0={L('b11').start} d={9} z0={1.0} z1={1.05} cy={900}>
  <Split left={<Rosa t={t} odd bg="#1a2230" />} right={<Door t={t} feet="feet" light={0.6} />} /></Push>;
const Hud2 = mkHud(TL2, () => '3:13', ['b01', 'boca', 50], ['b11', 'cinco', 5], [['b06', 'Mirándote']]);

// ================= PARTE 3 =================
const c01: S = ({t}) => <Push t={t} t0={0} d={5} z0={1.0} z1={1.2} cy={860}><Note t={t} hi={4} /></Push>;
const c02: S = ({t, w}) => (<><Push t={t} t0={L('c02').start} d={4.2} z0={1.0} z1={1.12} cy={1300}><Door t={t} feet="feet" light={0.6} /></Push>
  <Rule t={t} t0={L('c02').start} n={4} title="NO ABRAS" sub="ANTES DE LAS 6, AUNQUE TENGA MI VOZ" /></>);
const c03: S = ({t, w}) => <Push t={t} t0={L('c03').start} d={3.5} z0={1.0} z1={1.3} cy={850}><Glitch t={t} on={t > w('parpadear') - 0.2 ? 0.2 : 0}><Rosa t={t} odd bg="#1a2230" /></Glitch></Push>;
const c04: S = ({t}) => (<><Push t={t} t0={L('c04').start} d={2.6} z0={1.15} z1={1.25} cy={1100}><Door t={t} feet="feet" light={0.6} /></Push>
  <Inset t={t} t0={L('c04').start} red={false}><Rosa t={t} cry talk={talkW(t)} bg="#2c2030" /></Inset></>);
const c05: S = ({t, w}) => { const ar = w('arrastran');
  return <Push t={t} t0={L('c05').start} d={4} z0={1.1} z1={1.5} cy={1460}><Door t={t} feet="none" light={0.8}><Gap t={t} what="drag" k={ramp(t, ar - 1.2, 3.5) * 0.55} /></Door></Push>; };
const c06: S = ({t, w}) => (<><Push t={t} t0={L('c06').start} d={3.7} z0={1.0} z1={1.1}><Young t={t} expr="terror" look={0.7} bg="#0d1420" light="#9fd0ff" /></Push>
  <Rule t={t} t0={w('cinco') - 0.1} n={5} title="NO MIRES" sub="SI OYES QUE SE LA LLEVAN" /></>);
const c07: S = ({t, w}) => { const ci = w('cierra');
  return <Push t={t} t0={L('c07').start} d={3.5} z0={1.1} z1={2.4} cx={540} cy={760} shake={t > ci && t < ci + 0.8 ? 0.8 : 0}>
    <Hall t={t} flicker={1} extra={1} open={t < ci ? 0.8 : 0} glow={1} dark={0.2} /></Push>; };
const c08: S = ({t, w}) => { const de = w('despacio'), en = w('enorme');
  if (t > en - 0.05) return <Scare t={t} at={en} rosa />;
  if (t > de - 0.2) return <Push t={t} t0={de - 0.2} d={en - de} z0={1.0} z1={1.35} cy={900}><Glitch t={t} on={0.3}><Rosa t={t} odd tilt={-8 * ramp(t, de, 1)} bg="#3a2c24" /></Glitch></Push>;
  return <Push t={t} t0={L('c08').start} d={3} z0={1.0} z1={1.1} cx={300} cy={900}><Room t={t} who="odd" dawn /></Push>; };
const c09: S = ({t, w}) => { const co = w('cofia');
  return <Push t={t} t0={L('c09').start} d={4.6} z0={1.0} z1={t > co - 0.5 ? 1.9 : 1.15} cx={210} cy={930}><Room t={t} who="empty" cap dawn /></Push>; };
const c10: S = ({t, w}) => { const pa = w('pared');
  if (t < pa - 0.4) return <Push t={t} t0={L('c10').start} d={3} z0={1.0} z1={1.15} cx={845} cy={450}><Room t={t} who="empty" cap dawn flat /></Push>;
  return <Push t={t} t0={pa - 0.4} d={4} z0={1.2} z1={2.2} cx={540} cy={790}><Hall t={t} wall dawn /></Push>; };
const c11: S = ({t, w}) => { const vo = w('volvió');
  if (t > vo - 0.3) return <Push t={t} t0={vo - 0.3} d={3} z0={1.0} z1={1.15} cy={900}><Glitch t={t} on={0.35}><NurseFace t={t} tilt={10} bg="#0a0606" /></Glitch></Push>;
  return <Push t={t} t0={L('c11').start} d={8} z0={1.0} z1={1.2} cy={760}><Note t={t} back /></Push>; };
const c12: S = ({t}) => <Push t={t} t0={L('c12').start} d={9} z0={1.3} z1={1.6} cx={540} cy={780}><Hall t={t} wall dawn /></Push>;
const Hud3 = mkHud(TL3, (t) => t > WT('c08', 'seis') - 0.2 ? '6:00' : '3:30', ['c01', 'hoja', 30], ['c08', 'seis', 0.4], [['c08', 'enorme']], ['c08', 'seis']);

const KEYS = ['tres', 'mañana', 'clínica', 'cuarto', 'piso', 'puerta', 'más', 'trece', 'existe', 'abre', 'blanco', 'encima', 'siete', 'abuela', 'hoja',
  'letra', 'uno', 'dos', 'azul', 'hables', 'camándula', 'derecha', 'tocan', 'veces', 'traslado', 'falda', 'diez', 'segundos',
  'callado', 'boca', 'ríe', 'despierto', 'mijo', 'luz', 'oscuras', 'monitor', 'mano', 'sueltes', 'helada', 'fuerza', 'ella', 'mirándote',
  'sonriendo', 'izquierda', 'llorando', 'ábrame', 'cama', 'cinco', 'voz', 'cuatro', 'subrayada', 'nadie', 'seis', 'parpadear', 'llevando',
  'sombras', 'descalzos', 'arrastran', 'mires', 'cierra', 'amanece', 'enorme', 'vacía', 'cofia', 'muerta', 'pared', 'fecha',
  'ochenta', 'escapó', 'volvió', 'reglas', 'a', 'b', 'comenta'];

export const REGLAS_CLINICA: Record<number, Meta> = {
  1: {title: ['Reglas de la clínica', ''], badge: 'PARTE 1', audio: 'reglas_clinica_p1.m4a', tl: TL1, grain: 0.05,
    endcard: ['¿QUÉ HACES?', 'Le contestas', 'Te quedas callado', 'PARTE 2 HOY · SÍGUEME'],
    keys: KEYS, scenes: {a01, a02, a03, a04, a05, a06, a07, a08, a09, a10, a11}, overlay: Hud1} as Meta,
  2: {title: ['Reglas de la clínica', ''], badge: 'PARTE 2', audio: 'reglas_clinica_p2.m4a', tl: TL2, grain: 0.05,
    endcard: ['¿A QUIÉN LE CREES?', 'A la abuela de la cama', 'A la voz de la puerta', 'EL FINAL SALE HOY · SÍGUEME'],
    keys: KEYS, scenes: {b01, b02, b03, b04, b05, b06, b07, b08, b09, b10, b11}, overlay: Hud2} as Meta,
  3: {title: ['Reglas de la clínica', ''], badge: 'FINAL', audio: 'reglas_clinica_p3.m4a', tl: TL3, grain: 0.05,
    endcard: ['¿LE HABRÍAS ABIERTO?', 'Sí', 'No, las reglas son las reglas', 'SÍGUEME PARA MÁS REGLAS'],
    keys: KEYS, scenes: {c01, c02, c03, c04, c05, c06, c07, c08, c09, c10, c11, c12}, overlay: Hud3} as Meta,
};
