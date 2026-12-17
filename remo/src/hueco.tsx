// Kit «hueco por la Tierra» (19-dic, pregunta gancho ¿cuánto te demoras en caer al otro lado del mundo?): Tunel (tubo de roca en perspectiva, `heat` 0→1 hasta el núcleo),
// Caedor (Wilson: casco amarillo de ciclista, barba, ruana que aletea; pose fall | stand | hang, mood scream | hot | calm | puff), Bogota (Monserrate, articulado, hueco en la calle),
// Globo (la Tierra cortada con el hueco; `k` = por dónde va el que cae, -1 arriba … 1 abajo), MarJava (volcán, velero, hueco en el mar), Trancon (carros de espaldas, pitos), Termo, Gotas.
// Paleta: tierra naranja/rojiza + verde petróleo + amarillo casco.
import React from 'react';
import {clamp, ease, ramp} from './kit';
const OUT = '#1a1216', F = 'Montserrat';
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const lerp = (a: number, b: number, k: number) => a + (b - a) * clamp(k);
const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * clamp(k))).join(',')})`;
const L2: React.FC<{d: string; w: number; c: string}> = ({d, w, c}) => (<><path d={d} stroke={OUT} strokeWidth={w + 14} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" /></>);

// tubo visto desde arriba: anillos de roca que salen del centro
export const Tunel: React.FC<{t: number; v?: number; heat?: number; cx?: number; cy?: number}> = ({t, v = 0.55, heat = 0.35, cx = 540, cy = 1010}) => {
  const n = 9; const rs = [...Array(n)].map((_, i) => ({p: ((i / n + t * v) % 1 + 1) % 1, id: i + Math.floor(i / n + t * v) * 13})).sort((a, b) => b.p - a.p);
  const near = heat > 0.7 ? [150, 34, 20] : [44, 26, 34], mid = heat > 0.7 ? [240, 96, 24] : [176, 78, 40], far = heat > 0.7 ? [255, 232, 130] : [255, 196, 80];
  return (<g><rect x={-300} y={-300} width={1700} height={2500} fill={mix(near, [10, 6, 8], 0.25)} />
    {rs.map(({p, id}) => { const r = 70 * Math.pow(1750 / 70, p); const m = 18; let d = '';
      for (let j = 0; j <= m; j++) { const a = (j % m) / m * Math.PI * 2 + id * 0.7, rr = r * (0.9 + 0.2 * rnd(id * 31 + (j % m))); d += `${j ? 'L' : 'M'}${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)} `; }
      const c0 = p > 0.62 ? mix(mid, near, (p - 0.62) / 0.38) : mix(far, mid, p / 0.62); const c = id % 2 ? c0 : mix(c0.slice(4, -1).split(',').map(Number), [20, 10, 14], 0.16);
      return <g key={id}><path d={d + 'Z'} fill={c} stroke={OUT} strokeWidth={3 + p * 13} strokeLinejoin="round" />
        {[0, 1, 2, 3, 4].map(q => { const a = rnd(id * 7 + q) * 6.28, r1 = r * 0.8, r2 = r * 0.66; return <path key={q} d={`M${cx + Math.cos(a) * r1} ${cy + Math.sin(a) * r1} L${cx + Math.cos(a + 0.05) * r2} ${cy + Math.sin(a + 0.05) * r2}`} stroke={OUT} strokeWidth={2 + p * 9} strokeLinecap="round" opacity={0.55} />; })}</g>; })}
    <circle cx={cx} cy={cy} r={62 + Math.sin(t * 9) * 4} fill={heat > 0.7 ? '#fffbe0' : '#ffd76a'} /><circle cx={cx} cy={cy} r={150} fill={heat > 0.7 ? '#fff2a0' : '#ffb347'} opacity={0.28} />
    {[...Array(26)].map((_, i) => { const a = rnd(i + 3) * 6.28, p = (rnd(i + 50) + t * 1.9 * (v / 0.55)) % 1, r1 = 130 + p * 1100, l = 30 + p * 190; return <path key={i} d={`M${cx + Math.cos(a) * r1} ${cy + Math.sin(a) * r1} L${cx + Math.cos(a) * (r1 + l)} ${cy + Math.sin(a) * (r1 + l)}`} stroke="#fff4d8" strokeWidth={3 + p * 6} strokeLinecap="round" opacity={0.16 + 0.45 * p} />; })}
  </g>); };

export type Mood = 'scream' | 'hot' | 'calm' | 'puff';
export const Caedor: React.FC<{t: number; x: number; y: number; s?: number; rot?: number; pose?: 'fall' | 'stand' | 'hang'; mood?: Mood}> = ({t, x, y, s = 1, rot = 0, pose = 'fall', mood = 'scream'}) => {
  const f = t * 15, fl = (o: number, a: number) => Math.sin(f + o) * a; const fall = pose === 'fall', st = pose === 'stand';
  const sk = mood === 'hot' ? '#e8764a' : '#d99a6a', jeans = '#2f6f8f';
  const legs: [string, number, number, number][] = st ? [['M-44 190 L-48 300 L-50 400', -50, 416, -4], ['M44 190 L48 300 L50 400', 50, 416, 4]]
    : [[`M-52 170 Q${-120 + fl(0, 10)} 250 ${-168 + fl(0, 20)} ${330 + fl(1, 16)}`, -186 + fl(0, 20), 356 + fl(1, 16), 34], [`M52 170 Q${130 + fl(2, 10)} 240 ${176 + fl(2, 20)} ${318 + fl(3, 18)}`, 196 + fl(2, 20), 344 + fl(3, 18), -34]];
  const arms = st ? ['M-96 -6 Q-170 70 -168 150', 'M96 -6 Q170 70 168 150'] : [`M-110 -20 Q-220 ${-60 + fl(1, 12)} ${-280 + fl(1, 16)} ${-190 + fl(2, 26)}`, `M110 -20 Q226 ${-50 + fl(4, 12)} ${290 + fl(4, 16)} ${-176 + fl(5, 26)}`];
  const hands = st ? [[-168, 160], [168, 160]] : [[-284 + fl(1, 16), -204 + fl(2, 26)], [294 + fl(4, 16), -190 + fl(5, 26)]];
  // ruana: abre como campana cuando cae
  const w = fall ? 1 : 0.55; const pts = [-1, -0.6, -0.2, 0.2, 0.6, 1].map((u, i) => [u * (st ? 170 : 252) + (fall ? fl(i * 1.4, 14) : 0), (st ? 190 : 150) + (1 - u * u) * (st ? 40 : 78) + (fall ? fl(i * 2.1 + 1, 24) : Math.sin(t * 2 + i) * 3)]);
  let hem = ''; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i]; hem += ` Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + 30 * w * (i % 2 ? 1 : -0.6)} ${b[0]} ${b[1]}`; }
  const body = `M-58 -92 Q${st ? -130 : -190} -40 ${pts[0][0]} ${pts[0][1]}${hem} Q${st ? 130 : 190} -40 58 -92 Z`; const id = `ru${Math.round(x)}${pose}`;
  return (<g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`}>
    {legs.map(([d, fx, fy, r], i) => <g key={i}><L2 d={d} w={62} c={jeans} /><g transform={`translate(${fx},${fy}) rotate(${r})`}><path d={i ? 'M-30 -22 H30 Q74 0 72 26 H-34 Z' : 'M30 -22 H-30 Q-74 0 -72 26 H34 Z'} fill="#f4f1ea" stroke={OUT} strokeWidth={11} strokeLinejoin="round" /><path d={i ? 'M-30 14 H68' : 'M30 14 H-68'} stroke="#e4572e" strokeWidth={10} /></g></g>)}
    {arms.map((d, i) => <g key={i}><L2 d={d} w={44} c="#3d8a76" /><g transform={`translate(${hands[i][0]},${hands[i][1]})`}>{!st && [-40, -14, 14, 40].map((a, j) => <path key={j} d={`M0 0 L${Math.sin(a / 57) * 54} ${-Math.cos(a / 57) * 54}`} stroke={OUT} strokeWidth={30} strokeLinecap="round" />)}{!st && [-40, -14, 14, 40].map((a, j) => <path key={j} d={`M0 0 L${Math.sin(a / 57) * 54} ${-Math.cos(a / 57) * 54}`} stroke={sk} strokeWidth={17} strokeLinecap="round" />)}<circle r={28} fill={sk} stroke={OUT} strokeWidth={10} />{!st && <circle r={22} fill={sk} />}</g></g>)}
    <defs><clipPath id={id}><path d={body} /></clipPath></defs>
    <path d={body} fill="#a5673f" stroke={OUT} strokeWidth={14} strokeLinejoin="round" />
    <g clipPath={`url(#${id})`}>{[[30, 30, '#f2dfb8'], [78, 16, '#7a3b22'], [112, 34, '#e4572e'], [160, 14, '#f2dfb8']].map(([yy, h, c], i) => <path key={i} d={`M-320 ${yy as number} Q0 ${(yy as number) + 70 * w} 320 ${yy as number}`} stroke={c as string} strokeWidth={h as number} fill="none" />)}</g>
    <path d={body} fill="none" stroke={OUT} strokeWidth={14} strokeLinejoin="round" /><path d="M-52 -96 L0 -10 L52 -96 Z" fill="#f2dfb8" stroke={OUT} strokeWidth={11} strokeLinejoin="round" />
    {/* cabeza con casco de ciclista */}
    <g transform={`translate(0,${-190}) rotate(${fall ? fl(0.5, 4) : 0})`}>
      <rect x={-34} y={60} width={68} height={50} fill={sk} stroke={OUT} strokeWidth={11} />
      <path d="M-98 -70 Q-104 84 -50 110 Q0 132 50 110 Q104 84 98 -70 Z" fill={sk} stroke={OUT} strokeWidth={12} />
      <path d="M-100 8 Q-100 92 -50 112 Q0 132 50 112 Q100 92 100 8 Q84 40 60 40 Q0 24 -60 40 Q-84 40 -100 8 Z" fill="#3a2318" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
      {mood === 'scream' && <><ellipse cx={0} cy={72} rx={36} ry={34 + fl(0, 4)} fill="#5c1119" stroke={OUT} strokeWidth={9} /><path d="M-26 52 Q0 44 26 52 L24 62 H-24 Z" fill="#fff" /><ellipse cx={0} cy={92} rx={20} ry={11} fill="#f0737d" /></>}
      {mood === 'hot' && <><path d="M-34 62 Q0 46 34 62 Q30 98 0 98 Q-30 98 -34 62 Z" fill="#5c1119" stroke={OUT} strokeWidth={9} /><path d={`M-14 84 Q0 78 14 84 L12 ${128 + fl(0, 5)} Q0 ${142 + fl(0, 5)} -12 ${128 + fl(0, 5)} Z`} fill="#f0737d" stroke={OUT} strokeWidth={8} /></>}
      {mood === 'puff' && <circle cx={0} cy={72} r={17} fill="#5c1119" stroke={OUT} strokeWidth={9} />}
      {mood === 'calm' && <path d="M-30 64 Q0 92 30 64" stroke="#f2dfb8" strokeWidth={12} fill="none" strokeLinecap="round" />}
      {[-40, 40].map((ex, i) => <g key={i}><circle cx={ex} cy={-4} r={mood === 'scream' || mood === 'puff' ? 31 : 26} fill="#fff" stroke={OUT} strokeWidth={9} /><circle cx={ex + (mood === 'puff' ? 0 : fl(0.3, 2))} cy={mood === 'puff' ? 12 : -2} r={mood === 'scream' ? 9 : 12} fill={OUT} />{mood === 'hot' && <path d={`M${ex - 28} -22 Q${ex} -4 ${ex + 28} -22 L${ex + 28} -40 H${ex - 28} Z`} fill={sk} stroke={OUT} strokeWidth={8} />}</g>)}
      <path d="M-12 20 Q0 40 14 20" stroke={OUT} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d="M-116 -26 Q-118 -150 0 -154 Q118 -150 116 -26 Q60 -52 0 -52 Q-60 -52 -116 -26 Z" fill="#ffd23f" stroke={OUT} strokeWidth={13} strokeLinejoin="round" />
      <path d="M-64 -126 Q-74 -90 -72 -58 M0 -140 V-66 M64 -126 Q74 -90 72 -58" stroke={OUT} strokeWidth={20} strokeLinecap="round" /><path d="M-100 -60 Q-92 -110 -62 -132" stroke="#fff3b8" strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d="M-104 -10 Q-92 70 -30 122 M104 -10 Q92 70 30 122" stroke={OUT} strokeWidth={9} fill="none" /></g>
  </g>); };

export const Gotas: React.FC<{t: number; x: number; y: number; n?: number}> = ({t, x, y, n = 7}) => (<g>{[...Array(n)].map((_, i) => { const k = (t * 1.7 + rnd(i)) % 1, a = -2.6 + i * 0.36; return <path key={i} transform={`translate(${x + Math.cos(a) * (130 + k * 170)},${y + Math.sin(a) * (130 + k * 170)}) rotate(${a * 57 + 90})`} d="M0 -24 Q20 4 0 16 Q-20 4 0 -24 Z" fill="#8fd8ee" stroke={OUT} strokeWidth={6} opacity={1 - k} />; })}</g>);
export const Termo: React.FC<{t: number; x: number; y: number; s?: number; k: number}> = ({t, x, y, s = 1, k}) => (<g transform={`translate(${x},${y}) scale(${s}) rotate(${k >= 1 ? Math.sin(t * 46) * 2 : 0})`}>
  <rect x={-38} y={-330} width={76} height={380} rx={38} fill="#fff" stroke={OUT} strokeWidth={13} /><circle cy={80} r={66} fill="#fff" stroke={OUT} strokeWidth={13} /><circle cy={80} r={46} fill="#e0252f" /><rect x={-16} y={60 - 350 * clamp(k)} width={32} height={350 * clamp(k)} rx={14} fill="#e0252f" /><rect x={-38} y={18} width={76} height={30} fill="none" />
  {[0, 1, 2, 3, 4].map(i => <path key={i} d={`M38 ${-280 + i * 62} h-20`} stroke={OUT} strokeWidth={8} />)}</g>);

// Bogotá: cielo, Monserrate, edificios, articulado rojo y el hueco en la calle (corte)
const Monserrate: React.FC<{y: number; x?: number; s?: number}> = ({y, x = 0, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}><path d="M-520 60 L-20 -190 Q120 -330 260 -420 Q330 -470 400 -410 Q520 -300 640 -260 Q760 -380 860 -340 Q1000 -250 1300 -60 V60 H-200 Z" fill="#2f7a5e" stroke={OUT} strokeWidth={12} strokeLinejoin="round" /><path d="M260 -420 Q330 -470 400 -410 Q360 -260 250 -120 Q210 -60 120 0 M860 -340 Q820 -180 700 -40" stroke="#1f5a46" strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.7} />
  <g transform="translate(326,-446)"><rect x={-46} y={-44} width={92} height={52} fill="#fff" stroke={OUT} strokeWidth={8} /><rect x={-24} y={-92} width={30} height={58} fill="#fff" stroke={OUT} strokeWidth={8} /><path d="M-30 -92 L-9 -124 L12 -92 Z M-52 -44 L0 -70 L52 -44 Z" fill="#c1392b" stroke={OUT} strokeWidth={7} strokeLinejoin="round" /></g></g>);
export const Bogota: React.FC<{t: number; bus?: number}> = ({t, bus = 0}) => (<g><defs><linearGradient id="hbsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4fb3bf" /><stop offset="1" stopColor="#e7f3d8" /></linearGradient></defs>
  <rect x={-200} y={-200} width={1500} height={2400} fill="url(#hbsky)" />
  {[0, 1, 2].map(i => <g key={i} transform={`translate(${(i * 430 + t * 22) % 1300 - 80},${330 + i * 110}) scale(${1 + i * 0.2})`} opacity={0.9}><ellipse rx={110} ry={30} fill="#fff" /><ellipse cx={-30} cy={-26} rx={54} ry={34} fill="#fff" /><ellipse cx={36} cy={-18} rx={44} ry={26} fill="#fff" /></g>)}
  <Monserrate x={230} y={1010} />
  {[[0, 250, '#c9674a'], [120, 330, '#e0a860'], [250, 200, '#b5503a'], [760, 290, '#c9674a'], [880, 220, '#d98a5a'], [980, 340, '#b5503a']].map(([x, h, c], i) => <g key={i}><rect x={x as number} y={1080 - (h as number)} width={118} height={(h as number) + 20} fill={c as string} stroke={OUT} strokeWidth={9} />{[...Array(Math.floor((h as number) / 62))].map((_, r) => [0, 1].map(q => <rect key={r + '-' + q} x={(x as number) + 20 + q * 46} y={1100 - (h as number) + r * 62} width={30} height={32} fill="#f4e7b0" stroke={OUT} strokeWidth={5} />))}</g>)}
  <rect x={-200} y={1080} width={1500} height={110} fill="#8d8a88" stroke={OUT} strokeWidth={11} /><path d="M-200 1136 H1300" stroke="#ffd23f" strokeWidth={9} strokeDasharray="60 40" />
  <g transform={`translate(${lerp(-620, -230, bus)},1084)`}><rect x={0} y={-150} width={560} height={132} rx={22} fill="#d7263d" stroke={OUT} strokeWidth={11} /><path d="M270 -150 V-18" stroke={OUT} strokeWidth={26} /><path d="M270 -144 V-24" stroke="#555" strokeWidth={12} strokeDasharray="10 8" />{[20, 104, 188, 300, 384, 468].map(x => <rect key={x} x={x} y={-128} width={66} height={54} rx={8} fill="#bfe6ef" stroke={OUT} strokeWidth={7} />)}{[90, 420].map(x => <circle key={x} cx={x} cy={-14} r={32} fill="#333" stroke={OUT} strokeWidth={10} />)}</g>
  {/* corte de la tierra con el hueco */}
  <path d="M-200 1190 H420 V2200 H-200 Z M660 1190 H1300 V2200 H660 Z" fill="#8a4a2c" stroke={OUT} strokeWidth={12} /><path d="M-200 1270 H414 M666 1270 H1300" stroke="#b5683c" strokeWidth={34} /><path d="M-200 1520 H414 M666 1520 H1300" stroke="#6b3420" strokeWidth={26} />
  {[[90, 1380, 34], [300, 1430, 24], [170, 1640, 40], [800, 1390, 30], [980, 1600, 42], [760, 1720, 26]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r * 1.3} ry={r} fill="#c98a5a" stroke={OUT} strokeWidth={8} />)}
  <rect x={420} y={1080} width={240} height={1200} fill="#120a0c" /><path d="M420 1080 V2200 M660 1080 V2200" stroke={OUT} strokeWidth={14} /><rect x={428} y={1700} width={224} height={500} fill="#e4572e" opacity={0.22 + 0.06 * Math.sin(t * 8)} /><rect x={428} y={1850} width={224} height={400} fill="#ffd23f" opacity={0.2} />
  {[386, 694].map((x, i) => <g key={i} transform={`translate(${x},1082)`}><path d="M-24 0 L-9 -82 H9 L24 0 Z" fill="#ff7a1a" stroke={OUT} strokeWidth={8} strokeLinejoin="round" /><path d="M-16 -32 H16" stroke="#fff" strokeWidth={13} /><rect x={-34} y={-6} width={68} height={13} fill="#ff7a1a" stroke={OUT} strokeWidth={6} /></g>)}
</g>);

// la Tierra cortada por la mitad, con el hueco de polo a polo del dibujo. k: -1 arriba, 0 centro, 1 abajo
export const Globo: React.FC<{t: number; k: number; R?: number; cy?: number; arrows?: number; trail?: number}> = ({t, k, R = 420, cy = 1010, arrows = 0}) => (<g>
  <rect x={-300} y={-300} width={1700} height={2500} fill="#0d3640" />{[...Array(60)].map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 90) * 1920} r={2 + rnd(i + 7) * 4} fill="#dff5ee" opacity={0.35 + 0.4 * Math.sin(t * 3 + i)} />)}
  <circle cx={540} cy={cy} r={R + 34} fill="#7fd6e0" opacity={0.25} /><circle cx={540} cy={cy} r={R} fill="#2f8fb0" stroke={OUT} strokeWidth={14} />
  <path d={`M${540 - R * 0.62} ${cy - R * 0.78} A${R} ${R} 0 0 1 ${540 + R * 0.5} ${cy - R * 0.866}`} stroke="#4fae5c" strokeWidth={26} fill="none" /><path d={`M${540 + R * 0.2} ${cy + R * 0.98} A${R} ${R} 0 0 0 ${540 + R * 0.62} ${cy + R * 0.785}`} stroke="#4fae5c" strokeWidth={26} fill="none" />
  <circle cx={540} cy={cy} r={R * 0.93} fill="#b5482a" stroke={OUT} strokeWidth={8} /><circle cx={540} cy={cy} r={R * 0.74} fill="#d9652c" /><circle cx={540} cy={cy} r={R * 0.54} fill="#f2932e" stroke={OUT} strokeWidth={6} /><circle cx={540} cy={cy} r={R * 0.24 + Math.sin(t * 6) * 4} fill="#fff0a0" stroke={OUT} strokeWidth={6} />
  {[...Array(16)].map((_, i) => { const a = i * 0.39 + 0.2, r = R * (0.8 + 0.07 * rnd(i)); return <path key={i} d={`M${540 + Math.cos(a) * r} ${cy + Math.sin(a) * r} q14 -14 28 0`} stroke="#8a3420" strokeWidth={9} fill="none" strokeLinecap="round" />; })}
  <rect x={512} y={cy - R - 12} width={56} height={2 * R + 24} fill="#150b0d" stroke={OUT} strokeWidth={8} />
  {arrows > 0 && [-1, 1].map(d => [0, 1].map(j => { const b = (t * 1.3 + j * 0.5) % 1; const yy = cy + d * (R * 0.75 - b * R * 0.4); return <path key={d + '' + j} opacity={arrows * (1 - b)} transform={`translate(540,${yy}) scale(1,${-d})`} d="M-110 -26 L-70 26 L-30 -26 M30 -26 L70 26 L110 -26" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />; }))}
  <Caedor t={t} x={540} y={cy + k * R * 0.95} s={0.34} rot={k > 0.98 ? 180 : 0} mood="scream" />
</g>);

// mar de Java: volcán, velero, remolino con el hueco
export const MarJava: React.FC<{t: number; children?: any; front?: any}> = ({t, children}) => (<g><defs><linearGradient id="mjsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f7f8c" /><stop offset="0.62" stopColor="#ffd9a0" /></linearGradient></defs>
  <rect x={-300} y={-300} width={1700} height={2500} fill="url(#mjsky)" /><circle cx={800} cy={860} r={130} fill="#fff1b8" /><circle cx={800} cy={860} r={190} fill="#fff1b8" opacity={0.3} />
  <path d="M-120 1140 Q60 1080 170 840 Q200 800 240 810 H310 Q350 800 380 850 Q480 1070 660 1140 Z" fill="#3a7d5a" stroke={OUT} strokeWidth={12} strokeLinejoin="round" /><path d="M176 834 Q230 900 276 860 Q320 910 372 838 Q340 800 310 810 H240 Q200 800 176 834 Z" fill="#7a5a4a" stroke={OUT} strokeWidth={8} />{[0, 1, 2].map(i => { const k = (t * 0.25 + i / 3) % 1; return <circle key={i} cx={276 + k * 90} cy={790 - k * 190} r={26 + k * 50} fill="#fff" opacity={0.5 * (1 - k)} />; })}
  {[30, 110, 470, 560].map((x, i) => <g key={i} transform={`translate(${x},1120) rotate(${Math.sin(t * 2 + i) * 3})`}><path d="M0 20 Q10 -50 -4 -104" stroke={OUT} strokeWidth={17} fill="none" /><path d="M0 20 Q10 -50 -4 -104" stroke="#8a5a34" strokeWidth={9} fill="none" />{[-70, -20, 30, 80].map(a => <path key={a} d={`M-4 -104 q${a * 0.6} -36 ${a} ${Math.abs(a) * 0.3 - 4}`} stroke="#1f5a3c" strokeWidth={17} fill="none" strokeLinecap="round" />)}</g>)}
  <rect x={-300} y={1134} width={1700} height={1200} fill="#1f93a8" /><path d="M-300 1134 H1400" stroke={OUT} strokeWidth={11} />
  <g transform={`translate(930,${1172 + Math.sin(t * 2) * 6}) rotate(${Math.sin(t * 1.7) * 3})`}><path d="M6 -24 V-260 Q120 -150 130 -40 Z" fill="#e4572e" stroke={OUT} strokeWidth={9} strokeLinejoin="round" /><path d="M20 -150 L96 -120 M14 -90 L122 -76" stroke="#fff" strokeWidth={14} /><path d="M-120 -30 Q0 20 140 -34 Q100 34 10 34 Q-80 34 -120 -30 Z" fill="#8a5a34" stroke={OUT} strokeWidth={10} strokeLinejoin="round" /></g>
  {[...Array(14)].map((_, i) => <path key={i} d={`M${(rnd(i) * 1200 + t * 26) % 1250 - 90} ${1240 + i * 52} q34 -22 68 0 q34 22 68 0`} stroke="#8fe0e6" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.75} />)}
  <ellipse cx={540} cy={1490} rx={300} ry={92} fill="#8fe0e6" stroke={OUT} strokeWidth={12} /><ellipse cx={540} cy={1490} rx={236} ry={68} fill="#0d4a58" /><ellipse cx={540} cy={1498} rx={178} ry={48} fill="#0a0c12" />
  {[0, 1, 2].map(i => <ellipse key={i} cx={540} cy={1490} rx={300 + ((t * 0.6 + i / 3) % 1) * 190} ry={92 + ((t * 0.6 + i / 3) % 1) * 62} fill="none" stroke="#fff" strokeWidth={8} opacity={0.6 * (1 - ((t * 0.6 + i / 3) % 1))} />)}
  {children}
</g>);
export const Chorro: React.FC<{t: number; t0: number; x?: number; y?: number; s?: number}> = ({t, t0, x = 540, y = 1490, s = 1}) => { const k = (t - t0) / 0.95; if (k < 0 || k > 1) return null; return (<g transform={`translate(${x},${y}) scale(${s})`}>
  {[...Array(18)].map((_, i) => { const a = -Math.PI / 2 + (i - 8.5) * 0.13, v = 520 + rnd(i) * 420; const px = Math.cos(a) * v * k, py = Math.sin(a) * v * k * 1.25 + 760 * k * k; return <path key={i} transform={`translate(${px},${py}) scale(${(1 - k * 0.5) * (0.8 + rnd(i + 5))})`} d="M0 -34 Q28 6 0 24 Q-28 6 0 -34 Z" fill={i % 3 ? '#8fe0e6' : '#fff'} stroke={OUT} strokeWidth={8} />; })}
  <path d={`M-150 10 Q-130 ${-360 * Math.sin(k * 3.14)} -60 ${-470 * Math.sin(k * 3.14)} Q0 ${-560 * Math.sin(k * 3.14)} 60 ${-470 * Math.sin(k * 3.14)} Q130 ${-360 * Math.sin(k * 3.14)} 150 10 Z`} fill="#d8f7f6" stroke={OUT} strokeWidth={11} opacity={1 - k * 0.6} /></g>); };

// trancón: filas de carros de espaldas con luces de freno
const CARS = ['#ffd23f', '#e8e4dc', '#4a7fb5', '#7d8a94', '#ffd23f', '#b5503a', '#3d8a76', '#e8e4dc', '#555b66'];
const Carro: React.FC<{x: number; y: number; s: number; c: string; brake: number; taxi?: boolean}> = ({x, y, s, c, brake, taxi}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-120} y={-34} width={44} height={50} rx={10} fill="#222" stroke={OUT} strokeWidth={8} /><rect x={76} y={-34} width={44} height={50} rx={10} fill="#222" stroke={OUT} strokeWidth={8} />
  <path d="M-104 -120 Q-92 -206 -62 -212 H62 Q92 -206 104 -120 Z" fill={c} stroke={OUT} strokeWidth={11} strokeLinejoin="round" /><path d="M-80 -126 Q-72 -186 -52 -190 H52 Q72 -186 80 -126 Z" fill="#27404a" stroke={OUT} strokeWidth={8} strokeLinejoin="round" /><circle cx={-32} cy={-146} r={20} fill="#15242b" /><rect x={-132} y={-126} width={264} height={108} rx={26} fill={c} stroke={OUT} strokeWidth={11} />
  {[-98, 98].map(q => <g key={q}><rect x={q - 26} y={-104} width={52} height={34} rx={10} fill={brake > 0.5 ? '#ff3b30' : '#8f1f1f'} stroke={OUT} strokeWidth={7} />{brake > 0.5 && <circle cx={q} cy={-87} r={52} fill="#ff3b30" opacity={0.3} />}</g>)}<rect x={-40} y={-64} width={80} height={30} rx={5} fill="#ffe27a" stroke={OUT} strokeWidth={6} />
  {taxi && <rect x={-34} y={-238} width={68} height={28} rx={8} fill="#fff" stroke={OUT} strokeWidth={8} />}</g>);
export const Trancon: React.FC<{t: number; pito?: number}> = ({t, pito = 0}) => (<g><defs><linearGradient id="trs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#274b5c" /><stop offset="0.5" stopColor="#f08a4a" /></linearGradient></defs><rect x={-200} y={-200} width={1500} height={2400} fill="url(#trs)" /><Monserrate x={90} y={960} s={0.82} />
  <path d="M400 930 H680 L1500 2200 H-420 Z" fill="#4b4a50" stroke={OUT} strokeWidth={12} /><path d="M490 940 L210 2000 M590 940 L870 2000" stroke="#f4f1ea" strokeWidth={14} strokeDasharray="70 60" opacity={0.6} />
  {[0, 1, 2, 3, 4, 5].map(r => { const z = r / 5, y = 985 + z * z * 800 + z * 90, s = 0.26 + z * 1.12, sp = 96 + z * 330; return [-1, 0, 1].map(q => <Carro key={r + '' + q} x={540 + q * sp + Math.sin(r * 3 + q) * 6} y={y + Math.sin(t * 24 + r * 2 + q) * 1.6} s={s} c={CARS[(r * 3 + q + 1) % 9]} taxi={CARS[(r * 3 + q + 1) % 9] === '#ffd23f'} brake={Math.sin(t * 5 + r * 1.7 + q * 2) > -0.4 ? 1 : 0} />); })}
  {pito > 0 && [[210, 1180, -14], [850, 1240, 12], [330, 1010, 8]].map(([x, y, a], i) => { const k = (t * 2.1 + i * 0.36) % 1; return <text key={i} transform={`translate(${x},${y - k * 70}) rotate(${a}) scale(${0.7 + k * 0.5})`} opacity={1 - k} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={76} fill="#fff" stroke={OUT} strokeWidth={16} paintOrder="stroke">¡PIIII!</text>; })}
</g>);
