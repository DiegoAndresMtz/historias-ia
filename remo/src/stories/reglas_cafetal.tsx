// «Las reglas del cafetal» (formato 1f: vector plano + reglas). Guion y voz en stories/reglas_cafetal/.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Meta, TL, wordTime, clamp, ramp, Flash} from '../kit';
import {Push, Glitch, Young, Clock, Timer, Rule, Inset, Pata, PataFace, Cafetal, Campamento, PlankDoor, Aurelio, Wilmer, CafeSheet, Barro, Tanque} from '../flat';
import p1 from '../data/reglas_cafetal_p1.json'; import p2 from '../data/reglas_cafetal_p2.json'; import p3 from '../data/reglas_cafetal_p3.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL, TL2 = p2 as unknown as TL, TL3 = p3 as unknown as TL;
const ALL = [TL1, TL2, TL3];
const tlOf = (sc: string) => ALL.find(x => x.lines.some(l => l.scene === sc))!;
const WT = (sc: string, tok: string) => wordTime(tlOf(sc), sc, tok);
const L = (sc: string) => tlOf(sc).lines.find(l => l.scene === sc)!;
const talkW = (t: number) => Math.abs(Math.sin(t * 9)) * 0.9;

// susto: la cara de la Patasola en primer plano abriendo la boca, con glitch y flash rojo
const Scare: React.FC<{t: number; at: number; bg?: string}> = ({t, at, bg = '#060203'}) => {
  const k = ramp(t, at, 0.2) * (t < at + 1.6 ? 1 : 0.6);
  return (<AbsoluteFill style={{background: '#000'}}>
    <Push t={t} t0={at} d={0.35} z0={1.05} z1={1.3} cy={1000} shake={t < at + 1.2 ? 1 : 0.3}>
      <Glitch t={t} on={t < at + 1.2 ? 1 : 0.5}><PataFace t={t} scream={k} reveal={0.6 + 0.4 * k} bg={bg} /></Glitch></Push>
    <Flash t={t} at={at} col="255,30,30" d={0.4} /></AbsoluteFill>);
};
// pantalla partida para las decisiones A/B
const Split: React.FC<{left: any; right: any}> = ({left, right}) => (<AbsoluteFill style={{background: '#000'}}>
  <div style={{position: 'absolute', left: 0, top: 0, width: 536, height: 1920, overflow: 'hidden'}}><div style={{position: 'absolute', left: -270, top: 0, width: 1080, height: 1920}}>{left}</div></div>
  <div style={{position: 'absolute', left: 544, top: 0, width: 536, height: 1920, overflow: 'hidden'}}><div style={{position: 'absolute', left: -270, top: 0, width: 1080, height: 1920}}>{right}</div></div>
  <div style={{position: 'absolute', left: 536, top: 0, width: 8, height: 1920, background: '#e0303a'}} /></AbsoluteFill>);
const WhiteFlash: React.FC<{t: number; at: number}> = ({t, at}) => <Flash t={t} at={at} col="255,255,255" d={0.25} />;

// ================= PARTE 1 =================
const a01: S = ({t, w}) => { const sa = w('saltando'), zi = w('zinc');
  if (t > zi - 0.25) return <Push t={t} t0={zi - 0.25} d={2} z0={1.0} z1={1.1} cy={300} shake={0.25}><Campamento t={t} dent={1} wilmer /></Push>;
  if (t > sa - 0.25) return <Push t={t} t0={sa - 0.25} d={zi - sa} z0={1.9} z1={2.6} cx={800} cy={900}><Cafetal t={t} roof={1} /></Push>;
  return <Push t={t} t0={0} d={sa} z0={1.0} z1={1.35} cx={760} cy={1000}><Cafetal t={t} roof={1} /></Push>; };
const a02: S = ({t, w}) => { const mi = w('mirando'), ca = w('cafetos'), al = w('algo');
  if (t > mi - 0.05 && t < mi + 0.9) return <Scare t={t} at={mi} />;
  if (t >= mi + 0.9) return <Push t={t} t0={mi + 0.9} d={1.2} z0={2.4} z1={2.7} cx={835} cy={820} shake={0.3}><Glitch t={t} on={0.5}><Campamento t={t} dark={1} phone={1} win="eyes" /></Glitch></Push>;
  if (t > ca - 0.2) return <Push t={t} t0={ca - 0.2} d={mi - ca} z0={1.9} z1={2.6} cx={835} cy={820}><Campamento t={t} dark={1} phone={1} win={t > al - 0.1 ? 'eyes' : 'none'} /></Push>;
  return <Push t={t} t0={L('a02').start} d={ca - L('a02').start} z0={1.0} z1={1.6} cx={835} cy={760}><Campamento t={t} dark={1} phone={ramp(t, L('a02').start, 0.6)} /></Push>; };
const a03: S = ({t, w}) => { const wi = w('Wilmer'), va = w('vacía');
  return (<><Push t={t} t0={L('a03').start} d={va - L('a03').start + 0.5} z0={1.1} z1={1.9} cx={170} cy={980} shake={t > va - 0.05 && t < va + 0.3 ? 0.4 : 0}>
    <Campamento t={t} dark={0.8} phone={0.4} /></Push>
    <Inset t={t} t0={wi - 0.2} red={false}><Wilmer t={t} /></Inset></>); };
const a04: S = ({t, w}) => { const au = w('Aurelio');
  return (<><Push t={t} t0={L('a04').start} d={4} z0={1.05} z1={1.15} cy={700}><CafeSheet t={t} upto={2} /></Push>
    <Inset t={t} t0={au - 0.2} red={false}><Aurelio t={t} /></Inset></>); };
const a05: S = ({t, w}) => { const un = w('uno'), dos = w('dos');
  if (t < un - 0.4) return <Push t={t} t0={L('a05').start} d={1} z0={1.0} z1={1.06} cy={700}><CafeSheet t={t} upto={2} hi={1} /></Push>;
  if (t < dos - 0.4) return (<><Push t={t} t0={un - 0.4} d={3} z0={1.0} z1={1.15} cy={500}><Campamento t={t} dark={t > un + 1.6 ? 1 : 0} dent={1} /></Push>
    <Rule t={t} t0={un - 0.1} n={1} title="APAGA LA LUZ" sub="SI OYES UN SOLO PIE EN EL TECHO" /></>);
  return (<><Push t={t} t0={dos - 0.4} d={3} z0={1.2} z1={1.35} cx={700} cy={1050}><Cafetal t={t} roof={1} win={false} /></Push>
    <Rule t={t} t0={dos - 0.1} n={2} title="NO SALGAS" sub="HASTA QUE CANTE EL GALLO" /></>); };
const a06: S = ({t, w}) => { const to = w('tocan'), de = w('Despacio');
  const kn = (t > to - 0.05 && t < to + 0.5) || (t > de - 0.1 && t < de + 0.5) ? 1 : 0;
  if (t > to - 0.2) return <Push t={t} t0={to - 0.2} d={2} z0={1.0} z1={1.2} cy={900} shake={kn * 0.3}><PlankDoor t={t} knock={kn} /></Push>;
  return <Push t={t} t0={L('a06').start} d={to - L('a06').start} z0={1.0} z1={1.25} cy={300} shake={0.2}><Campamento t={t} dark={1} dent={1} /></Push>; };
const a07: S = ({t}) => (<><Push t={t} t0={L('a07').start} d={4.5} z0={1.15} z1={1.35} cy={1100}><PlankDoor t={t} knock={Math.sin(t * 3) > 0.9 ? 1 : 0} /></Push>
  <Inset t={t} t0={L('a07').start + 0.2}><Glitch t={t} on={0.25}><Wilmer t={t} talk={talkW(t)} /></Glitch></Inset></>);
const a08: S = ({t, w}) => { const de = w('debajo'), so = w('solo');
  if (t > de - 0.2) return <Push t={t} t0={de - 0.2} d={so - de + 0.6} z0={1.2} z1={2.0} cx={540} cy={1520} shake={t > so - 0.05 && t < so + 0.4 ? 0.4 : 0}><PlankDoor t={t} one={ramp(t, so - 0.3, 0.3)} /></Push>;
  return <Push t={t} t0={L('a08').start} d={2} z0={1.0} z1={1.1}><Young t={t} expr="worry" look={-0.4} bg="#0c0a08" light="#ffcf8a" /></Push>; };
const a09: S = ({t, w}) => { const tr = w('tres');
  return (<><Push t={t} t0={L('a09').start} d={4} z0={2.0} z1={2.2} cx={540} cy={1520}><PlankDoor t={t} one={1} /></Push>
    <Rule t={t} t0={tr - 0.1} n={3} title="CUÉNTALE LOS PIES" sub="SI LA VOZ ES DE ALGUIEN QUE CONOCES" /></>); };
const a10: S = ({t, w}) => { const le = w('lejos'), ot = w('otro'), no = w('nombre');
  if (t > no - 0.2) return <Push t={t} t0={no - 0.2} d={1.2} z0={1.0} z1={1.12}><Young t={t} expr="terror" look={0.5} bg="#0c0a08" light="#9fb7ff" /></Push>;
  return (<><Push t={t} t0={L('a10').start} d={no - L('a10').start} z0={1.0} z1={t > le ? 2.2 : 1.1} cx={880} cy={1300}><Cafetal t={t} win={false} lamp={ramp(t, le - 0.2, 0.5)} /></Push>
    <Inset t={t} t0={ot - 0.2} red={false}><Wilmer t={t} talk={talkW(t)} /></Inset></>); };
const a11: S = ({t}) => <Push t={t} t0={L('a11').start} d={9} z0={1.0} z1={1.05} cy={900}>
  <Split left={<Push t={t} t0={0} d={1} z0={1.5} z1={1.5} cx={540} cy={1400}><PlankDoor t={t} one={1} knock={Math.sin(t * 2) > 0.92 ? 1 : 0} /></Push>}
    right={<Push t={t} t0={0} d={1} z0={1.8} z1={1.8} cx={800} cy={1250}><Cafetal t={t} win={false} lamp={1} /></Push>} /></Push>;

// interfaz: reloj arriba a la izquierda; cuenta regresiva arriba a la derecha
const mkHud = (tl: TL, clock: (t: number) => string, from: [string, string, number], to: [string, string, number], hide: [string, string][] = []): React.FC<{t: number}> => ({t}) => {
  const t0 = WT(from[0], from[1]), t1 = WT(to[0], to[1]), end = tl.END;
  const secs = t < t1 ? from[2] - (from[2] - to[2]) * clamp((t - t0) / (t1 - t0)) : to[2] - to[2] * clamp((t - t1) / (end - t1));
  for (const [sc, tok] of hide) { const h = WT(sc, tok); if (t > h - 0.05 && t < h + 1.3) return null; }
  return (<><Clock label={clock(t)} />{t > t0 - 0.1 && <Timer secs={secs} a={ramp(t, t0 - 0.1, 0.3)} />}</>);
};
const Hud1 = mkHud(TL1, () => '3:00', ['a02', 'Alumbras', 60], ['a11', 'diez', 10], [['a02', 'mirando']]);

// ================= PARTE 2 =================
const b01: S = ({t, w}) => { const sa = w('Sales');
  if (t > sa - 0.2) return <Push t={t} t0={sa - 0.2} d={3} z0={1.15} z1={1.3} cx={540} cy={1400}><Cafetal t={t} win={false} you={0.15 + 0.35 * ramp(t, sa, 3)} fog={1} /></Push>;
  return <Push t={t} t0={L('b01').start} d={1.5} z0={1.0} z1={1.08}><Young t={t} expr="hush" look={-0.5} bg="#0c0a08" light="#9fb7ff" /></Push>; };
const b02: S = ({t, w}) => { const bo = w('bota'), hu = w('huellas'), en = w('enormes');
  if (t > hu - 0.25) return <Push t={t} t0={hu - 0.25} d={en - hu + 0.8} z0={1.5} z1={1.0} cx={420} cy={1300} shake={t > en - 0.05 && t < en + 0.4 ? 0.4 : 0}><Barro t={t} /></Push>;
  if (t > bo - 0.25) return <Push t={t} t0={bo - 0.25} d={1} z0={1.6} z1={1.8} cx={380} cy={1100}><Barro t={t} prints={0} /></Push>;
  return <Push t={t} t0={L('b02').start} d={bo - L('b02').start} z0={1.3} z1={1.7} cx={700} cy={1060}><Barro t={t} prints={0} /></Push>; };
const b03: S = ({t, w}) => { const ab = w('abierta');
  return <Push t={t} t0={L('b03').start} d={ab - L('b03').start + 0.4} z0={1.2} z1={2.1} cx={860} cy={1120} shake={t > ab - 0.05 && t < ab + 0.4 ? 0.4 : 0}>
    <Cafetal t={t} win={false} open={t > ab - 0.15} fog={0.8} /></Push>; };
const b04: S = ({t, w}) => { const ne = w('neblina'), au = w('Aurelio');
  return (<><Push t={t} t0={L('b04').start} d={4.5} z0={1.25} z1={1.6} cx={360} cy={1350}><Cafetal t={t} win={false} open fog={1.4} aurelio={0.1 + 0.2 * ramp(t, ne, 3.5)} /></Push>
    <Inset t={t} t0={au - 0.2} red={false}><Aurelio t={t} /></Inset></>); };
const b05: S = ({t, w}) => { const tr = w('tres'), es = wordTime(TL2, 'b05', 'Es');
  if (t > es - 0.15) return <Push t={t} t0={es - 0.15} d={1.4} z0={1.0} z1={1.1}><Aurelio t={t} /></Push>;
  return (<><Push t={t} t0={L('b05').start} d={es - L('b05').start} z0={1.0} z1={1.15} cy={1100}><Barro t={t} lamp={false} prints={0.4} boots={ramp(t, tr + 0.6, 0.6)} phone={1} /></Push>
    <Rule t={t} t0={tr - 0.1} n={3} title="CUÉNTALE LOS PIES" sub="DOS BOTAS: ES ÉL" /></>); };
const b06: S = ({t, w}) => { const pa = w('Patasola'), tr = w('treinta');
  if (t > pa - 0.15 && t < tr - 0.2) return <Push t={t} t0={pa - 0.15} d={tr - pa} z0={1.4} z1={1.75} cx={380} cy={1150} shake={t < pa + 0.4 ? 0.4 : 0}>
    <Glitch t={t} on={t < pa + 0.5 ? 0.6 : 0.2}><Cafetal t={t} win={false} fog={1.2} pata="ground" dark={0.15} /></Glitch></Push>;
  return <Push t={t} t0={t > tr ? tr - 0.2 : L('b06').start} d={3} z0={1.0} z1={1.1}><Aurelio t={t} talk={talkW(t)} fear={t > tr ? 0.3 : 0} /></Push>; };
const b07: S = ({t, w}) => { const ag = w('agua');
  if (t > ag - 0.25) return (<><Push t={t} t0={ag - 0.25} d={2.5} z0={1.0} z1={1.12} cy={1100}><Tanque t={t} you={false} /></Push>
    <Rule t={t} t0={ag - 0.1} n={4} title="MÉTETE AL AGUA" sub="ELLA NO CRUZA EL AGUA" /></>);
  return <Push t={t} t0={L('b07').start} d={2.5} z0={1.05} z1={1.2}><Aurelio t={t} talk={talkW(t)} fear={0.4} /></Push>; };
const b08: S = ({t, w}) => { const de = w('Detrás'), ra = w('rápido');
  return <Push t={t} t0={L('b08').start} d={5} z0={1.25} z1={1.5} cx={500} cy={1350} shake={t > de ? 0.25 + 0.3 * ramp(t, ra - 0.5, 0.5) : 0.1}>
    <Cafetal t={t} win={false} fog={1} aurelio={0.25 + 0.05 * Math.sin(t)} you={0.05} run candle={false} pata={t > de - 0.1 ? 'ground' : 'none'} /></Push>; };
const b09: S = ({t, w}) => { const gu = w('guamo'), pe = w('pelo'), sa = w('salta');
  if (t > sa - 0.05 && t < sa + 0.9) return <Scare t={t} at={sa} />;
  if (t >= sa + 0.9) return <Push t={t} t0={sa + 0.9} d={1.5} z0={1.5} z1={1.6} cx={330} cy={1400} shake={0.3}><Glitch t={t} on={0.3}><Cafetal t={t} win={false} fog={1} aurelio={0.25} candle={false} pata="drop" drop={1} /></Glitch></Push>;
  if (t > pe - 0.2) return <Push t={t} t0={pe - 0.2} d={sa - pe} z0={2.2} z1={2.8} cx={430} cy={560}><Cafetal t={t} win={false} fog={1} aurelio={0.25} candle={false} pata="branch" /></Push>;
  return <Push t={t} t0={L('b09').start} d={pe - L('b09').start} z0={1.1} z1={1.7} cx={400} cy={800}><Cafetal t={t} win={false} fog={1} aurelio={0.25} candle={false} pata={t > gu - 0.2 ? 'branch' : 'none'} /></Push>; };
const b10: S = ({t, w}) => { const au = w('Aurelio'), ma = w('machete');
  if (t > au - 0.2) return <Push t={t} t0={au - 0.2} d={1.6} z0={1.0} z1={1.15} shake={0.3}><Aurelio t={t} fear={1} talk={talkW(t)} bg="#1a0406" /></Push>;
  return <Push t={t} t0={L('b10').start} d={2} z0={1.3} z1={1.1} cy={1400} shake={t > ma - 0.05 && t < ma + 0.3 ? 0.5 : 0}><Barro t={t} lamp={false} prints={0.6} machete phone={0.7} /></Push>; };
const b11: S = ({t}) => <Push t={t} t0={L('b11').start} d={9} z0={1.0} z1={1.05} cy={900}>
  <Split left={<Push t={t} t0={0} d={1} z0={1.3} z1={1.3} cx={540} cy={1400}><Barro t={t} lamp={false} prints={0.6} machete phone={0.7} /></Push>}
    right={<Push t={t} t0={0} d={1} z0={1.15} z1={1.15} cx={540} cy={1100}><Tanque t={t} you={false} /></Push>} /></Push>;
const Hud2 = mkHud(TL2, () => '3:10', ['b01', 'No', 50], ['b11', 'cinco', 5], [['b09', 'salta']]);

// ================= PARTE 3 =================
const c01: S = ({t, w}) => { const el = w('Ella'), la = w('larguísima');
  if (t > la - 0.3) return <Push t={t} t0={la - 0.3} d={1.4} z0={1.5} z1={2.0} cx={340} cy={1250} shake={t < la + 0.4 ? 0.3 : 0}><Cafetal t={t} win={false} fog={1} aurelio={0.25} candle={false} pata="drop" drop={1} you={0.55} /></Push>;
  if (t > el - 0.2) return <Push t={t} t0={el - 0.2} d={la - el} z0={1.2} z1={1.5} cx={420} cy={1350}><Cafetal t={t} win={false} fog={1} aurelio={0.25} candle={false} pata="drop" drop={1} you={0.55} /></Push>;
  return <Push t={t} t0={L('c01').start} d={el - L('c01').start} z0={1.0} z1={1.15} cy={1400}><Barro t={t} lamp={false} prints={0.6} machete phone={0.7} /></Push>; };
const c02: S = ({t, w}) => { const da = w('das'), ri = w('ríe'), wi = w('Wilmer');
  if (t > ri - 0.15) return (<><Push t={t} t0={ri - 0.15} d={2} z0={1.0} z1={1.15} cy={1000} shake={0.2}><Glitch t={t} on={0.4}><PataFace t={t} laugh={1} reveal={0.8} /></Glitch></Push>
    <Inset t={t} t0={wi - 0.2}><Glitch t={t} on={0.6}><Wilmer t={t} cosa={1} /></Glitch></Inset></>);
  return (<><Push t={t} t0={L('c02').start} d={ri - L('c02').start} z0={1.6} z1={1.9} cx={360} cy={1250} shake={t > da - 0.05 && t < da + 0.4 ? 0.8 : 0}>
    <Cafetal t={t} win={false} fog={1} aurelio={0.25} candle={false} pata="drop" drop={1} you={0.45} /></Push><WhiteFlash t={t} at={da} /></>); };
const c03: S = ({t}) => <Push t={t} t0={L('c03').start} d={2.6} z0={1.05} z1={1.2} shake={0.25}><Aurelio t={t} fear={1} talk={talkW(t)} bg="#1a0406" /></Push>;
const c04: S = ({t, w}) => { const ti = w('tiras'), or = w('orilla');
  return (<><Push t={t} t0={L('c04').start} d={or - L('c04').start + 1} z0={1.0} z1={1.15} cy={1100} shake={t > ti - 0.05 && t < ti + 0.4 ? 0.4 : 0}>
    <Tanque t={t} pata={ramp(t, or - 0.3, 0.4)} /></Push><WhiteFlash t={t} at={ti} /></>); };
const c05: S = ({t, w}) => { const au = w('Aurelio'), wi = w('Wilmer'), ma = w('mamá');
  if (t > ma - 0.2) return <Push t={t} t0={ma - 0.2} d={1.6} z0={1.0} z1={1.12}><Young t={t} expr="terror" look={0.3} bg="#04070e" light="#9fb7ff" /></Push>;
  return (<><Push t={t} t0={L('c05').start} d={4} z0={1.2} z1={1.4} cx={780} cy={640}><Tanque t={t} pata={1} /></Push>
    {t < wi - 0.2 ? <Inset t={t} t0={au - 0.2}><Glitch t={t} on={0.3}><Aurelio t={t} talk={talkW(t)} /></Glitch></Inset>
      : <Inset t={t} t0={wi - 0.2}><Glitch t={t} on={0.3}><Wilmer t={t} talk={talkW(t)} /></Glitch></Inset>}</>); };
const c06: S = ({t, w}) => { const ca = w('canta');
  return <Push t={t} t0={L('c06').start} d={ca - L('c06').start + 1} z0={1.0} z1={1.9} cx={864} cy={480}><Tanque t={t} pata={0} gallo={ramp(t, ca - 0.3, 0.3)} /></Push>; };
const c07: S = ({t, w}) => { const sa = w('Sales'), ho = w('hoja');
  if (t > ho - 0.2) return <Push t={t} t0={ho - 0.2} d={2} z0={1.0} z1={1.1} cy={800}><CafeSheet t={t} upto={4} wet={1} /></Push>;
  return <Push t={t} t0={L('c07').start} d={3} z0={1.0} z1={1.1} cy={1100}><Tanque t={t} pata={1 - ramp(t, L('c07').start, 1)} gallo={1} out={ramp(t, sa - 0.2, 1)} /></Push>; };
const c08: S = ({t, w}) => { const ap = w('apareció'), ci = w('cinco');
  if (t < ap - 0.2) return <Push t={t} t0={L('c08').start} d={1} z0={1.0} z1={1.05} cy={800}><CafeSheet t={t} upto={4} wet={1} /></Push>;
  return (<><Push t={t} t0={ap - 0.2} d={3} z0={1.0} z1={1.15} cy={800} shake={t > ci - 0.05 && t < ci + 0.4 ? 0.3 : 0}><CafeSheet t={t} back={ramp(t, ap, 1.4)} /></Push>
    <Rule t={t} t0={ci - 0.1} n={5} title="NO HAY GALLO" sub="EN ESTA FINCA" /></>); };
const c09: S = ({t, w}) => { const de = w('detrás'), ah = w('ahora');
  if (t > de - 0.05) return <Scare t={t} at={de} />;
  if (t > ah - 0.2) return <Push t={t} t0={ah - 0.2} d={de - ah} z0={1.0} z1={1.15}><Young t={t} expr="terror" look={-0.8} bg="#04070e" light="#9fb7ff" /></Push>;
  return <Push t={t} t0={L('c09').start} d={2} z0={1.6} z1={2.0} cx={864} cy={480}><Tanque t={t} pata={0} gallo={1} out={1} /></Push>; };
const c10: S = ({t, w}) => { const gu = w('guamo');
  return <Push t={t} t0={L('c10').start} d={5} z0={1.0} z1={t > gu - 0.2 ? 1.6 : 1.1} cx={360} cy={1400}><Cafetal t={t} dawn fog={0.5} covered win={false} /></Push>; };
const c11: S = ({t}) => <Push t={t} t0={L('c11').start} d={4.5} z0={1.4} z1={1.0} cx={700} cy={1100}><Cafetal t={t} dawn fog={0.6} closed win={false} /></Push>;
const c12: S = ({t}) => <Push t={t} t0={L('c12').start} d={9} z0={1.0} z1={1.05} cy={900}>
  <Split left={<Push t={t} t0={0} d={1} z0={1.6} z1={1.6} cx={760} cy={620}><Tanque t={t} pata={0} gallo={1} out={1} /></Push>}
    right={<Push t={t} t0={0} d={1} z0={1.3} z1={1.3} cx={420} cy={1150}><Tanque t={t} pata={1} /></Push>} /></Push>;
// reloj 4:20 → 4:40 (canta «el gallo») → 6:00; la cuenta regresiva es hasta las 5:00 y se congela en 20:00 cuando canta: el gallo era ella
const Hud3: React.FC<{t: number}> = ({t}) => {
  const t0 = WT('c01', 'Te'), t1 = WT('c06', 'canta'), sc = WT('c09', 'detrás'), seis = WT('c10', 'seis');
  if (t > sc - 0.05 && t < sc + 1.3) return null;
  const lab = t > seis - 0.2 ? '6:00' : t > WT('c06', 'cuarenta') - 0.2 ? '4:40' : '4:20';
  const secs = t < t1 ? 2400 - 1200 * clamp((t - t0) / (t1 - t0)) : 1200;
  return (<><Clock label={lab} />{t < seis - 0.2 && <Timer secs={secs} a={ramp(t, t0 - 0.1, 0.3)} />}</>);
};

const KEYS = ['tres', 'mañana', 'finca', 'cafetera', 'quindío', 'solo', 'pie', 'techo', 'zinc', 'celular', 'ventana', 'cafetos', 'mirando',
  'apagas', 'wilmer', 'vacía', 'hoja', 'aurelio', 'mayordomo', 'cosecha', 'uno', 'luz', 'dos', 'gallo', 'saltos', 'puerta',
  'despacio', 'ábrame', 'frío', 'voz', 'sombra', 'pies', 'cuéntale', 'lejos', 'nombre', 'diez', 'segundos', 'descalzo',
  'linterna', 'barro', 'bota', 'huellas', 'enormes', 'abierta', 'neblina', 'machete', 'vela', 'botas', 'patasola', 'treinta',
  'hermano', 'beneficiadero', 'agua', 'tac', 'rápido', 'guamo', 'pelo', 'encima', 'corras', 'cinco', 'agachada', 'pierna',
  'larguísima', 'ríe', 'risa', 'tanque', 'orilla', 'mamá', 'cuarenta', 'canta', 'temblando', 'empapada', 'detrás',
  'seis', 'descalzos', 'cerraron', 'nadie', 'café', 'habrías', 'tú', 'a', 'b', 'comenta'];

export const REGLAS_CAFETAL: Record<number, Meta> = {
  1: {title: ['Las reglas del cafetal', ''], badge: 'PARTE 1', audio: 'reglas_cafetal_p1.m4a', tl: TL1, grain: 0.05,
    endcard: ['¿QUÉ HACES?', 'Le abres al Wilmer de la puerta', 'Sales a buscar al otro', 'PARTE 2 HOY · SÍGUEME'],
    keys: KEYS, scenes: {a01, a02, a03, a04, a05, a06, a07, a08, a09, a10, a11}, overlay: Hud1} as Meta,
  2: {title: ['Las reglas del cafetal', ''], badge: 'PARTE 2', audio: 'reglas_cafetal_p2.m4a', tl: TL2, grain: 0.05,
    endcard: ['¿QUÉ HACES?', 'Te devuelves por don Aurelio', 'Corres al agua', 'EL FINAL SALE HOY · SÍGUEME'],
    keys: KEYS, scenes: {b01, b02, b03, b04, b05, b06, b07, b08, b09, b10, b11}, overlay: Hud2} as Meta,
  3: {title: ['Las reglas del cafetal', ''], badge: 'FINAL', audio: 'reglas_cafetal_p3.m4a', tl: TL3, grain: 0.05,
    endcard: ['¿HABRÍAS SALIDO DEL AGUA?', 'Sí, ya había cantado el gallo', 'No, hasta que saliera el sol', 'SÍGUEME PARA MÁS REGLAS'],
    keys: KEYS, scenes: {c01, c02, c03, c04, c05, c06, c07, c08, c09, c10, c11, c12}, overlay: Hud3} as Meta,
};
