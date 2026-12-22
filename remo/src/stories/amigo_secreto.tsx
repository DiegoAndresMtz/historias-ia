// «Nadie me sacó en el amigo secreto» — TERROR CORTO (24-dic, Nochebuena). Guion en stories/amigo_secreto/. Kit nuevo: src/chat.tsx.
// Formato: CHAT DE GRUPO familiar (app inventada). El cuadro 0 y el final son la misma foto: Sara de espaldas mirando este chat,
// tomada desde donde está el que mira; en el borde izquierdo de la foto, unos dedos larguísimos (casi negros al principio).
import React from 'react';
import {Meta, TL, ramp, ease, clamp} from '../kit';
import {Banner} from '../info';
import {Tag} from '../deep';
import {V, Chat, Item, FotoEspalda, Puerta, Nota, Llavero, Polaroid, lerp, F, INK} from '../chat';
import p1 from '../data/amigo_secreto_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const wd = (sc: string, tok: string) => { const l = L(sc); const n = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zñ0-9]/g, '');
  const x = l.words.find(v => n(v[0]) === n(tok)); return x ? x[1] : l.start; };

const UNK = '+57 3·· ··· ····';
const T_FOTO = wd('a07', 'foto');                      // llega la foto
const T_CAP0 = wd('a08', '«Te') - 0.05, T_CAP1 = wd('a08', 'mirando') + 0.35;
const T_TU = wd('a08', '¿Tú') - 0.1;                    // vuelve al encuadre del cuadro 0
const capK = (t: number) => (t < T_FOTO - 1 ? 1 : clamp((t - T_CAP0) / (T_CAP1 - T_CAP0)));
const foto = (t: number, dedos: number, luz: number, t0 = T_FOTO): Item => ({t0, kind: 'photo', who: UNK, col: '#6a7476', avatar: 'none', photo: <FotoEspalda t={t} dedos={dedos} luz={luz} />, h: 840,
  cap: 'Te estoy mirando', capK: capK(t)});
const viejos = (t0: number): Item[] => [
  {t0, kind: 'in', who: 'Tío Hernán', col: '#2f7d5b', text: '¡Ya tengo el regalo de mi amigo secreto!'},
  {t0, kind: 'in', who: 'Vale', col: '#7b4bc7', text: '¡Faltan 3 días!'},
];
const pregunta = (t0: number): Item[] => [{t0, kind: 'me', text: '¿Quién me sacó a mí?'}];
const mama = (t0: number): Item => ({t0, kind: 'in', who: 'Mamá', col: '#c2416b', avatar: 'mama', text: 'Mija, éramos 8. A usted se nos olvidó meterla en los papelitos, qué pena'});
const hoy = (a: number, b: number): Item[] => [{t0: a, kind: 'sys', text: 'HOY · 24 DE DICIEMBRE'}, {t0: b, kind: 'sys', text: `${UNK} se unió con el enlace`}];

// el chat como está «ahora»: igual en el cuadro 0 y en el final
const Ahora: React.FC<{t: number; dedos: number; luz?: number}> = ({t, dedos, luz = 0}) =>
  <Chat t={t} items={[...hoy(-1, -1), foto(t, dedos, luz, -1)]} sub="9 participantes" hora="11:58 p. m." />;

// cuadro 0: la foto de espaldas en el chat + letrero grande
const a01: S = ({t, w}) => { const pero = w('Pero') - 0.1;
  return (<><Ahora t={t} dedos={0.22} />
    <Banner t={t} t0={-1} big="NADIE ME SACÓ" small={t < pero ? 'EN EL AMIGO SECRETO…' : '…PERO ME LLEGAN REGALOS'} y={1430} col="#d8242d" fs={100} /></>); };

// DÍA 1: el bombón en la puerta y la tarjeta
const a02: S = ({t, w}) => { const s0 = L('a02').start - 0.4, b = w('bombón') - 0.15, n = w('nota') - 0.2;
  const z = 1 + 0.12 * ease((t - s0) / 3);
  return (<><div style={{position: 'absolute', inset: 0, transformOrigin: '540px 1500px', transform: `scale(${z})`}}><V><Puerta t={t} bombon={ease((t - b) / 0.25)} /></V></div>
    {t > n && <div style={{position: 'absolute', inset: 0, background: `rgba(0,0,0,${0.55 * ramp(t, n, 0.25)})`}} />}
    {t > n && <div style={{opacity: ramp(t, n, 0.2), transform: `scale(${0.85 + 0.15 * ramp(t, n, 0.25)})`, position: 'absolute', inset: 0}}><Nota k={(t - w('«Te') + 0.05) / 0.8} y={800} /></div>}
    <Tag t={t} t0={s0 + 0.1} x={540} y={170} txt="DÍA 1" bg="#fff" col={INK} fs={76} /></>); };

// DÍA 2: las llaves que perdió en marzo
const a03: S = ({t, w}) => { const s0 = L('a03').start - 0.4, d = w('llaves') - 0.15; const k = ease((t - d) / 0.3);
  return (<><V><rect x={-100} y={-100} width={1280} height={2120} fill="#3b2f3f" /><rect x={-100} y={1240} width={1280} height={780} fill="#5b4b52" />
    <ellipse cx={540} cy={1250} rx={380} ry={60} fill="#000" opacity={0.3 * k} />
    <ellipse cx={540} cy={500} rx={600} ry={420} fill="#ffd9a0" opacity={0.1} />
    {t > d - 0.3 && <Llavero t={t - d} x={540} y={lerp(-200, 760, k)} s={1.25} swing={t > d + 0.3 ? 9 : 0} />}</V>
    <Tag t={t} t0={s0 + 0.1} x={540} y={170} txt="DÍA 2" bg="#fff" col={INK} fs={76} />
    <Tag t={t} t0={w('marzo') - 0.1} x={540} y={300} txt="PERDIDAS DESDE MARZO" bg="#d8242d" col="#fff" fs={58} /></>); };

// DÍA 3: la foto impresa de ella dormida, tomada desde la ventana (zoom a la mano en el vidrio)
const a04: S = ({t, w}) => { const s0 = L('a04').start - 0.4, f = w('foto') - 0.25, v = w('ventana') - 0.25; const k = ease((t - f) / 0.35);
  const z = 1 + 1.15 * ease((t - v) / 0.9); const cx = 700, cy = 660;
  return (<><V><rect x={-100} y={-100} width={1280} height={2120} fill="#3b2f3f" /><rect x={-100} y={1240} width={1280} height={780} fill="#5b4b52" /></V>
    <div style={{position: 'absolute', inset: 0, transformOrigin: `${cx}px ${cy}px`, transform: `scale(${z})`}}>
      {t > f - 0.05 && <Polaroid t={t} x={540} y={lerp(2300, 900, k)} s={1.15} rot={lerp(-14, -3, k)} mano={0.16 + 0.6 * ramp(t, v + 0.3, 0.6)} />}</div>
    <Tag t={t} t0={s0 + 0.1} x={540} y={170} txt="DÍA 3" bg="#fff" col={INK} fs={76} /></>); };

// el chat de antes: pregunta en el grupo y contesta la mamá
const a05: S = ({t, w}) => { const s0 = L('a05').start - 0.4, q = w('grupo') - 0.25, ty = w('Mi') - 0.25, m = w('«Mija,') - 0.2;
  const txt = '¿Quién me sacó a mí?'; const tk = clamp((t - s0 - 0.15) / (q - s0 - 0.25));
  const items: Item[] = [...viejos(-1), ...pregunta(q), ...(t < m ? [{t0: ty, kind: 'typing', avatar: 'mama'} as Item] : []), mama(m)];
  return <Chat t={t} items={items} sub={t > ty && t < m ? 'Mamá está escribiendo…' : '8 participantes'} hora="11:41 p. m." compose={t < q ? txt.slice(0, Math.round(txt.length * tk)) : ''} />; };

// hoy, 24: entra un número nuevo; 8 → 9 participantes
const a06: S = ({t, w}) => { const a = w('veinticuatro') - 0.1, j = w('número') - 0.1; const hot = t > j ? Math.exp(-(t - j) * 1.2) : 0;
  return <Chat t={t} items={[...viejos(-1), ...pregunta(-1), mama(-1), ...hoy(a, j)]} sub={t > j ? '9 participantes' : '8 participantes'} hot={hot} hora="11:57 p. m." />; };

// llega la foto: soy yo, ahora, desde atrás → zoom al borde izquierdo: los dedos
const a07: S = ({t, w}) => { const s0 = L('a07').start - 0.4, at = w('atrás') - 0.15, soy = w('Soy') - 0.1;
  const items: Item[] = [...viejos(-1), ...pregunta(-1), mama(-1), ...hoy(-1, -1), ...(t < T_FOTO ? [{t0: s0 + 0.15, kind: 'typing', avatar: 'none'} as Item] : []), foto(t, 0.22 + 0.78 * ramp(t, at, 0.5), ramp(t, at, 0.6))];
  const z1 = 1 + 0.35 * ease((t - soy) / 1.2), z2 = 1 + 1.0 * ease((t - at) / 0.8); const z = z1 * z2;
  const cx = lerp(490, 250, ramp(t, at, 0.8)), cy = lerp(960, 1120, ramp(t, at, 0.8));
  return (<div style={{position: 'absolute', inset: 0, transformOrigin: `${cx}px ${cy}px`, transform: `scale(${z}) translate(${Math.sin(t * 31) * 2 * ramp(t, at, 0.3)}px,0)`}}>
    <Chat t={t} items={items} sub={t < T_FOTO ? `${UNK} está escribiendo…` : '9 participantes'} hora="11:58 p. m." /></div>); };

// «abajo dice: te estoy mirando» y vuelve al encuadre del cuadro 0
const a08: S = ({t}) => { const back = ease((t - T_TU) / 0.35); const z = lerp(1.6, 1, back);
  return (<><div style={{position: 'absolute', inset: 0, transformOrigin: '330px 1250px', transform: `scale(${z})`}}><Ahora t={t} dedos={lerp(0.85, 0.22, back)} luz={lerp(0.6, 0, back)} /></div>
    <Banner t={t} t0={T_TU} big="¿TÚ VOLTEARÍAS?" small="" y={1430} col="#d8242d" fs={100} /></>); };

export const AMIGO_SECRETO: Record<number, Meta> = {
  1: {title: ['Nadie me sacó en el amigo secreto', ''], badge: '', audio: 'amigo_secreto_p1.m4a', tl: TL1, grain: 0.06, vignette: 0.25, noEnd: true, endcard: ['', '', '', ''], capY: (t: number) => (t < L('a02').start - 0.4 ? 4000 : 1450),
    keys: ['amigo', 'secreto', 'nadie', 'sacó', 'regalo', 'bombón', 'puerta', 'nota', 'mirando', 'llaves', 'marzo', 'foto', 'dormida', 'ventana', 'mamá', 'ocho', 'olvidó', 'grupo', 'veinticuatro', 'número', 'nuevo', 'yo', 'ahora', 'atrás', 'voltearías'],
    scenes: {a01, a02, a03, a04, a05, a06, a07, a08}} as Meta,
};
void F;
