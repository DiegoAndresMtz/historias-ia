// «3 cosas de Avengers: Doomsday que casi nadie sabe» — DATOS CURIOSOS de tendencia (26-dic), cuenta regresiva 3→1 con gancho abierto.
// SIN personajes, logos, pósters ni escenas de la película: cine visto por detrás, contadores, gráficas y boletas propias.
import React from 'react';
import {Meta, TL, ramp, ease} from '../kit';
import {Cam, Banner} from '../info';
import {Tag} from '../deep';
import p1 from '../data/doomsday_record_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const V: React.FC<{children: any; bg?: string}> = ({children, bg}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible', background: bg}}>{children}</svg>;
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const F = 'Montserrat';
const NAVY = '#0d1530', GOLD = '#ffcf3f', RED = '#e0312b', GREEN = '#2fbf71', INK = '#14141a';
const fmt = (n: number) => Math.round(n).toLocaleString('es-CO');

// sala de cine vista por detrás: filas de cabezas, la pantalla encendida (sin imagen) y el haz del proyector
const Sala: React.FC<{t: number; glow?: number; full?: number}> = ({t, glow = 1, full = 1}) => (<g>
  <rect width={1080} height={1920} fill="#07091a" />
  <rect x={90} y={250} width={900} height={500} rx={10} fill="#cfe3ff" opacity={0.55 + 0.35 * glow + 0.1 * Math.sin(t * 7)} />
  <rect x={90} y={250} width={900} height={500} rx={10} fill="none" stroke="#1d2340" strokeWidth={14} />
  <polygon points="540,1900 120,260 960,260" fill="#cfe3ff" opacity={0.07 * glow} />
  {[...Array(30)].map((_, i) => <circle key={i} cx={540 + (rnd(i) - 0.5) * 700 * rnd(i + 2)} cy={600 + rnd(i + 5) * 1100} r={2 + rnd(i) * 3} fill="#fff" opacity={0.15 * glow} />)}
  {[0, 1, 2, 3, 4].map(r => { const y = 1000 + r * 190, n = 6 + r, w = 860 + r * 120;
    return (<g key={r}>
      <rect x={540 - w / 2 - 40} y={y + 60} width={w + 80} height={200} fill="#1a1030" />
      {[...Array(n)].map((_, c) => { const x = 540 - w / 2 + (c + 0.5) * (w / n), s = 0.9 + r * 0.16, empty = rnd(r * 10 + c) > full;
        return empty ? <rect key={c} x={x - 50 * s} y={y + 10} width={100 * s} height={120 * s} rx={18} fill="#3a1f4a" /> : (<g key={c} transform={`translate(${x},${y + Math.sin(t * 3 + c + r) * 1.5}) scale(${s})`}>
          <path d="M-62 140 Q-60 60 0 55 Q60 60 62 140 Z" fill="#0a0712" />
          <ellipse cx={0} cy={18} rx={34} ry={40} fill="#0a0712" />
          {rnd(r * 7 + c) > 0.8 && <path d="M30 60 L58 20 L78 30 L56 70 Z" fill="#f4f0e0" />}
        </g>); })}
    </g>); })}
</g>);
// contador grande
const Cifra: React.FC<{v: number; y: number; pre?: string; post?: string; fs?: number; col?: string}> = ({v, y, pre = '', post = '', fs = 120, col = GOLD}) => (
  <div style={{position: 'absolute', top: y, width: 1080, textAlign: 'center', fontFamily: F, fontWeight: 900, fontSize: fs, color: col, WebkitTextStroke: '12px #0b0b14', paintOrder: 'stroke fill', letterSpacing: -2}}>{pre}{fmt(v)}{post}</div>);
// billete
const Billete: React.FC<{x: number; y: number; r?: number; s?: number}> = ({x, y, r = 0, s = 1}) => (<g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
  <rect x={-90} y={-42} width={180} height={84} rx={8} fill="#7fc98f" stroke="#1f5a33" strokeWidth={5} />
  <circle cx={0} cy={0} r={26} fill="#a9e0b4" stroke="#1f5a33" strokeWidth={4} />
  <text x={0} y={11} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={30} fill="#1f5a33">$</text>
  <text x={-70} y={-18} fontFamily={F} fontWeight={900} fontSize={18} fill="#1f5a33">100</text>
</g>);
// boleta de cine propia
const Boleta: React.FC<{t: number; stamp: number}> = ({t, stamp}) => (<g transform={`translate(540 980) rotate(${-6 + Math.sin(t * 1.5) * 1.5})`}>
  <path d="M-360 -170 L360 -170 L360 -50 Q320 0 360 50 L360 170 L-360 170 L-360 50 Q-320 0 -360 -50 Z" fill="#fff6dc" stroke={INK} strokeWidth={8} />
  <line x1={200} y1={-160} x2={200} y2={160} stroke={INK} strokeWidth={5} strokeDasharray="14 12" />
  <text x={-320} y={-95} fontFamily={F} fontWeight={900} fontSize={40} fill={INK}>ADMITE 1</text>
  <text x={-320} y={-25} fontFamily={F} fontWeight={800} fontSize={34} fill="#6a5a3a">SALA 3 · FILA F · SILLA 12</text>
  <text x={-320} y={40} fontFamily={F} fontWeight={800} fontSize={34} fill="#6a5a3a">ESTRENO · DIC 2026</text>
  <text x={280} y={20} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={60} fill={INK} transform="rotate(-90 280 0)">N.º 0001</text>
  {stamp > 0 && <g transform={`rotate(-14) scale(${1 + 0.6 * (1 - stamp)})`} opacity={stamp}>
    <rect x={-250} y={-80} width={440} height={150} rx={18} fill="none" stroke={RED} strokeWidth={14} />
    <text x={-30} y={30} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={96} fill={RED}>RÉCORD</text></g>}
</g>);

// número de la cuenta regresiva
const Num: React.FC<{t: number; t0: number; n: number}> = ({t, t0, n}) => { const k = ease(ramp(t, t0 - 0.1, 0.35));
  return k > 0 ? (<div style={{position: 'absolute', top: 170, left: 0, width: 1080, display: 'flex', justifyContent: 'center', transform: `scale(${0.4 + 0.6 * k})`, opacity: k}}>
    <div style={{width: 230, height: 230, borderRadius: 120, background: GOLD, border: '12px solid #0b0b14', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F, fontWeight: 900, fontSize: 150, color: INK}}>{n}</div></div>) : null; };
const Tacha: React.FC<{k: number; x: number; y: number; w: number}> = ({k, x, y, w}) => k <= 0 ? null : <line x1={x} y1={y} x2={x + w * k} y2={y - 20 * k} stroke={RED} strokeWidth={16} strokeLinecap="round" />;

// 0: la sala llena por detrás; el gancho abierto («la última empezó hace casi veinte años»)
const s01: S = ({t, w}) => (<><Cam t={t} t0={0} d={6} z0={1.12} z1={1.0} cx={540} cy={900}><V><Sala t={t} /></V></Cam>
  <Banner t={t} t0={-1} big="3 COSAS QUE CASI NADIE SABE" y={140} col={GOLD} fs={56} />
  <Tag t={t} t0={w('Avengers:') - 0.1} x={540} y={470} txt="AVENGERS: DOOMSDAY" bg={NAVY} col="#fff" fs={64} />
  <Tag t={t} t0={w('veinte') - 0.15} x={540} y={900} txt="LA ÚLTIMA: HACE ~20 AÑOS" bg={RED} col="#fff" fs={56} /></>);
// #3: el guion con el título viejo, tachado, y el nuevo escrito encima
const s02: S = ({t, w}) => { const k = ease(ramp(t, w('cambiaron') - 0.1, 0.5)), n = ease(ramp(t, w('entera.') - 0.1, 0.4));
  return (<><V bg="#14110c"><rect width={1080} height={1920} fill="#14110c" />
    <g transform={`translate(540 1060) rotate(${-3 + Math.sin(t) * 0.8})`}>
      <rect x={-380} y={-500} width={760} height={1000} fill="#f6f1e2" stroke={INK} strokeWidth={8} />
      {[...Array(12)].map((_, i) => <rect key={i} x={-300} y={-30 + i * 44} width={600 - (i % 4) * 90} height={14} rx={7} fill="#cfc6ad" />)}
      <text x={0} y={-380} textAnchor="middle" fontFamily="Courier New, monospace" fontWeight={900} fontSize={40} fill="#6a5a3a">GUION · BORRADOR 1</text>
      <text x={0} y={-270} textAnchor="middle" fontFamily="Courier New, monospace" fontWeight={900} fontSize={56} fill={INK}>«LA DINASTÍA</text>
      <text x={0} y={-205} textAnchor="middle" fontFamily="Courier New, monospace" fontWeight={900} fontSize={56} fill={INK}>DE KANG»</text>
      <Tacha k={k} x={-300} y={-240} w={600} />
      {n > 0 && <text x={0} y={-150} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={70} fill={RED} opacity={n} transform="rotate(-6 0 -150)">DOOMSDAY</text>}
    </g></V>
    <Num t={t} t0={w('tres:')} n={3} />
    <Tag t={t} t0={w('llamar') - 0.1} x={540} y={470} txt="NO SE IBA A LLAMAR ASÍ" bg="#fff" col={INK} fs={54} /></>); };
// #2: calendario (mayo tachado → 18 de diciembre, mismo día que Dune) y la plata subiendo
const s03: S = ({t, w}) => { const sc = 0.62; const k = ease(ramp(t, w('diciembre,') - 0.1, 0.5)), m = ease(ramp(t, w('mil') - 0.3, 0.9)), cal = 1 - ramp(t, w('aun') - 0.1, 0.4);
  return (<><V bg="#0e1a12"><rect width={1080} height={1920} fill="#0e1a12" />
    <g opacity={cal}>
      {[['MAYO', 1, 600], ['DICIEMBRE', 18, 1250]].map(([mes, d, y], i) => (<g key={i} transform={`translate(540 ${(y as number) + 100}) scale(${sc})`} opacity={i === 1 ? k : 1}>
        <rect x={-300} y={-260} width={600} height={520} rx={30} fill="#f4f0e0" stroke={INK} strokeWidth={8} />
        <rect x={-300} y={-260} width={600} height={130} rx={30} fill={i ? GREEN : '#8a8fa8'} />
        <text x={0} y={-170} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={60} fill="#fff">{mes as string}</text>
        <text x={0} y={140} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={230} fill={INK}>{d as number}</text>
        {i === 0 && <Tacha k={k} x={-260} y={100} w={520} />}</g>))}
      <path d={`M540 ${1000} L540 ${1110}`} stroke={GOLD} strokeWidth={18} strokeLinecap="round" opacity={k} /><path d="M490 1070 L540 1120 L590 1070" fill="none" stroke={GOLD} strokeWidth={18} strokeLinecap="round" opacity={k} />
    </g>
    {m > 0 && [...Array(Math.floor(m * 60))].map((_, i) => <Billete key={i} x={140 + (i % 6) * 160 + (rnd(i) - 0.5) * 30} y={1760 - Math.floor(i / 6) * 70} r={(rnd(i + 3) - 0.5) * 16} s={0.95} />)}
  </V>
    <Num t={t} t0={w('dos:')} n={2} />
    {cal > 0.05 && <Tag t={t} t0={w('Dune…') - 0.2} x={540} y={470} txt="EL MISMO DÍA QUE DUNE" bg="#fff" col={INK} fs={52} />}
    {m > 0 && <><Cifra v={975000000 * m} y={560} pre="US$ " fs={100} /><Tag t={t} t0={w('tres') - 0.1} x={540} y={740} txt="EN 3 DÍAS" bg={GOLD} col={INK} fs={60} /></>}</>); };
// #1: el camerino — mismo actor; la placa de la puerta pasa de HÉROE a VILLANO
const s04: S = ({t, w}) => { const k = ease(ramp(t, w('villano') - 0.1, 0.4)), yrs = ramp(t, w('durante') - 0.1, 0.8);
  return (<><V bg="#120d1c"><rect width={1080} height={1920} fill="#120d1c" />
    <rect x={240} y={560} width={600} height={880} rx={18} fill="#3b2a52" stroke={INK} strokeWidth={10} />
    <rect x={290} y={610} width={500} height={780} rx={10} fill="none" stroke="#2a1d3d" strokeWidth={8} />
    <circle cx={780} cy={1000} r={22} fill={GOLD} stroke={INK} strokeWidth={5} />
    <path d="M540 700 l26 54 59 8 -43 41 10 58 -52 -28 -52 28 10 -58 -43 -41 59 -8z" fill={GOLD} stroke={INK} strokeWidth={6} />
    <text x={540} y={960} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={40} fill="#cbb8e6">CAMERINO</text>
    <g transform="translate(540 1180)"><rect x={-230} y={-60} width={460} height={120} rx={14} fill={k > 0.5 ? RED : '#2f6fdf'} stroke={INK} strokeWidth={6} />
      <text x={0} y={22} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={68} fill="#fff" transform={`scale(1 ${Math.abs(1 - 2 * k) + 0.02})`}>{k > 0.5 ? 'VILLANO' : 'HÉROE'}</text></g>
  </V>
    <Num t={t} t0={w('uno:')} n={1} />
    <Tag t={t} t0={w('actor') - 0.1} x={540} y={470} txt="EL MISMO ACTOR" bg="#fff" col={INK} fs={60} />
    {yrs > 0 && <div style={{position: 'absolute', top: 1470, width: 1080, textAlign: 'center', fontFamily: F, fontWeight: 900, fontSize: 110, color: '#fff', WebkitTextStroke: '12px #0b0b14', paintOrder: 'stroke fill'}}>{`2008 → ${Math.round(2008 + 11 * ease(yrs))}`}</div>}</>); };
// la cita de Favreau en texto (sin foto): ya hablaban de ese villano antes de Iron Man
const s05: S = ({t, w}) => { const a = ease(ramp(t, w('contó') - 0.1, 0.4)), b = ease(ramp(t, w('antes') - 0.1, 0.4));
  return (<><V bg="#0d1530"><rect width={1080} height={1920} fill="#0d1530" />
    <g opacity={a} transform={`translate(540 ${960 - 40 * (1 - a)})`}>
      <rect x={-420} y={-300} width={840} height={600} rx={36} fill="#f4f0e0" stroke={INK} strokeWidth={8} />
      <text x={0} y={-170} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={44} fill="#b08a1e">LO CONTÓ EN 2023:</text>
      {['ya habían hablado', 'con el actor', 'de ese villano…'].map((l, i) => <text key={i} x={0} y={-40 + i * 80} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={54} fill={INK}>{l}</text>)}
      <text x={0} y={230} textAnchor="middle" fontFamily={F} fontWeight={700} fontSize={38} fill="#6a5a3a">Jon Favreau, director de Iron Man</text>
    </g></V>
    <Tag t={t} t0={w('director,') - 0.2} x={540} y={420} txt="EL DIRECTOR LO CONTÓ" bg="#fff" col={INK} fs={56} />
    {b > 0 && <Tag t={t} t0={w('antes') - 0.1} x={540} y={1430} txt="ANTES DE GRABAR IRON MAN" bg={RED} col="#fff" fs={52} />}</>); };
// cierre: línea de tiempo 2008 → 2026 que se llena y la sala que se enciende — «su turno»
const s06: S = ({t, w}) => { const k = ease(ramp(t, L('c06').start, w('turno.') - L('c06').start)), on = ramp(t, w('turno.') - 0.1, 0.3);
  return (<><Cam t={t} t0={L('c06').start} d={4.5} z0={1.0} z1={1.08} cx={540} cy={900}><V><Sala t={t} glow={0.3 + 0.7 * on} />
    <rect width={1080} height={1920} fill="#000" opacity={0.5 * (1 - on)} />
    <g transform="translate(0 820)"><rect x={140} y={-22} width={800} height={44} rx={22} fill="#1d2340" stroke="#fff" strokeWidth={4} />
      <rect x={140} y={-22} width={800 * k} height={44} rx={22} fill={GOLD} />
      <text x={140} y={-50} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={44} fill="#fff">2008</text>
      <text x={940} y={-50} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={44} fill={GOLD}>2026</text></g>
  </V></Cam>
    <Tag t={t} t0={w('veinte') - 0.15} x={540} y={420} txt="CASI 20 AÑOS ESPERANDO" bg="#fff" col={INK} fs={56} />
    <Tag t={t} t0={w('turno.') - 0.1} x={540} y={1000} txt="SU TURNO" bg={RED} col="#fff" fs={100} /></>); };

export const DOOMSDAY_RECORD: Record<number, Meta> = {
  1: {title: ['3 cosas de Avengers: Doomsday que casi nadie sabe', ''], badge: '', audio: 'doomsday_record_p1.m4a', tl: TL1, grain: 0, vignette: 0.25, noEnd: true, endcard: ['', '', '', ''], capY: 1640,
    keys: ['avengers', 'doomsday', 'nadie', 'veinte', 'años', 'tres', 'dinastía', 'kang', 'cambiaron', 'dos', 'mayo', 'diciembre', 'dune', 'mil', 'millones', 'uno',
      'villano', 'actor', 'iron', 'man', 'once', 'favreau', 'director', 'turno'],
    scenes: {c01: s01, c02: s02, c03: s03, c04: s04, c05: s05, c06: s06}} as Meta,
};
