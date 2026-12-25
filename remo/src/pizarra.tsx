// Kit «PIZARRA DE COLEGIO» (27-dic, ¿verdad o mito?): pizarra verde con marco de madera, tiza con textura (filtro SVG),
// trazos que se dibujan solos (pathLength=1 + dashoffset), letra a mano Gochi Hand, sellos VERDAD/MITO, cuenta 3-2-1, borrador.
// Todo en coordenadas 1080×1920; los subtítulos van en y≈1460 (deja libre 1400–1600).
import React from 'react';
import {clamp, ease, ramp} from './kit';

export const TIZA = '#f3f1e6', AMA = '#ffe46b', ROSA = '#ff9ec7', CELE = '#8fd8ff', ROJO = '#ff6a5e', VERDE = '#7cf09a', NARA = '#ffb36b';
export const BOARD = '#2c4a3a';
const H = 'Gochi Hand';
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

// filtros de tiza (ponlos una vez por cuadro, dentro del <svg>)
export const Defs: React.FC = () => (<defs>
  <filter id="chalk" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="3" result="n" />
    <feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" result="d" />
    <feTurbulence type="fractalNoise" baseFrequency="1.3" numOctaves="1" seed="9" result="g" />
    <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.75" result="ga" />
    <feComposite in="d" in2="ga" operator="in" />
  </filter>
  <filter id="smudge"><feGaussianBlur stdDeviation="38" /></filter>
  <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="21" /><feColorMatrix type="matrix" values="0 0 0 0 0.9  0 0 0 0 0.95  0 0 0 0 0.9  0 0 0 0.09 0" /></filter>
  <radialGradient id="board" cx="0.45" cy="0.42" r="0.85"><stop offset="0" stopColor="#3a5d49" /><stop offset="0.7" stopColor="#2a4637" /><stop offset="1" stopColor="#1c3226" /></radialGradient>
  <linearGradient id="wood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8a5a33" /><stop offset="0.5" stopColor="#6b4426" /><stop offset="1" stopColor="#4e2f19" /></linearGradient>
</defs>);

// la pizarra: marco de madera, tablero con manchas de borrador viejo, bandeja con tizas y borrador (hasta y=1920)
export const Tablero: React.FC<{dim?: number; tray?: boolean}> = ({dim = 0, tray = true}) => (<g>
  <rect x={0} y={0} width={1080} height={1920} fill="url(#wood)" />
  <rect x={34} y={34} width={1012} height={1800} rx={8} fill="url(#board)" />
  <g filter="url(#smudge)" opacity={0.9}>
    {[[260, 420, 260, 90, 0.05], [760, 300, 220, 70, 0.04], [520, 980, 360, 120, 0.035], [210, 1300, 200, 80, 0.045], [850, 1180, 260, 90, 0.04], [600, 1650, 300, 70, 0.05]].map(([x, y, rx, ry, o], i) =>
      <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} fill="#e8f0e6" opacity={o} transform={`rotate(${-8 + i * 5} ${x} ${y})`} />)}
  </g>
  <rect x={34} y={34} width={1012} height={1800} fill="#000" filter="url(#grain)" />
  <rect x={34} y={34} width={1012} height={1800} rx={8} fill="none" stroke="#2a180b" strokeWidth={10} />
  {dim > 0 && <rect x={34} y={34} width={1012} height={1800} fill="#05100a" opacity={dim} />}
  {tray && <g>
    <rect x={0} y={1834} width={1080} height={86} fill="#5a371e" /><rect x={0} y={1834} width={1080} height={14} fill="#8a5a33" />
    {[[180, TIZA, 0], [250, AMA, 8], [300, ROSA, -6], [820, CELE, 4]].map(([x, c, r], i) =>
      <rect key={i} x={x as number} y={1818} width={70} height={18} rx={8} fill={c as string} transform={`rotate(${r} ${x} 1826)`} />)}
    <g transform="translate(520,1790)"><rect x={0} y={20} width={200} height={34} rx={6} fill="#5c5f66" /><rect x={0} y={0} width={200} height={26} rx={6} fill="#a8774a" stroke="#3a2210" strokeWidth={4} /></g>
  </g>}
</g>);

// trazo de tiza que se dibuja solo (k 0→1)
export const Tr: React.FC<{d: string; k?: number; c?: string; w?: number; fill?: string; fo?: number}> = ({d, k = 1, c = TIZA, w = 9, fill = 'none', fo = 1}) => {
  if (k <= 0) return null;
  return <path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp(k)} fill={fill} fillOpacity={fill === 'none' ? 0 : fo * clamp(k * 2 - 1)}
    stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
};
// letra a mano de tiza que aparece letra por letra (k 0→1)
export const Txt: React.FC<{x: number; y: number; s: string; k?: number; c?: string; fs?: number; rot?: number; mid?: boolean; anchor?: 'start' | 'middle' | 'end'}> =
  ({x, y, s, k = 1, c = TIZA, fs = 80, rot = 0, mid = true, anchor}) => {
  if (k <= 0) return null; const n = Math.ceil(s.length * clamp(k));
  return <text x={x} y={y} fontFamily={H} fontSize={fs} fill={c} stroke={c} strokeWidth={fs * 0.03} textAnchor={anchor || (mid ? 'middle' : 'start')}
    transform={`rotate(${rot} ${x} ${y})`} style={{whiteSpace: 'pre'}}>{s.slice(0, n)}<tspan fill="none" stroke="none">{s.slice(n)}</tspan></text>;
};
// k de escritura según el tiempo (t0, velocidad en letras/s)
export const kw = (t: number, t0: number, len: number, cps = 26) => clamp((t - t0) / Math.max(0.15, len / cps));

// sello de tiza: VERDAD (verde) o MITO (rojo) con un círculo rayado que se cierra y un «pum»
export const Sello: React.FC<{t: number; t0: number; kind: 'verdad' | 'mito'; x?: number; y?: number; s?: number}> = ({t, t0, kind, x = 540, y = 700, s = 1}) => {
  if (t < t0) return null; const c = kind === 'verdad' ? VERDE : ROJO, txt = kind === 'verdad' ? '¡VERDAD!' : '¡MITO!';
  const pop = 1 + 0.35 * Math.max(0, 1 - (t - t0) / 0.18); const kc = ramp(t, t0, 0.45);
  return (<g transform={`translate(${x},${y}) rotate(-7) scale(${s * pop})`}>
    <Tr d="M-330 10 C-330 -150 330 -160 335 0 C340 150 -300 160 -325 20 C-330 -40 -280 -110 -150 -130" k={kc} c={c} w={16} />
    {kind === 'mito' && <Tr d="M-280 -110 L290 120" k={ramp(t, t0 + 0.25, 0.2)} c={c} w={12} />}
    <Txt x={0} y={52} s={txt} fs={170} c={c} k={ramp(t, t0, 0.12)} />
  </g>);
};

// cuenta 3-2-1 grande (cada número dura dur s) con un aro que se cierra
export const Cuenta: React.FC<{t: number; t0: number; x?: number; y?: number; dur?: number}> = ({t, t0, x = 860, y = 520, dur = 0.31}) => {
  const i = Math.floor((t - t0) / dur); if (t < t0 || i > 2) return null; const f = (t - t0 - i * dur) / dur;
  const sc = 1 + 0.4 * Math.max(0, 1 - f / 0.35);
  return (<g transform={`translate(${x},${y}) scale(${sc})`}>
    <circle r={95} fill="none" stroke={AMA} strokeWidth={10} pathLength={1} strokeDasharray="1 1" strokeDashoffset={f} transform="rotate(-90)" />
    <Txt x={0} y={52} s={String(3 - i)} fs={170} c={AMA} />
  </g>);
};

// número del dato en círculo (arriba a la izquierda)
export const Num: React.FC<{n: number; k?: number; x?: number; y?: number; c?: string}> = ({n, k = 1, x = 130, y = 170, c = AMA}) => (<g>
  <Tr d={`M${x - 70} ${y - 5} C${x - 70} ${y - 80} ${x + 72} ${y - 82} ${x + 70} ${y} C${x + 68} ${y + 78} ${x - 66} ${y + 76} ${x - 72} ${y + 8}`} k={k} c={c} w={9} />
  <Txt x={x} y={y + 36} s={String(n)} fs={110} c={c} k={k * 3} />
</g>);

// borrador de fieltro que barre de izquierda a derecha (cubre con color del tablero lo que ya pasó). k 0→1
export const Borrador: React.FC<{k: number; y0?: number; y1?: number}> = ({k, y0 = 40, y1 = 1830}) => {
  if (k <= 0 || k >= 1) return null; const ex = lerp(-80, 1160, ease(k)), wob = Math.sin(k * 40) * 30;
  return (<g>
    <rect x={34} y={y0} width={Math.max(0, ex - 34)} height={y1 - y0} fill={BOARD} />
    <rect x={34} y={y0} width={Math.max(0, ex - 34)} height={y1 - y0} fill="#e8f0e6" opacity={0.05} />
    <g transform={`translate(${ex},${(y0 + y1) / 2 + wob}) rotate(90)`}>
      <rect x={-260} y={-40} width={520} height={50} rx={10} fill="#5c5f66" /><rect x={-260} y={-90} width={520} height={60} rx={10} fill="#a8774a" stroke="#3a2210" strokeWidth={6} />
    </g>
  </g>);
};

// ---------- dato 1: el muerto en el ataúd (hair / nails 0→1 crecen; k = se dibuja) ----------
export const Muerto: React.FC<{x: number; y: number; s?: number; k?: number; hair?: number; nails?: number; t?: number}> = ({x, y, s = 1, k = 1, hair = 1, nails = 1, t = 0}) => {
  const hl = 40 + 300 * hair, nl = 12 + 110 * nails; const kk = (a: number) => clamp((k - a) / 0.35);
  const hx = [-110, -80, -50, -20, 20, 50, 80, 110];
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    {/* ataúd de seis lados, visto desde arriba */}
    <Tr d="M-150 -560 L150 -560 L270 -330 L190 560 L-190 560 L-270 -330 Z" k={kk(0)} c={NARA} w={11} fill="#3a2a1c" fo={0.55} />
    <Tr d="M-120 -520 L120 -520 L225 -320 L155 520 L-155 520 L-225 -320 Z" k={kk(0.1)} c={NARA} w={5} />
    {/* pelo que crece hacia los lados y hacia abajo */}
    {hx.map((dx, i) => { const sx = dx * 0.9, ex = dx * (1.9 + 0.2 * rnd(i)), ey = -360 + hl * (0.55 + 0.3 * rnd(i + 3));
      return <Tr key={i} d={`M${sx} -420 C${dx * 1.6} -440 ${ex} ${-400 + hl * 0.2} ${ex} ${ey}`} k={kk(0.25)} c={TIZA} w={7} />; })}
    {/* cabeza */}
    <Tr d="M0 -450 C-95 -450 -100 -340 -95 -310 C-85 -230 -40 -205 0 -205 C40 -205 85 -230 95 -310 C100 -340 95 -450 0 -450 Z" k={kk(0.15)} c={TIZA} w={9} fill="#d9d6c6" fo={0.12} />
    <Tr d="M-62 -335 Q-42 -320 -22 -335 M22 -335 Q42 -320 62 -335" k={kk(0.3)} c={TIZA} w={7} />
    <Tr d="M0 -320 L-8 -280 L6 -276 M-28 -245 Q0 -238 28 -246" k={kk(0.35)} c={TIZA} w={6} />
    {/* cuerpo y brazos cruzados */}
    <Tr d="M-60 -205 L-60 -180 C-170 -160 -175 -60 -170 120 L-150 480 L150 480 L170 120 C175 -60 170 -160 60 -180 L60 -205" k={kk(0.3)} c={TIZA} w={9} fill="#1d2a3a" fo={0.5} />
    <Tr d="M-160 -60 C-120 30 -40 40 40 -10 M160 -60 C120 30 40 50 -40 0" k={kk(0.45)} c={TIZA} w={8} />
    {/* manos con uñas */}
    {[[-35, -12, -1], [42, -6, 1]].map(([hx2, hy, dir], i) => (<g key={i} transform={`translate(${hx2},${hy})`}>
      <Tr d="M-38 -18 C-30 -40 30 -40 38 -14 C40 10 -30 18 -38 -18 Z" k={kk(0.5)} c={TIZA} w={7} fill="#d9d6c6" fo={0.15} />
      {[-24, -8, 8, 24].map((fx, j) => <Tr key={j} d={`M${fx} -30 Q${fx + dir * nl * 0.1} ${-30 - nl * 0.7} ${fx + dir * nl * 0.45} ${-30 - nl}`} k={kk(0.55)} c={AMA} w={10} />)}
    </g>))}
    {/* flores sobre el pecho */}
    <Tr d="M-20 200 C-40 160 0 150 0 180 C0 150 40 160 20 200 L0 225 Z" k={kk(0.6)} c={ROSA} w={6} fill={ROSA} fo={0.3} />
    <Tr d="M0 225 L0 330" k={kk(0.6)} c={VERDE} w={6} />
  </g>);
};

// dato 1 (respuesta): la punta del dedo de cerca; skin 0→1 la piel se encoge y deja ver más uña
export const Dedo: React.FC<{x: number; y: number; s?: number; skin?: number; k?: number}> = ({x, y, s = 1, skin = 0, k = 1}) => {
  const d = 110 * skin; const kk = (a: number) => clamp((k - a) / 0.4);
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    {/* uña (larga por debajo de la piel) */}
    <Tr d={`M-95 ${-60 + d} L-95 -330 C-95 -420 95 -420 95 -330 L95 ${-60 + d}`} k={kk(0)} c={AMA} w={10} fill={AMA} fo={0.18} />
    <Tr d="M-60 -360 Q0 -395 60 -360" k={kk(0.2)} c={AMA} w={5} />
    {/* dedo con la piel; la cutícula baja */}
    <Tr d={`M-160 420 L-160 ${-40 + d} C-160 ${-160 + d} -110 ${-190 + d} -95 ${-120 + d} Q0 ${-70 + d} 95 ${-120 + d} C110 ${-190 + d} 160 ${-160 + d} 160 ${-40 + d} L160 420`}
      k={kk(0.1)} c={TIZA} w={10} fill="#d9c2a8" fo={0.22} />
    <Tr d={`M-60 ${120 + d * 0.4} Q0 ${100 + d * 0.4} 60 ${120 + d * 0.4} M-70 ${200 + d * 0.3} Q0 ${185 + d * 0.3} 70 ${200 + d * 0.3}`} k={kk(0.3)} c={TIZA} w={5} />
    {/* arrugas de piel seca */}
    {skin > 0.3 && [0, 1, 2, 3].map(i => <Tr key={i} d={`M${-140 + i * 8} ${40 + i * 70} q30 -12 50 6`} k={clamp((skin - 0.3) * 3)} c={TIZA} w={4} />)}
  </g>);
};

// flecha de tiza
export const Flecha: React.FC<{x1: number; y1: number; x2: number; y2: number; k?: number; c?: string; w?: number}> = ({x1, y1, x2, y2, k = 1, c = ROSA, w = 9}) => {
  const a = Math.atan2(y2 - y1, x2 - x1), L = 40; const p = (da: number) => `${x2 - L * Math.cos(a + da)} ${y2 - L * Math.sin(a + da)}`;
  return (<g><Tr d={`M${x1} ${y1} Q${(x1 + x2) / 2 + 20} ${(y1 + y2) / 2 - 20} ${x2} ${y2}`} k={k} c={c} w={w} />
    <Tr d={`M${p(0.5)} L${x2} ${y2} L${p(-0.5)}`} k={clamp(k * 2 - 1)} c={c} w={w} /></g>);
};

// ---------- dato 2: el vivo (a color) y los muertos (siluetas blancas de ojos huecos) ----------
export const Vivo: React.FC<{x: number; y: number; s?: number; k?: number; look?: number; scared?: number; t?: number; shirt?: string; pants?: string; hair?: string; long?: boolean}> = ({x, y, s = 1, k = 1, look = 0, scared = 0, t = 0, shirt = CELE, pants = AMA, hair = NARA, long = false}) => {
  const kk = (a: number) => clamp((k - a) / 0.4); const sh = scared * Math.sin(t * 50) * 3;
  return (<g transform={`translate(${x + sh},${y}) scale(${s})`}>
    <Tr d="M-70 0 L-55 -300 L55 -300 L70 0" k={kk(0.1)} c={shirt} w={10} fill={shirt} fo={0.35} />
    <Tr d={`M-50 -290 L${-120 - scared * 30} ${-140 - scared * 200} M50 -290 L${120 + scared * 30} ${-140 - scared * 200}`} k={kk(0.2)} c={shirt} w={9} />
    <Tr d="M-35 0 L-45 210 M35 0 L45 210" k={kk(0.3)} c={pants} w={12} />
    <Tr d="M0 -330 m-75 -85 a75 80 0 1 0 150 0 a75 80 0 1 0 -150 0" k={kk(0)} c={TIZA} w={9} fill="#f0d0a8" fo={0.35} />
    {long ? <Tr d="M-80 -400 C-110 -520 110 -540 82 -400 L95 -250 L60 -330 C60 -440 -60 -460 -60 -330 L-95 -250 Z" k={kk(0.2)} c={hair} w={8} fill={hair} fo={0.6} />
      : <Tr d="M-70 -460 C-40 -520 60 -520 75 -450 C40 -480 -20 -480 -70 -460 Z" k={kk(0.2)} c={hair} w={8} fill={hair} fo={0.6} />}
    <circle cx={-26 + look * 18} cy={-418 - scared * 6} r={9 + scared * 5} fill={TIZA} /><circle cx={26 + look * 18} cy={-418 - scared * 6} r={9 + scared * 5} fill={TIZA} />
    {scared > 0.3 ? <ellipse cx={look * 10} cy={-372} rx={16} ry={20 * scared} fill="none" stroke={TIZA} strokeWidth={6} /> : <Tr d="M-24 -378 Q0 -360 24 -378" k={kk(0.4)} c={TIZA} w={6} />}
  </g>);
};
export const Fantasma: React.FC<{x: number; y: number; s?: number; k?: number; t?: number; seed?: number}> = ({x, y, s = 1, k = 1, t = 0, seed = 0}) => {
  if (k <= 0) return null; const sway = Math.sin(t * 1.6 + seed) * 4;
  return (<g transform={`translate(${x},${y}) scale(${s * (0.85 + 0.15 * ease(k))}) rotate(${sway})`} opacity={clamp(k * 1.5)}>
    <path d="M-60 0 L-48 -300 C-120 -420 120 -420 48 -300 L60 0 Z M0 -330 m-72 -85 a72 78 0 1 0 144 0 a72 78 0 1 0 -144 0" fill={TIZA} opacity={0.16} />
    <Tr d="M0 -330 m-72 -85 a72 78 0 1 0 144 0 a72 78 0 1 0 -144 0" k={k} c={TIZA} w={7} />
    <Tr d="M-55 -300 L-62 0 M55 -300 L62 0 M-55 -300 Q0 -320 55 -300" k={k} c={TIZA} w={7} />
    <ellipse cx={-25} cy={-420} rx={15} ry={20} fill="#0e1a12" /><ellipse cx={25} cy={-420} rx={15} ry={20} fill="#0e1a12" />
  </g>);
};

// ---------- dato 3: corazón de tiza que late (b 0→1 = latido), línea de pulso ----------
export const Corazon: React.FC<{x: number; y: number; s?: number; b?: number; k?: number; c?: string}> = ({x, y, s = 1, b = 0, k = 1, c = ROSA}) => (
  <g transform={`translate(${x},${y}) scale(${s * (1 + 0.14 * b)})`}>
    <Tr d="M0 120 C-40 80 -170 10 -170 -80 C-170 -160 -80 -190 0 -110 C80 -190 170 -160 170 -80 C170 10 40 80 0 120 Z" k={k} c={c} w={12} fill={c} fo={0.28} />
    {[0, 1, 2, 3, 4].map(i => <Tr key={i} d={`M${-120 + i * 50} ${-60 + i * 12} l60 -40`} k={clamp(k * 2 - 1)} c={c} w={5} />)}
    <Tr d="M-60 -130 C-60 -200 -20 -230 10 -240 M40 -140 L60 -230" k={k} c={c} w={9} />
  </g>);
// latido: devuelve 0→1 al ritmo de bpm (doble golpe)
export const lat = (t: number, bpm: number, t0 = 0) => { const p = ((t - t0) * bpm / 60) % 1; return Math.max(Math.exp(-p * 18), 0.6 * Math.exp(-Math.abs(p - 0.18) * 22)); };
// línea de pulso: se dibuja con k; desde chaos (fracción) se enloquece
export const Pulso: React.FC<{x: number; y: number; w?: number; k?: number; chaos?: number; c?: string}> = ({x, y, w = 900, k = 1, chaos = 2, c = VERDE}) => {
  const pts: string[] = []; const n = 180;
  for (let i = 0; i <= n; i++) { const u = i / n, px = x + u * w; let py = y;
    if (u < chaos) { const ph = (u * 7) % 1; py = y - (ph > 0.42 && ph < 0.47 ? 150 : ph > 0.47 && ph < 0.52 ? -70 : ph > 0.3 && ph < 0.38 ? 18 : 0); }
    else { py = y + Math.sin(u * 160) * 55 * (0.6 + rnd(i)) + Math.sin(u * 47) * 30; }
    pts.push(`${i ? 'L' : 'M'}${px.toFixed(1)} ${py.toFixed(1)}`); }
  return <Tr d={pts.join(' ')} k={k} c={c} w={8} />;
};
// la sombra alta que asusta por detrás (dedos largos)
export const Sombra: React.FC<{x: number; y: number; s?: number; k?: number; reach?: number}> = ({x, y, s = 1, k = 1, reach = 0}) => {
  const body = "M-95 0 L-85 -470 C-85 -520 -42 -535 -38 -560 C-115 -600 -95 -730 0 -730 C95 -730 115 -600 38 -560 C42 -535 85 -520 85 -470 L95 0";
  const hx = -(230 + 110 * reach), hy = -420 + 40 * reach;
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    <path d={body + ' Z'} fill="#0b140f" opacity={0.78 * clamp(k * 2)} />
    <Tr d={body} k={k} c={TIZA} w={6} />
    <ellipse cx={-34} cy={-640} rx={15} ry={24} fill={TIZA} opacity={clamp(k * 2 - 1)} /><ellipse cx={30} cy={-645} rx={15} ry={24} fill={TIZA} opacity={clamp(k * 2 - 1)} />
    <Tr d={`M-80 -460 C-140 -470 ${hx + 80} -450 ${hx} ${hy} M${hx} ${hy} l-70 -45 M${hx} ${hy} l-85 -5 M${hx} ${hy} l-75 40 M${hx} ${hy} l-40 70`} k={k} c={TIZA} w={6} />
  </g>);
};
