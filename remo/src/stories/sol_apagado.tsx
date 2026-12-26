// «El Sol se apagó: ¿cuánto tardas en notarlo?» — PREGUNTA GANCHO (28-dic, tendencia «doomsday»). Guion en stories/sol_apagado/.
// Pantalla partida: arriba «LO QUE PASA» (el espacio: el Sol apagado y la última luz que viaja hacia la Tierra, con cronómetro),
// abajo «LO QUE VES» (la sala de Nora con la ventana, el rayo de sol en el piso y su sombra). Cuadro 0 = final (bucle).
// Paleta nueva: durazno y mostaza de tarde → azul tinta de noche → celeste de escarcha.
import React from 'react';
import {Meta, TL, ramp, ease, clamp} from '../kit';
import {Cam, Banner} from '../info';
import {Tag} from '../deep';
import p1 from '../data/sol_apagado_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const V: React.FC<{children: any; bg?: string}> = ({children, bg}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible', background: bg}}>{children}</svg>;
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const mix = (a: string, b: string, k: number) => {          // mezcla dos colores #rrggbb
  k = clamp(k); const pa = [1, 3, 5].map(i => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map(i => parseInt(b.slice(i, i + 2), 16));
  return '#' + pa.map((x, i) => Math.round(x + (pb[i] - x) * k).toString(16).padStart(2, '0')).join('');
};
const interp = (t: number, k: [number, number][]) => { if (t <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) if (t < k[i][0]) return k[i - 1][1] + (k[i][1] - k[i - 1][1]) * (t - k[i - 1][0]) / (k[i][0] - k[i - 1][0]);
  return k[k.length - 1][1]; };
const OUT = '#1b1420', F = 'Montserrat';

// ---------- arriba: el espacio ----------
const SX = 170, SY = 330, EX = 920, EY = 330;
// p = cuánto ha avanzado la última luz (0 = acaba de apagarse, 1 = llegó a la Tierra). on = el Sol encendido (luz continua).
const Espacio: React.FC<{t: number; p: number; on?: number; sec: number; ice?: number; moonOff?: number; q?: number; label?: string; txt?: string}> = ({t, p, on = 0, sec, ice = 0, moonOff = 0, q = 0, label = 'LO QUE PASA · ESPACIO', txt}) => {
  const x0 = SX + 100 + (EX - 60 - SX - 100) * clamp(p);    // cola de la luz
  const mm = Math.floor(sec / 60), ss = Math.floor(sec % 60);
  const flick = q > 0 ? (Math.sin(t * 9) > 0 ? 1 : 0) : on;
  return (<g>
    <rect x={30} y={70} width={1020} height={520} rx={36} fill="#070a18" stroke="#000" strokeWidth={6} />
    {[...Array(70)].map((_, i) => <circle key={i} cx={50 + rnd(i) * 980} cy={90 + rnd(i + 40) * 480} r={1 + rnd(i + 7) * 2.4} fill="#fff" opacity={0.35 + 0.5 * rnd(i + 3) * (0.7 + 0.3 * Math.sin(t * 2 + i))} />)}
    {/* la luz que viaja: banda amarilla de la cola hasta la Tierra */}
    {(flick > 0 || p < 1) && <g>
      <defs><linearGradient id="beamS" x1="0" x2="1"><stop offset="0" stopColor="#ffd36b" stopOpacity={0.15} /><stop offset="1" stopColor="#fff1b0" stopOpacity={0.85} /></linearGradient></defs>
      <polygon points={`${flick > 0 ? SX + 90 : x0},${SY - 60} ${EX - 50},${EY - 40} ${EX - 50},${EY + 40} ${flick > 0 ? SX + 90 : x0},${SY + 60}`} fill="url(#beamS)" />
      {[...Array(9)].map((_, i) => { const xx = (flick > 0 ? SX + 90 : x0) + ((t * 260 + i * 80) % Math.max(10, EX - 50 - (flick > 0 ? SX + 90 : x0)));
        return <circle key={i} cx={xx} cy={SY - 30 + rnd(i) * 60} r={5} fill="#fff8d0" opacity={0.8} />; })}
    </g>}
    {/* el Sol: encendido (con corona) o apagado (disco negro con borde rojo apagándose) */}
    {flick > 0 ? <g>
      <circle cx={SX} cy={SY} r={150} fill="#ffb02e" opacity={0.25} />
      <circle cx={SX} cy={SY} r={118} fill="#ffc94a" opacity={0.5} />
      <circle cx={SX} cy={SY} r={95} fill="#ffe27a" stroke="#ff9f1c" strokeWidth={8} />
    </g> : <g>
      <circle cx={SX} cy={SY} r={98} fill="none" stroke="#5a1a10" strokeWidth={6} opacity={0.8} />
      <circle cx={SX} cy={SY} r={95} fill="#050507" stroke="#2a0e0a" strokeWidth={4} />
    </g>}
    {q > 0 && <text x={SX} y={SY + 34} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={110} fill={flick ? '#7a3b00' : '#ffd36b'}>?</text>}
    {/* la Tierra (se congela con ice) y la Luna */}
    <g>
      <circle cx={EX} cy={EY} r={58} fill={mix('#2f7fd0', '#e8f4ff', ice)} stroke="#0b1530" strokeWidth={5} />
      <path d={`M${EX - 40} ${EY - 20} q20 -26 44 -10 q14 18 -6 30 q-22 6 -38 -20 Z M${EX + 8} ${EY + 18} q22 -8 34 8 q-10 22 -32 10 Z`} fill={mix('#3c9a4a', '#ffffff', ice)} />
      <circle cx={EX - 18} cy={EY + 110} r={18} fill={mix('#d9d6cc', '#15151a', moonOff)} stroke="#0b1530" strokeWidth={3} />
      <text x={EX} y={EY + 170} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} fill="#9fb0d6">TIERRA</text>
    </g>
    <text x={SX} y={SY + 165} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} fill="#9fb0d6">SOL</text>
    <text x={70} y={125} fontFamily={F} fontWeight={900} fontSize={30} fill="#ffd36b">{label}</text>
    {/* cronómetro */}
    <rect x={390} y={430} width={300} height={110} rx={22} fill="#000" stroke="#ffd36b" strokeWidth={5} />
    <text x={540} y={512} textAnchor="middle" fontFamily="Courier New" fontWeight={700} fontSize={84} fill="#ffd36b">{txt ?? `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`}</text>
  </g>);
};

// ---------- abajo: la sala ----------
// Nora sentada de perfil (mira a la izquierda, hacia la ventana): look 0 = el celular, 1 = la ventana. cold = cobija y vaho.
const Nora: React.FC<{t: number; x: number; y: number; look?: number; shock?: number; cold?: number; dim?: number}> = ({t, x, y, look = 0, shock = 0, cold = 0, dim = 0}) => {
  const br = Math.sin(t * 1.8) * 3, sh = cold > 0 ? Math.sin(t * 40) * 2.5 * cold : 0;
  const hr = -8 + 26 * look;                                 // giro de la cabeza (grados): abajo al celular → arriba a la ventana
  const skin = mix('#c98b62', '#5a6a8a', dim), swe = mix('#2f8f8a', '#1c3a4a', dim), hair = mix('#7a3a1c', '#2a1e2a', dim);
  return (<g transform={`translate(${x + sh},${y})`}>
    {/* banquito */}
    <rect x={-80} y={-20} width={170} height={26} rx={8} fill={mix('#8a5a34', '#2a2430', dim)} stroke={OUT} strokeWidth={5} />
    <path d="M-60 6 L-70 120 M70 6 L80 120" stroke={mix('#6a4426', '#201a24', dim)} strokeWidth={14} />
    {/* piernas */}
    <path d="M-10 -30 L-150 -20 L-160 110" stroke={mix('#2b3a66', '#151c30', dim)} strokeWidth={46} strokeLinecap="round" fill="none" />
    <path d="M-160 110 L-200 118" stroke={OUT} strokeWidth={26} strokeLinecap="round" />
    {/* torso */}
    <path d={`M-40 ${-30} Q-50 ${-200 + br} 0 ${-250 + br} Q60 ${-250 + br} 60 ${-150 + br} L50 -20 Z`} fill={swe} stroke={OUT} strokeWidth={6} />
    {/* brazo con el celular */}
    <path d={`M10 ${-200 + br} Q-40 ${-120 + br} -95 ${-150 + br}`} stroke={swe} strokeWidth={40} strokeLinecap="round" fill="none" />
    <circle cx={-100} cy={-152 + br} r={20} fill={skin} />
    <rect x={-140} y={-210 + br} width={30} height={56} rx={6} fill="#111" transform={`rotate(-20 -125 ${-182 + br})`} />
    <rect x={-137} y={-206 + br} width={24} height={46} rx={4} fill="#9fe3ff" opacity={0.85 * (1 - look * 0.5)} transform={`rotate(-20 -125 ${-182 + br})`} />
    {/* cabeza */}
    <g transform={`rotate(${hr} 10 ${-262 + br})`}>
      <rect x={-6} y={-290 + br} width={30} height={40} fill={skin} />
      <ellipse cx={0} cy={-345 + br} rx={62} ry={70} fill={skin} stroke={OUT} strokeWidth={6} />
      <path d={`M-10 ${-410 + br} Q60 ${-430 + br} 64 ${-350 + br} Q66 ${-300 + br} 40 ${-290 + br} Q50 ${-340 + br} 20 ${-370 + br} Q-20 ${-360 + br} -50 ${-380 + br} Z`} fill={hair} stroke={OUT} strokeWidth={5} />
      <circle cx={52} cy={-405 + br} r={30} fill={hair} stroke={OUT} strokeWidth={5} />
      {/* ojo, ceja, boca (perfil hacia la izquierda) */}
      <ellipse cx={-30} cy={-352 + br} rx={shock ? 11 : 8} ry={shock ? 13 : 6} fill="#fff" stroke={OUT} strokeWidth={3} />
      <circle cx={-34} cy={-352 + br} r={shock ? 6 : 4} fill={OUT} />
      <path d={`M-48 ${-378 + br - shock * 10} L-14 ${-382 + br - shock * 12}`} stroke={OUT} strokeWidth={6} strokeLinecap="round" />
      <path d={`M-62 ${-338 + br} L-70 ${-318 + br} L-58 ${-314 + br}`} fill={skin} stroke={OUT} strokeWidth={4} />
      {shock > 0.3 ? <ellipse cx={-42} cy={-292 + br} rx={9} ry={13} fill="#3a0d14" stroke={OUT} strokeWidth={3} />
        : <path d={`M-52 ${-296 + br} Q-40 ${-290 + br} -28 ${-296 + br}`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />}
    </g>
    {cold > 0 && <g opacity={cold}>
      <path d={`M-70 ${-40} Q-90 ${-250 + br} 0 ${-290 + br} Q90 ${-280 + br} 80 ${-40} Z`} fill={mix('#c4475a', '#5a2a40', dim)} stroke={OUT} strokeWidth={6} />
      {[0, 1, 2].map(i => { const k = ((t * 0.7 + i / 3) % 1); return <circle key={i} cx={-90 - k * 120} cy={-300 + br - k * 40} r={14 + k * 30} fill="#e8f4ff" opacity={0.5 * (1 - k)} />; })}
    </g>}
  </g>);
};

// la sala: ventana con el cielo, el Sol, techos de la ciudad, matera en el alféizar, rayo de sol en el piso con la sombra de Nora
const Sala: React.FC<{t: number; dk?: number; moon?: number; moonOff?: number; frost?: number; look?: number; shock?: number; cold?: number; sunFlick?: number}> =
  ({t, dk = 0, moon = 0, moonOff = 0, frost = 0, look = 0, shock = 0, cold = 0, sunFlick = 0}) => {
  const wall = mix(mix('#f3c99a', '#2a3350', dk), '#9fb8d6', frost * 0.35), floor = mix('#c98a55', '#1d2238', dk);
  const sky0 = mix('#6cc0f0', '#060a18', dk), sky1 = mix('#d6f1fc', '#141c36', dk);
  const sunA = 1 - dk;
  return (<g>
    <defs>
      <linearGradient id="solSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky0} /><stop offset="1" stopColor={sky1} /></linearGradient>
      <clipPath id="solWin"><rect x={250} y={720} width={580} height={560} /></clipPath>
    </defs>
    <rect x={0} y={600} width={1080} height={1320} fill={wall} />
    {/* cuadros de la pared */}
    <rect x={880} y={760} width={150} height={190} fill={mix('#e8a05a', '#232a44', dk)} stroke={OUT} strokeWidth={6} />
    <path d="M900 930 L950 840 L990 900 L1010 870 L1010 930 Z" fill={mix('#3b7a5a', '#1a2234', dk)} />
    {/* ventana */}
    <g clipPath="url(#solWin)">
      <rect x={250} y={720} width={580} height={560} fill="url(#solSky)" />
      {dk > 0.2 && [...Array(40)].map((_, i) => <circle key={i} cx={260 + rnd(i + 3) * 560} cy={730 + rnd(i + 11) * 330} r={1.5 + rnd(i) * 2} fill="#fff" opacity={dk * (0.4 + 0.5 * rnd(i + 5))} />)}
      {sunA > 0 && <g opacity={sunA * (sunFlick > 0 ? (Math.sin(t * 9) > 0 ? 1 : 0.15) : 1)}>
        <circle cx={690} cy={950} r={110} fill="#fff3b0" opacity={0.35} />
        <circle cx={690} cy={950} r={62} fill="#fff6c8" stroke="#ffd36b" strokeWidth={6} />
      </g>}
      {moon > 0 && <g opacity={moon}>
        <circle cx={430} cy={850} r={58} fill={mix('#f1ecd8', '#0d1020', moonOff)} stroke={mix('#cfc8b0', '#1a1e30', moonOff)} strokeWidth={4} />
        {moonOff < 0.5 && [[410, 835, 9], [450, 870, 12], [425, 878, 6]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#d8d0b8" opacity={1 - moonOff * 2} />)}
      </g>}
      {/* techos */}
      {[[250, 1110, 120], [360, 1060, 90], [440, 1140, 150], [580, 1080, 110], [680, 1120, 160], [760, 1050, 80]].map(([x, y, w], i) => <g key={i}>
        <rect x={x} y={y} width={w} height={300} fill={mix(['#c46a4a', '#d98a4a', '#b85a5a', '#c47a3a', '#a8584a', '#cf8a5a'][i], '#0b0f1c', dk)} />
        {[...Array(6)].map((_, j) => <rect key={j} x={x + 14 + (j % 3) * (w / 3.2)} y={y + 24 + Math.floor(j / 3) * 60} width={18} height={26}
          fill={dk > 0.5 ? (rnd(i * 7 + j) > 0.5 ? '#ffd36b' : '#141a2a') : '#7a3a2a'} opacity={0.8} />)}
      </g>)}
      <rect x={612} y={1010} width={34} height={50} fill={mix('#6a4a3a', '#0b0f1c', dk)} />
      {/* escarcha en las esquinas del vidrio */}
      {frost > 0 && <g opacity={frost}>
        {[[250, 720], [830, 720], [250, 1280], [830, 1280]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={170} fill="#e8f6ff" opacity={0.55} />)}
        {[...Array(40)].map((_, i) => { const a = rnd(i) * 6.28, r = 60 + rnd(i + 2) * 140, cx = [250, 830][i % 2], cy = [720, 1280][Math.floor(i / 2) % 2];
          return <path key={'f' + i} d={`M${cx} ${cy} l${Math.cos(a) * r} ${Math.sin(a) * r}`} stroke="#ffffff" strokeWidth={3} opacity={0.7} />; })}
      </g>}
    </g>
    <rect x={250} y={720} width={580} height={560} fill="none" stroke={mix('#f6efe2', '#3a3f58', dk)} strokeWidth={26} />
    <path d="M540 720 L540 1280 M250 1000 L830 1000" stroke={mix('#f6efe2', '#3a3f58', dk)} strokeWidth={16} />
    <rect x={220} y={1280} width={640} height={36} rx={8} fill={mix('#f6efe2', '#3a3f58', dk)} stroke={OUT} strokeWidth={5} />
    {/* matera con la planta */}
    <g transform="translate(320 1280)">
      <path d="M-38 0 L38 0 L50 -80 L-50 -80 Z" fill={mix('#d0603a', '#2a2238', dk)} stroke={OUT} strokeWidth={5} />
      {[[-40, -150, -30], [0, -190, 0], [40, -150, 30], [-20, -120, -50], [25, -125, 50]].map(([x, y, a], i) =>
        <ellipse key={i} cx={x} cy={y} rx={22} ry={60} transform={`rotate(${a + Math.sin(t * 1.3 + i) * 3} ${x} ${y})`} fill={mix(mix('#3fae5a', '#7ad07a', 0.3 * (1 - dk)), '#1b2a30', dk)} stroke={OUT} strokeWidth={4} />)}
      <path d="M0 -80 L0 -170" stroke={mix('#2f7a3a', '#15202a', dk)} strokeWidth={6} />
    </g>
    {/* piso + rayo de sol con la sombra de Nora */}
    <rect x={0} y={1500} width={1080} height={420} fill={floor} />
    {[...Array(7)].map((_, i) => <line key={i} x1={0} y1={1540 + i * 60} x2={1080} y2={1540 + i * 60} stroke={mix('#b07848', '#151a2c', dk)} strokeWidth={3} />)}
    <g opacity={sunA}>
      <polygon points="260,1316 820,1316 1080,1920 120,1920" fill="#fff1c0" opacity={0.18} />
      <polygon points="200,1560 760,1560 960,1900 60,1900" fill="#ffe7a0" opacity={0.45} />
      {/* sombra de Nora (estirada hacia abajo-izquierda) */}
      <path d="M560 1900 L520 1700 Q500 1620 560 1600 Q610 1610 600 1680 L640 1900 Z" fill="#7a4a2a" opacity={0.55} />
      <ellipse cx={555} cy={1595} rx={40} ry={34} fill="#7a4a2a" opacity={0.55} />
    </g>
    <Nora t={t} x={840} y={1640} look={look} shock={shock} cold={cold} dim={dk * 0.8} />
  </g>);
};

const Chip: React.FC<{t: number; t0: number; txt: string; y?: number; bg?: string}> = ({t, t0, txt, y = 18, bg = '#c4302b'}) => {
  const a = ramp(t, t0, 0.2); if (a <= 0) return null;
  return <div style={{position: 'absolute', top: y, width: 1080, textAlign: 'center', opacity: a}}>
    <span style={{display: 'inline-block', background: bg, color: '#fff', fontFamily: F, fontWeight: 900, fontSize: 40, padding: '4px 26px', borderRadius: 14, border: '5px solid #1b1420'}}>{txt}</span></div>;
};
const LoQueVes: React.FC<{dark?: boolean}> = ({dark}) => <div style={{position: 'absolute', top: 1335, left: 40, fontFamily: F, fontWeight: 900, fontSize: 30,
  color: dark ? '#cfd8f0' : '#5a2a10', background: dark ? 'rgba(0,0,0,.4)' : 'rgba(255,255,255,.55)', padding: '4px 16px', borderRadius: 10}}>LO QUE VES · TU VENTANA</div>;

// ---------- reloj simulado (segundos desde que se apagó el Sol) ----------
const useSec = (t: number) => {
  const s02 = L('s02'), s03 = L('s03');
  const wc = s02.words.find(x => x[0].startsWith('cinco'))![1], wo = s03.words.find(x => x[0].startsWith('ocho'))![1], ws = s03.words.find(x => x[0].startsWith('segundos'))![2];
  return interp(t, [[0, 0], [s02.start - 0.3, 22], [wc, 300], [s02.end, 430], [wo, 480], [ws, 500]]);
};

// ---------- escenas ----------
const s01: S = ({t}) => { const sec = useSec(t);
  return (<>
    <V bg="#000"><Sala t={t} look={0} /><Espacio t={t} p={sec / 500} sec={sec} /></V>
    <LoQueVes />
    <Chip t={t} t0={-1} txt="DOOMSDAY" />
    <Banner t={t} t0={-1} big="EL SOL SE APAGÓ" small="¿CUÁNTO TARDAS EN NOTARLO?" y={640} col="#c4302b" fs={84} />
  </>); };
const s02: S = ({t, w}) => { const sec = useSec(t), t0 = L('s02').start;
  return (<>
    <Cam t={t} t0={t0} d={4.2} z0={1.0} z1={1.6} cx={330} cy={1180}><V bg="#000"><Sala t={t} look={0} /></V></Cam>
    <V><Espacio t={t} p={sec / 500} sec={sec} /></V>
    <Tag t={t} t0={w('plantas') - 0.1} x={540} y={1180} txt="SIGUEN COMIENDO LUZ" bg="#fff6c8" col="#1b1420" fs={54} />
    <Tag t={t} t0={w('existe.') - 0.2} x={540} y={1280} txt="DE UN SOL QUE YA NO EXISTE" bg="#1b1420" col="#ffd36b" fs={46} />
  </>); };
const s03: S = ({t, w}) => { const sec = useSec(t), off = w('apaga.') - 0.15, dk = ease(ramp(t, off, 0.35));
  return (<>
    <V bg="#000"><Sala t={t} dk={dk} look={ramp(t, off + 0.2, 0.4)} shock={ramp(t, off + 0.3, 0.2)} /><Espacio t={t} p={sec / 500} sec={sec} /></V>
    <LoQueVes dark={dk > 0.5} />
    <Tag t={t} t0={w('ocho') - 0.1} x={540} y={640} txt="8 MIN 20 S" bg="#ffd36b" col="#1b1420" fs={74} />
    <Tag t={t} t0={w('aviso.') - 0.15} x={540} y={1180} txt="SIN AVISO" bg="#c4302b" col="#fff" fs={64} />
  </>); };
const s04: S = ({t, w}) => { const t0 = L('s04').start, mo = ease(ramp(t, w('Luna,') + 0.15, 0.5));
  return (<>
    <Cam t={t} t0={t0} d={3.8} z0={1.25} z1={1.5} cx={470} cy={900}><V bg="#000"><Sala t={t} dk={1} moon={1} moonOff={mo} look={1} shock={0.5} /></V></Cam>
    <V><Espacio t={t} p={1} sec={500 + (t - t0) * 0.6} moonOff={mo} /></V>
    <Tag t={t} t0={w('solo') - 0.15} x={540} y={1180} txt="SOLO REFLEJABA EL SOL" bg="#0d1020" col="#f1ecd8" fs={52} />
  </>); };
const s05: S = ({t, w}) => { const t0 = L('s05').start, d1 = ramp(t, w('veinte') - 0.2, 0.8), d3 = ramp(t, w('tercero,') - 0.1, 1.2);
  const temp = Math.round(18 - 20 * d1 - 12 * d3);
  return (<>
    <V bg="#000"><Sala t={t} dk={1} moon={1} moonOff={1} frost={0.3 + 0.7 * d3} look={0.6} cold={ramp(t, t0, 0.4)} /><Espacio t={t} p={1} sec={500} ice={d3} moonOff={1} label="DÍAS SIN SOL" txt={d3 > 0.05 ? 'DÍA 3' : 'DÍA 1'} /></V>
    {/* termómetro */}
    <div style={{position: 'absolute', left: 40, top: 760}}>
      <svg width={150} height={560} viewBox="0 0 150 560">
        <rect x={45} y={10} width={60} height={440} rx={30} fill="#eef6ff" stroke={OUT} strokeWidth={6} />
        <rect x={60} y={30 + (1 - clamp((temp + 20) / 45)) * 400} width={30} height={420 - (1 - clamp((temp + 20) / 45)) * 400} fill={temp > 0 ? '#e4572e' : '#4aa3ff'} />
        <circle cx={75} cy={480} r={60} fill={temp > 0 ? '#e4572e' : '#4aa3ff'} stroke={OUT} strokeWidth={6} />
      </svg>
      <div style={{fontFamily: F, fontWeight: 900, fontSize: 60, color: '#fff', WebkitTextStroke: '8px #05080f', paintOrder: 'stroke fill', marginTop: -10}}>{temp} °C</div>
    </div>
    <Tag t={t} t0={w('primer') - 0.1} x={600} y={640} txt="DÍA 1: −20 °C" bg="#eef6ff" col="#1b1420" fs={58} />
    <Tag t={t} t0={w('tercero,') - 0.1} x={600} y={1180} txt="DÍA 3: BAJO CERO" bg="#4aa3ff" col="#fff" fs={58} />
  </>); };
const s06: S = ({t, w}) => { const t0 = L('s06').start;
  return (<>
    <Cam t={t} t0={t0 + 0.6} d={3.4} z0={1.0} z1={1.55} cx={650} cy={880}><V bg="#000"><Sala t={t} look={1} /></V></Cam>
    <V><Espacio t={t} p={0} on={1} sec={480 + (t - t0) * 6} label="LA LUZ QUE VES AHORA" /></V>
    <LoQueVes />
    <Tag t={t} t0={w('ocho') - 0.15} x={540} y={1180} txt="ES DE HACE 8 MINUTOS" bg="#ffd36b" col="#1b1420" fs={60} />
  </>); };
const s07: S = ({t, w}) => { const t0 = L('s07').start;
  return (<>
    <V bg="#000"><Sala t={t} look={1} /><Espacio t={t} p={0} q={1} sec={(t - t0) * 20} label="LO QUE PASA · ESPACIO" /></V>
    <LoQueVes />
    <Banner t={t} t0={w('asegura') - 0.2} big="¿SIGUE AHÍ?" y={640} col="#c4302b" fs={96} />
  </>); };

export const SOL_APAGADO: Record<number, Meta> = {
  1: {title: ['¿Cuánto tardas en notar que el Sol se apagó?', ''], badge: '', audio: 'sol_apagado_p1.m4a', tl: TL1, grain: 0.04, vignette: 0.3, noEnd: true, lastCap: true,
    endcard: ['', '', '', ''], capY: 1440,
    keys: ['sol', 'apagarse', 'sombra', 'cuánto', 'notarlo', 'cinco', 'minutos', 'plantas', 'luz', 'existe', 'ocho', 'veinte', 'segundos', 'cielo', 'apaga',
      'aviso', 'luna', 'día', 'grados', 'tercero', 'planeta', 'cero', 'ventana', 'nadie', 'ahí'],
    scenes: {s01, s02, s03, s04, s05, s06, s07}} as Meta,
};
