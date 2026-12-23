// Kit «emisora» (23-dic, para el 25-dic: «Mi abuela llamó a la emisora»). Casa de pueblo de tierra caliente antes del amanecer.
// Paleta NUEVA: paredes de bahareque encaladas de AÑIL desteñido, baldosa TERRACOTA, luz amarilla YEMA del dial del radio, madrugada rosa-ciruela en la ventana;
// la cabina de la emisora en madera café con el letrero rojo AL AIRE.
// Cocina (plano general: radio de pilas adelante, pasillo con la puerta del cuarto de atrás al fondo `door` 0→1 / `slip` pantuflas en el umbral, teléfono fijo
//   de pared `ring`, estufa con la greca, ventana con reja `dawn`), Radio (radio de pilas de cerca: rejilla que late con la voz `amp`, dial 88.7 que `tune` busca),
// Cabina (la emisora: micrófono, letrero AL AIRE, consola con LÍNEA 1 que titila `line`, mano del locutor en el fader `fader`), Mama (pañoleta mostaza,
//   delantal de cuadros rojos, argollas; `shock`, taza que se le cae `drop` 0→1), Esteban (bigotico ralo, arete de argolla, camiseta esqueleto vinotinto con cadenita;
//   `look` -1…1, `mouth` closed/o/talk, `glow` luz del radio desde abajo, `big` primer plano de la cara), Pasillo (pasillo en perspectiva con la puerta verde de tablas,
//   palma bendita en cruz; `open` 0→1 se abre sola, `slip` pantuflas de toalla azul cielo con pompón, `step`), Pantuflas, Telefono (fijo de disco crema `ring`), Taza, Gafas.
import React from 'react';
import {clamp, ease} from './kit';
export const OUT = '#1b1530';
export const ANIL = '#4d548f', ANIL2 = '#3a3f73', ANIL3 = '#2a2d57', TERRA = '#b55a34', TERRA2 = '#8e4126', YEMA = '#ffd25a', CIRUELA = '#6b3a6e', ROSA = '#e7928a';
export const lerp = (a: number, b: number, k: number) => a + (b - a) * clamp(k);
export const rnd = (i: number) => { const x = Math.sin(i * 73.1 + 19.7) * 43758.5453; return x - Math.floor(x); };
const F = 'Montserrat';

// ---------- teléfono fijo de disco ----------
export const Telefono: React.FC<{t: number; x: number; y: number; s?: number; ring?: number}> = ({t, x, y, s = 1, ring = 0}) => {
  const on = ring > 0 && (t % 2.0) < 1.2; const j = on ? Math.sin(t * 125) * 4 : 0;
  return (<g transform={`translate(${x + j},${y}) scale(${s})`}>
    {on && [0, 1, 2].map(i => { const p = ((t * 2.5) + i / 3) % 1; return <g key={i} opacity={(1 - p) * ring} stroke={YEMA} strokeWidth={8} fill="none" strokeLinecap="round">
      <path d={`M${-120 - p * 60} ${-60 - p * 20} Q${-150 - p * 70} 0 ${-120 - p * 60} ${60 + p * 20}`} /><path d={`M${120 + p * 60} ${-60 - p * 20} Q${150 + p * 70} 0 ${120 + p * 60} ${60 + p * 20}`} /></g>; })}
    <rect x={-95} y={-110} width={190} height={230} rx={34} fill="#efe3c4" stroke={OUT} strokeWidth={8} />
    <g transform={`translate(0,${on ? -6 + Math.sin(t * 90) * 4 : 0}) rotate(${on ? Math.sin(t * 70) * 3 : 0})`}>
      <path d="M-120 -120 Q-125 -165 -80 -168 L80 -168 Q125 -165 120 -120 L95 -105 Q60 -130 0 -130 Q-60 -130 -95 -105 Z" fill="#e5d6b0" stroke={OUT} strokeWidth={8} strokeLinejoin="round" /></g>
    <circle cx={0} cy={10} r={66} fill="#d7c59a" stroke={OUT} strokeWidth={7} />
    {[...Array(10)].map((_, i) => { const a = -1.9 + i * 0.5; return <circle key={i} cx={Math.cos(a) * 44} cy={10 + Math.sin(a) * 44} r={11} fill="#efe3c4" stroke={OUT} strokeWidth={4} />; })}
    <circle cx={0} cy={10} r={18} fill="#c9452f" stroke={OUT} strokeWidth={5} />
    <path d="M-80 118 C-70 170 -130 190 -110 240 C-95 280 -150 300 -130 340" stroke="#e5d6b0" strokeWidth={12} fill="none" strokeLinecap="round" />
  </g>);
};

// ---------- pantuflas de la abuela ----------
export const Pantuflas: React.FC<{x: number; y: number; s?: number; step?: number; dim?: number}> = ({x, y, s = 1, step = 0, dim = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[-1, 1].map(k => <g key={k} transform={`translate(${k * 62},${k === 1 ? -step * 22 : 0})`}>
      <ellipse cx={0} cy={18} rx={58} ry={22} fill="#000" opacity={0.35} />
      <path d="M-50 10 Q-54 -40 0 -46 Q54 -40 50 10 Q40 30 0 30 Q-40 30 -50 10 Z" fill="#9fd0ea" stroke={OUT} strokeWidth={6} />
      <path d="M-40 -6 Q0 -40 40 -6" stroke="#c9e6f5" strokeWidth={8} fill="none" />
      {[...Array(7)].map((_, i) => <circle key={i} cx={-36 + i * 12} cy={-14 + Math.abs(i - 3) * 5} r={3} fill="#7bb6d6" />)}
      <circle cx={0} cy={-38} r={17} fill="#fff4f0" stroke={OUT} strokeWidth={5} /></g>)}
    <rect x={-140} y={-80} width={280} height={140} fill="#05040c" opacity={dim} />
  </g>);

// ---------- gafas y camándula de la abuela sobre el mantel ----------
export const Gafas: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <ellipse cx={0} cy={18} rx={150} ry={30} fill="#000" opacity={0.25} />
  <path d="M-140 0 Q-100 -40 -40 -10 M140 0 Q100 -40 40 -10" stroke="#c8b27a" strokeWidth={6} fill="none" />
  <ellipse cx={-62} cy={0} rx={48} ry={34} fill="#ffffff" opacity={0.18} stroke="#c8b27a" strokeWidth={7} /><ellipse cx={62} cy={0} rx={48} ry={34} fill="#ffffff" opacity={0.18} stroke="#c8b27a" strokeWidth={7} />
  <path d="M-14 -4 Q0 -14 14 -4" stroke="#c8b27a" strokeWidth={6} fill="none" />
  {[...Array(18)].map((_, i) => { const a = i / 18 * 6.283; return <circle key={i} cx={210 + Math.cos(a) * 60} cy={6 + Math.sin(a) * 24} r={7} fill="#8a4f2a" stroke={OUT} strokeWidth={2} />; })}
  <path d="M210 30 V70 M196 52 H224" stroke="#d9b35a" strokeWidth={7} strokeLinecap="round" />
</g>);

// ---------- radio de pilas (plano general o de cerca) ----------
export const Radio: React.FC<{t: number; x: number; y: number; s?: number; amp?: number; tune?: number; glow?: number}> = ({t, x, y, s = 1, amp = 0, tune = 1, glow = 1}) => {
  const fq = lerp(96.2, 88.7, ease(tune)) + (tune < 1 ? Math.sin(t * 9) * 0.3 * (1 - tune) : 0); const nx = -190 + (fq - 88) / (108 - 88) * 380;
  const pulse = 1 + 0.035 * amp;
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={250} rx={330} ry={40} fill="#000" opacity={0.35} />
    <path d="M150 -230 L330 -560" stroke="#c9ccd6" strokeWidth={9} strokeLinecap="round" /><circle cx={330} cy={-560} r={11} fill="#c9ccd6" />
    <path d="M-210 -230 Q-210 -330 -120 -330 H120 Q210 -330 210 -230" stroke="#3a2416" strokeWidth={22} fill="none" />
    <rect x={-300} y={-240} width={600} height={480} rx={50} fill="#7a3f22" stroke={OUT} strokeWidth={10} />
    <rect x={-300} y={-240} width={600} height={480} rx={50} fill="url(#em-leather)" opacity={0.5} />
    {[...Array(9)].map((_, i) => <circle key={i} cx={-272} cy={-200 + i * 50} r={4} fill="#d8b98a" />)}
    {[...Array(9)].map((_, i) => <circle key={'r' + i} cx={272} cy={-200 + i * 50} r={4} fill="#d8b98a" />)}
    {/* rejilla del parlante */}
    <g transform={`translate(-60,60) scale(${pulse})`}>
      <circle r={150} fill="#c9ccd6" stroke={OUT} strokeWidth={8} /><circle r={130} fill="#3b3a44" />
      {[...Array(9)].map((_, r) => [...Array(Math.max(1, r * 6))].map((_, i) => { const a = i / Math.max(1, r * 6) * 6.283; return <circle key={r + '-' + i} cx={Math.cos(a) * r * 15} cy={Math.sin(a) * r * 15} r={4.5} fill="#15141b" />; }))}
      <circle r={130} fill={YEMA} opacity={0.12 * amp} />
    </g>
    {/* dial */}
    <rect x={-230} y={-200} width={460} height={110} rx={18} fill="#2a1c12" stroke={OUT} strokeWidth={7} />
    <rect x={-215} y={-188} width={430} height={86} rx={12} fill={YEMA} opacity={0.55 + 0.45 * glow} />
    <rect x={-215} y={-188} width={430} height={86} rx={12} fill="#fff3c0" opacity={0.25 * glow} />
    {[88, 92, 96, 100, 104, 108].map((v, i) => <text key={v} x={-190 + i * 76} y={-128} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={22} fill="#5a3410">{v}</text>)}
    {[...Array(21)].map((_, i) => <path key={i} d={`M${-190 + i * 19} -112 V${i % 2 ? -104 : -98}`} stroke="#5a3410" strokeWidth={3} />)}
    <path d={`M${nx} -186 V-104`} stroke="#d2231f" strokeWidth={6} />
    {/* perillas */}
    {[[170, 20], [170, 150]].map(([kx, ky], i) => <g key={i} transform={`translate(${kx},${ky}) rotate(${i === 0 ? (1 - tune) * 280 + t * 0 : 30})`}>
      <circle r={52} fill="#d9d4c7" stroke={OUT} strokeWidth={7} />{[...Array(16)].map((_, j) => { const a = j / 16 * 6.283; return <path key={j} d={`M${Math.cos(a) * 44} ${Math.sin(a) * 44} L${Math.cos(a) * 52} ${Math.sin(a) * 52}`} stroke="#8d877a" strokeWidth={4} />; })}
      <path d="M0 -40 V-16" stroke="#c9452f" strokeWidth={7} strokeLinecap="round" /></g>)}
    <text x={170} y={238} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={20} fill="#e8c890" opacity={0.7}>AM · FM</text>
  </g>);
};
export const RadioDefs: React.FC = () => (<defs>
  <pattern id="em-leather" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.6" fill="#3a1c0c" /><circle cx="10" cy="9" r="1.2" fill="#a2603a" /></pattern>
  <linearGradient id="em-dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f1d4a" /><stop offset="0.55" stopColor={CIRUELA} /><stop offset="1" stopColor={ROSA} /></linearGradient>
  <radialGradient id="em-yema" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor={YEMA} stopOpacity="0.55" /><stop offset="1" stopColor={YEMA} stopOpacity="0" /></radialGradient>
  <pattern id="em-tile" width="120" height="120" patternUnits="userSpaceOnUse"><rect width="120" height="120" fill={TERRA} /><path d="M0 0 H120 V120" stroke={TERRA2} strokeWidth="6" fill="none" /><rect x="10" y="10" width="40" height="30" fill="#c4683f" opacity="0.4" /></pattern>
  <pattern id="em-cuadros" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#f4ece0" /><rect width="20" height="40" fill="#d6353a" opacity="0.65" /><rect width="40" height="20" fill="#d6353a" opacity="0.65" /></pattern>
  <pattern id="em-crochet" width="36" height="36" patternUnits="userSpaceOnUse"><rect width="36" height="36" fill="#efe6d4" /><circle cx="18" cy="18" r="9" fill="none" stroke="#d8ccb3" strokeWidth="3" /><circle cx="0" cy="0" r="5" fill="#d8ccb3" /></pattern>
</defs>);

// ---------- la cocina en plano general ----------
export const Cocina: React.FC<{t: number; door?: number; slip?: number; ring?: number; amp?: number; dawn?: number; radio?: boolean; tune?: number}> = ({t, door = 0, slip = 0, ring = 0, amp = 0, dawn = 0.3, radio = true, tune = 1}) => {
  const steam = (i: number) => { const p = ((t * 0.35) + i / 3) % 1; return <path key={i} d={`M${965 + Math.sin(p * 6 + i) * 16} ${1000 - p * 210} q14 -30 0 -60`} stroke="#ffffff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={(1 - p) * 0.35} />; };
  return (<g>
    <RadioDefs />
    {/* pared de añil */}
    <rect x={-200} y={-200} width={1480} height={1460} fill={ANIL} />
    {[...Array(14)].map((_, i) => <rect key={i} x={rnd(i) * 1080} y={rnd(i + 9) * 1100} width={60 + rnd(i + 3) * 140} height={18 + rnd(i + 4) * 30} rx={12} fill="#5d64a3" opacity={0.45} />)}
    <rect x={-200} y={1150} width={1480} height={110} fill={ANIL2} />
    {/* ventana con reja (madrugada) */}
    <rect x={850} y={300} width={190} height={290} fill="url(#em-dawn)" stroke="#2a1c12" strokeWidth={14} />
    <rect x={850} y={300} width={190} height={290} fill="#000" opacity={0.35 * (1 - dawn)} />
    <circle cx={1000} cy={360} r={5} fill="#fff" opacity={0.7} />
    <path d="M850 530 Q900 505 950 520 Q1000 495 1040 510 V590 H850 Z" fill="#2a1f44" />
    {[0, 1, 2].map(i => <path key={i} d={`M${897 + i * 48} 300 V590`} stroke="#1a1410" strokeWidth={8} />)}
    <path d="M850 430 H1040" stroke="#1a1410" strokeWidth={8} />
    {/* pasillo hacia el cuarto de atrás */}
    <path d="M450 1150 V560 Q450 470 580 470 H670 Q800 470 800 560 V1150 Z" fill={ANIL3} stroke="#232548" strokeWidth={14} />
    <path d="M450 1150 L565 1000 V650 L450 560 Z" fill="#33376a" /><path d="M800 1150 L685 1000 V650 L800 560 Z" fill="#262a55" />
    <path d="M450 1150 L565 1000 H685 L800 1150 Z" fill={TERRA2} />
    <circle cx={625} cy={590} r={10} fill={YEMA} opacity={0.5} />
    {/* puerta del fondo */}
    <rect x={565} y={650} width={120} height={350} fill="#05040c" />
    <g transform={`translate(565,650)`}><rect x={0} y={0} width={120 * (1 - door * 0.82)} height={350} fill="#2f6b5a" stroke="#10241e" strokeWidth={5} />
      {[1, 2].map(i => <path key={i} d={`M${i * 40 * (1 - door * 0.82)} 0 V350`} stroke="#24564a" strokeWidth={4} />)}</g>
    {slip > 0 && <g opacity={slip}><Pantuflas x={625} y={985} s={0.4} dim={0.1} /></g>}
    <rect x={565} y={650} width={120} height={350} fill="#000" opacity={0.12} />
    {/* teléfono fijo en la pared */}
    <Telefono t={t} x={150} y={620} s={0.62} ring={ring} />
    {/* estufa y greca */}
    <rect x={845} y={1000} width={400} height={260} fill="#d9d2c4" stroke={OUT} strokeWidth={10} />
    <rect x={865} y={1020} width={360} height={30} fill="#3a3a44" />
    <path d="M930 1000 L945 900 H995 L1010 1000 Z" fill="#b8bcc6" stroke={OUT} strokeWidth={7} /><path d="M945 900 L970 870 L995 900" fill="#9ea3ae" stroke={OUT} strokeWidth={6} />
    {[0, 1, 2].map(steam)}
    <ellipse cx={970} cy={1012} rx={60} ry={8} fill="#4a8cff" opacity={0.5 + 0.2 * Math.sin(t * 20)} />
    {/* piso de baldosa */}
    <rect x={-200} y={1250} width={1480} height={900} fill="url(#em-tile)" />
    {/* mesa con mantel de crochet */}
    <rect x={-200} y={1330} width={1480} height={800} fill="#5a3320" />
    <rect x={-200} y={1300} width={1480} height={70} fill="url(#em-crochet)" stroke={OUT} strokeWidth={8} />
    {[...Array(26)].map((_, i) => <path key={i} d={`M${-200 + i * 60} 1370 q30 34 60 0`} stroke="#efe6d4" strokeWidth={9} fill="none" />)}
    {radio && <><circle cx={215} cy={1120} r={380} fill="url(#em-yema)" /><Radio t={t} x={215} y={1110} s={0.66} amp={amp} tune={tune} /></>}
    <Gafas x={690} y={1310} s={0.85} />
  </g>);
};

// ---------- la cabina de la emisora ----------
export const Cabina: React.FC<{t: number; line?: number; fader?: number; lean?: number; dark?: number}> = ({t, line = 1, fader = 0.6, lean = 0, dark = 0}) => {
  const blink = line > 0 && (t * 2.2) % 1 < 0.55;
  return (<g>
    <rect x={-200} y={-200} width={1480} height={2320} fill="#4a2c1c" />
    {[...Array(12)].map((_, i) => <rect key={i} x={-200 + i * 130} y={-200} width={120} height={1500} fill={i % 2 ? '#553322' : '#4e2f1f'} />)}
    {[...Array(6)].map((_, r) => [...Array(8)].map((_, c) => <path key={r + '-' + c} d={`M${60 + c * 130} ${520 + r * 110} l60 -40 l60 40 l-60 40 Z`} fill="#3a2216" opacity={0.6} />))}
    {/* letrero AL AIRE */}
    <g transform="translate(540,250)"><rect x={-260} y={-80} width={520} height={160} rx={26} fill="#2a1410" stroke={OUT} strokeWidth={10} />
      <rect x={-236} y={-58} width={472} height={116} rx={16} fill={'#ff2b2b'} opacity={0.95} />
      <rect x={-236} y={-58} width={472} height={116} rx={16} fill="#ffd0c0" opacity={0.25 + 0.1 * Math.sin(t * 7)} />
      <text x={0} y={26} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={76} fill="#fff">AL AIRE</text>
      <circle cx={0} cy={0} r={340} fill="#ff2b2b" opacity={0.12} /></g>
    {/* banderín de la emisora */}
    <g transform={`translate(${540 + lean * 30},${760})`}>
      <path d="M-14 160 V560" stroke="#2a2a30" strokeWidth={22} />
      <path d="M-260 520 Q-14 470 230 520" stroke="#2a2a30" strokeWidth={18} fill="none" />
      <rect x={-150} y={-210} width={290} height={380} rx={140} fill="#3c3c46" stroke={OUT} strokeWidth={10} />
      {[...Array(14)].map((_, i) => <path key={i} d={`M-120 ${-160 + i * 24} H110`} stroke="#25252c" strokeWidth={8} />)}
      <rect x={-170} y={60} width={330} height={120} rx={18} fill="#e8b33a" stroke={OUT} strokeWidth={8} />
      <text x={-5} y={112} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={34} fill="#3a1c0c">ECOS DEL VALLE</text>
      <text x={-5} y={158} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={38} fill="#3a1c0c">88.7 FM</text>
    </g>
    {/* audífonos colgados */}
    <g transform="translate(160,860)"><path d="M-70 0 Q0 -110 70 0" stroke="#1a1a20" strokeWidth={18} fill="none" /><rect x={-95} y={-10} width={50} height={90} rx={18} fill="#22222a" /><rect x={45} y={-10} width={50} height={90} rx={18} fill="#22222a" /></g>
    {/* consola */}
    <path d="M-200 1250 L1280 1250 L1280 2120 L-200 2120 Z" fill="#2b2b33" />
    <path d="M-200 1250 L1280 1250 L1280 1300 L-200 1300 Z" fill="#3b3b45" />
    {[...Array(6)].map((_, i) => <g key={i} transform={`translate(${130 + i * 165},1380)`}>
      <rect x={-12} y={0} width={24} height={300} rx={10} fill="#111116" />
      <rect x={-46} y={(i === 2 ? 1 - fader : 0.4 + 0.2 * rnd(i)) * 240} width={92} height={56} rx={10} fill={i === 2 ? '#e8e2d2' : '#9a9aa4'} stroke={OUT} strokeWidth={5} />
      <circle cx={0} cy={-36} r={18} fill={i < 3 ? '#4ad66d' : '#3a3a44'} opacity={i < 3 ? 0.6 + 0.4 * Math.abs(Math.sin(t * 9 + i)) : 1} /></g>)}
    {/* líneas del teléfono */}
    <g transform="translate(540,1760)">{['LÍNEA 1', 'LÍNEA 2', 'LÍNEA 3'].map((l, i) => <g key={l} transform={`translate(${(i - 1) * 300},0)`}>
      <rect x={-130} y={-50} width={260} height={100} rx={18} fill={i === 0 && blink ? '#ffcf3a' : '#4a4a55'} stroke={OUT} strokeWidth={6} />
      <text x={0} y={16} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={42} fill={i === 0 && blink ? '#3a1c0c' : '#8a8a96'}>{l}</text></g>)}</g>
    <rect x={-200} y={-200} width={1480} height={2320} fill="#000" opacity={dark} />
  </g>);
};

// ---------- la mamá ----------
export const Mama: React.FC<{t: number; x: number; y: number; s?: number; shock?: number; drop?: number}> = ({t, x, y, s = 1, shock = 0, drop = 0}) => {
  const sk = '#9c6a48', skd = '#7e5236'; const tr = shock > 0.5 ? Math.sin(t * 38) * 3 : 0; const bl = ((t + 0.7) % 3.1) < 0.1 && shock < 0.5 ? 0.12 : 1;
  const ey = 30 + 14 * shock;
  return (<g transform={`translate(${x + tr},${y}) scale(${s})`}>
    {/* cuerpo: blusa blanca y delantal de cuadros */}
    <path d="M-280 700 Q-290 330 -150 280 L150 280 Q290 330 280 700 L280 1100 L-280 1100 Z" fill="#f2ede4" stroke={OUT} strokeWidth={11} />
    <path d="M-190 420 Q0 380 190 420 L210 1100 L-210 1100 Z" fill="url(#em-cuadros)" stroke={OUT} strokeWidth={9} />
    <path d="M-130 320 Q0 470 130 320" stroke="#d6353a" strokeWidth={14} fill="none" />
    {/* brazo derecho (de ella) que suelta la taza */}
    <path d={`M190 360 Q300 470 ${300} ${560 + 40 * shock}`} stroke={OUT} strokeWidth={104} fill="none" strokeLinecap="round" />
    <path d={`M190 360 Q300 470 ${300} ${560 + 40 * shock}`} stroke="#f2ede4" strokeWidth={84} fill="none" strokeLinecap="round" />
    <g transform={`translate(${300},${610 + 40 * shock}) rotate(${-20 + 50 * shock})`}><ellipse cx={0} cy={0} rx={52} ry={44} fill={sk} stroke={OUT} strokeWidth={8} />
      {[0, 1, 2, 3].map(i => <path key={i} d={`M${-30 + i * 20} 30 q${shock * 6} ${20 + shock * 30} ${shock * 10} ${40 + shock * 20}`} stroke={sk} strokeWidth={20} strokeLinecap="round" fill="none" />)}</g>
    {/* cuello y cara */}
    <rect x={-60} y={180} width={120} height={120} fill={skd} />
    <ellipse cx={0} cy={60} rx={190} ry={215} fill={sk} stroke={OUT} strokeWidth={11} />
    {/* argollas */}
    <circle cx={-190} cy={130} r={30} fill="none" stroke="#e0b440" strokeWidth={8} /><circle cx={190} cy={130} r={30} fill="none" stroke="#e0b440" strokeWidth={8} />
    {/* pañoleta mostaza */}
    <path d="M-205 40 Q-230 -190 0 -200 Q230 -190 205 40 Q180 -70 0 -80 Q-180 -70 -205 40 Z" fill="#d9a21b" stroke={OUT} strokeWidth={10} />
    {[...Array(9)].map((_, i) => <circle key={i} cx={-150 + i * 38} cy={-120 + Math.abs(i - 4) * 12} r={8} fill="#fff1c4" opacity={0.8} />)}
    <path d="M180 -60 Q290 -30 260 60 Q230 10 190 20" fill="#d9a21b" stroke={OUT} strokeWidth={8} />
    {/* ojos */}
    {[-72, 72].map(cx => <g key={cx}><ellipse cx={cx} cy={40} rx={44} ry={ey * bl} fill="#fff" stroke={OUT} strokeWidth={7} />
      {bl > 0.5 && <><circle cx={cx + (shock ? 0 : 8)} cy={40} r={20 - 6 * shock} fill="#2a1810" /><circle cx={cx + 6} cy={32} r={6} fill="#fff" /></>}</g>)}
    <path d={`M-120 ${-14 - 26 * shock} Q-72 ${-34 - 30 * shock} -30 ${-16 - 22 * shock} M30 ${-16 - 22 * shock} Q72 ${-34 - 30 * shock} 120 ${-14 - 26 * shock}`} stroke={OUT} strokeWidth={11} fill="none" strokeLinecap="round" />
    <path d="M-10 70 Q0 100 16 74" stroke={skd} strokeWidth={9} fill="none" strokeLinecap="round" />
    {shock > 0.4 ? <ellipse cx={0} cy={160} rx={34 * shock} ry={42 * shock} fill="#4a1414" stroke={OUT} strokeWidth={7} /> : <path d="M-50 150 Q0 172 50 150" stroke="#7a2a2a" strokeWidth={10} fill="none" strokeLinecap="round" />}
    {/* la taza */}
    {drop < 1 && <g transform={`translate(${300 + drop * 40},${560 + 40 * shock + drop * drop * 780}) rotate(${drop * 160})`}><Taza /></g>}
  </g>);
};
export const Taza: React.FC<{broken?: number}> = ({broken = 0}) => broken ? null : (<g>
  <path d="M-48 -50 H48 L40 40 Q0 58 -40 40 Z" fill="#f3efe6" stroke={OUT} strokeWidth={7} /><path d="M48 -30 Q86 -20 76 10 Q66 32 42 24" stroke="#f3efe6" strokeWidth={14} fill="none" />
  <path d="M48 -30 Q86 -20 76 10 Q66 32 42 24" stroke={OUT} strokeWidth={4} fill="none" opacity={0.6} />
  <ellipse cx={0} cy={-50} rx={48} ry={12} fill="#4a2410" stroke={OUT} strokeWidth={5} /><path d="M-40 -16 H40" stroke="#2f6b5a" strokeWidth={8} />
</g>);
// astillas y tinto en la baldosa
export const Astillas: React.FC<{k: number; x: number; y: number}> = ({k, x, y}) => (<g transform={`translate(${x},${y})`}>
  <ellipse cx={0} cy={0} rx={60 + 240 * ease(k * 1.4)} ry={16 + 60 * ease(k * 1.4)} fill="#3a1a08" opacity={0.85} />
  {[...Array(9)].map((_, i) => { const a = rnd(i) * 3.14 + 3.14; const d = 40 + 300 * ease(k * 2.2) * (0.4 + rnd(i + 5)); return <path key={i} transform={`translate(${Math.cos(a) * d},${Math.sin(a) * d * 0.25 - 10}) rotate(${rnd(i + 2) * 360})`} d="M-22 -10 L18 -16 L26 8 L-10 14 Z" fill="#f3efe6" stroke={OUT} strokeWidth={4} />; })}
</g>);

// ---------- Esteban ----------
export const Esteban: React.FC<{t: number; x: number; y: number; s?: number; look?: number; mouth?: 'closed' | 'o' | 'talk' | 'tight'; glow?: number; amp?: number; fear?: number}> = ({t, x, y, s = 1, look = 0, mouth = 'closed', glow = 0, amp = 0, fear = 0}) => {
  const sk = '#8c5a3c', skd = '#6e432a'; const bl = ((t + 1.3) % 3.4) < 0.1 && fear < 0.6 ? 0.12 : 1; const tr = fear > 0.5 ? Math.sin(t * 34) * 2.5 : 0;
  const ey = 30 + 16 * fear; const pr = 22 - 8 * fear;
  return (<g transform={`translate(${x + tr},${y}) scale(${s})`}>
    {/* camiseta esqueleto vinotinto */}
    <path d="M-300 700 Q-300 330 -170 290 L170 290 Q300 330 300 700 L300 1100 L-300 1100 Z" fill={sk} stroke={OUT} strokeWidth={11} />
    <path d="M-170 300 Q-150 430 -200 540 L-210 1100 L210 1100 L200 540 Q150 430 170 300 Q0 420 -170 300 Z" fill="#7a1f33" stroke={OUT} strokeWidth={10} />
    <path d="M-90 300 Q0 420 90 300" stroke="#e0b440" strokeWidth={6} fill="none" /><circle cx={0} cy={410} r={14} fill="#e0b440" stroke={OUT} strokeWidth={4} />
    <rect x={-62} y={180} width={124} height={130} fill={skd} />
    <ellipse cx={0} cy={50} rx={200} ry={225} fill={sk} stroke={OUT} strokeWidth={11} />
    {/* pelo: corte bajito con raya */}
    <path d="M-200 30 Q-215 -180 0 -190 Q215 -180 200 30 Q190 -60 120 -95 Q40 -120 -40 -112 L-60 -80 Q-150 -90 -200 30 Z" fill="#1a0f0a" stroke={OUT} strokeWidth={8} />
    <path d="M-40 -112 L-70 -60" stroke="#6e432a" strokeWidth={6} />
    {/* orejas y arete */}
    <ellipse cx={-204} cy={60} rx={30} ry={46} fill={sk} stroke={OUT} strokeWidth={8} /><ellipse cx={204} cy={60} rx={30} ry={46} fill={sk} stroke={OUT} strokeWidth={8} />
    <circle cx={-210} cy={112} r={16} fill="none" stroke="#d9dbe3" strokeWidth={6} />
    {/* luz del radio desde abajo */}
    <ellipse cx={-80} cy={200} rx={260} ry={200} fill="url(#em-yema)" opacity={0.45 * glow} />
    {[-76, 76].map(cx => <g key={cx}><ellipse cx={cx} cy={30} rx={46} ry={ey * bl} fill="#fff" stroke={OUT} strokeWidth={7} />
      {bl > 0.5 && <><circle cx={cx + look * 18} cy={30} r={pr} fill="#24150d" /><circle cx={cx + look * 18 + 7} cy={22} r={6} fill="#fff" />{glow > 0 && <circle cx={cx + look * 18 - 6} cy={38} r={5} fill={YEMA} opacity={glow} />}</>}</g>)}
    <path d={`M-126 ${-28 - 24 * fear} Q-78 ${-48 - 26 * fear} -32 ${-30 - 20 * fear} M32 ${-30 - 20 * fear} Q78 ${-48 - 26 * fear} 126 ${-28 - 24 * fear}`} stroke={OUT} strokeWidth={13} fill="none" strokeLinecap="round" />
    <path d="M-12 60 Q0 96 18 66" stroke={skd} strokeWidth={9} fill="none" strokeLinecap="round" />
    {/* bigotico ralo */}
    <path d="M-62 120 Q0 104 62 120" stroke="#2a1a10" strokeWidth={9} fill="none" strokeDasharray="6 7" strokeLinecap="round" />
    {mouth === 'o' ? <ellipse cx={0} cy={160} rx={26} ry={32} fill="#3a1010" stroke={OUT} strokeWidth={6} />
      : mouth === 'talk' ? <ellipse cx={0} cy={158} rx={40} ry={8 + 18 * amp} fill="#3a1010" stroke={OUT} strokeWidth={6} />
      : mouth === 'tight' ? <path d="M-46 160 Q0 150 46 160" stroke="#5a1f1f" strokeWidth={11} fill="none" strokeLinecap="round" />
      : <path d="M-44 156 Q0 170 44 156" stroke="#5a1f1f" strokeWidth={10} fill="none" strokeLinecap="round" />}
  </g>);
};

// ---------- el pasillo hasta la puerta del cuarto de atrás ----------
export const Pasillo: React.FC<{t: number; open?: number; slip?: number; step?: number; dark?: number}> = ({t, open = 0, slip = 0, step = 0, dark = 0}) => {
  const bulb = 0.85 + 0.15 * Math.sin(t * 3.1) * Math.sin(t * 7.3);
  return (<g>
    <rect x={-200} y={-200} width={1480} height={2320} fill="#1e2046" />
    <path d="M-200 -200 L330 520 L330 1340 L-200 2120 Z" fill="#363b72" /><path d="M1280 -200 L750 520 L750 1340 L1280 2120 Z" fill="#2c3062" />
    <path d="M-200 -200 L1280 -200 L750 520 L330 520 Z" fill="#262a58" />
    <path d="M-200 2120 L330 1340 H750 L1280 2120 Z" fill="url(#em-tile)" /><path d="M-200 2120 L330 1340 H750 L1280 2120 Z" fill="#000" opacity={0.35} />
    {[...Array(7)].map((_, i) => { const k = i / 6; return <path key={i} d={`M${lerp(-200, 330, 1 - k * k * 0 - (1 - k))} ${lerp(2120, 1340, k)} H${lerp(1280, 750, k)}`} stroke={TERRA2} strokeWidth={6} opacity={0.6} />; })}
    {/* bombillo pelado */}
    <path d="M540 -200 V250" stroke="#111" strokeWidth={6} /><circle cx={540} cy={280} r={32} fill={YEMA} opacity={0.8 * bulb} /><circle cx={540} cy={280} r={180} fill={YEMA} opacity={0.12 * bulb} />
    {/* marco y puerta verde de tablas */}
    <rect x={360} y={560} width={360} height={780} fill="#05040a" stroke="#14102a" strokeWidth={18} />
    {/* adentro: oscuridad y apenas el borde de la cama */}
    <path d="M380 1200 L520 1150 H700 V1330 H380 Z" fill="#0b0a16" opacity={open} />
    <g transform="translate(370,570)">
      <g transform={`scale(${1 - open * 0.78},1)`}><rect x={0} y={0} width={340} height={760} fill="#2f6b5a" stroke="#10241e" strokeWidth={8} />
        {[1, 2, 3].map(i => <path key={i} d={`M${i * 85} 0 V760`} stroke="#24564a" strokeWidth={6} />)}
        <path d="M20 120 H320 M20 640 H320" stroke="#24564a" strokeWidth={14} />
        <circle cx={300} cy={400} r={16} fill="#c8a050" stroke={OUT} strokeWidth={4} />
        {/* palma bendita en cruz */}
        <g transform="translate(170,250)"><path d="M0 -70 V90 M-50 -10 H50" stroke="#c9b26a" strokeWidth={16} strokeLinecap="round" /><path d="M0 -70 V90 M-50 -10 H50" stroke="#a58c45" strokeWidth={5} strokeLinecap="round" /></g>
      </g></g>
    {/* luz de la cocina en el piso */}
    <path d="M330 2120 L470 1340 H610 L750 2120 Z" fill={YEMA} opacity={0.06} />
    {slip > 0 && <g opacity={slip}><Pantuflas x={540} y={1290 + step * 40} s={0.95 + step * 0.15} step={step} dim={0.15} /></g>}
    <rect x={-200} y={-200} width={1480} height={2320} fill="#000" opacity={dark} />
  </g>);
};
