// Kit «zombis de verdad» (17-dic, datos de miedo): bosque húmedo de noche, caracol zombi (ojos con saco de gusano que late), pájaro que ataca,
// cucaracha y avispa esmeralda, madriguera con larva, ratón sin miedo, gato enorme, cabeza con parásito y grupo de personas con 47 % marcado.
import React from 'react';
import {clamp, ease, ramp} from './kit';
const OUT = '#12100f', F = 'Montserrat';
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

export const Wood: React.FC<{t: number; col?: [string, string]; floor?: number}> = ({t, col = ['#0d1f24', '#1f4a3a'], floor = 1500}) => (<>
  <defs><linearGradient id="wdsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={col[0]} /><stop offset="1" stopColor={col[1]} /></linearGradient>
    <radialGradient id="wdmoon"><stop offset="0" stopColor="#e9ffd0" stopOpacity="0.5" /><stop offset="1" stopColor="#e9ffd0" stopOpacity="0" /></radialGradient></defs>
  <rect width={1080} height={1920} fill="url(#wdsky)" /><circle cx={820} cy={520} r={520} fill="url(#wdmoon)" />
  {[[60, 120], [250, 70], [880, 90], [1030, 130]].map(([x, w], i) => <path key={i} d={`M${x - w / 2} 0 Q${x - w / 2 + 14} 900 ${x - w} ${floor + 60} L${x + w} ${floor + 60} Q${x + w / 2 - 14} 900 ${x + w / 2} 0 Z`} fill="#0a1719" opacity={0.75} />)}
  {[...Array(9)].map((_, i) => { const x = 60 + i * 130, h = 260 + rnd(i) * 220; return <path key={'f' + i} d={`M${x} ${floor + 40} Q${x + 20 + Math.sin(t + i) * 10} ${floor - h * 0.6} ${x + (i % 2 ? 130 : -130)} ${floor - h}`} stroke="#143a2c" strokeWidth={34} fill="none" strokeLinecap="round" />; })}
  <path d={`M0 ${floor} Q300 ${floor - 50} 600 ${floor - 10} Q860 ${floor + 20} 1080 ${floor - 40} L1080 1920 L0 1920 Z`} fill="#10261c" />
  {[...Array(26)].map((_, i) => <circle key={'s' + i} cx={(rnd(i) * 1080 + Math.sin(t * 0.7 + i) * 30)} cy={500 + rnd(i + 30) * 1000} r={3 + (i % 3) * 2} fill="#c8ff7a" opacity={0.25 + 0.35 * Math.sin(t * 2 + i * 2)} />)}
</>);
// tentáculo con el saco del gusano: bandas verdes y blancas que bajan latiendo
const EyeSac: React.FC<{t: number; id: string; len: number; w: number; a: number; cut?: number}> = ({t, id, len, w, a, cut = 0}) => { const p = 0.5 + 0.5 * Math.sin(t * 7.3 + (id === 'R' ? 0.9 : 0)); const W2 = w * (1 + 0.16 * p), ln = len * (1 + 0.05 * p);
  return (<g transform={`rotate(${a + Math.sin(t * 1.7 + (id === 'R' ? 2 : 0)) * 4})`}>
    <defs><clipPath id={'es' + id}><path d={`M${-w * 0.35} 10 Q${-W2} ${-ln * 0.35} ${-W2 * 0.95} ${-ln * 0.7} Q${-W2 * 0.8} ${-ln} 0 ${-ln} Q${W2 * 0.8} ${-ln} ${W2 * 0.95} ${-ln * 0.7} Q${W2} ${-ln * 0.35} ${w * 0.35} 10 Z`} /></clipPath></defs>
    <g opacity={cut ? 0 : 1}><g clipPath={`url(#es${id})`}><rect x={-w * 2} y={-ln - 20} width={w * 4} height={ln + 60} fill="#e8f5b8" />
      {[...Array(12)].map((_, i) => { const y = -ln - 60 + ((i * 62 + t * 95) % (12 * 62)); return <path key={i} d={`M${-w * 2} ${y} Q0 ${y + 34} ${w * 2} ${y} L${w * 2} ${y + 34} Q0 ${y + 68} ${-w * 2} ${y + 34} Z`} fill={i % 2 ? '#2fa84f' : '#1d6b3a'} />; })}
      <rect x={-w * 2} y={-ln - 20} width={w * 4} height={ln * 0.2} fill="#7a2a1a" opacity={0.85} />
      <path d={`M${-W2 * 0.55} ${-ln * 0.85} Q${-W2 * 0.75} ${-ln * 0.5} ${-W2 * 0.5} ${-ln * 0.2}`} stroke="#fff" strokeWidth={w * 0.16} strokeLinecap="round" fill="none" opacity={0.55} /></g>
      <path d={`M${-w * 0.35} 10 Q${-W2} ${-ln * 0.35} ${-W2 * 0.95} ${-ln * 0.7} Q${-W2 * 0.8} ${-ln} 0 ${-ln} Q${W2 * 0.8} ${-ln} ${W2 * 0.95} ${-ln * 0.7} Q${W2} ${-ln * 0.35} ${w * 0.35} 10`} fill="none" stroke={OUT} strokeWidth={8} />
      <circle cx={0} cy={-ln + w * 0.42} r={w * 0.26} fill="#0a0a0a" stroke="#f4ffd8" strokeWidth={w * 0.07} /><circle cx={w * 0.08} cy={-ln + w * 0.34} r={w * 0.07} fill="#fff" /></g></g>); };
// caracol de frente (primer plano): cabeza babosa, dos ojos enormes que laten, concha detrás
export const SnailFace: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-300 -60 Q-330 -420 10 -440 Q340 -420 320 -60 Q300 160 0 170 Q-290 160 -300 -60 Z" fill="#c98b4a" stroke={OUT} strokeWidth={11} />
  <path d="M-230 -80 Q-240 -350 20 -360 Q260 -340 240 -90 Q220 40 20 40 Q-150 40 -150 -100 Q-140 -250 20 -250 Q150 -240 140 -110 Q120 -40 30 -50" fill="none" stroke="#7a4a22" strokeWidth={26} strokeLinecap="round" />
  <path d="M-210 380 Q-240 120 -130 20 Q0 -60 130 20 Q240 120 210 380 Q100 430 0 430 Q-100 430 -210 380 Z" fill="#b9a98a" stroke={OUT} strokeWidth={11} />
  <path d="M-160 330 Q-180 150 -90 60" stroke="#e4d9bd" strokeWidth={26} strokeLinecap="round" fill="none" opacity={0.6} />
  {[...Array(14)].map((_, i) => <ellipse key={i} cx={-130 + rnd(i) * 260} cy={150 + rnd(i + 7) * 220} rx={12} ry={7} fill="#93826a" />)}
  <path d="M-62 262 Q0 214 62 262 Q74 340 0 350 Q-74 340 -62 262 Z" fill="#2a1216" stroke={OUT} strokeWidth={9} /><path d="M-44 262 l12 26 l12 -34 l14 32 l14 -32 l12 34 l14 -26" fill="#e8f5b8" stroke={OUT} strokeWidth={4} /><path d={`M24 338 q6 ${50 + 12 * Math.sin(t * 2)} 0 ${80 + 16 * Math.sin(t * 2)}`} stroke="#b8f06a" strokeWidth={13} strokeLinecap="round" fill="none" />
  <path d="M-80 220 q-30 60 -70 70 M80 220 q30 60 70 70" stroke="#b9a98a" strokeWidth={30} strokeLinecap="round" />
  <g transform="translate(-85,60)"><EyeSac t={t} id="L" len={430} w={84} a={-20} /></g><g transform="translate(85,60)"><EyeSac t={t} id="R" len={430} w={84} a={20} /></g>
</g>);
// caracol de lado sobre la hoja (mira a la derecha). eaten = ya se comieron un ojo
export const SnailSide: React.FC<{t: number; x: number; y: number; s?: number; eaten?: boolean; rot?: number}> = ({t, x, y, s = 1, eaten, rot = 0}) => { const c = Math.sin(t * 3) * 8; return (<g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`}>
  <path d={`M${-330 - c} 0 Q-200 -70 -60 -80 L180 -90 Q230 -190 310 -170 Q370 -140 350 -60 Q330 0 ${250 + c} 4 Z`} fill="#b9a98a" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
  <path d="M-240 -18 Q0 -30 260 -20" stroke="#8f7f63" strokeWidth={9} fill="none" strokeDasharray="20 16" />
  <path d="M-180 -70 Q-230 -330 0 -350 Q220 -330 190 -80 Q90 -50 0 -54 Q-90 -50 -180 -70 Z" fill="#c98b4a" stroke={OUT} strokeWidth={10} />
  <path d="M-120 -90 Q-160 -280 0 -290 Q150 -280 134 -130 Q110 -70 20 -84 Q-70 -110 -50 -190 Q-20 -240 40 -220 Q84 -190 50 -150 Q20 -140 14 -164" fill="none" stroke="#7a4a22" strokeWidth={20} strokeLinecap="round" />
  <g transform="translate(296,-150)"><EyeSac t={t} id="R" len={190} w={38} a={-14} /></g>{eaten ? <path d="M318 -146 l10 -34" stroke="#b9a98a" strokeWidth={26} strokeLinecap="round" /> : <g transform="translate(322,-146)"><EyeSac t={t} id="L" len={200} w={40} a={24} /></g>}
  <path d="M318 -56 q22 10 34 -4" stroke={OUT} strokeWidth={7} fill="none" strokeLinecap="round" /></g>); };
export const LeafPerch: React.FC<{t: number}> = ({t}) => (<g transform={`rotate(${Math.sin(t * 1.2) * 1.2} 0 1600)`}>
  <path d="M-80 1640 Q260 1380 640 1400 Q900 1410 1060 1300 Q1000 1560 760 1640 Q380 1760 -80 1760 Z" fill="#3f9a4a" stroke={OUT} strokeWidth={10} strokeLinejoin="round" />
  <path d="M-60 1700 Q360 1560 1040 1316 M240 1600 l-40 130 M460 1540 l10 160 M680 1470 l60 140 M320 1570 l-100 -70 M560 1500 l-90 -80" stroke="#8fe07a" strokeWidth={10} fill="none" strokeLinecap="round" /></g>);
// pájaro en picada: k 0→1 baja, muerde y se va (out)
export const BirdHead: React.FC<{x: number; y: number; s?: number; open: number; rot?: number}> = ({x, y, s = 1, open, rot = 0}) => (<g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`}>
  <path d="M-120 -900 L-210 -260 Q-230 -60 -110 10 Q0 60 110 10 Q230 -60 210 -260 L160 -900 Z" fill="#d1495b" stroke={OUT} strokeWidth={11} />
  <path d="M-120 -300 Q-60 -240 0 -300 Q60 -240 120 -300 M-100 -420 Q-40 -360 20 -420 Q80 -360 130 -420 M-100 -560 Q-40 -500 20 -560 Q80 -500 130 -560" stroke="#8f2438" strokeWidth={12} fill="none" strokeLinecap="round" />
  <path d="M-150 -90 Q0 -170 150 -90 Q130 10 0 30 Q-130 10 -150 -90 Z" fill="#ffd9c7" opacity={0.9} />
  {[-82, 82].map(e => <g key={e}><circle cx={e} cy={-110} r={42} fill="#ffe14d" stroke={OUT} strokeWidth={8} /><circle cx={e * 0.94} cy={-98} r={20} fill="#0a0a0a" /><path d={e < 0 ? 'M-136 -166 L-40 -126' : 'M136 -166 L40 -126'} stroke={OUT} strokeWidth={17} strokeLinecap="round" /></g>)}
  <g transform={`rotate(${open * 20} 0 0)`}><path d="M-64 0 L0 20 L-8 190 Q-50 110 -64 0 Z" fill="#f3a712" stroke={OUT} strokeWidth={9} strokeLinejoin="round" /></g>
  <g transform={`rotate(${-open * 20} 0 0)`}><path d="M64 0 L0 20 L8 190 Q50 110 64 0 Z" fill="#d98a0a" stroke={OUT} strokeWidth={9} strokeLinejoin="round" /></g></g>);
// cucaracha de lado (mira a la derecha). z = 0..1 zombificada (ojo en espiral, sin color); walk
export const Roach: React.FC<{t: number; x: number; y: number; s?: number; z?: number; walk?: number; half?: boolean}> = ({t, x, y, s = 1, z = 0, walk = 0, half}) => { const c = z > 0.5 ? '#7a6a4a' : '#8a4a20';
  const leg = (hx: number, i: number) => { const sw = walk ? Math.sin(t * walk + i * 2.1) * 20 : Math.sin(t * 2 + i) * 2; const dx = (i - 1) * 60; return <path key={i} d={`M${hx} -50 L${hx + dx * 0.7 + sw * 0.5} -86 L${hx + dx * 1.5 + sw} 0 l18 2`} stroke="#4a2410" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />; };
  const an = z > 0.5 ? 6 : Math.sin(t * 9) * 16;
  return (<g transform={`translate(${x},${y}) scale(${s})`}><ellipse cx={0} cy={6} rx={240} ry={18} fill="#000" opacity={0.3} />
    {[0, 1, 2].map(i => leg(-50 + i * 70, i))}
    <path d="M-250 -50 Q-220 -120 -60 -128 Q100 -130 150 -90 Q160 -40 90 -30 Q-120 -14 -250 -50 Z" fill={c} stroke={OUT} strokeWidth={9} />
    <path d="M-246 -54 Q-100 -70 120 -66 M-180 -100 Q-60 -90 90 -96" stroke="#4a2410" strokeWidth={7} fill="none" />
    <path d="M-200 -86 Q-100 -118 20 -118" stroke="#e0a060" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.55} />
    <path d="M96 -116 Q190 -124 196 -70 Q190 -28 110 -34 Z" fill={z > 0.5 ? '#94815a' : '#a65c28'} stroke={OUT} strokeWidth={9} />
    <ellipse cx={206} cy={-62} rx={36} ry={34} fill={c} stroke={OUT} strokeWidth={8} />
    {z > 0.5 ? <g transform={`translate(212,-72)`}><circle r={22} fill="#eaffc2" stroke={OUT} strokeWidth={5} /><path transform={`rotate(${t * 200})`} d="M0 0 q8 -6 10 4 q-2 14 -16 8 q-12 -12 2 -22" stroke="#2f8f3a" strokeWidth={5} fill="none" strokeLinecap="round" /></g> : <><circle cx={212} cy={-72} r={20} fill="#fff" stroke={OUT} strokeWidth={5} /><circle cx={218} cy={-74} r={8} fill={OUT} /></>}
    <path d={`M226 -90 Q${290} ${-190 + an} ${370} ${-150 + an}`} stroke="#4a2410" strokeWidth={8} fill="none" strokeLinecap="round" /><path d={`M216 -94 Q${250} ${-210 - an} ${310} ${-230 - an}`} stroke="#4a2410" strokeWidth={8} fill="none" strokeLinecap="round" />
  </g>); };
// avispa esmeralda (mira a la izquierda). sting 0..1 dobla el abdomen; fly = alas
export const Wasp: React.FC<{t: number; x: number; y: number; s?: number; sting?: number; fly?: number; walk?: number; face?: 1 | -1; rot?: number}> = ({t, x, y, s = 1, sting = 0, fly = 1, walk = 0, face = 1, rot = 0}) => { const wb = fly ? Math.sin(t * 95) * 26 : -14;
  return (<g transform={`translate(${x},${y}) scale(${face * s},${s}) rotate(${rot})`}>
    {[0, 1, 2].map(i => { const sw = walk ? Math.sin(t * walk + i * 2) * 20 : 0; return <path key={i} d={fly ? `M${-30 + i * 34} -60 L${-50 + i * 50} 0 L${-20 + i * 50} 50` : `M${-30 + i * 34} -60 L${-70 + i * 66 + sw * 0.5} -96 L${-100 + i * 90 + sw} 40`} stroke={OUT} strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" />; })}
    {[0, 1, 2].map(i => { const sw = walk ? Math.sin(t * walk + i * 2) * 20 : 0; return <path key={'c' + i} d={fly ? `M${-30 + i * 34} -60 L${-50 + i * 50} 0` : `M${-30 + i * 34} -60 L${-70 + i * 66 + sw * 0.5} -96`} stroke="#d1382a" strokeWidth={10} fill="none" strokeLinecap="round" />; })}
    <g transform={`rotate(${sting * 62} 60 -80)`}><path d="M50 -96 Q120 -150 220 -120 Q300 -96 330 -60 Q240 -40 150 -50 Q80 -56 50 -70 Z" fill="#14a38b" stroke={OUT} strokeWidth={9} strokeLinejoin="round" /><path d="M110 -126 q-10 40 6 72 M170 -134 q-8 46 6 86 M230 -116 q-4 34 4 62" stroke="#0a5a5e" strokeWidth={8} fill="none" />
      <path d="M90 -112 Q160 -136 230 -106" stroke="#9dffdf" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.8} /><path d={`M326 -62 l${50 + sting * 26} 18`} stroke="#f4ffd8" strokeWidth={9} strokeLinecap="round" /></g>
    <ellipse cx={0} cy={-90} rx={74} ry={50} fill="#1cc49b" stroke={OUT} strokeWidth={9} /><path d="M-40 -116 Q0 -134 40 -112" stroke="#c6ffe9" strokeWidth={11} fill="none" strokeLinecap="round" />
    <g transform={`rotate(${wb} 10 -130)`} opacity={0.75}><path d="M0 -126 Q40 -330 230 -330 Q240 -220 30 -118 Z" fill="#dffcff" stroke={OUT} strokeWidth={6} /><path d="M10 -128 Q80 -250 200 -300" stroke="#7fb9c4" strokeWidth={5} fill="none" /></g>
    <circle cx={-104} cy={-94} r={48} fill="#17b08c" stroke={OUT} strokeWidth={9} /><ellipse cx={-120} cy={-104} rx={20} ry={27} fill="#1a0f1f" stroke={OUT} strokeWidth={5} /><circle cx={-126} cy={-114} r={7} fill="#fff" />
    <path d="M-126 -136 Q-160 -210 -220 -200 M-110 -140 Q-120 -220 -170 -240" stroke={OUT} strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M-146 -70 q-30 8 -30 26 M-138 -58 q-18 14 -10 30" stroke={OUT} strokeWidth={10} fill="none" strokeLinecap="round" /></g>); };
// madriguera en corte con la cucaracha y la larva que come
export const Burrow: React.FC<{t: number; k: number; children?: any}> = ({t, children}) => (<>
  <rect width={1080} height={1920} fill="#2a1a10" />{[...Array(40)].map((_, i) => <ellipse key={i} cx={rnd(i) * 1080} cy={rnd(i + 50) * 1920} rx={16 + rnd(i + 3) * 40} ry={10 + rnd(i + 6) * 20} fill={i % 2 ? '#3a2618' : '#1d110a'} />)}
  <path d="M700 -40 Q760 500 880 800 Q1080 1100 900 1480 Q700 1680 400 1640 Q60 1560 80 1240 Q110 940 440 900 Q640 860 560 500 Q520 200 500 -40 Z" fill="#0d0705" stroke="#5a3a22" strokeWidth={16} />
  <ellipse cx={520} cy={1240} rx={400} ry={320} fill="#ffb347" opacity={0.1 + 0.03 * Math.sin(t * 3)} />{children}</>);
export const Larva: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => { const m = Math.abs(Math.sin(t * 8)); return (<g transform={`translate(${x},${y}) scale(${s}) rotate(${Math.sin(t * 4) * 4})`}>
  {[5, 4, 3, 2, 1, 0].map(i => <ellipse key={i} cx={i * 46} cy={-i * i * 4 + Math.sin(t * 5 - i) * 7} rx={46 - i * 2.5} ry={52 - i * 4} fill="#f4ecc8" stroke={OUT} strokeWidth={7} />)}
  <circle cx={-34} cy={4} r={42} fill="#e0c48a" stroke={OUT} strokeWidth={8} /><path d={`M-66 ${-4 - m * 12} l-34 ${6 - m * 10} l30 12 M-66 ${12 + m * 12} l-34 ${2 + m * 10} l30 -10`} fill="#5a2a12" stroke={OUT} strokeWidth={6} strokeLinejoin="round" /><circle cx={-38} cy={-12} r={8} fill={OUT} /><circle cx={-18} cy={-16} r={6} fill={OUT} /></g>); };
// ratón de lado (mira a la derecha). calm = sin miedo (ojos con espiral verde), walk
export const Mouse: React.FC<{t: number; x: number; y: number; s?: number; calm?: number; walk?: number}> = ({t, x, y, s = 1, calm = 0, walk = 0}) => { const sh = calm < 0.5 ? Math.sin(t * 50) * 4 : 0; const b = walk ? Math.abs(Math.sin(t * walk)) * 10 : 0; const l = (k: number) => walk ? Math.sin(t * walk + k) * 24 : 0; return (<g transform={`translate(${x + sh},${y - b}) scale(${s})`}>
  <ellipse cx={0} cy={8 + b} rx={190} ry={18} fill="#000" opacity={0.3} /><path d={`M-160 -40 Q-280 -20 -330 ${-90 + Math.sin(t * 3) * 20} Q-360 ${-150} -410 ${-120}`} stroke={OUT} strokeWidth={24} fill="none" strokeLinecap="round" /><path d={`M-160 -40 Q-280 -20 -330 ${-90 + Math.sin(t * 3) * 20} Q-360 ${-150} -410 ${-120}`} stroke="#e59aa4" strokeWidth={12} fill="none" strokeLinecap="round" />
  {[[-100, 0], [60, 2], [-60, 3.1], [100, 5]].map(([lx, p], i) => <path key={i} d={`M${lx} -40 L${lx + l(p)} 0 l24 0`} stroke={OUT} strokeWidth={22} strokeLinecap="round" fill="none" />)}
  <path d="M-180 -50 Q-180 -190 -30 -196 Q60 -196 110 -150 Q210 -130 240 -70 Q200 -26 110 -26 L-120 -22 Q-176 -22 -180 -50 Z" fill="#a9a3ad" stroke={OUT} strokeWidth={10} strokeLinejoin="round" /><path d="M-120 -30 Q0 -70 120 -34 Z" fill="#d9d3da" />
  <circle cx={56} cy={-196} r={52} fill="#a9a3ad" stroke={OUT} strokeWidth={10} /><circle cx={58} cy={-194} r={30} fill="#e59aa4" />
  {calm > 0.5 ? <g transform="translate(140,-112)"><circle r={25} fill="#eaffc2" stroke={OUT} strokeWidth={6} /><path transform={`rotate(${t * 220})`} d="M0 0 q9 -7 12 5 q-2 15 -18 9 q-14 -14 2 -25" stroke="#2f8f3a" strokeWidth={6} fill="none" strokeLinecap="round" /></g> : <><ellipse cx={140} cy={-112} rx={25} ry={28} fill="#fff" stroke={OUT} strokeWidth={6} /><circle cx={148} cy={-112} r={8} fill={OUT} /></>}
  <circle cx={240} cy={-74} r={15} fill="#e59aa4" stroke={OUT} strokeWidth={6} /><path d="M206 -66 l70 -24 M206 -56 l74 6 M204 -48 l60 30" stroke={OUT} strokeWidth={4} /><path d={calm > 0.5 ? 'M160 -54 q26 22 50 2' : 'M166 -46 q10 -14 22 0 q10 14 22 0'} stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" /></g>); };
// cara de gato en primer plano. pupil 0 (rendija) → 1 (redonda), open boca, col pelaje, glow ojos
export const CatFace: React.FC<{t: number; x: number; y: number; s?: number; pupil?: number; open?: number; col?: string; dark?: string; spiral?: number; tilt?: number}> = ({t, x, y, s = 1, pupil = 0.2, open = 0, col = '#e08a3c', dark = '#a85a1c', spiral = 0, tilt = 0}) => { const bl = ((t * 0.45 + 1.4) % 3) < 0.07; const ear = Math.sin(t * 5) > 0.9 ? 6 : 0; return (<g transform={`translate(${x},${y}) scale(${s}) rotate(${tilt})`}>
  {[-1, 1].map(d => <g key={d} transform={`scale(${d},1) rotate(${ear} 200 -200)`}><path d="M90 -270 L270 -440 L310 -150 Z" fill={col} stroke={OUT} strokeWidth={12} strokeLinejoin="round" /><path d="M160 -262 L250 -364 L272 -190 Z" fill="#f2a6a0" /></g>)}
  <path d="M-320 -20 Q-330 -300 0 -310 Q330 -300 320 -20 Q310 250 0 270 Q-310 250 -320 -20 Z" fill={col} stroke={OUT} strokeWidth={12} />
  <path d="M0 -300 L0 -190 M-60 -292 L-44 -196 M60 -292 L44 -196 M-310 20 L-220 30 M-300 90 L-216 80 M310 20 L220 30 M300 90 L216 80" stroke={dark} strokeWidth={28} strokeLinecap="round" />
  <path d="M-130 110 Q-120 40 0 44 Q120 40 130 110 Q130 240 0 246 Q-130 240 -130 110 Z" fill="#fff1dc" />
  {[-1, 1].map(d => <g key={d} transform={`translate(${d * 140},-50)`}>{bl ? <path d="M-74 0 q74 40 148 0" stroke={OUT} strokeWidth={13} fill="none" strokeLinecap="round" /> : <><path d={`M${-d * 82} 24 Q${-d * 30} -84 ${d * 84} -44 Q${d * 70} 64 ${-d * 10} 62 Q${-d * 60} 56 ${-d * 82} 24 Z`} fill="#c9f24a" stroke={OUT} strokeWidth={11} strokeLinejoin="round" />
    <ellipse cx={4 * d} cy={-4} rx={10 + 38 * pupil} ry={54} fill="#0a0a0a" />{spiral > 0 && <path opacity={spiral} transform={`translate(${4 * d},-4) rotate(${t * 150 * d})`} d="M0 0 q12 -10 17 6 q0 24 -28 16 q-24 -22 2 -42 q36 -14 46 20" stroke="#7dff8a" strokeWidth={8} fill="none" strokeLinecap="round" />}<circle cx={-14} cy={-28} r={11} fill="#fff" /></>}</g>)}
  <path d="M-32 60 Q0 46 32 60 Q20 92 0 96 Q-20 92 -32 60 Z" fill="#d9606a" stroke={OUT} strokeWidth={8} />
  {open > 0.05 ? <g><path d={`M-90 116 Q0 96 90 116 Q80 ${140 + 130 * open} 0 ${150 + 140 * open} Q-80 ${140 + 130 * open} -90 116 Z`} fill="#5a0f1a" stroke={OUT} strokeWidth={9} /><path d="M-66 114 l14 56 l20 -58 Z M66 114 l-14 56 l-20 -58 Z" fill="#fff" stroke={OUT} strokeWidth={5} /><ellipse cx={0} cy={140 + 110 * open} rx={40} ry={22 * open} fill="#e7707a" /></g>
    : <path d="M0 96 L0 118 Q-34 152 -74 124 M0 118 Q34 152 74 124" stroke={OUT} strokeWidth={10} fill="none" strokeLinecap="round" />}
  {[-1, 1].map(d => <path key={'w' + d} d={`M${d * 120} 110 L${d * 400} 70 M${d * 124} 130 L${d * 410} 138 M${d * 120} 150 L${d * 390} 206`} stroke="#fff" strokeWidth={7} strokeLinecap="round" />)}</g>); };
// cabeza humana de perfil con cerebro y quistes verdes que laten
export const HeadBrain: React.FC<{t: number; x: number; y: number; s?: number; k?: number}> = ({t, x, y, s = 1, k = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-120 420 L-140 220 Q-290 100 -280 -90 Q-260 -340 10 -350 Q270 -340 280 -110 L276 -60 L330 50 Q336 78 290 84 L286 150 Q300 166 284 182 Q290 270 200 262 L120 252 L130 420 Z" fill="#26324a" stroke="#8fb4ff" strokeWidth={11} strokeLinejoin="round" />
  <path d="M-210 -80 Q-230 -200 -120 -230 Q-80 -300 20 -280 Q120 -300 160 -220 Q230 -170 190 -90 Q190 -20 100 -16 Q60 30 -10 4 Q-70 40 -120 -6 Q-200 -10 -210 -80 Z" fill="#f29ab0" stroke={OUT} strokeWidth={9} />
  <path d="M-150 -170 q50 -30 80 14 q30 40 80 8 M-170 -80 q60 -30 90 10 q40 40 90 0 M-30 -250 q10 50 60 50 q50 0 60 40 M60 -100 q50 -30 100 0 M-60 -10 q10 -40 50 -40" stroke="#b8546e" strokeWidth={12} fill="none" strokeLinecap="round" />
  {[[-110, -120], [40, -190], [110, -70], [-20, -60], [-40, -220]].map(([cx, cy], i) => { const p = 1 + 0.25 * Math.sin(t * 7.3 + i); return <g key={i} opacity={ramp(k, i * 0.12, 0.3)}><circle cx={cx} cy={cy} r={34 * p} fill="#8dff5a" opacity={0.35} /><circle cx={cx} cy={cy} r={17 * p} fill="#8dff5a" stroke="#1d5a1a" strokeWidth={5} /></g>; })}</g>);
// gente: n personas, m marcadas con la cabeza verde
export const Crowd47: React.FC<{t: number; k: number}> = ({t, k}) => { const C = ['#ffd23f', '#3a86ff', '#ef476f', '#f2e9dc', '#8338ec', '#06a77d'], SK = ['#8d5524', '#c68642', '#e0ac69', '#f1c27d', '#6b3f1d'], H = ['#1a1110', '#3a2215', '#5a3a1a', '#111'];
  const mark = new Set([0, 2, 5, 7, 9, 10, 13, 15, 18]); let mi = 0;
  return (<g>{[...Array(19)].map((_, i) => { const row = i < 6 ? 0 : i < 13 ? 1 : 2, j = row === 0 ? i : row === 1 ? i - 6 : i - 13, nn = row === 1 ? 7 : 6; const x = 540 + (j - (nn - 1) / 2) * 158, y = 1180 + row * 230; const on = mark.has(i) ? ramp(k, (mi++) * 0.09, 0.15) : 0; const bob = Math.sin(t * 2 + i) * 5;
    return <g key={i} transform={`translate(${x},${y + bob})`}><path d="M-74 200 Q-76 70 0 66 Q76 70 74 200 Z" fill={C[i % 6]} stroke={OUT} strokeWidth={8} /><circle r={56} fill={SK[(i * 3) % 5]} stroke={OUT} strokeWidth={8} />
      {i % 3 === 0 ? <path d="M-58 10 Q-74 -74 0 -74 Q74 -74 58 10 Q50 -30 0 -34 Q-50 -30 -58 10 Z" fill={H[i % 4]} stroke={OUT} strokeWidth={6} /> : i % 3 === 1 ? <path d="M-56 -8 Q-54 -70 0 -68 Q54 -70 56 -8 Q30 -36 -10 -34 Q-40 -30 -56 -8 Z" fill={H[i % 4]} stroke={OUT} strokeWidth={6} /> : <><circle cx={0} cy={-70} r={24} fill={H[i % 4]} stroke={OUT} strokeWidth={6} /><path d="M-56 -4 Q-56 -66 0 -66 Q56 -66 56 -4 Q20 -44 -56 -4 Z" fill={H[i % 4]} stroke={OUT} strokeWidth={6} /></>}
      <circle cx={-18} cy={4} r={6} fill={OUT} /><circle cx={18} cy={4} r={6} fill={OUT} /><path d="M-12 26 q12 8 24 0" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
      {on > 0 && <g opacity={on}><circle r={70 + 6 * Math.sin(t * 7.3 + i)} fill="#8dff5a" opacity={0.45} /><circle cx={0} cy={-34} r={20} fill="#8dff5a" stroke="#1d5a1a" strokeWidth={6} /><circle cx={0} cy={-34} r={7} fill="#1d5a1a" /></g>}</g>; })}</g>); };
export const FearBar: React.FC<{v: number; y: number; a?: number}> = ({v, y, a = 1}) => (<div style={{position: 'absolute', top: y, left: 140, width: 800, opacity: a, fontFamily: F, fontWeight: 900}}>
  <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 58, color: '#fff', WebkitTextStroke: '10px #12100f', paintOrder: 'stroke fill'}}><span>MIEDO</span><span style={{color: v < 10 ? '#8dff5a' : '#ff6b6b'}}>{Math.round(v)}%</span></div>
  <div style={{height: 54, borderRadius: 27, border: '7px solid #12100f', background: '#2a2a33', overflow: 'hidden'}}><div style={{height: '100%', width: `${v}%`, background: 'linear-gradient(90deg,#ff6b6b,#ffb347)'}} /></div></div>);
