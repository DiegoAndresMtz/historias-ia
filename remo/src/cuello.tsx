// Kit «cuello» (23-dic, para el 25-dic: pregunta gancho ¿cuánto pesa tu cabeza cuando miras el celular?).
// Paleta NUEVA: pared lima-limón con estrellitas berenjena, sofá celeste, acentos tomate; contorno berenjena oscuro.
// Sala (la sala el 25 de diciembre por la mañana: ventana con sol, árbol, guirnalda, sofá celeste; `dim`),
// Kevin (de PERFIL, sentado: pelo crespo alto con raya afeitada, argolla dorada, saco navideño berenjena con zigzag blanco y un pino,
//   sudadera gris, tenis amarillos; `a` grados de inclinación de la cabeza 0–60 (el cuello pivota), `glow` luz del celular, `mood` calm/ugh/happy, `look`),
// Tomasito (el primito de 8 años en pijama verde de cohetes, crespito castaño; se sienta en la nuca: `sit`, `arms`),
// Dial (báscula de aguja «PESO EN TU CUELLO» 0–30 kg: `v`), Arco (transportador en el cuello con los grados), Flecha (fuerza sobre la nuca: `v` kg),
// Pariente (familiar sentado de perfil para el sofá largo: `hair` bun/cap/bald/long, `col`, `a`), Reloj (4 h al día).
import React from 'react';
import {clamp, ease} from './kit';
export const OUT = '#2a1030';
const F = 'Montserrat';
export const lerp = (a: number, b: number, k: number) => a + (b - a) * clamp(k);
export const rnd = (i: number) => { const x = Math.sin(i * 77.7 + 13.1) * 43758.5453; return x - Math.floor(x); };
export const LIMA = '#cfe85c', BER = '#4a2346', CEL = '#7fd3f0', TOM = '#ff5a3c', AMA = '#ffd23a';
// grados → kilos (Hansraj 2014): 0→5, 15→12, 30→18, 45→22, 60→27
export const KG = (a: number) => { const P = [[0, 5], [15, 12], [30, 18], [45, 22], [60, 27]]; for (let i = 1; i < P.length; i++) if (a <= P[i][0]) { const k = (a - P[i - 1][0]) / (P[i][0] - P[i - 1][0]); return P[i - 1][1] + (P[i][1] - P[i - 1][1]) * k; } return 27; };

// ---------- la sala ----------
export const Sala: React.FC<{t: number; dim?: number; sofa?: boolean; wide?: boolean}> = ({t, dim = 0, sofa = true, wide = false}) => (<g>
  <rect x={-200} y={-200} width={1480} height={2320} fill={LIMA} />
  {[...Array(40)].map((_, i) => { const x = (i % 8) * 150 + ((Math.floor(i / 8) % 2) * 75), y = Math.floor(i / 8) * 230 + 60; return <path key={i} d={`M${x} ${y - 16} L${x + 5} ${y - 4} L${x + 17} ${y} L${x + 5} ${y + 4} L${x} ${y + 16} L${x - 5} ${y + 4} L${x - 17} ${y} L${x - 5} ${y - 4} Z`} fill={BER} opacity={0.18} />; })}
  {/* ventana con sol de mañana */}
  <g transform="translate(700,250)"><rect x={0} y={0} width={300} height={380} rx={14} fill="#fff4c9" stroke={OUT} strokeWidth={12} />
    <circle cx={210} cy={110} r={58} fill={AMA} /><path d="M0 270 Q80 230 150 270 T300 260 V380 H0 Z" fill="#8fd06a" />
    <path d="M150 0 V380 M0 190 H300" stroke={OUT} strokeWidth={10} /></g>
  {/* guirnalda */}
  <path d="M-40 120 Q270 240 540 140 T1120 130" stroke="#2f7d4a" strokeWidth={26} fill="none" strokeLinecap="round" />
  {[...Array(9)].map((_, i) => { const x = 40 + i * 125, y = 150 + 40 * Math.sin(i * 1.3); const on = Math.sin(t * 4 + i * 2) > -0.3;
    return <circle key={i} cx={x} cy={y + 22} r={15} fill={[TOM, AMA, CEL][i % 3]} opacity={on ? 1 : 0.45} stroke={OUT} strokeWidth={5} />; })}
  {/* arbolito */}
  <g transform={`translate(${wide ? 960 : 980},1180)`}><path d="M0 -560 L150 -180 L90 -180 L190 60 L-190 60 L-90 -180 L-150 -180 Z" fill="#2f7d4a" stroke={OUT} strokeWidth={12} strokeLinejoin="round" />
    {[[-40, -330], [60, -250], [-90, -60], [80, -20], [0, -150]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={22} fill={[TOM, AMA, CEL, TOM, AMA][i]} stroke={OUT} strokeWidth={6} />)}
    <path d="M0 -620 l14 30 32 4 -24 22 6 32 -28 -16 -28 16 6 -32 -24 -22 32 -4 Z" fill={AMA} stroke={OUT} strokeWidth={6} /><rect x={-36} y={60} width={72} height={70} fill="#8a4a2a" stroke={OUT} strokeWidth={10} /></g>
  {/* piso */}
  <rect x={-200} y={1500} width={1480} height={700} fill="#c98a4f" />
  {[...Array(8)].map((_, i) => <path key={i} d={`M-200 ${1540 + i * 60} H1280`} stroke="#a86d3a" strokeWidth={5} />)}
  <ellipse cx={500} cy={1640} rx={560} ry={80} fill={TOM} opacity={0.85} stroke={OUT} strokeWidth={8} />
  {/* sofá celeste */}
  {sofa && <g><rect x={wide ? -60 : 40} y={1060} width={wide ? 1200 : 760} height={330} rx={60} fill={CEL} stroke={OUT} strokeWidth={14} />
    <rect x={wide ? -80 : 20} y={1280} width={wide ? 1240 : 800} height={230} rx={50} fill="#5fbfe2" stroke={OUT} strokeWidth={14} />
    {!wide && <><rect x={-10} y={1180} width={120} height={330} rx={50} fill={CEL} stroke={OUT} strokeWidth={14} /><rect x={740} y={1180} width={120} height={330} rx={50} fill={CEL} stroke={OUT} strokeWidth={14} /></>}
    <rect x={wide ? -40 : 80} y={1500} width={36} height={60} fill={OUT} /><rect x={wide ? 1080 : 740} y={1500} width={36} height={60} fill={OUT} /></g>}
  <rect x={-200} y={-200} width={1480} height={2320} fill="#120818" opacity={dim} />
</g>);

// ---------- Kevin de perfil (mira a la derecha). Origen = cadera en el sofá ----------
const SK = '#b77a4e', SK_D = '#94603a', SW = BER, SW_D = '#3a1a37', PANT = '#8d8f9e';
export const Kevin: React.FC<{t: number; x: number; y: number; s?: number; a: number; glow?: number; mood?: 'calm' | 'ugh' | 'happy'; look?: number; phone?: boolean}> =
  ({t, x, y, s = 1, a, glow = 1, mood = 'calm', look = 1, phone = true}) => {
  const lean = a * 0.28; // la espalda se encorva un poco con la cabeza
  const bl = ((t + 0.7) % 3.6) < 0.12;
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    {/* piernas: muslo hacia adelante, pantorrilla abajo, tenis */}
    <path d="M-40 0 H250 Q300 0 300 50 V250" stroke={PANT} strokeWidth={130} fill="none" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M-40 0 H250 Q300 0 300 50 V250" stroke={OUT} strokeWidth={146} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={0} />
    <g transform="translate(300,330)"><path d="M-75 -70 H60 Q130 -60 150 0 V20 H-80 Z" fill={AMA} stroke={OUT} strokeWidth={12} strokeLinejoin="round" /><rect x={-82} y={10} width={236} height={22} rx={8} fill="#fff" stroke={OUT} strokeWidth={8} /></g>
    {/* torso que se encorva desde la cadera */}
    <g transform={`rotate(${lean})`}>
      <path d="M-120 20 Q-150 -200 -90 -400 L60 -400 Q120 -260 110 20 Z" fill={SW} stroke={OUT} strokeWidth={14} strokeLinejoin="round" />
      {/* zigzag blanco y pino del saco */}
      <path d="M-128 -250 l30 -30 30 30 30 -30 30 30 30 -30 30 30 30 -30" stroke="#fff" strokeWidth={14} fill="none" strokeLinejoin="round" transform="translate(-5,0)" />
      <path d="M10 -170 l40 80 h-80 Z M10 -130 l46 90 h-92 Z" fill="#3fae5f" stroke={OUT} strokeWidth={6} /><rect x={2} y={-42} width={16} height={22} fill="#8a4a2a" />
      {/* cuello + cabeza: pivote en la base del cuello */}
      <g transform={`translate(-10,-395) rotate(${a - lean})`}>
        <path d="M-50 20 L-50 -110 L45 -110 L50 20 Z" fill={SK_D} stroke={OUT} strokeWidth={12} />
        <g transform="translate(10,-230)">
          {/* pelo crespo alto (atrás) */}
          <path d="M-175 -40 Q-200 -230 -40 -255 Q120 -270 150 -130 Q160 -80 140 -60 L-150 -20 Z" fill="#1d1216" stroke={OUT} strokeWidth={12} />
          {[...Array(14)].map((_, i) => <circle key={i} cx={-170 + (i % 7) * 50} cy={-210 + Math.floor(i / 7) * 60 + (i % 2) * 15} r={30} fill="#2b1b21" />)}
          <path d="M-120 -110 L60 -140" stroke="#6a5a5e" strokeWidth={6} strokeLinecap="round" />
          {/* cara */}
          <path d="M-165 -60 Q-180 110 -60 160 Q60 190 120 120 Q140 90 150 60 L190 40 Q200 20 160 10 L150 -40 Q150 -110 60 -110 L-150 -70 Z" fill={SK} stroke={OUT} strokeWidth={12} strokeLinejoin="round" />
          <ellipse cx={-90} cy={20} rx={38} ry={50} fill={SK} stroke={OUT} strokeWidth={10} /><path d="M-100 0 Q-80 20 -100 40" stroke={SK_D} strokeWidth={7} fill="none" />
          <circle cx={-92} cy={78} r={16} fill="none" stroke={AMA} strokeWidth={7} />
          {/* ojo y ceja */}
          {bl ? <path d="M60 -10 Q85 0 110 -10" stroke={OUT} strokeWidth={8} fill="none" strokeLinecap="round" /> : <>
            <ellipse cx={85} cy={-12} rx={26} ry={30} fill="#fff" stroke={OUT} strokeWidth={7} />
            <circle cx={92 + look * 6} cy={-4 + look * 10} r={14} fill="#2a160e" /><circle cx={97 + look * 6} cy={-9 + look * 10} r={5} fill="#fff" /></>}
          <path d={mood === 'ugh' ? 'M50 -62 Q85 -48 120 -66' : 'M50 -64 Q85 -82 122 -66'} stroke={OUT} strokeWidth={11} fill="none" strokeLinecap="round" />
          {/* boca */}
          {mood === 'happy' ? <path d="M70 90 Q110 120 135 85" stroke={OUT} strokeWidth={9} fill="#7a1f2a" strokeLinecap="round" />
            : mood === 'ugh' ? <path d="M78 104 Q105 88 132 102" stroke={OUT} strokeWidth={9} fill="none" strokeLinecap="round" />
            : <path d="M80 98 Q105 108 130 96" stroke={OUT} strokeWidth={9} fill="none" strokeLinecap="round" />}
          {/* luz del celular en la cara */}
          {phone && <ellipse cx={110} cy={40} rx={110} ry={120} fill={CEL} opacity={0.28 * glow + 0.04 * Math.sin(t * 9)} />}
        </g>
      </g>
      {/* brazo: hombro → codo → manos con el celular */}
      {(() => { const hx = 170 + a * 0.6, hy = -170 + a * 1.4; return (<g>
        <path d={`M-20 -330 Q-30 -170 60 -120 L${hx} ${hy}`} stroke={SW_D} strokeWidth={70} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M-20 -330 Q-30 -170 60 -120 L${hx} ${hy}`} stroke={SW} strokeWidth={54} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {phone && <g transform={`translate(${hx + 30},${hy - 40}) rotate(${-60 + a * 0.6})`}>
          <rect x={-34} y={-70} width={68} height={140} rx={14} fill="#16121c" stroke={OUT} strokeWidth={6} />
          <rect x={-26} y={-60} width={52} height={120} rx={8} fill={CEL} opacity={0.6 + 0.4 * glow} />
          <circle r={90} fill={CEL} opacity={0.15 * glow} /></g>}
        <circle cx={hx + 6} cy={hy} r={30} fill={SK} stroke={OUT} strokeWidth={9} />
      </g>); })()}
    </g>
  </g>);
};
// posición de la nuca de Kevin (para sentar a Tomasito o poner la flecha), en coordenadas de la escena
export const nuca = (x: number, y: number, s: number, a: number) => { const lean = a * 0.28 * Math.PI / 180, ah = a * Math.PI / 180;
  const bx = x + s * (-10 * Math.cos(lean) + 395 * Math.sin(lean)), by = y + s * (-10 * Math.sin(lean) - 395 * Math.cos(lean));
  return {x: bx + s * (-60 * Math.cos(ah) + 120 * Math.sin(ah)), y: by + s * (-60 * Math.sin(ah) - 120 * Math.cos(ah)), bx, by}; };

// ---------- Tomasito (8 años), de perfil, sentado ----------
export const Tomasito: React.FC<{t: number; x: number; y: number; s?: number; arms?: number; rot?: number}> = ({t, x, y, s = 1, arms = 1, rot = 0}) => {
  const PJ = '#3f9a5a', PJ_D = '#2c7343', SKT = '#d9a27a';
  const sw = Math.sin(t * 6) * 10;
  return (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    {/* pierna que cuelga por delante */}
    <path d={`M0 0 L110 20 L${120 + sw * 0.5} 170`} stroke={PJ_D} strokeWidth={62} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={`M0 0 L110 20 L${120 + sw * 0.5} 170`} stroke={PJ} strokeWidth={48} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <ellipse cx={140 + sw * 0.5} cy={195} rx={48} ry={26} fill="#fff" stroke={OUT} strokeWidth={8} />
    {/* cuerpo */}
    <path d="M-60 10 Q-80 -150 -20 -230 L60 -230 Q100 -120 70 10 Z" fill={PJ} stroke={OUT} strokeWidth={10} strokeLinejoin="round" />
    {[[-20, -150], [30, -80], [-30, -40]].map(([cx, cy], i) => <g key={i} transform={`translate(${cx},${cy}) rotate(-35)`}><path d="M0 -22 Q10 -8 10 14 H-10 Q-10 -8 0 -22 Z" fill="#fff" /><path d="M-10 14 l-6 10 M10 14 l6 10" stroke={TOM} strokeWidth={5} /></g>)}
    {/* brazos arriba agarrado del pelo de Kevin */}
    <path d={`M20 -200 Q${90} ${-260 - arms * 30} ${130 + arms * 10} ${-300 - arms * 40}`} stroke={PJ} strokeWidth={40} fill="none" strokeLinecap="round" />
    <circle cx={135 + arms * 10} cy={-305 - arms * 40} r={22} fill={SKT} stroke={OUT} strokeWidth={7} />
    {/* cabeza */}
    <g transform="translate(20,-330)">
      <ellipse rx={110} ry={105} fill={SKT} stroke={OUT} strokeWidth={10} />
      <path d="M-115 -10 Q-120 -110 -10 -118 Q90 -120 110 -50 Q60 -80 20 -70 Q-30 -60 -60 -30 Z" fill="#7a4a26" stroke={OUT} strokeWidth={9} />
      {[...Array(6)].map((_, i) => <circle key={i} cx={-90 + i * 34} cy={-95 + Math.abs(i - 2.5) * 8} r={20} fill="#8c5a30" />)}
      <ellipse cx={-50} cy={10} rx={22} ry={30} fill={SKT} stroke={OUT} strokeWidth={7} />
      <ellipse cx={55} cy={-5} rx={14} ry={18} fill="#2a160e" /><circle cx={59} cy={-10} r={5} fill="#fff" />
      <path d="M60 40 Q85 70 108 35" stroke={OUT} strokeWidth={7} fill="#7a1f2a" />
      <ellipse cx={20} cy={30} rx={20} ry={12} fill="#ff8a7a" opacity={0.6} />
    </g>
  </g>);
};

// ---------- báscula de aguja «PESO EN TU CUELLO» ----------
export const Dial: React.FC<{t: number; x: number; y: number; v: number; s?: number}> = ({t, x, y, v, s = 1}) => {
  const ang = -120 + 240 * clamp(v / 30); const hot = clamp((v - 15) / 12);
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={250} fill={OUT} transform="translate(10,16)" opacity={0.35} />
    <circle r={250} fill="#fffdf2" stroke={OUT} strokeWidth={16} />
    {[...Array(31)].map((_, i) => { const r = (-120 + i * 8) * Math.PI / 180; const L = i % 5 === 0 ? 40 : 20;
      return <line key={i} x1={Math.sin(r) * 210} y1={-Math.cos(r) * 210} x2={Math.sin(r) * (210 - L)} y2={-Math.cos(r) * (210 - L)} stroke={i > 20 ? TOM : OUT} strokeWidth={i % 5 === 0 ? 9 : 5} />; })}
    {[0, 10, 20, 30].map(k => { const r = (-120 + k * 8) * Math.PI / 180; return <text key={k} x={Math.sin(r) * 140} y={-Math.cos(r) * 140 + 16} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={44} fill={OUT}>{k}</text>; })}
    <g transform={`rotate(${ang})`}><path d="M-12 20 L0 -200 L12 20 Z" fill={TOM} stroke={OUT} strokeWidth={6} /></g>
    <circle r={26} fill={OUT} />
    <rect x={-150} y={70} width={300} height={110} rx={22} fill={hot > 0.5 ? TOM : BER} stroke={OUT} strokeWidth={8} />
    <text x={0} y={150} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={76} fill="#fff">{Math.round(v)} KG</text>
    <rect x={-215} y={-338} width={430} height={66} rx={20} fill="#fff" stroke={OUT} strokeWidth={7} /><text x={0} y={-290} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={40} fill={OUT}>PESO EN TU CUELLO</text>
  </g>);
};

// ---------- transportador con los grados, centrado en la base del cuello ----------
export const Arco: React.FC<{x: number; y: number; a: number; r?: number}> = ({x, y, a, r = 330}) => {
  const p = (d: number) => [x + Math.sin(d * Math.PI / 180) * r, y - Math.cos(d * Math.PI / 180) * r];
  const [ex, ey] = p(a);
  return (<g>
    <path d={`M${x} ${y} L${x} ${y - r - 30}`} stroke="#fff" strokeWidth={7} strokeDasharray="18 14" opacity={0.9} />
    {a > 0.5 && <path d={`M${x} ${y - r} A${r} ${r} 0 0 1 ${ex} ${ey}`} stroke={AMA} strokeWidth={16} fill="none" strokeLinecap="round" />}
    {a > 0.5 && <path d={`M${x} ${y} L${ex} ${ey}`} stroke={AMA} strokeWidth={7} strokeDasharray="18 14" />}
    <g transform={`translate(${p(a / 2 + 2)[0] + 60},${p(a / 2 + 2)[1] - 30})`}><rect x={-80} y={-46} width={160} height={84} rx={20} fill={AMA} stroke={OUT} strokeWidth={8} />
      <text x={0} y={18} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={54} fill={OUT}>{Math.round(a)}°</text></g>
  </g>);
};

// ---------- flecha de fuerza sobre la nuca ----------
export const Flecha: React.FC<{x: number; y: number; v: number; rot?: number}> = ({x, y, v, rot = 0}) => {
  const w = 30 + v * 3.2, h = 90 + v * 7;
  return (<g transform={`translate(${x},${y}) rotate(${rot})`}><path d={`M${-w / 2} ${-h - 70} H${w / 2} V-70 H${w} L0 0 L${-w} -70 H${-w / 2} Z`} fill={TOM} stroke={OUT} strokeWidth={10} strokeLinejoin="round" /></g>);
};

// ---------- pariente sentado de perfil (sofá largo) ----------
export const Pariente: React.FC<{t: number; x: number; y: number; s?: number; a?: number; hair?: 'bun' | 'cap' | 'bald' | 'long'; col?: string; skin?: string; tilt?: number}> =
  ({t, x, y, s = 1, a = 60, hair = 'bun', col = TOM, skin = '#c98e62', tilt = 0}) => {
  const lean = a * 0.28;
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-40 0 H200 Q240 0 240 40 V230" stroke="#6b6f82" strokeWidth={110} fill="none" strokeLinejoin="round" strokeLinecap="round" />
    <rect x={180} y={240} width={130} height={50} rx={18} fill="#fff" stroke={OUT} strokeWidth={8} />
    <g transform={`rotate(${lean})`}>
      <path d="M-100 20 Q-130 -170 -80 -340 L50 -340 Q100 -220 90 20 Z" fill={col} stroke={OUT} strokeWidth={12} />
      <g transform={`translate(-10,-335) rotate(${a - lean + tilt})`}>
        <rect x={-38} y={-90} width={76} height={100} fill="#00000033" />
        <g transform="translate(5,-190)">
          {hair === 'long' && <path d="M-140 -40 Q-170 120 -110 200 L-40 200 L-60 -40 Z" fill="#3a2418" stroke={OUT} strokeWidth={10} />}
          <path d="M-130 -40 Q-140 90 -40 125 Q60 150 105 90 L145 40 Q150 25 120 15 L115 -30 Q110 -90 40 -95 L-120 -60 Z" fill={skin} stroke={OUT} strokeWidth={10} strokeLinejoin="round" />
          {hair === 'bun' && <><path d="M-135 -30 Q-140 -130 0 -125 Q100 -120 115 -40 Q40 -70 -60 -40 Z" fill="#cfcfd6" stroke={OUT} strokeWidth={9} /><circle cx={-120} cy={-110} r={48} fill="#cfcfd6" stroke={OUT} strokeWidth={9} /></>}
          {hair === 'cap' && <><path d="M-135 -30 Q-130 -140 10 -130 Q110 -120 118 -40 Z" fill={AMA} stroke={OUT} strokeWidth={9} /><path d="M100 -45 L200 -30 L110 -15 Z" fill={AMA} stroke={OUT} strokeWidth={8} /></>}
          {hair === 'long' && <path d="M-138 -20 Q-140 -130 0 -126 Q100 -120 116 -40 Q30 -80 -50 -50 Z" fill="#3a2418" stroke={OUT} strokeWidth={9} />}
          {hair === 'bald' && <path d="M-130 -40 Q-120 -10 -110 10" stroke="#555" strokeWidth={18} strokeLinecap="round" />}
          <ellipse cx={70} cy={-5} rx={12} ry={15} fill="#2a160e" />
          <path d="M60 80 Q85 90 110 78" stroke={OUT} strokeWidth={7} fill="none" />
          <ellipse cx={90} cy={30} rx={90} ry={100} fill={CEL} opacity={0.25 + 0.04 * Math.sin(t * 9 + x)} />
        </g>
      </g>
      <g transform={`translate(${150 + a * 0.6},${-140 + a * 1.4})`}><rect x={-28} y={-60} width={56} height={116} rx={12} fill="#16121c" transform="rotate(-30)" /><circle r={70} fill={CEL} opacity={0.18} /></g>
    </g>
  </g>);
};

// ---------- reloj de pared: horas al día ----------
export const Reloj: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => {
  const h = 4.5 * clamp(k); const ra = h / 12 * 360;
  return (<g transform={`translate(${x},${y})`}>
    <circle r={170} fill="#fffdf2" stroke={OUT} strokeWidth={14} />
    {h > 0.01 && <path d={`M0 0 L0 -150 A150 150 0 ${ra > 180 ? 1 : 0} 1 ${Math.sin(ra * Math.PI / 180) * 150} ${-Math.cos(ra * Math.PI / 180) * 150} Z`} fill={TOM} opacity={0.75} />}
    {[...Array(12)].map((_, i) => <line key={i} x1={Math.sin(i / 6 * Math.PI) * 150} y1={-Math.cos(i / 6 * Math.PI) * 150} x2={Math.sin(i / 6 * Math.PI) * 128} y2={-Math.cos(i / 6 * Math.PI) * 128} stroke={OUT} strokeWidth={8} />)}
    <line x1={0} y1={0} x2={Math.sin(ra * Math.PI / 180) * 100} y2={-Math.cos(ra * Math.PI / 180) * 100} stroke={OUT} strokeWidth={16} strokeLinecap="round" />
    <circle r={16} fill={OUT} />
  </g>);
};
export {ease};
