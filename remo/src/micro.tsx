// Kit «micro» (16-dic, DATOS DE MIEDO: lo que vive en tu cama y en tu cara). Paleta nueva: azul noche del cuarto + verde/ámbar de microscopio.
// Valentina dormida (personaje nuevo: trenza negra, piyama lila, lunar), lupa de microscopio, ácaro del polvo, Demodex, bacterias,
// corte de un poro de la piel con el folículo, piel vista desde arriba con poros, almohada, silueta del cuerpo.
import React from 'react';
import {clamp, ease, ramp} from './kit';

const OUT = '#141022';
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// cuarto de noche visto desde arriba de la cama: almohada, cobija, luz de luna por la ventana
export const Bed: React.FC<{t: number; dark?: number}> = ({t, dark = 0}) => (<>
  <rect width={1080} height={1920} fill="#151a33" />
  <rect x={60} y={560} width={960} height={1400} rx={40} fill="#232b52" />
  <rect x={120} y={640} width={840} height={560} rx={120} fill="#c9cde6" />
  <path d="M120 900 Q540 860 960 900" stroke="#aeb3d4" strokeWidth={8} fill="none" />
  <path d="M60 1330 Q540 1270 1020 1330 L1020 1960 L60 1960 Z" fill="#6b5aa8" />
  <path d="M60 1330 Q540 1270 1020 1330" stroke="#8a79c4" strokeWidth={30} fill="none" />
  {[...Array(8)].map((_, i) => <circle key={i} cx={140 + i * 110} cy={1500 + (i % 2) * 120} r={18} fill="#8a79c4" opacity={0.5} />)}
  <g opacity={0.22 * (1 - dark)}><path d="M0 300 L700 1100 L1080 1100 L1080 700 L520 300 Z" fill="#cfe0ff" />
    <path d="M300 300 L800 900 M420 300 L900 830" stroke="#151a33" strokeWidth={26} /></g>
  <rect width={1080} height={1920} fill="#000" opacity={0.35 * dark} />
</>);
// Valentina dormida boca arriba, cabeza un poco ladeada en la almohada. eyes: 0 cerrados → 1 abiertos (mirando a cámara)
export const Valentina: React.FC<{t: number; x: number; y: number; s?: number; eyes?: number}> = ({t, x, y, s = 1, eyes = 0}) => {
  const br = Math.sin(t * 1.6) * 0.012;
  return (<g transform={`translate(${x},${y}) scale(${s * (1 + br)}) rotate(-8)`}>
    {/* trenza sobre la almohada */}
    <path d="M150 -60 Q260 40 230 200 Q215 300 280 380" stroke="#1c1220" strokeWidth={70} fill="none" strokeLinecap="round" />
    {[...Array(7)].map((_, i) => <path key={i} d={`M${200 + i * 8} ${-10 + i * 55} q30 10 50 -6`} stroke="#3a2a40" strokeWidth={6} fill="none" />)}
    <circle cx={284} cy={392} r={18} fill="#e0577b" />
    {/* pelo de atrás */}
    <path d="M-220 -40 Q-240 -300 0 -320 Q240 -300 220 -40 Q200 120 150 160 L-150 160 Q-200 120 -220 -40 Z" fill="#1c1220" />
    {/* cuello y piyama */}
    <path d="M-70 200 L-60 290 L60 290 L70 200 Z" fill="#c98f6e" />
    <path d="M-260 290 Q0 250 260 290 L300 420 L-300 420 Z" fill="#b59be0" stroke={OUT} strokeWidth={6} />
    <path d="M-60 285 L0 340 L60 285" stroke="#8a6cc4" strokeWidth={10} fill="none" />
    {/* cara */}
    <path d="M-170 -60 Q-175 -240 0 -250 Q175 -240 170 -60 Q165 120 60 200 Q0 228 -60 200 Q-165 120 -170 -60 Z" fill="#d9a07c" stroke={OUT} strokeWidth={6} />
    <path d="M-170 -60 Q-150 -230 0 -240 Q-60 -170 -80 -90 Q-130 -150 -170 -60 Z" fill="#1c1220" />
    <path d="M170 -60 Q150 -230 0 -240 Q80 -190 110 -110 Q140 -120 170 -60 Z" fill="#1c1220" />
    <ellipse cx={-95} cy={60} rx={42} ry={22} fill="#e08a7a" opacity={0.35} /><ellipse cx={95} cy={60} rx={42} ry={22} fill="#e08a7a" opacity={0.35} />
    {/* cejas */}
    <path d="M-120 -60 q40 -18 80 -6 M40 -66 q40 -12 80 6" stroke="#2a1a1a" strokeWidth={9} fill="none" strokeLinecap="round" />
    {/* ojos */}
    {eyes < 0.5 ? <path d="M-115 -10 q35 22 70 0 M45 -10 q35 22 70 0" stroke="#2a1a1a" strokeWidth={7} fill="none" strokeLinecap="round" />
      : <g><ellipse cx={-80} cy={-10} rx={34} ry={22 * eyes} fill="#f4efe6" stroke={OUT} strokeWidth={5} /><ellipse cx={80} cy={-10} rx={34} ry={22 * eyes} fill="#f4efe6" stroke={OUT} strokeWidth={5} />
        <circle cx={-80} cy={-8} r={13} fill="#2a1a1a" /><circle cx={80} cy={-8} r={13} fill="#2a1a1a" /><circle cx={-76} cy={-12} r={4} fill="#fff" /><circle cx={84} cy={-12} r={4} fill="#fff" /></g>}
    {/* nariz, boca, lunar */}
    <path d="M0 0 Q-14 60 -8 74 Q6 82 18 72" stroke="#a96c52" strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d={eyes < 0.5 ? 'M-34 128 Q0 140 34 128' : 'M-30 132 Q0 126 30 132'} stroke="#8a3e3e" strokeWidth={7} fill="none" strokeLinecap="round" />
    <circle cx={70} cy={100} r={6} fill="#6b3b2b" />
    {[...Array(14)].map((_, i) => <circle key={i} cx={-120 + rnd(i) * 240} cy={-40 + rnd(i + 9) * 200} r={2.5} fill="#a96c52" opacity={0.5} />)}
  </g>);
};
// lupa/microscopio: círculo con borde metálico; children se dibuja adentro (coordenadas: centro = 0,0)
export const Lens: React.FC<{x: number; y: number; r: number; a?: number; id: string; children: any; tint?: string}> = ({x, y, r, a = 1, id, children, tint = '#e7b9a0'}) => {
  if (a <= 0) return null;
  return (<g transform={`translate(${x},${y}) scale(${0.6 + 0.4 * ease(a)})`} opacity={clamp(a * 2)}>
    <defs><clipPath id={id}><circle r={r} /></clipPath></defs>
    <g clipPath={`url(#${id})`}><circle r={r} fill={tint} />{children}
      <circle r={r} fill="none" stroke="#000" strokeWidth={r * 0.25} opacity={0.35} /></g>
    <circle r={r + 14} fill="none" stroke="#c9ccd6" strokeWidth={26} /><circle r={r + 14} fill="none" stroke={OUT} strokeWidth={6} />
    <circle r={r + 27} fill="none" stroke={OUT} strokeWidth={4} />
    <path d={`M${r * 0.72} ${r * 0.72} L${r * 1.25} ${r * 1.25}`} stroke="#9aa0ad" strokeWidth={46} strokeLinecap="round" />
    <path d={`M${-r * 0.55} ${-r * 0.6} A ${r * 0.85} ${r * 0.85} 0 0 1 ${r * 0.2} ${-r * 0.82}`} stroke="#fff" strokeWidth={12} fill="none" opacity={0.45} strokeLinecap="round" />
  </g>);
};
// piel de cerca con poros (vista desde arriba)
export const SkinTex: React.FC<{w?: number; h?: number; pores?: [number, number][]; col?: string}> = ({w = 1200, h = 1200, pores = [], col = '#e2a88a'}) => (<g>
  <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={col} />
  {[...Array(40)].map((_, i) => <path key={i} d={`M${-w / 2 + rnd(i) * w} ${-h / 2 + rnd(i + 3) * h} l${60 + rnd(i + 7) * 90} ${-20 + rnd(i + 1) * 40}`} stroke="#c98b6e" strokeWidth={4} opacity={0.6} />)}
  {pores.map(([px, py], i) => <g key={i}><ellipse cx={px} cy={py} rx={34} ry={26} fill="#8a4b3c" /><ellipse cx={px} cy={py + 4} rx={22} ry={15} fill="#4a1f1a" /></g>)}
</g>);
// ácaro del polvo (redondo, 8 patas articuladas, translúcido)
export const DustMite: React.FC<{t: number; x: number; y: number; s?: number; a?: number; i?: number}> = ({t, x, y, s = 1, a = 0, i = 0}) => {
  const ph = t * 10 + i * 2;
  return (<g transform={`translate(${x},${y}) rotate(${a}) scale(${s})`}>
    {[...Array(8)].map((_, k) => { const side = k < 4 ? -1 : 1, j = k % 4; const w = Math.sin(ph + j * 1.4 + (side > 0 ? Math.PI : 0)) * 14;
      const bx = side * 34, by = -30 + j * 22; const kx = bx + side * 40, ky = by - 10 + w * 0.4 + (j - 1.5) * 10; const ex = kx + side * 26, ey = ky + 26 + w;
      return <path key={k} d={`M${bx} ${by} L${kx} ${ky} L${ex} ${ey}`} stroke="#8a6a3e" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />; })}
    <ellipse cx={0} cy={0} rx={42} ry={58} fill="#e9d6a8" stroke="#8a6a3e" strokeWidth={5} opacity={0.95} />
    <path d="M-30 -10 Q0 -2 30 -10 M-34 14 Q0 22 34 14" stroke="#c9ae78" strokeWidth={4} fill="none" />
    <path d="M-12 -58 Q0 -78 12 -58 Z" fill="#b48a52" stroke="#8a6a3e" strokeWidth={3} />
    {[...Array(6)].map((_, k) => <path key={k} d={`M${-30 + k * 12} ${40 + (k % 2) * 6} l${-4 + k * 2} 22`} stroke="#c9ae78" strokeWidth={3} />)}
  </g>);
};
// Demodex: cuerpo largo como gusano con anillos, 8 patitas cortas adelante. wig = cuánto se menea la cola
export const Demodex: React.FC<{t: number; x: number; y: number; s?: number; a?: number; i?: number; wig?: number}> = ({t, x, y, s = 1, a = 0, i = 0, wig = 1}) => {
  const ph = t * 9 + i * 1.7; const tw = Math.sin(ph * 0.5) * 18 * wig;
  return (<g transform={`translate(${x},${y}) rotate(${a}) scale(${s})`}>
    {[...Array(8)].map((_, k) => { const side = k < 4 ? -1 : 1, j = k % 4; const w = Math.sin(ph + j * 1.2 + (side > 0 ? Math.PI : 0)) * 10;
      return <path key={k} d={`M${side * 22} ${-70 + j * 20} l${side * 22} ${4 + w * 0.3} l${side * 6} ${14 + w}`} stroke="#9a6b2e" strokeWidth={6} fill="none" strokeLinecap="round" />; })}
    <path d={`M-26 -80 Q-30 -110 0 -118 Q30 -110 26 -80 L24 40 Q20 140 ${tw * 0.6} 200 Q${-20 + tw * 0.3} 140 -24 40 Z`} fill="#f0c98a" stroke="#9a6b2e" strokeWidth={5} opacity={0.95} />
    {[...Array(10)].map((_, k) => <path key={k} d={`M${-22 + k * 0.6} ${10 + k * 16} Q${tw * k / 20} ${16 + k * 16} ${22 - k * 1.2} ${10 + k * 16}`} stroke="#c99a58" strokeWidth={3} fill="none" />)}
    <path d="M-10 -118 l-6 -18 M10 -118 l6 -18" stroke="#9a6b2e" strokeWidth={5} strokeLinecap="round" />
    <circle cx={-8} cy={-96} r={3} fill="#5a3a1a" /><circle cx={8} cy={-96} r={3} fill="#5a3a1a" />
  </g>);
};
// bacterias de colores (bastones y bolitas) que se mueven un poco
export const Bacteria: React.FC<{t: number; n: number; w: number; h: number; x?: number; y?: number; a?: number}> = ({t, n, w, h, x = 0, y = 0, a = 1}) => (
  <g opacity={a}>{[...Array(n)].map((_, i) => { const px = x + rnd(i) * w + Math.sin(t * 1.3 + i) * 6, py = y + rnd(i + 11) * h + Math.cos(t * 1.1 + i) * 6;
    const col = ['#7ee081', '#5cc8ff', '#ffd23f', '#ff8fab', '#c39bff'][i % 5];
    return i % 3 ? <rect key={i} x={px - 16} y={py - 6} width={32} height={12} rx={6} fill={col} stroke={OUT} strokeWidth={2} transform={`rotate(${rnd(i + 4) * 180} ${px} ${py})`} />
      : <circle key={i} cx={px} cy={py} r={8} fill={col} stroke={OUT} strokeWidth={2} />; })}</g>);
// silueta de persona de frente (para «dentro de ti»)
export const BodyOutline: React.FC<{x: number; y: number; s?: number; fill?: string; id: string; children?: any}> = ({x, y, s = 1, fill = '#2a3566', id, children}) => {
  const d = 'M0 -420 C60 -420 80 -370 80 -330 C80 -280 50 -250 30 -240 L30 -220 C110 -210 160 -190 170 -120 L190 120 C192 150 160 160 150 130 L130 -60 L120 -60 L120 160 L110 470 C108 500 60 500 58 470 L40 180 L-40 180 L-58 470 C-60 500 -108 500 -110 470 L-120 160 L-120 -60 L-130 -60 L-150 130 C-160 160 -192 150 -190 120 L-170 -120 C-160 -190 -110 -210 -30 -220 L-30 -240 C-50 -250 -80 -280 -80 -330 C-80 -370 -60 -420 0 -420 Z';
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    <defs><clipPath id={id}><path d={d} /></clipPath></defs>
    <path d={d} fill={fill} />
    <g clipPath={`url(#${id})`}>{children}</g>
    <path d={d} fill="none" stroke="#9fb0ff" strokeWidth={8} /></g>);
};
// corte de la piel: capas, folículo con un pelo y la glándula de grasa; children = lo que vive adentro
export const PoreCut: React.FC<{t: number; children?: any}> = ({t, children}) => (<g>
  <rect width={1080} height={1920} fill="#2a0f1a" />
  <rect y={560} width={1080} height={1400} fill="#c96f6a" />
  <rect y={560} width={1080} height={110} fill="#e9a88e" />
  <rect y={670} width={1080} height={40} fill="#d98a7c" />
  {[...Array(12)].map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={900 + rnd(i + 4) * 900} r={40 + rnd(i + 2) * 50} fill="#e8d07a" opacity={0.35} />)}
  {/* folículo */}
  <path d="M420 560 Q440 620 450 760 L470 1500 Q540 1560 610 1500 L630 760 Q640 620 660 560 Z" fill="#7a2a30" stroke="#4a1418" strokeWidth={8} />
  <ellipse cx={700} cy={1050} rx={110} ry={150} fill="#f2d17a" stroke="#b8923a" strokeWidth={6} />
  <path d="M630 1000 Q660 1020 600 1060" stroke="#f2d17a" strokeWidth={20} fill="none" />
  <path d={`M540 1520 Q${536 + Math.sin(t) * 4} 1000 540 560 L${548 + Math.sin(t * 0.7) * 20} 200`} stroke="#2a1a14" strokeWidth={22} fill="none" strokeLinecap="round" />
  <ellipse cx={540} cy={1525} rx={42} ry={30} fill="#5a2a1a" />
  {children}
</g>);
