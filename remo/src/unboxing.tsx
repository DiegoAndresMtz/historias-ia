// Kit «unboxing» (24-dic, para el 26-dic: DATOS DE MIEDO «3 cosas que vinieron en los regalos de ayer»). Formato NUEVO: unboxing de miedo, vista CENITAL.
// Paleta NUEVA: alfombra gris carbón, papel de regalo AZUL MEDIANOCHE con estrellitas doradas, papel KRAFT, cintas MOSTAZA, puños de saco VERDE JADE;
// los diagramas del cuerpo en azul medianoche con órganos rosado chicle; el peligro siempre en rojo-naranja brasa.
// Piezas: Piso (alfombra con retazos de papel roto, cintas rizadas), Caja (caja de regalo vista desde arriba: `n` etiqueta #n, `paper` mid/kraft,
//   `open` 0→1 la tapa sube hacia la cámara y se corre, `shake`, hijos = lo que hay adentro), Manos (dos manos con puño jade que levantan la tapa: `k`),
//   Pila (pila de botón CR2032 vista de frente: `hot` 0→1 brasa roja + vapor), Vapor, Bolitas (bolitas de hidrogel: `r` radio, `n`), Vaso (vaso de lado:
//   `water` 0→1 chorro y nivel, `g` 0→1 las bolitas crecen ×100), Barriga (silueta de torso con estómago e intestino esquemáticos: `g` bolitas que crecen adentro),
//   Intestino (dos asas de intestino: `k` 0→1 los imanes se buscan, `snap`, `hole` huequito), Iman (bolita imantada plateada), Cuello (perfil de cabeza y cuello con
//   el esófago: `hot` la pila atascada se pone al rojo), Crono (cronómetro 0:00→2:00: `v` 0→1), Juguete (robotico con luces `t`), Adorno (bola de Navidad con luz LED),
//   Control (control remoto), TapaPila (tapita abierta que deja ver la pila resaltada con aro brasa), Arbol (debajo del árbol a ras del piso: luces, regalos).
import React from 'react';
import {clamp, ease} from './kit';
export const OUT = '#141026';
export const MID = '#1d2756', MID2 = '#141b40', ORO = '#f2c14e', KRAFT = '#c99a62', KRAFT2 = '#a87a45', MOS = '#e2a81f', JADE = '#2f9e86', JADE2 = '#22786a',
  ROSA = '#ff8fb1', ROSA2 = '#e0668f', BRASA = '#ff4a1c', CARBON = '#2c2a33', PIEL = '#e0a982', PIEL2 = '#c48a62';
export const lerp = (a: number, b: number, k: number) => a + (b - a) * clamp(k);
export const rnd = (i: number) => { const x = Math.sin(i * 91.3 + 7.7) * 43758.5453; return x - Math.floor(x); };
const F = 'Montserrat';

// patrones de papel
export const Defs: React.FC = () => (<defs>
  <pattern id="ux-mid" width={90} height={90} patternUnits="userSpaceOnUse">
    <rect width={90} height={90} fill={MID} />
    <path d="M22 12 l4 9 10 1 -8 6 3 10 -9 -6 -9 6 3 -10 -8 -6 10 -1 Z" fill={ORO} />
    <circle cx={68} cy={58} r={4} fill={ORO} opacity={0.8} /><circle cx={60} cy={20} r={2.5} fill="#fff" opacity={0.6} />
    <path d="M66 70 l2.5 5 5.5 0.6 -4 3.5 1.2 5.4 -5 -2.9 -5 2.9 1.2 -5.4 -4 -3.5 5.5 -0.6 Z" fill={ORO} opacity={0.9} transform="translate(-40,0)" />
  </pattern>
  <pattern id="ux-kraft" width={60} height={60} patternUnits="userSpaceOnUse">
    <rect width={60} height={60} fill={KRAFT} /><path d="M0 15 H60 M0 45 H60" stroke={KRAFT2} strokeWidth={2} opacity={0.35} />
    <circle cx={15} cy={30} r={6} fill="#fff" opacity={0.9} /><circle cx={45} cy={0} r={6} fill="#fff" opacity={0.9} /><circle cx={45} cy={60} r={6} fill="#fff" opacity={0.9} />
  </pattern>
  <pattern id="ux-rug" width={120} height={120} patternUnits="userSpaceOnUse">
    <rect width={120} height={120} fill={CARBON} /><path d="M0 60 L60 0 L120 60 L60 120 Z" fill="none" stroke="#38353f" strokeWidth={6} />
  </pattern>
  <radialGradient id="ux-hot"><stop offset="0" stopColor="#fff3c0" stopOpacity={1} /><stop offset="0.25" stopColor="#ffb02a" stopOpacity={0.9} /><stop offset="0.6" stopColor={BRASA} stopOpacity={0.55} /><stop offset="1" stopColor={BRASA} stopOpacity={0} /></radialGradient>
  <radialGradient id="ux-metal" cx="0.35" cy="0.3"><stop offset="0" stopColor="#ffffff" /><stop offset="0.45" stopColor="#c9ccd6" /><stop offset="1" stopColor="#7d8191" /></radialGradient>
  <radialGradient id="ux-bead" cx="0.35" cy="0.3"><stop offset="0" stopColor="#ffffff" stopOpacity={0.95} /><stop offset="0.35" stopColor="#ffffff" stopOpacity={0.15} /><stop offset="1" stopColor="#000" stopOpacity={0} /></radialGradient>
  <radialGradient id="ux-bokeh"><stop offset="0" stopColor="#fff" stopOpacity={0.9} /><stop offset="0.4" stopColor="#fff" stopOpacity={0.35} /><stop offset="1" stopColor="#fff" stopOpacity={0} /></radialGradient>
</defs>);

// ---------- alfombra con retazos de papel roto ----------
export const Piso: React.FC<{t: number; dim?: number}> = ({t, dim = 0}) => (<g>
  <rect x={-300} y={-300} width={1680} height={2520} fill="url(#ux-rug)" />
  {[...Array(14)].map((_, i) => { const x = rnd(i) * 1100 - 20, y = rnd(i + 40) * 1950 - 20, r = rnd(i + 80) * 360, s = 0.6 + rnd(i + 9) * 0.8;
    const d = `M0 0 L${120 * s} ${-20 * s} L${150 * s} ${40 * s} L${110 * s} ${60 * s} L${130 * s} ${110 * s} L${20 * s} ${120 * s} L${-10 * s} ${70 * s} Z`;
    return <path key={i} d={d} transform={`translate(${x},${y}) rotate(${r})`} fill={i % 3 === 0 ? 'url(#ux-kraft)' : 'url(#ux-mid)'} stroke={OUT} strokeWidth={4} opacity={0.95} />; })}
  {[...Array(6)].map((_, i) => { const x = rnd(i + 200) * 1000 + 40, y = rnd(i + 300) * 1800 + 60;
    return <path key={'c' + i} d={`M${x} ${y} q30 -40 60 0 t60 0 t60 0`} stroke={MOS} strokeWidth={14} fill="none" strokeLinecap="round" transform={`rotate(${rnd(i + 7) * 180},${x},${y})`} />; })}
  <rect x={-300} y={-300} width={1680} height={2520} fill="#06040c" opacity={dim} />
</g>);

// ---------- caja de regalo vista desde arriba (centro x,y; lado L) ----------
export const Caja: React.FC<{t: number; x: number; y: number; L?: number; n: number; paper?: 'mid' | 'kraft'; open?: number; shake?: number; glow?: number; children?: any}> =
  ({t, x, y, L = 380, n, paper = 'mid', open = 0, shake = 0, glow = 0, children}) => {
  const h = L / 2; const o = ease(open); const sx = shake * Math.sin(t * 47) * 6, sr = shake * Math.sin(t * 39) * 2;
  const fill = paper === 'mid' ? 'url(#ux-mid)' : 'url(#ux-kraft)';
  return (<g transform={`translate(${x + sx},${y}) rotate(${sr})`}>
    {/* sombra */}
    <rect x={-h + 14} y={-h + 20} width={L} height={L} rx={14} fill="#000" opacity={0.4} />
    {/* fondo de la caja (adentro) */}
    <rect x={-h} y={-h} width={L} height={L} rx={12} fill={paper === 'mid' ? MID2 : KRAFT2} stroke={OUT} strokeWidth={8} />
    <rect x={-h + 22} y={-h + 22} width={L - 44} height={L - 44} rx={8} fill="#3a2a1e" />
    {/* papel de seda blanco arrugado */}
    {[...Array(7)].map((_, i) => { const a = i / 7 * Math.PI * 2; return <path key={i} d={`M0 0 L${Math.cos(a) * h * 0.85} ${Math.sin(a) * h * 0.85} L${Math.cos(a + 0.6) * h * 0.8} ${Math.sin(a + 0.6) * h * 0.8} Z`} fill={i % 2 ? '#f4efe6' : '#e2dccf'} stroke="#cfc6b6" strokeWidth={3} />; })}
    {glow > 0 && <circle cx={0} cy={0} r={h * 1.4} fill="url(#ux-hot)" opacity={glow} />}
    <g>{children}</g>
    {/* la tapa: sube hacia la cámara (escala), se corre a la derecha y gira */}
    {o < 0.999 && <g transform={`translate(${o * L * 0.95},${-o * L * 0.55}) rotate(${o * 22}) scale(${1 + o * 0.18})`} opacity={1 - clamp((o - 0.8) * 5)}>
      <rect x={-h - 8 + 18 * o} y={-h - 8 + 26 * o} width={L + 16} height={L + 16} rx={14} fill="#000" opacity={0.35 * o} />
      <rect x={-h - 8} y={-h - 8} width={L + 16} height={L + 16} rx={14} fill={fill} stroke={OUT} strokeWidth={8} />
      <rect x={-h * 0.16} y={-h - 8} width={h * 0.32} height={L + 16} fill={MOS} stroke={OUT} strokeWidth={5} />
      <rect x={-h - 8} y={-h * 0.16} width={L + 16} height={h * 0.32} fill={MOS} stroke={OUT} strokeWidth={5} />
      {/* moño */}
      <path d={`M0 0 Q${-h * 0.55} ${-h * 0.5} ${-h * 0.5} 0 Q${-h * 0.55} ${h * 0.5} 0 0 Q${h * 0.55} ${-h * 0.5} ${h * 0.5} 0 Q${h * 0.55} ${h * 0.5} 0 0 Z`} fill={MOS} stroke={OUT} strokeWidth={6} />
      <circle cx={0} cy={0} r={h * 0.13} fill="#c48c12" stroke={OUT} strokeWidth={5} />
      {/* etiqueta */}
      <g transform={`translate(${h * 0.55},${h * 0.6}) rotate(-12)`}>
        <path d="M-70 -42 H58 L82 0 L58 42 H-70 Z" fill="#fff6e4" stroke={OUT} strokeWidth={6} /><circle cx={56} cy={0} r={8} fill={OUT} />
        <text x={-8} y={20} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={56} fill={n === 1 ? BRASA : OUT}>#{n}</text></g>
    </g>}
    {/* etiqueta en el borde cuando ya está abierta */}
    {o >= 0.8 && <g transform={`translate(${-h + 40},${h - 10}) rotate(8)`} opacity={clamp((o - 0.8) * 5)}>
      <path d="M-60 -34 H48 L68 0 L48 34 H-60 Z" fill="#fff6e4" stroke={OUT} strokeWidth={6} />
      <text x={-6} y={17} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={46} fill={n === 1 ? BRASA : OUT}>#{n}</text></g>}
  </g>);
};

// ---------- manos con puño de saco verde jade ----------
const Mano: React.FC<{x: number; y: number; rot: number; flip?: boolean; s?: number}> = ({x, y, rot, flip = false, s = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${flip ? -s : s},${s})`}>
    {/* manga */}
    <path d="M-70 120 L-60 520 L80 520 L70 120 Z" fill={JADE} stroke={OUT} strokeWidth={8} />
    <rect x={-78} y={100} width={156} height={60} rx={14} fill={JADE2} stroke={OUT} strokeWidth={8} />
    {/* palma y dedos (vista de arriba) */}
    <path d="M-62 110 Q-70 20 -40 -10 L50 -10 Q74 30 62 110 Z" fill={PIEL} stroke={OUT} strokeWidth={7} />
    {[-44, -16, 12, 38].map((fx, i) => <rect key={i} x={fx - 13} y={-78 + Math.abs(i - 1.5) * 10} width={26} height={84} rx={13} fill={PIEL} stroke={OUT} strokeWidth={6} />)}
    <path d="M58 60 Q110 40 112 -6 Q114 -28 96 -26 Q80 -20 70 20" fill={PIEL} stroke={OUT} strokeWidth={6} />
    <path d="M-30 70 Q0 85 30 70" stroke={PIEL2} strokeWidth={5} fill="none" />
  </g>);
export const Manos: React.FC<{t: number; x: number; y: number; L?: number; k: number; out?: number}> = ({t, x, y, L = 380, k, out = 0}) => {
  // k: 0 llegan → 0.35 agarran la tapa → 1 la tapa ya salió (siguen a la tapa); out: se van por abajo
  const a = ease(k / 0.35), o = ease((k - 0.35) / 0.65), g = ease(out); const h = L / 2;
  const tx = o * L * 0.95, ty = -o * L * 0.55; const yIn = lerp(900, 0, a) + g * 1100;
  return (<g opacity={1 - g * 0.2}>
    <Mano x={x - h - 10 + tx * 0.9} y={y + 30 + ty + yIn} rot={-18 + o * 10} s={1} />
    <Mano x={x + h + 10 + tx * 1.05} y={y + 40 + ty + yIn} rot={16 + o * 14} flip s={1} />
  </g>);
};

// ---------- vapor ----------
export const Vapor: React.FC<{t: number; x: number; y: number; s?: number; a?: number}> = ({t, x, y, s = 1, a = 1}) => (<g opacity={a}>
  {[0, 1, 2, 3, 4].map(i => { const p = ((t * 0.55 + i / 5) % 1); const xx = x + (i - 2) * 34 * s + Math.sin(t * 2 + i) * 18 * s, yy = y - p * 300 * s;
    return <path key={i} d={`M${xx} ${yy} q${-22 * s} ${-40 * s} 0 ${-80 * s} q${22 * s} ${-40 * s} 0 ${-80 * s}`} stroke="#fff" strokeWidth={16 * s * (1 - p * 0.5)} fill="none" strokeLinecap="round" opacity={Math.sin(p * Math.PI) * 0.6} />; })}
</g>);

// ---------- pila de botón (de frente) ----------
export const Pila: React.FC<{t: number; x: number; y: number; r?: number; hot?: number; steam?: boolean}> = ({t, x, y, r = 90, hot = 0, steam = true}) => {
  const fl = 0.85 + 0.15 * Math.sin(t * 9) * Math.sin(t * 3.7);
  return (<g transform={`translate(${x},${y})`}>
    {hot > 0 && <circle r={r * 3.2} fill="url(#ux-hot)" opacity={hot * fl} />}
    <ellipse cx={8} cy={14} rx={r} ry={r * 0.96} fill="#000" opacity={0.35} />
    <circle r={r} fill="#8a8e9c" stroke={OUT} strokeWidth={r * 0.07} />
    <circle r={r * 0.86} fill="url(#ux-metal)" stroke="#6c7080" strokeWidth={r * 0.04} />
    <text x={0} y={-r * 0.12} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={r * 0.62} fill="#4a4e5c">+</text>
    <text x={0} y={r * 0.38} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={r * 0.26} fill="#4a4e5c">CR2032</text>
    {hot > 0 && <circle r={r * 0.9} fill={BRASA} opacity={hot * 0.55 * fl} style={{mixBlendMode: 'screen'} as any} />}
    {hot > 0 && <circle r={r} fill="none" stroke="#ffcf4a" strokeWidth={r * 0.1} opacity={hot * fl} />}
    {steam && hot > 0.2 && <Vapor t={t} x={0} y={-r * 0.6} s={r / 90} a={hot} />}
  </g>);
};

// ---------- bolitas de hidrogel ----------
const BEAD = ['#ff5fa2', '#5fd0ff', '#b6ff5f', '#ffd35f', '#c78bff', '#ff8b5f'];
export const Bolitas: React.FC<{x: number; y: number; r: number; n?: number; spread?: number; seed?: number}> = ({x, y, r, n = 18, spread = 90, seed = 0}) => (<g>
  {[...Array(n)].map((_, i) => { const a = rnd(i + seed) * 6.28, d = Math.sqrt(rnd(i + seed + 50)) * spread; const c = BEAD[i % BEAD.length];
    return <g key={i} transform={`translate(${x + Math.cos(a) * d},${y + Math.sin(a) * d * 0.8})`}>
      <circle r={r} fill={c} opacity={0.82} stroke={OUT} strokeWidth={Math.max(1.5, r * 0.08)} /><circle r={r} fill="url(#ux-bead)" /></g>; })}
</g>);

// ---------- vaso de lado: agua que cae y las bolitas que crecen ×100 ----------
export const Vaso: React.FC<{t: number; x: number; y: number; water: number; g: number}> = ({t, x, y, water, g}) => {
  const lvl = ease(water); const rr = lerp(9, 62, ease(g)); const top = y - 520, bot = y;
  return (<g>
    {/* chorro */}
    {water > 0 && water < 0.98 && <rect x={x - 18} y={-200} width={36} height={bot - 20 - lvl * 420 + 200} rx={18} fill="#8fd9ff" opacity={0.85} />}
    <path d={`M${x - 220} ${top} L${x - 180} ${bot} L${x + 180} ${bot} L${x + 220} ${top}`} fill="#e9f6ff" fillOpacity={0.25} stroke="#fff" strokeWidth={10} strokeLinejoin="round" />
    <clipPath id="ux-vaso"><path d={`M${x - 220} ${top} L${x - 180} ${bot} L${x + 180} ${bot} L${x + 220} ${top} Z`} /></clipPath>
    <g clipPath="url(#ux-vaso)">
      <rect x={x - 240} y={bot - lvl * 440} width={480} height={500} fill="#5fb8f0" opacity={0.55} />
      <path d={`M${x - 240} ${bot - lvl * 440} q60 ${-14 * Math.sin(t * 5)} 120 0 t120 0 t120 0 t120 0`} stroke="#d8f2ff" strokeWidth={8} fill="none" />
      {[...Array(14)].map((_, i) => { const c = BEAD[i % BEAD.length]; const cx = x - 150 + (i % 5) * 75 + (Math.floor(i / 5) % 2) * 35, cy = bot - 40 - Math.floor(i / 5) * rr * 1.6 - rr * 0.4;
        return <g key={i} transform={`translate(${cx},${cy + (1 - ease(g)) * 0})`}><circle r={rr} fill={c} opacity={0.8} stroke={OUT} strokeWidth={4} /><circle r={rr} fill="url(#ux-bead)" /></g>; })}
    </g>
    <path d={`M${x - 205} ${top + 60} L${x - 175} ${bot - 40}`} stroke="#fff" strokeWidth={14} opacity={0.5} strokeLinecap="round" />
  </g>);
};

// ---------- silueta de torso con el intestino esquemático ----------
export const Torso: React.FC<{x: number; y: number; s?: number; children?: any}> = ({x, y, s = 1, children}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <ellipse cx={0} cy={-840} rx={125} ry={145} fill={MID} stroke="#5b6bb5" strokeWidth={10} />
  <path d="M-150 -610 Q-70 -640 -60 -700 L60 -700 Q70 -640 150 -610 Q330 -590 350 -440 L370 -60 Q375 120 240 260 L-240 260 Q-375 120 -370 -60 L-350 -440 Q-330 -590 -150 -610 Z"
    fill={MID} stroke="#5b6bb5" strokeWidth={10} />
  {children}
</g>);
export const Barriga: React.FC<{t: number; x: number; y: number; g: number}> = ({t, x, y, g}) => {
  const rr = lerp(5, 34, ease(g));
  return (<Torso x={x} y={y}>
    {/* estómago */}
    <path d="M-40 -500 Q120 -520 140 -400 Q150 -290 40 -270 Q-60 -260 -90 -330 Q-110 -380 -50 -400 Q-20 -420 -40 -500 Z" fill={ROSA} stroke={ROSA2} strokeWidth={8} opacity={0.9} />
    {/* intestino enrollado */}
    <path d="M-170 -200 Q-200 -40 -150 100 Q0 180 150 100 Q210 -40 170 -200 Q60 -260 -60 -220 Q-120 -150 -60 -100 Q40 -60 80 -130 M-120 20 Q0 80 110 10" stroke={ROSA} strokeWidth={46} fill="none" strokeLinecap="round" opacity={0.85} />
    {[...Array(9)].map((_, i) => { const P = [[-150, 0], [-120, 90], [-30, 130], [60, 120], [140, 60], [160, -100], [40, -210], [-90, -190], [20, -110]][i]; const c = BEAD[i % BEAD.length];
      const wob = 1 + 0.05 * Math.sin(t * 6 + i);
      return <g key={i} transform={`translate(${P[0]},${P[1]}) scale(${wob})`}><circle r={rr} fill={c} opacity={0.9} stroke={OUT} strokeWidth={3} /><circle r={rr} fill="url(#ux-bead)" /></g>; })}
  </Torso>);
};

// ---------- imanes ----------
export const Iman: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 34}) => (<g transform={`translate(${x},${y})`}>
  <ellipse cx={5} cy={8} rx={r} ry={r * 0.9} fill="#000" opacity={0.3} /><circle r={r} fill="url(#ux-metal)" stroke={OUT} strokeWidth={5} />
  <circle cx={-r * 0.35} cy={-r * 0.35} r={r * 0.22} fill="#fff" opacity={0.9} /></g>);
// dos asas de intestino una al lado de la otra; los imanes (uno en cada asa) se buscan, se pegan a través de las paredes y dejan un huequito
export const Intestino: React.FC<{t: number; x: number; y: number; k: number; hole?: number}> = ({t, x, y, k, hole = 0}) => {
  const kk = ease(k); const pul = Math.sin(t * 3) * 5; const pinch = ease((k - 0.85) / 0.15);
  const m1 = [lerp(-150, -48, kk), lerp(-330, -28, kk)], m2 = [lerp(150, 48, kk), lerp(330, 28, kk)]; const jit = kk > 0.98 ? 0 : Math.sin(t * 40) * 4 * kk;
  const tube = (sd: number) => `M${sd * 230} -600 Q${sd * (90 - 150 * pinch)} 0 ${sd * 230} 600`;
  return (<g transform={`translate(${x},${y})`}>
    {[-1, 1].map(sd => <g key={sd}>
      <path d={tube(sd)} stroke={ROSA2} strokeWidth={190 + pul} fill="none" strokeLinecap="round" />
      <path d={tube(sd)} stroke={ROSA} strokeWidth={164 + pul} fill="none" strokeLinecap="round" />
      <path d={tube(sd)} stroke="#ffd0de" strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.5} transform={`translate(${sd * 40},0)`} />
    </g>)}
    {hole > 0 && <g opacity={ease(hole)} transform={`translate(-4,-150) rotate(-18) scale(${0.6 + 0.4 * ease(hole)})`}><path d="M-26 -34 L-6 -20 L4 -42 L14 -18 L32 -26 L22 0 L34 22 L10 18 L2 40 L-8 16 L-30 24 L-18 2 Z" fill="#4a1028" stroke="#8a1e40" strokeWidth={6} strokeLinejoin="round" /></g>}
    {k > 0.05 && k < 0.97 && [0, 1, 2].map(i => <path key={i} d={`M${m1[0] + 30} ${m1[1] + 20 - i * 22} Q0 ${(m1[1] + m2[1]) / 2 - 40 - i * 30} ${m2[0] - 30} ${m2[1] - 20 - i * 22}`} stroke={ORO} strokeWidth={5} strokeDasharray="14 12" fill="none" opacity={0.85} />)}
    <Iman x={m1[0] + jit} y={m1[1]} /><Iman x={m2[0] - jit} y={m2[1]} />
  </g>);
};

// ---------- perfil de cabeza y cuello con el esófago (la pila atascada) ----------
export const Cuello: React.FC<{t: number; x: number; y: number; hot: number; s?: number}> = ({t, x, y, hot, s = 1}) => {
  const fl = 0.85 + 0.15 * Math.sin(t * 11);
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    {/* silueta de perfil mirando a la derecha: cabeza, nariz, mentón, cuello y hombros */}
    <path d="M-60 -720 Q-260 -720 -270 -500 Q-280 -360 -200 -280 L-190 -120 Q-200 40 -330 90 Q-450 140 -470 300 L470 300 Q450 140 330 100 Q190 60 160 -60 L150 -170 Q200 -190 210 -240 Q215 -270 190 -280 Q215 -300 205 -330 Q240 -350 230 -380 L270 -420 Q280 -440 250 -460 Q200 -620 -60 -720 Z"
      fill={MID} stroke="#5b6bb5" strokeWidth={10} />
    {/* ojo cerrado y oreja */}
    <path d="M130 -480 q25 12 50 0" stroke="#5b6bb5" strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M-120 -470 q-40 30 -10 90" stroke="#5b6bb5" strokeWidth={10} fill="none" />
    {/* esófago: de la boca hacia abajo */}
    <path d="M150 -300 Q40 -280 10 -180 L-10 300" stroke={ROSA2} strokeWidth={96} fill="none" strokeLinecap="round" />
    <path d="M150 -300 Q40 -280 10 -180 L-10 300" stroke={ROSA} strokeWidth={72} fill="none" strokeLinecap="round" />
    {/* la pila de canto, atascada */}
    <circle cx={-2} cy={-40} r={150} fill="url(#ux-hot)" opacity={hot * fl} />
    <g transform="translate(-2,-40) rotate(-6)">
      <rect x={-48} y={-18} width={96} height={36} rx={10} fill="url(#ux-metal)" stroke={OUT} strokeWidth={5} />
      <rect x={-48} y={-18} width={96} height={36} rx={10} fill={BRASA} opacity={hot * 0.65 * fl} />
    </g>
    {hot > 0.3 && <Vapor t={t} x={-2} y={-70} s={0.5} a={hot * 0.7} />}
  </g>);
};

// ---------- cronómetro 0:00 → 2:00 ----------
export const Crono: React.FC<{x: number; y: number; v: number; s?: number}> = ({x, y, v, s = 1}) => {
  const vv = clamp(v); const sec = Math.round(vv * 120); const txt = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
  const a = vv * Math.PI * 2 - Math.PI / 2;
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-30} y={-210} width={60} height={50} rx={10} fill="#d9d9e2" stroke={OUT} strokeWidth={8} />
    <circle r={170} fill="#fff6e4" stroke={OUT} strokeWidth={14} />
    <path d={`M0 0 L0 -150 A150 150 0 ${vv > 0.5 ? 1 : 0} 1 ${Math.cos(a) * 150} ${Math.sin(a) * 150} Z`} fill={BRASA} opacity={0.85} />
    <circle r={100} fill="#fff6e4" />
    <text x={0} y={30} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={86} fill={OUT}>{txt}</text>
  </g>);
};

// ---------- dónde vienen las pilas ----------
export const TapaPila: React.FC<{t: number; x: number; y: number; r?: number}> = ({t, x, y, r = 34}) => (<g transform={`translate(${x},${y})`}>
  <circle r={r * 2.2} fill="url(#ux-hot)" opacity={0.55 + 0.25 * Math.sin(t * 6)} />
  <circle r={r} fill="url(#ux-metal)" stroke={OUT} strokeWidth={4} />
  <circle r={r * 1.45} fill="none" stroke={BRASA} strokeWidth={8} strokeDasharray="12 9" transform={`rotate(${t * 60})`} /></g>);
export const Juguete: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  {/* robotico de lata */}
  <rect x={-12} y={-310} width={24} height={50} fill={OUT} /><circle cx={0} cy={-320} r={18} fill={(Math.floor(t * 4) % 2) ? '#ff4a4a' : '#ffe14a'} stroke={OUT} strokeWidth={5} />
  <rect x={-110} y={-270} width={220} height={150} rx={30} fill="#5fd0ff" stroke={OUT} strokeWidth={9} />
  <circle cx={-45} cy={-200} r={26} fill="#fff" stroke={OUT} strokeWidth={6} /><circle cx={45} cy={-200} r={26} fill="#fff" stroke={OUT} strokeWidth={6} />
  <circle cx={-45} cy={-200} r={10} fill={OUT} /><circle cx={45} cy={-200} r={10} fill={OUT} />
  <rect x={-140} y={-110} width={280} height={230} rx={26} fill={JADE} stroke={OUT} strokeWidth={9} />
  {[0, 1, 2].map(i => <circle key={i} cx={-70 + i * 70} cy={-50} r={20} fill={['#ff4a4a', '#ffe14a', '#5fff8a'][i]} opacity={(Math.floor(t * 5 + i) % 3) === 0 ? 1 : 0.35} stroke={OUT} strokeWidth={5} />)}
  <rect x={-80} y={0} width={160} height={90} rx={14} fill={JADE2} stroke={OUT} strokeWidth={6} />
  <rect x={-60} y={120} width={40} height={70} fill="#5fd0ff" stroke={OUT} strokeWidth={7} /><rect x={20} y={120} width={40} height={70} fill="#5fd0ff" stroke={OUT} strokeWidth={7} />
  <TapaPila t={t} x={0} y={45} r={30} />
</g>);
export const Adorno: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => { const on = Math.sin(t * 7) > -0.2;
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M0 -330 V-230" stroke={MOS} strokeWidth={8} /><rect x={-36} y={-240} width={72} height={46} rx={8} fill={ORO} stroke={OUT} strokeWidth={7} />
    <circle cx={0} cy={-40} r={175} fill="url(#ux-bokeh)" opacity={on ? 0.5 : 0.1} />
    <circle cx={0} cy={-40} r={150} fill="#d6283a" stroke={OUT} strokeWidth={9} />
    <path d="M-150 -40 Q0 20 150 -40" stroke={ORO} strokeWidth={18} fill="none" /><path d="M-130 -110 Q0 -60 130 -110" stroke="#fff" strokeWidth={10} fill="none" opacity={0.7} />
    <circle cx={-60} cy={-110} r={22} fill="#fff" opacity={0.7} />
    <circle cx={0} cy={-40} r={26} fill={on ? '#fff7c0' : '#7a6a4a'} stroke={OUT} strokeWidth={5} />
    <TapaPila t={t} x={0} y={70} r={26} />
  </g>); };
export const Control: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-80} y={-300} width={160} height={480} rx={60} fill="#3a3d4a" stroke={OUT} strokeWidth={9} />
  <circle cx={0} cy={-240} r={14} fill={(Math.floor(t * 3) % 2) ? '#ff4a4a' : '#5a2020'} />
  {[...Array(9)].map((_, i) => <circle key={i} cx={-40 + (i % 3) * 40} cy={-170 + Math.floor(i / 3) * 50} r={15} fill="#8a8ea0" stroke={OUT} strokeWidth={4} />)}
  <rect x={-40} y={-10} width={80} height={40} rx={10} fill="#6a6e80" stroke={OUT} strokeWidth={4} />
  <TapaPila t={t} x={0} y={110} r={30} />
</g>);

// ---------- debajo del árbol, a ras del piso ----------
export const Arbol: React.FC<{t: number}> = ({t}) => (<g>
  <rect x={0} y={0} width={1080} height={1920} fill="#0b0a1a" />
  {/* ramas de abajo */}
  {[0, 1, 2].map(r => <path key={r} d={`M${-200 + r * 40} ${380 + r * 260} Q540 ${250 + r * 260} ${1280 - r * 40} ${380 + r * 260} L1280 ${-100} L-200 ${-100} Z`} fill={['#173b2b', '#1d4a36', '#235a42'][r]} />)}
  {/* luces bokeh */}
  {[...Array(26)].map((_, i) => { const x = rnd(i + 500) * 1080, y = rnd(i + 600) * 900 + 60, c = [ORO, '#ff6a6a', '#6ad0ff', '#9aff8a'][i % 4]; const on = Math.sin(t * 2.4 + i * 1.7) > -0.3;
    return <g key={i}><circle cx={x} cy={y} r={60 + rnd(i) * 40} fill="url(#ux-bokeh)" opacity={on ? 0.35 : 0.1} /><circle cx={x} cy={y} r={14} fill={c} opacity={on ? 1 : 0.4} /></g>; })}
  {/* tronco y faldón */}
  <rect x={480} y={880} width={120} height={500} fill="#4a2e1c" />
  <ellipse cx={540} cy={1420} rx={620} ry={150} fill="#6b1d2c" />
  <ellipse cx={540} cy={1400} rx={560} ry={110} fill="#8a2638" />
  {/* regalos */}
  <g transform="translate(250,1220)"><rect x={-170} y={-210} width={340} height={260} rx={10} fill="url(#ux-mid)" stroke={OUT} strokeWidth={8} /><rect x={-25} y={-210} width={50} height={260} fill={MOS} /></g>
  <g transform="translate(800,1260)"><rect x={-150} y={-170} width={300} height={220} rx={10} fill="url(#ux-kraft)" stroke={OUT} strokeWidth={8} /><rect x={-150} y={-90} width={300} height={44} fill={MOS} /></g>
  <rect x={0} y={1500} width={1080} height={420} fill={CARBON} />
</g>);
