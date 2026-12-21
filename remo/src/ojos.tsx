// Kit «El trend de los ojos» (21-dic, para el 23-dic): Luciana con ojos muy expresivos, su cuarto con lucecitas, el marco del video del trend,
// la cocina de la mamá, el chat con la foto de la finca y la mano de Emiliano con el celular. Paleta nueva: verde oliva + coral + crema de aro de luz.
import React from 'react';
import {clamp, ease} from './kit';

export const F = 'Montserrat';
export const OL = '#8e9a55', OLD = '#5f6a33', CORAL = '#ff7a5c', CREMA = '#fff3d9', INK = '#1d1a16';
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const V: React.FC<{children: any; bg?: string}> = ({children, bg}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, background: bg, overflow: 'visible'}}>{children}</svg>);

// ---------- expresiones ----------
export type Face = {gx: number; gy: number; lid: number; low: number; bIn: number; bOut: number; mouth: number; tilt: number};
// lid: altura del borde del párpado superior en el centro (-1 = abiertísimo, 0 = medio, 1 = cerrado). low: párpado de abajo (0 normal, 1 sube = sonrisa)
// bIn / bOut: altura de la ceja por dentro / por fuera (positivo = sube). mouth: 0 neutra, 1 sonrisita, -1 apretada/tensa, 2 boquita abierta tensa
export const MOODS: Record<string, Face> = {
  help: {gx: 0, gy: 0.05, lid: -1.0, low: 0, bIn: 1.0, bOut: 0.1, mouth: 2, tilt: 0},
  cute: {gx: 0.75, gy: 0.2, lid: -0.25, low: 0.55, bIn: 0.4, bOut: 0.5, mouth: 1, tilt: -4},
  annoyed: {gx: 0.25, gy: -1, lid: 0.15, low: 0.1, bIn: -0.45, bOut: 0.0, mouth: -1, tilt: 3},
  stare: {gx: 0, gy: 0, lid: -0.62, low: 0, bIn: 0.05, bOut: 0.05, mouth: 0, tilt: 0},
  calm: {gx: 0, gy: 0, lid: -0.5, low: 0.1, bIn: 0.15, bOut: 0.15, mouth: 0.5, tilt: 0},
};
export const mixF = (a: Face, b: Face, k: number): Face => { k = ease(k); const o: any = {}; for (const kk of Object.keys(a)) o[kk] = lerp((a as any)[kk], (b as any)[kk], k); return o; };
// parpadeo: devuelve 0..1 (1 = cerrado) para un parpadeo que empieza en t0
export const blinkAt = (t: number, t0: number) => { const x = (t - t0) / 0.16; return x < 0 || x > 1 ? 0 : Math.sin(x * Math.PI); };

// ---------- Luciana ----------
const SKIN = '#e3a682', SKIN_D = '#c98863', HAIR = '#17131b';
const Eye: React.FC<{x: number; f: Face; blink: number; side: -1 | 1; pale?: number}> = ({x, f, blink, side}) => {
  const rx = 80, ry = 52; const id = `eye${side}`;
  const top = lerp(lerp(-ry * 1.25, ry * 1.05, (f.lid + 1) / 2), ry * 1.1, blink);       // borde del párpado de arriba
  const bot = lerp(ry * 1.05, ry * 0.25, f.low * (1 - blink));                           // borde del párpado de abajo
  const ix = f.gx * 46, iy = f.gy * 28;
  const lidPath = `M${-rx - 6} 4 Q0 ${top * 2 + 4} ${rx + 6} 4`;
  return (<g transform={`translate(${x} -18)`}>
    <defs><clipPath id={id}><ellipse cx={0} cy={0} rx={rx} ry={ry} /></clipPath></defs>
    <g clipPath={`url(#${id})`}>
      <rect x={-rx} y={-ry} width={rx * 2} height={ry * 2} fill="#fbf6ee" />
      <circle cx={ix} cy={iy} r={36} fill="#4a2a1a" /><circle cx={ix} cy={iy} r={36} fill="none" stroke="#24130b" strokeWidth={5} />
      <circle cx={ix} cy={iy} r={17} fill="#0d0705" />
      <circle cx={ix - 9} cy={iy - 10} r={9.5} fill="none" stroke={CREMA} strokeWidth={4.5} opacity={0.95} />
      <circle cx={ix + 10} cy={iy + 9} r={3.5} fill="#fff" opacity={0.7} />
      <path d={`M${-rx - 10} ${-ry - 40} L${rx + 10} ${-ry - 40} L${rx + 10} 4 Q0 ${top * 2 + 4} ${-rx - 10} 4 Z`} fill={SKIN} />
      <path d={`M${-rx - 10} ${ry + 30} L${rx + 10} ${ry + 30} L${rx + 10} 0 Q0 ${bot * 2} ${-rx - 10} 0 Z`} fill={SKIN} />
      <path d={`M${-rx - 10} 4 Q0 ${top * 2 + 4} ${rx + 10} 4`} fill="none" stroke="#000" strokeOpacity={0.18} strokeWidth={14} />
    </g>
    <path d={lidPath} fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
    {[0.62, 0.8, 0.95].map((p, i) => { const px = lerp(-rx, rx, side > 0 ? p : 1 - p); const py = 4 + (1 - Math.pow((px) / (rx + 6), 2)) * (top * 2 + 4 - 4) * 0.5;
      return <path key={i} d={`M${px} ${py} l${side * (6 + i * 4)} ${-9 - i * 2}`} stroke={INK} strokeWidth={5} strokeLinecap="round" />; })}
    <path d={`M${-rx + 10} 2 Q0 ${bot * 2} ${rx - 10} 2`} fill="none" stroke={SKIN_D} strokeWidth={4} opacity={0.8} />
  </g>);
};
const Brow: React.FC<{x: number; side: -1 | 1; f: Face}> = ({x, side, f}) => {
  const yi = -104 - f.bIn * 34, yo = -104 - f.bOut * 28;
  const xi = x - side * 52, xo = x + side * 78;
  return <path d={`M${xi} ${yi} Q${(xi + xo) / 2} ${Math.min(yi, yo) - 18} ${xo} ${yo + 6}`} fill="none" stroke={HAIR} strokeWidth={20} strokeLinecap="round" />;
};
const Mouth: React.FC<{m: number}> = ({m}) => {
  if (m >= 1.5) return (<g><path d="M-44 178 Q0 166 44 178 Q34 206 0 208 Q-34 206 -44 178 Z" fill="#7a2a2a" /><path d="M-30 180 Q0 174 30 180 L28 186 Q0 182 -28 186 Z" fill="#fbf6ee" /><path d="M-48 178 Q0 162 48 178" fill="none" stroke="#a5503f" strokeWidth={6} strokeLinecap="round" /></g>);
  const c = m >= 0 ? 14 * m : 0, w = m < 0 ? 40 : 50;
  return (<g><path d={`M${-w} 176 Q0 ${176 + c * 2.2 - (m < 0 ? 6 : 0)} ${w} 176`} fill="none" stroke="#a5503f" strokeWidth={9} strokeLinecap="round" />
    {m > 0.6 && <path d={`M${w + 4} 168 q8 6 4 16`} fill="none" stroke={SKIN_D} strokeWidth={5} strokeLinecap="round" />}
    {m < 0 && <path d="M40 176 q10 -2 14 -10" fill="none" stroke="#a5503f" strokeWidth={7} strokeLinecap="round" />}</g>);
};
// x,y = centro de la cara; s = escala (1 = cabeza de ~470 px de ancho)
export const Luciana: React.FC<{t: number; x: number; y: number; s?: number; f: Face; blink?: number; pale?: number; cap?: boolean; burn?: number}> = ({t, x, y, s = 1, f, blink = 0, pale = 0, cap = false, burn = 0}) => {
  const br = Math.sin(t * 1.6) * 4; const skin = SKIN;
  return (<g transform={`translate(${x} ${y + br}) scale(${s}) rotate(${f.tilt + Math.sin(t * 0.9) * 0.6})`}>
    {/* pelo de atrás */}
    <path d="M-268 -120 Q-300 -380 0 -385 Q300 -380 268 -120 L300 560 Q0 610 -300 560 Z" fill={HAIR} />
    {/* buzo verde oliva */}
    <path d="M-470 1200 L-450 560 Q-430 420 -170 395 Q0 450 170 395 Q430 420 450 560 L470 1200 Z" fill="#4b5426" />
    <path d="M-200 400 Q0 520 200 400 Q190 470 0 545 Q-190 470 -200 400 Z" fill="#3c441d" />
    <path d="M-60 520 L-75 700 M60 520 L75 700" stroke={CREMA} strokeWidth={11} strokeLinecap="round" /><rect x={-86} y={696} width={22} height={34} rx={6} fill="#d9c9a5" /><rect x={64} y={696} width={22} height={34} rx={6} fill="#d9c9a5" />
    <path d="M-300 900 Q-200 860 -120 900 M300 900 Q200 860 120 900" stroke="#3c441d" strokeWidth={10} fill="none" opacity={0.6} />
    {/* cuello */}
    <path d="M-82 230 L-88 430 Q0 470 88 430 L82 230 Z" fill={SKIN_D} />
    {/* orejas y argollas */}
    {[-1, 1].map(k => <g key={k}><ellipse cx={k * 232} cy={10} rx={30} ry={52} fill={skin} /><circle cx={k * 238} cy={92} r={30} fill="none" stroke="#e6b84a" strokeWidth={8} /></g>)}
    {/* cara */}
    <ellipse cx={0} cy={0} rx={236} ry={292} fill={skin} />
    <ellipse cx={95} cy={40} rx={150} ry={250} fill="#a8634a" opacity={0.1} />
    {[-1, 1].map(k => <ellipse key={k} cx={k * 132} cy={95} rx={60} ry={34} fill={burn ? '#ff5a4a' : CORAL} opacity={0.3 + 0.35 * burn} />)}
    {burn > 0 && <ellipse cx={0} cy={70} rx={40} ry={22} fill="#ff5a4a" opacity={0.35 * burn} />}
    <circle cx={112} cy={118} r={7} fill="#5a3426" />
    {/* nariz */}
    <path d="M-6 30 Q-24 92 -2 102 Q18 106 28 94" fill="none" stroke={SKIN_D} strokeWidth={8} strokeLinecap="round" />
    <Mouth m={f.mouth} />
    <Eye x={-108} f={f} blink={blink} side={-1} /><Eye x={108} f={f} blink={blink} side={1} />
    <Brow x={-108} side={-1} f={f} /><Brow x={108} side={1} f={f} />
    {/* mechones a los lados y flequillo recto */}
    <path d="M-236 -150 Q-272 110 -222 360 L-184 360 Q-222 110 -200 -120 Z" fill={HAIR} />
    <path d="M236 -150 Q272 110 222 360 L184 360 Q222 110 200 -120 Z" fill={HAIR} />
    {!cap && <path d="M-252 -110 Q-262 -340 0 -345 Q262 -340 252 -110 L230 -150 L200 -146 L170 -152 L130 -148 L90 -153 L50 -149 L10 -153 L-30 -149 L-70 -153 L-110 -148 L-150 -152 L-190 -147 L-228 -150 Z" fill={HAIR} />}
    {!cap && <path d="M-120 -300 Q-40 -330 60 -318" stroke="#3a3040" strokeWidth={10} fill="none" opacity={0.6} strokeLinecap="round" />}
    {/* pinzas de mariposa */}
    {!cap && [[-205, -205, -20], [208, -215, 18], [-170, -270, -35]].map(([px, py, r], i) => (<g key={i} transform={`translate(${px} ${py}) rotate(${r})`}>
      <path d="M0 0 L-34 -26 Q-44 0 -34 22 Z M0 0 L34 -26 Q44 0 34 22 Z" fill={i === 2 ? '#ffd166' : '#ff8fb8'} stroke={INK} strokeWidth={4} strokeLinejoin="round" /><rect x={-5} y={-16} width={10} height={32} rx={5} fill={INK} /></g>))}
    {/* gorra (foto de la finca) */}
    {cap && <g><path d="M-250 -120 Q-262 -360 0 -365 Q262 -360 250 -120 Q0 -170 -250 -120 Z" fill={CORAL} stroke={INK} strokeWidth={8} />
      <path d="M-250 -122 Q0 -175 250 -122 Q330 -90 380 -60 Q240 -60 0 -95 Q-200 -90 -250 -122 Z" fill="#e8603f" stroke={INK} strokeWidth={8} />
      <circle cx={0} cy={-362} r={16} fill="#e8603f" stroke={INK} strokeWidth={6} /><path d="M-200 -110 Q-230 -60 -230 -20 M200 -110 Q230 -60 230 -20" stroke={HAIR} strokeWidth={30} strokeLinecap="round" /></g>}
    {pale > 0 && <ellipse cx={0} cy={0} rx={236} ry={292} fill="#cfd8c8" opacity={pale * 0.55} />}
  </g>);
};

// ---------- cuarto de Luciana: pared oliva con lucecitas, afiche, cama ----------
const BULB = ['#ffd36b', CORAL, '#fff1c4', '#9fe0a0', '#ff9ec4'];
export const Lucecitas: React.FC<{t: number; y?: number; n?: number; amp?: number; s?: number}> = ({t, y = 260, n = 16, amp = 70, s = 1}) => {
  const pts = [...Array(n)].map((_, i) => { const x = -40 + i * (1160 / (n - 1)); return [x, y + Math.sin(i * 0.9) * amp * 0.5 + (i % 2 ? amp * 0.4 : 0)]; });
  const d = 'M' + pts.map(p => p.join(' ')).join(' L');
  return (<g><defs><radialGradient id="glowb"><stop offset="0" stopColor="#fff6d0" stopOpacity="0.9" /><stop offset="1" stopColor="#ffd36b" stopOpacity="0" /></radialGradient></defs>
    <path d={d} fill="none" stroke="#2e2a1c" strokeWidth={4 * s} />
    {pts.map(([x, yy], i) => { const tw = 0.75 + 0.25 * Math.sin(t * 3 + i * 1.7); return (<g key={i}>
      <circle cx={x} cy={yy + 16 * s} r={42 * s * tw} fill="url(#glowb)" opacity={0.6} />
      <rect x={x - 5 * s} y={yy} width={10 * s} height={9 * s} fill="#2e2a1c" /><ellipse cx={x} cy={yy + 20 * s} rx={9 * s} ry={14 * s} fill={BULB[i % 5]} opacity={0.85 + 0.15 * tw} /></g>); })}</g>);
};
export const Cuarto: React.FC<{t: number; dim?: number}> = ({t, dim = 0}) => (<g>
  <defs><radialGradient id="pared" cx="0.5" cy="0.45" r="0.75"><stop offset="0" stopColor="#a3ae68" /><stop offset="1" stopColor="#5f6a33" /></radialGradient></defs>
  <rect width={1080} height={1920} fill="url(#pared)" />
  <g opacity={0.25}>{[...Array(9)].map((_, i) => <path key={i} d={`M${i * 135} 0 V1920`} stroke="#4f5a2a" strokeWidth={3} />)}</g>
  {/* afiche */}
  <g transform="translate(790 470) rotate(4)"><rect x={-150} y={-200} width={300} height={400} fill={CORAL} stroke={INK} strokeWidth={6} /><circle cx={0} cy={-40} r={90} fill="#ffd36b" /><path d="M-150 120 Q-40 40 60 110 Q110 60 150 90 V200 H-150 Z" fill="#3c441d" /><rect x={-110} y={150} width={220} height={22} rx={11} fill={CREMA} /></g>
  {/* repisa con matica */}
  <g transform="translate(200 640)"><rect x={-130} y={0} width={260} height={18} fill="#7a4e2e" /><path d="M-60 0 L-50 -60 H10 L20 0 Z" fill="#e8603f" /><path d="M-20 -60 Q-70 -140 -90 -120 M-20 -60 Q-10 -150 20 -150 M-20 -60 Q40 -120 60 -100" stroke="#2f5a2a" strokeWidth={14} fill="none" strokeLinecap="round" /><rect x={50} y={-70} width={40} height={70} fill="#fff3d9" stroke={INK} strokeWidth={4} /></g>
  <Lucecitas t={t} y={170} />
  {/* cama con cobija coral */}
  <path d="M-40 1500 Q300 1440 1120 1470 V1920 H-40 Z" fill="#e8603f" /><path d="M-40 1560 Q400 1500 1120 1540" stroke="#ff9a7a" strokeWidth={14} fill="none" />
  <rect x={-20} y={1380} width={360} height={150} rx={60} fill={CREMA} />
  {dim > 0 && <rect width={1080} height={1920} fill="#000" opacity={dim} />}
</g>);

// luz cálida del aro sobre la escena (viñeta crema)
export const AroLuz: React.FC<{a?: number}> = ({a = 1}) => (<g opacity={a}><defs><radialGradient id="aro" cx="0.5" cy="0.42" r="0.6"><stop offset="0" stopColor="#fff3d9" stopOpacity="0.28" /><stop offset="1" stopColor="#fff3d9" stopOpacity="0" /></radialGradient></defs><rect width={1080} height={1920} fill="url(#aro)" /></g>);

// ---------- el video del trend: barra de progreso arriba, tiempo, letrero pegado ----------
const fmt = (s: number) => `0:${String(Math.floor(s)).padStart(2, '0')}`;
export const VideoUI: React.FC<{vt: number; total?: number; mark?: number; paused?: boolean; user?: boolean; a?: number}> = ({vt, total = 19, mark, paused = false, user = true, a = 1}) => {
  const p = clamp(vt / total);
  return (<div style={{position: 'absolute', inset: 0, opacity: a}}>
    <div style={{position: 'absolute', top: 92, left: 60, right: 60, height: 12, borderRadius: 6, background: 'rgba(255,255,255,.35)'}}>
      <div style={{width: `${p * 100}%`, height: '100%', borderRadius: 6, background: '#fff'}} />
      {mark !== undefined && <div style={{position: 'absolute', left: `${clamp(mark / total) * 100}%`, top: -8, width: 6, height: 28, background: CORAL, borderRadius: 3}} />}</div>
    <div style={{position: 'absolute', top: 118, right: 60, fontFamily: F, fontWeight: 800, fontSize: 40, color: '#fff', textShadow: '0 3px 8px rgba(0,0,0,.6)'}}>{fmt(vt)} / {fmt(total)}</div>
    {user && <div style={{position: 'absolute', top: 112, left: 60, display: 'flex', alignItems: 'center', gap: 16, fontFamily: F, fontWeight: 800, fontSize: 36, color: '#fff', textShadow: '0 3px 8px rgba(0,0,0,.6)'}}>
      <div style={{width: 56, height: 56, borderRadius: 28, background: CORAL, border: '4px solid #fff'}} />@luci.mariposa</div>}
    {paused && <div style={{position: 'absolute', left: 440, top: 1700, width: 200, height: 0, display: 'flex', justifyContent: 'center', gap: 34}}>
      <div style={{width: 34, height: 110, background: 'rgba(255,255,255,.85)', borderRadius: 8}} /><div style={{width: 34, height: 110, background: 'rgba(255,255,255,.85)', borderRadius: 8}} /></div>}
  </div>);
};
// letrero del trend (texto pegado en el video, como en TikTok): «MENSAJE 1:» chiquito + el mensaje grande
export const Letrero: React.FC<{t: number; t0: number; n: string; msg: string; y?: number; typed?: number; big?: number}> = ({t, t0, n, msg, y = 230, typed, big = 96}) => {
  const a = clamp((t - t0) / 0.12); if (a <= 0) return null; const pop = 1 + 0.12 * Math.max(0, 1 - (t - t0) / 0.25);
  const txt = typed === undefined ? msg : msg.slice(0, Math.floor(typed));
  return (<div style={{position: 'absolute', top: y, width: 1080, textAlign: 'center', opacity: a, transform: `scale(${pop})`}}>
    <div style={{display: 'inline-block', background: '#fff', borderRadius: 26, padding: '14px 44px 18px', boxShadow: '0 10px 28px rgba(0,0,0,.35)'}}>
      <div style={{fontFamily: F, fontWeight: 800, fontSize: 44, color: '#6b6b6b', letterSpacing: 2}}>{n}</div>
      <div style={{fontFamily: F, fontWeight: 900, fontSize: big, color: INK, lineHeight: 1.05, minHeight: big * 1.05}}>{txt || '\u00a0'}</div></div></div>);
};

// ---------- mano con celular (Emiliano) ----------
export const Mano: React.FC<{x: number; y: number; s?: number; rot?: number; children?: any; screen?: string}> = ({x, y, s = 1, rot = 0, children, screen = '#101014'}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-250} y={-500} width={500} height={1000} rx={60} fill="#111" />
    <rect x={-228} y={-470} width={456} height={940} rx={40} fill={screen} />
    <g>{children}</g>
    <rect x={-60} y={-490} width={120} height={18} rx={9} fill="#000" />
    {/* dedos y pulgar */}
    <path d="M-262 -60 Q-330 -40 -320 60 Q-300 200 -250 330 L-250 120 Z" fill="#b97a55" />
    {[0, 1, 2].map(i => <rect key={i} x={238} y={-120 + i * 110} width={70} height={92} rx={40} fill="#b97a55" />)}
    <path d="M-250 420 Q-120 640 120 640 Q300 620 330 470 L250 380 L-250 380 Z" fill="#b97a55" />
    <path d="M-200 600 L-230 900 H250 L240 620 Z" fill="#2c3e6b" />
  </g>);

// ---------- cocina de la mamá ----------
export const Cocina: React.FC<{t: number}> = ({t}) => (<g>
  <rect width={1080} height={1920} fill="#efe3c8" />
  {[...Array(10)].map((_, r) => [...Array(9)].map((_, c) => <rect key={`${r}-${c}`} x={c * 124 - (r % 2) * 62} y={900 + r * 70} width={118} height={64} fill={(r + c) % 3 ? '#f19a7e' : '#ffb39c'} />))}
  {/* ventana de noche */}
  <rect x={620} y={260} width={380} height={460} fill="#1d2a4a" stroke="#fff" strokeWidth={22} /><path d="M810 260 V720 M620 490 H1000" stroke="#fff" strokeWidth={14} /><circle cx={900} cy={350} r={30} fill="#f5e7b0" />
  {/* olla y repisa */}
  <rect x={60} y={560} width={420} height={20} fill="#7a4e2e" /><path d="M110 560 Q110 470 200 470 Q290 470 290 560 Z" fill="#d1d4d8" stroke={INK} strokeWidth={6} /><rect x={330} y={480} width={70} height={80} rx={10} fill={CORAL} stroke={INK} strokeWidth={5} />
  <rect x={0} y={1560} width={1080} height={360} fill="#c58a3a" /><rect x={0} y={1550} width={1080} height={30} fill="#8a5a24" />
</g>);
// la mamá: pelo crespo corto con un mechón canoso, gafas en la cabeza, blusa coral, delantal mostaza; mira el celular
export const Mama: React.FC<{t: number; x: number; y: number; s?: number; pale?: number; shake?: number}> = ({t, x, y, s = 1, pale = 0, shake = 0}) => {
  const sk = `rgb(${lerp(196, 214, pale)},${lerp(140, 206, pale)},${lerp(104, 190, pale)})`; const j = Math.sin(t * 40) * 3 * shake;
  return (<g transform={`translate(${x + j} ${y}) scale(${s})`}>
    <path d="M-420 1200 L-400 520 Q-380 400 -150 380 Q0 420 150 380 Q380 400 400 520 L420 1200 Z" fill={CORAL} />
    <path d="M-250 1200 L-230 560 Q-120 600 0 600 Q120 600 230 560 L250 1200 Z" fill="#e0a53a" /><path d="M-150 420 L-230 560 M150 420 L230 560" stroke="#e0a53a" strokeWidth={26} />
    <path d="M-80 230 L-84 420 Q0 450 84 420 L80 230 Z" fill={sk} />
    <ellipse cx={0} cy={0} rx={220} ry={270} fill={sk} />
    {[...Array(18)].map((_, i) => { const a = Math.PI * (1.05 + i * 0.9 / 17); return <circle key={i} cx={Math.cos(a) * 225} cy={-60 + Math.sin(a) * 230} r={70} fill={i === 13 ? '#c9c2b8' : '#4a2e20'} />; })}
    <g transform="translate(0 -260)"><rect x={-140} y={-10} width={110} height={60} rx={24} fill="none" stroke={INK} strokeWidth={10} /><rect x={30} y={-10} width={110} height={60} rx={24} fill="none" stroke={INK} strokeWidth={10} /><path d="M-30 15 H30" stroke={INK} strokeWidth={10} /></g>
    {/* ojos mirando abajo al celular, muy abiertos cuando se asusta */}
    {[-1, 1].map(k => <g key={k}><ellipse cx={k * 90} cy={-10} rx={42} ry={lerp(14, 34, pale)} fill="#fbf6ee" /><circle cx={k * 90} cy={lerp(0, 4, pale)} r={lerp(14, 11, pale)} fill="#2a160c" />
      <path d={`M${k * 90 - 46} ${-14 - pale * 18} Q${k * 90} ${-34 - pale * 26} ${k * 90 + 46} ${-14 - pale * 18}`} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d={`M${k * 40} ${-70 - pale * 30} Q${k * 90} ${-90 - pale * 22} ${k * 140} ${-66 - pale * 10}`} fill="none" stroke="#4a2e20" strokeWidth={14} strokeLinecap="round" /></g>)}
    <path d="M-4 30 Q-20 80 4 90" fill="none" stroke="#a06a4a" strokeWidth={7} />
    {pale < 0.5 ? <path d="M-50 150 Q0 160 50 150" fill="none" stroke="#9a4a3a" strokeWidth={9} strokeLinecap="round" /> : <ellipse cx={0} cy={158} rx={30} ry={lerp(10, 34, (pale - 0.5) * 2)} fill="#5a2020" />}
  </g>);
};
