// «¿Qué pasaría si cada día fueras 10 % más fuerte?» — formato QUÉ PASARÍA SI (historia con inicio, nudo, desenlace), extra 27-dic.
// Personajes 100 % propios (estilo plano): TÚ (gorra roja al revés, hoodie verde) y el RIVAL (calvo, bigote, short rojo).
import React from 'react';
import {Meta, TL, ramp, ease, Flash} from '../kit';
import {Cam} from '../info';
import {Tag} from '../deep';
import p1 from '../data/mas_fuerte_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const V: React.FC<{children: any; bg?: string}> = ({children, bg}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible', background: bg}}>{children}</svg>;
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const F = 'Montserrat', GOLD = '#ffcf3f', RED = '#e0312b', INK = '#14141a', LINE = '#14141a';
const hit = (t: number, ts: number[], k = 7) => ts.reduce((a, h) => a + (t >= h ? Math.exp(-(t - h) * k) : 0), 0);
const Shk: React.FC<{t: number; punch?: number[]; shake?: number[]; children: any}> = ({t, punch = [], shake = [], children}) => {
  const p = hit(t, punch), q = hit(t, shake, 6) * 28;
  return (<div style={{position: 'absolute', inset: 0, transform: `translate(${Math.sin(t * 91) * q}px,${Math.cos(t * 77) * q}px) scale(${1 + 0.08 * p})`, transformOrigin: '50% 50%'}}>{children}</div>); };
const Txt: React.FC<{t: number; t0: number; y: number; txt: string; fs?: number; col?: string}> = ({t, t0, y, txt, fs = 120, col = '#fff'}) => {
  const k = ease(ramp(t, t0 - 0.08, 0.18)); if (k <= 0) return null;
  return <div style={{position: 'absolute', top: y, width: 1080, textAlign: 'center', fontFamily: F, fontWeight: 900, fontSize: fs, color: col, transform: `scale(${0.6 + 0.4 * k + 0.25 * Math.exp(-(t - t0) * 6)}) rotate(${-3 + 3 * k}deg)`, opacity: k,
    WebkitTextStroke: `${Math.round(fs / 9)}px #0b0b14`, paintOrder: 'stroke fill', lineHeight: 1}}>{txt}</div>; };

// ---------- personajes (rig plano propio) ----------
type Exp = 'normal' | 'wow' | 'feliz' | 'esfuerzo' | 'miedo' | 'serio';
type Pose = 'idle' | 'guardia' | 'golpe' | 'flex' | 'victoria' | 'abre' | 'idea' | 'triste' | 'vuela';
const ARMS: Record<Pose, [number, number, number, number]> = {   // derecho: hombro, codo · izquierdo: hombro, codo (grados desde abajo, hacia afuera)
  idle: [14, 8, 14, 8], guardia: [38, 135, 38, 135], golpe: [92, 0, 38, 135], flex: [95, 95, 95, 95], victoria: [165, 10, 165, 10],
  abre: [55, 85, 55, 85], idea: [28, 150, 14, 8], triste: [8, 4, 8, 4], vuela: [150, 20, 120, 30]};
type Look = {skin: string; top: string; bottom: string; cap?: string; hair?: string; bald?: boolean; stache?: boolean; gloves?: string};
const TU: Look = {skin: '#f0b48a', top: '#2bb3a3', bottom: '#30406b', cap: RED, hair: '#2a1a12'};
const TUBOX: Look = {...TU, top: '#f0b48a', bottom: '#1d4fbf', gloves: RED};
const RIVAL: Look = {skin: '#c98a5e', top: '#c98a5e', bottom: RED, bald: true, stache: true, gloves: '#1d1d1d'};
const Cuerpo: React.FC<{t: number; x: number; y: number; s?: number; pose?: Pose; exp?: Exp; look: Look; flip?: boolean; rot?: number; mix?: number}> = ({t, x, y, s = 1, pose = 'idle', exp = 'normal', look, flip = false, rot = 0}) => {
  const [r1, r2, l1, l2] = ARMS[pose]; const br = pose === 'idle' || pose === 'triste' ? Math.sin(t * 2.4) * 3 : pose === 'guardia' ? Math.sin(t * 7) * 6 : 0;
  const arm = (side: number, a1: number, a2: number) => { const sx = side * 92, sy = -400 + br;
    const d1 = a1 * Math.PI / 180, ex = sx + side * Math.sin(d1) * 125, ey = sy + Math.cos(d1) * 125;
    const d2 = (a1 + a2) * Math.PI / 180, hx = ex + side * Math.sin(d2) * 115, hy = ey + Math.cos(d2) * 115;
    return (<g key={side}><path d={`M${sx} ${sy} L${ex} ${ey} L${hx} ${hy}`} stroke={LINE} strokeWidth={62} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${sx} ${sy} L${ex} ${ey} L${hx} ${hy}`} stroke={look.top === look.skin ? look.skin : look.top} strokeWidth={48} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {look.top !== look.skin && <path d={`M${ex} ${ey} L${hx} ${hy}`} stroke={look.skin} strokeWidth={0} />}
      {look.gloves ? <circle cx={hx} cy={hy} r={46} fill={look.gloves} stroke={LINE} strokeWidth={8} /> : <circle cx={hx} cy={hy} r={30} fill={look.skin} stroke={LINE} strokeWidth={8} />}</g>); };
  const lunge = pose === 'golpe' ? 40 : 0;
  const blink = (t % 3.3) < 0.12 && exp !== 'feliz' ? 0.12 : 1;
  const ey = exp === 'wow' || exp === 'miedo' ? 34 : exp === 'esfuerzo' ? 6 : 26, by = exp === 'wow' ? -46 : exp === 'miedo' ? -34 : exp === 'serio' ? -16 : -24;
  return (<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${(flip ? -1 : 1) * s} ${s})`}>
    {/* piernas */}
    <path d={`M-50 -190 L${-80 - lunge} -10 M50 -190 L${80 + lunge} -10`} stroke={LINE} strokeWidth={70} strokeLinecap="round" />
    <path d={`M-50 -190 L${-80 - lunge} -10 M50 -190 L${80 + lunge} -10`} stroke={look.bottom} strokeWidth={54} strokeLinecap="round" />
    <ellipse cx={-92 - lunge} cy={-4} rx={52} ry={24} fill="#222" /><ellipse cx={92 + lunge} cy={-4} rx={52} ry={24} fill="#222" />
    {/* torso */}
    <path d={`M-110 -420 Q-120 -300 -95 -170 L95 -170 Q120 -300 110 -420 Q0 -455 -110 -420 Z`} fill={look.top} stroke={LINE} strokeWidth={9} />
    {look.top === look.skin && <path d="M-50 -330 Q0 -300 50 -330 M-40 -260 L40 -260 M0 -330 L0 -200" stroke="#a86d47" strokeWidth={6} fill="none" opacity={0.7} />}
    <rect x={-100} y={-215} width={200} height={60} fill={look.bottom} stroke={LINE} strokeWidth={8} />
    {/* brazo de atrás, cabeza, brazo de adelante */}
    {arm(-1, l1, l2)}
    <g transform={`translate(0 ${-560 + br * 0.6})`}>
      <rect x={-34} y={80} width={68} height={50} fill={look.skin} stroke={LINE} strokeWidth={8} />
      <circle cx={-118} cy={10} r={26} fill={look.skin} stroke={LINE} strokeWidth={7} /><circle cx={118} cy={10} r={26} fill={look.skin} stroke={LINE} strokeWidth={7} />
      <ellipse cx={0} cy={0} rx={122} ry={130} fill={look.skin} stroke={LINE} strokeWidth={9} />
      {!look.bald && <path d="M-124 -20 Q-130 -132 0 -140 Q130 -132 124 -20 Q96 -70 0 -74 Q-96 -70 -124 -20 Z" fill={look.hair} />}
      {look.cap && <><path d="M-118 -50 Q-118 -150 0 -152 Q118 -150 118 -50 Z" fill={look.cap} stroke={LINE} strokeWidth={8} /><path d="M-118 -50 L-190 -36 Q-198 -58 -118 -78" fill="#b0221d" stroke={LINE} strokeWidth={7} /></>}
      {look.bald && <path d="M-60 -110 Q-30 -122 0 -118" stroke="#fff" strokeWidth={10} opacity={0.35} fill="none" strokeLinecap="round" />}
      {[-46, 46].map(ex => (<g key={ex}>{exp === 'feliz' ? <path d={`M${ex - 24} 0 Q${ex} -26 ${ex + 24} 0`} stroke={LINE} strokeWidth={9} fill="none" strokeLinecap="round" />
        : <><ellipse cx={ex} cy={-4} rx={26} ry={ey * blink} fill="#fff" stroke={LINE} strokeWidth={6} />{blink > 0.5 && exp !== 'esfuerzo' && <circle cx={ex + 4} cy={-2} r={exp === 'wow' ? 7 : 11} fill={LINE} />}</>}
        <path d={`M${ex - 26} ${by} L${ex + 26} ${by + (exp === 'serio' || exp === 'esfuerzo' ? (ex < 0 ? 12 : -12) : exp === 'miedo' ? (ex < 0 ? -10 : 10) : 0)}`} stroke={LINE} strokeWidth={10} strokeLinecap="round" /></g>))}
      {look.stache && <path d="M-60 48 Q-30 30 0 44 Q30 30 60 48 Q30 62 0 54 Q-30 62 -60 48 Z" fill="#2a1a12" />}
      {exp === 'normal' && <path d="M-30 64 Q0 80 30 64" stroke={LINE} strokeWidth={8} fill="none" strokeLinecap="round" />}
      {exp === 'serio' && <path d="M-30 72 L30 70" stroke={LINE} strokeWidth={8} strokeLinecap="round" />}
      {exp === 'feliz' && <path d="M-52 54 Q0 62 52 54 Q40 108 0 110 Q-40 108 -52 54 Z" fill="#5a1d1d" stroke={LINE} strokeWidth={6} />}
      {exp === 'wow' && <ellipse cx={0} cy={74} rx={20} ry={28} fill="#5a1d1d" stroke={LINE} strokeWidth={6} />}
      {exp === 'esfuerzo' && <><rect x={-44} y={58} width={88} height={30} rx={8} fill="#fff" stroke={LINE} strokeWidth={6} /><path d="M-44 73 L44 73" stroke={LINE} strokeWidth={4} />
        <path d="M110 -60 q14 26 0 38 q-14 -12 0 -38" fill="#8fd3ff" stroke={LINE} strokeWidth={4} /></>}
      {exp === 'miedo' && <><path d="M-34 74 q9 -9 17 0 q9 9 17 0 q9 -9 17 0 q9 9 17 0" stroke={LINE} strokeWidth={7} fill="none" /><path d="M112 -50 q14 26 0 38 q-14 -12 0 -38" fill="#8fd3ff" stroke={LINE} strokeWidth={4} /></>}
    </g>
    {arm(1, r1, r2)}
  </g>); };

// ---------- marcador: DÍA y FUERZA ----------
const PASOS: [string, number, number][] = [['q01', 1, 1.0], ['q02', 7, 1.95], ['q03', 30, 17.4], ['q04', 60, 304], ['q05', 100, 13781], ['q06', 101, 0.9]];
const fmt = (v: number) => v < 10 ? v.toFixed(1).replace('.', ',') : Math.round(v).toLocaleString('es-CO');
const Marcador: React.FC<{t: number}> = ({t}) => { let i = 0; PASOS.forEach((p, j) => { if (t >= L(p[0]).start - 0.4) i = j; });
  const [sc, dia, f] = PASOS[i], prev = i ? PASOS[i - 1][2] : 1, k = ease(ramp(t, L(sc).start - 0.2, 0.9)), v = prev * Math.pow(f / prev, k), down = sc === 'q06';
  const pop = 1 + 0.2 * Math.exp(-Math.max(0, t - L(sc).start + 0.2) * 5);
  return (<div style={{position: 'absolute', top: 90, left: 0, width: 1080, display: 'flex', justifyContent: 'center', gap: 24, transform: `scale(${pop})`}}>
    <div style={{background: '#fff', border: '8px solid #0b0b14', borderRadius: 26, padding: '10px 26px', fontFamily: F, fontWeight: 900, fontSize: 58, color: INK}}>DÍA {dia}</div>
    <div style={{background: down ? RED : GOLD, border: '8px solid #0b0b14', borderRadius: 26, padding: '10px 26px', fontFamily: F, fontWeight: 900, fontSize: 58, color: down ? '#fff' : INK}}>FUERZA ×{fmt(down ? 1 - 0.1 * k : v)}</div>
  </div>); };

// ---------- escenarios ----------
const Cuarto: React.FC<{t: number; sol?: number}> = ({t, sol = 1}) => (<g>
  <rect width={1080} height={1920} fill="#ffe9c9" /><rect y={1450} width={1080} height={470} fill="#c99a6b" />
  <rect x={620} y={380} width={340} height={420} fill="#9fd8ff" stroke={LINE} strokeWidth={14} /><path d="M790 380 V800 M620 590 H960" stroke={LINE} strokeWidth={10} />
  <circle cx={880} cy={470} r={60} fill={GOLD} opacity={sol} />
  <polygon points="620,420 960,420 600,1450 140,1450" fill="#fff3c4" opacity={0.35 * sol} />
  <rect x={70} y={1120} width={740} height={260} rx={30} fill="#7a4a2a" stroke={LINE} strokeWidth={10} />
  <rect x={70} y={980} width={60} height={420} rx={20} fill="#7a4a2a" stroke={LINE} strokeWidth={10} />
</g>);
const Cama: React.FC<{t: number; lift: number; exp: Exp}> = ({t, lift, exp}) => (<g>
  <rect x={110} y={1050} width={250} height={100} rx={46} fill="#fff" stroke={LINE} strokeWidth={9} />
  <g transform="translate(560 1050) rotate(-90)"><Cuerpo t={t} x={0} y={0} s={0.55} look={TU} exp={exp} /></g>
  <path d={`M335 ${1010 - lift * 120} Q560 ${950 - lift * 160} 800 1000 L800 1260 L335 1260 Z`} fill="#4a7bd8" stroke={LINE} strokeWidth={10} />
  {[0, 1, 2].map(i => <path key={i} d={`M${400 + i * 130} ${1040 - lift * 100} q30 30 0 60`} stroke="#3a62b0" strokeWidth={8} fill="none" />)}
</g>);
const Ring: React.FC<{t: number; roto?: number}> = ({t, roto = 0}) => (<g>
  <rect width={1080} height={1920} fill="#151a33" />
  {[...Array(7)].map((_, i) => <polygon key={i} points={`${150 + i * 130},0 ${110 + i * 130},0 ${300 + i * 80},1300 ${340 + i * 80},1300`} fill="#fff8d0" opacity={0.05 + 0.03 * Math.sin(t * 2 + i)} />)}
  {[...Array(40)].map((_, i) => { const x = (i % 20) * 60 + 10, y = 1520 + Math.floor(i / 20) * 110 + Math.sin(t * 6 + i) * 6; return <g key={i}><circle cx={x} cy={y} r={34} fill="#0a0a16" /><rect x={x - 42} y={y + 24} width={84} height={120} rx={30} fill="#0a0a16" /></g>; })}
  <polygon points="40,1450 1040,1450 980,1300 100,1300" fill="#d9d9e6" stroke={LINE} strokeWidth={10} />
  <rect x={40} y={1450} width={1000} height={90} fill="#2f6fdf" stroke={LINE} strokeWidth={10} />
  {roto > 0 && <path d={`M540 1300 l-60 70 l40 30 l-70 50 M560 1300 l50 60 l-30 40 l60 50`} stroke={LINE} strokeWidth={8} fill="none" opacity={roto} />}
  {[1060, 1140, 1220].map((y, i) => <path key={i} d={roto > 0.5 ? `M90 ${y} Q300 ${y + 220} 440 ${y + 260} M990 ${y} Q780 ${y + 220} 640 ${y + 260}` : `M90 ${y} Q540 ${y + 18} 990 ${y}`} stroke={i === 1 ? '#fff' : RED} strokeWidth={14} fill="none" />)}
  <rect x={70} y={1000} width={40} height={460} fill="#ddd" stroke={LINE} strokeWidth={8} /><rect x={970} y={1000} width={40} height={460} fill="#ddd" stroke={LINE} strokeWidth={8} />
</g>);
const Estrellas: React.FC<{t: number; t0: number; x: number; y: number}> = ({t, t0, x, y}) => { const k = ramp(t, t0, 0.15); if (k <= 0) return null;
  return <g>{[...Array(5)].map((_, i) => { const a = t * 4 + i * 1.256; return <text key={i} x={x + Math.cos(a) * 110} y={y + Math.sin(a) * 30} fontSize={60} textAnchor="middle" fill={GOLD} stroke={LINE} strokeWidth={4} fontFamily="DejaVu Sans">★</text>; })}</g>; };

// q01: despiertas · +10 % · abres el frasco
const s01: S = ({t, w}) => { const coc = t >= w('El') - 0.15, ab = w('abres');
  const lid = clamp01((t - ab - 0.1) / 0.9), ex: Exp = t >= ab + 0.15 ? 'wow' : 'esfuerzo';
  return (<><Shk t={t} punch={[w('diez'), ab + 0.1]} shake={[ab + 0.1]}><Cam t={t} t0={0} d={7} z0={1.12} z1={1.0} cx={540} cy={1100}><V>
    {!coc ? <><Cuarto t={t} /><Cama t={t} lift={0} exp={t > 1.6 ? 'wow' : 'normal'} /></>
      : <><rect width={1080} height={1920} fill="#d7f0e3" /><rect y={1300} width={1080} height={620} fill="#f4f0e0" /><rect x={0} y={1180} width={1080} height={140} fill="#8b5a3c" stroke={LINE} strokeWidth={10} />
        {[0, 1, 2].map(i => <rect key={i} x={80 + i * 330} y={300} width={260} height={420} rx={14} fill="#fff" stroke={LINE} strokeWidth={10} />)}
        <Cuerpo t={t} x={540} y={1800} s={1.35} pose="abre" look={TU} exp={ex} />
        <g transform={`translate(540 ${1330 + 6 * Math.sin(t * 40) * (t < ab ? 1 : 0)})`}><rect x={-70} y={-80} width={140} height={170} rx={24} fill="#ffb347" stroke={LINE} strokeWidth={9} opacity={0.95} />
          <rect x={-60} y={-20} width={120} height={60} fill="#fff" stroke={LINE} strokeWidth={5} /><text x={0} y={22} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={30} fill={INK}>MIEL</text></g>
        <g transform={`translate(${540 + lid * 320} ${1240 - 900 * lid + 1100 * lid * lid}) rotate(${lid * 900})`}><rect x={-80} y={-26} width={160} height={52} rx={12} fill="#c0392b" stroke={LINE} strokeWidth={8} /></g>
      </>}
  </V></Cam></Shk>
    <Marcador t={t} />
    <Tag t={t} t0={w('diez') - 0.1} x={540} y={300} txt="+10 % CADA MAÑANA" bg={GOLD} col={INK} fs={56} />
    {coc && <Tag t={t} t0={w('nadie') - 0.1} x={540} y={430} txt="EL FRASCO QUE NADIE PODÍA" bg="#fff" col={INK} fs={46} />}
    <Txt t={t} t0={ab + 0.12} y={760} txt="¡POP!" fs={140} col={GOLD} /></>); };
// q02: doble de fuerza · la idea · guantes
const s02: S = ({t, w}) => { const id = w('idea'), bx = w('boxear.'), gl = t >= bx - 0.1;
  return (<><Shk t={t} punch={[w('doble'), id, bx]}><Cam t={t} t0={L('q02').start - 0.4} d={5.5} z0={1.0} z1={1.08} cx={540} cy={1100}><V>
    <rect width={1080} height={1920} fill="#2b2f4a" /><rect y={1450} width={1080} height={470} fill="#3d3550" />
    <g transform="translate(760 620) rotate(4)"><rect x={-200} y={-260} width={400} height={520} fill="#f4e04d" stroke={LINE} strokeWidth={10} />
      <text x={0} y={-120} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={90} fill={RED}>BOXEO</text>
      <circle cx={-60} cy={60} r={70} fill={RED} stroke={LINE} strokeWidth={8} /><circle cx={70} cy={70} r={70} fill={RED} stroke={LINE} strokeWidth={8} />
      <text x={0} y={220} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={40} fill={INK}>INSCRIPCIONES</text></g>
    <Cuerpo t={t} x={380} y={1820} s={1.4} pose={gl ? 'guardia' : t >= id - 0.2 ? 'idea' : 'flex'} look={gl ? {...TU, gloves: RED} : TU} exp={t >= id - 0.2 ? 'feliz' : 'wow'} />
    {t >= id - 0.2 && !gl && <g transform={`translate(380 ${560 + Math.sin(t * 6) * 10})`}><circle r={70} fill={GOLD} stroke={LINE} strokeWidth={9} /><rect x={-30} y={60} width={60} height={50} fill="#888" stroke={LINE} strokeWidth={7} />
      {[...Array(8)].map((_, i) => <line key={i} x1={Math.cos(i * 0.785) * 95} y1={Math.sin(i * 0.785) * 95} x2={Math.cos(i * 0.785) * 130} y2={Math.sin(i * 0.785) * 130} stroke={GOLD} strokeWidth={10} strokeLinecap="round" />)}</g>}
  </V></Cam></Shk>
    <Marcador t={t} />
    <Tag t={t} t0={w('doble') - 0.1} x={540} y={300} txt="¡EL DOBLE DE FUERZA!" bg="#fff" col={INK} fs={56} />
    <Txt t={t} t0={bx} y={1400} txt="A BOXEAR" fs={120} col={GOLD} /></>); };
// q03: la primera pelea — un golpe y el rival sale volando
const s03: S = ({t, w}) => { const g = w('Ganas'), fly = clamp01((t - g) / 1.1);
  const rx = 720 + fly * 700, ry = 1420 - Math.sin(fly * Math.PI) * 900 + fly * 300;
  return (<><Shk t={t} punch={[w('treinta:'), g, w('sientes.')]} shake={[g, g + 0.15]}><Cam t={t} t0={L('q03').start - 0.4} d={6} z0={1.05} z1={1.0} cx={540} cy={1150}><V>
    <Ring t={t} />
    <Cuerpo t={t} x={360} y={1420} s={1.05} pose={t >= g - 0.08 && t < g + 0.6 ? 'golpe' : 'guardia'} look={TUBOX} exp={t >= w('sientes.') - 0.4 ? 'wow' : 'serio'} />
    {fly <= 0 ? <Cuerpo t={t} x={720} y={1420} s={1.15} pose="guardia" look={RIVAL} exp="serio" flip />
      : <Cuerpo t={t} x={rx} y={ry} s={1.15} pose="vuela" look={RIVAL} exp="miedo" flip rot={fly * 540} />}
    {t >= g && t < g + 0.25 && <g transform="translate(660 1030)">{[...Array(10)].map((_, i) => <line key={i} x1={0} y1={0} x2={Math.cos(i * 0.628) * 200} y2={Math.sin(i * 0.628) * 200} stroke={GOLD} strokeWidth={18} strokeLinecap="round" />)}</g>}
    <Estrellas t={t} t0={g + 0.1} x={rx} y={ry - 700} />
  </V></Cam></Shk>
    <Flash t={t} at={g} d={0.2} />
    <Marcador t={t} />
    <Txt t={t} t0={g + 0.15} y={300} txt="K.O." fs={180} col={RED} />
    <Tag t={t} t0={w('casi') - 0.1} x={540} y={540} txt="¡CASI NI LO TOCASTE!" bg="#fff" col={INK} fs={50} /></>); };
// q04: revientas el saco, rompes el ring, todos huyen
const s04: S = ({t, w}) => { const sa = w('saco,'), ri = w('ring…'), na = w('nadie'), boom = clamp01((t - sa) / 1.2), roto = ramp(t, ri, 0.2), huye = clamp01((t - na + 0.2) / 1.6);
  return (<><Shk t={t} punch={[w('sesenta:'), sa, ri]} shake={[sa, ri, ri + 0.2]}><V>
    <Ring t={t} roto={roto} />
    {t < ri - 0.1 ? (<>
      {boom <= 0 ? <g transform={`translate(700 ${700 + Math.sin(t * 3) * 6})`}><line x1={0} y1={-700} x2={0} y2={-260} stroke="#777" strokeWidth={10} /><rect x={-110} y={-260} width={220} height={560} rx={90} fill="#8b2b2b" stroke={LINE} strokeWidth={10} /></g>
        : [...Array(60)].map((_, i) => { const a = rnd(i) * Math.PI * 2, sp = 300 + rnd(i + 3) * 900; return <circle key={i} cx={700 + Math.cos(a) * sp * boom} cy={740 + Math.sin(a) * sp * boom + 900 * boom * boom} r={8 + rnd(i + 7) * 16} fill={i % 3 ? '#e8c98c' : '#8b2b2b'} opacity={1 - boom * 0.6} />; })}
      <Cuerpo t={t} x={420} y={1420} s={1.05} pose={t >= sa - 0.08 && t < sa + 0.5 ? 'golpe' : 'guardia'} look={TUBOX} exp="serio" /></>)
      : (<>
        <Cuerpo t={t} x={540} y={1420} s={1.05} pose={t >= ri - 0.05 && t < ri + 0.25 ? 'golpe' : 'triste'} look={TUBOX} exp={t >= na ? 'miedo' : 'wow'} />
        {[0, 1, 2].map(i => { const dir = i % 2 ? 1 : -1; return huye > 0 && <Cuerpo key={i} t={t + i} x={540 + dir * (220 + i * 60 + huye * 900)} y={1600 + i * 50 + Math.abs(Math.sin(t * 14 + i)) * -20} s={0.55} pose="vuela" look={RIVAL} exp="miedo" flip={dir < 0} />; })}
      </>)}
  </V></Shk>
    <Flash t={t} at={sa} col="255,220,150" d={0.25} /><Flash t={t} at={ri} d={0.25} />
    <Marcador t={t} />
    <Txt t={t} t0={sa + 0.1} y={330} txt="¡CRASH!" fs={140} col={GOLD} />
    <Tag t={t} t0={na - 0.1} x={540} y={520} txt="NADIE QUIERE PELEAR CONTIGO" bg={RED} col="#fff" fs={46} /></>); };
// q05: el cinturón sin pelear · un golpe tuyo sería un accidente
const s05: S = ({t, w}) => { const ci = w('cinturón'), ac = w('accidente.'), worry = t >= w('porque') - 0.1;
  return (<><Shk t={t} punch={[w('cien:'), ci, ac]}><Cam t={t} t0={L('q05').start - 0.4} d={5.8} z0={1.0} z1={worry ? 1.25 : 1.05} cx={540} cy={900}><V>
    <rect width={1080} height={1920} fill="#0d1022" />
    <polygon points="540,0 380,0 140,1700 940,1700" fill="#fff4c8" opacity={0.18} />
    <ellipse cx={540} cy={1500} rx={420} ry={80} fill="#fff4c8" opacity={0.25} />
    {[...Array(70)].map((_, i) => { const p = (t * 0.4 + rnd(i)) % 1; return <rect key={i} x={rnd(i + 2) * 1080 + Math.sin(t * 3 + i) * 30} y={-50 + p * 1800} width={18} height={30} fill={['#ffcf3f', '#e0312b', '#2fbf71', '#2f6fdf'][i % 4]} transform={`rotate(${t * 200 + i * 40} ${rnd(i + 2) * 1080} ${p * 1800})`} />; })}
    <Cuerpo t={t} x={540} y={1500} s={1.2} pose={worry ? 'guardia' : 'victoria'} look={TUBOX} exp={worry ? 'miedo' : 'feliz'} />
    <g transform={`translate(540 ${worry ? 1180 : 590 + Math.sin(t * 3) * 8})`}><rect x={-210} y={-45} width={420} height={90} rx={30} fill={GOLD} stroke={LINE} strokeWidth={9} />
      <ellipse cx={0} cy={0} rx={95} ry={70} fill="#f6e27a" stroke={LINE} strokeWidth={9} /><text x={0} y={18} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={46} fill={INK}>#1</text></g>
  </V></Cam></Shk>
    <Marcador t={t} />
    <Tag t={t} t0={ci - 0.1} x={540} y={300} txt="CAMPEÓN SIN PELEAR" bg={GOLD} col={INK} fs={56} />
    <Tag t={t} t0={ac - 0.15} x={540} y={430} txt="UN GOLPE = UN ACCIDENTE" bg={RED} col="#fff" fs={50} /></>); };
// q06: otra mañana… no puedes ni con la cobija · al revés
const s06: S = ({t, w}) => { const co = w('cobija:'), rv = w('revés.'), lift = Math.max(0, Math.sin(t * 5)) * 0.06 * ramp(t, w('levantar') - 0.2, 0.3);
  return (<><Shk t={t} punch={[co, rv]} shake={[rv]}><Cam t={t} t0={L('q06').start - 0.4} d={6} z0={1.0} z1={1.35} cx={280} cy={1060}><V>
    <Cuarto t={t} sol={0.5} /><Cama t={t} lift={lift} exp={t >= rv - 0.2 ? 'miedo' : t >= w('levantar') - 0.2 ? 'esfuerzo' : 'normal'} />
  </V></Cam></Shk>
    <Marcador t={t} />
    <Tag t={t} t0={co - 0.1} x={540} y={300} txt="NO PUEDES NI CON LA COBIJA" bg="#fff" col={INK} fs={48} />
    <Txt t={t} t0={rv} y={1330} txt="AL REVÉS" fs={150} col={RED} /></>); };

export const MAS_FUERTE: Record<number, Meta> = {
  1: {title: ['¿Qué pasaría si cada día fueras 10 % más fuerte?', ''], badge: '', audio: 'mas_fuerte_p1.m4a', tl: TL1, grain: 0, vignette: 0.2, noEnd: true, endcard: ['', '', '', ''], capY: 1640,
    keys: ['diez', 'ciento', 'fuerte', 'primer', 'frasco', 'siete', 'doble', 'boxear', 'treinta', 'diecisiete', 'pelea', 'golpe', 'sesenta', 'trescientas', 'saco', 'ring', 'nadie',
      'cien', 'trece', 'mil', 'cinturón', 'accidente', 'mañana', 'cobija', 'revés'],
    scenes: {q01: s01, q02: s02, q03: s03, q04: s04, q05: s05, q06: s06}} as Meta,
};
