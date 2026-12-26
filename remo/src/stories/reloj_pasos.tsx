// «Meta de pasos cumplida» — TERROR CORTO (28-dic). Guion en stories/reloj_pasos/.
// Formato nuevo: notificaciones del reloj inteligente + mapa de pasos de una app inventada (sin marcas).
// Cuadro 0 = final (bucle): el reloj en la mesita con la correa cerrada en un aro chiquito y dedos grises larguísimos que se esconden detrás.
// Paleta nueva: ciruela y violeta de noche con la luz verde lima del reloj; gris azulado pálido para la mañana.
import React from 'react';
import {Meta, TL, ramp, ease, clamp} from '../kit';
import {Cam, Banner} from '../info';
import {Tag} from '../deep';
import p1 from '../data/reloj_pasos_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const V: React.FC<{children: any; bg?: string}> = ({children, bg}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible', background: bg}}>{children}</svg>;
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const F = 'Montserrat', OUT = '#120a18', LIME = '#c6ff4a', PLUM = '#2a1838', PLUM2 = '#3d2350', STRAP = '#9a5a82', GRAY = '#9a9aa6';
const fmt = (n: number) => Math.round(n).toLocaleString('es').replace(/,/g, '.').replace(/\s/g, '.');

// ---------- piezas ----------
// pantalla del reloj: mode 'meta' | 'pasos' | 'corazon' | 'hora'
const Pantalla: React.FC<{t: number; mode: string; steps?: number; on?: number}> = ({t, mode, steps = 0, on = 1}) => (<g opacity={on}>
  <rect x={-112} y={-138} width={224} height={276} rx={46} fill="#030405" />
  {mode !== 'corazon' && <text x={0} y={-82} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={34} fill="#e8e8f0">3:12</text>}
  {mode === 'meta' && <g>
    <path d="M-34 -50 L34 -50 L28 -8 Q0 14 -28 -8 Z" fill={LIME} /><rect x={-8} y={10} width={16} height={18} fill={LIME} /><rect x={-26} y={28} width={52} height={10} rx={4} fill={LIME} />
    <path d="M-34 -44 Q-56 -40 -50 -22 Q-46 -10 -30 -12 M34 -44 Q56 -40 50 -22 Q46 -10 30 -12" stroke={LIME} strokeWidth={6} fill="none" />
    <text x={0} y={78} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={30} fill={LIME}>¡META</text>
    <text x={0} y={110} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={30} fill={LIME}>CUMPLIDA!</text>
  </g>}
  {mode === 'pasos' && <g>
    <path d="M-20 -40 q-14 -4 -12 -26 q4 -18 16 -10 q8 10 -4 36 Z M16 -20 q14 -4 12 -26 q-4 -18 -16 -10 q-8 10 4 36 Z" fill={LIME} />
    <text x={0} y={42} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={62} fill={LIME}>{fmt(steps)}</text>
    <text x={0} y={84} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={26} fill="#c8c8d4">PASOS</text>
  </g>}
  {mode === 'corazon' && <g>
    <path d="M0 -30 C-10 -64 -66 -60 -58 -18 C-52 10 -18 28 0 46 C18 28 52 10 58 -18 C66 -60 10 -64 0 -30 Z" fill="#ff4a5a" opacity={0.85} transform="translate(0 -30) scale(0.8)" />
    <text x={0} y={52} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={70} fill="#ff4a5a">0</text>
    <text x={0} y={86} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={24} fill="#c8c8d4">LPM</text>
    <line x1={-90} y1={112} x2={90} y2={112} stroke="#ff4a5a" strokeWidth={5} />
  </g>}
</g>);
// el reloj: strap 'wrist' (en la muñeca, bandas a los lados), 'flat' (acostado, bandas arriba/abajo), 'loop' (parado con la correa cerrada en aro de radio r)
const Reloj: React.FC<{t: number; x: number; y: number; s?: number; mode?: string; steps?: number; on?: number; vib?: number; strap?: string; r?: number; rot?: number}> =
  ({t, x, y, s = 1, mode = 'meta', steps = 0, on = 1, vib = 0, strap = 'flat', r = 92, rot = 0}) => {
  const sh = vib > 0 ? Math.sin(t * 90) * 6 * vib : 0;
  return (<g transform={`translate(${x + sh},${y}) rotate(${rot}) scale(${s})`}>
    {on > 0 && <ellipse cx={0} cy={0} rx={260} ry={300} fill={LIME} opacity={0.08 * on} />}
    {strap === 'flat' && <g>
      <rect x={-88} y={-470} width={176} height={360} rx={30} fill={STRAP} stroke={OUT} strokeWidth={6} />
      <rect x={-88} y={110} width={176} height={380} rx={30} fill={STRAP} stroke={OUT} strokeWidth={6} />
      {[...Array(7)].map((_, i) => <circle key={i} cx={0} cy={200 + i * 40} r={10} fill="#3a1a30" />)}
    </g>}
    {strap === 'loop' && <g>
      {/* aro de la correa detrás de la caja (visto de frente): mientras más chico r, más flaca la muñeca */}
      <ellipse cx={0} cy={140 + r} rx={r} ry={r} fill="none" stroke={OUT} strokeWidth={82} />
      <ellipse cx={0} cy={140 + r} rx={r} ry={r} fill="none" stroke={STRAP} strokeWidth={68} />
      <ellipse cx={0} cy={140 + r} rx={r} ry={r} fill="none" stroke="#3a1a30" strokeWidth={12} strokeDasharray="2 30" strokeLinecap="round" />
      <rect x={-46} y={2 * r + 112} width={92} height={56} rx={10} fill="none" stroke="#d8d8e4" strokeWidth={10} />
      <circle cx={0} cy={2 * r + 140} r={11} fill="#d8d8e4" />
    </g>}
    <rect x={-130} y={-160} width={260} height={320} rx={62} fill="#4a4752" stroke={OUT} strokeWidth={7} />
    <rect x={128} y={-50} width={22} height={70} rx={8} fill="#6a6772" stroke={OUT} strokeWidth={4} />
    <Pantalla t={t} mode={mode} steps={steps} on={on} />
    {on <= 0 && <rect x={-112} y={-138} width={224} height={276} rx={46} fill="#050507" />}
    <path d="M-100 -130 Q-40 -150 20 -120" stroke="#fff" strokeWidth={6} opacity={0.15} fill="none" />
  </g>);
};
// dedos grises larguísimos que asoman por un borde (k 0 escondidos → 1 afuera)
const Dedos: React.FC<{x: number; y: number; k: number; rot?: number; s?: number}> = ({x, y, k, rot = 0, s = 1}) => k <= 0 ? null : (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    {[0, 1, 2, 3].map(i => { const len = (260 + i * 30 - (i === 3 ? 90 : 0)) * k;
      return (<g key={i} transform={`translate(${i * 40 - 60} 0) rotate(${-10 + i * 6})`}>
        <path d={`M-17 0 Q-20 ${-len * 0.5} -12 ${-len} Q0 ${-len - 26} 12 ${-len} Q20 ${-len * 0.5} 17 0 Z`} fill="#8e8f9c" stroke="#2a2a36" strokeWidth={5} />
        {[0.35, 0.65].map((f, j) => <path key={j} d={`M-8 ${-len * f} q8 5 16 0`} stroke="#5a5a68" strokeWidth={3} fill="none" />)}
        <path d={`M-6 ${-len + 4} q6 -10 12 0`} fill="#c8c8d0" />
      </g>); })}
  </g>);

// la mesita de noche con cajón (cerradura), la lámpara y la cama al lado
const Mesita: React.FC<{t: number; lamp?: number; morning?: number; drawer?: number; key2?: number}> = ({t, lamp = 0, morning = 0, drawer = 0, key2 = 0}) => {
  const wall = morning ? '#8a90a8' : PLUM, wood = morning ? '#7a5a4a' : '#4a2e3a';
  return (<g>
    <rect width={1080} height={1920} fill={wall} />
    {morning > 0 && <polygon points="760,0 1080,0 1080,900 620,1200" fill="#dfe6f4" opacity={0.35 * morning} />}
    {/* cabecera de la cama a la izquierda */}
    <rect x={-60} y={700} width={360} height={1300} rx={30} fill={morning ? '#5a5f78' : '#22142e'} stroke={OUT} strokeWidth={6} />
    <rect x={-60} y={1080} width={380} height={120} rx={40} fill={morning ? '#e6e8f0' : '#5a4a6a'} stroke={OUT} strokeWidth={6} />
    {/* tablero de la mesita */}
    <rect x={300} y={1180} width={720} height={60} fill={wood} stroke={OUT} strokeWidth={6} />
    <rect x={330} y={1240} width={660} height={680} fill={morning ? '#6a4c3e' : '#3a2230'} stroke={OUT} strokeWidth={6} />
    {/* cajón */}
    <g transform={`translate(0 ${drawer * 60})`}>
      <rect x={370} y={1290} width={580} height={240} rx={10} fill={wood} stroke={OUT} strokeWidth={6} />
      <rect x={610} y={1380} width={100} height={22} rx={10} fill="#c9a640" />
      <circle cx={660} cy={1450} r={16} fill="#1a1016" />
      <rect x={656} y={1450} width={8} height={26} fill="#1a1016" />
    </g>
    {key2 > 0 && <g transform={`translate(660 1458) rotate(${key2 * 90})`}><rect x={-6} y={-6} width={70} height={12} fill="#d8c070" /><circle cx={80} cy={0} r={22} fill="none" stroke="#d8c070" strokeWidth={10} /></g>}
    {/* lámpara */}
    <rect x={890} y={1020} width={24} height={160} fill="#2a1a2a" />
    <path d="M820 1030 L980 1030 L940 900 L860 900 Z" fill={lamp ? '#ffe7a8' : (morning ? '#c8bca8' : '#5a4060')} stroke={OUT} strokeWidth={6} />
    {lamp > 0 && <ellipse cx={900} cy={1180} rx={260} ry={50} fill="#ffe7a8" opacity={0.25 * lamp} />}
  </g>);
};
// Iván dormido de lado sobre la almohada (cara grande en primer plano, a la izquierda)
const Ivan: React.FC<{t: number; x: number; y: number; s?: number; morning?: number}> = ({t, x, y, s = 1, morning = 0}) => {
  const br = Math.sin(t * 1.3) * 4, skin = morning ? '#c48e6c' : '#7a5a70';
  return (<g transform={`translate(${x},${y + br}) scale(${s})`}>
    <ellipse cx={0} cy={60} rx={320} ry={120} fill={morning ? '#eef0f6' : '#6a5a7a'} stroke={OUT} strokeWidth={6} />
    <ellipse cx={20} cy={-40} rx={150} ry={170} fill={skin} stroke={OUT} strokeWidth={6} />
    <path d="M-130 -60 Q-120 -230 40 -220 Q170 -210 170 -70 Q120 -150 40 -150 Q-60 -150 -130 -60 Z" fill="#1a1218" stroke={OUT} strokeWidth={5} />
    <path d="M60 -40 Q90 -30 120 -40" stroke={OUT} strokeWidth={7} strokeLinecap="round" fill="none" />
    <path d="M-40 -40 Q-10 -30 20 -40" stroke={OUT} strokeWidth={7} strokeLinecap="round" fill="none" />
    <path d="M40 0 Q50 40 30 50" stroke={OUT} strokeWidth={5} fill="none" />
    <path d="M10 90 Q40 100 70 88" stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />
    {[...Array(26)].map((_, i) => <circle key={i} cx={-40 + rnd(i) * 150} cy={70 + rnd(i + 5) * 60} r={3} fill="#2a1a20" opacity={0.6} />)}
  </g>);
};
// el apartamento visto desde arriba: cama con Iván, mesita, puerta; camino de pasos que da vueltas a la cama (k = cuántas vueltas)
const Plano: React.FC<{t: number; k: number; x?: number; y?: number; s?: number}> = ({t, k, x = 0, y = 0, s = 1}) => {
  const n = Math.floor(k * 160);
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={0} y={0} width={760} height={900} fill="#120c1a" stroke="#6a5a8a" strokeWidth={10} />
    <rect x={560} y={890} width={140} height={20} fill="#120c1a" />
    <path d="M560 900 A140 140 0 0 1 700 760" stroke="#6a5a8a" strokeWidth={4} fill="none" strokeDasharray="10 10" />
    <rect x={40} y={40} width={200} height={250} fill="#2a2038" stroke="#6a5a8a" strokeWidth={6} />
    {/* cama */}
    <rect x={250} y={260} width={280} height={420} rx={16} fill="#3d2f52" stroke="#8a7aaa" strokeWidth={6} />
    <rect x={270} y={280} width={240} height={90} rx={20} fill="#5a4a72" />
    <ellipse cx={390} cy={330} rx={46} ry={40} fill="#c6a0a0" />
    <path d="M300 380 Q390 360 480 380 L470 640 L310 640 Z" fill="#6a5a8a" />
    <rect x={545} y={260} width={90} height={90} fill="#4a2e3a" stroke="#8a7aaa" strokeWidth={4} />
    {/* pasos */}
    {[...Array(n)].map((_, i) => { const a = i * 0.24, rx = 210 + (i % 3) * 6, ry = 300 + (i % 3) * 6, cx = 390 + Math.cos(a) * rx, cy = 470 + Math.sin(a) * ry;
      const ang = Math.atan2(Math.cos(a) * ry, -Math.sin(a) * rx) * 180 / Math.PI, side = i % 2 ? 9 : -9;
      return <ellipse key={i} cx={cx + Math.cos(a) * side} cy={cy + Math.sin(a) * side} rx={5} ry={13} transform={`rotate(${ang} ${cx} ${cy})`} fill={LIME} opacity={0.25 + 0.75 * (i / Math.max(1, n))} />; })}
  </g>);
};

// ---------- escenas ----------
const Final: React.FC<{t: number; fing: number; r?: number}> = ({t, fing, r = 70}) => (<V bg={PLUM}>
  <rect width={1080} height={1920} fill={PLUM} />
  <rect x={0} y={1180} width={1080} height={80} fill="#4a2e3a" stroke={OUT} strokeWidth={6} />
  <rect x={0} y={1260} width={1080} height={660} fill="#3a2230" />
  <ellipse cx={540} cy={1200} rx={300} ry={40} fill="#000" opacity={0.35} />
  <Dedos x={920} y={1190} k={fing} rot={-16} s={1.25} />
  <rect x={0} y={1180} width={1080} height={22} fill="#4a2e3a" />
  <Reloj t={t} x={540} y={770} s={1.3} strap="loop" r={r} mode="meta" />
</V>);
const r01: S = ({t, w}) => { const c = w('vibró:') - 0.1;
  if (t < c) return (<>
    <Final t={t} fing={0.55 - 0.5 * ramp(t, 0.2, 1.4)} />
    <Banner t={t} t0={-1} big="3:12 A. M." small="MI RELOJ ME FELICITÓ… DORMIDO" y={150} col="#5a2a9a" fs={96} />
  </>);
  return (<>
    <Cam t={t} t0={c} d={3} z0={1.0} z1={1.12} cx={540} cy={900}><V bg="#1a1024">
      <rect width={1080} height={1920} fill="#1e1229" />
      {[...Array(8)].map((_, i) => <path key={i} d={`M-50 ${300 + i * 190} Q540 ${250 + i * 190 + Math.sin(i) * 60} 1130 ${330 + i * 190}`} stroke="#2e1d3e" strokeWidth={30} fill="none" />)}
      {/* brazo dormido sobre la sábana */}
      <path d="M-100 1150 Q300 1020 700 1020 Q900 1020 1000 1100 Q980 1180 860 1190 Q500 1200 -100 1330 Z" fill="#7a5a70" stroke={OUT} strokeWidth={7} />
      <Reloj t={t} x={560} y={1060} s={1.05} rot={-88} strap="flat" vib={ramp(t, c, 0.1) * (1 - ramp(t, c + 1.6, 0.3))} mode="meta" />
    </V></Cam>
    <Tag t={t} t0={c + 0.05} x={540} y={250} txt="¡META DE PASOS CUMPLIDA!" bg={LIME} col="#120a18" fs={56} />
  </>); };
const r02: S = ({t, w}) => (<>
  <Cam t={t} t0={L('r02').start} d={2.6} z0={1.25} z1={1.05} cx={540} cy={900}><V bg="#0c0812"><rect width={1080} height={1920} fill="#0c0812" /><Plano t={t} k={0} x={160} y={420} s={1.0} /></V></Cam>
  <Tag t={t} t0={w('dormido.') - 0.2} x={540} y={250} txt="DORMIDO" bg="#fff" col="#120a18" fs={60} />
  <Tag t={t} t0={w('solo.') - 0.2} x={540} y={1380} txt="VIVO SOLO" bg="#5a2a9a" col="#fff" fs={60} />
</>);
const r03: S = ({t, w}) => { const l = L('r03'), k = ramp(t, w('cuatro') - 0.3, l.end - w('cuatro') + 0.3);
  return (<V bg="#0c0812">
    <rect width={1080} height={1920} fill="#1a1024" />
    <rect x={130} y={140} width={820} height={1500} rx={80} fill="#050407" stroke="#3a3046" strokeWidth={14} />
    <rect x={160} y={170} width={760} height={1440} rx={60} fill="#0e0a14" />
    <text x={200} y={260} fontFamily={F} fontWeight={900} fontSize={44} fill="#e8e8f0">PASOS · anoche</text>
    <text x={540} y={420} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={130} fill={LIME}>{fmt(4000 * ease(k))}</text>
    <text x={540} y={480} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={34} fill="#9a9aa6">3:12 a. m. – 3:58 a. m.</text>
    <Plano t={t} k={k} x={200} y={540} s={0.89} />
  </V>); };
const r04: S = ({t, w}) => { const t0 = L('r04').start, k = ease(ramp(t, w('quité') - 0.2, 0.8)), d = ramp(t, w('mesita.') - 0.4, 0.5);
  return (<>
    <V bg={PLUM}><Mesita t={t} lamp={1 - d} />
      <g opacity={1}>
        <Reloj t={t} x={640 - (1 - k) * 60} y={1130 - (1 - k) * 420} s={0.6} rot={-90 + 90 * k} strap="flat" on={0} />
        {k < 0.95 && <path d={`M${1180} ${600 + k * 200} Q900 ${700 + k * 300} ${700 - (1 - k) * 60} ${1020 + k * 60}`} stroke="#7a5a70" strokeWidth={90} strokeLinecap="round" fill="none" />}
      </g>
    </V>
    <Tag t={t} t0={w('quité') - 0.1} x={540} y={250} txt="ME LO QUITÉ" bg="#fff" col="#120a18" fs={60} />
  </>); };
const r05: S = ({t, w}) => { const on = ramp(t, w('doce') - 0.3, 0.15), st = ramp(t, w('nueve') - 0.5, 0.9), hr = t > w('corazón,') - 0.1;
  return (<>
    <Cam t={t} t0={L('r05').start} d={4} z0={1.0} z1={1.5} cx={640} cy={1100}><V bg={PLUM}><Mesita t={t} />
      <Reloj t={t} x={640} y={1130} s={0.6} rot={0} strap="flat" on={on} mode={hr ? 'corazon' : 'pasos'} steps={9000 * ease(st)} vib={on * (1 - ramp(t, w('doce') + 0.5, 0.2))} /></V></Cam>
    <Tag t={t} t0={w('doce') - 0.1} x={540} y={250} txt="3:12 OTRA VEZ" bg={LIME} col="#120a18" fs={60} />
    <Tag t={t} t0={w('corazón,') - 0.1} x={540} y={360} txt="RITMO DEL CORAZÓN: 0" bg="#ff4a5a" col="#fff" fs={52} />
  </>); };
const r06: S = ({t, w}) => { const c = w('Amaneció') - 0.25;
  if (t < c) { const cl = ramp(t, w('cajón') - 0.2, 0.5), ky = ramp(t, w('llave.') - 0.3, 0.4);
    return (<>
      <Cam t={t} t0={L('r06').start} d={2.4} z0={1.45} z1={1.6} cx={660} cy={1400}><V bg={PLUM}><Mesita t={t} drawer={1 - cl} key2={ky} />
        {cl < 0.35 && <Reloj t={t} x={660} y={1250 + cl * 120} s={0.3} strap="flat" on={0} />}</V></Cam>
      <Tag t={t} t0={w('llave.') - 0.2} x={540} y={250} txt="CON LLAVE" bg="#d8c070" col="#120a18" fs={60} />
    </>); }
  return (<>
    <Cam t={t} t0={c} d={2.6} z0={1.0} z1={1.08} cx={500} cy={1100}><V bg="#8a90a8"><Mesita t={t} morning={1} />
      <Ivan t={t} x={170} y={1060} s={0.85} morning={1} />
      <Reloj t={t} x={640} y={1005} s={0.55} strap="loop" r={70} mode="meta" />
      <Dedos x={1010} y={1190} k={0.25 + 0.2 * Math.sin(t * 1.5)} rot={-20} s={0.8} />
      <rect x={300} y={1180} width={720} height={60} fill="#7a5a4a" stroke={OUT} strokeWidth={6} />
    </V></Cam>
    <Tag t={t} t0={c + 0.1} x={540} y={250} txt="JUNTO A MI CARA" bg="#fff" col="#120a18" fs={60} />
  </>); };
const r07: S = ({t, w}) => { const l = L('r07'), fg = ramp(t, w('flaca') - 0.3, 0.6) * (1 - ramp(t, l.end + 0.2, 1.0));
  return (<>
    <Cam t={t} t0={l.start} d={3.5} z0={1.25} z1={1.0} cx={540} cy={1000}><Final t={t} fing={0.15 + 0.6 * fg} /></Cam>
    {/* tu muñeca vs la correa */}
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}} opacity={ramp(t, w('muñeca') - 0.3, 0.4)}>
      <ellipse cx={540} cy={1043} rx={270} ry={255} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="18 14" />
      <text x={540} y={1345} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={44} fill="#fff">MI MUÑECA</text>
    </svg>
    <Tag t={t} t0={w('último') - 0.2} x={540} y={250} txt="ÚLTIMO AGUJERO" bg="#fff" col="#120a18" fs={64} />
  </>); };

export const RELOJ_PASOS: Record<number, Meta> = {
  1: {title: ['Meta de pasos cumplida', ''], badge: '', audio: 'reloj_pasos_p1.m4a', tl: TL1, grain: 0.07, vignette: 0.55, noEnd: true, lastCap: true,
    endcard: ['', '', '', ''], capY: 1520,
    keys: ['tres', 'doce', 'reloj', 'vibró', 'meta', 'pasos', 'cumplida', 'dormido', 'solo', 'cuatro', 'mil', 'círculos', 'cama', 'mesita', 'nueve',
      'corazón', 'cero', 'cajón', 'llave', 'amaneció', 'cara', 'correa', 'último', 'agujero', 'muñeca', 'flaca'],
    scenes: {r01, r02, r03, r04, r05, r06, r07}} as Meta,
};
