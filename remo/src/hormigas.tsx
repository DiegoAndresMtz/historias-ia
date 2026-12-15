// Kit «hormigas» (17-dic, pregunta gancho ¿cuántas hormigas para levantarte?): parque de picnic, hormiga grande articulada (marcha en trípode),
// alfombra de hormigas, Beto (bigote, camiseta de rayas, medias con chanclas) acostado o de pie, planeta con hormigas, cañón del Chicamocha, hormiga culona tostada.
import React from 'react';
import {clamp, ease, ramp} from './kit';
const OUT = '#1b1b1f', F = 'Montserrat', D = Math.PI / 180;
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

export const Park: React.FC<{t: number; ground?: number; blanket?: boolean}> = ({t, ground = 1380, blanket = true}) => (<>
  <defs><linearGradient id="pksky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6ec6ff" /><stop offset="1" stopColor="#e8f9ff" /></linearGradient>
    <linearGradient id="pkgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8ccf57" /><stop offset="1" stopColor="#4f9a35" /></linearGradient></defs>
  <rect width={1080} height={1920} fill="url(#pksky)" />
  <circle cx={170} cy={520} r={90} fill="#fff3b0" />
  {[[700, 470, 1], [300, 640, 0.7], [960, 690, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + Math.sin(t * 0.3 + i) * 14},${y}) scale(${s})`} fill="#fff" opacity={0.95}>
    <ellipse rx={130} ry={42} /><ellipse cx={-50} cy={-34} rx={60} ry={44} /><ellipse cx={40} cy={-46} rx={72} ry={56} /></g>)}
  <path d={`M0 ${ground - 250} Q260 ${ground - 390} 560 ${ground - 270} Q820 ${ground - 400} 1080 ${ground - 290} L1080 ${ground} L0 ${ground} Z`} fill="#7cbf6a" />
  {[[90, 1], [320, 0.75], [800, 0.85], [1010, 1.1]].map(([x, s], i) => <g key={i} transform={`translate(${x},${ground - 150}) scale(${s}) rotate(${Math.sin(t * 0.9 + i) * 1.2})`}>
    <rect x={-20} y={-150} width={40} height={180} fill="#8a5a34" stroke={OUT} strokeWidth={6} />
    <path d="M-150 -170 Q-170 -270 -80 -290 Q-60 -390 40 -360 Q140 -370 140 -270 Q190 -190 100 -150 Q-20 -120 -150 -170 Z" fill="#3f9a4a" stroke={OUT} strokeWidth={7} />
    <path d="M-100 -220 q30 -40 70 -30 M10 -300 q40 -20 70 10" stroke="#6cc46b" strokeWidth={14} strokeLinecap="round" fill="none" /></g>)}
  <path d={`M0 ${ground - 110} Q540 ${ground - 170} 1080 ${ground - 100} L1080 1920 L0 1920 Z`} fill="url(#pkgr)" />
  {blanket && <g><path d={`M130 ${ground + 60} L950 ${ground + 40} L1060 ${ground + 330} L20 ${ground + 350} Z`} fill="#fff" stroke={OUT} strokeWidth={7} />
    {[...Array(6)].map((_, i) => <path key={i} d={`M${170 + i * 137} ${ground + 58 - i * 3.5} L${75 + i * 173} ${ground + 348 - i * 3} l86 -2 L${238 + i * 137} ${ground + 56 - i * 3.5} Z`} fill="#e4384a" opacity={0.75} />)}
    {[0, 1].map(i => <path key={'h' + i} d={`M${92 - i * 48} ${ground + 130 + i * 120} L${986 + i * 44} ${ground + 110 + i * 120} l14 46 L${72 - i * 48} ${ground + 178 + i * 120} Z`} fill="#e4384a" opacity={0.45} />)}</g>}
  {[...Array(44)].map((_, i) => { const x = rnd(i) * 1080, y = ground - 60 + rnd(i + 40) * 560; return <path key={'g' + i} d={`M${x} ${y} q${-6 + Math.sin(t * 2 + i) * 4} -26 -10 -40 M${x + 8} ${y} q${4 + Math.sin(t * 2 + i) * 4} -30 8 -46`} stroke="#3c7f2a" strokeWidth={6} strokeLinecap="round" fill="none" opacity={blanket && y > ground + 30 && y < ground + 340 ? 0 : 0.8} />; })}
</>);

// hormiga grande de lado (mira a la derecha), cuerpo de ~300 px. lift = 0..1 patas de adelante arriba; eyes = 'ok'|'scared'|'push'; walk = velocidad
export const Ant: React.FC<{t: number; x: number; y: number; s?: number; face?: 1 | -1; lift?: number; eyes?: 'ok' | 'scared' | 'push'; walk?: number; col?: string; rot?: number}> =
  ({t, x, y, s = 1, face = 1, lift = 0, eyes = 'ok', walk = 0, col = '#c4511f', rot = 0}) => {
  const dk = '#7a2c10'; const ph = t * walk;
  const leg = (hx: number, i: number, back: boolean) => { const off = ((i + (back ? 1 : 0)) % 2) * Math.PI; const sw = walk ? Math.sin(ph + off) * 26 : 0, up = walk ? Math.max(0, Math.cos(ph + off)) * 22 : 0;
    const front = i === 2 && lift > 0; const fx = hx + (i - 1) * 74 + sw, fy = -up;
    const ex = front ? hx + 70 : hx + (i - 1) * 60 + sw * 0.4, ey = front ? -150 - 50 * lift : -128;
    const tx = front ? hx + 40 + 30 * (1 - lift) : fx, ty = front ? -150 - 130 * lift : fy;
    return <g key={i + (back ? 'b' : 'f')}><path d={`M${hx} -86 L${ex} ${ey} L${tx} ${ty} ${front ? '' : 'l16 2'}`} stroke={OUT} strokeWidth={back ? 17 : 20} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${hx} -86 L${ex} ${ey} L${tx} ${ty} ${front ? '' : 'l16 2'}`} stroke={back ? dk : col} strokeWidth={back ? 9 : 11} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>; };
  const an = Math.sin(t * 6) * 8; const jit = eyes === 'push' ? Math.sin(t * 60) * 2 : 0;
  return (<g transform={`translate(${x + jit * s},${y}) scale(${face * s},${s}) rotate(${rot})`}>
    <ellipse cx={-10} cy={6} rx={190} ry={16} fill="#000" opacity={0.18} />
    {[0, 1, 2].map(i => leg(-38 + i * 36, i, true))}
    <ellipse cx={-135} cy={-108} rx={88} ry={62} transform={`rotate(${-12 + Math.sin(t * 2) * 2} -135 -108)`} fill={col} stroke={OUT} strokeWidth={8} />
    <path d="M-170 -158 q-22 48 -4 96 M-128 -170 q-18 58 -2 118 M-92 -156 q-12 46 0 88" stroke={dk} strokeWidth={7} fill="none" opacity={0.7} />
    <ellipse cx={-158} cy={-138} rx={30} ry={13} transform="rotate(-24 -158 -138)" fill="#ffb27d" opacity={0.75} />
    <circle cx={-52} cy={-92} r={18} fill={dk} stroke={OUT} strokeWidth={6} />
    <ellipse cx={4} cy={-100} rx={56} ry={36} fill={col} stroke={OUT} strokeWidth={8} /><ellipse cx={-8} cy={-116} rx={24} ry={8} fill="#ffb27d" opacity={0.7} />
    {[0, 1, 2].map(i => leg(-38 + i * 36, i, false))}
    <g transform={`rotate(${lift * -22} 60 -110)`}>
      <path d={`M120 -176 Q${150} ${-240 + an} ${196} ${-232 + an} M104 -180 Q${112} ${-252 - an} ${156} ${-266 - an}`} stroke={OUT} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d="M152 -96 q34 10 26 38 q-16 -4 -34 -20 M140 -86 q18 22 2 42 q-12 -10 -16 -30" fill={dk} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      <path d="M52 -118 Q50 -184 112 -186 Q172 -182 170 -124 Q164 -78 110 -78 Q58 -80 52 -118 Z" fill={col} stroke={OUT} strokeWidth={8} />
      <ellipse cx={92} cy={-162} rx={26} ry={10} transform="rotate(-18 92 -162)" fill="#ffb27d" opacity={0.75} />
      {eyes === 'push' ? <path d="M112 -140 l22 12 l-22 12 M152 -140 l-14 12 l14 12" stroke={OUT} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        : <><ellipse cx={122} cy={-130} rx={eyes === 'scared' ? 24 : 19} ry={eyes === 'scared' ? 28 : 22} fill="#fff" stroke={OUT} strokeWidth={5} /><circle cx={eyes === 'scared' ? 122 : 128} cy={eyes === 'scared' ? -132 : -128} r={eyes === 'scared' ? 6 : 10} fill={OUT} /></>}
    </g></g>);
};
// hormiga simple para multitudes
export const Mini: React.FC<{t: number; x: number; y: number; s?: number; i?: number; face?: 1 | -1; up?: boolean; col?: string; rot?: number}> = ({t, x, y, s = 1, i = 0, face = 1, up = false, col, rot = 0}) => {
  const c = col ?? ['#8f3414', '#a8431a', '#6f2610'][i % 3]; const w = Math.sin(t * 22 + i * 1.7) * 7;
  return (<g transform={`translate(${x},${y - Math.abs(w) * 0.3 * s}) scale(${face * s},${s}) rotate(${rot})`}>
    <path d={up ? `M-10 -14 L${-18 + w} 0 M0 -14 L${w} 0 M6 -18 L10 -38 M14 -18 L${22} -38 M-6 -18 L-12 -36` : `M-10 -14 L${-22 + w} 0 M-2 -14 L${-2 - w} 0 M8 -14 L${20 + w} 0 M-6 -14 L${-12 - w} 0 M4 -14 L${10 - w} 0`} stroke="#2a0f06" strokeWidth={4} strokeLinecap="round" fill="none" />
    <ellipse cx={-22} cy={-18} rx={16} ry={11} fill={c} stroke="#2a0f06" strokeWidth={3} /><ellipse cx={0} cy={-17} rx={10} ry={7} fill={c} stroke="#2a0f06" strokeWidth={3} />
    <circle cx={18} cy={-20} r={10} fill={c} stroke="#2a0f06" strokeWidth={3} /><path d="M22 -28 l10 -10 M18 -30 l4 -12" stroke="#2a0f06" strokeWidth={3} strokeLinecap="round" />
    <circle cx={21} cy={-22} r={3} fill="#fff" /></g>);
};
// alfombra de hormigas: rows filas centradas en cx; k = 0..1 qué tanto han llegado desde los lados
export const Carpet: React.FC<{t: number; cx: number; y: number; w: number; rows: number; per: number; k?: number; up?: boolean; s?: number; dy?: number; taper?: number}> =
  ({t, cx, y, w, rows, per, k = 1, up = false, s = 1, dy = 26, taper = 0.06}) => (<g>
  {[...Array(rows)].flatMap((_, r) => [...Array(per)].map((_, j) => { const id = r * 31 + j; const u = (j + 0.5 + (r % 2) * 0.5) / per - 0.5 + (rnd(id) - 0.5) * 0.04; const side = u < 0 ? -1 : 1;
    const q = ease(clamp(k * 1.7 - rnd(id + 9) * 0.7)); const tx = cx + u * w * (1 + r * taper), sx = side < 0 ? -80 - rnd(id) * 300 : 1160 + rnd(id) * 300;
    return <Mini key={id} t={t} i={id} x={sx + (tx - sx) * q} y={y + r * dy + rnd(id + 3) * 8} s={s * (0.9 + rnd(id + 5) * 0.25)} face={side < 0 ? 1 : -1} up={up && q > 0.98} />; }))}</g>);

// cara de Beto (de frente): bigote, crespos, ojos grandes
export const BetoHead: React.FC<{t: number; mood: 'sleep' | 'shock' | 'happy' | 'eat'; chew?: number}> = ({t, mood, chew = 0}) => {
  const bl = ((t * 0.6 + 1.5) % 3) < 0.09;
  return (<g>
    <path d="M-92 10 Q-100 -96 0 -104 Q100 -96 92 10 Q88 96 0 108 Q-88 96 -92 10 Z" fill="#d79b6c" stroke={OUT} strokeWidth={8} />
    <path d="M40 -92 Q100 -70 92 10 Q88 96 0 108 Q60 60 62 0 Q62 -60 40 -92 Z" fill="#b97d50" opacity={0.6} />
    <ellipse cx={-96} cy={14} rx={18} ry={26} fill="#d79b6c" stroke={OUT} strokeWidth={7} /><ellipse cx={96} cy={14} rx={18} ry={26} fill="#c98a5c" stroke={OUT} strokeWidth={7} />
    {[[-84, -56], [-64, -92], [-30, -116], [8, -122], [46, -110], [76, -80], [90, -44], [-96, -24], [-8, -92], [30, -88], [-40, -86]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i > 7 ? 24 : 30} fill="#2a1a12" stroke={OUT} strokeWidth={5} />)}
    {mood === 'sleep' || bl ? <path d="M-54 -2 q20 16 40 0 M14 -2 q20 16 40 0" stroke={OUT} strokeWidth={7} fill="none" strokeLinecap="round" />
      : mood === 'eat' || mood === 'happy' ? <><path d="M-56 2 q20 -26 40 0 M16 2 q20 -26 40 0" stroke={OUT} strokeWidth={8} fill="none" strokeLinecap="round" /></>
      : <>{[-34, 34].map(x => <g key={x}><ellipse cx={x} cy={-4} rx={27} ry={32} fill="#fff" stroke={OUT} strokeWidth={6} /><circle cx={x + Math.sin(t * 5) * 5} cy={0} r={9} fill={OUT} /></g>)}</>}
    <path d={mood === 'shock' ? 'M-62 -52 q24 -20 48 -8 M62 -52 q-24 -20 -48 -8' : 'M-60 -34 q24 -14 46 -4 M60 -34 q-24 -14 -46 -4'} stroke="#2a1a12" strokeWidth={13} fill="none" strokeLinecap="round" />
    <path d="M-12 8 Q0 40 14 30" stroke="#8f5a36" strokeWidth={7} fill="none" strokeLinecap="round" />
    {mood === 'shock' ? <ellipse cx={0} cy={76} rx={20} ry={24} fill="#5a1620" stroke={OUT} strokeWidth={6} />
      : mood === 'eat' ? <ellipse cx={0} cy={72} rx={24} ry={6 + 18 * chew} fill="#5a1620" stroke={OUT} strokeWidth={6} /> : mood === 'happy' ? <path d="M-30 62 q30 34 60 0 Z" fill="#fff" stroke={OUT} strokeWidth={6} /> : <path d="M-14 72 q14 8 28 0" stroke={OUT} strokeWidth={6} fill="none" />}
    <path d="M0 40 Q-34 30 -56 58 Q-28 62 0 54 Q28 62 56 58 Q34 30 0 40 Z" fill="#2a1a12" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
  </g>);
};
// Beto acostado boca arriba, cabeza a la izquierda; (x,y) = centro de la espalda. panic 0..1 agita brazos y piernas
export const BetoLying: React.FC<{t: number; x: number; y: number; s?: number; mood?: 'sleep' | 'shock'; panic?: number; rot?: number}> = ({t, x, y, s = 1, mood = 'shock', panic = 1, rot = 0}) => {
  const a = Math.sin(t * 9) * 22 * panic, b = Math.cos(t * 10.3) * 20 * panic; const br = Math.sin(t * 2) * 4;
  const limb = (d: string, c: string, w: number) => <><path d={d} stroke={OUT} strokeWidth={w + 14} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" /></>;
  const arm = (r: number, sx: number) => <g transform={`rotate(${r} ${sx} -90)`}>{limb(`M${sx} -86 L${sx - 10} -200 L${sx + 20} -290`, '#d79b6c', 34)}<circle cx={sx + 20} cy={-302} r={27} fill="#d79b6c" stroke={OUT} strokeWidth={7} />
    <path d={`M${sx} -86 L${sx - 6} -150`} stroke={OUT} strokeWidth={74} strokeLinecap="round" /><path d={`M${sx} -86 L${sx - 6} -150`} stroke="#f2c230" strokeWidth={58} strokeLinecap="round" /></g>;
  const leg = (ky: number, fy: number, back: boolean) => <g>{limb(`M170 -62 L300 ${ky} L430 ${fy}`, back ? '#c98a5c' : '#d79b6c', 46)}
    <path d={`M170 -62 L285 ${ky + 4}`} stroke={OUT} strokeWidth={98} strokeLinecap="round" /><path d={`M170 -62 L285 ${ky + 4}`} stroke={back ? '#2c4f8a' : '#3a66ad'} strokeWidth={82} strokeLinecap="round" />
    <path d={`M385 ${fy + (ky - fy) * 0.3} L430 ${fy}`} stroke={OUT} strokeWidth={62} strokeLinecap="round" /><path d={`M385 ${fy + (ky - fy) * 0.3} L430 ${fy}`} stroke="#fff" strokeWidth={48} strokeLinecap="round" />
    <g transform={`translate(440,${fy})`}><path d="M6 28 Q40 20 40 -60 Q38 -100 12 -98 Q-14 -92 -16 -30 Z" fill="#fff" stroke={OUT} strokeWidth={7} /><path d="M20 34 L54 30 L52 -108 L34 -106 Z" fill="#e4572e" stroke={OUT} strokeWidth={7} strokeLinejoin="round" /><path d="M-8 -44 Q24 -58 48 -50" stroke="#e4572e" strokeWidth={14} fill="none" /></g></g>;
  return (<g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`}>
    {arm(mood === 'sleep' ? 78 : -18 + b, -120)}
    {leg(-100 - Math.max(0, b) * 2, -74 + a, true)}
    <path d={`M-190 -20 Q-210 -110 -150 -128 Q-20 ${-166 - br} 120 -128 Q196 -112 190 -50 Q184 -12 120 -8 L-140 -6 Q-182 -6 -190 -20 Z`} fill="#f2c230" stroke={OUT} strokeWidth={8} />
    {[-130, -60, 10, 80].map((sx, i) => <path key={i} d={`M${sx} ${-132 - (i === 1 || i === 2 ? 10 : 0) - br * 0.7} Q${sx + 14} -70 ${sx} -8 l34 0 Q${sx + 48} -70 ${sx + 34} ${-134 - (i === 1 || i === 2 ? 10 : 0) - br * 0.7} Z`} fill="#1f7a5a" />)}
    {leg(-84 + a * 1.4, -50 - b, false)}
    <g transform={`translate(-292,-92) rotate(${-74 + a * 0.2})`}><BetoHead t={t} mood={mood} /></g>
    {arm(mood === 'sleep' ? 112 : -34 + a, -96)}
  </g>);
};
// número gigante con sello ✗/✓
export const BigN: React.FC<{t: number; t0: number; txt: string; y?: number; ok?: boolean; tMark?: number; fs?: number; col?: string; small?: string}> = ({t, t0, txt, y = 210, ok, tMark = 1e9, fs = 190, col = '#fff', small}) => {
  const a = ramp(t, t0, 0.18); if (a <= 0) return null; const pop = 1 + 0.3 * Math.max(0, 1 - (t - t0) / 0.25); const m = ramp(t, tMark, 0.15);
  return (<div style={{position: 'absolute', top: y, width: 1080, textAlign: 'center', opacity: a, transform: `scale(${pop})`}}>
    <span style={{position: 'relative', display: 'inline-block', fontFamily: F, fontWeight: 900, fontSize: fs, lineHeight: 1, color: col, WebkitTextStroke: '16px #1b1b1f', paintOrder: 'stroke fill'}}>{txt}
      {m > 0 && <span style={{position: 'absolute', right: -70, top: -50, transform: `scale(${2 - m}) rotate(-12deg)`, opacity: m, fontSize: 150, color: ok ? '#43d15f' : '#ff3b3b'}}>{ok ? '✓' : '✗'}</span>}</span>
    {small && <div style={{fontFamily: F, fontWeight: 900, fontSize: 56, color: '#ffd23f', WebkitTextStroke: '11px #1b1b1f', paintOrder: 'stroke fill', marginTop: 8}}>{small}</div>}</div>);
};
// planeta con hormigas caminando alrededor
export const Planet: React.FC<{t: number; x: number; y: number; r: number; n: number}> = ({t, x, y, r, n}) => (<g transform={`translate(${x},${y})`}>
  <circle r={r + 60} fill="#8fd0ff" opacity={0.14} /><circle r={r + 28} fill="#8fd0ff" opacity={0.2} />
  <defs><clipPath id="plc"><circle r={r} /></clipPath><radialGradient id="plg" cx="0.35" cy="0.3" r="0.9"><stop offset="0" stopColor="#4fb3e8" /><stop offset="1" stopColor="#1a5a9c" /></radialGradient></defs>
  <circle r={r} fill="url(#plg)" stroke={OUT} strokeWidth={9} />
  <g clipPath="url(#plc)"><g transform={`scale(${r / 300}) rotate(${Math.sin(t * 0.5) * 5})`} fill="#6cc46b" stroke="#3f8f45" strokeWidth={6}>
    <path d="M-180 -250 Q-60 -290 -20 -220 Q-60 -170 -90 -120 Q-60 -90 -40 -70 Q-80 -60 -120 -100 Q-210 -150 -180 -250 Z" />
    <path d="M-50 -60 Q40 -80 90 0 Q120 60 60 120 Q40 210 0 260 Q-30 200 -20 110 Q-80 40 -50 -60 Z" />
    <path d="M190 -200 Q300 -190 300 -60 Q250 60 200 90 Q160 20 170 -60 Q140 -130 190 -200 Z" /></g></g>
  {[...Array(n)].map((_, i) => { const a = (i / n) * 360 + t * (i % 2 ? 16 : 10); const rr = r + 4 + (i % 3) * 16; return <g key={i} transform={`rotate(${a}) translate(0,${-rr})`}><Mini t={t} i={i} x={0} y={0} s={1.05} /></g>; })}
  {[...Array(Math.round(n * 1.2))].map((_, i) => { const a = rnd(i + 60) * 6.28, q = Math.sqrt(rnd(i + 90)) * (r - 30); return <Mini key={'i' + i} t={t} i={i} x={Math.cos(a) * q + Math.sin(t * 0.8 + i) * 16} y={Math.sin(a) * q} s={0.75} rot={rnd(i) * 360} />; })}
</g>);
// montaña de hormigas con una persona chiquita al lado
export const Hill: React.FC<{t: number; x: number; y: number; k: number}> = ({t, x, y, k}) => (<g>
  <path d={`M${x - 360 * k} ${y} C${x - 250 * k} ${y - 260 * k} ${x - 150 * k} ${y - 570 * k} ${x} ${y - 580 * k} C${x + 150 * k} ${y - 570 * k} ${x + 250 * k} ${y - 260 * k} ${x + 360 * k} ${y} Z`} fill="#4a1a0a" stroke="#2a0f06" strokeWidth={8} />
  {[...Array(150)].map((_, i) => { const v = Math.sqrt(rnd(i + 11)), u = rnd(i + 70) * 2 - 1; const yy = y - (1 - v) * 540 * k, xx = x + u * (330 * Math.pow(v, 1.1) + 60 * Math.sin(v * 3.14)) * k;
    return <Mini key={i} t={t} i={i} x={xx} y={yy} s={0.95} face={i % 2 ? 1 : -1} />; })}</g>);
// cañón del Chicamocha al atardecer
export const Canyon: React.FC = () => (<>
  <defs><linearGradient id="cnsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff9d5c" /><stop offset="1" stopColor="#ffe6a8" /></linearGradient></defs>
  <rect width={1080} height={1920} fill="url(#cnsky)" /><circle cx={820} cy={560} r={120} fill="#fff1c2" />
  <path d="M0 800 L180 660 L330 760 L520 620 L700 770 L880 650 L1080 790 L1080 1300 L0 1300 Z" fill="#d98a5a" />
  <path d="M0 940 L220 820 L420 980 L540 1130 L680 980 L860 830 L1080 930 L1080 1500 L0 1500 Z" fill="#b8623e" />
  <path d="M60 920 l120 180 M240 850 l90 210 M860 850 l-70 190 M1010 910 l-90 200" stroke="#8f4527" strokeWidth={12} fill="none" opacity={0.6} />
  <path d="M0 1120 L260 1010 L470 1200 L540 1290 L620 1200 L820 1020 L1080 1110 L1080 1920 L0 1920 Z" fill="#8f4a2e" />
  <path d="M470 1200 Q540 1330 500 1500 Q480 1700 560 1920 L680 1920 Q590 1700 590 1500 Q600 1340 620 1200 Q540 1280 470 1200 Z" fill="#7fb7b0" opacity={0.8} />
</>);
// hormiga culona tostada (reina: abdomen enorme), boca abajo entre dos dedos
export const Culona: React.FC<{x: number; y: number; s?: number; rot?: number; bite?: boolean}> = ({x, y, s = 1, rot = 0, bite}) => (<g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`}>
  <path d="M-10 10 l-60 40 M6 14 l-40 70 M24 12 l20 66 M-6 -14 l-58 -36 M10 -18 l-36 -62 M28 -14 l26 -58" stroke={OUT} strokeWidth={9} strokeLinecap="round" />
  {!bite && <><ellipse cx={-96} cy={0} rx={84} ry={66} fill="#5b2a14" stroke={OUT} strokeWidth={8} /><ellipse cx={-112} cy={-26} rx={36} ry={15} fill="#b8693a" opacity={0.8} /><path d="M-140 -50 q-14 50 0 100 M-98 -64 q-14 64 0 128" stroke="#3a170a" strokeWidth={7} fill="none" /></>}
  {bite && <path d="M-30 -30 q-20 12 -8 24 q-24 8 -6 26 l24 8 l4 -56 Z" fill="#5b2a14" stroke={OUT} strokeWidth={7} />}
  <ellipse cx={14} cy={0} rx={36} ry={24} fill="#6f3519" stroke={OUT} strokeWidth={7} /><circle cx={68} cy={0} r={27} fill="#6f3519" stroke={OUT} strokeWidth={7} />
  <path d="M84 -22 l34 -28 M86 20 l36 22" stroke={OUT} strokeWidth={7} strokeLinecap="round" /></g>);
