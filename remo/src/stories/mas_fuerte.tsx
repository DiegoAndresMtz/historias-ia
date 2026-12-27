// «¿Y si cada día fueras 10 % más fuerte?» — QUÉ PASARÍA SI, estilo «explicado en caricatura» (Diego 26-dic 19:32: referencia de cabezas redondas,
// fondos pintados con mucha luz, brillos de energía, cámara que se acerca). Personajes 100 % propios: tú, el entrenador, el rival, el campeón, el árbitro, el público.
import React from 'react';
import {Meta, TL, ramp, ease, Flash} from '../kit';
import {Tag} from '../deep';
import p1 from '../data/mas_fuerte_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const c01 = (x: number) => Math.max(0, Math.min(1, x));
const F = 'Montserrat', GOLD = '#ffcf3f', RED = '#e0312b', INK = '#1a1206', OUT = '#1a1206';
const hit = (t: number, ts: number[], k = 7) => ts.reduce((a, h) => a + (t >= h ? Math.exp(-(t - h) * k) : 0), 0);

// cámara suave: acercamiento con easing + temblor de impacto
const Cam: React.FC<{t: number; a: number; b: number; z0: number; z1: number; cx: number; cy: number; x0?: number; x1?: number; punch?: number[]; shake?: number[]; children: any}> = ({t, a, b, z0, z1, cx, cy, x0 = 0, x1 = 0, punch = [], shake = [], children}) => {
  const k = ease(c01((t - a) / (b - a))), z = z0 + (z1 - z0) * k + 0.06 * hit(t, punch), q = hit(t, shake, 5) * 26, dx = x0 + (x1 - x0) * k;
  return <div style={{position: 'absolute', inset: 0, transformOrigin: `${cx}px ${cy}px`, transform: `translate(${dx + Math.sin(t * 91) * q}px,${Math.cos(t * 77) * q}px) scale(${z})`}}>{children}</div>; };
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
  <defs>
    <filter id="gl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    <filter id="bl"><feGaussianBlur stdDeviation="18" /></filter>
    <filter id="bl2"><feGaussianBlur stdDeviation="6" /></filter>
    <radialGradient id="bok"><stop offset="0" stopColor="#fff6d0" stopOpacity="0.9" /><stop offset="1" stopColor="#ffb347" stopOpacity="0" /></radialGradient>
    <radialGradient id="aura"><stop offset="0" stopColor="#fff7c2" stopOpacity="0.95" /><stop offset="0.45" stopColor="#ffc43d" stopOpacity="0.55" /><stop offset="1" stopColor="#ff8a00" stopOpacity="0" /></radialGradient>
    <radialGradient id="auraR"><stop offset="0" stopColor="#ffd0c0" stopOpacity="0.9" /><stop offset="0.5" stopColor="#ff3b2f" stopOpacity="0.5" /><stop offset="1" stopColor="#7a0000" stopOpacity="0" /></radialGradient>
  </defs>{children}</svg>;
const Grade: React.FC<{tint: string; a?: number; vig?: number}> = ({tint, a = 0.18, vig = 0.55}) => (<>
  <div style={{position: 'absolute', inset: 0, background: tint, opacity: a, mixBlendMode: 'soft-light'}} />
  <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 45%, transparent 45%, rgba(10,5,0,0.95) 100%)', opacity: vig}} /></>);
const Txt: React.FC<{t: number; t0: number; y: number; txt: string; fs?: number; col?: string}> = ({t, t0, y, txt, fs = 120, col = '#fff'}) => {
  const k = ease(c01((t - t0 + 0.08) / 0.18)); if (k <= 0) return null;
  return <div style={{position: 'absolute', top: y, width: 1080, textAlign: 'center', fontFamily: F, fontWeight: 900, fontSize: fs, color: col, transform: `scale(${0.6 + 0.4 * k + 0.25 * Math.exp(-(t - t0) * 6)})`, opacity: k,
    WebkitTextStroke: `${Math.round(fs / 9)}px #0b0b14`, paintOrder: 'stroke fill', lineHeight: 1, textShadow: `0 0 40px ${col}88`}}>{txt}</div>; };

// ---------- personajes de cabeza redonda (diseño propio) ----------
type Look = {skin: string; shirt: string; hair?: 'cap' | 'calvo' | 'canas' | 'corto'; cap?: string; beard?: boolean; stache?: boolean; band?: string; stripes?: boolean; gloves?: string; bare?: boolean; shorts?: string};
type Exp = {brow?: 'normal' | 'bravo' | 'preocupado' | 'arriba'; eyes?: 'punto' | 'grandes' | 'cerrados' | 'brillo' | 'feliz' | 'llanto'; mouth?: 'linea' | 'sonrisa' | 'abierta' | 'risa' | 'temblor' | 'grito' | 'dientes'};
type Arms = 'abajo' | 'guardia' | 'golpe' | 'arriba' | 'mano' | 'risa' | 'cuchara' | 'brazoArriba' | 'atras';
const TU: Look = {skin: '#f2b183', shirt: '#2fb3a0', hair: 'cap', cap: '#d8342a'};
const TUB: Look = {skin: '#f2b183', shirt: '#f2b183', hair: 'cap', cap: '#d8342a', gloves: '#d8342a', bare: true, shorts: '#2a5fd1'};
const COACH: Look = {skin: '#e0a27a', shirt: '#2c3f8f', hair: 'canas', stache: true};
const RIVAL: Look = {skin: '#a8714c', shirt: '#a8714c', hair: 'corto', band: '#1f9e4a', gloves: '#1f9e4a', bare: true, shorts: '#1f9e4a'};
const CHAMP: Look = {skin: '#7a4a2f', shirt: '#7a4a2f', hair: 'calvo', beard: true, gloves: '#1b1b1b', bare: true, shorts: '#e3b01c'};
const REF: Look = {skin: '#eab897', shirt: '#fff', hair: 'corto', stripes: true};
const Cabeza: React.FC<{t: number; look: Look; exp: Exp; r?: number}> = ({t, look, exp, r = 150}) => {
  const {brow = 'normal', eyes = 'punto', mouth = 'linea'} = exp; const blink = (t % 3.7) < 0.1 && eyes !== 'cerrados' && eyes !== 'feliz';
  const dark = '#00000022', id = `h${look.skin.slice(1)}`;
  const by = brow === 'arriba' ? -62 : brow === 'preocupado' ? -48 : -40;
  const ang = brow === 'bravo' ? 16 : brow === 'preocupado' ? -16 : brow === 'arriba' ? -4 : 0;
  return (<g>
    <clipPath id={id}><circle r={r} /></clipPath>
    <circle cx={-r * 0.98} cy={10} r={r * 0.2} fill={look.skin} stroke={OUT} strokeWidth={9} /><circle cx={r * 0.98} cy={10} r={r * 0.2} fill={look.skin} stroke={OUT} strokeWidth={9} />
    <circle r={r} fill={look.skin} />
    <g clipPath={`url(#${id})`}><rect x={8} y={-r} width={r} height={2 * r} fill={dark} /><circle cx={-r * 0.55} cy={-r * 0.55} r={r * 0.5} fill="#ffffff" opacity={0.12} /></g>
    {look.hair === 'cap' && <><path d={`M${-r * 0.97} -72 Q${-r * 0.98} ${-r * 1.1} 0 ${-r * 1.1} Q${r * 0.98} ${-r * 1.1} ${r * 0.97} -72 Z`} fill={look.cap} stroke={OUT} strokeWidth={10} /><path d={`M${r * 0.7} -86 L${r * 1.45} -66 Q${r * 1.5} -100 ${r * 0.75} -122`} fill={look.cap} stroke={OUT} strokeWidth={9} /></>}
    {look.hair === 'canas' && <><path d={`M${-r * 1.02} -10 Q${-r * 1.05} -90 ${-r * 0.6} -120 L${-r * 0.5} -60 Z M${r * 1.02} -10 Q${r * 1.05} -90 ${r * 0.6} -120 L${r * 0.5} -60 Z`} fill="#d8d8d8" stroke={OUT} strokeWidth={8} />
      <path d={`M${-r * 0.35} ${-r * 0.75} q20 -14 40 0 M${r * 0.0} ${-r * 0.8} q20 -14 40 0`} stroke="#00000033" strokeWidth={8} fill="none" /></>}
    {look.hair === 'corto' && <path d={`M${-r * 0.98} -30 Q${-r} ${-r * 1.05} 0 ${-r * 1.04} Q${r} ${-r * 1.05} ${r * 0.98} -30 Q${r * 0.8} -90 0 -96 Q${-r * 0.8} -90 ${-r * 0.98} -30 Z`} fill="#2a1a10" stroke={OUT} strokeWidth={8} />}
    {look.band && <rect x={-r} y={-r * 0.62} width={2 * r} height={34} fill={look.band} stroke={OUT} strokeWidth={7} />}
    {look.hair === 'calvo' && <path d={`M${-r * 0.5} ${-r * 0.78} Q${-r * 0.2} ${-r * 0.9} ${r * 0.05} ${-r * 0.86}`} stroke="#ffffff" strokeWidth={12} opacity={0.35} fill="none" strokeLinecap="round" />}
    {[-1, 1].map(sx => { const ex = sx * r * 0.36, ey = -6;
      return (<g key={sx}>
        {eyes === 'grandes' ? <><circle cx={ex} cy={ey} r={30} fill="#fff" stroke={OUT} strokeWidth={7} /><circle cx={ex} cy={ey} r={10} fill={OUT} /></>
          : eyes === 'brillo' ? <circle cx={ex} cy={ey} r={20} fill="#fffbe0" filter="url(#gl)" />
          : eyes === 'cerrados' || blink ? <path d={`M${ex - 20} ${ey} Q${ex} ${ey + 10} ${ex + 20} ${ey}`} stroke={OUT} strokeWidth={9} fill="none" strokeLinecap="round" />
          : eyes === 'feliz' ? <path d={`M${ex - 20} ${ey + 6} Q${ex} ${ey - 16} ${ex + 20} ${ey + 6}`} stroke={OUT} strokeWidth={9} fill="none" strokeLinecap="round" />
          : <><circle cx={ex} cy={ey} r={14} fill={OUT} /><circle cx={ex + 5} cy={ey - 5} r={4} fill="#fff" /></>}
        {eyes === 'llanto' && <path d={`M${ex} ${ey + 20} q-12 30 0 44 q12 -14 0 -44`} fill="#8fd3ff" />}
        <path d={`M${ex - 30} ${by} L${ex + 30} ${by}`} stroke={OUT} strokeWidth={13} strokeLinecap="round" transform={`rotate(${sx * ang} ${ex} ${by})`} />
      </g>); })}
    <path d={`M-8 18 L-14 52 L4 54`} stroke={OUT} strokeWidth={7} fill="none" strokeLinejoin="round" opacity={0.7} />
    {look.stache && <path d={`M-62 74 Q-30 52 0 68 Q30 52 62 74 Q30 88 0 80 Q-30 88 -62 74 Z`} fill="#d8d8d8" stroke={OUT} strokeWidth={6} />}
    {look.beard && <path d={`M${-r * 0.9} 30 Q${-r * 0.8} ${r * 1.05} 0 ${r * 1.08} Q${r * 0.8} ${r * 1.05} ${r * 0.9} 30 Q${r * 0.5} 60 0 64 Q${-r * 0.5} 60 ${-r * 0.9} 30 Z`} fill="#1d120b" stroke={OUT} strokeWidth={6} />}
    {mouth === 'linea' && <path d="M-30 92 L30 90" stroke={look.beard ? '#e9d2c0' : OUT} strokeWidth={9} strokeLinecap="round" />}
    {mouth === 'sonrisa' && <path d="M-40 82 Q0 112 40 82" stroke={look.beard ? '#e9d2c0' : OUT} strokeWidth={9} fill="none" strokeLinecap="round" />}
    {mouth === 'abierta' && <ellipse cx={0} cy={96} rx={26} ry={32} fill="#4a1414" stroke={OUT} strokeWidth={7} />}
    {mouth === 'risa' && <path d={`M-58 78 Q0 ${88 + Math.sin(t * 20) * 4} 58 78 Q44 ${142 + Math.sin(t * 20) * 6} 0 ${146 + Math.sin(t * 20) * 6} Q-44 ${142 + Math.sin(t * 20) * 6} -58 78 Z`} fill="#4a1414" stroke={OUT} strokeWidth={7} />}
    {mouth === 'grito' && <path d="M-50 78 Q0 66 50 78 Q46 160 0 166 Q-46 160 -50 78 Z" fill="#4a1414" stroke={OUT} strokeWidth={7} />}
    {mouth === 'temblor' && <path d="M-40 92 q10 -10 20 0 q10 10 20 0 q10 -10 20 0 q10 10 20 0" stroke={OUT} strokeWidth={8} fill="none" />}
    {mouth === 'dientes' && <><rect x={-50} y={78} width={100} height={36} rx={10} fill="#fff" stroke={OUT} strokeWidth={7} /><path d="M-50 96 L50 96 M-25 78 V114 M0 78 V114 M25 78 V114" stroke={OUT} strokeWidth={4} /></>}
    <circle r={r} fill="none" stroke={OUT} strokeWidth={11} />
  </g>); };
// cuerpo (busto) con brazos; origen en la cintura
const Pj: React.FC<{t: number; x: number; y: number; s?: number; look: Look; exp?: Exp; arms?: Arms; flip?: boolean; rot?: number; aura?: number; auraCol?: string; bob?: number}> = ({t, x, y, s = 1, look, exp = {}, arms = 'abajo', flip = false, rot = 0, aura = 0, auraCol = 'aura', bob = 1}) => {
  const br = Math.sin(t * 2.3) * 5 * bob, laugh = arms === 'risa' ? Math.sin(t * 18) * 8 : 0;
  const A: Record<Arms, [number, number, number, number, number, number, number, number]> = {   // mano izq (x,y), codo izq (x,y), mano der, codo der — relativo al cuerpo
    abajo: [-170, 20, -175, -130, 170, 20, 175, -130], guardia: [-70, -360, -190, -200, 60, -380, 190, -210], golpe: [-70, -360, -190, -200, 520, -300, 300, -280],
    arriba: [-200, -640, -210, -450, 200, -640, 210, -450], mano: [40, -230, -150, -120, 20, -260, 170, -110], risa: [-60, -40, -200, -120, 60, -40, 200, -120],
    cuchara: [-160, 20, -175, -130, 140, -330, 230, -180], brazoArriba: [-170, 20, -175, -130, 150, -700, 190, -480], atras: [-70, -360, -190, -200, 330, -160, 280, -330]};
  const [lx, ly, lex, ley, rx, ry, rex, rey] = A[arms];
  const arm = (hx: number, hy: number, ex: number, ey: number, key: string) => (<g key={key}>
    <path d={`M${hx < 0 || ex < 0 ? -120 : 120} -270 Q${ex} ${ey} ${hx} ${hy + laugh}`} stroke={OUT} strokeWidth={70} fill="none" strokeLinecap="round" />
    <path d={`M${hx < 0 || ex < 0 ? -120 : 120} -270 Q${ex} ${ey} ${hx} ${hy + laugh}`} stroke={look.bare ? look.skin : look.shirt} strokeWidth={52} fill="none" strokeLinecap="round" />
    {look.gloves ? <><circle cx={hx} cy={hy + laugh} r={58} fill={look.gloves} stroke={OUT} strokeWidth={10} /><circle cx={hx - 18} cy={hy + laugh - 18} r={14} fill="#fff" opacity={0.3} /></>
      : <circle cx={hx} cy={hy + laugh} r={36} fill={look.skin} stroke={OUT} strokeWidth={9} />}</g>);
  return (<g transform={`translate(${x} ${y + br * 0.4}) rotate(${rot}) scale(${(flip ? -1 : 1) * s} ${s})`}>
    {aura > 0 && <ellipse cx={0} cy={-330} rx={360 + 60 * aura} ry={520 + 80 * aura} fill={`url(#${auraCol})`} opacity={Math.min(1, aura) * (0.75 + 0.25 * Math.sin(t * 6))} />}
    <path d={`M-150 0 L-135 -280 Q0 -320 135 -280 L150 0 Z`} fill={look.bare ? look.skin : look.shirt} stroke={OUT} strokeWidth={11} />
    {look.stripes && [-90, -30, 30, 90].map(xx => <rect key={xx} x={xx - 14} y={-300} width={28} height={300} fill="#111" />)}
    {look.bare && <path d="M-80 -200 Q-40 -180 0 -200 Q40 -180 80 -200 M0 -195 L0 -60 M-50 -130 L50 -130 M-45 -80 L45 -80" stroke="#00000033" strokeWidth={8} fill="none" strokeLinecap="round" />}
    {look.shorts && <rect x={-152} y={-40} width={304} height={60} fill={look.shorts} stroke={OUT} strokeWidth={10} />}
    {!look.bare && !look.stripes && <path d="M-50 -300 L0 -230 L50 -300" fill="none" stroke="#00000044" strokeWidth={10} />}
    {arm(lx, ly, lex, ley, 'l')}
    <g transform={`translate(0 ${-430 + br * 0.6}) rotate(${laugh * 0.4})`}><rect x={-40} y={110} width={80} height={60} fill={look.skin} stroke={OUT} strokeWidth={9} /><Cabeza t={t} look={look} exp={exp} /></g>
    {arm(rx, ry, rex, rey, 'r')}
  </g>); };

// ---------- fondos pintados ----------
const Rayos: React.FC<{t: number; x: number; y: number; col?: string; a?: number; n?: number}> = ({t, x, y, col = '#fff1c4', a = 0.18, n = 9}) => (<g style={{mixBlendMode: 'screen'}}>
  {[...Array(n)].map((_, i) => { const an = (i / n) * 1.2 - 0.6 + Math.sin(t * 0.4 + i) * 0.03 + 1.9; return <polygon key={i} points={`${x},${y} ${x + Math.cos(an) * 2600},${y + Math.sin(an) * 2600} ${x + Math.cos(an + 0.07) * 2600},${y + Math.sin(an + 0.07) * 2600}`} fill={col} opacity={a * (0.6 + 0.4 * Math.sin(t * 0.8 + i * 2))} />; })}</g>);
const Bokeh: React.FC<{t: number; n?: number; y0?: number; y1?: number; seed?: number; a?: number}> = ({t, n = 24, y0 = 0, y1 = 1400, seed = 0, a = 0.6}) => (<g>{[...Array(n)].map((_, i) => {
  const r = 30 + rnd(i + seed) * 90; return <circle key={i} cx={rnd(i + seed + 3) * 1080 + Math.sin(t * 0.5 + i) * 20} cy={y0 + rnd(i + seed + 7) * (y1 - y0)} r={r} fill="url(#bok)" opacity={a * (0.5 + 0.5 * Math.sin(t * 1.3 + i))} />; })}</g>);
const Polvo: React.FC<{t: number; n?: number; col?: string}> = ({t, n = 40, col = '#fff3c4'}) => (<g>{[...Array(n)].map((_, i) => { const p = (t * (0.05 + rnd(i) * 0.08) + rnd(i + 2)) % 1;
  return <circle key={i} cx={rnd(i + 5) * 1080 + Math.sin(t + i) * 30} cy={1900 - p * 1900} r={2 + rnd(i + 9) * 4} fill={col} opacity={0.6 * Math.sin(p * Math.PI)} />; })}</g>);
const Chispas: React.FC<{t: number; x: number; y: number; n?: number; r?: number; col?: string}> = ({t, x, y, n = 18, r = 300, col = GOLD}) => (<g filter="url(#gl)">{[...Array(n)].map((_, i) => { const p = (t * (0.6 + rnd(i) * 0.6) + rnd(i + 1)) % 1, an = rnd(i + 4) * Math.PI * 2;
  return <circle key={i} cx={x + Math.cos(an) * r * p} cy={y + Math.sin(an) * r * p - 200 * p} r={6 * (1 - p) + 2} fill={col} />; })}</g>);
const Onda: React.FC<{t: number; t0: number; x: number; y: number; col?: string; max?: number}> = ({t, t0, x, y, col = '#fff', max = 900}) => { const k = (t - t0) / 0.6; if (k < 0 || k > 1) return null;
  return <g filter="url(#gl)"><circle cx={x} cy={y} r={max * ease(k)} fill="none" stroke={col} strokeWidth={40 * (1 - k)} opacity={1 - k} /><circle cx={x} cy={y} r={max * 0.6 * ease(k)} fill="none" stroke={GOLD} strokeWidth={24 * (1 - k)} opacity={1 - k} /></g>; };
const Cuarto: React.FC<{t: number; noche?: boolean}> = ({t, noche}) => (<g>
  <rect width={1080} height={1920} fill={noche ? '#2a2a4a' : '#e9a85c'} />
  <rect width={1080} height={1920} fill={noche ? '#141429' : '#c97a3a'} opacity={0.5} />
  <g transform="translate(560 300)"><rect x={0} y={0} width={420} height={560} fill={noche ? '#7aa0ff' : '#fff1c4'} filter="url(#bl2)" /><path d="M210 0 V560 M0 280 H420" stroke="#3a2410" strokeWidth={22} /><rect x={0} y={0} width={420} height={560} fill="none" stroke="#3a2410" strokeWidth={26} /></g>
  <Rayos t={t} x={770} y={420} col={noche ? '#b8c8ff' : '#fff1c4'} a={noche ? 0.08 : 0.2} />
  <rect x={0} y={1450} width={1080} height={470} fill={noche ? '#1c1a33' : '#6b3d1f'} />
  <Polvo t={t} n={30} />
</g>);
const Gimnasio: React.FC<{t: number}> = ({t}) => (<g>
  <rect width={1080} height={1920} fill="#7a3b22" /><rect width={1080} height={1920} fill="#2a1208" opacity={0.35} />
  {[...Array(14)].map((_, r) => [...Array(6)].map((__, c) => <rect key={`${r}-${c}`} x={(c * 190 + (r % 2) * 95) - 40} y={r * 80} width={180} height={70} rx={6} fill="#8c4a2c" opacity={0.6} />))}
  <circle cx={540} cy={120} r={60} fill="#fff4c8" filter="url(#gl)" /><Rayos t={t} x={540} y={120} a={0.14} n={11} />
  <rect x={0} y={1450} width={1080} height={470} fill="#2b2238" /><rect x={0} y={1450} width={1080} height={20} fill="#000" opacity={0.3} />
  <Bokeh t={t} n={10} y0={200} y1={900} seed={30} a={0.4} /><Polvo t={t} n={40} />
</g>);
const Estadio: React.FC<{t: number; rojo?: number; luz?: number}> = ({t, rojo = 0, luz = 1}) => (<g>
  <rect width={1080} height={1920} fill="#0d1030" /><rect width={1080} height={1920} fill="#5a0000" opacity={rojo * 0.7} />
  <Bokeh t={t} n={34} y0={500} y1={1300} seed={10} a={0.55} />
  {[...Array(3)].map((_, row) => [...Array(14)].map((__, i) => { const x = i * 80 + (row % 2) * 40 - 20, y = 1080 + row * 90 + Math.abs(Math.sin(t * (row === 0 ? 7 : 6) + i * 1.7)) * -14 * luz;
    return <g key={`${row}-${i}`} opacity={0.9}><circle cx={x} cy={y} r={30} fill="#05060f" /><rect x={x - 40} y={y + 22} width={80} height={120} rx={26} fill="#05060f" /></g>; }))}
  {[200, 540, 880].map((x, i) => <polygon key={i} points={`${x},-50 ${x - 60},-50 ${540 - 320 + i * 320},1500 ${540 - 160 + i * 320},1500`} fill="#fff7d6" opacity={0.08 * luz + 0.04 * Math.sin(t * 2 + i)} style={{mixBlendMode: 'screen'}} />)}
  <polygon points="0,1480 1080,1480 1080,1920 0,1920" fill="#d8dbe8" /><polygon points="0,1480 1080,1480 1080,1520 0,1520" fill="#b9bdd0" />
  {[1300, 1360, 1420].map((y, i) => <rect key={i} x={0} y={y} width={1080} height={14} fill={['#d8342a', '#fff', '#2a5fd1'][i]} opacity={0.9} />)}
  <Polvo t={t} n={30} col="#ffffff" />
</g>);

// marcador DÍA / FUERZA
const fmt = (v: number) => v < 10 ? v.toFixed(1).replace('.', ',') : Math.round(v).toLocaleString('es-CO');
const Marcador: React.FC<{t: number}> = ({t}) => {
  const steps: [number, number, number][] = [[0, 1, 1.0], [L('m01').start + 3.2, 7, 1.95], [L('m03').start - 0.4, 30, 17.4], [L('m04').start - 0.4, 60, 304], [L('m06').start + 1.6, 61, 335]];
  let i = 0; steps.forEach((p, j) => { if (t >= p[0]) i = j; });
  const [t0, dia, f] = steps[i], prev = i ? steps[i - 1][2] : 1, k = ease(c01((t - t0) / 0.8)), v = prev * Math.pow(f / prev, k), pop = 1 + 0.2 * Math.exp(-Math.max(0, t - t0) * 5), last = i === steps.length - 1;
  return (<div style={{position: 'absolute', top: 80, left: 0, width: 1080, display: 'flex', justifyContent: 'center', gap: 24, transform: `scale(${pop})`}}>
    <div style={{background: '#fff', border: '8px solid #0b0b14', borderRadius: 26, padding: '10px 26px', fontFamily: F, fontWeight: 900, fontSize: 56, color: INK}}>DÍA {dia}</div>
    <div style={{background: last ? RED : GOLD, border: '8px solid #0b0b14', borderRadius: 26, padding: '10px 26px', fontFamily: F, fontWeight: 900, fontSize: 56, color: last ? '#fff' : INK, boxShadow: `0 0 40px ${last ? RED : GOLD}`}}>FUERZA ×{fmt(v)}</div>
  </div>); };

// m01: despiertas con el aura · la cuchara
const s01: S = ({t, w}) => { const si = w('siete,'), cu = w('cuchara'), dob = w('doblas'), bend = ease(c01((t - dob) / 0.4)), au = ease(c01((t - w('diez') + 0.2) / 0.8));
  return (<>{t < si - 0.15 ? (<Cam t={t} a={0} b={si} z0={1.0} z1={1.22} cx={540} cy={900}><V>
      <Cuarto t={t} />
      <Pj t={t} x={540} y={1650} s={1.6} look={TU} exp={{eyes: t < 1.0 ? 'cerrados' : au > 0.3 ? 'grandes' : 'punto', brow: au > 0.3 ? 'arriba' : 'normal', mouth: au > 0.3 ? 'abierta' : 'linea'}} arms={au > 0.5 ? 'arriba' : 'abajo'} aura={au * 1.2} />
      <Chispas t={t} x={540} y={1100} n={au > 0 ? 24 : 0} r={420} />
    </V></Cam>)
    : (<Cam t={t} a={si - 0.15} b={L('m01').end + 0.3} z0={1.05} z1={1.25} cx={620} cy={900} punch={[dob + 0.1]}><V>
      <Cuarto t={t} />
      <Pj t={t} x={460} y={1700} s={1.7} look={TU} exp={{eyes: t > dob + 0.15 ? 'grandes' : 'punto', brow: t > dob + 0.15 ? 'arriba' : 'normal', mouth: t > dob + 0.15 ? 'abierta' : 'sonrisa'}} arms="cuchara" aura={0.4} />
      <g transform={`translate(${460 + 140 * 1.7} ${1700 - 330 * 1.7})`}>
        <rect x={-14} y={-10} width={28} height={190} rx={10} fill="#d9dde8" stroke={OUT} strokeWidth={7} />
        <g transform={`translate(0 -10) rotate(${-120 * bend})`}><rect x={-14} y={-150} width={28} height={150} rx={10} fill="#d9dde8" stroke={OUT} strokeWidth={7} /><ellipse cx={0} cy={-190} rx={42} ry={58} fill="#e8ebf3" stroke={OUT} strokeWidth={8} /><ellipse cx={-10} cy={-200} rx={12} ry={22} fill="#fff" /></g>
        {bend > 0 && bend < 1 && <Chispas t={t} x={0} y={0} n={10} r={120} col="#fff" />}
      </g>
    </V></Cam>)}
    <Grade tint="#ffb347" a={0.3} />
    <Marcador t={t} />
    <Tag t={t} t0={w('diez') - 0.1} x={540} y={290} txt="+10 % CADA MAÑANA" bg={GOLD} col={INK} fs={56} />
    <Txt t={t} t0={cu + 0.2} y={1240} txt="¡SIN QUERER!" fs={110} col={GOLD} /></>); };
// m02: el entrenador se ríe · revientas el saco
const s02: S = ({t, w}) => { const ri = w('ríe…'), b = w('revientas') + 0.12, boom = c01((t - b) / 1.4), a0 = L('m02').start - 0.4;
  return (<>{t < ri + 0.5 ? (<Cam t={t} a={a0} b={ri + 0.5} z0={1.0} z1={1.18} cx={330} cy={950}><V>
      <Gimnasio t={t} />
      <Pj t={t} x={330} y={1700} s={1.55} look={COACH} exp={t > ri - 0.3 ? {eyes: 'llanto', brow: 'arriba', mouth: 'risa'} : {eyes: 'punto', brow: 'normal', mouth: 'sonrisa'}} arms={t > ri - 0.3 ? 'risa' : 'abajo'} />
      <Pj t={t} x={830} y={1760} s={1.1} look={TUB} exp={{brow: 'preocupado', mouth: 'linea'}} arms="guardia" />
    </V></Cam>)
    : (<Cam t={t} a={ri + 0.5} b={L('m02').end + 0.3} z0={1.0} z1={1.08} cx={640} cy={1000} punch={[b]} shake={[b, b + 0.2]}><V>
      <Gimnasio t={t} />
      <g transform={`translate(760 ${540 + (t < b ? Math.sin(t * 2) * 6 : 0)})`} opacity={t < b ? 1 : 0}>
        <line x1={0} y1={-600} x2={0} y2={-100} stroke="#888" strokeWidth={14} /><rect x={-140} y={-100} width={280} height={700} rx={120} fill="#9b1f1a" stroke={OUT} strokeWidth={12} /><rect x={-140} y={150} width={280} height={60} fill="#1a1a1a" /></g>
      {t >= b && [...Array(70)].map((_, i) => { const an = rnd(i) * Math.PI * 2, sp = 300 + rnd(i + 3) * 1100; return <circle key={i} cx={760 + Math.cos(an) * sp * boom} cy={800 + Math.sin(an) * sp * boom * 0.8 + 900 * boom * boom} r={10 + rnd(i + 7) * 20} fill={i % 4 ? '#f0d39a' : '#9b1f1a'} stroke={OUT} strokeWidth={3} opacity={1 - boom * 0.5} />; })}
      <Onda t={t} t0={b} x={700} y={800} />
      <Pj t={t} x={380} y={1740} s={1.3} look={TUB} exp={{brow: 'bravo', mouth: t > b + 0.4 ? 'sonrisa' : 'dientes'}} arms={t >= b - 0.12 && t < b + 0.45 ? 'golpe' : 'guardia'} aura={0.6} />
      {t >= b && <g transform="translate(160 1180) scale(0.55)"><Pj t={t} x={0} y={0} look={COACH} exp={{eyes: 'grandes', brow: 'arriba', mouth: 'grito'}} arms="arriba" /></g>}
    </V></Cam>)}
    <Grade tint="#ff9a3c" a={0.25} />
    <Flash t={t} at={b} col="255,230,170" d={0.25} />
    <Marcador t={t} />
    <Tag t={t} t0={ri - 0.1} x={540} y={290} txt="EL ENTRENADOR SE RÍE…" bg="#fff" col={INK} fs={52} />
    <Txt t={t} t0={b} y={1200} txt="¡BOOM!" fs={170} col={GOLD} /></>); };
// m03: K.O. en un segundo
const s03: S = ({t, w}) => { const g = w('Ganas') + 0.05, fl = c01((t - g) / 1.3), a0 = L('m03').start - 0.4;
  return (<><Cam t={t} a={a0} b={L('m03').end + 0.3} z0={1.12} z1={1.0} cx={540} cy={1200} punch={[w('treinta:'), g]} shake={[g, g + 0.15]}><V>
    <Estadio t={t} luz={t > g ? 1.6 : 1} />
    <Pj t={t} x={360} y={1640} s={1.0} look={TUB} exp={{brow: 'bravo', mouth: t > g + 0.5 ? 'sonrisa' : 'linea'}} arms={t >= g - 0.12 && t < g + 0.5 ? 'golpe' : 'guardia'} aura={1.0} />
    {t < g ? <Pj t={t} x={760} y={1640} s={1.0} look={RIVAL} exp={{brow: 'bravo', mouth: 'dientes'}} arms="guardia" flip />
      : <g opacity={1 - fl * 0.3}><Pj t={t} x={760 + fl * 520} y={1640 - Math.sin(fl * Math.PI) * 1100 - fl * 300} s={1.0 - fl * 0.65} look={RIVAL} exp={{eyes: 'cerrados', brow: 'preocupado', mouth: 'grito'}} arms="arriba" flip rot={fl * 720} />
        {fl < 0.9 && <path d={`M700 1300 Q${760 + fl * 300} ${1100 - fl * 600} ${760 + fl * 520} ${1640 - Math.sin(fl * Math.PI) * 1100 - fl * 300 - 300}`} stroke="#fff" strokeWidth={30 * (1 - fl)} fill="none" opacity={0.5} filter="url(#gl)" />}</g>}
    <Onda t={t} t0={g} x={640} y={1200} />
    <Chispas t={t} x={640} y={1200} n={t > g && t < g + 1.2 ? 26 : 0} r={500} />
  </V></Cam>
    <Grade tint="#3c6bff" a={0.2} />
    <Flash t={t} at={g} d={0.2} />
    <Marcador t={t} />
    <Txt t={t} t0={g + 0.1} y={300} txt="K.O." fs={210} col={RED} />
    <Tag t={t} t0={w('segundo.') - 0.1} x={540} y={540} txt="EN UN SEGUNDO" bg="#fff" col={INK} fs={56} /></>); };
// m04: el campeón · la campana · si le pegas, lo matas
const s04: S = ({t, w}) => { const ca = w('campana…'), en = w('entiendes'), pe = w('pegas,'), a0 = L('m04').start - 0.4, rojo = ease(c01((t - en) / 0.8));
  return (<>{t < en - 0.1 ? (<Cam t={t} a={a0} b={en} z0={1.0} z1={1.15} cx={540} cy={1000} punch={[w('campeón.'), ca]}><V>
      <Estadio t={t} />
      <circle cx={540} cy={700} r={420} fill="url(#aura)" opacity={0.55} />
      <Pj t={t} x={540} y={1720} s={1.55} look={CHAMP} exp={{brow: 'bravo', mouth: 'sonrisa'}} arms="abajo" />
      <g transform="translate(540 1440)"><rect x={-240} y={-50} width={480} height={100} rx={34} fill={GOLD} stroke={OUT} strokeWidth={10} /><ellipse cx={0} cy={0} rx={100} ry={74} fill="#ffe680" stroke={OUT} strokeWidth={10} /><text x={0} y={18} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={48} fill={INK}>#1</text></g>
    </V></Cam>)
    : (<Cam t={t} a={en - 0.1} b={L('m04').end + 0.3} z0={1.25} z1={1.75} cx={540} cy={820} punch={[pe, w('matas.')]}><V>
      <Estadio t={t} rojo={rojo} luz={0.6} />
      <Pj t={t} x={540} y={1700} s={1.6} look={TUB} exp={{eyes: 'grandes', brow: 'preocupado', mouth: 'temblor'}} arms="abajo" aura={0.8} auraCol="auraR" />
    </V></Cam>)}
    <Grade tint={t > en ? '#ff0000' : '#ffb347'} a={t > en ? 0.35 : 0.2} vig={0.7} />
    <Marcador t={t} />
    <Tag t={t} t0={w('campeón.') - 0.1} x={540} y={290} txt="EL CAMPEÓN" bg={GOLD} col={INK} fs={56} />
    {t < en && <Txt t={t} t0={ca} y={1220} txt="¡DING DING!" fs={110} col="#fff" />}
    <Txt t={t} t0={pe} y={1180} txt="SI LE PEGAS…" fs={96} col="#fff" />
    <Txt t={t} t0={w('matas.')} y={1310} txt="LO MATAS" fs={150} col={RED} /></>); };
// m05: bajas los brazos · su mejor golpe · se rompe la mano
const s05: S = ({t, w}) => { const ba = w('bajas'), la = w('lanza'), go = w('golpe…') + 0.25, ma = w('mano'), a0 = L('m05').start - 0.4;
  const champArms: Arms = t < la ? 'guardia' : t < go - 0.12 ? 'atras' : t < ma - 0.05 ? 'golpe' : 'mano';
  return (<><Cam t={t} a={a0} b={L('m05').end + 0.3} z0={1.0} z1={1.12} cx={540} cy={1100} punch={[ba, go, ma]} shake={[go, ma, ma + 0.2]}><V>
    <Estadio t={t} luz={0.9} />
    <Pj t={t} x={350} y={1640} s={1.0} look={TUB} exp={{brow: 'normal', eyes: t > go - 0.05 && t < go + 0.15 ? 'cerrados' : 'punto', mouth: 'linea'}} arms={t > ba ? 'abajo' : 'guardia'} aura={t > go ? 1.3 : 0.7} />
    <Pj t={t} x={t >= ma ? 820 + Math.sin(t * 12) * 20 : 760} y={1640 - (t >= ma ? Math.abs(Math.sin(t * 9)) * 40 : 0)} s={1.25} look={CHAMP} flip
      exp={t >= ma ? {eyes: 'llanto', brow: 'preocupado', mouth: 'grito'} : t >= la ? {brow: 'bravo', mouth: 'dientes'} : {brow: 'bravo', mouth: 'sonrisa'}} arms={champArms} />
    {t >= la && t < go && [...Array(6)].map((_, i) => <line key={i} x1={900 + i * 20} y1={1100 + i * 40} x2={1080} y2={1100 + i * 40} stroke="#fff" strokeWidth={8} opacity={0.5} />)}
    <Onda t={t} t0={go} x={420} y={1150} />
    {t >= ma && <g transform={`translate(700 1200)`} filter="url(#gl)">{[...Array(5)].map((_, i) => { const an = t * 4 + i * 1.256; return <text key={i} x={Math.cos(an) * 120} y={-260 + Math.sin(an) * 34} fontSize={64} textAnchor="middle" fill={GOLD} fontFamily="DejaVu Sans">★</text>; })}</g>}
  </V></Cam>
    <Grade tint="#ffb347" a={0.2} />
    <Flash t={t} at={go} d={0.2} /><Flash t={t} at={ma} col="255,220,120" d={0.25} />
    <Marcador t={t} />
    <Tag t={t} t0={ba - 0.1} x={540} y={290} txt="BAJAS LOS BRAZOS" bg="#fff" col={INK} fs={56} />
    <Txt t={t} t0={ma} y={1180} txt="¡CRACK!" fs={170} col={GOLD} />
    <Tag t={t} t0={ma + 0.4} x={540} y={1390} txt="SE ROMPIÓ LA MANO" bg={RED} col="#fff" fs={52} /></>); };
// m06: campeón sin tirar un golpe · y mañana…
const s06: S = ({t, w}) => { const mn = w('mañana…') - 0.15, di = w('diez'), a0 = L('m06').start - 0.4;
  return (<>{t < mn ? (<Cam t={t} a={a0} b={mn} z0={1.0} z1={1.1} cx={540} cy={1000} punch={[w('Ganas')]}><V>
      <Estadio t={t} luz={1.8} />
      <circle cx={430} cy={760} r={520} fill="url(#aura)" opacity={0.6} />
      {[...Array(80)].map((_, i) => { const p = (t * 0.35 + rnd(i)) % 1, x = rnd(i + 2) * 1080 + Math.sin(t * 3 + i) * 30, y = -60 + p * 1900; return <rect key={i} x={x} y={y} width={22} height={34} fill={['#ffcf3f', '#e0312b', '#2fbf71', '#2f6fdf', '#fff'][i % 5]} transform={`rotate(${t * 220 + i * 40} ${x} ${y})`} />; })}
      <Pj t={t} x={850} y={1700} s={0.8} look={CHAMP} exp={{eyes: 'llanto', brow: 'preocupado', mouth: 'temblor'}} arms="mano" flip bob={0.3} />
      <Pj t={t} x={660} y={1660} s={0.95} look={REF} exp={{brow: 'arriba', mouth: 'abierta'}} arms="arriba" />
      <Pj t={t} x={380} y={1660} s={1.15} look={TUB} exp={{eyes: 'feliz', brow: 'arriba', mouth: 'risa'}} arms="brazoArriba" aura={1.2} />
    </V></Cam>)
    : (<Cam t={t} a={mn} b={TL1.END} z0={1.0} z1={1.6} cx={540} cy={900}><V>
      <Cuarto t={t} noche />
      <Pj t={t} x={540} y={1700} s={1.6} look={TU} exp={{eyes: t > di - 0.2 ? 'brillo' : 'punto', brow: 'bravo', mouth: t > di ? 'sonrisa' : 'linea'}} arms="abajo" aura={0.6 + 1.4 * ease(c01((t - di + 0.3) / 1.0))} />
      <Chispas t={t} x={540} y={1100} n={30} r={500} />
    </V></Cam>)}
    <Grade tint={t < mn ? '#ffcf3f' : '#3c4bff'} a={0.25} vig={t < mn ? 0.5 : 0.75} />
    <Marcador t={t} />
    {t < mn && <><Txt t={t} t0={w('Ganas')} y={300} txt="¡CAMPEÓN!" fs={140} col={GOLD} /><Tag t={t} t0={w('tirar') - 0.1} x={540} y={470} txt="SIN TIRAR UN SOLO GOLPE" bg="#fff" col={INK} fs={50} /></>}
    {t >= mn && <Tag t={t} t0={mn + 0.1} x={540} y={290} txt="Y MAÑANA…" bg="#fff" col={INK} fs={56} />}
    <Txt t={t} t0={di} y={1250} txt="+10 %" fs={190} col={RED} /></>); };

export const MAS_FUERTE: Record<number, Meta> = {
  1: {title: ['¿Y si cada día fueras 10 % más fuerte?', ''], badge: '', audio: 'mas_fuerte_p1.m4a', tl: TL1, grain: 0, vignette: 0.1, noEnd: true, endcard: ['', '', '', ''], capY: 1640,
    keys: ['diez', 'ciento', 'fuerte', 'siete', 'cuchara', 'boxear', 'entrenador', 'ríe', 'revientas', 'saco', 'golpe', 'treinta', 'diecisiete', 'pelea', 'segundo', 'sesenta',
      'campeón', 'campana', 'pegas', 'matas', 'brazos', 'mejor', 'mano', 'cara', 'ganas', 'solo', 'mañana'],
    scenes: {m01: s01, m02: s02, m03: s03, m04: s04, m05: s05, m06: s06}} as Meta,
};
