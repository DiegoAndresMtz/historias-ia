// «Tienes 3 segundos: ¿lanzas o no?» — DATOS DE MIEDO como JUEGO (28-dic, tendencia «doomsday»). Guion en stories/boton_rojo/.
// Tú tienes el botón desde el cuadro 0; cuenta #3 → #1 de falsas alarmas reales; el #1 es la misma pantalla del principio (bucle).
// Paleta nueva: fósforo verde de monitor viejo + rojo de alerta sobre carbón; aurora violeta y verde; azul petróleo bajo el agua; ámbar del búnker.
// Personas reales: solo siluetas genéricas (de espaldas o a contraluz), sin parecido.
import React from 'react';
import {Meta, TL, ramp, ease, clamp} from '../kit';
import {Cam, Banner} from '../info';
import {Tag} from '../deep';
import p1 from '../data/boton_rojo_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const V: React.FC<{children: any; bg?: string}> = ({children, bg}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible', background: bg}}>{children}</svg>;
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const F = 'Montserrat', MONO = 'Courier New', OUT = '#0c0d0a', GRN = '#6dff8a', RED = '#ff3b30', AMB = '#ffb347';
const blink = (t: number, hz = 2.5) => (Math.sin(t * Math.PI * 2 * hz) > -0.2 ? 1 : 0.25);

// ---------- piezas ----------
// monitor de fósforo verde: horizonte curvo, n trayectorias de misiles que suben (k = avance), alerta roja
const Pantalla: React.FC<{t: number; x?: number; y?: number; s?: number; n?: number; k?: number; year?: string; alert?: boolean}> = ({t, x = 90, y = 260, s = 1, n = 5, k = 1, year = '', alert = true}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-30} y={-30} width={960} height={800} rx={60} fill="#2b2f28" stroke={OUT} strokeWidth={8} />
    <rect x={0} y={0} width={900} height={740} rx={44} fill="#06110a" />
    <clipPath id="crt"><rect x={0} y={0} width={900} height={740} rx={44} /></clipPath>
    <g clipPath="url(#crt)">
      {[...Array(10)].map((_, i) => <line key={'h' + i} x1={0} y1={i * 80} x2={900} y2={i * 80} stroke={GRN} strokeOpacity={0.12} strokeWidth={2} />)}
      {[...Array(12)].map((_, i) => <line key={'v' + i} x1={i * 80} y1={0} x2={i * 80} y2={740} stroke={GRN} strokeOpacity={0.12} strokeWidth={2} />)}
      <path d="M-100 700 Q450 430 1000 700" stroke={GRN} strokeWidth={5} fill="none" opacity={0.8} />
      <path d="M-100 740 Q450 470 1000 740 L1000 800 L-100 800 Z" fill={GRN} opacity={0.08} />
      {[...Array(n)].map((_, i) => { const x0 = 90 + i * 40, x1 = 560 + i * 60, top = 230 + i * 18, kk = clamp(k * 1.25 - i * 0.06);
        const px = x0 + (x1 - x0) * kk, py = 640 - i * 6 - (640 - top) * Math.sin(Math.PI * kk) * 1.0;
        return (<g key={i}>
          <path d={`M${x0} ${640 - i * 6} Q${(x0 + x1) / 2} ${top - 150} ${x1} ${600 - i * 10}`} stroke={GRN} strokeWidth={3} strokeDasharray="10 12" fill="none" opacity={0.35} />
          <circle cx={px} cy={py} r={13} fill={RED} opacity={blink(t + i * 0.1, 3)} />
          <circle cx={px} cy={py} r={28} fill="none" stroke={RED} strokeWidth={3} opacity={0.5 * blink(t + i * 0.1, 3)} />
        </g>); })}
      <text x={40} y={86} fontFamily={MONO} fontWeight={700} fontSize={44} fill={GRN}>{`SISTEMA DE ALERTA${year ? ' · ' + year : ''}`}</text>
      {alert && <g opacity={blink(t, 2)}>
        <rect x={40} y={110} width={820} height={90} fill={RED} />
        <text x={450} y={172} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={54} fill="#fff">LANZAMIENTO DETECTADO</text>
      </g>}
      <text x={40} y={268} fontFamily={MONO} fontWeight={700} fontSize={50} fill={GRN}>{`MISILES: ${n}`}</text>
      {[...Array(40)].map((_, i) => <rect key={'l' + i} x={0} y={i * 19} width={900} height={4} fill="#000" opacity={0.25} />)}
      <rect x={0} y={((t * 300) % 900) - 100} width={900} height={70} fill={GRN} opacity={0.04} />
    </g>
    <rect x={0} y={0} width={900} height={740} rx={44} fill="none" stroke="#000" strokeWidth={10} opacity={0.6} />
  </g>);

// botón rojo con tapa de acrílico levantada; press = lo hunden; finger = dedo encima
const Boton: React.FC<{t: number; x?: number; y?: number; s?: number; press?: number; finger?: number}> = ({t, x = 540, y = 1330, s = 1, press = 0, finger = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-330} y={-120} width={660} height={260} rx={30} fill="#3a3d34" stroke={OUT} strokeWidth={8} />
    {[...Array(12)].map((_, i) => <path key={i} d={`M${-320 + i * 56} 140 l40 -40 l28 0 l-40 40 Z`} fill={i % 2 ? '#ffd23a' : '#1b1b1b'} />)}
    <ellipse cx={0} cy={20} rx={170} ry={70} fill="#1b1d18" />
    <ellipse cx={0} cy={6 + press * 18} rx={140} ry={56} fill="#8a0d0d" />
    <ellipse cx={0} cy={-10 + press * 18} rx={140} ry={56} fill={RED} stroke={OUT} strokeWidth={6} />
    <ellipse cx={-40} cy={-30 + press * 18} rx={50} ry={16} fill="#fff" opacity={0.35} />
    {/* tapa levantada */}
    <path d="M-170 -10 L-190 -230 L190 -230 L170 -10" fill="#cfefff" opacity={0.22} stroke="#e8f8ff" strokeWidth={5} />
    <text x={0} y={-150} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={46} fill="#fff" opacity={0.85}>LANZAR</text>
    {finger > 0 && <g transform={`translate(${60} ${-330 + finger * 250 + press * 18})`}>
      <path d="M-40 0 Q-46 -120 -20 -260 L40 -260 Q60 -120 40 0 Q0 30 -40 0 Z" fill="#d79b72" stroke={OUT} strokeWidth={6} />
      <path d="M-26 -10 Q0 8 26 -10" stroke="#a86a48" strokeWidth={4} fill="none" />
      <path d="M-70 -260 L90 -260 L110 -420 L-90 -420 Z" fill="#4a5a3a" stroke={OUT} strokeWidth={6} />
    </g>}
  </g>);

const Cuenta: React.FC<{t: number; t0: number; t1: number; x?: number; y?: number}> = ({t, t0, t1, x = 900, y = 330}) => {
  const k = clamp((t - t0) / (t1 - t0)); const n = Math.max(0, 3 - Math.floor(k * 3.0001));
  const pop = 1 + 0.25 * Math.max(0, 1 - ((t - t0) % ((t1 - t0) / 3)) / 0.25);
  return (<div style={{position: 'absolute', left: x - 95, top: y - 95, width: 190, height: 190, borderRadius: 95, background: n === 0 ? RED : '#111', border: `10px solid ${RED}`,
    display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${pop})`, boxShadow: '0 10px 0 #000'}}>
    <span style={{fontFamily: F, fontWeight: 900, fontSize: 120, color: '#fff'}}>{n}</span></div>);
};
const Chip: React.FC<{t: number; t0: number; txt: string; y?: number; bg?: string; fs?: number}> = ({t, t0, txt, y = 24, bg = RED, fs = 40}) => {
  const a = ramp(t, t0, 0.2); if (a <= 0) return null;
  return <div style={{position: 'absolute', top: y, width: 1080, textAlign: 'center', opacity: a}}>
    <span style={{display: 'inline-block', background: bg, color: '#fff', fontFamily: F, fontWeight: 900, fontSize: fs, padding: '4px 26px', borderRadius: 14, border: '5px solid #0c0d0a'}}>{txt}</span></div>;
};
const Num: React.FC<{t: number; t0: number; n: string; year: string}> = ({t, t0, n, year}) => {
  const a = ramp(t, t0, 0.2); if (a <= 0) return null; const pop = 1 + 0.3 * Math.max(0, 1 - (t - t0) / 0.3);
  return <div style={{position: 'absolute', top: 80, left: 50, opacity: a, transform: `scale(${pop})`, transformOrigin: '0 0', display: 'flex', alignItems: 'center', gap: 20}}>
    <span style={{fontFamily: F, fontWeight: 900, fontSize: 150, color: '#fff', WebkitTextStroke: '14px #000', paintOrder: 'stroke fill'}}>{n}</span>
    <span style={{fontFamily: F, fontWeight: 900, fontSize: 58, color: '#000', background: AMB, padding: '4px 20px', borderRadius: 14, border: '5px solid #000'}}>{year}</span></div>;
};

// el norte: mar oscuro, costa de Noruega a la izquierda, Rusia a la derecha con el radar; el cohete sube en arco
const Norte: React.FC<{t: number; k: number; radar?: number}> = ({t, k, radar = 1}) => (<V bg="#06101f">
  <defs><linearGradient id="nsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#040814" /><stop offset="1" stopColor="#0e2140" /></linearGradient></defs>
  <rect width={1080} height={1920} fill="url(#nsky)" />
  {[...Array(60)].map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 9) * 1100} r={1 + rnd(i + 3) * 2} fill="#fff" opacity={0.5} />)}
  <g transform="translate(0 -330)">
  <path d="M-200 1500 Q540 1150 1280 1500 L1280 2300 L-200 2300 Z" fill="#0b2a4a" />
  <path d="M-200 1520 Q100 1360 330 1330 L360 1380 L300 1440 L380 1470 L260 1560 L-200 1700 Z" fill="#e8eef5" stroke="#9fb3c8" strokeWidth={5} />
  <path d="M1280 1520 Q980 1360 720 1340 L700 1400 L780 1430 L690 1480 L820 1560 L1280 1720 Z" fill="#d8e2ea" stroke="#9fb3c8" strokeWidth={5} />
      {/* radar */}
  <g transform="translate(900 1420)">
    <rect x={-10} y={-10} width={20} height={70} fill="#5a6a7a" />
    <path d={`M-70 -40 Q0 ${-120} 70 -40 Z`} fill="#c8d2dc" stroke="#333" strokeWidth={5} transform={`rotate(${-30 + Math.sin(t * 1.5) * 12} 0 -10)`} />
    {radar > 0 && [0, 1, 2].map(i => { const r = ((t * 220 + i * 120) % 360); return <path key={i} d={`M${-r * 0.8} ${-60 - r * 0.6} Q${-r * 0.2} ${-60 - r} ${r * 0.3} ${-60 - r * 0.8}`} stroke={GRN} strokeWidth={5} fill="none" opacity={(1 - r / 360) * 0.8} />; })}
  </g>
  {/* el cohete: arco desde Noruega */}
  {(() => { const kk = clamp(k); const pts = [...Array(30)].map((_, i) => { const u = (i / 29) * kk; return [330 + u * 380, 1330 - Math.sin(u * Math.PI * 0.9) * 900]; });
    const [hx, hy] = pts[pts.length - 1]; const [px, py] = pts[Math.max(0, pts.length - 3)]; const ang = Math.atan2(hy - py, hx - px) * 180 / Math.PI;
    return (<g>
      <polyline points={pts.map(p => p.join(',')).join(' ')} stroke="#ffe7c0" strokeWidth={10} fill="none" opacity={0.55} strokeLinecap="round" />
      <g transform={`translate(${hx} ${hy}) rotate(${ang + 90})`}>
        <path d="M0 -60 L18 -20 L18 40 L-18 40 L-18 -20 Z" fill="#f4f4f4" stroke={OUT} strokeWidth={5} />
        <path d="M-18 30 L-34 56 L-18 46 Z M18 30 L34 56 L18 46 Z" fill="#c4302b" />
        <path d={`M-12 44 Q0 ${90 + Math.sin(t * 40) * 14} 12 44 Z`} fill="#ffb347" />
      </g>
    </g>); })()}
  </g>
</V>);

// maletín nuclear que se abre
const Maletin: React.FC<{t: number; open: number}> = ({t, open}) => (<V bg="#14120e">
  <rect width={1080} height={1920} fill="#1d1a14" />
  <ellipse cx={540} cy={1250} rx={520} ry={120} fill="#000" opacity={0.5} />
  <rect x={0} y={1200} width={1080} height={720} fill="#2a2016" />
  <g transform="translate(540 1180)">
    {/* base */}
    <rect x={-380} y={-40} width={760} height={140} rx={20} fill="#101010" stroke="#444" strokeWidth={6} />
    <rect x={-350} y={-30} width={700} height={100} rx={10} fill="#262a24" />
    {[-240, -120, 0, 120, 240].map((x, i) => <g key={i}><rect x={x - 40} y={-20} width={80} height={60} rx={10} fill={i === 2 ? RED : '#5a5f52'} stroke={OUT} strokeWidth={4} />
      <circle cx={x} cy={10} r={10} fill={i === 2 ? '#fff' : GRN} opacity={i === 2 ? blink(t, 3) : 0.8} /></g>)}
    {/* tapa: sube desde la bisagra (y = -40) a medida que se abre */}
    {open < 0.05 && <rect x={-385} y={-70} width={770} height={60} rx={20} fill="#0d0d0d" stroke="#444" strokeWidth={6} />}
    <g transform={`translate(0 -40) scale(1 ${ease(clamp(open))}) translate(0 40)`}>
      <rect x={-380} y={-470} width={760} height={430} rx={20} fill="#16181a" stroke="#444" strokeWidth={6} />
      <rect x={-300} y={-400} width={600} height={280} rx={14} fill="#06110a" stroke="#333" strokeWidth={5} />
      <text x={0} y={-310} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={44} fill={GRN}>ORDEN DE RESPUESTA</text>
      <text x={0} y={-220} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={58} fill={RED} opacity={blink(t, 2)}>¿CONFIRMAR?</text>
    </g>
    <rect x={-80} y={110} width={160} height={30} rx={10} fill="#333" />
    <path d="M-60 100 Q0 60 60 100" stroke="#444" strokeWidth={14} fill="none" />
  </g>
</V>);

// aurora boreal con el cohete científico
const Aurora: React.FC<{t: number; k: number}> = ({t, k}) => (<V bg="#050816">
  <rect width={1080} height={1920} fill="#050816" />
  {[...Array(70)].map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 5) * 1300} r={1 + rnd(i + 2) * 2} fill="#fff" opacity={0.6} />)}
  {[0, 1, 2].map(j => <path key={j} d={`M-100 ${500 + j * 140} ${[...Array(12)].map((_, i) => `Q${i * 110 + 50} ${450 + j * 140 + Math.sin(t * 0.8 + i + j) * 90} ${i * 110 + 110} ${500 + j * 140 + Math.sin(t * 0.6 + i * 1.3) * 60}`).join(' ')}`}
    stroke={['#59ffa0', '#9a6bff', '#3fd8c8'][j]} strokeWidth={90 - j * 20} fill="none" opacity={0.28} strokeLinecap="round" />)}
  <path d="M-100 1480 Q300 1380 540 1430 Q800 1480 1180 1400 L1180 1920 L-100 1920 Z" fill="#dfe8f2" />
  <path d="M-100 1600 Q400 1520 1180 1600 L1180 1920 L-100 1920 Z" fill="#c4d2e2" />
  {[...Array(8)].map((_, i) => <path key={i} d={`M${80 + i * 130} 1490 l26 -90 l26 90 Z`} fill="#22324a" />)}
  {(() => { const y = 1420 - ease(clamp(k)) * 1000; return (<g>
    <path d={`M540 1430 L540 ${y + 40}`} stroke="#fff3d6" strokeWidth={10} opacity={0.5} />
    <g transform={`translate(540 ${y})`}><path d="M0 -50 L14 -14 L14 34 L-14 34 L-14 -14 Z" fill="#f4f4f4" stroke={OUT} strokeWidth={4} />
      <path d={`M-10 36 Q0 ${80 + Math.sin(t * 40) * 12} 10 36 Z`} fill="#ffb347" /></g></g>); })()}
</V>);

// submarino bajo el agua; cargas que caen y revientan arriba (exp = lista de tiempos de cada explosión)
const Sub: React.FC<{t: number; exp: number[]; torp?: number; red?: number}> = ({t, exp, torp = 0, red = 0}) => (<V bg="#041820">
  <defs><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0d4a5a" /><stop offset="1" stopColor="#020a10" /></linearGradient></defs>
  <rect width={1080} height={1920} fill="url(#sea)" />
  {[...Array(30)].map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={(rnd(i + 4) * 1920 - t * 40 * (0.5 + rnd(i))) % 1920 + (rnd(i + 4) * 1920 - t * 40 * (0.5 + rnd(i)) < 0 ? 1920 : 0)} r={3 + rnd(i) * 4} fill="#bfefff" opacity={0.25} />)}
  {/* barcos en la superficie */}
  <rect x={0} y={0} width={1080} height={120} fill="#1a6a7a" opacity={0.6} />
  {[180, 760].map((x, i) => <path key={i} d={`M${x - 160} 110 L${x + 160} 110 L${x + 120} 150 L${x - 130} 150 Z`} fill="#071016" />)}
  {/* cargas cayendo y explosiones */}
  {exp.map((te, i) => { const x = 220 + (i * 263) % 640, fall = clamp((t - (te - 1.2)) / 1.2);
    if (t < te - 1.2) return null;
    return (<g key={i}>
      {t < te && <g transform={`translate(${x} ${150 + fall * 520}) rotate(${t * 90})`}><rect x={-22} y={-30} width={44} height={60} rx={8} fill="#2a2e2a" stroke="#000" strokeWidth={4} /></g>}
      {t >= te && <g opacity={clamp(1 - (t - te) / 1.2)}>
        <circle cx={x} cy={670} r={60 + (t - te) * 400} fill="none" stroke="#e8fbff" strokeWidth={10} />
        <circle cx={x} cy={670} r={40 + (t - te) * 160} fill="#e8fbff" opacity={0.35} />
      </g>}
    </g>); })}
  {/* submarino */}
  <g transform={`translate(540 ${1180 + Math.sin(t * 0.9) * 8})`}>
    <ellipse cx={0} cy={0} rx={440} ry={95} fill="#0a1418" stroke="#2a4a55" strokeWidth={6} />
    <path d="M-90 -90 L-60 -200 L80 -200 L110 -90 Z" fill="#0a1418" stroke="#2a4a55" strokeWidth={6} />
    <rect x={10} y={-260} width={12} height={70} fill="#2a4a55" />
    <path d="M430 -10 L520 -70 L520 60 Z" fill="#0a1418" stroke="#2a4a55" strokeWidth={6} />
    {[...Array(6)].map((_, i) => <circle key={i} cx={-300 + i * 90} cy={-10} r={12} fill={red ? '#ff5a4a' : '#ffd88a'} opacity={0.75} />)}
    {/* tubo del torpedo (corte) */}
    {torp > 0 && <g opacity={torp}>
      <rect x={-470} y={-20} width={220} height={44} rx={22} fill="#1d0806" stroke={RED} strokeWidth={4} />
      <rect x={-455} y={-12} width={180} height={28} rx={14} fill={RED} opacity={0.5 + 0.5 * Math.sin(t * 8)} />
      <text x={-200} y={-120} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={40} fill="#fff">TORPEDO NUCLEAR</text>
    </g>}
  </g>
  {red > 0 && <rect width={1080} height={1920} fill={RED} opacity={0.12 * red * (0.6 + 0.4 * Math.sin(t * 5))} />}
</V>);

// tres oficiales a contraluz roja; votos SÍ / SÍ / NO
const Oficial: React.FC<{x: number; y: number; t: number; i: number}> = ({x, y, t, i}) => (<g transform={`translate(${x} ${y + Math.sin(t * 1.5 + i) * 3})`}>
  <path d="M-150 260 Q-140 60 0 40 Q140 60 150 260 Z" fill="#0a0606" />
  <ellipse cx={0} cy={-40} rx={70} ry={82} fill="#0a0606" />
  <path d="M-95 -95 Q0 -150 95 -95 L80 -70 L-80 -70 Z" fill="#0a0606" />
  <rect x={-100} y={-80} width={200} height={16} rx={6} fill="#0a0606" />
</g>);
const Votos: React.FC<{t: number; v1: number; v2: number; v3: number; prac?: number}> = ({t, v1, v2, v3, prac = 0}) => {
  const stamp = (x: number, k: number, txt: string, col: string) => k <= 0 ? null : (
    <g transform={`translate(${x} 760) rotate(-8) scale(${1 + 0.5 * Math.max(0, 1 - k * 4)})`} opacity={clamp(k * 4)}>
      <rect x={-120} y={-70} width={240} height={140} rx={20} fill="none" stroke={col} strokeWidth={14} />
      <text x={0} y={34} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={96} fill={col}>{txt}</text></g>);
  return (<V bg="#120404">
    <defs><radialGradient id="redl" cx="0.5" cy="0.35"><stop offset="0" stopColor="#8a1a12" /><stop offset="1" stopColor="#120404" /></radialGradient></defs>
    <rect width={1080} height={1920} fill="url(#redl)" />
    {[...Array(5)].map((_, i) => <path key={i} d={`M${i * 260 - 40} 0 L${i * 260 + 40} 0 L${i * 260 + 10} 1920 L${i * 260 - 10} 1920 Z`} fill="#000" opacity={0.25} />)}
    <Oficial x={220} y={1100} t={t} i={0} /><Oficial x={540} y={1060} t={t} i={1} /><Oficial x={860} y={1100} t={t} i={2} />
    {stamp(220, v1, 'SÍ', '#59d97a')}{stamp(540, v2, 'SÍ', '#59d97a')}{stamp(860, v3, 'NO', '#ff4a3a')}
    {v3 > 0 && <text x={860} y={1420} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={56} fill="#fff" opacity={clamp(v3 * 3)}>VASILI</text>}
    {prac > 0 && <g opacity={prac}><rect x={0} y={0} width={1080} height={1920} fill="#000" opacity={0.35} /></g>}
  </V>);
};

// búnker del 83: pantalla gigante en la pared y el oficial de espaldas en su silla
const Bunker83: React.FC<{t: number; zoomScreen?: number}> = ({t}) => (<V bg="#120c04">
  <defs><radialGradient id="amb83" cx="0.5" cy="0.3"><stop offset="0" stopColor="#4a2e0e" /><stop offset="1" stopColor="#0d0802" /></radialGradient></defs>
  <rect width={1080} height={1920} fill="url(#amb83)" />
  <Pantalla t={t} x={130} y={240} s={0.9} year="1983" />
  <rect x={0} y={1150} width={1080} height={770} fill="#1d150a" />
  {/* consola */}
  <path d="M0 1260 L1080 1260 L1080 1420 L0 1420 Z" fill="#3a3222" stroke={OUT} strokeWidth={6} />
  {[...Array(14)].map((_, i) => <circle key={i} cx={60 + i * 74} cy={1320} r={14} fill={i % 3 === 0 ? RED : i % 3 === 1 ? AMB : GRN} opacity={i % 3 === 0 ? blink(t + i, 2) : 0.8} />)}
  <rect x={760} y={1190} width={170} height={80} rx={12} fill="#1a1a14" stroke={OUT} strokeWidth={5} />
  <path d="M780 1200 Q845 1150 910 1200" stroke="#111" strokeWidth={22} fill="none" />
  {/* el oficial de espaldas */}
  <g transform={`translate(470 ${1700 + Math.sin(t * 1.2) * 4})`}>
    <rect x={-150} y={-280} width={300} height={360} rx={40} fill="#2a2418" stroke={OUT} strokeWidth={6} />
    <path d="M-130 -200 Q-140 -420 0 -440 Q140 -420 130 -200 Z" fill="#3e4632" stroke={OUT} strokeWidth={6} />
    <rect x={-22} y={-470} width={44} height={40} fill="#c98b62" />
    <ellipse cx={0} cy={-520} rx={64} ry={70} fill="#5a3a24" stroke={OUT} strokeWidth={5} />
    <path d="M-90 -560 Q0 -620 90 -560 L80 -540 L-80 -540 Z" fill="#3e4632" stroke={OUT} strokeWidth={5} />
    <rect x={-96} y={-560} width={192} height={18} rx={6} fill="#2a3022" />
    <path d="M-130 -360 L-60 -330 M130 -360 L60 -330" stroke="#c9a640" strokeWidth={10} />
  </g>
</V>);

// 5 contra cientos: lo que vio y lo que sería un ataque de verdad
const Comparar: React.FC<{t: number; k: number}> = ({t, k}) => (<V bg="#06110a">
  <rect width={1080} height={1920} fill="#06110a" />
  {[0, 1].map(side => { const n = side ? Math.round(5 + 195 * ease(k)) : 5, x0 = side ? 560 : 40;
    return (<g key={side}>
      <rect x={x0} y={360} width={480} height={800} rx={30} fill="#000" stroke={side ? RED : GRN} strokeWidth={6} />
      <path d={`M${x0 - 20} 1120 Q${x0 + 240} 980 ${x0 + 500} 1120`} stroke={GRN} strokeWidth={4} fill="none" opacity={0.6} />
      {[...Array(n)].map((_, i) => <circle key={i} cx={x0 + 40 + rnd(i * 3 + side) * 400} cy={420 + rnd(i * 7 + side) * 640} r={side ? 8 : 16} fill={RED} opacity={blink(t + i * 0.13, 3)} />)}
      <text x={x0 + 240} y={1240} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={54} fill="#fff">{side ? 'ATAQUE REAL' : 'LO QUE VIO'}</text>
      <text x={x0 + 240} y={1320} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={60} fill={side ? RED : GRN}>{side ? 'CIENTOS' : '5'}</text>
    </g>); })}
</V>);

// la Tierra desde el satélite: nubes altas con el reflejo del Sol (los «misiles»)
const Reflejo: React.FC<{t: number; k: number}> = ({t, k}) => (<V bg="#000">
  <rect width={1080} height={1920} fill="#02030a" />
  {[...Array(50)].map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 2) * 700} r={1 + rnd(i) * 2} fill="#fff" opacity={0.5} />)}
  <circle cx={540} cy={2500} r={1900} fill="#1d5aa0" />
  <circle cx={540} cy={2500} r={1900} fill="none" stroke="#7fc8ff" strokeWidth={24} opacity={0.5} />
  {[...Array(16)].map((_, i) => <ellipse key={i} cx={100 + rnd(i) * 880} cy={900 + rnd(i + 3) * 800} rx={90 + rnd(i + 1) * 120} ry={30 + rnd(i + 2) * 30} fill="#f4f8ff" opacity={0.85} />)}
  {/* reflejos */}
  {[[300, 1000], [420, 960], [560, 1010], [680, 950], [780, 1000]].map(([x, y], i) => <g key={i} opacity={k * (0.7 + 0.3 * Math.sin(t * 6 + i))}>
    <circle cx={x} cy={y} r={70} fill="#fff6c8" opacity={0.4} /><circle cx={x} cy={y} r={26} fill="#fff" />
  </g>)}
  <circle cx={980} cy={150} r={90} fill="#ffe27a" /><circle cx={980} cy={150} r={130} fill="#ffe27a" opacity={0.25} />
  {[...Array(5)].map((_, i) => <line key={i} x1={950} y1={190} x2={[300, 420, 560, 680, 780][i]} y2={[1000, 960, 1010, 950, 1000][i]} stroke="#ffe27a" strokeWidth={4} strokeDasharray="14 14" opacity={0.5 * k} />)}
</V>);

// ---------- escenas ----------
const Juego: React.FC<{t: number; press?: number; finger?: number; k?: number}> = ({t, press = 0, finger = 0, k = 1}) => (
  <V bg="#0d0f0b"><rect width={1080} height={1920} fill="#141712" /><Pantalla t={t} k={k} /><Boton t={t} press={press} finger={finger} /></V>);

const d01: S = ({t, w}) => { const l = L('d01');
  return (<>
    <Juego t={t} k={0.55 + 0.45 * ramp(t, 0, l.end)} />
    <Chip t={t} t0={-1} txt="DOOMSDAY · TÚ TIENES EL BOTÓN" />
    <Banner t={t} t0={-1} big="¿LANZAS O NO?" y={1060} col={RED} fs={88} />
    <Cuenta t={t} t0={w('Tienes') - 0.05} t1={l.end + 0.4} x={860} y={860} />
  </>); };
const d02: S = ({t, w}) => { const t0 = L('d02').start;
  return (<>
    <Cam t={t} t0={t0} d={3.6} z0={1.0} z1={1.08} cx={540} cy={1200}><Norte t={t} k={ramp(t, w('misil') - 0.4, 1.6)} /></Cam>
    <Num t={t} t0={t0 - 0.1} n="#3" year="1995" />
    <Tag t={t} t0={t0 + 0.2} x={230} y={1180} txt="NORUEGA" bg="#e8eef5" col="#0b2a4a" fs={52} />
    <Tag t={t} t0={w('Rusia,') - 0.1} x={860} y={1180} txt="RADAR RUSO" bg={GRN} col="#06110a" fs={52} />
  </>); };
const d03: S = ({t, w}) => { const t0 = L('d03').start, c = w('cohete') - 0.3;
  if (t < c) return (<>
    <Cam t={t} t0={t0} d={2.4} z0={1.2} z1={1.35} cx={540} cy={1000}><Maletin t={t} open={ramp(t, w('maletín') - 0.2, 0.9)} /></Cam>
    <Num t={t} t0={-1} n="#3" year="1995" />
    <Tag t={t} t0={w('maletín') - 0.1} x={540} y={300} txt="MALETÍN NUCLEAR" bg="#111" col="#fff" fs={60} /></>);
  return (<>
    <Cam t={t} t0={c} d={2.4} z0={1.05} z1={1.0} cx={540} cy={1100}><Aurora t={t} k={ramp(t, c, 2.4)} /></Cam>
    <Num t={t} t0={-1} n="#3" year="1995" />
    <Tag t={t} t0={c + 0.1} x={540} y={300} txt="COHETE CIENTÍFICO" bg="#fff" col="#111" fs={58} />
    <Tag t={t} t0={w('auroras.') - 0.2} x={540} y={410} txt="ESTUDIABA AURORAS" bg="#59ffa0" col="#111" fs={58} /></>); };
const EXP = () => { const l = L('d04'); const e = l.words.find(x => x[0].startsWith('explosiones'))![1]; return [e - 0.1, e + 0.5, e + 1.1, e + 2.0]; };
const d04: S = ({t, w}) => { const t0 = L('d04').start;
  return (<>
    <Cam t={t} t0={t0} d={4.5} z0={1.0} z1={1.1} cx={540} cy={1100}><Sub t={t} exp={EXP()} torp={ramp(t, w('torpedo') - 0.2, 0.4)} red={ramp(t, w('prepara') - 0.2, 0.4)} /></Cam>
    <Num t={t} t0={t0 - 0.1} n="#2" year="1962" />
  </>); };
const d05: S = ({t, w}) => { const l = L('d05'), pr = w('Eran') - 0.1;
  if (t < pr) return (<>
    <Votos t={t} v1={ramp(t, w('tres') - 0.1, 0.25)} v2={ramp(t, w('sí.') - 0.1, 0.25)} v3={ramp(t, w('no.') - 0.15, 0.25)} />
    <Num t={t} t0={-1} n="#2" year="1962" />
    <Tag t={t} t0={l.start} x={540} y={300} txt="HACEN FALTA 3 SÍ" bg="#fff" col="#111" fs={60} /></>);
  return (<>
    <Sub t={t} exp={[pr + 0.2, pr + 0.7]} />
    <Num t={t} t0={-1} n="#2" year="1962" />
    <Tag t={t} t0={pr + 0.05} x={540} y={420} txt="ERAN DE PRÁCTICA" bg="#ffd23a" col="#111" fs={70} /></>); };
const d06: S = ({t, w}) => { const t0 = L('d06').start;
  return (<>
    <Cam t={t} t0={t0} d={3.0} z0={1.35} z1={1.0} cx={540} cy={640}><Bunker83 t={t} /></Cam>
    <Num t={t} t0={t0 - 0.1} n="#1" year="1983" />
    <Tag t={t} t0={w('Moscú,') - 0.15} x={540} y={1060} txt="CERCA DE MOSCÚ" bg="#ffb347" col="#111" fs={56} />
  </>); };
const d07: S = ({t, w}) => { const l = L('d07'), c = w('Sol') - 0.35;
  if (t < c) return (<>
    <Comparar t={t} k={ramp(t, w('pocos') - 0.3, 0.9)} />
    <Num t={t} t0={-1} n="#1" year="1983" />
    <Tag t={t} t0={l.start + 0.1} x={540} y={240} txt="NO DIO LA ALARMA" bg={RED} col="#fff" fs={58} /></>);
  return (<>
    <Cam t={t} t0={c} d={2.4} z0={1.0} z1={1.1} cx={540} cy={1000}><Reflejo t={t} k={ramp(t, c + 0.3, 0.6)} /></Cam>
    <Num t={t} t0={-1} n="#1" year="1983" />
    <Tag t={t} t0={c + 0.4} x={540} y={300} txt="LOS «MISILES»" bg="#fff" col="#111" fs={60} />
    <Tag t={t} t0={c + 0.8} x={540} y={410} txt="ERAN EL SOL EN LAS NUBES" bg="#ffe27a" col="#111" fs={50} /></>); };
const d08: S = ({t, w}) => { const t0 = L('d08').start, f = ramp(t, t0 + 0.2, 0.8), p = ramp(t, w('lanzar.') - 0.1, 0.15);
  return (<>
    <Juego t={t} finger={f} press={p} k={0.55} />
    <Chip t={t} t0={-1} txt="DOOMSDAY · TÚ TIENES EL BOTÓN" />
    <Banner t={t} t0={w('ibas') - 0.2} big="IBAS A LANZAR" y={1060} col={RED} fs={88} />
  </>); };

export const BOTON_ROJO: Record<number, Meta> = {
  1: {title: ['Tienes 3 segundos: ¿lanzas o no?', ''], badge: '', audio: 'boton_rojo_p1.m4a', tl: TL1, grain: 0.05, vignette: 0.4, noEnd: true, lastCap: true,
    endcard: ['', '', '', ''], capY: 1520,
    keys: ['pantalla', 'cinco', 'misiles', 'tres', 'segundos', 'lanzas', 'noventa', 'misil', 'noruega', 'maletín', 'nuclear', 'presidente', 'cohete', 'auroras',
      'submarino', 'cuba', 'explosiones', 'torpedo', 'vasili', 'no', 'práctica', 'uno', 'moscú', 'stanislav', 'pocos', 'guerra', 'sol', 'nubes', 'lanzar'],
    scenes: {d01, d02, d03, d04, d05, d06, d07, d08}} as Meta,
};
