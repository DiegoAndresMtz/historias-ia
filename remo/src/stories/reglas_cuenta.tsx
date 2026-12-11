// «Las reglas de la cuenta» (formato 1f: vector plano + reglas). Guion y voz en stories/reglas_cuenta/.
// Una cuenta sin foto («ya te vi») sube videos de tu casa cada vez más cerca; las reglas están en la descripción.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Meta, TL, wordTime, clamp, ramp, Flash} from '../kit';
import {Push, Glitch, Young, Clock, Timer, Rule, Inset, Door, Phone, Peephole, Gloria, Samuel, Grabador, GrabaFace, Feed, Perfil, Fachada, CuartoCam, Pasillo, PhoneShell} from '../flat';
import p1 from '../data/reglas_cuenta_p1.json'; import p2 from '../data/reglas_cuenta_p2.json'; import p3 from '../data/reglas_cuenta_p3.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL, TL2 = p2 as unknown as TL, TL3 = p3 as unknown as TL;
const ALL = [TL1, TL2, TL3];
const tlOf = (sc: string) => ALL.find(x => x.lines.some(l => l.scene === sc))!;
const WT = (sc: string, tok: string) => wordTime(tlOf(sc), sc, tok);
const L = (sc: string) => tlOf(sc).lines.find(l => l.scene === sc)!;
const talkW = (t: number) => Math.abs(Math.sin(t * 9)) * 0.9;
const WIN = {cx: 540, cy: 985};   // tu ventana en Fachada

// susto: la cara de la cosa en primer plano con glitch y flash rojo
const Scare: React.FC<{t: number; at: number; tilt?: number}> = ({t, at, tilt = 0}) => {
  const k = ramp(t, at, 0.2) * (t < at + 1.6 ? 1 : 0.6);
  return (<AbsoluteFill style={{background: '#000'}}>
    <Push t={t} t0={at} d={0.35} z0={1.05} z1={1.3} cy={1000} shake={t < at + 1.2 ? 1 : 0.3}>
      <Glitch t={t} on={t < at + 1.2 ? 1 : 0.5}><GrabaFace t={t} scream={k} tilt={tilt} /></Glitch></Push>
    <Flash t={t} at={at} col="255,30,30" d={0.4} /></AbsoluteFill>);
};
const Split: React.FC<{left: any; right: any}> = ({left, right}) => (<AbsoluteFill style={{background: '#000'}}>
  <div style={{position: 'absolute', left: 0, top: 0, width: 536, height: 1920, overflow: 'hidden'}}><div style={{position: 'absolute', left: -270, top: 0, width: 1080, height: 1920}}>{left}</div></div>
  <div style={{position: 'absolute', left: 544, top: 0, width: 536, height: 1920, overflow: 'hidden'}}><div style={{position: 'absolute', left: -270, top: 0, width: 1080, height: 1920}}>{right}</div></div>
  <div style={{position: 'absolute', left: 536, top: 0, width: 8, height: 1920, background: '#e0303a'}} /></AbsoluteFill>);
const WhiteFlash: React.FC<{t: number; at: number}> = ({t, at}) => <Flash t={t} at={at} col="255,255,255" d={0.25} />;
// una escena de 1080x1920 puesta en chiquito en (x, y) con escala s
const Sub: React.FC<{x: number; y: number; s: number; children: any; op?: number}> = ({x, y, s, children, op = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 1080, height: 1920, transform: `scale(${s})`, transformOrigin: '0 0', opacity: op}}>{children}</div>);
// «selfie» en vivo: tú y Tomás, y entre los dos (k 0..1) la cara de la cosa
const Selfie: React.FC<{t: number; k?: number; light?: string}> = ({t, k = 0, light = '#fffbe6'}) => (<AbsoluteFill style={{background: '#10131c'}}>
  <Sub x={-120} y={420} s={0.75}><Young t={t} expr="terror" bg="transparent" light="#10131c" /></Sub>
  <Sub x={480} y={620} s={0.62}><Samuel t={t} expr="cry" bg="transparent" light="#10131c" /></Sub>
  <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at 50% 45%, ${light}22 0%, transparent 60%)`}} />
  {k > 0 && <Sub x={250} y={330} s={0.5} op={clamp(k * 1.5)}><GrabaFace t={t} bg="transparent" smile={1} flash={0} tilt={-8} /></Sub>}
</AbsoluteFill>);
// oscuridad total con los dos puntos rojos de la cosa encima (respira)
const DarkAbove: React.FC<{t: number; k?: number}> = ({t, k = 1}) => (<AbsoluteFill style={{background: '#000'}}>
  <div style={{position: 'absolute', inset: 0, transform: `rotate(180deg) translateY(${-260 + Math.sin(t * 1.8) * 14}px)`, filter: 'brightness(0.28)', opacity: k}}><GrabaFace t={t} bg="#000" flash={0} /></div>
  <div style={{position: 'absolute', inset: 0, transform: `rotate(180deg) translateY(${-260 + Math.sin(t * 1.8) * 14}px)`, opacity: k}}>
    {[430, 725].map(x => <div key={x} style={{position: 'absolute', left: x - 16, top: 733 - 16, width: 32, height: 32, borderRadius: 16, background: '#ff1e2a', opacity: Math.sin(t * 6) > -0.3 ? 1 : 0.3, boxShadow: '0 0 30px #ff1e2a'}} />)}</div>
</AbsoluteFill>);

// ================= PARTE 1 =================
const a01: S = ({t, w}) => { const vi = w('video'), ca = w('calle');
  if (t > vi - 0.2) return <Feed t={t} cap="ya te vi" mode="night" prog={0.1 + 0.05 * (t - vi)} rec="03:00"><Push t={t} t0={vi - 0.2} d={ca - vi + 2} z0={1.0} z1={1.35} cx={WIN.cx} cy={WIN.cy}><Fachada t={t} who="thing" /></Push></Feed>;
  return <Push t={t} t0={0} d={vi} z0={1.0} z1={1.12}><Young t={t} expr="worry" bg="#070a14" light="#7fb0ff" /></Push>; };
const a02: S = ({t, w}) => { const zo = w('zoom'), al = w('alguien'), cm = w('cámara'), pe = w('Pero'), ca = w('cama');
  if (t > ca - 0.05) return <Scare t={t} at={ca} />;
  if (t > pe - 0.15) return <Push t={t} t0={pe - 0.15} d={ca - pe} z0={1.0} z1={1.2} shake={0.15}><Young t={t} expr="terror" bg="#070a14" light="#7fb0ff" /></Push>;
  const z = 1.35 + 3.4 * ramp(t, zo, al - zo + 0.6);
  return <Feed t={t} cap="ya te vi" mode="night" prog={0.25 + 0.05 * (t - zo)} rec="03:00"><Push t={t} t0={0} d={1} z0={z} z1={z} cx={WIN.cx} cy={WIN.cy - 20} shake={t > cm - 0.05 && t < cm + 0.5 ? 0.4 : 0}><Fachada t={t} who="thing" /></Push></Feed>; };
const a03: S = ({t, w}) => { const ma = w('mamá'), to = w('Tomás');
  if (t > to - 0.2) return <Push t={t} t0={to - 0.2} d={3} z0={1.0} z1={1.1}><Samuel t={t} expr="sleep" bg="#0c1220" light="#9fb7ff" /></Push>;
  return (<><Push t={t} t0={L('a03').start} d={to - L('a03').start} z0={1.0} z1={1.1} shake={0.05}><Young t={t} expr="scared" bg="#070a14" light="#7fb0ff" /></Push>
    <Inset t={t} t0={ma - 0.2} red={false}><Gloria t={t} scrubs bg="#2a3a44" /></Inset></>); };
const a04: S = ({t, w}) => { const se = w('seguidor'), tu = w('tú');
  return <Push t={t} t0={se - 0.3} d={1.2} z0={1.0} z1={t > se - 0.3 ? 1.55 : 1.0} cx={540} cy={680} shake={t > tu - 0.05 && t < tu + 0.4 ? 0.35 : 0}><Perfil t={t} upto={0} /></Push>; };
const a05: S = ({t, w}) => { const un = w('uno'), dos = w('dos');
  return (<><Push t={t} t0={L('a05').start} d={6} z0={1.3} z1={1.38} cx={540} cy={1800}><Perfil t={t} dimTop upto={t > dos - 0.4 ? 2 : t > un - 0.4 ? 1 : 0} hi={t > dos - 0.4 ? 2 : t > un - 0.4 ? 1 : 0} /></Push>
    {t < dos - 0.4 ? <Rule t={t} t0={un - 0.1} n={1} title="NO LE DES LIKE" sub="NI SIQUIERA SIN QUERER" /> : <Rule t={t} t0={dos - 0.1} n={2} title="NO VOLTEES" sub="SI SALES EN UN VIDEO" />}</>); };
const a06: S = ({t, w}) => { const ot = w('otro'), de = w('detrás'), gr = w('gris'), gb = w('grabando');
  if (t < ot - 0.1) return <Push t={t} t0={L('a06').start} d={2} z0={1.0} z1={1.05}><Perfil t={t} upto={2} vids={2 + (t > ot - 0.3 ? 1 : 0)} /></Push>;
  return <Feed t={t} mode="cam" cap="" ago="hace 1 min" rec="03:01" prog={0.2 + 0.06 * (t - ot)}>
    <Push t={t} t0={gr} d={gb - gr + 0.8} z0={1.0} z1={t > gr ? 1.8 : 1.0} cx={900} cy={700} shake={t > gb - 0.05 && t < gb + 0.6 ? 0.4 : 0}><CuartoCam t={t} thing={ramp(t, de - 0.1, gr - de + 0.4)} /></Push></Feed>; };
const a08: S = ({t, w}) => { const to = w('tocan');
  if (t > to - 0.1) return <Push t={t} t0={to - 0.1} d={2} z0={1.0} z1={1.15} cy={1300} shake={t < to + 0.8 ? 0.5 : 0.1}><Door t={t} feet="feet" light={0.9} /></Push>;
  return <Phone t={t} t0={w('mensaje') - 0.1} from="Mamá" msg="Ábreme, mijo, se me|quedaron las llaves" time="3:02" />; };
const a09: S = ({t}) => (<><Push t={t} t0={L('a09').start} d={3.5} z0={1.1} z1={1.25} cy={1300}><Door t={t} feet="feet" light={0.9} /></Push>
  <Inset t={t} t0={L('a09').start + 0.15}><Glitch t={t} on={0.15}><Gloria t={t} talk={talkW(t)} /></Glitch></Inset></>);
const a10: S = ({t, w}) => { const un = w('uniforme'), ba = w('bata'), ru = w('rulos');
  if (t > ba - 0.2) return <Push t={t} t0={ba - 0.2} d={ru - ba + 0.5} z0={1.0} z1={2.0} cx={540} cy={960} shake={t > ru - 0.05 && t < ru + 0.5 ? 0.35 : 0}><Peephole t={t} candle={0.6} cry={false} /></Push>;
  return (<><Push t={t} t0={L('a10').start} d={ba - L('a10').start} z0={1.0} z1={1.12} cy={900}><Peephole t={t} candle={0.6} cry={false} /></Push>
    <Inset t={t} t0={un - 0.2} red={false}><Gloria t={t} scrubs bg="#2a3a44" /></Inset></>); };
const a11: S = ({t, w}) => { const tr = w('tres');
  return (<><Push t={t} t0={L('a11').start} d={4} z0={1.0} z1={1.15} cy={1000}><Glitch t={t} on={0.35}><Gloria t={t} cosa bg="#0a0306" /></Glitch></Push>
    <Rule t={t} t0={tr - 0.1} n={3} title="NO RESPONDAS" sub="NADIE QUE TE ESCRIBA ES QUIEN DICE SER" /></>); };
const a12: S = ({t}) => <Push t={t} t0={L('a12').start} d={9} z0={1.0} z1={1.05} cy={900}>
  <Split left={<Peephole t={t} candle={0.6} cry={false} />} right={<Pasillo t={t} you={0.25} thing={0.5} />} /></Push>;

// interfaz: reloj arriba a la izquierda, cuenta regresiva arriba a la derecha
const mkHud = (tl: TL, from: [string, string, number], to: [string, string, number], hide: [string, string][] = [], clock = '3:00'): React.FC<{t: number}> => ({t}) => {
  const t0 = WT(from[0], from[1]), t1 = WT(to[0], to[1]), end = tl.END;
  const secs = t < t1 ? from[2] - (from[2] - to[2]) * clamp((t - t0) / (t1 - t0)) : to[2] - to[2] * clamp((t - t1) / (end - t1));
  for (const [sc, tok] of hide) { const h = WT(sc, tok); if (t > h - 0.05 && t < h + 1.3) return null; }
  return (<><Clock label={clock} />{t > t0 - 0.1 && <Timer secs={secs} a={ramp(t, t0 - 0.1, 0.3)} />}</>);
};
const Hud1 = mkHud(TL1, ['a03', 'turno', 60], ['a12', 'diez', 10], [['a02', 'cama']], '3:00');

// ================= PARTE 2 =================
const b01: S = ({t, w}) => { const de = w('Detrás');
  return <Push t={t} t0={L('b01').start} d={5} z0={1.0} z1={1.1} shake={0.08}><Pasillo t={t} you={0.08 + 0.3 * ramp(t, 0, 5)} thing={ramp(t, de - 0.2, 1.5)} /></Push>; };
const b02: S = ({t}) => <Push t={t} t0={L('b02').start} d={4} z0={1.0} z1={1.12}><Samuel t={t} expr="calm" bg="#0c1220" light="#9fd0ff" /></Push>;
const b03: S = ({t, w}) => { const li = w('like');
  if (t > li - 0.25) return <Feed t={t} mode="night" cap="ya te vi" liked likes="1" likeT={li - 0.1} rec="03:00" prog={0.6}><Push t={t} t0={0} d={1} z0={2.2} z1={2.2} cx={WIN.cx} cy={WIN.cy}><Fachada t={t} who="thing" /></Push></Feed>;
  return <Push t={t} t0={L('b03').start} d={3} z0={1.0} z1={1.1}><Samuel t={t} expr="calm" talk={talkW(t)} bg="#0c1220" light="#9fd0ff" /></Push>; };
const b04: S = ({t, w}) => { const un = w('uno'), dos = w('dos');
  return (<><Push t={t} t0={dos - 0.3} d={1} z0={1.0} z1={t > dos - 0.3 ? 1.5 : 1.0} cx={540} cy={640} shake={t > dos - 0.05 && t < dos + 0.4 ? 0.35 : 0}>
    <Perfil t={t} upto={2} hi={1} followers={t > dos - 0.1 ? 2 : 1} /></Push>
    {t < dos - 0.3 && <Rule t={t} t0={un - 0.1} n={1} title="NO LE DES LIKE" sub="Y TOMÁS YA LE DIO" />}</>); };
const b05: S = ({t, w}) => { const nu = w('nueva'), cu = w('cuatro');
  return (<><Push t={t} t0={L('b05').start} d={7} z0={1.3} z1={1.38} cx={540} cy={1800}><Perfil t={t} dimTop upto={t > nu - 0.2 ? 4 : 3} hi={t > nu - 0.2 ? 4 : 0} followers={2} glitch={t > nu - 0.2 && t < nu + 0.6 ? 1 : 0} /></Push>
    <Rule t={t} t0={cu - 0.1} n={4} title="APAGA EL CELULAR" sub="SI LOS VIDEOS SALEN DE TU CÁMARA" /></>); };
const b06: S = ({t, w}) => { const lu = w('lucecita'), vi = w('video');
  if (t > vi - 0.2) return <Feed t={t} mode="cam" rec="03:07" ago="hace 1 seg" prog={0.1 + 0.06 * (t - vi)}><Push t={t} t0={vi} d={3} z0={1.0} z1={1.2} cx={540} cy={700}><CuartoCam t={t} kids /></Push></Feed>;
  const red = Math.sin(t * 8) > 0 && t > lu ? '#ff3a3a' : '#9fd0ff';
  return <Push t={t} t0={L('b06').start} d={vi - L('b06').start} z0={1.0} z1={1.15} shake={0.06}><Young t={t} expr="terror" bg="#0a0608" light={red} /></Push>; };
const b07: S = ({t, w}) => { const ar = w('arriba'), mi = w('mira');
  if (t > ar - 0.05) return <Scare t={t} at={ar} tilt={180} />;
  return <Feed t={t} mode="cam" rec="03:07" ago="hace 1 seg" prog={0.45}><Push t={t} t0={mi - 0.3} d={ar - mi + 0.3} z0={1.2} z1={1.9} cx={410} cy={560}><CuartoCam t={t} kids look={ramp(t, mi - 0.1, ar - mi)} /></Push></Feed>; };
const b08: S = ({t, w}) => { const ap = w('Apagas'), ne = w('negro'), en = w('encima');
  if (t > en - 0.2) return <DarkAbove t={t} k={ramp(t, en - 0.2, 1.2)} />;
  if (t > ne - 0.1) return <AbsoluteFill style={{background: '#000'}} />;
  return <Push t={t} t0={L('b08').start} d={ne - L('b08').start} z0={1.0} z1={1.1}><div style={{position: 'absolute', inset: 0, filter: `brightness(${1 - 0.8 * ramp(t, ap + 0.3, ne - ap)})`}}><Samuel t={t} expr="scared" bg="#05070c" light="#9fd0ff" /></div></Push>; };
const b09: S = ({t, w}) => { const sa = w('sala');
  return <Push t={t} t0={L('b09').start} d={3.5} z0={1.0} z1={1.25} cy={960}><Pasillo t={t} you={-1} thing={0} dark={0.55 - 0.2 * ramp(t, sa, 1)} /></Push>; };
const b10: S = ({t}) => (<><Push t={t} t0={L('b10').start} d={2.5} z0={1.25} z1={1.45} cy={960} shake={0.25}><Pasillo t={t} you={-1} thing={0} dark={0.35} /></Push>
  <Inset t={t} t0={L('b10').start + 0.1}><Glitch t={t} on={0.5}><Samuel t={t} expr="cry" talk={talkW(t)} bg="#120406" light="#ff5a4a" /></Glitch></Inset></>);
const b11: S = ({t, w}) => { const no = w('no');
  return (<><Push t={t} t0={L('b11').start} d={3.5} z0={1.0} z1={1.15} shake={0.06}><div style={{position: 'absolute', inset: 0, filter: 'brightness(0.55)'}}><Young t={t} expr="terror" bg="#020306" light="#4a5a7a" /></div></Push>
    <Inset t={t} t0={L('b11').start + 0.4} red={t > no - 0.2}><Glitch t={t} on={t > no - 0.2 ? 0.6 : 0}><div style={{position: 'absolute', inset: 0, filter: 'brightness(0.6)'}}><Samuel t={t} expr="hush" bg="#05070c" light="#4a5a7a" /></div></Glitch></Inset></>); };
const b12: S = ({t}) => <Push t={t} t0={L('b12').start} d={9} z0={1.0} z1={1.05} cy={900}>
  <Split left={<Young t={t} expr="scared" bg="#2a2f3a" light="#fffbe6" />} right={<DarkAbove t={t} />} /></Push>;
const Hud2 = mkHud(TL2, ['b01', 'Corres', 50], ['b12', 'cinco', 5], [['b07', 'arriba']], '3:07');

// ================= PARTE 3 =================
const c01: S = ({t, w}) => { const li = w('linterna');
  return (<><Push t={t} t0={L('c01').start} d={2.5} z0={1.0} z1={1.1}><Young t={t} expr="scared" bg={t > li - 0.3 ? '#3a3f4a' : '#020306'} light="#fffbe6" /></Push><WhiteFlash t={t} at={li - 0.3} /></>); };
const c02: S = ({t}) => <Push t={t} t0={L('c02').start} d={3.5} z0={1.0} z1={1.12}><Samuel t={t} expr="cry" bg="#3a3f4a" light="#fffbe6" /></Push>;
const c03: S = ({t, w}) => { const ap = w('aplicación'), vi = w('vivo');
  if (t < ap - 0.2) return <PhoneShell t={t} glow="#ffffff"><div style={{position: 'absolute', inset: 0, background: '#e8e8e8'}} /></PhoneShell>;
  return <Feed t={t} mode="plain" live={t > vi - 0.3} user="@ya.te.vi" cap="" ago="ahora" rec={t > w('grabando') - 0.2 ? '03:13' : undefined} prog={0.05} buzz={t < ap + 0.6 ? 1 : 0}><Selfie t={t} /></Feed>; };
const c04: S = ({t, w}) => { const en = w('entre'), tu = w('tuya'), so = w('sonriendo');
  if (t > so - 0.05) return <Scare t={t} at={so} tilt={-8} />;
  return <Feed t={t} mode="plain" live user="@ya.te.vi" ago="ahora" rec="03:13" prog={0.1}><Push t={t} t0={en} d={so - en} z0={1.0} z1={t > en ? 1.5 : 1.0} cx={500} cy={850}><Selfie t={t} k={ramp(t, en, tu - en + 0.3)} /></Push></Feed>; };
const c05: S = ({t, w}) => { const re = w('Regla'), ci = w('cinco');
  return (<><Push t={t} t0={L('c05').start} d={6} z0={1.3} z1={1.38} cx={540} cy={1800}><Perfil t={t} dimTop upto={4} followers={2} five={ramp(t, re - 0.2, 1.2)} hi={0} glitch={t > re - 0.2 && t < re + 0.8 ? 0.6 : 0} /></Push>
    <Rule t={t} t0={ci - 0.1} n={5} title="DUEÑO NUEVO" sub="LA CUENTA SE VA CUANDO TENGA UNO" /></>); };
const c06: S = ({t, w}) => { const no = w('nombres');
  return <Push t={t} t0={L('c06').start} d={4} z0={1.0} z1={1.12} cy={900}><Perfil t={t} upto={4} five={1} followers={2} pick={ramp(t, no - 0.3, 0.6)} /></Push>; };
const c07: S = ({t, w}) => { const es = w('estira'), tu = w('Tú'), pr = w('primero');
  return (<><Push t={t} t0={L('c07').start} d={5} z0={1.0} z1={1.15} cy={1000} shake={t > pr - 0.05 && t < pr + 0.5 ? 0.4 : 0}>
    <Perfil t={t} upto={4} five={1} followers={2} pick={1} kid={0.75 * ramp(t, es - 0.2, tu - es)} you={ramp(t, tu - 0.2, pr - tu + 0.2)} /></Push><WhiteFlash t={t} at={pr} /></>); };
const c08: S = ({t, w}) => { const ja = w('jala'), me = w('mete');
  if (t > ja - 0.05) { if (t > ja + 1.5) return <AbsoluteFill style={{background: '#000'}} />; return <Scare t={t} at={ja} />; }
  const k = ramp(t, me - 0.2, ja - me);
  return <Feed t={t} mode="plain" live ago="ahora" rec="03:14" prog={0.9}><AbsoluteFill style={{background: '#10131c'}}>
    <Glitch t={t} on={0.2 + 0.8 * k}><Sub x={540 - 540 * (0.9 - 0.6 * k)} y={960 - 960 * (0.9 - 0.6 * k)} s={0.9 - 0.6 * k}><GrabaFace t={t} bg="transparent" tilt={30 * k} flash={0} /></Sub></Glitch></AbsoluteFill></Feed>; };
const c09: S = ({t, w}) => { const to = w('Tomás'), ce = w('celular');
  if (t > to - 0.2) return (<><Push t={t} t0={to - 0.2} d={4} z0={1.0} z1={1.12}><Samuel t={t} expr="cry" bg="#4a4a50" light="#ffe0a0" /></Push>
    <Inset t={t} t0={ce - 0.2} red={false}><PhoneShell t={t} glow="#000"><div style={{position: 'absolute', inset: 0, background: '#050505'}} /></PhoneShell></Inset></>);
  return <Push t={t} t0={L('c09').start} d={to - L('c09').start} z0={1.0} z1={1.1}><Gloria t={t} scrubs cry bg="#4a4a50" /></Push>; };
const c10: S = ({t, w}) => { const cu = w('cuenta');
  if (t > cu - 0.2) return <Push t={t} t0={cu - 0.2} d={3} z0={1.0} z1={1.1} cy={800}><Perfil t={t} gone /></Push>;
  return <Push t={t} t0={L('c10').start} d={cu - L('c10').start} z0={1.0} z1={1.1}><div style={{position: 'absolute', inset: 0, filter: 'brightness(1.6) saturate(0.6)'}}><CuartoCam t={t} empty /></div></Push>; };
const c11: S = ({t, w}) => { const ve = w('ventana'), tu = w('tú');
  return <Push t={t} t0={ve - 0.3} d={tu - ve + 0.6} z0={1.0} z1={t > ve - 0.3 ? 4.6 : 1.0} cx={WIN.cx} cy={WIN.cy - 30} shake={t > tu - 0.05 && t < tu + 0.4 ? 0.2 : 0}><Fachada t={t} who="you" /></Push>; };
const c12: S = ({t}) => <Push t={t} t0={L('c12').start} d={9} z0={1.0} z1={1.05} cy={900}>
  <Split left={<Perfil t={t} upto={4} five={1} followers={2} pick={1} you={1} tilt={0} />} right={<Push t={t} t0={0} d={1} z0={2.2} z1={2.2} cx={WIN.cx} cy={WIN.cy}><Fachada t={t} who="none" lit={false} /></Push>} /></Push>;
// reloj 3:13 hasta que llega la mamá (6:00); la cuenta regresiva llega a 0 cuando la pantalla te jala
const Hud3: React.FC<{t: number}> = ({t}) => {
  const t0 = WT('c01', 'Prendes'), t1 = WT('c08', 'jala'), seis = WT('c09', 'seis');
  for (const h of [WT('c04', 'sonriendo'), t1]) if (t > h - 0.05 && t < h + 1.3) return null;
  const secs = 30 - 30 * clamp((t - t0) / (t1 - t0));
  const tres = WT('c11', 'tres');
  return (<><Clock label={t > tres - 0.2 ? '3:00' : t > seis - 0.2 ? '6:00' : '3:13'} />{t < seis - 0.2 && <Timer secs={secs} a={ramp(t, t0 - 0.1, 0.3)} />}</>);
};

const KEYS = ['tres', 'mañana', 'video', 'ventana', 'calle', 'minuto', 'zoom', 'alguien', 'cámara', 'cama', 'mamá', 'turno', 'seis',
  'tomás', 'cuarto', 'cuenta', 'vi', 'seguidor', 'tú', 'reglas', 'uno', 'like', 'dos', 'voltees', 'techo', 'gris', 'grabando',
  'mensaje', 'llaves', 'puerta', 'frío', 'mirilla', 'uniforme', 'bata', 'rulos', 'nadie', 'diez', 'segundos', 'ritmo', 'despierto',
  'tableta', 'seguidores', 'cuatro', 'apágalo', 'lucecita', 'sola', 'arriba', 'negro', 'respira', 'sala', 'ayúdame', 'tiene', 'mano',
  'cinco', 'linterna', 'llorando', 'él', 'vivo', 'sonriendo', 'dueño', 'nuevo', 'nombres', 'tuyo', 'dedito', 'primero', 'pantalla',
  'jala', 'debajo', 'nunca', 'desaparecido', 'noche', 'eres', 'a', 'b', 'comenta'];

export const REGLAS_CUENTA: Record<number, Meta> = {
  1: {title: ['Las reglas de la cuenta', ''], badge: 'PARTE 1', audio: 'reglas_cuenta_p1.m4a', tl: TL1, grain: 0.05,
    endcard: ['¿QUÉ HACES?', 'Le abres a tu mamá', 'Corres al cuarto de Tomás', 'PARTE 2 HOY · SÍGUEME'],
    keys: KEYS, scenes: {a01, a02, a03, a04, a05, a06, a08, a09, a10, a11, a12}, overlay: Hud1} as Meta,
  2: {title: ['Las reglas de la cuenta', ''], badge: 'PARTE 2', audio: 'reglas_cuenta_p2.m4a', tl: TL2, grain: 0.05,
    endcard: ['¿QUÉ HACES?', 'Prendes la linterna', 'Te quedas quieto en lo oscuro', 'EL FINAL SALE HOY · SÍGUEME'],
    keys: KEYS, scenes: {b01, b02, b03, b04, b05, b06, b07, b08, b09, b10, b11, b12}, overlay: Hud2} as Meta,
  3: {title: ['Las reglas de la cuenta', ''], badge: 'FINAL', audio: 'reglas_cuenta_p3.m4a', tl: TL3, grain: 0.05,
    endcard: ['¿HABRÍAS TOCADO TU NOMBRE?', 'Sí, por mi hermanito', 'No, tiro el celular', 'SÍGUEME PARA MÁS REGLAS'],
    keys: KEYS, scenes: {c01, c02, c03, c04, c05, c06, c07, c08, c09, c10, c11, c12}, overlay: Hud3} as Meta,
};
