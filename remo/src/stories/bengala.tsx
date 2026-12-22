// «¿A cuántos grados quema una chispita de Navidad?» — PREGUNTA GANCHO (24-dic). Guion en stories/bengala/. Kit nuevo: src/bengala.tsx.
import React from 'react';
import {Meta, TL, ramp, ease} from '../kit';
import {Cam, Banner} from '../info';
import {Tag} from '../deep';
import {OUT, Barrio, Simon, ManoChispa, Chispa, Termometro, Grados, Olla, Horno, Lata, Mapa, Miron, lerp} from '../bengala';
import p1 from '../data/bengala_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>{children}</svg>;

// cuadro 0 y bucle: Simón con la chispita prendida en la mano, en el barrio con alumbrados
const Escena0: React.FC<{t: number; mouth?: 'o' | 'smile' | 'flat'; z?: number; cx?: number; cy?: number}> = ({t, mouth = 'o', z = 1, cx = 700, cy = 900}) => (
  <div style={{position: 'absolute', inset: 0, transformOrigin: `${cx}px ${cy}px`, transform: `scale(${z})`}}><V><Barrio t={t} />
    <Simon t={t} x={400} y={1200} s={0.9} glow={1} mouth={mouth} look={0.7} />
    <ManoChispa t={t} x={650} y={1300} s={1} L={470} cs={1.45} /></V></div>);
const s01: S = ({t, w}) => (<><Escena0 t={t} z={lerp(1, 1.05, t / 3.6)} />
  <Banner t={t} t0={-1} big="¿A CUÁNTOS GRADOS" small="QUEMA UNA CHISPITA?" y={130} col="#e8282e" fs={68} />
  <Tag t={t} t0={w('número') - 0.15} x={540} y={420} txt="DI UN NÚMERO" bg="#ffd23a" col={OUT} fs={62} /></>);

// escalera de temperaturas: el termómetro gigante (izquierda) y lo que se calienta (derecha)
const BG: React.FC = () => (<><rect x={-200} y={-200} width={1480} height={2320} fill="#1a1238" /><ellipse cx={680} cy={900} rx={520} ry={620} fill="#3a2470" opacity={0.45} />
  {[...Array(10)].map((_, i) => <path key={i} d={`M${-100 + i * 140} -200 L${-300 + i * 140} 2200`} stroke="#22184a" strokeWidth={30} />)}</>);
const M100: [number, string][] = [[100, 'AGUA']], M250: [number, string][] = [[100, 'AGUA'], [250, 'HORNO']], M660: [number, string][] = [[100, 'AGUA'], [250, 'HORNO'], [660, 'LATA']];
const Escala: React.FC<{t: number; v: number; marks: [number, string][]; burst?: number; children: any}> = ({t, v, marks, burst = 0, children}) => (<V><BG />{children}
  <Termometro t={t} x={150} v={v} marks={marks} burst={burst} />
  <Grados v={v} x={720} y={330} col={v >= 1000 ? '#ffd23a' : '#fff'} /></V>);
const s02: S = ({t, w}) => { const v = lerp(20, 100, (t - w('hierve')) / (w('cien') + 0.3 - w('hierve')));
  return (<><Escala t={t} v={v} marks={M100}><Olla t={t} x={720} y={930} s={0.95} boil={ramp(t, w('hierve') - 0.2, 0.5)} /></Escala>
    <Tag t={t} t0={w('cien') + 0.2} x={720} y={1240} txt="AGUA: 100 °C" bg="#4aa8e0" col="#fff" fs={60} /></>); };
const s03: S = ({t, w}) => { const v = lerp(100, 250, (t - w('doscientos')) / (w('cincuenta') + 0.3 - w('doscientos')));
  return (<><Escala t={t} v={v} marks={M250}><Horno t={t} x={720} y={900} s={0.9} glow={lerp(0.3, 1, (t - w('horno')) / 1.6)} /></Escala>
    <Tag t={t} t0={w('cincuenta') + 0.25} x={720} y={1240} txt="HORNO: 250 °C" bg="#ff7a1a" col="#fff" fs={60} /></>); };
const s04: S = ({t, w}) => { const v = lerp(250, 660, (t - w('seiscientos')) / (w('sesenta') + 0.35 - w('seiscientos')));
  return (<><Escala t={t} v={v} marks={M660}><Lata t={t} x={720} y={920} s={1.0} melt={(t - w('derrite')) / 1.7} fire={ramp(t, L('b04').start - 0.5, 0.3)} /></Escala>
    <Tag t={t} t0={w('sesenta') + 0.25} x={720} y={1240} txt="ALUMINIO: 660 °C" bg="#d6dbe6" col={OUT} fs={58} /></>); };
// la chispita: el termómetro se pasa y revienta por arriba
const s05: S = ({t, w}) => { const a = w('mil') - 0.15, b = w('grados') + 0.15; const v = lerp(660, 1100, (t - a) / (b - a)); const br = clamp01((t - b) / 0.7);
  return (<><Cam t={t} t0={b} d={0.25} z0={1.04} z1={1} cx={540} cy={800} shake={t > b && t < b + 0.4 ? 0.8 : 0}>
    <Escala t={t} v={v} marks={M660} burst={t > b ? Math.max(0.01, br) : 0}><Chispa t={t} x={720} y={850} s={lerp(0.6, 1.25, (t - L('b05').start + 0.4) / 1.2)} k={1} /></Escala></Cam>
    <Tag t={t} t0={b + 0.05} x={720} y={1240} txt="CHISPITA: ≈ 1.100 °C" bg="#ffd23a" col={OUT} fs={58} /></>); };
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

// Colombia: 572 puntos de fuego, 188 en amarillo (niños)
const s06: S = ({t, w}) => { const a = w('quinientos') - 0.2, b = w('quemados'); const n = lerp(0, 572, (t - a) / (b - a)); const k0 = w('ciento') - 0.1, k1 = w('niños') + 0.2; const kids = lerp(0, 188, (t - k0) / (k1 - k0));
  return (<><V><rect x={-200} y={-200} width={1480} height={2320} fill="#130d2c" />{[...Array(26)].map((_, i) => <circle key={i} cx={(i * 397) % 1080} cy={(i * 613) % 1400} r={3} fill="#fff" opacity={0.3} />)}
    <Mapa t={t} n={n} kids={kids} />
    <text x={540} y={1395} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={34} fill="#cfc6ff">INS · DEL 1 AL 17 DE DICIEMBRE</text></V>
    <Tag t={t} t0={a} x={540} y={130} txt={`${Math.round(n)} QUEMADOS`} bg="#ff5a2a" col="#fff" fs={78} />
    {t > k0 - 0.1 && <Tag t={t} t0={k0 - 0.1} x={540} y={270} txt={`${Math.round(kids)} SON NIÑOS`} bg="#ffd23a" col={OUT} fs={70} />}</>); };

// uno de cada tres solo estaba mirando
const s07: S = ({t, w}) => { const h = ramp(t, w('tres') - 0.1, 0.3); const lit = ramp(t, w('mirando') - 0.1, 0.25);
  return (<><Cam t={t} t0={w('tres')} d={2.6} z0={1} z1={1.12} cx={820} cy={1050}><V><Barrio t={t} dim={0.35} />
    <g opacity={1 - 0.5 * h}><Miron t={t} x={210} y={1440} s={1.3} /><Miron t={t + 2} x={520} y={1440} s={1.3} hat={false} /></g>
    <Miron t={t + 4} x={830} y={1440} s={1.3} kid hat lit={Math.max(h * 0.6, lit)} />
    {lit > 0 && <Chispa t={t} x={700} y={640} s={0.6} k={lit} />}
    {[0, 1, 2].map(i => <g key={i} opacity={ramp(t, w('uno') + i * 0.12, 0.2) * (i === 2 ? 1 : 1 - 0.6 * h)}><circle cx={210 + i * 310} cy={i === 2 ? 720 : 560} r={52} fill={i === 2 ? '#ffd23a' : '#fff'} stroke={OUT} strokeWidth={9} />
      <text x={210 + i * 310} y={(i === 2 ? 720 : 560) + 22} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={60} fill={OUT}>{i + 1}</text></g>)}</V></Cam>
    <Tag t={t} t0={w('tres') - 0.1} x={540} y={130} txt="1 DE CADA 3" bg="#ffd23a" col={OUT} fs={68} />
    {t < w('solo') - 0.1 ? <Tag t={t} t0={w('prendiendo') - 0.2} x={540} y={290} txt="NO LA ESTABA PRENDIENDO" bg="#fff" col={OUT} fs={54} />
      : <Tag t={t} t0={w('solo') - 0.1} x={540} y={290} txt="SOLO ESTABA MIRANDO" bg="#ff5a2a" col="#fff" fs={60} />}</>); };

// esta noche, mira bien quién la tiene en la mano → vuelve al cuadro 0
const s08: S = ({t, w}) => { const s0 = L('b08').start - 0.4, q = w('¿Cuántos') - 0.1;
  if (t >= q) return (<><Escena0 t={t} mouth="o" z={lerp(1, 1.05, (t - q) / 3.6)} />
    <Banner t={t} t0={q} big="¿CUÁNTOS GRADOS" small="DIJISTE TÚ?" y={130} col="#e8282e" fs={68} /></>);
  return (<><Escena0 t={t} mouth="smile" z={lerp(1, 1.22, ease((t - s0) / 2.8))} cx={720} cy={1050} />
    <Tag t={t} t0={s0 + 0.2} x={540} y={130} txt="ESTA NOCHE, MIRA BIEN" bg="#fff" col={OUT} fs={66} />
    <Tag t={t} t0={w('quién') - 0.1} x={540} y={270} txt="QUIÉN LA TIENE EN LA MANO" bg="#ffd23a" col={OUT} fs={58} /></>); };

export const BENGALA: Record<number, Meta> = {
  1: {title: ['¿A cuántos grados quema una chispita?', ''], badge: '', audio: 'bengala_p1.m4a', tl: TL1, grain: 0, vignette: 0.25, noEnd: true, noCut: true, endcard: ['', '', '', ''], capY: 1450,
    keys: ['cuántos', 'grados', 'chispita', 'número', 'agua', 'cien', 'horno', 'doscientos', 'cincuenta', 'aluminio', 'lata', 'derrite', 'seiscientos', 'sesenta', 'mil', 'quinientos', 'setenta', 'dos', 'quemados', 'colombia', 'ciento', 'ochenta', 'ocho', 'niños', 'tres', 'mirando', 'noche', 'mano', 'tú'],
    scenes: {b01: s01, b02: s02, b03: s03, b04: s04, b05: s05, b06: s06, b07: s07, b08: s08}} as Meta,
};
