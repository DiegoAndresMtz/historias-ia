// «Las reglas del cuarto escondido» (formato 1f: vector plano + reglas). Guion y voz en stories/reglas_pared/.
// Alguien toca desde adentro de la pared; detrás del clóset hay una puertica con candado por tu lado, un cuartico con
// dibujos tuyos durmiendo y una hoja de reglas. Las reglas las escribió doña Inés, la dueña: ella lo alimenta con inquilinos.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Meta, TL, wordTime, clamp, ramp, ease, Flash} from '../kit';
import {Push, Glitch, Young, Clock, Timer, Rule, Inset, Door, Phone, Gloria, Fachada, Pasillo, Keys, Pared, Grieta, Cuartico, InquiFace, Ines, InesSheet} from '../flat';
import p1 from '../data/reglas_pared_p1.json'; import p2 from '../data/reglas_pared_p2.json'; import p3 from '../data/reglas_pared_p3.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL, TL2 = p2 as unknown as TL, TL3 = p3 as unknown as TL;
const ALL = [TL1, TL2, TL3];
const tlOf = (sc: string) => ALL.find(x => x.lines.some(l => l.scene === sc))!;
const WT = (sc: string, tok: string) => wordTime(tlOf(sc), sc, tok);
const L = (sc: string) => tlOf(sc).lines.find(l => l.scene === sc)!;
const talkW = (t: number) => Math.abs(Math.sin(t * 9)) * 0.9;
const WIN = {cx: 540, cy: 985};   // tu ventana en Fachada
const DOOR = {x: 540, y: 1235};   // la puertica en Pared

// cámara: zoom hacia (x, y) y lo sube a la altura «to» (para que los subtítulos no lo tapen)
const Cam: React.FC<{t: number; t0: number; d?: number; z0?: number; z1?: number; x?: number; y?: number; to?: number; k0?: number; shake?: number; children: any}> =
  ({t, t0, d = 4, z0 = 1, z1 = 1.12, x = 540, y = 900, to, k0 = 0, shake = 0, children}) => {
  const e = ease((t - t0) / d); const z = z0 + (z1 - z0) * e; const k = k0 + (1 - k0) * e;
  const ty = to === undefined ? 0 : (to - y) * k, tx = (540 - x) * k * (z > 1.3 ? 1 : 0.3);
  const sx = shake * Math.sin(t * 57) * 12, sy = shake * Math.cos(t * 49) * 9;
  return <div style={{position: 'absolute', inset: 0, transformOrigin: `${x}px ${y}px`, transform: `translate(${tx + sx}px,${ty + sy}px) scale(${z})`}}>{children}</div>;
};
const Down: React.FC<{dy: number; children: any}> = ({dy, children}) => <div style={{position: 'absolute', inset: 0, transform: `translateY(${dy}px)`}}>{children}</div>;
// susto: la cara del Inquilino en primer plano con glitch y flash rojo
const Scare: React.FC<{t: number; at: number; fold?: number}> = ({t, at, fold = 0}) => {
  const k = ramp(t, at, 0.2) * (t < at + 1.6 ? 1 : 0.6);
  return (<AbsoluteFill style={{background: '#000'}}>
    <Push t={t} t0={at} d={0.35} z0={1.05} z1={1.28} cy={850} shake={t < at + 1.2 ? 1 : 0.3}>
      <Glitch t={t} on={t < at + 1.2 ? 1 : 0.5}><InquiFace t={t} scream={k} fold={fold} /></Glitch></Push>
    <Flash t={t} at={at} col="255,30,30" d={0.4} /></AbsoluteFill>);
};
const Split: React.FC<{left: any; right: any}> = ({left, right}) => (<AbsoluteFill style={{background: '#000'}}>
  <div style={{position: 'absolute', left: 0, top: 0, width: 536, height: 1920, overflow: 'hidden'}}><div style={{position: 'absolute', left: -270, top: 0, width: 1080, height: 1920}}>{left}</div></div>
  <div style={{position: 'absolute', left: 544, top: 0, width: 536, height: 1920, overflow: 'hidden'}}><div style={{position: 'absolute', left: -270, top: 0, width: 1080, height: 1920}}>{right}</div></div>
  <div style={{position: 'absolute', left: 536, top: 0, width: 8, height: 1920, background: '#e0303a'}} /></AbsoluteFill>);
// la mirilla de la puerta del apartamento: ojo de pez con doña Inés y la vela
const Mirilla: React.FC<{t: number; talk?: number; smile?: number}> = ({t, talk = 0, smile = 0}) => (<AbsoluteFill style={{background: '#1b120c'}}>
  <div style={{position: 'absolute', left: 90, top: 260, width: 900, height: 900, borderRadius: 450, overflow: 'hidden', background: '#000', boxShadow: '0 0 0 40px #2e1c12, 0 0 0 48px #0e0805'}}>
    <div style={{position: 'absolute', left: -90, top: -230, width: 1080, height: 1920, transform: 'scale(0.82)', transformOrigin: '540px 760px'}}><Ines t={t} talk={talk} smile={smile} candle={1} bg="#120a06" /></div>
    <div style={{position: 'absolute', inset: 0, borderRadius: 450, background: 'radial-gradient(circle, transparent 45%, rgba(0,0,0,.9) 72%)'}} /></div></AbsoluteFill>);
// desde adentro del cuartico: la puertica con doña Inés afuera y el cemento que sube (k 0..1)
const Tapia: React.FC<{t: number; k: number}> = ({t, k}) => (<AbsoluteFill style={{background: '#020202'}}>
  <div style={{position: 'absolute', left: 190, top: 220, width: 700, height: 900, overflow: 'hidden', background: '#2a2016', border: '20px solid #120c08'}}>
    <div style={{position: 'absolute', left: -190, top: -300, width: 1080, height: 1920, transform: 'scale(0.9)', transformOrigin: '540px 800px'}}><Ines t={t} pray candle={1} bg="#3a2a1c" /></div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${100 * k}%`, background: 'repeating-linear-gradient(170deg, #8e8c86 0px, #8e8c86 60px, #7a7872 60px, #7a7872 70px)', boxShadow: '0 -10px 20px rgba(0,0,0,.6)'}} />
    {k > 0.02 && k < 0.98 && <div style={{position: 'absolute', left: 300 + Math.sin(t * 6) * 180, bottom: `${100 * k - 3}%`, width: 160, height: 40, background: '#b9b9b9', transform: 'rotate(-8deg)', borderRadius: 6}} />}
  </div></AbsoluteFill>);
// el letrero en la ventana: «SE ARRIENDA · BARATO»
const Letrero: React.FC = () => (<div style={{position: 'absolute', left: WIN.cx - 100, top: WIN.cy - 70, width: 210, height: 140, background: '#fffbe6', border: '4px solid #c01818', borderRadius: 6, textAlign: 'center', fontFamily: 'Montserrat', fontWeight: 900, color: '#c01818', boxShadow: '0 6px 14px rgba(0,0,0,.5)'}}>
  <div style={{fontSize: 26, marginTop: 18, lineHeight: 1.1}}>SE ARRIENDA</div><div style={{fontSize: 32, color: '#111', lineHeight: 1.3}}>BARATO</div></div>);

// ================= PARTE 1 =================
const a01: S = ({t, w}) => { const to = w('tocando');
  if (t > to - 0.15) return <Cam t={t} t0={to - 0.15} d={3} z0={1.0} z1={1.15} x={540} y={800} shake={0.25 * Math.max(0, Math.sin(t * 22))}><Pared t={t} knock={1} /></Cam>;
  return <Push t={t} t0={0} d={to} z0={1.0} z1={1.1}><Young t={t} expr="worry" bg="#070a14" light="#7fb0ff" /></Push>; };
const a02: S = ({t, w}) => { const gr = w('grieta'), la = w('lado'), mi = w('mirando');
  if (t > mi - 0.05) return <Scare t={t} at={mi} />;
  if (t > gr - 0.2) return <Push t={t} t0={gr - 0.2} d={mi - gr} z0={1.0} z1={1.5} cy={840}><Grieta t={t} eye={ramp(t, la, 0.8)} look={Math.sin(t * 2) * 0.4} /></Push>;
  return <Cam t={t} t0={L('a02').start - 0.4} d={gr - L('a02').start + 0.4} z0={1.0} z1={2.6} x={270} y={680} to={760}><Pared t={t} /></Cam>; };
const a03: S = ({t, w}) => { const ca = w('Candelaria'), du = w('dueña'), cl = w('clóset');
  if (t > cl - 0.3) return <Cam t={t} t0={cl - 0.3} d={2} z0={1.0} z1={1.25} x={540} y={900}><Pared t={t} /></Cam>;
  if (t > du - 0.2) return (<><Push t={t} t0={du - 0.2} d={3} z0={1.0} z1={1.1}><Young t={t} expr="worry" bg="#070a14" light="#7fb0ff" /></Push>
    <Inset t={t} t0={w('Inés') - 0.2} red={false}><Ines t={t} candle={0} bg="#4a3a2a" /></Inset></>);
  return <Push t={t} t0={L('a03').start - 0.4} d={du - L('a03').start} z0={1.0} z1={1.15} cx={WIN.cx} cy={WIN.cy}><Fachada t={t} who="none" /></Push>; };
const a04: S = ({t, w}) => { const mu = w('mueves'), pu = w('puertica'), ca = w('candado');
  if (t > ca - 0.2) return <Cam t={t} t0={ca - 0.2} d={1.2} z0={1.7} z1={2.6} x={730} y={1240} to={800} k0={0.6} shake={t < ca + 0.5 ? 0.3 : 0}><Pared t={t} closet={1} /></Cam>;
  return <Cam t={t} t0={pu - 0.3} d={1.5} z0={1.0} z1={1.7} x={DOOR.x} y={DOOR.y} to={800}><Pared t={t} closet={ramp(t, mu - 0.1, 1.2)} /></Cam>; };
const a05: S = ({t, w}) => { const ad = w('Adentro'), di = w('dibujos'), du = w('durmiendo');
  return (<><Cam t={t} t0={di - 0.3} d={du - di + 0.5} z0={1.0} z1={t > di - 0.3 ? 1.8 : 1.0} x={440} y={560} to={720} shake={t > du - 0.05 && t < du + 0.5 ? 0.35 : 0}>
    <Cuartico t={t} light={0.3 + 0.5 * ramp(t, ad - 0.2, 1)} sheet /></Cam>{t > du - 0.05 && <Flash t={t} at={du} col="255,255,255" d={0.25} />}</>); };
const a06: S = ({t, w}) => { const re = w('Regla'), un = w('uno');
  if (t < re - 0.3) return <Cam t={t} t0={L('a06').start - 0.4} d={re - L('a06').start} z0={1.0} z1={2.0} x={670} y={845} to={800}><Cuartico t={t} light={0.8} sheet /></Cam>;
  return (<><Down dy={220}><InesSheet t={t} upto={1} hi={1} /></Down><Rule t={t} t0={un - 0.1} n={1} title="NO CONTESTES" sub="SI TOCAN TRES VECES DESDE LA PARED" /></>); };
const a07: S = ({t, w}) => { const dos = w('dos'), so = w('Son');
  if (t > so - 0.2) return <Cam t={t} t0={so - 0.2} d={2.5} z0={1.6} z1={1.9} x={DOOR.x} y={DOOR.y} to={820} k0={1} shake={0.1}><Pared t={t} closet={1} open={1} lock={false} /></Cam>;
  return (<><Down dy={220}><InesSheet t={t} upto={2} hi={2} /></Down><Rule t={t} t0={dos - 0.1} n={2} title="CIÉRRALA YA" sub="LA PUERTICA, ANTES DE LAS 3:05" /></>); };
const a08: S = ({t, w}) => { const ma = w('mamá');
  return (<><Cam t={t} t0={L('a08').start - 0.4} d={3.5} z0={1.0} z1={1.6} x={800} y={1050} to={800}><Cuartico t={t} light={0.25} dark={0.35} who={0.25} sheet={false} /></Cam>
    <Inset t={t} t0={ma - 0.15}><Glitch t={t} on={0.2}><Gloria t={t} /></Glitch></Inset></>); };
const a09: S = ({t}) => (<><Cam t={t} t0={L('a09').start - 0.4} d={3.5} z0={1.7} z1={2.3} x={DOOR.x} y={DOOR.y - 60} to={800} k0={1}><Pared t={t} closet={1} open={1} lock={false} eyes={0.9} /></Cam>
  <Inset t={t} t0={L('a09').start - 0.2}><Glitch t={t} on={0.3}><Gloria t={t} talk={talkW(t)} cry /></Glitch></Inset></>);
const a10: S = ({t, w}) => { const ac = w('acaba');
  if (t > ac - 0.2) return <Phone t={t} t0={ac - 0.1} from="Mamá" msg="Buenas noches,|mijo. Te quiero" time="3:04" />;
  return (<><Push t={t} t0={L('a10').start - 0.4} d={3} z0={1.0} z1={1.12} shake={0.05}><Young t={t} expr="scared" bg="#070a14" light="#7fb0ff" /></Push>
    <Inset t={t} t0={w('Cali') - 0.2} red={false}><Gloria t={t} bg="#c9a070" /></Inset></>); };
const a11: S = ({t, w}) => { const tr = w('tres');
  return (<><Push t={t} t0={L('a11').start - 0.4} d={4} z0={1.0} z1={1.15} cy={1000}><Glitch t={t} on={0.35}><Gloria t={t} cosa bg="#0a0306" /></Glitch></Push>
    <Rule t={t} t0={tr - 0.1} n={3} title="NO LE CREAS" sub="NADIE EN LA PARED ES QUIEN DICE SER" /></>); };
const a12: S = ({t}) => <Push t={t} t0={L('a12').start} d={9} z0={1.0} z1={1.05} cy={900}>
  <Split left={<Pared t={t} closet={1} id="s1" />} right={<Cuartico t={t} light={0.9} who={0.8} sheet={false} />} /></Push>;

// interfaz: reloj arriba a la izquierda, cuenta regresiva arriba a la derecha
const mkHud = (tl: TL, from: [string, string, number], to: [string, string, number], hide: [string, string][] = [], clock: (t: number) => string): React.FC<{t: number}> => ({t}) => {
  const t0 = WT(from[0], from[1]), t1 = WT(to[0], to[1]), end = tl.END;
  const secs = t < t1 ? from[2] - (from[2] - to[2]) * clamp((t - t0) / (t1 - t0)) : to[2] - to[2] * clamp((t - t1) / (end - t1));
  for (const [sc, tok] of hide) { const h = WT(sc, tok); if (t > h - 0.05 && t < h + 1.3) return null; }
  return (<><Clock label={clock(t)} />{t > t0 - 0.1 && <Timer secs={secs} a={ramp(t, t0 - 0.1, 0.3)} />}</>);
};
const Hud1 = mkHud(TL1, ['a01', 'tocando', 240], ['a12', 'quince', 15], [['a02', 'mirando']], t => (t > WT('a07', 'cuatro') - 0.1 ? '3:04' : '3:00'));

// ================= PARTE 2 =================
const b01: S = ({t, w}) => { const ca = w('candado'), ri = w('ríe');
  return (<><Cam t={t} t0={0} d={1} z0={1.7} z1={1.7} x={DOOR.x} y={DOOR.y} to={800} k0={1} shake={t > ri - 0.05 && t < ri + 0.8 ? 0.4 : 0}>
    <Pared t={t} closet={1} open={1 - ramp(t, 0.2, 0.6)} lock={t > ca - 0.2} /></Cam>
    {t < ri - 0.1 ? <Inset t={t} t0={w('llora') - 0.3}><Glitch t={t} on={0.2}><Gloria t={t} cry talk={talkW(t) * 0.5} /></Glitch></Inset>
      : <Inset t={t} t0={ri - 0.1}><Glitch t={t} on={0.7}><InquiFace t={t} smile={1} /></Glitch></Inset>}</>); };
const b02: S = ({t}) => <Cam t={t} t0={L('b02').start - 0.4} d={4} z0={1.0} z1={1.1} x={540} y={900}><Pared t={t} plain bed lamp id="pb" /></Cam>;
const b03: S = ({t, w}) => { const inf = w('infla');
  const k = ramp(t, inf - 0.2, 1.5) * (0.88 + 0.12 * Math.sin(t * 2.6));
  return <Cam t={t} t0={L('b03').start - 0.4} d={5} z0={1.0} z1={1.25} x={540} y={650} to={700}><Pared t={t} plain bulge={k} bx={540} by={650} /></Cam>; };
const b04: S = ({t, w}) => { const ca = w('cara');
  return <Cam t={t} t0={ca - 0.3} d={3} z0={1.25} z1={1.9} x={540} y={650} to={700} k0={1} shake={t > ca - 0.05 && t < ca + 0.4 ? 0.3 : 0}><Pared t={t} plain bulge={0.9 + 0.1 * Math.sin(t * 2.6)} bx={540} by={650} /></Cam>; };
const b05: S = ({t, w}) => { const ho = w('hoja'), cu = w('cuatro');
  return (<><Down dy={170}><InesSheet t={t} upto={3} back={ramp(t, ho - 0.2, 0.6)} /></Down><Rule t={t} t0={cu - 0.1} n={4} title="NO LO MIRES" sub="SI VES SU CARA EN LA PARED" /></>); };
const b06: S = ({t, w}) => { const mi = w('miraste'), mu = w('mueve');
  const x = 900 - 360 * ramp(t, mu - 0.1, 2.5), y = 560 - 20 * ramp(t, mu, 2.5);
  return <Cam t={t} t0={L('b06').start - 0.4} d={4.5} z0={1.0} z1={1.1} x={540} y={800} shake={t > mi - 0.05 && t < mi + 0.4 ? 0.35 : 0.04}><Pared t={t} plain bed bulge={0.9 + 0.1 * Math.sin(t * 2.6)} bx={x} by={y} id="pb" /></Cam>; };
const b07: S = ({t, w}) => { const ro = w('rompe');
  if (t > ro - 0.05) return <Scare t={t} at={ro} />;
  return <Cam t={t} t0={L('b07').start - 0.4} d={ro - L('b07').start + 0.4} z0={1.0} z1={1.35} x={540} y={720} to={760} shake={0.06}><Pared t={t} plain bed bulge={1} bx={540} by={540} id="pb" /></Cam>; };
const b08: S = ({t, w}) => { const co = w('corres'), pe = w('pelo');
  if (t > co - 0.2) return <Push t={t} t0={co - 0.2} d={3} z0={1.0} z1={1.1} shake={0.12}><Pasillo t={t} you={0.1 + 0.35 * ramp(t, co, 2.5)} thing={0} /></Push>;
  return <Cam t={t} t0={L('b08').start - 0.4} d={2} z0={1.1} z1={1.25} x={540} y={720} to={760} shake={0.3}><Pared t={t} plain bed rip={1} grab={ramp(t, L('b08').start, pe - L('b08').start)} bx={540} by={520} id="pb" /></Cam>; };
const b09: S = ({t, w}) => { const to = w('Tocan'), mi = w('mirilla');
  if (t > mi - 0.2) return <Push t={t} t0={mi - 0.2} d={3} z0={1.0} z1={1.12} cy={710}><Mirilla t={t} /></Push>;
  return <Push t={t} t0={to - 0.1} d={2} z0={1.0} z1={1.15} cy={900} shake={t < to + 0.8 ? 0.5 : 0.1}><Door t={t} feet="feet" light={0.9} /></Push>; };
const b10: S = ({t}) => <Push t={t} t0={L('b10').start - 0.4} d={4} z0={1.12} z1={1.25} cy={710}><Mirilla t={t} talk={talkW(t)} /></Push>;
const b11: S = ({t}) => <Push t={t} t0={L('b11').start - 0.4} d={3.5} z0={1.0} z1={1.3} cy={850}><div style={{position: 'absolute', inset: 0, filter: 'brightness(0.7)'}}><Grieta t={t} eye={0} id="g2" /></div></Push>;
const b12: S = ({t}) => <Push t={t} t0={L('b12').start - 0.4} d={4} z0={1.3} z1={1.6} cy={840}><Grieta t={t} eye={ramp(t, L('b12').start - 0.2, 0.8)} look={-0.3} id="g2" /></Push>;
const b13: S = ({t}) => <Push t={t} t0={L('b13').start} d={9} z0={1.0} z1={1.05} cy={900}>
  <Split left={<Mirilla t={t} />} right={<Push t={t} t0={0} d={1} z0={1.4} z1={1.4} cy={840}><Grieta t={t} eye={1} look={-0.3} id="g3" /></Push>} /></Push>;
const Hud2 = mkHud(TL2, ['b01', 'Cierras', 50], ['b13', 'cinco', 5], [['b07', 'rompe']], () => '3:05');

// ================= PARTE 3 =================
const c01: S = ({t, w}) => { const ab = w('abres');
  if (t > ab - 0.3) return <Push t={t} t0={ab - 0.3} d={2.5} z0={1.0} z1={1.1} cy={900}><Door t={t} feet="none" light={0.9} open={0.7 * ramp(t, ab, 1.2)} /></Push>;
  return (<><Down dy={220}><InesSheet t={t} upto={3} hi={3} /></Down><Rule t={t} t0={L('c01').start - 0.2} n={3} title="NO LE CREAS" sub="NADIE EN LA PARED ES QUIEN DICE SER" /></>); };
const c02: S = ({t, w}) => { const pa = w('paredes'), as = w('asusta');
  if (t > pa - 0.2 && t < as - 0.3) return <Cam t={t} t0={pa - 0.2} d={2} z0={1.0} z1={1.15} x={540} y={650} to={700}><Pared t={t} plain bulge={0.85 + 0.15 * Math.sin(t * 2.6)} bx={760} by={620} id="pc" /></Cam>;
  return <Push t={t} t0={L('c02').start - 0.4} d={6} z0={1.0} z1={1.12} cy={900}><Ines t={t} candle={1} /></Push>; };
const c03: S = ({t, w}) => { const co = w('comida');
  return <Push t={t} t0={L('c03').start - 0.4} d={3.5} z0={1.1} z1={1.3} cy={900}><Ines t={t} candle={1} talk={t < co + 0.3 ? talkW(t) : 0} smile={ramp(t, co + 0.2, 0.5)} /></Push>; };
const c04: S = ({t, w}) => { const fi = w('firma'), ci = w('cinco');
  return (<><Down dy={270}><InesSheet t={t} upto={0} five={ramp(t, fi - 0.2, 1.2)} shake={t > ci ? 0.3 : 0} /></Down>
    {t > ci - 0.2 && <Rule t={t} t0={ci - 0.1} n={5} title="UN INQUILINO NUEVO" sub="ASÍ ES QUE ÉL SE CALMA" />}</>); };
const c05: S = ({t, w}) => { const cl = w('Clic'), so = w('sonríe');
  if (t > so - 0.3) return <Push t={t} t0={so - 0.3} d={1.5} z0={1.0} z1={1.25} cy={1000}><Ines t={t} candle={1} smile={ramp(t, so - 0.2, 0.5)} /></Push>;
  return <Push t={t} t0={L('c05').start - 0.4} d={2} z0={1.25} z1={1.35} cx={725} cy={930} shake={t > cl - 0.05 && t < cl + 0.4 ? 0.3 : 0}>
    <Door t={t} feet="none" light={0.4}><Keys t={t} k={ramp(t, cl - 0.1, 0.3)} /></Door></Push>; };
const c06: S = ({t, w}) => { const sa = w('sale'), db = w('dobla'), me = w('mete');
  if (t > me - 0.05) return <Scare t={t} at={me} fold={0.6} />;
  if (t > db - 0.2) return <Push t={t} t0={db - 0.2} d={me - db} z0={1.0} z1={1.25} cy={800}><Glitch t={t} on={0.5}><InquiFace t={t} fold={ramp(t, db - 0.1, me - db)} smile={1} /></Glitch></Push>;
  return <Cam t={t} t0={L('c06').start - 0.4} d={db - L('c06').start} z0={1.0} z1={1.15} x={540} y={800} shake={0.2}><Pared t={t} closet={1} open={1} lock={false} rip={ramp(t, sa - 0.3, 0.6)} grab={ramp(t, sa, 1.2)} bx={300} by={620} /></Cam>; };
const c07: S = ({t}) => { const s0 = L('c07').start, e0 = L('c07').end;
  return <Push t={t} t0={s0 - 0.4} d={e0 - s0} z0={1.0} z1={1.08} cy={670}><Tapia t={t} k={clamp((t - s0) / (e0 - s0 + 0.3))} /></Push>; };
const c08: S = ({t, w}) => { const to = w('Todos');
  if (t > to - 0.2) return <Cam t={t} t0={to - 0.2} d={3} z0={1.0} z1={1.08} x={540} y={900}><Down dy={-330}><Cuartico t={t} others light={0.3} dark={0.3} sheet={false} you hug={ramp(t, to, 1.5)} /></Down></Cam>;
  return <Cam t={t} t0={L('c08').start - 0.4} d={to - L('c08').start} z0={1.6} z1={1.4} x={400 + 150 * ramp(t, L('c08').start, to - L('c08').start)} y={620} to={720} k0={1}><Cuartico t={t} others light={0.45} dark={0.15} sheet={false} /></Cam>; };
const c09: S = ({t, w}) => { const le = w('letrero');
  return <Push t={t} t0={le - 0.3} d={2.5} z0={1.0} z1={t > le - 0.3 ? 2.6 : 1.0} cx={WIN.cx} cy={WIN.cy - 40}><Fachada t={t} who="none" lit={false} dawn /><Letrero /></Push>; };
const c10: S = ({t, w}) => { const go = w('golpes'), er = w('Eras');
  if (t > er - 0.2) return <Push t={t} t0={er - 0.2} d={3} z0={1.0} z1={1.1}><Down dy={-330}><Cuartico t={t} others dark={0.45} light={0.2} sheet={false} you /></Down></Push>;
  return <Cam t={t} t0={L('c10').start - 0.4} d={4} z0={1.0} z1={1.15} x={540} y={900} shake={t > go - 0.05 && t < go + 0.8 ? 0.25 : 0}><Pared t={t} knock={t > go - 0.05 ? 1 : 0} id="pd" /></Cam>; };
const c11: S = ({t, w}) => { const un = w('uno');
  return (<><Down dy={220}><InesSheet t={t} upto={1} hi={1} /></Down><Rule t={t} t0={un - 0.1} n={1} title="NO CONTESTES" sub="SI TOCAN TRES VECES DESDE LA PARED" /></>); };
const c12: S = ({t}) => <Push t={t} t0={L('c12').start} d={9} z0={1.0} z1={1.05} cy={900}>
  <Split left={<Ines t={t} candle={1} smile={1} />} right={<Down dy={-330}><Cuartico t={t} others dark={0.4} light={0.25} sheet={false} you hug={1} /></Down>} /></Push>;
// reloj 3:07 y cuenta regresiva hasta que te mete en la puertica; al otro día el reloj ya no está, y vuelve a las 3:00
const Hud3: React.FC<{t: number}> = ({t}) => {
  const t0 = WT('c01', 'Nadie'), t1 = WT('c06', 'mete'), otro = WT('c09', 'otro') - 0.4, tres = WT('c10', 'tres');
  if (t > t1 - 0.05 && t < t1 + 1.3) return null;
  const secs = 30 - 30 * clamp((t - t0) / (t1 - t0));
  if (t > otro && t < tres - 0.2) return null;
  return (<><Clock label={t > tres - 0.2 ? '3:00' : '3:07'} />{t < t1 && <Timer secs={secs} a={ramp(t, t0 - 0.1, 0.3)} />}</>);
};

const KEYS = ['tres', 'mañana', 'tocando', 'adentro', 'pared', 'cuarto', 'ojo', 'grieta', 'mirando', 'semana', 'candelaria', 'inés',
  'clóset', 'puertica', 'niño', 'candado', 'colchón', 'platos', 'dibujos', 'durmiendo', 'hoja', 'uno', 'contestes', 'dos', 'cinco',
  'cuatro', 'mamá', 'ayúdeme', 'sola', 'cali', 'noches', 'nadie', 'quince', 'segundos', 'llora', 'ríe', 'voz', 'amanezca', 'infla',
  'respirara', 'cara', 'boca', 'ojos', 'miraste', 'espaldar', 'rompe', 'dedos', 'pelo', 'sala', 'mirilla', 'vela', 'calmarlo',
  'susurra', 'abras', 'encierra', 'cemento', 'comida', 'firma', 'inquilino', 'nuevo', 'clic', 'llave', 'sonríe', 'dobla', 'papel',
  'mete', 'reza', 'oscuro', 'vivieron', 'letrero', 'arrienda', 'barato', 'golpes', 'eras', 'a', 'b', 'comenta'];

export const REGLAS_PARED: Record<number, Meta> = {
  1: {title: ['Las reglas del cuarto escondido', ''], badge: 'PARTE 1', audio: 'reglas_pared_p1.m4a', tl: TL1, grain: 0.05,
    endcard: ['¿QUÉ HACES?', 'Cierras con candado', 'Metes la linterna', 'PARTE 2 HOY · SÍGUEME'],
    keys: KEYS, scenes: {a01, a02, a03, a04, a05, a06, a07, a08, a09, a10, a11, a12}, overlay: Hud1} as Meta,
  2: {title: ['Las reglas del cuarto escondido', ''], badge: 'PARTE 2', audio: 'reglas_pared_p2.m4a', tl: TL2, grain: 0.05,
    endcard: ['¿QUÉ HACES?', 'Le abres a doña Inés', 'Le haces caso a la pared', 'EL FINAL SALE HOY · SÍGUEME'],
    keys: KEYS, scenes: {b01, b02, b03, b04, b05, b06, b07, b08, b09, b10, b11, b12, b13}, overlay: Hud2} as Meta,
  3: {title: ['Las reglas del cuarto escondido', ''], badge: 'FINAL', audio: 'reglas_pared_p3.m4a', tl: TL3, grain: 0.05,
    endcard: ['¿LE HABRÍAS ABIERTO?', 'Sí, era una viejita', 'Jamás, le hago caso a la pared', 'SÍGUEME PARA MÁS REGLAS'],
    keys: KEYS, scenes: {c01, c02, c03, c04, c05, c06, c07, c08, c09, c10, c11, c12}, overlay: Hud3} as Meta,
};
