// «Las reglas de la antena» (formato 1f: vector plano + reglas). Guion y voz en stories/reglas_antena/.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Meta, TL, wordTime, clamp, ramp, Flash} from '../kit';
import {Push, Glitch, Young, Clock, Timer, Rule, Inset, Tatacoa, Control, Radar, CamFeed, RadioSet, Recorder, AntSheet, Arturo, AltoFace, TowerBase, LookUp, Aerial} from '../flat';
import p1 from '../data/reglas_antena_p1.json'; import p2 from '../data/reglas_antena_p2.json'; import p3 from '../data/reglas_antena_p3.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL, TL2 = p2 as unknown as TL, TL3 = p3 as unknown as TL;
const ALL = [TL1, TL2, TL3];
const tlOf = (sc: string) => ALL.find(x => x.lines.some(l => l.scene === sc))!;
const WT = (sc: string, tok: string) => wordTime(tlOf(sc), sc, tok);
const L = (sc: string) => tlOf(sc).lines.find(l => l.scene === sc)!;
const talkW = (t: number) => Math.abs(Math.sin(t * 9)) * 0.9;
const radioTalk = (t: number) => 0.5 + 0.5 * Math.abs(Math.sin(t * 11));

// susto: la cara del alto en primer plano abriendo la boca de anillos, con glitch y flash rojo
const Scare: React.FC<{t: number; at: number; bg?: string; glass?: boolean; jacket?: boolean}> = ({t, at, bg = '#12030a', glass = false, jacket = false}) => {
  const k = ramp(t, at, 0.2) * (t < at + 1.6 ? 1 : 0.6);
  return (<AbsoluteFill style={{background: '#000'}}>
    <Push t={t} t0={at} d={0.35} z0={1.1} z1={1.35} cy={1000} shake={t < at + 1.2 ? 1 : 0.3}>
      <Glitch t={t} on={t < at + 1.2 ? 1 : 0.5}><AltoFace t={t} scream={k} bg={bg} glass={glass} jacket={jacket} /></Glitch></Push>
    <Flash t={t} at={at} col="255,30,30" d={0.4} /></AbsoluteFill>);
};
// pantalla partida para las decisiones A/B
const Split: React.FC<{left: any; right: any}> = ({left, right}) => (<AbsoluteFill style={{background: '#000'}}>
  <div style={{position: 'absolute', left: 0, top: 0, width: 536, height: 1920, overflow: 'hidden'}}><div style={{position: 'absolute', left: -270, top: 0, width: 1080, height: 1920}}>{left}</div></div>
  <div style={{position: 'absolute', left: 544, top: 0, width: 536, height: 1920, overflow: 'hidden'}}><div style={{position: 'absolute', left: -270, top: 0, width: 1080, height: 1920}}>{right}</div></div>
  <div style={{position: 'absolute', left: 536, top: 0, width: 8, height: 1920, background: '#e0303a'}} /></AbsoluteFill>);
const Ghost: React.FC<{t: number; children: any}> = ({t, children}) => <Glitch t={t} on={0.4}><div style={{position: 'absolute', inset: 0, filter: 'hue-rotate(180deg) saturate(0.4)', opacity: 0.8}}>{children}</div></Glitch>;
const Old: React.FC<{children: any}> = ({children}) => <div style={{position: 'absolute', inset: 0, filter: 'sepia(0.85) contrast(1.05)'}}>{children}</div>;

// ================= PARTE 1 =================
const a01: S = ({t, w}) => { const an = w('antena'), so = w('Son');
  if (t < an - 0.2) return <Push t={t} t0={0} d={an} z0={1.25} z1={1.45} cy={800}><Recorder t={t} play={1} rec label="TURNO · 3 A. M." /></Push>;
  if (t < so - 0.2) return <Push t={t} t0={an - 0.2} d={so - an + 0.4} z0={1.0} z1={1.15} cy={800}><Tatacoa t={t} light={0.05 + 0.25 * ramp(t, an - 0.2, so - an)} /></Push>;
  return <Push t={t} t0={so - 0.2} d={3} z0={1.0} z1={1.1}><Young t={t} expr="worry" look={-0.3} bg="#07140d" light="#7fe0a0" /></Push>; };
const a02: S = ({t, w}) => { const mi = w('mirando'), pr = w('Prendes'), ci = w('cielo'), es = w('eso');
  if (t > mi - 0.05 && t < mi + 0.9) return <Scare t={t} at={mi} />;
  if (t >= mi + 0.9) return <Push t={t} t0={mi + 0.9} d={1} z0={1.4} z1={1.6} cy={720} shake={0.3}><Glitch t={t} on={0.5}><CamFeed t={t} face={1} noise={0.6} /></Glitch></Push>;
  if (t < pr - 0.2) return <Push t={t} t0={L('a02').start} d={pr - L('a02').start} z0={1.0} z1={1.25} cy={790}><Radar t={t} blip={0.75 * ramp(t, L('a02').start, ci - L('a02').start + 0.3)} stop={t > ci + 0.2} /></Push>;
  return <Push t={t} t0={pr - 0.2} d={mi - pr + 0.2} z0={1.0} z1={1.6} cy={720}><CamFeed t={t} face={ramp(t, es - 0.1, mi - es)} noise={0.25 + 0.3 * ramp(t, es, 0.6)} /></Push>; };
const a03: S = ({t, w}) => { const lu = w('luz'), ra = w('radio'), ho = w('hoja');
  if (t > ho - 0.3) return <Push t={t} t0={ho - 0.3} d={2} z0={1.0} z1={1.1} cy={700}><AntSheet t={t} upto={2} /></Push>;
  const fl = t < lu + 0.3 && Math.sin(t * 50) > 0 ? 0.3 : 1;
  if (t > ra - 0.3) return <Push t={t} t0={ra - 0.3} d={1} z0={1.0} z1={2.4} cx={720} cy={1010}><Control t={t} dark={1} rx={0.4} /></Push>;
  return <Push t={t} t0={L('a03').start} d={2} z0={1.0} z1={1.08} cy={800}><Control t={t} dark={t > lu - 0.1 ? fl : 0} /></Push>; };
const a04: S = ({t, w}) => { const ar = w('Arturo'), de = w('desapareció');
  return (<><Push t={t} t0={L('a04').start} d={4} z0={1.05} z1={1.15} cy={700} shake={t > de - 0.1 && t < de + 0.4 ? 0.5 : 0}><AntSheet t={t} upto={2} /></Push>
    <Inset t={t} t0={ar - 0.3} red={t > de - 0.1}><Old><Arturo t={t} bg="#6a7a8a" /></Old></Inset></>); };
const a05: S = ({t, w}) => { const un = w('uno'), dos = w('dos');
  if (t < un - 0.4) return <Push t={t} t0={L('a05').start} d={1} z0={1.0} z1={1.06} cy={700}><AntSheet t={t} upto={2} hi={1} /></Push>;
  if (t < dos - 0.4) return (<><Push t={t} t0={un - 0.4} d={3} z0={1.0} z1={1.12} cy={800}><Tatacoa t={t} light={0.55} hover off /></Push>
    <Rule t={t} t0={un - 0.1} n={1} title="NO SALGAS" sub="SI ALGO BAJA DEL CIELO" /></>);
  return (<><Push t={t} t0={dos - 0.4} d={3} z0={1.3} z1={1.45} cx={975} cy={900}><Control t={t} dark={1} under={0.6} /></Push>
    <Rule t={t} t0={dos - 0.1} n={2} title="NO ABRAS" sub="NADIE VIENE ANTES DE LAS 6" /></>); };
const a06: S = ({t, w}) => { const al = w('alto'), fl = w('flaco');
  if (t > al - 0.25) return <Push t={t} t0={al - 0.25} d={fl - al + 0.8} z0={1.6} z1={2.4} cx={560} cy={820} shake={t > fl - 0.05 && t < fl + 0.4 ? 0.5 : 0}><Tatacoa t={t} light={0.55} hover altos={1} off /></Push>;
  return <Push t={t} t0={L('a06').start} d={al - L('a06').start} z0={1.1} z1={1.9} cx={560} cy={480}><Control t={t} dark={1} win="alto" /></Push>; };
const a07: S = ({t, w}) => { const to = w('tocan'), go = w('golpes');
  const kn = (t > to - 0.05 && t < to + 0.35) || (t > go - 0.4 && t < go + 0.5) ? 1 : 0;
  return <Push t={t} t0={L('a07').start} d={2.4} z0={1.2} z1={1.5} cx={975} cy={820} shake={kn * 0.4}><Control t={t} dark={1} knock={kn} under={0.7} /></Push>; };
const a08: S = ({t, w}) => { const ab = w('Ábrame'), so = w('Soy');
  const kn = t > ab - 0.1 && t < ab + 0.4 ? 1 : 0;
  return (<><Push t={t} t0={L('a08').start} d={4.5} z0={1.5} z1={1.8} cx={975} cy={820} shake={kn * 0.3}><Control t={t} dark={1} knock={kn} under={0.7} /></Push>
    <Inset t={t} t0={so - 0.2}><Old><Arturo t={t} talk={talkW(t)} bg="#6a7a8a" /></Old></Inset></>); };
const a09: S = ({t, w}) => { const cu = w('cuello'), te = w('techo');
  const n = ramp(t, cu - 0.2, te - cu + 0.4);
  return <Push t={t} t0={L('a09').start} d={te - L('a09').start + 0.3} z0={2.3} z1={1.5} cx={480} cy={720} shake={t > te - 0.05 ? 0.4 : 0}>
    <Glitch t={t} on={t > te - 0.1 ? 0.5 : 0}><Tatacoa t={t} light={0.55} hover altos={1} jacket neck={n} off /></Glitch></Push>; };
const a10: S = ({t, w}) => { const ra = w('radio');
  return <Push t={t} t0={L('a10').start} d={1.8} z0={1.0} z1={1.12} cy={800}><RadioSet t={t} rx={t > ra - 0.1 ? 1 : 0} /></Push>; };
const a11: S = ({t}) => (<><Push t={t} t0={L('a11').start} d={4.5} z0={1.1} z1={1.25} cx={760} cy={800}><RadioSet t={t} rx={radioTalk(t)} /></Push>
  <Inset t={t} t0={L('a11').start + 0.4} red={false}><Young t={t} expr="scared" look={0.5} bg="#140a06" light="#ff9a3a" /></Inset></>);
const a12: S = ({t}) => <Push t={t} t0={L('a12').start} d={9} z0={1.0} z1={1.05} cy={900}>
  <Split left={<Push t={t} t0={0} d={1} z0={1.25} z1={1.25} cx={975} cy={820}><Control t={t} dark={1} under={0.7} knock={Math.sin(t * 2) > 0.92 ? 1 : 0} /></Push>}
    right={<Push t={t} t0={0} d={1} z0={1.0} z1={1.0} cx={540} cy={800}><RadioSet t={t} rx={0.6} /></Push>} /></Push>;

// interfaz: reloj arriba a la izquierda; cuenta regresiva arriba a la derecha
const mkHud = (tl: TL, clock: (t: number) => string, from: [string, string, number], to: [string, string, number], hide: [string, string][] = [], stop?: [string, string]): React.FC<{t: number}> => ({t}) => {
  const t0 = WT(from[0], from[1]), t1 = WT(to[0], to[1]), end = tl.END;
  const secs = t < t1 ? from[2] - (from[2] - to[2]) * clamp((t - t0) / (t1 - t0)) : to[2] - to[2] * clamp((t - t1) / (end - t1));
  for (const [sc, tok] of hide) { const h = WT(sc, tok); if (t > h - 0.05 && t < h + 1.3) return null; }
  const stopped = stop && t > WT(stop[0], stop[1]);
  return (<><Clock label={clock(t)} />{t > t0 - 0.1 && !stopped && <Timer secs={secs} a={ramp(t, t0 - 0.1, 0.3)} />}</>);
};
const Hud1 = mkHud(TL1, () => '3:00', ['a02', 'El', 60], ['a12', 'diez', 10], [['a02', 'mirando']]);

// ================= PARTE 2 =================
const b01: S = ({t, w}) => { const ca = w('callados');
  if (t > ca - 0.3) return <Push t={t} t0={ca - 0.3} d={1.6} z0={1.0} z1={1.1}><Young t={t} expr="worry" look={0.5} bg="#140a06" light="#ff9a3a" /></Push>;
  return <Push t={t} t0={L('b01').start} d={2} z0={1.0} z1={1.1} cy={900}><RadioSet t={t} mic={ramp(t, 0.1, 0.8)} rx={0} /></Push>; };
const b02: S = ({t, w}) => { const en = w('encontramos'), no = w('No');
  if (t > en - 0.2 && t < no - 0.2) return <Push t={t} t0={en - 0.2} d={no - en} z0={1.15} z1={1.3} cx={280} cy={950}><Old><Tatacoa t={t} dawn /></Old></Push>;
  return <Push t={t} t0={L('b02').start} d={6} z0={1.05} z1={1.25} cx={760} cy={800}><Glitch t={t} on={t > no - 0.2 ? 0.3 : 0}><RadioSet t={t} rx={radioTalk(t)} mic={1} /></Glitch></Push>; };
const b03: S = ({t, w}) => { const af = w('afuera'), mu = w('muchos'), an = w('antena');
  if (t < af - 0.2) return <Push t={t} t0={L('b03').start} d={1} z0={1.3} z1={1.4} cx={975} cy={820}><Control t={t} dark={1} under={0.4} /></Push>;
  if (t < mu - 0.15) return <Push t={t} t0={af - 0.2} d={mu - af} z0={1.4} z1={1.7} cx={560} cy={820}><Tatacoa t={t} altos={1} off /></Push>;
  return <Push t={t} t0={mu - 0.15} d={an - mu + 1} z0={1.0} z1={1.1} cy={1000} shake={t < mu + 0.4 ? 0.5 : 0}><Tatacoa t={t} altos={7} off look={t > an - 0.3 ? 0.8 : 0} /></Push>; };
const b04: S = ({t, w}) => { const gi = w('girar'), ci = w('cielo'), ll = w('llamando');
  return <Push t={t} t0={L('b04').start} d={ci - L('b04').start + 0.5} z0={1.0} z1={1.7} cx={830} cy={640}>
    <Glitch t={t} on={t > ll - 0.1 ? 0.4 : 0}><Tatacoa t={t} altos={7} off look={0.8} up={0.4} dish={ramp(t, gi - 0.2, ci - gi + 0.4)} /></Glitch></Push>; };
const b05: S = ({t, w}) => { const pl = w('play'), ar = w('Arturo');
  return <Push t={t} t0={L('b05').start} d={pl - L('b05').start} z0={1.0} z1={t > ar - 0.3 ? 1.35 : 1.15} cy={680}><Recorder t={t} play={ramp(t, pl - 0.1, 0.3)} /></Push>; };
const b06: S = ({t, w}) => { const ap = w('apagarla'), ra = wordTime(TL2, 'b06', 'mundo');
  if (t > ra - 0.2) return <Push t={t} t0={ra - 0.2} d={1.6} z0={1.0} z1={1.2} cx={760} cy={800}><Glitch t={t} on={0.3}><RadioSet t={t} rx={0.3} /></Glitch></Push>;
  if (t > ap - 0.3) return <Push t={t} t0={ap - 0.3} d={ra - ap} z0={1.4} z1={1.7} cx={800} cy={800}><Tatacoa t={t} altos={7} off look={0.8} dish={1} /></Push>;
  return (<><Push t={t} t0={L('b06').start} d={ap - L('b06').start} z0={1.15} z1={1.3} cy={760}><Recorder t={t} play={1} /></Push>
    <Inset t={t} t0={L('b06').start + 0.2} red={false}><Old><Arturo t={t} talk={talkW(t)} bg="#6a7a8a" /></Old></Inset></>); };
const b07: S = ({t, w}) => { const re = w('regla');
  return <Push t={t} t0={L('b07').start} d={3.2} z0={1.0} z1={1.2} cy={1000}><AntSheet t={t} upto={t > re - 0.3 ? 3 : 2} shake={t > re - 0.3 && t < re + 0.4 ? 0.6 : 0} /></Push>; };
const b08: S = ({t, w}) => { const tr = w('tres'), vo = w('voz');
  if (t < tr - 0.4) return <Push t={t} t0={L('b08').start} d={1} z0={1.0} z1={1.05} cy={900}><AntSheet t={t} upto={3} hi={3} /></Push>;
  if (t > vo - 0.2) return <Push t={t} t0={vo - 0.2} d={1} z0={1.0} z1={1.1}><Young t={t} expr="terror" look={0.4} bg="#140a06" light="#ff9a3a" /></Push>;
  return (<><Push t={t} t0={tr - 0.4} d={3} z0={1.0} z1={1.12} cx={760} cy={800}><RadioSet t={t} rx={0} mic={1} /></Push>
    <Rule t={t} t0={tr - 0.1} n={3} title="NO LE HABLES" sub="A LA RADIO: APRENDEN TU VOZ" /></>); };
const b09: S = ({t, w}) => { const ra = w('radio'), vo = wordTime(TL2, 'b09', 'habla');
  if (t > vo - 0.2) return <Push t={t} t0={vo - 0.2} d={1.2} z0={1.0} z1={1.12}><Young t={t} expr="terror" look={0.5} bg="#140a06" light="#ff9a3a" /></Push>;
  return <Push t={t} t0={L('b09').start} d={1.5} z0={1.0} z1={1.15} cx={760} cy={800}><RadioSet t={t} rx={t > ra - 0.1 ? 1 : 0} /></Push>; };
const b10: S = ({t}) => (<><Push t={t} t0={L('b10').start} d={2} z0={1.15} z1={1.4} cx={760} cy={820} shake={0.3}><Glitch t={t} on={0.5}><RadioSet t={t} rx={radioTalk(t)} /></Glitch></Push>
  <Inset t={t} t0={L('b10').start + 0.1}><Glitch t={t} on={0.6}><Young t={t} expr="calm" talk={talkW(t)} bg="#2a0505" light="#ff3a3a" /></Glitch></Inset></>);
const b11: S = ({t, w}) => { const so = w('sonríe'), al = w('algo');
  if (t > so - 0.05) return <Scare t={t} at={so} glass />;
  if (t > al - 0.15) return <Push t={t} t0={al - 0.15} d={0.6} z0={1.05} z1={1.12} cy={1000}><AltoFace t={t} glass smile={ramp(t, al - 0.1, 0.4)} /></Push>;
  return <Push t={t} t0={L('b11').start} d={al - L('b11').start} z0={1.2} z1={2.0} cx={520} cy={440}><Control t={t} dark={1} win="near" /></Push>; };
const b12: S = ({t}) => <Push t={t} t0={L('b12').start} d={9} z0={1.0} z1={1.05} cy={900}>
  <Split left={<Push t={t} t0={0} d={1} z0={1.3} z1={1.3} cx={760} cy={800}><Tatacoa t={t} altos={7} off look={0.8} dish={1} /></Push>}
    right={<Push t={t} t0={0} d={1} z0={1.2} z1={1.2} cx={500} cy={900}><Control t={t} dark={1} win="many" /></Push>} /></Push>;
const Hud2 = mkHud(TL2, () => '3:10', ['b01', 'Le', 50], ['b12', 'cinco', 5], [['b11', 'sonríe']]);

// ================= PARTE 3 =================
const c01: S = ({t, w}) => { const st = L('c01').start, ca = w('cabeza'); const y = 0.7 * ramp(t, st, 5.4);
  if (t > ca - 0.4) return <Push t={t} t0={ca - 0.4} d={1.2} z0={1.8} z1={2.2} cx={800} cy={1200}><Tatacoa t={t} altos={7} you={y} look={-0.8 + 1.4 * y} /></Push>;
  return <Push t={t} t0={st} d={5} z0={1.05} z1={1.2} cx={600} cy={1050}><Tatacoa t={t} altos={7} you={y} look={-0.8 + 1.4 * y} /></Push>; };
const c02: S = ({t, w}) => { const le = w('lentes'), ar = w('Arturo');
  return (<><Push t={t} t0={t > le - 0.3 ? le - 0.3 : L('c02').start} d={t > le - 0.3 ? 1.2 : 2} z0={1.0} z1={t > le - 0.3 ? 1.7 : 1.08} cx={540} cy={t > le - 0.3 ? 1560 : 900}><TowerBase t={t} /></Push>
    <Inset t={t} t0={ar - 0.2} red={false}><Old><Arturo t={t} bg="#6a7a8a" /></Old></Inset></>); };
const c03: S = ({t, w}) => { const pa = w('palanca'), de = w('detiene'), ar = w('arriba'), to = w('todos');
  if (t < de - 0.3) return <Push t={t} t0={L('c03').start} d={1.2} z0={1.0} z1={1.15} cx={700} cy={800}><TowerBase t={t} glasses={false} lever={ramp(t, pa - 0.3, 0.4)} hand={1} /></Push>;
  if (t < to - 0.2) return <Push t={t} t0={de - 0.3} d={1} z0={1.5} z1={1.6} cx={830} cy={640}><Tatacoa t={t} altos={7} you={1} dish={1} look={0.6} /></Push>;
  return <Push t={t} t0={to - 0.2} d={ar - to + 0.6} z0={1.0} z1={1.5} cx={560} cy={1100} shake={t > ar - 0.05 && t < ar + 0.4 ? 0.4 : 0}><Tatacoa t={t} altos={7} you={1} dish={1} look={0.6} up={ramp(t, ar - 0.4, 0.4)} /></Push>; };
const c04: S = ({t, w}) => { const ba = w('baja'), en = w('encima');
  return <Push t={t} t0={L('c04').start} d={3.5} z0={1.0} z1={1.25} cx={760} cy={900}><Tatacoa t={t} altos={7} you={1} dish={1} up={1} light={0.05 + 0.65 * ramp(t, ba - 0.3, en - ba + 0.3)} beam={ramp(t, en - 0.2, 0.6)} /></Push>; };
const c05: S = ({t, w}) => { const cu = w('cuatro');
  return (<><Push t={t} t0={L('c05').start} d={4} z0={1.0} z1={1.12}><Young t={t} expr="sleep" bg="#b8d8f0" light="#ffffff" /></Push>
    <Rule t={t} t0={cu - 0.1} n={4} title="NO MIRES ARRIBA" sub="SI LA LUZ TE ALUMBRA" /></>); };
const c06: S = ({t, w}) => { const mi = w('miras'), ma = w('mamá'), y = wordTime(TL3, 'c06', 'Y');
  if (t > mi - 0.05) return <Scare t={t} at={mi} bg="#cfe6f8" />;
  if (t > y - 0.15) return <Push t={t} t0={y - 0.15} d={0.4} z0={1.0} z1={1.2} cy={800}><LookUp t={t} k={0.8} who={ramp(t, y - 0.1, mi - y)} /></Push>;
  return <Push t={t} t0={L('c06').start} d={2.5} z0={1.0} z1={1.1}><Young t={t} expr={t > ma - 0.1 ? 'scared' : 'sleep'} look={0} bg="#b8d8f0" light="#ffffff" /></Push>; };
const c07: S = ({t}) => <Aerial t={t} k={ramp(t, L('c07').start - 0.3, 4.6)} />;
const c08: S = ({t, w}) => { const hu = w('huellas');
  if (t > hu - 0.3) return <Push t={t} t0={hu - 0.3} d={2} z0={1.3} z1={1.7} cx={700} cy={1400}><Tatacoa t={t} dawn prints army /></Push>;
  return <Push t={t} t0={L('c08').start} d={3} z0={1.0} z1={1.1} cy={1100}><Tatacoa t={t} dawn army prints /></Push>; };
const c09: S = ({t, w}) => { const ca = w('casete'), vo = w('voz');
  return (<><Push t={t} t0={L('c09').start} d={5} z0={1.1} z1={1.3} cy={700}><Recorder t={t} dawn label="NOCHE · 10-DIC" play={ramp(t, ca - 0.2, 0.3)} /></Push>
    <Inset t={t} t0={vo - 0.2}><Ghost t={t}><Young t={t} expr="scared" talk={talkW(t) * 0.6} bg="#05070c" light="#3a6aff" /></Ghost></Inset></>); };
const c10: S = ({t, w}) => { const nu = w('Pero'), ig = w('Igual');
  if (t > ig - 0.3) return <Push t={t} t0={ig - 0.3} d={1.8} z0={1.0} z1={1.1}><Old><Arturo t={t} bg="#6a7a8a" /></Old></Push>;
  if (t > nu - 0.2) return <Push t={t} t0={nu - 0.2} d={ig - nu} z0={1.0} z1={1.12}><Ghost t={t}><Young t={t} expr="worry" look={0} bg="#05070c" light="#3a6aff" /></Ghost></Push>;
  return <Push t={t} t0={L('c10').start} d={3} z0={1.0} z1={1.15} cx={760} cy={1000}><Tatacoa t={t} dawn nodish /></Push>; };
const c11: S = ({t}) => <Push t={t} t0={L('c11').start} d={9} z0={1.0} z1={1.05} cy={900}>
  <Split left={<Push t={t} t0={0} d={1} z0={1.3} z1={1.3} cx={700} cy={900}><Tatacoa t={t} altos={7} you={1} look={0.6} /></Push>}
    right={<Push t={t} t0={0} d={1} z0={1.2} z1={1.2} cx={500} cy={900}><Control t={t} dark={1} win="many" /></Push>} /></Push>;
const Hud3 = mkHud(TL3, (t) => t > WT('c08', 'seis') - 0.2 ? '6:00' : '3:20', ['c01', 'Sales', 40], ['c06', 'miras', 0.4], [['c06', 'miras']], ['c07', 'Lo']);

const KEYS = ['última', 'grabación', 'antena', 'desierto', 'tatacoa', 'tres', 'mañana', 'solo', 'radar', 'cielo', 'cámara', 'mirando',
  'luz', 'radio', 'hoja', 'escritorio', 'letra', 'ingeniero', 'arturo', 'desapareció', 'once', 'uno', 'salgas', 'dos', 'nadie',
  'seis', 'ventana', 'arena', 'alto', 'flaco', 'puerta', 'golpes', 'ábrame', 'quince', 'años', 'chaqueta', 'cuello',
  'techo', 'sola', 'ejército', 'abra', 'diez', 'segundos', 'contestas', 'callados', 'vivo', 'vacía', 'hable', 'muchos', 'girar',
  'llamando', 'grabadora', 'casete', 'play', 'apagarla', 'afuera', 'regla', 'nada', 'voz', 'ábreme', 'vidrio', 'sonríe',
  'cinco', 'helada', 'altos', 'cabeza', 'torre', 'lentes', 'rotos', 'palanca', 'detiene', 'arriba', 'despacio', 'cuatro', 'mires',
  'mamá', 'nombre', 'miras', 'pequeña', 'verdad', 'huellas', 'descalzos', 'larguísimos', 'nuevo', 'desarmaron',
  'nunca', 'encontraron', 'tú', 'a', 'b', 'comenta'];

export const REGLAS_ANTENA: Record<number, Meta> = {
  1: {title: ['Las reglas de la antena', ''], badge: 'PARTE 1', audio: 'reglas_antena_p1.m4a', tl: TL1, grain: 0.05,
    endcard: ['¿QUÉ HACES?', 'Le abres al ingeniero', 'Le contestas a la radio', 'PARTE 2 HOY · SÍGUEME'],
    keys: KEYS, scenes: {a01, a02, a03, a04, a05, a06, a07, a08, a09, a10, a11, a12}, overlay: Hud1} as Meta,
  2: {title: ['Las reglas de la antena', ''], badge: 'PARTE 2', audio: 'reglas_antena_p2.m4a', tl: TL2, grain: 0.05,
    endcard: ['¿QUÉ HACES?', 'Sales a apagar la antena', 'Te escondes hasta las 6', 'EL FINAL SALE HOY · SÍGUEME'],
    keys: KEYS, scenes: {b01, b02, b03, b04, b05, b06, b07, b08, b09, b10, b11, b12}, overlay: Hud2} as Meta,
  3: {title: ['Las reglas de la antena', ''], badge: 'FINAL', audio: 'reglas_antena_p3.m4a', tl: TL3, grain: 0.05,
    endcard: ['¿HABRÍAS SALIDO?', 'Sí, alguien tenía que hacerlo', 'No, me quedaba adentro', 'SÍGUEME PARA MÁS REGLAS'],
    keys: KEYS, scenes: {c01, c02, c03, c04, c05, c06, c07, c08, c09, c10, c11}, overlay: Hud3} as Meta,
};
