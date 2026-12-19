// Kit «mosquitos» (21-dic, pregunta gancho ¿cuántos mosquitos para dejarte sin sangre?): Zancudo (mosquito grande de rayas blancas, origen = punta del pico; `fill` barriga que se llena de sangre),
// Jairo (calvo de nariz grande; `pale` se queda sin sangre), Nube (enjambre), Cuchara, Bolsa, Cuerpo (silueta de vidrio con el nivel de sangre), Tundra (investigadora con los brazos descubiertos), RelojDos, Trono (el mosquito sobre el mundo), Brazo.
// Paleta: coral, fucsia y turquesa de tierra caliente; el Ártico va en menta y hielo.
import React from 'react';
import {clamp, ease, ramp} from './kit';
export const OUT = '#231526';
const F = 'Montserrat';
export const rnd = (i: number) => { const x = Math.sin(i * 91.7 + 47.3) * 43758.5453; return x - Math.floor(x); };
export const lerp = (a: number, b: number, k: number) => a + (b - a) * clamp(k);
const hex = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
export const mix = (a: string, b: string, k: number) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], k))).join(',')})`; };

export const Calor: React.FC<{t: number}> = ({t}) => (<g>
  <defs><linearGradient id="mqbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff5d73" /><stop offset="0.55" stopColor="#ff9270" /><stop offset="1" stopColor="#ffc07a" /></linearGradient></defs>
  <rect x={-200} y={-200} width={1480} height={2320} fill="url(#mqbg)" />
  <g transform={`rotate(${t * 3} 540 900)`}>{[...Array(14)].map((_, i) => <path key={i} d="M540 900 L440 -900 L640 -900 Z" transform={`rotate(${i * 25.7} 540 900)`} fill="#fff" opacity={i % 2 ? 0 : 0.1} />)}</g>
  {[-1, 1].map(d => <g key={d} transform={`translate(${540 + d * 560},1960) scale(${d},1) rotate(${Math.sin(t * 1.3 + d) * 2})`}>{[0, 1, 2, 3].map(k => <path key={k} d="M0 0 Q-60 -260 -250 -430 Q-300 -220 0 0 Z" transform={`rotate(${-10 + k * 26})`} fill={k % 2 ? '#0f9c8f' : '#12b8a6'} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />)}</g>)}
</g>);

// mosquito de perfil: la punta del pico queda en (x,y) y el cuerpo arriba a la derecha (~560 px de ancho)
export const Zancudo: React.FC<{t: number; x: number; y: number; s?: number; face?: 1 | -1; fill?: number; fly?: boolean; rot?: number; mad?: boolean; crown?: boolean}> = ({t, x, y, s = 1, face = 1, fill = 0, fly = false, rot = 0, mad = true, crown = false}) => {
  const pump = fill > 0 && !fly ? Math.sin(t * 9) * 3 : 0; const fat = 1 + fill * 0.75; const id = `ab${Math.round(x)}${Math.round(y)}${face}${Math.round(s * 100)}`;
  const leg = (hx: number, hy: number, kx: number, ky: number, fx: number, fy: number, i: number) => { const j = fly ? Math.sin(t * 24 + i) * 6 : 0; const ffx = fly ? lerp(fx, kx + 30, 0.35) : fx, ffy = fly ? fy - 60 + j : fy;
    return <g key={i} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`M${hx} ${hy} L${kx} ${ky} L${ffx} ${ffy}`} stroke={OUT} strokeWidth={13} /><path d={`M${kx} ${ky} L${ffx} ${ffy}`} stroke="#fff" strokeWidth={7} strokeDasharray="20 34" /></g>; };
  const wing = (a: number, o: number) => <g transform={`translate(212,-300) rotate(${a})`} opacity={o}><path d="M0 0 Q60 -150 250 -190 Q360 -190 330 -120 Q230 -10 0 0 Z" fill="#dff8ff" stroke={OUT} strokeWidth={7} /><path d="M12 -12 Q150 -110 310 -150 M20 -8 Q160 -60 300 -104" stroke="#7fb9cc" strokeWidth={5} fill="none" /></g>;
  return (<g transform={`translate(${x},${y}) scale(${face * s},${s}) rotate(${rot})`}>
    {[[190, -240, 120, -420, 30, -6, 0], [210, -236, 330, -440, 300, 10, 1], [226, -232, 440, -400, 520, 20, 2]].map(a => leg(a[0], a[1], a[2] - 22, a[3] + 18, a[4] - 30, a[5] - 14, a[6] + 3))}
    {fly ? [0, 1, 2].map(i => wing(-30 + 34 * Math.sin(t * 70 + i * 2.1), 0.42)) .map((w, i) => <React.Fragment key={i}>{w}</React.Fragment>) : <>{wing(8 + Math.sin(t * 7) * 2, 0.85)}</>}
    {/* barriga: piel que se estira, sangre adentro */}
    <defs><clipPath id={id}><path d={`M236 -252 Q330 ${-290 - 46 * (fat - 1)} 450 ${-196 - 20 * (fat - 1)} Q520 -140 540 -84 Q470 ${-70 + 110 * (fat - 1)} 350 ${-128 + 96 * (fat - 1)} Q260 ${-176 + 40 * (fat - 1)} 236 -252 Z`} /></clipPath></defs>
    <g transform={`translate(0,${pump})`}><g clipPath={`url(#${id})`}><rect x={200} y={-420} width={400} height={520} fill={fill > 0.02 ? '#ffb3c0' : '#57406a'} />
      {fill > 0.02 && <><path d={`M190 ${lerp(60, -268, fill)} q50 ${14 * Math.sin(t * 6)} 100 0 t100 0 t100 0 t100 0 V200 H190 Z`} fill="#d3092f" /><ellipse cx={400} cy={-120} rx={70} ry={20} fill="#ff6f86" opacity={0.7} transform="rotate(28 400 -120)" /></>}
      {[0, 1, 2, 3, 4].map(k => <path key={k} d={`M${282 + k * 52} ${-320 + k * 28} q-26 110 ${-8 + k * 4} 260`} stroke={fill > 0.02 ? '#8d0a2c' : '#fff'} strokeWidth={fill > 0.02 ? 6 : 12} fill="none" opacity={fill > 0.02 ? 0.55 : 0.95} />)}</g>
      <path d={`M236 -252 Q330 ${-290 - 46 * (fat - 1)} 450 ${-196 - 20 * (fat - 1)} Q520 -140 540 -84 Q470 ${-70 + 110 * (fat - 1)} 350 ${-128 + 96 * (fat - 1)} Q260 ${-176 + 40 * (fat - 1)} 236 -252 Z`} fill="none" stroke={OUT} strokeWidth={10} strokeLinejoin="round" /></g>
    {[[190, -240, 120, -420, 30, -6, 0], [210, -236, 330, -440, 300, 10, 1], [226, -232, 440, -400, 520, 20, 2]].map(a => leg(a[0], a[1], a[2] + 14, a[3] - 8, a[4] + 26, a[5] + 16, a[6]))}
    <ellipse cx={204} cy={-262} rx={66} ry={58} fill="#3c2a4d" stroke={OUT} strokeWidth={10} /><path d="M176 -306 q22 40 4 88 M206 -316 q20 46 4 104" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" />
    {/* pico */}
    <path d="M92 -196 L0 0" stroke={OUT} strokeWidth={18} strokeLinecap="round" /><path d="M92 -196 L0 0" stroke={fill > 0.02 && !fly ? '#ff2d55' : '#8b7a99'} strokeWidth={8} strokeLinecap="round" />
    <path d={`M96 -250 Q40 -320 ${-20 + Math.sin(t * 8) * 8} -310 M110 -262 Q80 -340 ${30 + Math.sin(t * 8 + 1) * 8} -366`} stroke={OUT} strokeWidth={8} fill="none" strokeLinecap="round" />
    <circle cx={116} cy={-222} r={52} fill="#3c2a4d" stroke={OUT} strokeWidth={10} />
    <circle cx={104} cy={-228} r={33} fill="#19e0cf" stroke={OUT} strokeWidth={7} /><circle cx={92} cy={-216} r={13} fill={OUT} /><circle cx={112} cy={-242} r={8} fill="#fff" />
    {mad && <path d="M62 -262 L128 -258" stroke={OUT} strokeWidth={16} strokeLinecap="round" />}
    {crown && <g transform="translate(140,-268) rotate(12)"><path d="M-56 0 L-66 -84 L-30 -44 L0 -100 L30 -44 L66 -84 L56 0 Z" fill="#ffd23f" stroke={OUT} strokeWidth={8} strokeLinejoin="round" /></g>}
  </g>);
};
// mosquito chiquito para enjambres
const Mini: React.FC<{t: number; x: number; y: number; s: number; i: number; red?: boolean}> = ({t, x, y, s, i, red}) => (<g transform={`translate(${x},${y}) scale(${(i % 2 ? -1 : 1) * s},${s}) rotate(${(i * 37) % 40 - 20})`}>
  <ellipse cx={-4} cy={-14} rx={7} ry={17} transform={`rotate(${-34 + Math.sin(t * 60 + i) * 18} 0 0)`} fill="#e8fbff" opacity={0.75} /><ellipse cx={6} cy={-14} rx={7} ry={17} transform={`rotate(${30 - Math.sin(t * 60 + i) * 18} 0 0)`} fill="#e8fbff" opacity={0.75} />
  <path d="M-24 4 Q0 -8 22 8 M-24 4 l-14 12 M-8 2 l-8 20 M2 2 l2 22 M10 4 l12 18" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" /><ellipse cx={10} cy={4} rx={15} ry={7} fill={red ? '#d3092f' : OUT} transform="rotate(18 10 4)" /><circle cx={-20} cy={2} r={7} fill={OUT} /></g>);
export const Nube: React.FC<{t: number; cx: number; cy: number; rx: number; ry: number; n: number; s?: number; k?: number; hole?: number; red?: boolean; seed?: number}> = ({t, cx, cy, rx, ry, n, s = 1, k = 1, hole = 0, red, seed = 0}) => (<g>{[...Array(n)].map((_, i) => {
  if (i / n > k) return null; const q = i + seed; const a = rnd(q) * 6.283 + t * (0.25 + rnd(q + 5) * 0.5) * (i % 2 ? 1 : -1), r = hole + (1 - hole) * Math.sqrt(rnd(q + 99));
  return <Mini key={i} t={t} i={q} red={red && i % 3 === 0} s={s * (0.7 + rnd(q + 7) * 0.7)} x={cx + Math.cos(a) * rx * r + Math.sin(t * 9 + q) * 9} y={cy + Math.sin(a) * ry * r + Math.cos(t * 11 + q * 2) * 9} />; })}</g>);

// Jairo: calvo, nariz enorme, esqueleto turquesa. La punta de la nariz queda en (x,y)
export const Jairo: React.FC<{t: number; x: number; y: number; s?: number; pale?: number; mood?: 'cross' | 'faint' | 'sus'; look?: number}> = ({t, x, y, s = 1, pale = 0, mood = 'cross', look = 0}) => {
  const sk = mix('#c98a5e', '#e9ece6', pale), sh = mix('#a86c45', '#c3cbc8', pale), li = mix('#b4525a', '#b9c4cc', pale); const tr = mood === 'cross' ? Math.sin(t * 34) * 1.6 : 0;
  return (<g transform={`translate(${x + tr},${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-560 900 Q-540 470 -250 410 L250 410 Q540 470 560 900 Z" fill={sk} stroke={OUT} strokeWidth={13} />
    <path d="M-330 900 L-300 440 L-200 415 Q-150 620 0 640 Q150 620 200 415 L300 440 L330 900 Z" fill="#12b8a6" stroke={OUT} strokeWidth={13} /><path d="M-200 415 Q-150 620 0 640 Q150 620 200 415" stroke="#fff" strokeWidth={14} fill="none" transform="translate(0,26)" />
    <path d="M-150 250 L-165 450 Q0 560 165 450 L150 250 Z" fill={sh} stroke={OUT} strokeWidth={13} />
    {[-1, 1].map(d => <g key={d} transform={`translate(${d * 372},-30) scale(${d},1)`}><path d="M-20 -90 Q90 -130 96 -20 Q92 80 -10 90 Z" fill={sk} stroke={OUT} strokeWidth={13} /><path d="M10 -50 Q56 -60 52 -10 Q46 40 6 46" stroke={sh} strokeWidth={14} fill="none" /></g>)}
    <path d="M-372 -120 Q-390 -560 0 -580 Q390 -560 372 -120 Q380 170 250 310 Q120 420 0 420 Q-120 420 -250 310 Q-380 170 -372 -120 Z" fill={sk} stroke={OUT} strokeWidth={14} />
    <path d="M250 310 Q380 170 372 -120 Q372 -330 300 -440 Q330 -100 200 180 Q120 330 0 420 Q120 420 250 310 Z" fill={sh} opacity={0.55} />
    <path d="M-250 -420 Q-190 -510 -90 -530" stroke="#fff" strokeWidth={26} fill="none" opacity={0.7} />
    <path d="M-368 -150 Q-340 -60 -352 60 Q-300 40 -316 -60 Q-322 -130 -336 -170 Z M368 -150 Q340 -60 352 60 Q300 40 316 -60 Q322 -130 336 -170 Z" fill="#3a2430" stroke={OUT} strokeWidth={8} />
    {[-1, 1].map(d => <g key={d} transform={`translate(${d * 150},-170)`}><ellipse rx={108} ry={mood === 'sus' ? 76 : 112} fill="#fff" stroke={OUT} strokeWidth={12} />
      {mood === 'faint' ? <path d="M-40 -40 L40 40 M40 -40 L-40 40" stroke={OUT} strokeWidth={20} /> : <><circle cx={mood === 'cross' ? -d * 58 : look * 50} cy={mood === 'cross' ? 46 : 0} r={36} fill={OUT} /><circle cx={(mood === 'cross' ? -d * 58 : look * 50) - 12} cy={mood === 'cross' ? 34 : -12} r={10} fill="#fff" /></>}
      {mood === 'sus' && <path d="M-112 -30 Q0 -110 112 -30 L112 -90 L-112 -90 Z" fill={sk} stroke={OUT} strokeWidth={10} />}
      <path d={d < 0 ? `M-110 ${mood === 'cross' ? -160 : -126} Q-20 -200 84 -140` : `M110 ${mood === 'cross' ? -160 : -126} Q20 -200 -84 -140`} stroke="#3a2430" strokeWidth={34} fill="none" /></g>)}
    <path d="M-62 -130 Q-80 -40 -128 10 Q-150 96 -70 104 Q0 130 70 104 Q150 96 128 10 Q80 -40 62 -130" fill={sk} stroke={OUT} strokeWidth={13} /><path d="M-72 62 q26 -26 48 0 M24 62 q26 -26 48 0" stroke={OUT} strokeWidth={12} fill="none" />
    <circle cx={0} cy={0} r={58} fill="#ff4d5e" opacity={0.55 * (1 - pale)} /><ellipse cx={-30} cy={-34} rx={24} ry={14} fill="#fff" opacity={0.65} />
    {mood === 'faint' ? <path d="M-110 250 Q0 190 110 250" stroke={OUT} strokeWidth={16} fill="none" /> : mood === 'sus' ? <path d="M-90 236 Q10 216 100 246" stroke={OUT} strokeWidth={16} fill="none" />
      : <g><path d="M-120 190 Q0 160 120 190 Q130 310 0 322 Q-130 310 -120 190 Z" fill="#5b1226" stroke={OUT} strokeWidth={13} /><path d="M-104 196 Q0 172 104 196 L96 226 Q0 206 -96 226 Z" fill="#fff" /><ellipse cx={0} cy={294} rx={56} ry={22} fill={li} /></g>}
  </g>);
};

export const Cuchara: React.FC<{t: number; k: number}> = ({t, k}) => (<g transform={`translate(540,1060) rotate(${-8 + Math.sin(t * 2) * 1.5})`}>
  <ellipse cx={-60} cy={210} rx={430} ry={34} fill={OUT} opacity={0.18} />
  <path d="M120 -40 Q420 -70 640 -150 L650 -96 Q430 -10 130 34 Z" fill="#dfe6ee" stroke={OUT} strokeWidth={12} strokeLinejoin="round" />
  <ellipse cx={-110} cy={0} rx={300} ry={128} fill="#b9c4d2" stroke={OUT} strokeWidth={13} /><ellipse cx={-110} cy={-12} rx={262} ry={98} fill="#93a1b3" />
  <g opacity={k > 0.02 ? 1 : 0}><ellipse cx={-110} cy={lerp(40, -8, k)} rx={lerp(80, 250, k)} ry={lerp(24, 88, k)} fill="#d3092f" /><ellipse cx={-180} cy={lerp(36, -34, k)} rx={70 * k} ry={17 * k} fill="#ff7f93" /></g>
  <path d="M-350 -60 Q-290 -110 -200 -122" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" />
</g>);
export const Gotas: React.FC<{t: number; t0: number; x: number; y0: number; y1: number; n?: number}> = ({t, t0, x, y0, y1, n = 4}) => (<g>{[...Array(n)].map((_, i) => { const k = (t - t0 - i * 0.2) / 0.34; if (k < 0 || k > 1) return null;
  return <path key={i} transform={`translate(${x + (i % 2 ? 26 : -20)},${lerp(y0, y1, k * k)})`} d="M0 -46 Q34 4 0 24 Q-34 4 0 -46 Z" fill="#d3092f" stroke={OUT} strokeWidth={7} />; })}</g>);
export const Bolsa: React.FC<{t: number; k: number}> = ({t, k}) => (<g transform={`translate(540,600) rotate(${Math.sin(t * 2.2) * 3})`}>
  <path d="M0 -330 V-40" stroke={OUT} strokeWidth={18} /><path d="M-50 -30 a50 44 0 1 1 100 0" fill="none" stroke={OUT} strokeWidth={18} />
  <defs><clipPath id="bolsa"><path d="M-230 10 Q-240 -20 -200 -24 L200 -24 Q240 -20 230 10 L250 600 Q250 680 170 684 L-170 684 Q-250 680 -250 600 Z" /></clipPath></defs>
  <g clipPath="url(#bolsa)"><rect x={-260} y={-40} width={520} height={740} fill="#fff" opacity={0.85} /><path d={`M-270 ${lerp(690, 130, k)} q68 ${18 * Math.sin(t * 5)} 135 0 t135 0 t135 0 t135 0 V720 H-270 Z`} fill="#d3092f" /><rect x={-206} y={40} width={34} height={560} rx={17} fill="#fff" opacity={0.5} /></g>
  <path d="M-230 10 Q-240 -20 -200 -24 L200 -24 Q240 -20 230 10 L250 600 Q250 680 170 684 L-170 684 Q-250 680 -250 600 Z" fill="none" stroke={OUT} strokeWidth={14} />
  <rect x={-130} y={230} width={260} height={210} rx={20} fill="#fff" stroke={OUT} strokeWidth={10} /><path d="M0 262 Q58 344 0 396 Q-58 344 0 262 Z" fill="#d3092f" />
  <path d="M0 684 V800 Q0 900 130 900 H700" stroke={OUT} strokeWidth={30} fill="none" /><path d="M0 684 V800 Q0 900 130 900 H700" stroke="#d3092f" strokeWidth={14} fill="none" />
</g>);
// silueta de vidrio: nivel p 1→0
const BODY = 'M0 -560 Q96 -560 96 -450 Q96 -372 52 -340 L52 -306 Q190 -290 206 -190 L262 100 Q268 150 226 154 Q192 152 184 110 L140 -90 L134 130 L150 560 Q150 606 104 606 L52 606 Q28 604 26 570 L0 200 L-26 570 Q-28 604 -52 606 L-104 606 Q-150 606 -150 560 L-134 130 L-140 -90 L-184 110 Q-192 152 -226 154 Q-268 150 -262 100 L-206 -190 Q-190 -290 -52 -306 L-52 -340 Q-96 -372 -96 -450 Q-96 -560 0 -560 Z';
export const Cuerpo: React.FC<{t: number; p: number; x?: number; y?: number; s?: number; sad?: boolean}> = ({t, p, x = 540, y = 820, s = 1, sad}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <defs><clipPath id="cuerpo"><path d={BODY} /></clipPath></defs><ellipse cx={0} cy={620} rx={230} ry={26} fill={OUT} opacity={0.25} />
  <g clipPath="url(#cuerpo)"><rect x={-300} y={-600} width={600} height={1240} fill="#f3fbff" /><path d={`M-320 ${lerp(640, -570, p)} q80 ${22 * Math.sin(t * 5)} 160 0 t160 0 t160 0 t160 0 V700 H-320 Z`} fill="#d3092f" /><path d="M-60 -520 Q-80 -480 -74 -430 M-170 -220 L-214 40 M-110 -60 L-116 480" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.6} /></g>
  <path d={BODY} fill="none" stroke={OUT} strokeWidth={14} strokeLinejoin="round" />
  {sad ? <path d="M-46 -474 l28 26 m0 -26 l-28 26 M18 -474 l28 26 m0 -26 l-28 26 M-30 -396 q30 -22 60 0" stroke={OUT} strokeWidth={10} fill="none" strokeLinecap="round" /> : <><circle cx={-32} cy={-460} r={11} fill={OUT} /><circle cx={32} cy={-460} r={11} fill={OUT} /><ellipse cx={0} cy={-404} rx={18} ry={14 + Math.sin(t * 9) * 4} fill={OUT} /></>}
</g>);

export const Tundra: React.FC<{t: number; k: number}> = ({t, k}) => (<g>
  <defs><linearGradient id="tdsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd9dc" /><stop offset="1" stopColor="#f3fff4" /></linearGradient></defs>
  <rect x={-100} y={-100} width={1280} height={2120} fill="url(#tdsky)" /><circle cx={860} cy={560} r={90} fill="#fff4b8" />
  <path d="M-100 900 L150 620 L300 760 L520 520 L760 790 L900 660 L1180 900 V1100 H-100 Z" fill="#7fb6c9" stroke={OUT} strokeWidth={9} strokeLinejoin="round" /><path d="M150 620 L86 694 L150 690 L190 730 L230 694 Z M520 520 L430 620 L500 610 L540 660 L590 600 L596 606 Z M900 660 L850 706 L900 710 L950 712 Z" fill="#fff" />
  <path d="M-100 960 Q300 880 600 950 Q900 1000 1180 930 V2020 H-100 Z" fill="#a9b957" stroke={OUT} strokeWidth={9} /><path d="M-100 1180 Q300 1120 1180 1200 V2020 H-100 Z" fill="#8da347" />
  {[[120, 1130, 150], [930, 1080, 170], [820, 1300, 210]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.2} fill="#c8eef2" stroke={OUT} strokeWidth={7} />)}
  {[...Array(26)].map((_, i) => <path key={i} d={`M${rnd(i) * 1080} ${1010 + rnd(i + 30) * 800} q-4 -30 -14 -44 m14 44 q4 -34 12 -50`} stroke="#c86b3a" strokeWidth={6} fill="none" strokeLinecap="round" />)}
  {/* investigadora de parka naranja, gafas, brazos descubiertos y abiertos */}
  <g transform={`translate(540,1010) rotate(${Math.sin(t * 11) * 1.2 * k})`} strokeLinecap="round" strokeLinejoin="round">
    {[-1, 1].map(d => <g key={d} transform={`scale(${d},1)`}><path d="M100 10 Q260 40 420 -60" stroke={OUT} strokeWidth={116} fill="none" /><path d="M100 10 Q260 40 420 -60" stroke="#8c5a3c" strokeWidth={94} fill="none" /><path d="M60 30 Q150 34 212 24" stroke={OUT} strokeWidth={150} fill="none" strokeLinecap="butt" /><path d="M60 30 Q150 34 205 24" stroke="#ef6a2c" strokeWidth={126} fill="none" strokeLinecap="butt" />
      <circle cx={434} cy={-72} r={58} fill="#8c5a3c" stroke={OUT} strokeWidth={11} />{[-30, 0, 30].map(a => <path key={a} d="M0 -40 V-104" transform={`translate(440,-80) rotate(${50 + a})`} stroke={OUT} strokeWidth={40} />)}{[-30, 0, 30].map(a => <path key={'i' + a} d="M0 -30 V-104" transform={`translate(440,-80) rotate(${50 + a})`} stroke="#8c5a3c" strokeWidth={22} />)}</g>)}
    <path d="M-150 900 L-120 -40 Q0 -100 120 -40 L150 900 Z" fill="#ef6a2c" stroke={OUT} strokeWidth={12} /><path d="M0 -60 V900" stroke={OUT} strokeWidth={9} /><path d="M-130 260 H-50 V380 H-134 Z M130 260 H50 V380 H134 Z" fill="#d4531b" stroke={OUT} strokeWidth={9} />
    <path d="M-170 -210 Q-180 -400 0 -410 Q180 -400 170 -210 Q160 -40 0 -40 Q-160 -40 -170 -210 Z" fill="#f7efe0" stroke={OUT} strokeWidth={12} /><path d="M-118 -210 Q-118 -340 0 -340 Q118 -340 118 -210 Q110 -84 0 -84 Q-110 -84 -118 -210 Z" fill="#8c5a3c" stroke={OUT} strokeWidth={10} />
    <path d="M-112 -250 Q-60 -350 0 -336 Q60 -350 112 -250 Q50 -300 0 -296 Q-50 -300 -112 -250 Z" fill="#2a1a22" />
    {[-1, 1].map(d => <g key={d}><circle cx={d * 48} cy={-216} r={40} fill="#fff" stroke={OUT} strokeWidth={10} /><circle cx={d * 48} cy={-212} r={11} fill={OUT} /></g>)}<path d="M-8 -216 H8" stroke={OUT} strokeWidth={9} /><path d="M-40 -124 Q0 -150 40 -124" stroke={OUT} strokeWidth={10} fill="none" />
  </g>
  {/* mosquitos pegados a los brazos */}
  {[...Array(46)].map((_, i) => { if (i / 46 > k) return null; const d = i % 2 ? 1 : -1, u = rnd(i + 3); const x = 540 + d * (200 + 270 * u), y = 1042 - (u > 0.5 ? (u - 0.5) * 190 : 0) + (rnd(i + 60) - 0.5) * 90; return <Mini key={i} t={t} i={i} x={x} y={y} s={0.72 + rnd(i) * 0.35} red={i % 4 === 0} />; })}
</g>);

// el mosquito coronado encima del mundo; el tiburón y la serpiente, asustados
export const Trono: React.FC<{t: number; k: number}> = ({t, k}) => (<g>
  <rect x={-100} y={-100} width={1280} height={2120} fill="#3b1147" /><g transform={`rotate(${t * 5} 540 900)`}>{[...Array(12)].map((_, i) => <path key={i} d="M540 900 L430 -800 L650 -800 Z" transform={`rotate(${i * 30} 540 900)`} fill={i % 2 ? '#5b1a66' : '#3b1147'} />)}</g>
  <g transform="translate(540,1330)"><circle r={360} fill="#19b5c9" stroke={OUT} strokeWidth={14} /><g transform={`rotate(${Math.sin(t) * 2})`} fill="#7ed957" stroke={OUT} strokeWidth={9} strokeLinejoin="round"><path d="M-40 -90 Q50 -150 130 -90 Q190 -30 130 60 Q100 170 50 250 Q10 200 10 110 Q-70 30 -40 -90 Z" /><path d="M-250 -250 Q-130 -330 -30 -280 Q-20 -190 -90 -180 Q-60 -120 -120 -110 Q-230 -130 -250 -250 Z" /><path d="M230 -230 Q310 -170 330 -60 Q270 -60 250 -130 Q200 -180 230 -230 Z" /></g><path d="M-270 -170 Q-320 -60 -290 60" stroke="#fff" strokeWidth={20} opacity={0.5} fill="none" strokeLinecap="round" /></g>
  <Zancudo t={t} x={400} y={lerp(300, 985, ease(k))} s={1.12} fill={0.95} crown />
  {/* tiburón */}
  <g transform={`translate(${190 + Math.sin(t * 40) * 3},1540)`} stroke={OUT} strokeWidth={10} strokeLinejoin="round"><path d="M-170 60 Q-120 -90 60 -80 Q170 -60 190 20 Q120 110 -40 110 Q-120 110 -170 60 Z" fill="#7f95b0" /><path d="M-30 -84 L10 -180 L70 -78 Z" fill="#7f95b0" /><path d="M-60 100 Q60 120 186 24 Q120 30 60 40 Z" fill="#f3f7fb" /><circle cx={96} cy={-26} r={24} fill="#fff" /><circle cx={100} cy={-32} r={8} fill={OUT} /><path d="M60 46 l14 18 l14 -20 l14 16 l14 -20 l14 12" fill="none" strokeWidth={8} /></g>
  {/* serpiente */}
  <g transform={`translate(${900 + Math.sin(t * 43) * 3},1560)`} strokeLinecap="round" strokeLinejoin="round"><path d="M-130 80 Q-20 120 60 80 Q130 30 40 10 Q-60 -10 -40 -70 Q-30 -110 -30 -130" stroke={OUT} strokeWidth={74} fill="none" /><path d="M-130 80 Q-20 120 60 80 Q130 30 40 10 Q-60 -10 -40 -70 Q-30 -110 -30 -130" stroke="#c2d93a" strokeWidth={54} fill="none" /><path d="M-130 80 Q-20 120 60 80 Q130 30 40 10 Q-60 -10 -40 -70" stroke="#5d7a12" strokeWidth={18} strokeDasharray="4 40" fill="none" /><ellipse cx={-36} cy={-160} rx={62} ry={46} fill="#c2d93a" stroke={OUT} strokeWidth={10} /><circle cx={-58} cy={-172} r={18} fill="#fff" stroke={OUT} strokeWidth={6} /><circle cx={-12} cy={-172} r={18} fill="#fff" stroke={OUT} strokeWidth={6} /><circle cx={-60} cy={-176} r={6} fill={OUT} /><circle cx={-14} cy={-176} r={6} fill={OUT} /></g>
</g>);

// brazo acostado: un solo mosquito; `slap` 0→1 cae la mano
export const Brazo: React.FC<{t: number; slap: number}> = ({slap}) => (<g strokeLinecap="round" strokeLinejoin="round">
  <path d="M-60 1330 Q300 1210 620 1240 Q900 1250 1160 1330" stroke={OUT} strokeWidth={330} fill="none" /><path d="M-60 1330 Q300 1210 620 1240 Q900 1250 1160 1330" stroke="#c98a5e" strokeWidth={302} fill="none" /><path d="M-60 1430 Q300 1310 620 1340 Q900 1350 1160 1430" stroke="#a86c45" strokeWidth={90} fill="none" opacity={0.5} />
  {[...Array(16)].map((_, i) => <path key={i} d={`M${60 + i * 66} ${1150 + Math.sin(i) * 60 + Math.abs(i - 8) * 5} q10 -24 24 -34`} stroke="#5a3826" strokeWidth={6} fill="none" />)}
  <g transform={`translate(${lerp(900, 560, slap)},${lerp(-300, 900, slap * slap)}) rotate(${lerp(40, -8, slap)})`}>
    <path d="M60 -900 L60 -200" stroke={OUT} strokeWidth={230} /><path d="M60 -900 L60 -200" stroke="#c98a5e" strokeWidth={204} />
    {[-150, -50, 50, 140].map((dx, i) => <g key={i}><path d={`M${dx + 40} -60 L${dx * 1.25 + 20} ${190 - Math.abs(dx) * 0.3}`} stroke={OUT} strokeWidth={104} /></g>)}
    <path d="M-170 -220 Q60 -330 260 -210 Q290 40 60 60 Q-190 50 -170 -220 Z" fill="#c98a5e" stroke={OUT} strokeWidth={13} />
    {[-150, -50, 50, 140].map((dx, i) => <path key={i} d={`M${dx + 40} -60 L${dx * 1.25 + 20} ${190 - Math.abs(dx) * 0.3}`} stroke="#c98a5e" strokeWidth={80} />)}<path d="M240 -160 L360 -20" stroke={OUT} strokeWidth={104} /><path d="M220 -170 L360 -20" stroke="#c98a5e" strokeWidth={80} /></g>
</g>);
export const Num: React.FC<{t: number; t0: number; txt: string; y: number; fs?: number; col?: string; small?: string}> = ({t, t0, txt, y, fs = 200, col = '#fff', small}) => { const a = ramp(t, t0, 0.2); if (a <= 0) return null; const p = 1 + 0.22 * Math.max(0, 1 - (t - t0) / 0.28);
  return (<div style={{position: 'absolute', top: y, width: 1080, textAlign: 'center', opacity: a, transform: `scale(${p})`, fontFamily: F, fontWeight: 900, color: col, WebkitTextStroke: `22px ${OUT}`, paintOrder: 'stroke fill', lineHeight: 1}}><div style={{fontSize: fs, letterSpacing: -4}}>{txt}</div>{small && <div style={{fontSize: 62, marginTop: 16, color: '#fff', WebkitTextStroke: `14px ${OUT}`, paintOrder: 'stroke fill'}}>{small}</div>}</div>); };
export const RelojDos: React.FC<{k: number}> = ({k}) => (<g transform="translate(250,560)"><circle r={170} fill="#fff" stroke={OUT} strokeWidth={14} />{[...Array(12)].map((_, i) => <path key={i} d="M0 -146 V-122" transform={`rotate(${i * 30})`} stroke={OUT} strokeWidth={10} strokeLinecap="round" />)}<path d={`M0 0 L0 -146 A146 146 0 0 1 ${146 * Math.sin(k * Math.PI / 3)} ${-146 * Math.cos(k * Math.PI / 3)} Z`} fill="#ff5d73" opacity={0.6} /><path d="M0 0 V-84" transform={`rotate(${k * 60})`} stroke={OUT} strokeWidth={18} strokeLinecap="round" /><path d="M0 0 V-128" transform={`rotate(${k * 720})`} stroke={OUT} strokeWidth={11} strokeLinecap="round" /><circle r={14} fill={OUT} /></g>);
