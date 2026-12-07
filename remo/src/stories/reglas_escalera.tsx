// «Las reglas de la escalera» (formato 1f: vector plano + reglas). Guion y voz en stories/reglas_escalera/.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Meta, TL, wordTime, clamp, ramp, Flash} from '../kit';
import {Push, Glitch, Young, Clock, Timer, Rule, Inset, Phone, Stairwell, StairsDown, Ankle, Ajar, Efrain, Reves, WallSheet, Porteria} from '../flat';
import p1 from '../data/reglas_escalera_p1.json'; import p2 from '../data/reglas_escalera_p2.json'; import p3 from '../data/reglas_escalera_p3.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL, TL2 = p2 as unknown as TL, TL3 = p3 as unknown as TL;
const ALL = [TL1, TL2, TL3];
const tlOf = (sc: string) => ALL.find(x => x.lines.some(l => l.scene === sc))!;
const WT = (sc: string, tok: string) => wordTime(tlOf(sc), sc, tok);
const L = (sc: string) => tlOf(sc).lines.find(l => l.scene === sc)!;
const talkW = (t: number) => Math.abs(Math.sin(t * 9)) * 0.9;

// susto: la cara al revés en primer plano, gritando, con glitch y flash rojo
const Scare: React.FC<{t: number; at: number; bg?: string}> = ({t, at, bg = '#2a0505'}) => {
  const k = ramp(t, at, 0.2) * (t < at + 1.6 ? 1 : 0.5);
  return (<AbsoluteFill style={{background: '#000'}}>
    <Push t={t} t0={at} d={0.35} z0={1.1} z1={1.4} cy={960} shake={t < at + 1.2 ? 1 : 0.3}>
      <Glitch t={t} on={t < at + 1.2 ? 1 : 0.5}><Reves t={t} scream={k} bg={bg} /></Glitch></Push>
    <Flash t={t} at={at} col="255,30,30" d={0.4} /></AbsoluteFill>);
};
// pantalla partida para las decisiones A/B
const Split: React.FC<{left: any; right: any}> = ({left, right}) => (<AbsoluteFill style={{background: '#000'}}>
  <div style={{position: 'absolute', left: 0, top: 0, width: 536, height: 1920, overflow: 'hidden'}}><div style={{position: 'absolute', left: -270, top: 0, width: 1080, height: 1920}}>{left}</div></div>
  <div style={{position: 'absolute', left: 544, top: 0, width: 536, height: 1920, overflow: 'hidden'}}><div style={{position: 'absolute', left: -270, top: 0, width: 1080, height: 1920}}>{right}</div></div>
  <div style={{position: 'absolute', left: 536, top: 0, width: 8, height: 1920, background: '#e0303a'}} /></AbsoluteFill>);
// número grande en el centro (conteo de tramos)
const Big: React.FC<{t: number; t0: number; n: string; col?: string}> = ({t, t0, n, col = '#ffd23a'}) => { const a = ramp(t, t0, 0.15); if (a <= 0) return null;
  return <div style={{position: 'absolute', top: 560, width: 1080, textAlign: 'center', fontFamily: 'Montserrat', fontWeight: 900, fontSize: 300, color: col, opacity: a,
    WebkitTextStroke: '16px #000', paintOrder: 'stroke fill', transform: `scale(${1.3 - 0.3 * a})`}}>{n}</div>; };

// ================= PARTE 1 =================
const a01: S = ({t, w}) => { const ba = w('bajando'), si = w('siete'), pi = w('piso');
  if (t < ba - 0.2) return <Push t={t} t0={0} d={3.2} z0={1.0} z1={1.12}><Young t={t} expr="worry" look={-0.3} bg="#0d1420" light="#9fd0ff" /></Push>;
  if (t < pi - 0.3) return <Push t={t} t0={ba - 0.2} d={pi - ba + 0.2} z0={1.0} z1={1.35} cy={700}><StairsDown t={t} /></Push>;
  return <Push t={t} t0={pi - 0.3} d={1.6} z0={1.0} z1={t > si - 0.1 ? 1.7 : 1.2} cx={905} cy={700}><Stairwell t={t} /></Push>; };
const a02: S = ({t, w}) => { const oj = w('ojos'), co = w('corona');
  if (t > oj - 0.05 && t < oj + 0.9) return <Scare t={t} at={oj} />;
  if (t >= oj + 0.9) return <Push t={t} t0={oj + 0.9} d={1.2} z0={2.6} z1={2.9} cx={540} cy={920} shake={0.4}><Glitch t={t} on={0.5}><Stairwell t={t} eyes={1} red={0.4} /></Glitch></Push>;
  return <Push t={t} t0={L('a02').start} d={oj - L('a02').start} z0={1.0} z1={2.4} cx={540} cy={920}><Stairwell t={t} flicker={t > co ? 0.6 : 0} /></Push>; };
const a03: S = ({t, w}) => { const ef = w('Efraín');
  return (<><Push t={t} t0={L('a03').start} d={5} z0={1.0} z1={1.12} cy={700}><WallSheet t={t} upto={3} /></Push>
    <Inset t={t} t0={ef - 0.2} red={false}><Efrain t={t} cold /></Inset></>); };
const a04: S = ({t, w}) => { const un = w('uno'), dos = w('dos');
  if (t < un - 0.4) return <Push t={t} t0={L('a04').start} d={2} z0={1.0} z1={1.08} cy={600}><WallSheet t={t} upto={3} hi={1} /></Push>;
  if (t < dos - 0.4) return (<><Push t={t} t0={un - 0.4} d={3} z0={1.0} z1={1.1} cy={1000}><Stairwell t={t} /></Push>
    <Rule t={t} t0={un - 0.1} n={1} title="DEVUÉLVETE" sub="SI VES ALGO DISTINTO" /></>);
  return (<><Push t={t} t0={dos - 0.4} d={3} z0={1.0} z1={1.2} cy={900}><StairsDown t={t} /></Push>
    <Rule t={t} t0={dos - 0.1} n={2} title="SIGUE BAJANDO" sub="SI TODO ESTÁ IGUAL" /></>); };
const a05: S = ({t, w}) => { const co = w('corona'), ex = w('extintor'), pu = w('puerta'), ig = w('igual');
  const [z, cx, cy, t0] = t > ig - 0.2 ? [1.0, 540, 1000, ig - 0.2] : t > pu - 0.2 ? [1.7, 540, 1000, pu - 0.2] : t > ex - 0.2 ? [2.2, 865, 1250, ex - 0.2] : t > co - 0.2 ? [2.2, 540, 940, co - 0.2] : [1.05, 540, 1000, L('a05').start];
  return <Push t={t} t0={t0} d={0.5} z0={z * 0.92} z1={z} cx={cx} cy={cy}><Stairwell t={t} /></Push>; };
const a06: S = ({t, w}) => { const pi = w('Piso'), en = w('entreabierta'), hu = w('Huele');
  if (t < pi - 0.2) return <Push t={t} t0={L('a06').start} d={0.8} z0={1.0} z1={1.15} cy={700}><StairsDown t={t} /></Push>;
  if (t > hu - 0.2) return <Push t={t} t0={hu - 0.2} d={2.4} z0={1.0} z1={1.15} cx={700} cy={1100}><Ajar t={t} open={0.5} /></Push>;
  return <Push t={t} t0={pi - 0.2} d={hu - pi} z0={1.0} z1={1.5} cx={540} cy={1000}><Stairwell t={t} ajar={ramp(t, en - 0.4, 0.8)} /></Push>; };
const a07: S = ({t, w}) => { const tr = w('tres'); const mu = wordTime(TL1, 'a07', 'se');
  if (t > mu - 0.5) return <Push t={t} t0={mu - 0.5} d={2.5} z0={1.0} z1={1.15}><Young t={t} expr="terror" look={0.6} bg="#0d1420" light="#ffb04a" /></Push>;
  return (<><Push t={t} t0={L('a07').start} d={4} z0={1.0} z1={1.1} cx={700} cy={1100}><Ajar t={t} open={0.5} /></Push>
    <Rule t={t} t0={tr - 0.1} n={3} title="NO LE CONTESTES" sub="SI DOÑA MARINA TE INVITA A ENTRAR" /></>); };
const a08: S = ({t, w}) => { const en = w('Entre');
  return <Push t={t} t0={L('a08').start} d={3.6} z0={1.0} z1={1.15} cx={680} cy={1000}><Ajar t={t} open={0.55} eye={ramp(t, L('a08').start - 0.1, 0.5)} talk={talkW(t)} hand={ramp(t, en - 0.2, 1.0)} /></Push>; };
const a09: S = ({t, w}) => { const ma = w('mamá'), ab = w('abajo');
  if (t > ma - 0.3) return <Push t={t} t0={ma - 0.3} d={2} z0={1.0} z1={1.12}><Young t={t} expr="scared" look={-0.5} bg="#0d1420" light="#9fd0ff" /></Push>;
  return <Push t={t} t0={L('a09').start} d={ma - L('a09').start} z0={1.0} z1={1.5} cy={760}><StairsDown t={t} thing={t > ab - 0.2 ? 0.12 * ramp(t, ab, 3.5) : -1} /></Push>; };
const a10: S = ({t, w}) => { const ba = w('baje');
  return (<><Push t={t} t0={L('a10').start} d={2.6} z0={1.3} z1={1.6} cy={760} shake={t > ba - 0.1 && t < ba + 0.5 ? 0.4 : 0}><StairsDown t={t} thing={0.12 + 0.08 * ramp(t, L('a10').start, 2.5)} /></Push>
    <Inset t={t} t0={L('a10').start + 0.2} red={false}><Young t={t} expr="hush" look={-0.5} bg="#0d1420" light="#9fd0ff" /></Inset></>); };
const a11: S = ({t}) => <Push t={t} t0={L('a11').start} d={9} z0={1.0} z1={1.05} cy={900}>
  <Split left={<StairsDown t={t} thing={0.22} />} right={<Push t={t} t0={0} d={1} z0={1.4} z1={1.4} cx={200} cy={1150}><Stairwell t={t} /></Push>} /></Push>;

// interfaz: reloj arriba a la izquierda; cuenta regresiva arriba a la derecha
const mkHud = (tl: TL, clock: (t: number) => string, from: [string, string, number], to: [string, string, number], hide: [string, string][] = [], stop?: [string, string]): React.FC<{t: number}> => ({t}) => {
  const t0 = WT(from[0], from[1]), t1 = WT(to[0], to[1]), end = tl.END;
  const secs = t < t1 ? from[2] - (from[2] - to[2]) * clamp((t - t0) / (t1 - t0)) : to[2] - to[2] * clamp((t - t1) / (end - t1));
  for (const [sc, tok] of hide) { const h = WT(sc, tok); if (t > h - 0.05 && t < h + 1.3) return null; }
  const stopped = stop && t > WT(stop[0], stop[1]);
  return (<><Clock label={clock(t)} />{t > t0 - 0.1 && !stopped && <Timer secs={secs} a={ramp(t, t0 - 0.1, 0.3)} />}</>);
};
const Hud1 = mkHud(TL1, () => '3:00', ['a03', 'Pegada', 60], ['a11', 'diez', 10], [['a02', 'ojos']]);

// ================= PARTE 2 =================
const b01: S = ({t, w}) => { const ca = w('cambia'), de = w('detrás');
  if (t < de - 0.2) return <Push t={t} t0={L('b01').start} d={1.2} z0={1.2} z1={1.5} cx={200} cy={1150} shake={0.3}><Stairwell t={t} /></Push>;
  return <Push t={t} t0={de - 0.2} d={ca - de + 1} z0={1.0} z1={1.4} cy={760}><Glitch t={t} on={t > ca - 0.1 ? 0.4 : 0}><StairsDown t={t} thing={0.25 + 0.1 * ramp(t, ca - 0.2, 1)} red={t > ca ? 0.5 : 0} /></Glitch></Push>; };
const b02: S = ({t, w}) => { const st = L('b02').start;
  return <Push t={t} t0={st} d={2.4} z0={1.3} z1={1.8} cy={760} shake={0.3 + 0.5 * ramp(t, st, 2)}><Glitch t={t} on={0.3 + 0.4 * ramp(t, st, 2)}><StairsDown t={t} thing={0.35 + 0.25 * ramp(t, st, 2.2)} red={0.6} /></Glitch></Push>; };
const b03: S = ({t, w}) => <Push t={t} t0={L('b03').start} d={4.5} z0={1.0} z1={1.15} cy={850}><Phone t={t} t0={w('vibra')} from="Mamá ❤" msg="Mi amor, me tocó|doble turno. Llego|a las 6. ¿Todo bien?" time="3:30" /></Push>;
const b04: S = ({t, w}) => { const re = w('revés'), ca = w('cara'), un = w('uniforme');
  if (t > re - 0.05) return <Scare t={t} at={re} />;
  if (t > un - 0.3) return <Push t={t} t0={un - 0.3} d={re - un + 0.3} z0={1.6} z1={2.6} cy={sdyThing(0.82)}><Glitch t={t} on={t > ca - 0.1 ? 0.5 : 0.15}><StairsDown t={t} thing={0.82} red={0.4} /></Glitch></Push>;
  return <Push t={t} t0={L('b04').start} d={un - L('b04').start} z0={1.0} z1={1.4} cy={760}><StairsDown t={t} thing={0.45 + 0.37 * ramp(t, w('cosa') - 0.2, un - w('cosa'))} /></Push>; };
// y de la cosa en la pantalla de StairsDown (para centrar el zoom)
function sdyThing(k: number) { const d = 13.5 - 12 * k; return 560 + 1300 / (1 + d * 0.42) - 250 * 1.25 / (1 + d * 0.42); }
const b05: S = ({t, w}) => { const ws = [w('Corres'), wordTime(TL2, 'b05', 'Piso'), w('Bajas')]; const i = t > ws[2] - 0.2 ? 2 : t > ws[1] - 0.2 ? 1 : 0;
  if (i === 2) return <Push t={t} t0={ws[2] - 0.2} d={1.2} z0={1.0} z1={1.3} cy={760}><StairsDown t={t} /></Push>;
  return <Push t={t} t0={ws[i] - 0.2} d={1.2} z0={i ? 1.0 : 1.3} z1={i ? 1.15 : 1.5} cx={i ? 540 : 200} cy={i ? 1000 : 1150} shake={i ? 0 : 0.5}><Stairwell t={t} flicker={0.5} /></Push>; };
const b06: S = ({t, w}) => { const ef = w('Efraín'), se = w('señor');
  if (t > ef - 0.3) return <Push t={t} t0={ef - 0.3} d={2} z0={1.0} z1={1.1}><Efrain t={t} cold /></Push>;
  return <Push t={t} t0={L('b06').start} d={ef - L('b06').start} z0={1.0} z1={1.9} cx={230} cy={1180}><Stairwell t={t} efrain={ramp(t, se - 0.4, 0.6)} /></Push>; };
const b07: S = ({t, w}) => <Push t={t} t0={L('b07').start} d={7} z0={1.05} z1={1.25} cy={900}><Efrain t={t} cold talk={talkW(t)} /></Push>;
const b08: S = ({t, w}) => { const se = w('setecientos'), ex = w('extiende');
  if (t > ex - 0.3) return <Push t={t} t0={ex - 0.3} d={1.8} z0={1.0} z1={1.08}><Efrain t={t} cold stare hand={ramp(t, ex - 0.2, 0.9)} /></Push>;
  if (t > se - 0.3) return <Push t={t} t0={se - 0.3} d={ex - se} z0={1.1} z1={1.5} cx={540} cy={1000}><Stairwell t={t} ajar={1} efrain={1} /></Push>;
  return <Push t={t} t0={L('b08').start} d={2} z0={1.0} z1={1.1}><Efrain t={t} cold talk={talkW(t) * 0.4} /></Push>; };
const b09: S = ({t, w}) => { const re = w('regla');
  return <Push t={t} t0={L('b09').start} d={3.8} z0={1.0} z1={1.25} cy={1100}><WallSheet t={t} upto={t > re - 0.3 ? 4 : 3} shake={t > re - 0.3 && t < re + 0.4 ? 0.6 : 0} /></Push>; };
const b10: S = ({t, w}) => { const cu = w('cuatro'), tr = w('trece');
  if (t < cu - 0.4) return <Push t={t} t0={L('b10').start} d={1.5} z0={1.0} z1={1.08} cy={900}><WallSheet t={t} upto={4} hi={4} /></Push>;
  return (<><Push t={t} t0={cu - 0.4} d={4} z0={1.0} z1={1.3} cy={760}><StairsDown t={t} count={t > tr - 0.3 ? 13 * ramp(t, tr - 0.3, 1.2) + 0.5 : 0} glow13={ramp(t, tr + 0.6, 0.5)} /></Push>
    <Rule t={t} t0={cu - 0.1} n={4} title="NO PISES EL 13" sub="SI CUENTAS TRECE ESCALONES" /></>); };
const b11: S = ({t}) => <Push t={t} t0={L('b11').start} d={9} z0={1.0} z1={1.05} cy={900}>
  <Split left={<Push t={t} t0={0} d={1} z0={1.25} z1={1.25} cx={400} cy={1050}><Stairwell t={t} ajar={1} efrain={1} /></Push>} right={<StairsDown t={t} count={13.5} glow13={1} />} /></Push>;
const Hud2 = mkHud(TL2, () => '3:30', ['b01', 'devuelves', 50], ['b11', 'cinco', 5], [['b04', 'revés']]);

// ================= PARTE 3 =================
const c01: S = ({t, w}) => { const ef = w('Don');
  if (t < ef - 0.2) return <Push t={t} t0={L('c01').start} d={1.4} z0={1.0} z1={1.2} cy={760}><StairsDown t={t} /></Push>;
  return <Push t={t} t0={ef - 0.2} d={3.5} z0={1.0} z1={1.25} cy={850}><Efrain t={t} cold stare /></Push>; };
const c02: S = ({t, w}) => { const nums = ['Uno', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis'].map(x => w(x)); let k = -1; nums.forEach((x, i) => { if (t > x - 0.1) k = i; });
  const t0 = k < 0 ? L('c02').start : nums[k] - 0.1;
  return (<><Push t={t} t0={t0} d={0.4} z0={k % 2 ? 1.05 : 1.0} z1={k % 2 ? 1.15 : 1.1} cy={1000}>{k % 2 ? <StairsDown t={t} /> : <Stairwell t={t} flicker={0.3} />}</Push>
    {k >= 0 && <Big t={t} t0={t0} n={String(k + 1)} />}</>); };
const c03: S = ({t, w}) => { const cu = w('Cuentas'), on = w('Once'), dc = w('Doce'), tr = w('Trece');
  if (t < cu - 0.2) return <Push t={t} t0={L('c03').start} d={2.5} z0={1.0} z1={1.12}><Young t={t} expr="scared" look={0.3} bg="#0d1420" light="#9fd0ff" /></Push>;
  const c = t > tr - 0.1 ? 13 : t > dc - 0.1 ? 12 : t > on - 0.1 ? 11 : 10 * ramp(t, cu, on - cu);
  return <Push t={t} t0={cu - 0.2} d={tr - cu + 0.5} z0={1.0} z1={1.6} cy={820}><StairsDown t={t} count={c + 0.5} glow13={ramp(t, tr - 0.1, 0.3)} /></Push>; };
const c04: S = ({t, w}) => { const pi = w('pisas');
  if (t > pi - 0.3) return <Push t={t} t0={pi - 0.3} d={1.2} z0={1.0} z1={1.15} cy={1300}><Ankle t={t} k={0} /></Push>;
  return <Push t={t} t0={L('c04').start} d={pi - L('c04').start} z0={1.5} z1={2.4} cy={790}><StairsDown t={t} count={13.5} glow13={1} red={0.3} /></Push>; };
const c05: S = ({t, w}) => { const to = w('tobillo'), ma = w('mano');
  if (t > to - 0.05) return <Scare t={t} at={to} />;
  return <Push t={t} t0={L('c05').start} d={to - L('c05').start} z0={1.0} z1={1.25} cy={1350} shake={t > w('agarra') - 0.1 ? 0.5 : 0}><Ankle t={t} k={0.25 * ramp(t, ma - 0.2, 0.8) + 0.75 * ramp(t, w('agarra') - 0.2, 0.5)} /></Push>; };
const c06: S = ({t, w}) => { const ab = w('Abres');
  if (t < ab - 0.2) return <AbsoluteFill style={{background: '#000'}} />;
  return <Push t={t} t0={ab - 0.2} d={3} z0={1.15} z1={1.0} cy={1100}><Porteria t={t} you={ramp(t, ab, 0.6)} /></Push>; };
const c07: S = ({t, w}) => { const en = w('entra'), gr = w('gritas'), tv = w('través'), no = w('No');
  const m = clamp((t - en) / ((tv + 0.3 - en) / 0.386));
  if (t > gr - 0.2 && t < no - 0.1) return <Push t={t} t0={gr - 0.2} d={1.2} z0={1.0} z1={1.1}><div style={{position: 'absolute', inset: 0, filter: 'hue-rotate(180deg) saturate(0.5)', opacity: 0.85}}><Young t={t} expr="terror" talk={talkW(t)} bg="#c9d6e6" light="#ffffff" /></div></Push>;
  return <Push t={t} t0={L('c07').start} d={5} z0={1.0} z1={1.1} cy={1300}><Porteria t={t} you={1} mom={m} /></Push>; };
const c08: S = ({t, w}) => { const ho = w('hoja'), nu = w('nueva');
  if (t > ho - 0.3) return <Push t={t} t0={ho - 0.3} d={3} z0={1.0} z1={1.15} cy={1100}><WallSheet t={t} upto={4} five={ramp(t, nu - 0.2, 0.8)} dawn /></Push>;
  return <Push t={t} t0={L('c08').start} d={2} z0={1.0} z1={1.1} cy={1300}><Porteria t={t} you={1} mom={0.39 + 0.61 * ramp(t, L('c08').start - 0.4, 1.4)} /></Push>; };
const c09: S = ({t, w}) => (<>{t < w('cinco') - 0.3 ? <Push t={t} t0={L('c09').start} d={1} z0={1.1} z1={1.15} cy={1300}><WallSheet t={t} upto={4} five={1} dawn /></Push>
  : <Push t={t} t0={w('cinco') - 0.3} d={3.5} z0={1.0} z1={1.3} cy={1250}><Stairwell t={t} you={0.6 + 0.4 * Math.abs(Math.sin(t * 3))} flicker={0.6} /></Push>}
  <Rule t={t} t0={w('cinco') - 0.1} n={5} title="NO LE CONTESTES" sub="SI UN MUCHACHO TE LLAMA DESDE LA ESCALERA" /></>);
const c10: S = ({t, w}) => { const so = w('soltó'), ve = w('veintiocho');
  if (t > ve - 0.3) return <Push t={t} t0={ve - 0.3} d={2} z0={1.0} z1={1.08}><Efrain t={t} cold={false} free /></Push>;
  if (t > so - 0.3) return <Push t={t} t0={so - 0.3} d={ve - so} z0={1.0} z1={1.1} cy={1200}><Porteria t={t} efrain={ramp(t, so - 0.3, ve - so + 0.6)} /></Push>;
  return <Push t={t} t0={L('c10').start} d={so - L('c10').start} z0={1.0} z1={1.3} cy={800}><StairsDown t={t} glow13={0.6} count={13.5} /></Push>; };
const c11: S = ({t, w}) => { const pe = w('Pero'), er = w('Eres');
  if (t < pe - 0.2) return <Push t={t} t0={L('c11').start} d={1.6} z0={1.0} z1={1.08} cy={1200}><Porteria t={t} /></Push>;
  if (t > er - 0.2) return <Push t={t} t0={er - 0.2} d={1.5} z0={1.0} z1={1.15}><Glitch t={t} on={0.4}><div style={{position: 'absolute', inset: 0, filter: 'hue-rotate(180deg) saturate(0.4)', opacity: 0.8}}><Young t={t} expr="worry" look={0} bg="#05070c" light="#3a6aff" /></div></Glitch></Push>;
  return <Push t={t} t0={pe - 0.2} d={er - pe} z0={1.0} z1={1.25} cy={1300}><Stairwell t={t} you={ramp(t, w('alguien') - 0.3, 0.8)} flicker={0.5} /></Push>; };
const c12: S = ({t}) => <Push t={t} t0={L('c12').start} d={9} z0={1.0} z1={1.05} cy={900}>
  <Split left={<StairsDown t={t} count={13.5} glow13={1} />} right={<Push t={t} t0={0} d={1} z0={1.4} z1={1.4} cx={200} cy={1150}><Stairwell t={t} /></Push>} /></Push>;
const Hud3 = mkHud(TL3, (t) => t > WT('c06', 'Caes') ? '6:00' : t > WT('c03', 'tres') - 0.2 ? '3:59' : '3:58', ['c01', 'Sigues', 40], ['c04', 'segundos', 0.4], [['c05', 'tobillo']], ['c06', 'Caes']);

const KEYS = ['tres', 'mañana', 'escaleras', 'edificio', 'siete', 'corona', 'navidad', 'setecientos', 'dos', 'ojos', 'hoja', 'efraín', 'celador',
  'uno', 'distinto', 'devuélvete', 'igual', 'bajando', 'extintor', 'café', 'entreabierta', 'buñuelos', 'marina', 'contestes', 'murió',
  'agosto', 'mijo', 'despierto', 'abajo', 'despacio', 'voz', 'mamá', 'baje', 'llegué', 'turno', 'diez', 'segundos', 'cambia', 'celular',
  'doble', 'seis', 'cuatro', 'patas', 'uniforme', 'revés', 'corres', 'descanso', 'linterna', 'reglas', 'noventa', 'ocho', 'lejos',
  'salida', 'mano', 'trece', 'escalones', 'último', 'cinco', 'solo', 'parpadear', 'falta', 'cincuenta', 'nueve', 'once', 'doce',
  'más', 'pisas', 'gris', 'tobillo', 'caes', 'portería', 'día', 'hospital', 'gritas', 'oye', 'través', 'nombre', 'nueva', 'letra',
  'muchacho', 'escalera', 'soltó', 'veintiocho', 'años', 'enero', 'tú', 'a', 'b', 'comenta'];

export const REGLAS_ESCALERA: Record<number, Meta> = {
  1: {title: ['Las reglas de la escalera', ''], badge: 'PARTE 1', audio: 'reglas_escalera_p1.m4a', tl: TL1, grain: 0.05,
    endcard: ['¿QUÉ HACES?', 'Bajas hacia tu mamá', 'Te devuelves hacia arriba', 'PARTE 2 HOY · SÍGUEME'],
    keys: KEYS, scenes: {a01, a02, a03, a04, a05, a06, a07, a08, a09, a10, a11}, overlay: Hud1} as Meta,
  2: {title: ['Las reglas de la escalera', ''], badge: 'PARTE 2', audio: 'reglas_escalera_p2.m4a', tl: TL2, grain: 0.05,
    endcard: ['¿QUÉ HACES?', 'Entras al 702 con don Efraín', 'Sigues bajando solo', 'EL FINAL SALE HOY · SÍGUEME'],
    keys: KEYS, scenes: {b01, b02, b03, b04, b05, b06, b07, b08, b09, b10, b11}, overlay: Hud2} as Meta,
  3: {title: ['Las reglas de la escalera', ''], badge: 'FINAL', audio: 'reglas_escalera_p3.m4a', tl: TL3, grain: 0.05,
    endcard: ['¿HABRÍAS PISADO EL 13?', 'Sí, no había tiempo', 'No, me devolvía', 'SÍGUEME PARA MÁS REGLAS'],
    keys: KEYS, scenes: {c01, c02, c03, c04, c05, c06, c07, c08, c09, c10, c11, c12}, overlay: Hud3} as Meta,
};
