// «Las reglas del duende» (formato 1f: vector plano + reglas). Guion y voz en stories/reglas_duende/.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Meta, TL, wordTime, clamp, ramp, Flash} from '../kit';
import {Push, Glitch, Young, Door, Clock, Timer, Rule, Inset, Duende, DollG, Samuel, FeltHands, Card, Sala, FloorElf, KidRoom, BoxClose, Grab, HomeHall} from '../flat';
import p1 from '../data/reglas_duende_p1.json'; import p2 from '../data/reglas_duende_p2.json'; import p3 from '../data/reglas_duende_p3.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL, TL2 = p2 as unknown as TL, TL3 = p3 as unknown as TL;
const ALL = [TL1, TL2, TL3];
const tlOf = (sc: string) => ALL.find(x => x.lines.some(l => l.scene === sc))!;
const WT = (sc: string, tok: string) => wordTime(tlOf(sc), sc, tok);
const L = (sc: string) => tlOf(sc).lines.find(l => l.scene === sc)!;
const talkW = (t: number) => Math.abs(Math.sin(t * 9)) * 0.9;
const blinkL = (t: number) => (Math.sin(t * 13) * Math.sin(t * 5.3) > 0.25 ? 0.15 : 1);   // luces del árbol que titilan

// susto: la cara del duende en primer plano, gritando, con glitch y flash rojo
const Scare: React.FC<{t: number; at: number}> = ({t, at}) => {
  const k = ramp(t, at, 0.2) * (t < at + 1.6 ? 1 : 0.5);
  return (<AbsoluteFill style={{background: '#000'}}>
    <Push t={t} t0={at} d={0.35} z0={1.15} z1={1.45} cy={900} shake={t < at + 1.2 ? 1 : 0.3}>
      <Glitch t={t} on={t < at + 1.2 ? 1 : 0.5}><Duende t={t} open={1} scream={k} tilt={Math.sin(t * 20) * 3} bg="#2a0505" /></Glitch></Push>
    <Flash t={t} at={at} col="255,30,30" d={0.4} /></AbsoluteFill>);
};
// pantalla partida para las decisiones A/B
const Split: React.FC<{left: any; right: any}> = ({left, right}) => (<AbsoluteFill style={{background: '#000'}}>
  <div style={{position: 'absolute', left: 0, top: 0, width: 536, height: 1920, overflow: 'hidden'}}><div style={{position: 'absolute', left: -270, top: 0, width: 1080, height: 1920}}>{left}</div></div>
  <div style={{position: 'absolute', left: 544, top: 0, width: 536, height: 1920, overflow: 'hidden'}}><div style={{position: 'absolute', left: -270, top: 0, width: 1080, height: 1920}}>{right}</div></div>
  <div style={{position: 'absolute', left: 536, top: 0, width: 8, height: 1920, background: '#e0303a'}} /></AbsoluteFill>);
// Samuel abrazando al duende (recuerdo de ayer, en sepia)
const Hug: React.FC<{t: number; eyes: number}> = ({t, eyes}) => (<AbsoluteFill style={{filter: 'sepia(0.75) contrast(1.05)'}}>
  <Samuel t={t} expr="calm" bg="#3a2c20" light="#ffcf8a" />
  <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}><DollG t={t} x={560} y={1780} s={1.35} eyes={eyes} />
    <path d="M250 1920 Q260 1600 420 1560 L470 1640 Q380 1700 400 1920 Z M830 1920 Q820 1600 660 1560 L610 1640 Q700 1700 680 1920 Z" fill="#3f7fc4" />
    <ellipse cx={450} cy={1600} rx={60} ry={44} fill="#d79a72" /><ellipse cx={640} cy={1600} rx={60} ry={44} fill="#d79a72" /></svg></AbsoluteFill>);
// cascabeles dando vueltas en la oscuridad
const Bells: React.FC<{t: number}> = ({t}) => (<svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
  {[0, 1, 2, 3, 4].map(i => { const a = t * 2.4 + i * 1.256; const x = 540 + Math.cos(a) * 380, y = 860 + Math.sin(a) * 240; const s = 0.7 + 0.3 * Math.sin(a);
    return <g key={i} transform={`translate(${x},${y}) scale(${s})`}><circle r={60} fill="#e2b93c" opacity={0.18} /><circle r={26} fill="#e2b93c" stroke="#9a7a1c" strokeWidth={5} /><path d="M-14 4 h28" stroke="#5a4210" strokeWidth={5} /></g>; })}
</svg>);

// desplaza el dibujo (para centrar la repisa antes del zoom)
const Pan: React.FC<{dx: number; dy: number; bg: string; children: any}> = ({dx, dy, bg, children}) => (<><AbsoluteFill style={{background: bg}} />
  <div style={{position: 'absolute', inset: 0, transform: `translate(${dx}px,${dy}px)`}}>{children}</div></>);

// ================= PARTE 1 =================
const a01: S = ({t, w}) => { const k = ramp(t, 0.3, 4); return <Push t={t} t0={0} d={4.4} z0={1.0} z1={1.9} cx={540} cy={900}><Pan dx={-390 * k} dy={570 * k} bg="#1e2840"><Sala t={t} elf="none" box="open" lights={blinkL(t) > 0.5 ? 1 : 0.6} /></Pan></Push>; };
const a02: S = ({t, w}) => { const pa = w('pasillo');
  if (t < pa - 0.3) return <Push t={t} t0={L('a02').start} d={2.5} z0={1.0} z1={1.15} cy={760}><BoxClose t={t} open={1} /></Push>;
  return <Push t={t} t0={pa - 0.3} d={3} z0={1.4} z1={2.1} cx={170} cy={900}><Glitch t={t} on={0.2}><Sala t={t} elf="none" lights={0.6} glint={0.5 + 0.5 * Math.abs(Math.sin(t * 7))} /></Glitch></Push>; };
const a03: S = ({t, w}) => { const ab = w('abiertos'), oj = w('ojos');
  if (t > ab - 0.05) return <Scare t={t} at={ab} />;
  if (t > oj - 0.3) return <Push t={t} t0={oj - 0.3} d={ab - oj + 0.3} z0={1.0} z1={1.5} cy={760}><Glitch t={t} on={0.25}><Duende t={t} open={ramp(t, oj, 0.5)} bg="#140c0a" /></Glitch></Push>;
  return <Push t={t} t0={L('a03').start} d={oj - L('a03').start} z0={1.0} z1={1.35} cy={900}><FloorElf t={t} eyes={0} /></Push>; };
const a04: S = ({t, w}) => { const ta = w('tarjeta');
  if (t > ta - 0.3) return <Push t={t} t0={ta - 0.3} d={3} z0={1.1} z1={1.0} cy={700}><Card t={t} shake={0.6} /></Push>;
  return (<><Push t={t} t0={L('a04').start} d={5} z0={1.0} z1={1.12}><Young t={t} expr="worry" look={0.5} bg="#0d1420" light="#9fd0ff" /></Push>
    <Inset t={t} t0={w('Samuel') - 0.2} red={false}><Samuel t={t} expr="sleep" bg="#1a2234" /></Inset></>); };
const a05: S = ({t, w}) => { const un = w('uno');
  if (t < un - 0.4) return <Push t={t} t0={L('a05').start} d={3} z0={1.0} z1={1.1} cy={700}><Card t={t} hi={1} /></Push>;
  return (<><Push t={t} t0={un - 0.4} d={4} z0={1.0} z1={1.15} cy={1000}><Duende t={t} bg="#0e0a10" /></Push>
    <Rule t={t} t0={un - 0.1} n={1} title="NO LO TOQUES" sub="SI LO TOCAS, TE ESCOGE" /></>); };
const a06: S = ({t, w}) => (<><Push t={t} t0={L('a06').start} d={5} z0={1.1} z1={1.5} cx={880} cy={1000}><Sala t={t} elf="none" lights={t > w('cascabeles') ? blinkL(t) : 1} /></Push>
  <Rule t={t} t0={w('dos') - 0.1} n={2} title="APAGA EL ÁRBOL" sub="SI SUENAN CASCABELES DESPUÉS DE LAS 3" /></>);
const a07: S = ({t, w}) => { const ma = w('manos');
  return <Push t={t} t0={L('a07').start} d={4.6} z0={1.0} z1={1.15} cy={1300}><Glitch t={t} on={t > ma - 0.1 ? 0.4 : 0}><Hug t={t} eyes={t > ma - 0.1 ? 1 : 0} /></Glitch></Push>; };
const a08: S = ({t, w}) => { const va = w('vacía');
  return <Push t={t} t0={L('a08').start} d={3.2} z0={1.0} z1={t > va - 0.4 ? 1.5 : 1.1} cx={350} cy={1530} shake={t < w('cuarto') ? 0.6 : 0}><KidRoom t={t} empty open={0.08} /></Push>; };
const a09: S = ({t}) => (<><Push t={t} t0={L('a09').start} d={3} z0={1.2} z1={1.35} cx={760} cy={1100}><Sala t={t} elf="none" lights={blinkL(t)} /></Push>
  <Inset t={t} t0={L('a09').start + 0.1} red={false}><Samuel t={t} expr="calm" talk={talkW(t)} bg="#2a2030" light="#ffcf8a" /></Inset></>);
const a10: S = ({t, w}) => { const cl = w('clóset');
  return <Push t={t} t0={L('a10').start} d={4.6} z0={1.0} z1={t > cl ? 1.7 : 1.1} cx={680} cy={760}><KidRoom t={t} empty open={t > cl - 0.2 ? 0.08 + 0.06 * ramp(t, cl - 0.2, 1) : 0.08} eyes={ramp(t, w('susurra') - 0.2, 0.6)} /></Push>; };
const a11: S = ({t}) => (<><Push t={t} t0={L('a11').start} d={2.6} z0={1.7} z1={2.3} cx={660} cy={760}><KidRoom t={t} empty open={0.14} eyes={1} /></Push>
  <Inset t={t} t0={L('a11').start} red={false}><Samuel t={t} expr="scared" talk={talkW(t) * 0.5} bg="#05070c" light="#3a4a6a" /></Inset></>);
const a12: S = ({t}) => <Push t={t} t0={L('a12').start} d={9} z0={1.0} z1={1.05} cy={900}>
  <Split left={<Sala t={t} elf="none" lights={blinkL(t)} />} right={<KidRoom t={t} empty open={0.14} eyes={1} />} /></Push>;

// interfaz: reloj arriba a la izquierda; cuenta regresiva arriba a la derecha
const mkHud = (tl: TL, clock: (t: number) => string, from: [string, string, number], to: [string, string, number], hide: [string, string][] = [], stop?: [string, string]): React.FC<{t: number}> => ({t}) => {
  const t0 = WT(from[0], from[1]), t1 = WT(to[0], to[1]), end = tl.END;
  const secs = t < t1 ? from[2] - (from[2] - to[2]) * clamp((t - t0) / (t1 - t0)) : to[2] - to[2] * clamp((t - t1) / (end - t1));
  for (const [sc, tok] of hide) { const h = WT(sc, tok); if (t > h - 0.05 && t < h + 1.3) return null; }
  const stopped = stop && t > WT(stop[0], stop[1]);
  return (<><Clock label={clock(t)} />{t > t0 - 0.1 && !stopped && <Timer secs={secs} a={ramp(t, t0 - 0.1, 0.3)} />}</>);
};
const Hud1 = mkHud(TL1, () => '3:00', ['a04', 'Tu', 60], ['a12', 'diez', 10], [['a03', 'abiertos']]);

// ================= PARTE 2 =================
const b01: S = ({t, w}) => { const te = w('temblando'), ab = w('Abres');
  if (t > te - 0.3) return <Push t={t} t0={te - 0.3} d={3} z0={1.0} z1={1.12}><Samuel t={t} expr="scared" look={-0.3} bg="#05070c" light="#3a4a6a" /></Push>;
  return <Push t={t} t0={L('b01').start} d={te - L('b01').start} z0={1.1} z1={1.7} cx={810} cy={1500}><KidRoom t={t} empty open={0.14 + 0.8 * ramp(t, ab, 1)} kid /></Push>; };
const b02: S = ({t, w}) => { const ca = w('caja');
  if (t > ca - 0.3) return <Push t={t} t0={ca - 0.3} d={2} z0={1.0} z1={1.2} cy={860}><BoxClose t={t} open={1} shake={0.4} /></Push>;
  return <Push t={t} t0={L('b02').start} d={4} z0={1.05} z1={1.2}><Samuel t={t} expr="scared" talk={talkW(t)} bg="#05070c" light="#3a4a6a" /></Push>; };
const b03: S = ({t, w}) => { const ca = w('cascabeles');
  if (t < ca - 0.3) return <Push t={t} t0={L('b03').start} d={3} z0={1.1} z1={1.4} cx={880} cy={1000}><Sala t={t} elf="none" lights={blinkL(t * 1.7)} /></Push>;
  return <Push t={t} t0={ca - 0.3} d={3} z0={1.05} z1={1.3} cy={1460}><Door t={t} feet="feet" light={0.5 + 0.5 * ramp(t, ca, 1.5)} /></Push>; };
const b04: S = ({t, w}) => { const tr = w('tres');
  if (t < tr - 0.4) return <Push t={t} t0={L('b04').start} d={2} z0={1.0} z1={1.08} cy={700}><Card t={t} back hi={3} /></Push>;
  return (<><Push t={t} t0={tr - 0.4} d={5} z0={1.0} z1={1.1}><Young t={t} expr="scared" look={-0.4} bg="#0d1420" light="#9fd0ff" /></Push>
    <Rule t={t} t0={tr - 0.1} n={3} title="PREGÚNTALE" sub="¿QUÉ LE PIDIÓ AL NIÑO DIOS?" /></>); };
const b05: S = ({t}) => (<><Push t={t} t0={L('b05').start} d={2.4} z0={1.1} z1={1.25} cy={1100} shake={0.5}><Door t={t} feet="feet" light={0.7} shake={1} /></Push>
  <Inset t={t} t0={L('b05').start} red={false}><Samuel t={t} expr="cry" talk={talkW(t)} bg="#2c2030" light="#ffcf8a" /></Inset></>);
const b06: S = ({t, w}) => { const pr = w('preguntas');
  if (t < pr - 0.3) return <Push t={t} t0={L('b06').start} d={2} z0={1.2} z1={1.3} cy={1100}><Door t={t} feet="feet" light={0.7} /></Push>;
  return <Push t={t} t0={pr - 0.3} d={4} z0={1.0} z1={1.08}><Young t={t} expr="scared" talk={talkW(t) * 0.6} bg="#0d1420" light="#9fd0ff" /></Push>; };
const b07: S = ({t}) => <Push t={t} t0={L('b07').start} d={1.6} z0={1.1} z1={1.25}><Samuel t={t} expr="scared" talk={talkW(t)} bg="#05070c" light="#3a4a6a" /></Push>;
const b08: S = ({t}) => (<><Push t={t} t0={L('b08').start} d={1.6} z0={1.2} z1={1.3} cy={1100}><Door t={t} feet="feet" light={0.7} /></Push>
  <Inset t={t} t0={L('b08').start} red={false}><Samuel t={t} expr="cry" talk={talkW(t)} bg="#2c2030" light="#ffcf8a" /></Inset></>);
const b09: S = ({t, w}) => { const ro = w('rojo'), ma = w('manos'), tr = w('trapo');
  if (t > ro - 0.05) return <Scare t={t} at={ro} />;
  if (t > ma - 0.3) return <Push t={t} t0={ma - 0.3} d={ro - ma + 0.3} z0={1.0} z1={1.35} cy={1050}><Glitch t={t} on={t > tr - 0.1 ? 0.3 : 0}><FeltHands t={t} kid felt={ramp(t, tr - 0.3, 0.8)} /></Glitch></Push>;
  return <Push t={t} t0={L('b09').start} d={3} z0={1.0} z1={1.12}><Young t={t} expr="terror" look={0.6} bg="#0d1420" light="#9fd0ff" /></Push>; };
const b10: S = ({t, w}) => { const lu = w('luces');
  if (t < lu - 0.3) return (<><Push t={t} t0={L('b10').start} d={2} z0={1.15} z1={1.25} cy={1100}><Door t={t} feet="feet" light={0.6} /></Push>
    <Inset t={t} t0={L('b10').start} red={false}><Samuel t={t} expr="cry" bg="#2c2030" light="#ffcf8a" /></Inset></>);
  return <Push t={t} t0={lu - 0.3} d={5} z0={1.1} z1={1.6} cx={880} cy={950}><Sala t={t} elf="none" red lights={1} /></Push>; };
const b11: S = ({t}) => <Push t={t} t0={L('b11').start} d={9} z0={1.0} z1={1.05} cy={900}>
  <Split left={<Door t={t} feet="feet" light={0.7} />} right={<Sala t={t} elf="none" red lights={1} />} /></Push>;
const Hud2 = mkHud(TL2, () => '3:30', ['b01', 'Abres', 50], ['b11', 'cinco', 5], [['b09', 'rojo']]);

// ================= PARTE 3 =================
const c01: S = ({t, w}) => { const sa = w('Samuel');
  if (t > sa - 0.3) return <Push t={t} t0={sa - 0.3} d={4} z0={1.15} z1={1.0}><Samuel t={t} expr="cry" bg="#2c2030" light="#ffcf8a" /></Push>;
  return <Push t={t} t0={L('c01').start} d={1.5} z0={1.0} z1={1.15} cy={900}><Door t={t} feet="feet" light={0.8} open={ramp(t, w('abres') - 0.2, 0.6)} /></Push>; };
const c02: S = ({t, w}) => { const es = w('estira'), te = w('techo');
  return <Push t={t} t0={L('c02').start} d={5} z0={1.0} z1={1.25} cy={800} shake={t > te - 0.1 ? 0.5 : 0}><Glitch t={t} on={t > w('ríe') - 0.1 ? 0.4 : 0}><HomeHall t={t} stretch={0.05 + 0.95 * ramp(t, es - 0.2, te - es + 0.4)} /></Glitch></Push>; };
const c03: S = ({t, w}) => { const de = w('Desconectas'), os = w('Oscuridad');
  return <Push t={t} t0={L('c03').start} d={3.8} z0={1.0} z1={1.4} cx={880} cy={1000} shake={t < de ? 0.4 : 0}><Sala t={t} elf="none" red={t < de} lights={t < de ? 1 : 0} dark={t > de ? 0.5 + 0.5 * ramp(t, os - 0.2, 0.5) : 0} /></Push>; };
const c04: S = ({t}) => (<AbsoluteFill style={{background: '#000'}}><Push t={t} t0={L('c04').start} d={2.4} z0={1.0} z1={1.12}><div style={{position: 'absolute', inset: 0, opacity: 0.22}}><Young t={t} expr="terror" bg="#000" light="#3a4a6a" /></div></Push><Bells t={t} /></AbsoluteFill>);
const c05: S = ({t, w}) => { const cu = w('cuatro');
  if (t < cu - 0.5) return <Push t={t} t0={L('c05').start} d={2} z0={1.0} z1={1.08} cy={800}><Card t={t} back hi={4} /></Push>;
  return (<><Push t={t} t0={cu - 0.5} d={5} z0={1.0} z1={1.15} cy={900}><BoxClose t={t} open={1} /></Push>
    <Rule t={t} t0={cu - 0.2} n={4} title="A SU CAJA" sub="ANTES DE LAS 4, O ALGUIEN VA EN SU LUGAR" /></>); };
const c06: S = ({t, w}) => { const ar = w('arrastra');
  return <Push t={t} t0={L('c06').start} d={4} z0={1.05} z1={1.25} cy={930} shake={t > w('agarra') ? 0.5 : 0}><Grab t={t} k={ramp(t, ar - 0.4, 2.2)} /></Push>; };
const c07: S = ({t, w}) => { const ag = w('Agarras');
  if (t < ag - 0.3) return <Push t={t} t0={L('c07').start} d={3} z0={1.0} z1={1.12}><Young t={t} expr="terror" look={0.2} bg="#0a0606" light="#ff8080" /></Push>;
  return <Push t={t} t0={ag - 0.3} d={3} z0={1.0} z1={1.2} cy={760} shake={0.5}><Glitch t={t} on={0.3}><BoxClose t={t} open={1} doll={0.85} hands={ramp(t, ag - 0.1, 0.5)} /></Glitch></Push>; };
const c08: S = ({t, w}) => { const ci = w('cierras'), si = w('Silencio'), ri = w('ríe');
  return <Push t={t} t0={L('c08').start} d={5.5} z0={1.0} z1={1.25} cy={860} shake={t > ri - 0.1 ? 0.3 : 0}>
    <BoxClose t={t} open={1 - ramp(t, ci - 0.6, 0.6)} doll={0.85 * (1 - ramp(t, w('metes') - 0.2, 0.9))} hands={t < si ? 1 - ramp(t, ci, 0.5) : 0} shake={t > ri - 0.1 ? 1 : 0} /></Push>; };
const c09: S = ({t}) => <Scare t={t} at={WT('c09', 'escogí')} />;
const c10: S = ({t, w}) => <Push t={t} t0={L('c10').start} d={3} z0={1.0} z1={1.15} cy={1050}><Glitch t={t} on={t > w('trapo') - 0.1 ? 0.25 : 0}><FeltHands t={t} kid={false} felt={ramp(t, w('rojas') - 0.3, w('trapo') - w('rojas') + 0.3)} /></Glitch></Push>;
const c11: S = ({t, w}) => { const re = w('repisa'), ca = w('cara');
  if (t > ca - 0.3) return <Push t={t} t0={ca - 0.3} d={3} z0={1.0} z1={1.12} cy={900}><Duende t={t} you open={1} bg="#4a4038" /></Push>;
  if (t > re - 0.3) return <Push t={t} t0={re - 0.3} d={ca - re} z0={1.6} z1={2.4} cx={540} cy={900}><Pan dx={-390} dy={500} bg="#8d9aa8"><Sala t={t} dawn elf="shelf" youElf box="closed" lights={0} kid /></Pan></Push>;
  return <Push t={t} t0={L('c11').start} d={4} z0={1.0} z1={1.2} cx={300} cy={1300}><Sala t={t} dawn elf="none" box="closed" lights={0} kid /></Push>; };
const c12: S = ({t, w}) => { const gr = w('gracias');
  if (t > gr - 0.3) return <Push t={t} t0={gr - 0.3} d={3} z0={1.0} z1={1.1}><Samuel t={t} expr="calm" talk={talkW(t) * 0.7} bg="#3a3038" light="#ffcf8a" /></Push>;
  return <Push t={t} t0={L('c12').start} d={4} z0={1.0} z1={1.15} cy={800}><BoxClose t={t} dawn open={1} doll={1} you /></Push>; };
const c13: S = ({t}) => <Push t={t} t0={L('c13').start} d={9} z0={1.0} z1={1.15} cy={900}><Duende t={t} you open={1} bg="#4a4038" /></Push>;
const Hud3 = mkHud(TL3, (t) => t > WT('c11', 'seis') - 0.2 ? '6:00' : t > WT('c08', 'cuatro') - 0.2 ? '4:00' : '3:50', ['c01', 'abres', 30], ['c08', 'cuatro', 0.4], [['c09', 'escogí']], ['c08', 'cuatro']);

const KEYS = ['tres', 'mañana', 'duende', 'navidad', 'repisa', 'caja', 'pasillo', 'cascabeles', 'celular', 'piso', 'mirándote', 'ojos', 'abiertos',
  'noche', 'samuel', 'tarjeta', 'uno', 'toques', 'manos', 'escoge', 'dos', 'árbol', 'apaga', 'ayer', 'abrazó', 'cuarto', 'vacía', 'ven',
  'jugando', 'sala', 'clóset', 'susurra', 'voz', 'vayas', 'yo', 'diez', 'segundos', 'temblando', 'toqué', 'habló', 'titilan', 'luces',
  'volteas', 'pregúntale', 'niño', 'dios', 'ábreme', 'miedo', 'puerta', 'perrito', 'mismo', 'trapo', 'rojo', 'llora', 'rojas', 'cuatro',
  'cinco', 'calientes', 'techo', 'ríe', 'desconectas', 'oscuridad', 'vueltas', 'última', 'lugar', 'arrastra', 'agarras',
  'cierras', 'silencio', 'escogí', 'suaves', 'seis', 'mamá', 'nuevo', 'buzo', 'cara', 'nunca', 'gracias', 'hermano', 'reglas', 'a', 'b', 'comenta'];

export const REGLAS_DUENDE: Record<number, Meta> = {
  1: {title: ['Las reglas del duende', ''], badge: 'PARTE 1', audio: 'reglas_duende_p1.m4a', tl: TL1, grain: 0.05,
    endcard: ['¿QUÉ HACES?', 'Vas a la sala', 'Abres el clóset', 'PARTE 2 HOY · SÍGUEME'],
    keys: KEYS, scenes: {a01, a02, a03, a04, a05, a06, a07, a08, a09, a10, a11, a12}, overlay: Hud1} as Meta,
  2: {title: ['Las reglas del duende', ''], badge: 'PARTE 2', audio: 'reglas_duende_p2.m4a', tl: TL2, grain: 0.05,
    endcard: ['¿QUÉ HACES?', 'Le abres al de la puerta', 'Corres a apagar el árbol', 'EL FINAL SALE HOY · SÍGUEME'],
    keys: KEYS, scenes: {b01, b02, b03, b04, b05, b06, b07, b08, b09, b10, b11}, overlay: Hud2} as Meta,
  3: {title: ['Las reglas del duende', ''], badge: 'FINAL', audio: 'reglas_duende_p3.m4a', tl: TL3, grain: 0.05,
    endcard: ['¿LO HABRÍAS AGARRADO?', 'Sí', 'No, las reglas son las reglas', 'SÍGUEME PARA MÁS REGLAS'],
    keys: KEYS, scenes: {c01, c02, c03, c04, c05, c06, c07, c08, c09, c10, c11, c12, c13}, overlay: Hud3} as Meta,
};
