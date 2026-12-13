// Kit «mar profundo» (13-dic) para DATOS DE MIEDO del océano: agua por capas que se oscurece con la profundidad, partículas (nieve marina),
// rayos de luz, barco con sonar y mapa del fondo que se revela, corte de la fosa con el Everest adentro, tiburón de Groenlandia,
// ojo gigante del calamar colosal + balón para comparar, visor de cámara REC, enjambre bioluminiscente que sube y baja, número de cuenta regresiva.
import React from 'react';
import {clamp, ease, ramp} from './kit';

const OUT = '#05080f';
const F = 'Montserrat';
export const rnd = (i: number) => { const x = Math.sin(i * 57.3 + 9.1) * 43758.5453; return x - Math.floor(x); };

export const Water: React.FC<{t: number; depth?: number; rays?: number; snow?: number}> = ({t, depth = 0.5, rays = 0.5, snow = 1}) => {
  const top = `hsl(200,70%,${lerpN(38, 6, depth)}%)`, bot = `hsl(215,80%,${lerpN(14, 1.5, depth)}%)`;
  return (<>
    <defs><linearGradient id={`wg${Math.round(depth * 100)}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} /></linearGradient></defs>
    <rect width={1080} height={1920} fill={`url(#wg${Math.round(depth * 100)})`} />
    {rays > 0 && [...Array(6)].map((_, i) => <path key={i} d={`M${100 + i * 180 + Math.sin(t * 0.4 + i) * 30} -50 L${30 + i * 200} 1300 L${150 + i * 200} 1300 Z`} fill="#bfe9ff" opacity={0.05 * rays} />)}
    {snow > 0 && [...Array(70)].map((_, i) => { const y = (rnd(i) * 1920 + t * (14 + rnd(i + 3) * 20)) % 1920;
      return <circle key={'s' + i} cx={rnd(i + 9) * 1080 + Math.sin(t * 0.6 + i) * 12} cy={y} r={1.5 + rnd(i + 5) * 3} fill="#cfe8ff" opacity={0.25 * snow} />; })}
  </>);
};
const lerpN = (a: number, b: number, k: number) => a + (b - a) * clamp(k);

// número grande de la cuenta regresiva (#5…#1)
export const Rank: React.FC<{t: number; t0: number; n: number; col?: string}> = ({t, t0, n, col = '#3ff2e1'}) => {
  const a = ramp(t, t0, 0.25); if (a <= 0) return null; const pop = 1 + 0.6 * Math.max(0, 1 - (t - t0) / 0.3);
  return (<div style={{position: 'absolute', left: 60, top: 130, opacity: a, transform: `scale(${pop})`, transformOrigin: '0 0',
    fontFamily: F, fontWeight: 900, fontSize: 210, color: col, WebkitTextStroke: '14px #05080f', paintOrder: 'stroke fill', lineHeight: 1,
    textShadow: `0 0 40px ${col}88`}}>#{n}</div>);
};
export const Tag: React.FC<{t: number; t0: number; x: number; y: number; txt: string; col?: string; fs?: number; bg?: string}> = ({t, t0, x, y, txt, col = '#fff', fs = 56, bg}) => {
  const a = ramp(t, t0, 0.25); if (a <= 0) return null;
  return (<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,0) scale(${0.85 + 0.15 * a})`, opacity: a, fontFamily: F, fontWeight: 900, fontSize: fs,
    color: col, WebkitTextStroke: bg ? undefined : '10px #05080f', paintOrder: 'stroke fill', whiteSpace: 'nowrap', textAlign: 'center',
    background: bg, padding: bg ? '6px 26px' : undefined, borderRadius: 18, border: bg ? '6px solid #05080f' : undefined}}>{txt}</div>);
};

// barco con sonar
export const Boat: React.FC<{t: number; x: number; y: number; s?: number; light?: boolean}> = ({t, x, y, s = 1, light = false}) => (
  <g transform={`translate(${x},${y + Math.sin(t * 1.6) * 6}) rotate(${Math.sin(t * 1.2) * 2}) scale(${s})`}>
    <path d="M-170 0 L170 0 L130 70 L-140 70 Z" fill="#e4572e" stroke={OUT} strokeWidth={8} />
    <rect x={-90} y={-70} width={140} height={70} fill="#f4f1ea" stroke={OUT} strokeWidth={7} />
    <rect x={-70} y={-55} width={34} height={30} fill={light ? '#ffd23f' : '#7fb8d8'} /><rect x={-20} y={-55} width={34} height={30} fill={light ? '#ffd23f' : '#7fb8d8'} />
    <line x1={70} y1={0} x2={70} y2={-130} stroke={OUT} strokeWidth={8} /><circle cx={70} cy={-134} r={10} fill={Math.sin(t * 5) > 0 ? '#ff3b30' : '#5a1010'} />
  </g>);

// mapa del fondo: barrido de sonar que revela solo una parte
export const SeaMap: React.FC<{t: number; t0: number; reveal: number}> = ({t, t0, reveal}) => {
  const cells: React.ReactElement[] = []; const C = 12, R = 9;
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
    const i = r * C + c; const known = rnd(i * 3 + 1) < 0.27 && rnd(i) < reveal * 1.4;
    const h = 0.5 + 0.5 * Math.sin(c * 0.7 + r * 0.9) * Math.cos(r * 0.5 - c * 0.3);
    cells.push(<rect key={i} x={90 + c * 75} y={900 + r * 62} width={73} height={60} rx={6}
      fill={known ? `hsl(${190 + h * 50},70%,${30 + h * 25}%)` : '#03050a'} stroke="#0d1a2c" strokeWidth={2} />);
    if (!known && (i % 5 === 2)) cells.push(<text key={'q' + i} x={90 + c * 75 + 36} y={900 + r * 62 + 44} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={34} fill="#1d3550">?</text>);
  }
  return (<g>{cells}<rect x={86} y={896} width={908} height={566} rx={12} fill="none" stroke="#3ff2e1" strokeWidth={5} opacity={0.6} /></g>);
};

// corte de la fosa con el Everest adentro
export const Trench: React.FC<{t: number; k: number; everest: number; press: number}> = ({t, k, everest, press}) => {
  const Y = (km: number) => 300 + km * 105;    // 0 km → 260, 11 km → 1668
  return (<g>
    <rect x={0} y={0} width={1080} height={300} fill="#9fd6f2" />
    <rect x={0} y={290} width={1080} height={1700} fill="#0a2d52" />
    {[...Array(11)].map((_, i) => <rect key={i} x={0} y={Y(i)} width={1080} height={105} fill="#000" opacity={i * 0.065} />)}
    <path d={`M0 ${Y(5.5)} L300 ${Y(6)} L420 ${Y(10.9)} L640 ${Y(10.9)} L760 ${Y(6.2)} L1080 ${Y(5.8)} L1080 1920 L0 1920 Z`} fill="#1a120c" stroke="#3a2a1a" strokeWidth={6} />
    {/* regla de profundidad */}
    {[0, 2, 4, 6, 8, 10].map(km => <g key={km}><line x1={990} y1={Y(km)} x2={1040} y2={Y(km)} stroke="#cfe8ff" strokeWidth={5} />
      <text x={980} y={Y(km) + 14} textAnchor="end" fontFamily={F} fontWeight={800} fontSize={38} fill="#cfe8ff">{km} km</text></g>)}
    {/* bajada hasta el fondo */}
    <g transform={`translate(530,${Y(10.9 * k) - 30})`}><circle r={26} fill="#ffd23f" stroke={OUT} strokeWidth={6} /><circle r={60} fill="#ffd23f" opacity={0.15} /></g>
    {/* Everest (8,85 km) puesto en el fondo */}
    {everest > 0 && <g opacity={everest} transform={`translate(530,${Y(10.9)}) scale(1,${ease(everest)})`}>
      <path d={`M-220 0 L-120 ${-105 * 5.5} L-60 ${-105 * 7.2} L0 ${-105 * 8.85} L70 ${-105 * 7.6} L140 ${-105 * 5.2} L230 0 Z`} fill="#6b6f7a" stroke="#e8ecf2" strokeWidth={6} />
      <path d={`M-60 ${-105 * 7.2} L0 ${-105 * 8.85} L70 ${-105 * 7.6} L30 ${-105 * 7.9} L0 ${-105 * 7.4} L-30 ${-105 * 7.8} Z`} fill="#f4f8ff" />
    </g>}
    {everest > 0.6 && <g opacity={(everest - 0.6) / 0.4}><line x1={640} y1={Y(10.9 - 8.85)} x2={640} y2={Y(0)} stroke="#ffd23f" strokeWidth={8} strokeDasharray="16 10" />
      <text x={665} y={(Y(0) + Y(2.05)) / 2 + 16} textAnchor="start" fontFamily={F} fontWeight={900} fontSize={50} fill="#ffd23f" stroke={OUT} strokeWidth={8} paintOrder="stroke">+2 km</text></g>}
    {/* presión: flechas que aprietan */}
    {press > 0 && [...Array(8)].map((_, i) => { const a = i / 8 * Math.PI * 2; const r = 150 - 30 * Math.abs(Math.sin(t * 4));
      return <path key={i} transform={`translate(530,${Y(10.2)}) rotate(${a * 180 / Math.PI})`} d={`M0 ${-r - 70} L0 ${-r} M-16 ${-r - 22} L0 ${-r} L16 ${-r - 22}`} stroke="#ff6b6b" strokeWidth={10} fill="none" opacity={press} />; })}
  </g>);
};

// tiburón de Groenlandia (lento, gris, ojos chiquitos)
export const GShark: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean}> = ({t, x, y, s = 1, flip = false}) => {
  const wag = Math.sin(t * 1.4) * 10;
  return (<g transform={`translate(${x},${y + Math.sin(t * 0.7) * 10}) scale(${flip ? -s : s},${s})`}>
    <path d={`M-360 0 Q-300 -95 -40 -100 Q220 -95 330 -20 L${470} ${-90 + wag} L${430} ${0 + wag * 0.3} L${470} ${80 + wag} L330 30 Q200 95 -40 95 Q-300 90 -360 0 Z`} fill="#55606b" stroke={OUT} strokeWidth={8} />
    <path d="M-360 0 Q-300 60 -40 70 Q200 70 330 20" fill="#7d8891" opacity={0.6} />
    <path d="M-20 -95 L40 -150 L80 -98 Z M160 -90 L190 -125 L215 -85 Z" fill="#4a545e" stroke={OUT} strokeWidth={6} />
    <path d="M-80 60 L-30 140 L10 70 Z" fill="#4a545e" stroke={OUT} strokeWidth={6} />
    <circle cx={-270} cy={-25} r={11} fill="#0c0f12" /><circle cx={-268} cy={-28} r={3} fill="#9fb7c4" />
    {[0, 1, 2, 3, 4].map(k => <path key={k} d={`M${-190 + k * 18} -40 q-8 30 0 60`} stroke="#3a434c" strokeWidth={5} fill="none" />)}
    {[...Array(14)].map((_, i) => <circle key={i} cx={-200 + rnd(i) * 480} cy={-60 + rnd(i + 3) * 110} r={4 + rnd(i + 6) * 5} fill="#46505a" />)}
  </g>);
};

// ojo gigante del calamar colosal
export const GiantEye: React.FC<{t: number; x: number; y: number; s?: number; open: number}> = ({t, x, y, s = 1, open}) => {
  const lid = 1 - ease(open); const look = Math.sin(t * 0.8) * 18;
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={330} ry={300} fill="#5a1420" stroke="#2a0a10" strokeWidth={14} />
    {[...Array(26)].map((_, i) => <circle key={i} cx={Math.cos(i * 0.9) * (240 + rnd(i) * 70)} cy={Math.sin(i * 0.9) * (220 + rnd(i) * 60)} r={6 + rnd(i + 2) * 12} fill="#8a2a38" />)}
    <defs><radialGradient id="iris"><stop offset="0" stopColor="#0a0a12" /><stop offset="0.45" stopColor="#1a1a2a" /><stop offset="0.75" stopColor="#c9b77a" /><stop offset="1" stopColor="#6b5a2a" /></radialGradient>
      <clipPath id="eyeclip"><ellipse cx={0} cy={0} rx={240} ry={230 * (1 - lid)} /></clipPath></defs>
    <g clipPath="url(#eyeclip)"><ellipse cx={0} cy={0} rx={240} ry={230} fill="#e8e4d4" />
      <circle cx={look} cy={0} r={170} fill="url(#iris)" /><circle cx={look} cy={0} r={95} fill="#020205" />
      <ellipse cx={look - 50} cy={-60} rx={40} ry={26} fill="#fff" opacity={0.75} /></g>
    <ellipse cx={0} cy={0} rx={240} ry={Math.max(4, 230 * (1 - lid))} fill="none" stroke="#2a0a10" strokeWidth={12} />
  </g>);
};
export const Ball: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <g transform={`translate(${x},${y})`}><circle r={r} fill="#f4f1ea" stroke={OUT} strokeWidth={8} />
    <path d={`M0 ${-r * 0.35} L${r * 0.33} ${-r * 0.1} L${r * 0.2} ${r * 0.28} L${-r * 0.2} ${r * 0.28} L${-r * 0.33} ${-r * 0.1} Z`} fill={OUT} />
    {[0, 1, 2, 3, 4].map(k => { const a = (k * 72 - 90) * Math.PI / 180; return <path key={k} d={`M${Math.cos(a) * r * 0.45} ${Math.sin(a) * r * 0.45} L${Math.cos(a) * r * 0.95} ${Math.sin(a) * r * 0.95}`} stroke={OUT} strokeWidth={6} />; })}</g>);
export const Tentacles: React.FC<{t: number; y: number; a?: number}> = ({t, y, a = 1}) => (<g opacity={a}>{[...Array(6)].map((_, i) => {
  const x0 = 80 + i * 185, ph = t * 1.1 + i;
  return <path key={i} d={`M${x0} ${y} C${x0 + Math.sin(ph) * 120} ${y + 200} ${x0 - Math.sin(ph + 1) * 140} ${y + 380} ${x0 + Math.sin(ph + 2) * 90} 1950`} stroke="#6a1a28" strokeWidth={70 - i % 2 * 16} fill="none" strokeLinecap="round" />; })}</g>);
// visor de cámara con REC
export const Viewfinder: React.FC<{t: number; a?: number}> = ({t, a = 1}) => (<g opacity={a} fill="none" stroke="#fff" strokeWidth={8}>
  <path d="M90 330 L90 250 L170 250 M910 250 L990 250 L990 330 M990 1300 L990 1380 L910 1380 M170 1380 L90 1380 L90 1300" />
  <circle cx={150} cy={310} r={16} fill={Math.sin(t * 6) > 0 ? '#ff3b30' : 'none'} stroke="none" />
  <text x={180} y={324} fontFamily={F} fontWeight={900} fontSize={40} fill="#fff" stroke="none">REC  9-MAR-2025</text>
  <text x={980} y={1360} textAnchor="end" fontFamily={F} fontWeight={800} fontSize={34} fill="#fff" stroke="none">-600 m</text></g>);
export const BabySquid: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x},${y + Math.sin(t * 1.3) * 14}) scale(${s})`} opacity={0.85}>
    <path d="M0 -160 Q60 -120 50 40 Q30 80 0 90 Q-30 80 -50 40 Q-60 -120 0 -160 Z" fill="#f2c6c0" stroke="#fff" strokeWidth={4} opacity={0.7} />
    {[...Array(8)].map((_, i) => <path key={i} d={`M${-40 + i * 11} 80 q${Math.sin(t * 2 + i) * 30} 90 ${-10 + Math.sin(t * 1.5 + i) * 25} 180`} stroke="#f2c6c0" strokeWidth={8} fill="none" opacity={0.8} />)}
    <circle cx={-18} cy={30} r={14} fill="#1a1a22" /><circle cx={18} cy={30} r={14} fill="#1a1a22" />
    {[...Array(20)].map((_, i) => <circle key={'d' + i} cx={-40 + rnd(i) * 80} cy={-140 + rnd(i + 4) * 200} r={3} fill="#b0303a" />)}
  </g>);

// enjambre bioluminiscente (k: 0 abajo → 1 arriba)
export const Swarm: React.FC<{t: number; k: number; n?: number}> = ({t, k, n = 260}) => (<g>{[...Array(n)].map((_, i) => {
  const base = 1500 + rnd(i) * 380, top = 280 + rnd(i + 5) * 420; const kk = clamp(k * 1.25 - rnd(i + 2) * 0.25);
  const y = base + (top - base) * ease(kk) + Math.sin(t * 2 + i) * 8; const x = rnd(i + 11) * 1080 + Math.sin(t * 0.9 + i * 0.7) * 20;
  const c = ['#3ff2e1', '#7dff6a', '#5aa0ff', '#c77dff'][i % 4];
  return <g key={i}><circle cx={x} cy={y} r={7 + rnd(i + 8) * 6} fill={c} opacity={0.18} /><circle cx={x} cy={y} r={2.5 + rnd(i + 8) * 2.5} fill={c} opacity={0.5 + 0.5 * Math.abs(Math.sin(t * 3 + i))} /></g>;
})}</g>);
export const NightSurface: React.FC<{t: number; dawn?: number}> = ({t, dawn = 0}) => (<g>
  <defs><linearGradient id="nsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={dawn > 0.5 ? '#f0a35e' : '#050a1c'} /><stop offset="1" stopColor={dawn > 0.5 ? '#ffd9a0' : '#142045'} /></linearGradient></defs>
  <rect width={1080} height={260} fill="url(#nsky)" />
  {dawn < 0.5 && <circle cx={850} cy={110} r={55} fill="#f4f1d8" />}
  {dawn < 0.5 && [...Array(30)].map((_, i) => <circle key={i} cx={rnd(i + 40) * 1080} cy={rnd(i + 70) * 220} r={1.6} fill="#fff" opacity={0.7} />)}
  {dawn >= 0.5 && <circle cx={200} cy={250} r={90} fill="#ffcf6a" />}
  <path d={`M0 260 ${[...Array(19)].map((_, i) => `Q${i * 60 + 30} ${250 + Math.sin(t * 2 + i) * 8} ${i * 60 + 60} 260`).join(' ')} L1080 1920 L0 1920 Z`} fill="#061628" />
</g>);
