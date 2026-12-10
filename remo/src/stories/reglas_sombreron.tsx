// «Las reglas del Sombrerón» (formato 1f: vector plano + reglas). Guion y voz en stories/reglas_sombreron/.
// Parálisis del sueño + el Hombre del sombrero + El Sombrerón de Antioquia. El reloj de arriba nunca se mueve de las 3:00: ese es el giro.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Meta, TL, wordTime, clamp, ramp, Flash} from '../kit';
import {Push, Glitch, Young, Clock, Timer, Rule, Inset, Door, Sombreron, SombreFace, PerroFace, Abuela, Pieza, Lids, Pie, SomSheet, Corredor, Calle, Torre, Huellas} from '../flat';
import p1 from '../data/reglas_sombreron_p1.json'; import p2 from '../data/reglas_sombreron_p2.json'; import p3 from '../data/reglas_sombreron_p3.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL, TL2 = p2 as unknown as TL, TL3 = p3 as unknown as TL;
const ALL = [TL1, TL2, TL3];
const tlOf = (sc: string) => ALL.find(x => x.lines.some(l => l.scene === sc))!;
const WT = (sc: string, tok: string) => wordTime(tlOf(sc), sc, tok);
const L = (sc: string) => tlOf(sc).lines.find(l => l.scene === sc)!;
const talkW = (t: number) => Math.abs(Math.sin(t * 9)) * 0.9;

// susto: la cara del Sombrerón (o la del perro) en primer plano con glitch y flash rojo
const Scare: React.FC<{t: number; at: number; dog?: boolean; abuela?: boolean; hat?: boolean}> = ({t, at, dog = false, abuela = false, hat = true}) => {
  const k = ramp(t, at, 0.2) * (t < at + 1.6 ? 1 : 0.6);
  return (<AbsoluteFill style={{background: '#000'}}>
    <Push t={t} t0={at} d={0.35} z0={1.05} z1={1.3} cy={1000} shake={t < at + 1.2 ? 1 : 0.3}>
      <Glitch t={t} on={t < at + 1.2 ? 1 : 0.5}>{dog ? <PerroFace t={t} snarl={0.3 + 0.7 * k} /> : <SombreFace t={t} scream={k} abuela={abuela} hat={hat} />}</Glitch></Push>
    <Flash t={t} at={at} col="255,30,30" d={0.4} /></AbsoluteFill>);
};
// pantalla partida para las decisiones A/B
const Split: React.FC<{left: any; right: any}> = ({left, right}) => (<AbsoluteFill style={{background: '#000'}}>
  <div style={{position: 'absolute', left: 0, top: 0, width: 536, height: 1920, overflow: 'hidden'}}><div style={{position: 'absolute', left: -270, top: 0, width: 1080, height: 1920}}>{left}</div></div>
  <div style={{position: 'absolute', left: 544, top: 0, width: 536, height: 1920, overflow: 'hidden'}}><div style={{position: 'absolute', left: -270, top: 0, width: 1080, height: 1920}}>{right}</div></div>
  <div style={{position: 'absolute', left: 536, top: 0, width: 8, height: 1920, background: '#e0303a'}} /></AbsoluteFill>);
const WhiteFlash: React.FC<{t: number; at: number}> = ({t, at}) => <Flash t={t} at={at} col="255,255,255" d={0.25} />;
// a través de los párpados cerrados (luz rojiza)
const Shut: React.FC<{t: number; children: any; k?: number; finger?: number}> = ({t, children, k = 1, finger = 0}) => (<AbsoluteFill>{children}<Lids t={t} k={k} finger={finger} /></AbsoluteFill>);

// ================= PARTE 1 =================
const a01: S = ({t, w}) => { const ca = w('casa'), de = w('despiertas'), dd = w('dedo');
  if (t > dd - 0.2) return <Push t={t} t0={dd - 0.2} d={1.5} z0={1.0} z1={1.12} cy={1500} shake={0.15}><Pie t={t} still /></Push>;
  if (t > de - 0.2) return <Push t={t} t0={de - 0.2} d={dd - de} z0={1.0} z1={1.15}><Young t={t} expr="terror" bg="#0b0f1c" light="#9fb7ff" /></Push>;
  if (t > ca - 0.2) return <Push t={t} t0={ca - 0.2} d={de - ca} z0={1.0} z1={1.5} cx={300} cy={1150}><Calle t={t} /></Push>;
  return <Push t={t} t0={0} d={ca} z0={1.15} z1={1.3} cx={560} cy={700}><Pieza t={t} som={0.7} dark={0.1} /></Push>; };
const a02: S = ({t, w}) => { const pi = w('pies'), al = w('altísimo'), en = w('enorme'), ag = w('agacha'), mi = w('mirarte');
  if (t > mi - 0.05) return <Scare t={t} at={mi} />;
  if (t > ag - 0.2) return <Push t={t} t0={ag - 0.2} d={mi - ag} z0={1.4} z1={2.2} cx={560} cy={700}><Pieza t={t} som={1} lean={ramp(t, ag - 0.1, mi - ag)} grin={0.6} /></Push>;
  if (t > en - 0.3) return <Push t={t} t0={en - 0.3} d={ag - en + 0.3} z0={1.6} z1={1.9} cx={560} cy={430}><Pieza t={t} som={1} /></Push>;
  if (t > al - 0.2) return <Push t={t} t0={al - 0.2} d={en - al} z0={1.15} z1={1.5} cx={560} cy={800}><Pieza t={t} som={1} /></Push>;
  return <Push t={t} t0={L('a02').start} d={al - L('a02').start} z0={1.0} z1={1.15} cy={1000}><Pieza t={t} som={ramp(t, pi - 0.2, 0.8)} /></Push>; };
const a03: S = ({t, w}) => { const ab = w('abuela'), mu = w('muerto');
  if (t > mu - 0.2) return <Push t={t} t0={mu - 0.2} d={1.6} z0={1.3} z1={1.5} cx={560} cy={700} shake={t < mu + 0.4 ? 0.3 : 0}><Pieza t={t} som={1} lean={0.3} dark={0.15} /></Push>;
  return (<><Push t={t} t0={L('a03').start} d={mu - L('a03').start} z0={1.0} z1={1.12} shake={0.05}><Young t={t} expr="terror" bg="#0b0f1c" light="#9fb7ff" /></Push>
    <Inset t={t} t0={ab - 0.2} red={false}><Abuela t={t} /></Inset></>); };
const a05: S = ({t, w}) => { const un = w('uno'), dos = w('dos');
  if (t < un - 0.4) return <Push t={t} t0={L('a05').start} d={un - L('a05').start} z0={1.0} z1={1.08} cy={700}><SomSheet t={t} upto={2} /></Push>;
  if (t < dos - 0.4) return (<><Push t={t} t0={un - 0.4} d={4} z0={1.0} z1={1.12} cy={1500}><Pie t={t} k={t > un + 1.5 ? 1 : 0} /></Push>
    <Rule t={t} t0={un - 0.1} n={1} title="CIERRA LOS OJOS" sub="Y MUEVE EL DEDO GORDO DEL PIE" /></>);
  return (<><Push t={t} t0={dos - 0.4} d={4} z0={1.7} z1={1.95} cx={560} cy={470}><Pieza t={t} som={1} /></Push>
    <Rule t={t} t0={dos - 0.1} n={2} title="NO LE MIRES LA CARA" sub="DEBAJO DEL SOMBRERO" /></>); };
const a06: S = ({t, w}) => { const ci = w('Cierras'), mu = w('Mueves'), po = w('pone'), la = w('lápida');
  if (t > po - 0.2) return (<Shut t={t} k={0.3}><Push t={t} t0={po - 0.2} d={la - po + 0.6} z0={1.0} z1={1.12} cy={1500} shake={t > la - 0.05 && t < la + 0.5 ? 0.5 : 0.05}>
    <Pieza t={t} som={1} lean={0.4} hat={ramp(t, po, 1.0)} /></Push></Shut>);
  if (t > mu - 0.2) return <Shut t={t} k={0.4}><Push t={t} t0={mu - 0.2} d={2} z0={1.0} z1={1.1} cy={1500}><Pie t={t} k={1} /></Push></Shut>;
  return <Shut t={t} k={ramp(t, ci, mu - ci - 0.1)}><Push t={t} t0={L('a06').start} d={2} z0={1.2} z1={1.3} cx={560} cy={800}><Pieza t={t} som={1} /></Push></Shut>; };
const a07: S = ({t, w}) => { const re = w('relincha'), pe = w('perros');
  return <Push t={t} t0={L('a07').start} d={4} z0={1.1} z1={1.45} cx={480} cy={1250} shake={t > re && t < re + 0.6 ? 0.2 : 0}><Calle t={t} horse={t > re - 0.2} dogs={t > pe - 0.2} chains={false} /></Push>; };
const a08: S = ({t}) => (<><Push t={t} t0={L('a08').start} d={4.5} z0={1.0} z1={1.12}><Young t={t} expr="sleep" bg="#1a0606" light="#ff7a6a" /></Push>
  <Inset t={t} t0={L('a08').start + 0.2}><Glitch t={t} on={0.2}><Abuela t={t} talk={talkW(t)} /></Glitch></Inset></>);
const a09: S = ({t, w}) => { const ro = w('roncando');
  if (t > ro - 0.3) return <Push t={t} t0={ro - 0.3} d={2.5} z0={1.0} z1={1.12}><Abuela t={t} sleep bg="#0a0e1a" light="#9fb7ff" /></Push>;
  return <Push t={t} t0={L('a09').start} d={ro - L('a09').start} z0={1.0} z1={1.25} cy={1300}><Door t={t} feet="feet" light={0.8} /></Push>; };
const a10: S = ({t, w}) => { const tr = w('tres'), pi = w('pide');
  if (t > pi - 0.2) return (<><Push t={t} t0={pi - 0.2} d={3} z0={1.0} z1={1.15} cy={1000}><Glitch t={t} on={0.35}><Abuela t={t} cosa bg="#0a0306" light="#ff4a3a" /></Glitch></Push>
    <Rule t={t} t0={tr - 0.1} n={3} title="NO ABRAS LOS OJOS" sub="SI ALGUIEN DE LA CASA TE LO PIDE" /></>);
  return (<><Push t={t} t0={L('a10').start} d={2} z0={1.0} z1={1.06} cy={800}><SomSheet t={t} upto={3} hi={3} /></Push>
    <Rule t={t} t0={tr - 0.1} n={3} title="NO ABRAS LOS OJOS" sub="SI ALGUIEN DE LA CASA TE LO PIDE" /></>); };
const a11: S = ({t, w}) => { const de = w('dedo'), pa = w('párpado');
  return <Shut t={t} k={1} finger={0.65 * ramp(t, de - 0.1, pa - de + 0.2)}><Push t={t} t0={L('a11').start} d={pa - L('a11').start + 0.6} z0={1.4} z1={1.55} cx={560} cy={60} shake={t > pa - 0.05 && t < pa + 0.5 ? 0.45 : 0}>
    <Pieza t={t} som={1} lean={1} grin={1} dark={0.1} /></Push></Shut>; };
const a12: S = ({t}) => <Push t={t} t0={L('a12').start} d={9} z0={1.0} z1={1.05} cy={900}>
  <Split left={<Shut t={t} k={1} finger={0.65}><Push t={t} t0={0} d={1} z0={1.5} z1={1.5} cx={560} cy={60}><Pieza t={t} som={1} lean={1} grin={1} /></Push></Shut>}
    right={<Push t={t} t0={0} d={1} z0={1.2} z1={1.2} cx={420} cy={1450}><Pie t={t} k={1} /></Push>} /></Push>;

// interfaz: reloj arriba a la izquierda (SIEMPRE 3:00: es el giro); cuenta regresiva arriba a la derecha
const mkHud = (tl: TL, from: [string, string, number], to: [string, string, number], hide: [string, string][] = []): React.FC<{t: number}> => ({t}) => {
  const t0 = WT(from[0], from[1]), t1 = WT(to[0], to[1]), end = tl.END;
  const secs = t < t1 ? from[2] - (from[2] - to[2]) * clamp((t - t0) / (t1 - t0)) : to[2] - to[2] * clamp((t - t1) / (end - t1));
  for (const [sc, tok] of hide) { const h = WT(sc, tok); if (t > h - 0.05 && t < h + 1.3) return null; }
  return (<><Clock label="3:00" />{t > t0 - 0.1 && <Timer secs={secs} a={ramp(t, t0 - 0.1, 0.3)} />}</>);
};
const Hud1 = mkHud(TL1, ['a03', 'voz', 60], ['a12', 'diez', 10], [['a02', 'mirarte']]);

// ================= PARTE 2 =================
const b01: S = ({t, w}) => { const mu = w('Mueves'), ve = w('verdad');
  if (t > mu - 0.2) return (<><Shut t={t} k={0.5 - 0.5 * ramp(t, ve - 0.1, 0.3)}><Push t={t} t0={mu - 0.2} d={ve - mu + 0.5} z0={1.0} z1={1.2} cy={1500}><Pie t={t} k={0.3 + 0.7 * ramp(t, mu, ve - mu)} /></Push></Shut><WhiteFlash t={t} at={ve} /></>);
  return <Push t={t} t0={L('b01').start} d={mu - L('b01').start} z0={1.0} z1={1.1} shake={0.08}><Young t={t} expr="sleep" bg="#1a0606" light="#ff7a6a" /></Push>; };
const b02: S = ({t, w}) => { const go = w('golpe'), so = w('sombrero');
  if (t > so - 0.2) return <Push t={t} t0={so - 0.2} d={2.5} z0={1.15} z1={1.0} cy={900}><Pieza t={t} /></Push>;
  return <Push t={t} t0={L('b02').start} d={1.6} z0={1.0} z1={1.12} shake={t > go - 0.05 && t < go + 0.5 ? 0.5 : 0}><Young t={t} expr="terror" bg="#0b0f1c" light="#9fb7ff" /></Push>; };
const b03: S = ({t, w}) => { const ba = w('barro'), hu = w('huellas');
  if (t > hu - 0.2) return <Push t={t} t0={hu - 0.2} d={2.4} z0={1.0} z1={1.15} cx={540} cy={900}><Huellas t={t} k={ramp(t, hu - 0.2, 1.6)} /></Push>;
  return <Push t={t} t0={L('b03').start} d={hu - L('b03').start} z0={1.0} z1={1.5} cx={540} cy={1650} shake={t > ba - 0.05 && t < ba + 0.4 ? 0.3 : 0}><Pieza t={t} mud={ramp(t, ba - 0.2, 0.4)} /></Push>; };
const b04: S = ({t, w}) => { const cu = w('cuatro');
  if (t > cu - 0.3) return (<><Push t={t} t0={cu - 0.3} d={4} z0={1.0} z1={1.15} cy={900}><Corredor t={t} lit={0} /></Push>
    <Rule t={t} t0={cu - 0.1} n={4} title="PRENDE LAS LUCES" sub="CUANDO TE DESPIERTES" /></>);
  return <Push t={t} t0={L('b04').start} d={cu - L('b04').start} z0={1.0} z1={1.1} cy={900}><SomSheet t={t} upto={4} hi={4} /></Push>; };
const b05: S = ({t, w}) => { const co = w('corredor'), coc = w('cocina'), cu = w('cuarto'), pu = w('puerta'), ab = w('abierta');
  const lit = t > coc - 0.1 ? (t > cu - 0.3 ? 3 : 2) : t > co - 0.1 ? 1 : 0;
  if (t > pu - 0.3) return <Push t={t} t0={pu - 0.3} d={ab - pu + 1.2} z0={1.1} z1={2.0} cx={540} cy={960}><Corredor t={t} lit={3} abu door={t > ab - 0.2} far={ramp(t, ab + 0.3, 0.8)} /></Push>;
  if (t > cu - 0.3) return <Push t={t} t0={cu - 0.3} d={pu - cu} z0={1.0} z1={1.8} cx={800} cy={1050}><Corredor t={t} lit={3} abu /></Push>;
  return <Push t={t} t0={L('b05').start} d={cu - L('b05').start} z0={1.0} z1={1.12} cy={900}><Corredor t={t} lit={lit} /></Push>; };
const b06: S = ({t, w}) => { const ca = w('caballo'), pe = w('perros'), el = w('él'), fa = w('faroles');
  if (t > el - 0.2) return <Push t={t} t0={el - 0.2} d={fa - el + 0.4} z0={1.5} z1={1.9} cx={640} cy={t > fa - 0.3 ? 700 : 1300} shake={t > fa - 0.05 && t < fa + 0.4 ? 0.35 : 0}>
    <Calle t={t} frame horse dogs som /></Push>;
  return <Push t={t} t0={L('b06').start} d={el - L('b06').start} z0={1.0} z1={1.3} cx={540} cy={1200}><Calle t={t} frame horse={t > ca - 0.2} dogs={t > pe - 0.2} chains={false} /></Push>; };
const b07: S = ({t, w}) => { const mi = w('mirándole');
  if (t > mi - 0.2) return <Push t={t} t0={mi - 0.2} d={2} z0={1.0} z1={1.12}><Glitch t={t} on={0.15}><Abuela t={t} bg="#160608" light="#ff6a4a" /></Glitch></Push>;
  return <Push t={t} t0={L('b07').start} d={mi - L('b07').start} z0={1.15} z1={1.4} cx={580} cy={1200}><Calle t={t} horse dogs som abuela /></Push>; };
const b08: S = ({t, w}) => { const qu = w('quita'), el = w('ella'), qi = w('quieta'), ca = w('cama');
  if (t > ca - 0.2) return <Push t={t} t0={ca - 0.2} d={1.5} z0={1.1} z1={1.2} cy={1400}><Glitch t={t} on={0.4}><Pieza t={t} hat={1} dark={0.2} /></Glitch></Push>;
  if (t > qi - 0.2) return <Push t={t} t0={qi - 0.2} d={ca - qi} z0={1.0} z1={1.12}><Abuela t={t} hat bg="#0a0a10" light="#9fb7ff" /></Push>;
  return <Push t={t} t0={L('b08').start} d={qi - L('b08').start} z0={1.4} z1={1.7} cx={570} cy={1250}><Calle t={t} horse dogs som somHat={t < qu + 0.3} abuela abuelaHat={t > el - 0.2} /></Push>; };
const b09: S = ({t, w}) => { const vo = w('voltean'), vi = w('vienen'), en = w('encima');
  if (t > en - 0.05 && t < en + 0.9) return <Scare t={t} at={en} dog />;
  if (t >= en + 0.9) return <Push t={t} t0={en + 0.9} d={1.5} z0={1.1} z1={1.2} cy={1300} shake={0.4}><Glitch t={t} on={0.3}><Calle t={t} horse som={false} abuela abuelaHat dogs dogsRun={0.9} /></Glitch></Push>;
  return <Push t={t} t0={L('b09').start} d={en - L('b09').start} z0={1.3} z1={1.1} cx={600} cy={1350} shake={t > vi ? 0.2 : 0}>
    <Calle t={t} horse som abuela abuelaHat dogs somHat={false} dogsRun={0.6 * ramp(t, vi - 0.1, en - vi)} /></Push>; };
const b10: S = ({t, w}) => { const ti = w('tiempo');
  return (<><Push t={t} t0={L('b10').start} d={2.5} z0={1.0} z1={1.12} cy={1300} shake={t > ti - 0.05 && t < ti + 0.6 ? 0.6 : 0}>
    <Door t={t} feet="paws" scratch={t > ti ? 1 : 0} shake={t > ti - 0.05 && t < ti + 0.8 ? 1 : 0} /></Push><WhiteFlash t={t} at={ti} /></>); };
const b11: S = ({t}) => <Push t={t} t0={L('b11').start} d={9} z0={1.0} z1={1.05} cy={900}>
  <Split left={<Push t={t} t0={0} d={1} z0={1.7} z1={1.7} cx={560} cy={1150}><Calle t={t} horse dogs abuela abuelaHat /></Push>}
    right={<Push t={t} t0={0} d={1} z0={1.0} z1={1.0} cx={540} cy={900}><Corredor t={t} lit={3} /></Push>} /></Push>;
const Hud2 = mkHud(TL2, ['b01', 'Aprietas', 50], ['b11', 'cinco', 5], [['b09', 'encima']]);

// ================= PARTE 3 =================
const c01: S = ({t}) => <Push t={t} t0={L('c01').start} d={3} z0={1.0} z1={1.2} cx={540} cy={1300}><Calle t={t} horse dogs abuela abuelaHat you={ramp(t, L('c01').start, 2.6)} /></Push>;
const c02: S = ({t, w}) => { const qu = w('quietos'), el = w('Él');
  return <Push t={t} t0={L('c02').start} d={4.2} z0={1.2} z1={t > el - 0.2 ? 1.9 : 1.4} cx={620} cy={1150} shake={t > el - 0.05 && t < el + 0.4 ? 0.25 : 0}>
    <Calle t={t} horse dogs abuela abuelaHat you={1} clock={0} /></Push>; };
const c03: S = ({t, w}) => { const qu = w('quitas'), de = w('debajo'), so = w('sonriéndote');
  if (t > so - 0.05) return <Scare t={t} at={so} abuela hat={false} />;
  if (t > de - 0.2) return <Push t={t} t0={de - 0.2} d={so - de} z0={1.0} z1={1.3} cy={1000}><Glitch t={t} on={0.25}><SombreFace t={t} abuela hat={false} smile={ramp(t, de, so - de)} /></Glitch></Push>;
  return (<><Push t={t} t0={L('c03').start} d={de - L('c03').start} z0={1.0} z1={1.15}><Abuela t={t} hat={t < qu + 0.8} bg="#0a0a10" light="#9fb7ff" /></Push><WhiteFlash t={t} at={qu + 0.8} /></>); };
const c04: S = ({t, w}) => { const re = w('reloj'), pu = w('punto'), mi = w('misma');
  if (t > mi - 0.2) return <Push t={t} t0={mi - 0.2} d={2.5} z0={1.0} z1={1.15} shake={0.1}><Young t={t} expr="terror" bg="#160406" light="#ff6a4a" /></Push>;
  if (t > re - 0.2) return <Push t={t} t0={re - 0.2} d={mi - re} z0={1.0} z1={1.25} cy={1000} shake={t > pu - 0.05 && t < pu + 0.4 ? 0.3 : 0}><Torre t={t} bell={1} red={ramp(t, pu - 0.1, 0.4)} /></Push>;
  return <Push t={t} t0={L('c04').start} d={re - L('c04').start} z0={1.0} z1={1.1}><Young t={t} expr="terror" bg="#0b0f1c" light="#9fb7ff" /></Push>; };
const c05: S = ({t, w}) => { const ci = w('cinco'), ho = w('hoja');
  return (<><Push t={t} t0={L('c05').start} d={4} z0={1.0} z1={1.12} cy={850} shake={t > ci - 0.05 && t < ci + 0.4 ? 0.3 : 0}><SomSheet t={t} back={ramp(t, ho, 1.4)} /></Push>
    <Rule t={t} t0={ci - 0.1} n={5} title="SIGUES DORMIDO" sub="SI EL RELOJ SIGUE EN LAS TRES" /></>); };
const c06: S = ({t, w}) => { const nu = w('Nunca'), pe = w('pecho');
  return (<><Shut t={t} k={0.3}><Push t={t} t0={L('c06').start} d={pe - nu + 0.8} z0={1.5} z1={1.0} cx={560} cy={1300}><Pieza t={t} som={1} lean={0.6} hat={1} eyes={1} /></Push></Shut><WhiteFlash t={t} at={nu} /></>); };
const c07: S = ({t, w}) => { const ya = w('Ya');
  return <Shut t={t} k={0.45}><Push t={t} t0={L('c07').start} d={3} z0={1.0} z1={1.15} cy={1500} shake={t > ya - 0.05 && t < ya + 0.5 ? 0.3 : 0}><Pie t={t} still cold /></Push></Shut>; };
const c08: S = ({t}) => (<><Shut t={t} k={0.82}><Push t={t} t0={L('c08').start} d={3} z0={1.75} z1={1.85} cx={560} cy={0}><Pieza t={t} som={1} lean={1} grin={1} hat={1} /></Push></Shut>
  <Inset t={t} t0={L('c08').start + 0.2}><Glitch t={t} on={0.4}><Abuela t={t} cosa talk={talkW(t)} /></Glitch></Inset></>);
const c09: S = ({t, w}) => { const ab = w('abres');
  if (t > ab - 0.05) return <Scare t={t} at={ab} />;
  return <Shut t={t} k={0.82}><Push t={t} t0={L('c09').start} d={1} z0={1.85} z1={1.9} cx={560} cy={0}><Pieza t={t} som={1} lean={1} grin={1} hat={1} /></Push></Shut>; };
const c10: S = ({t, w}) => { const ab = w('abuela'), es = w('Estabas'), ai = w('abiertos');
  if (t > es - 0.2) return (<><Push t={t} t0={es - 0.2} d={ai - es + 1.5} z0={1.0} z1={1.2}><div style={{position: 'absolute', inset: 0, filter: 'saturate(0.35) brightness(0.95)'}}><Young t={t} expr="worry" stare bg="#3a4048" light="#ffe0a0" /></div></Push>
    <Inset t={t} t0={ai - 0.2} red={false}><Abuela t={t} cry cup={1} light="#ffe0a0" bg="#3a3028" /></Inset></>);
  if (t > ab - 0.2) return <Push t={t} t0={ab - 0.2} d={es - ab} z0={1.0} z1={1.1}><Abuela t={t} cup={1} bg="#3a3028" light="#ffe0a0" /></Push>;
  return <Push t={t} t0={L('c10').start} d={ab - L('c10').start} z0={1.0} z1={1.1} cy={900}><Pieza t={t} dawn /></Push>; };
const c11: S = ({t, w}) => { const pi = w('piso');
  if (t > pi - 0.2) return <Push t={t} t0={pi - 0.2} d={3} z0={1.0} z1={1.12} cy={900}><Huellas t={t} dawn k={ramp(t, pi - 0.2, 1.5)} /></Push>;
  return <Push t={t} t0={L('c11').start} d={pi - L('c11').start} z0={1.1} z1={1.2}><div style={{position: 'absolute', inset: 0, filter: 'saturate(0.35) brightness(0.95)'}}><Young t={t} expr="worry" stare bg="#3a4048" light="#ffe0a0" /></div></Push>; };
const c12: S = ({t}) => <Push t={t} t0={L('c12').start} d={4} z0={1.5} z1={1.0} cx={540} cy={1000}><Calle t={t} dawn /></Push>;
const c13: S = ({t}) => <Push t={t} t0={L('c13').start} d={9} z0={1.0} z1={1.05} cy={900}>
  <Split left={<Push t={t} t0={0} d={1} z0={1.0} z1={1.0}><Abuela t={t} hat bg="#0a0a10" light="#9fb7ff" /></Push>}
    right={<Push t={t} t0={0} d={1} z0={1.0} z1={1.0} cx={540} cy={900}><Corredor t={t} lit={3} /></Push>} /></Push>;
// el reloj se queda en 3:00 toda la parte (en «punto» parpadea en rojo); a las seis cambia a 6:00. La cuenta regresiva llega a 0 cuando abres los ojos.
const Hud3: React.FC<{t: number}> = ({t}) => {
  const t0 = WT('c01', 'Sales'), t1 = WT('c09', 'abres'), seis = WT('c10', 'seis'), pu = WT('c04', 'punto');
  for (const h of [WT('c03', 'sonriéndote'), t1]) if (t > h - 0.05 && t < h + 1.3) return null;
  const blink = t > pu - 0.1 && t < pu + 2.5 && Math.sin(t * 14) > 0;
  const secs = 30 - 30 * clamp((t - t0) / (t1 - t0));
  return (<><div style={{opacity: blink ? 0.2 : 1}}><Clock label={t > seis - 0.2 ? '6:00' : '3:00'} /></div>{t < seis - 0.2 && <Timer secs={secs} a={ramp(t, t0 - 0.1, 0.3)} />}</>);
};

const KEYS = ['tres', 'mañana', 'abuela', 'pueblo', 'antioquia', 'mover', 'dedo', 'pies', 'cama', 'altísimo', 'sombrero', 'enorme', 'mirarte',
  'gritar', 'voz', 'muerto', 'hoja', 'reglas', 'uno', 'cierra', 'ojos', 'gordo', 'dos', 'cara', 'pecho', 'lápida', 'caballo',
  'perros', 'cadenas', 'despierto', 'ojitos', 'roncando', 'casa', 'helado', 'párpado', 'diez', 'segundos', 'aprietas',
  'verdad', 'golpe', 'barro', 'herradura', 'cuatro', 'luces', 'corredor', 'cocina', 'vacío', 'abierta', 'empedrada', 'negro',
  'faroles', 'levantadora', 'descalza', 'quieta', 'encima', 'puerta', 'cinco', 'sola', 'quietos', 'sonriéndote',
  'reloj', 'iglesia', 'punto', 'despertado', 'nunca', 'seis', 'chocolate', 'abiertos', 'despertar',
  'diciembre', 'boca', 'arriba', 'tú', 'a', 'b', 'comenta', 'abres'];

export const REGLAS_SOMBRERON: Record<number, Meta> = {
  1: {title: ['Las reglas del Sombrerón', ''], badge: 'PARTE 1', audio: 'reglas_sombreron_p1.m4a', tl: TL1, grain: 0.05,
    endcard: ['¿QUÉ HACES?', 'Abres los ojos', 'Los aprietas y mueves el dedo', 'PARTE 2 HOY · SÍGUEME'],
    keys: KEYS, scenes: {a01, a02, a03, a05, a06, a07, a08, a09, a10, a11, a12}, overlay: Hud1} as Meta,
  2: {title: ['Las reglas del Sombrerón', ''], badge: 'PARTE 2', audio: 'reglas_sombreron_p2.m4a', tl: TL2, grain: 0.05,
    endcard: ['¿QUÉ HACES?', 'Sales a quitarle el sombrero', 'Te quedas adentro con las luces', 'EL FINAL SALE HOY · SÍGUEME'],
    keys: KEYS, scenes: {b01, b02, b03, b04, b05, b06, b07, b08, b09, b10, b11}, overlay: Hud2} as Meta,
  3: {title: ['Las reglas del Sombrerón', ''], badge: 'FINAL', audio: 'reglas_sombreron_p3.m4a', tl: TL3, grain: 0.05,
    endcard: ['¿LE HABRÍAS QUITADO EL SOMBRERO?', 'Sí, era mi abuela', 'No, me quedo adentro', 'SÍGUEME PARA MÁS REGLAS'],
    keys: KEYS, scenes: {c01, c02, c03, c04, c05, c06, c07, c08, c09, c10, c11, c12, c13}, overlay: Hud3} as Meta,
};
