// Kit «desvelo» (21-dic, para el 23-dic: pregunta gancho ¿cuántos días aguantarías sin dormir?).
// Cuarto (noche azul petróleo con lámpara amarilla), Yeison (copete teñido de mono, cejas gruesas, camiseta verde limón; `sleepy` 0→1 baja los párpados,
// `red` pone los ojos rojos, `wob` lo hace cabecear), Reloj (contador digital HORAS DESPIERTO), Copita (copa de aguardiente), Periodico (Randy en 1964 con medio tono),
// Taco (calendario de hojas que pasan 1→11), Rata (rata de laboratorio en su plataformita sobre el agua), Viejo (Randy canoso, acostado, ojos abiertos a las 3:00), Resta (100 − 7…).
import React from 'react';
import {clamp, ease} from './kit';
export const OUT = '#0d1b24';
const F = 'Montserrat';
export const lerp = (a: number, b: number, k: number) => a + (b - a) * clamp(k);
export const rnd = (i: number) => { const x = Math.sin(i * 71.3 + 13.1) * 43758.5453; return x - Math.floor(x); };
const SKIN = '#c08455', SKIN_D = '#9c6640', HAIR = '#f5cf3d', ROOT = '#2a1a10', LIME = '#b9e532';

// ---------- cuarto de noche ----------
export const Cuarto: React.FC<{t: number; lamp?: number; dark?: number}> = ({t, lamp = 1, dark = 0}) => (<g>
  <rect x={-200} y={-200} width={1480} height={2320} fill="#0f3b46" />
  <rect x={-200} y={-200} width={1480} height={2320} fill="#08222b" opacity={0.25 + dark * 0.6} />
  {/* ventana con luna */}
  <g transform="translate(760,420)"><rect x={-170} y={-200} width={340} height={400} rx={16} fill="#15263f" stroke={OUT} strokeWidth={12} /><circle cx={70} cy={-90} r={52} fill="#f4f1d8" /><circle cx={92} cy={-104} r={46} fill="#15263f" />
    {[...Array(9)].map((_, i) => <circle key={i} cx={-140 + rnd(i) * 280} cy={-180 + rnd(i + 9) * 360} r={3 + rnd(i + 3) * 3} fill="#fff" opacity={0.4 + 0.5 * Math.abs(Math.sin(t * 2 + i))} />)}
    <path d="M0 -200 V200 M-170 0 H170" stroke={OUT} strokeWidth={10} /></g>
  {/* lámpara de pared */}
  <g opacity={lamp}><ellipse cx={210} cy={620} rx={420} ry={460} fill="#ffd54a" opacity={0.13 + 0.02 * Math.sin(t * 9)} /><ellipse cx={210} cy={620} rx={210} ry={240} fill="#ffd54a" opacity={0.12} /></g>
  <path d="M150 540 L270 540 L300 650 L120 650 Z" fill={lamp > 0.5 ? '#ffd54a' : '#6b6a3a'} stroke={OUT} strokeWidth={10} strokeLinejoin="round" /><rect x={196} y={650} width={28} height={70} fill={OUT} />
  <rect x={-200} y={1700} width={1480} height={420} fill="#0a2a33" /><path d="M-200 1700 H1280" stroke={OUT} strokeWidth={10} />
</g>);

// ---------- Yeison ----------
// cabeza con el centro de la cara en (x,y); s=1 → cabeza de ~560 px de ancho
const Eye: React.FC<{cx: number; cy: number; sleepy: number; red: number; look: number; id: string; wide?: number}> = ({cx, cy, sleepy, red, look, id, wide = 0}) => {
  const rx = 74 + wide * 10, ry = 58 + wide * 14; const lid = lerp(-ry - 6, ry * 0.95, sleepy);
  return (<g>
    <defs><clipPath id={id}><ellipse cx={cx} cy={cy} rx={rx} ry={ry} /></clipPath></defs>
    <ellipse cx={cx} cy={cy + 52} rx={rx * 0.9} ry={26} fill="#7a4f86" opacity={0.25 + red * 0.5} />
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={red > 0.5 ? '#ffe0da' : '#fff'} />
    <g clipPath={`url(#${id})`}>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#ff4b3e" opacity={red * 0.28} />
      {[...Array(7)].map((_, i) => { const a = (i / 7) * 6.28 + 0.3; const x0 = cx + Math.cos(a) * rx, y0 = cy + Math.sin(a) * ry;
        return <path key={i} d={`M${x0} ${y0} Q${cx + Math.cos(a + 0.3) * rx * 0.6} ${cy + Math.sin(a + 0.3) * ry * 0.6} ${cx + Math.cos(a - 0.2) * rx * 0.35} ${cy + Math.sin(a - 0.2) * ry * 0.35}`} stroke="#e0281e" strokeWidth={4.5} fill="none" opacity={red} />; })}
      <circle cx={cx + look * 26} cy={cy + 4} r={34 - wide * 4} fill="#5a3418" /><circle cx={cx + look * 26} cy={cy + 4} r={17 - wide * 5} fill="#120a06" /><circle cx={cx + look * 26 - 12} cy={cy - 9} r={8} fill="#fff" />
      {/* párpado de arriba */}
      <rect x={cx - rx - 6} y={cy - ry - 40} width={rx * 2 + 12} height={lid + ry + 40} fill={SKIN} /><path d={`M${cx - rx - 6} ${cy + lid} Q${cx} ${cy + lid + 14} ${cx + rx + 6} ${cy + lid}`} stroke={OUT} strokeWidth={8} fill="none" />
    </g>
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={OUT} strokeWidth={9} />
  </g>);
};
export const Yeison: React.FC<{t: number; x: number; y: number; s?: number; sleepy?: number; red?: number; look?: number; wob?: number; mouth?: 'flat' | 'o' | 'yawn' | 'smile' | 'drunk'; body?: boolean; wide?: number; blink?: boolean}> =
  ({t, x, y, s = 1, sleepy = 0, red = 0, look = 0, wob = 0, mouth = 'flat', body = true, wide = 0, blink = true}) => {
  const bl = blink && sleepy < 0.8 ? ((t * 0.37 + 0.13) % 1 < 0.035 ? 1 : 0) : 0;
  const sl = Math.max(sleepy, bl);
  const rot = wob * (Math.sin(t * 1.9) * 7 + Math.sin(t * 3.7) * 3); const nod = wob * Math.max(0, Math.sin(t * 1.3)) * 22;
  const id = `ye${Math.round(x)}${Math.round(y)}${Math.round(s * 100)}`;
  return (<g transform={`translate(${x},${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {body && <g><path d="M-430 760 Q-420 420 -150 360 L150 360 Q420 420 430 760 Z" fill={LIME} stroke={OUT} strokeWidth={12} /><path d="M-120 360 Q0 470 120 360" fill={SKIN} stroke={OUT} strokeWidth={10} />
      <path d="M-300 520 Q-310 640 -290 760 M300 520 Q310 640 290 760" stroke="#8fbf1c" strokeWidth={12} fill="none" /><text x={0} y={640} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={120} fill="#0f3b46" opacity={0.8}>10</text>
      <rect x={-90} y={260} width={180} height={140} fill={SKIN_D} stroke={OUT} strokeWidth={10} /></g>}
    <g transform={`translate(0,${nod}) rotate(${rot} 0 260)`}>
      {/* orejas */}
      <ellipse cx={-282} cy={20} rx={48} ry={70} fill={SKIN} stroke={OUT} strokeWidth={10} /><ellipse cx={282} cy={20} rx={48} ry={70} fill={SKIN} stroke={OUT} strokeWidth={10} />
      {/* cara */}
      <path d="M-270 -120 Q-280 160 -170 260 Q-60 330 0 330 Q60 330 170 260 Q280 160 270 -120 Q260 -300 0 -310 Q-260 -300 -270 -120 Z" fill={SKIN} stroke={OUT} strokeWidth={12} />
      {/* lados rapados (raíz oscura) y copete teñido de mono */}
      <path d="M-268 -110 Q-280 -260 -150 -310 L-120 -200 Q-210 -170 -240 -60 Z" fill={ROOT} /><path d="M268 -110 Q280 -260 150 -310 L120 -200 Q210 -170 240 -60 Z" fill={ROOT} />
      <path d={`M-200 -220 Q-230 -420 -40 -470 Q120 -560 250 -420 Q${300 + Math.sin(t * 2) * 6} -340 210 -240 Q60 -300 -60 -250 Q-140 -220 -200 -220 Z`} fill={HAIR} stroke={OUT} strokeWidth={12} />
      <path d="M-120 -330 Q-20 -440 160 -420 M-60 -280 Q60 -360 200 -330" stroke="#d9a91a" strokeWidth={10} fill="none" /><path d="M-170 -235 Q-120 -300 -40 -265" stroke={ROOT} strokeWidth={14} fill="none" />
      {/* cejas gruesas */}
      <path d={`M-210 ${-112 + sleepy * 12 - wide * 18} Q-130 ${-150 - wide * 26} -50 ${-118 + sleepy * 10 - wide * 10}`} stroke={ROOT} strokeWidth={34} fill="none" />
      <path d={`M210 ${-112 + sleepy * 12 - wide * 18} Q130 ${-150 - wide * 26} 50 ${-118 + sleepy * 10 - wide * 10}`} stroke={ROOT} strokeWidth={34} fill="none" />
      <Eye cx={-128} cy={-30} sleepy={sl} red={red} look={look} id={id + 'a'} wide={wide} /><Eye cx={128} cy={-30} sleepy={sl} red={red} look={look} id={id + 'b'} wide={wide} />
      {/* nariz */}
      <path d="M-10 30 Q-40 110 -50 130 Q-10 152 40 132" fill="none" stroke={OUT} strokeWidth={10} />
      {/* boca */}
      {mouth === 'flat' && <path d="M-80 220 Q0 210 80 222" stroke={OUT} strokeWidth={11} fill="none" />}
      {mouth === 'smile' && <path d="M-90 205 Q0 270 90 205" stroke={OUT} strokeWidth={11} fill="none" />}
      {mouth === 'drunk' && <path d="M-90 220 Q-40 250 10 220 Q50 196 90 236" stroke={OUT} strokeWidth={11} fill="none" />}
      {mouth === 'o' && <ellipse cx={0} cy={226} rx={40} ry={48} fill="#4a1420" stroke={OUT} strokeWidth={10} />}
      {mouth === 'yawn' && <g><ellipse cx={0} cy={232} rx={78} ry={92} fill="#4a1420" stroke={OUT} strokeWidth={11} /><ellipse cx={0} cy={282} rx={44} ry={26} fill="#d0566b" /></g>}
      {/* mejillas sonrojadas cuando "va como con tragos" */}
      <ellipse cx={-180} cy={110} rx={50} ry={26} fill="#ff6b6b" opacity={mouth === 'drunk' ? 0.45 : 0} /><ellipse cx={180} cy={110} rx={50} ry={26} fill="#ff6b6b" opacity={mouth === 'drunk' ? 0.45 : 0} />
    </g>
  </g>);
};

// ---------- reloj digital ----------
export const Reloj: React.FC<{x: number; y: number; s?: number; txt: string; label?: string; col?: string; blinkOn?: boolean}> = ({x, y, s = 1, txt, label = 'HORAS DESPIERTO', col = '#ff4b3e', blinkOn = true}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-330} y={-150} width={660} height={300} rx={40} fill="#1b1f27" stroke={OUT} strokeWidth={14} /><rect x={-300} y={-122} width={600} height={190} rx={22} fill="#0a0c10" />
    <text x={0} y={40} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={170} fill={col} opacity={blinkOn ? 1 : 0.85} style={{filter: `drop-shadow(0 0 18px ${col})`}}>{txt}</text>
    <text x={0} y={120} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={40} fill="#c9d3dc" letterSpacing={4}>{label}</text>
    <rect x={-250} y={150} width={60} height={26} rx={8} fill="#1b1f27" stroke={OUT} strokeWidth={10} /><rect x={190} y={150} width={60} height={26} rx={8} fill="#1b1f27" stroke={OUT} strokeWidth={10} />
  </g>);

// ---------- copita de aguardiente ----------
export const Copita: React.FC<{x: number; y: number; s?: number; rot?: number; full?: number}> = ({x, y, s = 1, rot = 0, full = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`} strokeLinejoin="round">
    <path d={`M-60 ${-150 + (1 - full) * 120} L60 ${-150 + (1 - full) * 120} L46 -10 L-46 -10 Z`} fill="#bfe8ff" opacity={0.85} />
    <path d="M-70 -170 L70 -170 L52 0 L-52 0 Z" fill="#e8f7ff" fillOpacity={0.35} stroke={OUT} strokeWidth={9} /><rect x={-56} y={-6} width={112} height={22} rx={8} fill="#e8f7ff" stroke={OUT} strokeWidth={9} />
    <path d="M-44 -150 L-30 -30" stroke="#fff" strokeWidth={10} opacity={0.8} />
  </g>);

// ---------- recorte de periódico de 1964 con foto de medio tono ----------
export const Periodico: React.FC<{t: number; x: number; y: number; s?: number; rot?: number}> = ({t, x, y, s = 1, rot = -3}) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`} strokeLinejoin="round">
    <defs><pattern id="ht" width={14} height={14} patternUnits="userSpaceOnUse"><circle cx={7} cy={7} r={3.6} fill="#2a2a2a" /></pattern>
      <pattern id="ht2" width={14} height={14} patternUnits="userSpaceOnUse"><circle cx={7} cy={7} r={5.6} fill="#1c1c1c" /></pattern>
      <clipPath id="fotoClip"><rect x={-330} y={-330} width={660} height={560} /></clipPath></defs>
    <path d="M-400 -520 L400 -520 L410 470 L380 500 L340 480 L300 510 L-390 500 Z" fill="#ece3cc" stroke={OUT} strokeWidth={10} />
    <rect x={-360} y={-490} width={720} height={92} fill="#1c1c1c" /><text x={0} y={-418} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={76} fill="#ece3cc">1964</text>
    <g clipPath="url(#fotoClip)">
      <rect x={-330} y={-330} width={660} height={560} fill="#cfc6b0" /><rect x={-330} y={-330} width={660} height={560} fill="url(#ht)" opacity={0.35} />
      {/* muchacho de corte militar */}
      <path d="M-260 230 Q-250 60 -90 30 L90 30 Q250 60 260 230 Z" fill="#9a9384" /><rect x={-260} y={60} width={520} height={200} fill="url(#ht2)" opacity={0.55} />
      <ellipse cx={0} cy={-120} rx={150} ry={180} fill="#d9d0bc" /><ellipse cx={0} cy={-120} rx={150} ry={180} fill="url(#ht)" opacity={0.45} />
      <path d="M-150 -170 Q-150 -310 0 -312 Q150 -310 150 -170 Q140 -240 0 -250 Q-140 -240 -150 -170 Z" fill="#3a3a3a" /><path d="M-150 -170 Q-150 -310 0 -312 Q150 -310 150 -170" fill="url(#ht2)" opacity={0.5} />
      <ellipse cx={-155} cy={-110} rx={24} ry={40} fill="#cfc6b0" /><ellipse cx={155} cy={-110} rx={24} ry={40} fill="#cfc6b0" />
      {[-58, 58].map(ex => <g key={ex}><ellipse cx={ex} cy={-130} rx={26} ry={14} fill="#f0ead8" /><circle cx={ex + Math.sin(t * 0.8) * 3} cy={-130} r={9} fill="#1c1c1c" /><path d={`M${ex - 36} -168 L${ex + 34} -164`} stroke="#3a3a3a" strokeWidth={12} /></g>)}
      <path d="M-8 -110 L-16 -50 L14 -48" stroke="#6a6458" strokeWidth={7} fill="none" /><path d="M-50 0 Q0 18 50 0" stroke="#5a5448" strokeWidth={8} fill="none" />
    </g>
    <rect x={-330} y={-330} width={660} height={560} fill="none" stroke="#1c1c1c" strokeWidth={6} />
    {[0, 1, 2, 3].map(i => <rect key={i} x={-330} y={262 + i * 50} width={i === 3 ? 420 : 660} height={20} rx={6} fill="#8d8674" />)}
  </g>);

// ---------- calendario de hojas que pasan ----------
export const Taco: React.FC<{x: number; y: number; s?: number; n: number; k: number; next?: number}> = ({x, y, s = 1, n, k, next}) => {
  const nx = next ?? n + 1;
  const page = (num: number, extra?: any) => (<g {...extra}><rect x={-200} y={-210} width={400} height={420} rx={22} fill="#fffaf0" stroke={OUT} strokeWidth={11} /><rect x={-200} y={-210} width={400} height={90} rx={22} fill="#ff4b3e" stroke={OUT} strokeWidth={11} />
    <text x={0} y={-146} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={46} fill="#fff">DÍA</text><text x={0} y={120} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={230} fill="#0f3b46">{num}</text></g>);
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    {page(k > 0 ? nx : n)}
    {k > 0 && k < 1 && <g transform={`translate(0,-210) scale(1,${Math.cos(k * Math.PI)}) translate(0,210)`} opacity={1 - k * 0.3}>{page(n)}</g>}
    {[-110, 110].map(cx => <rect key={cx} x={cx - 14} y={-236} width={28} height={60} rx={12} fill="#9aa5ad" stroke={OUT} strokeWidth={8} />)}
  </g>);
};

// ---------- rata de laboratorio en su plataformita sobre el agua ----------
export const Rata: React.FC<{t: number; x: number; y: number; s?: number; sleepy?: number; down?: number}> = ({t, x, y, s = 1, sleepy = 0, down = 0}) => {
  const br = Math.sin(t * 6) * 4 * (1 - down);
  return (<g transform={`translate(${x},${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {/* tanque de agua */}
    <rect x={-420} y={60} width={840} height={360} rx={18} fill="#4fb7d6" opacity={0.55} stroke={OUT} strokeWidth={11} />
    {[0, 1, 2].map(i => <path key={i} d={`M${-380 + i * 260} ${100 + Math.sin(t * 2 + i) * 6} q60 -16 120 0`} stroke="#d8f4ff" strokeWidth={8} fill="none" />)}
    <rect x={-40} y={0} width={80} height={420} fill="#9aa5ad" stroke={OUT} strokeWidth={10} /><ellipse cx={0} cy={0} rx={200} ry={40} fill="#c7d0d6" stroke={OUT} strokeWidth={11} />
    <g transform={`translate(0,${-30 + down * 22}) rotate(${down * 4})`}>
      <path d={`M150 -10 Q300 -20 330 ${-90 + Math.sin(t * 3) * 10 * (1 - down)}`} stroke="#f3a3b2" strokeWidth={14} fill="none" />
      <ellipse cx={30} cy={-60 + br} rx={150} ry={lerp(84, 64, down)} fill="#f4f1ec" stroke={OUT} strokeWidth={11} />
      <ellipse cx={-120} cy={-74 + br + down * 26} rx={74} ry={60} fill="#f4f1ec" stroke={OUT} strokeWidth={11} />
      <ellipse cx={-110} cy={-136 + br + down * 26} rx={34} ry={40} fill="#f3a3b2" stroke={OUT} strokeWidth={9} />
      <circle cx={-190} cy={-70 + br + down * 26} r={12} fill="#f3a3b2" stroke={OUT} strokeWidth={6} />
      <g transform={`translate(-140,${-88 + br + down * 26})`}><ellipse rx={13} ry={lerp(13, 1.5, sleepy)} fill="#c2182b" /></g>
      <path d={`M-196 ${-64 + br + down * 26} l-50 -10 M-196 ${-60 + br + down * 26} l-50 8`} stroke={OUT} strokeWidth={3} />
      {[-60, 60].map(px => <ellipse key={px} cx={px} cy={-6 + down * 4} rx={26} ry={12} fill="#f3a3b2" stroke={OUT} strokeWidth={6} />)}
    </g>
  </g>);
};

// ---------- Randy viejo acostado, ojos abiertos ----------
export const Viejo: React.FC<{t: number; x: number; y: number; s?: number; look?: number}> = ({t, x, y, s = 1, look = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {/* cama */}
    <rect x={-500} y={-40} width={1000} height={200} rx={20} fill="#6d4c3d" stroke={OUT} strokeWidth={12} /><rect x={-520} y={-260} width={70} height={420} rx={16} fill="#6d4c3d" stroke={OUT} strokeWidth={12} />
    <path d="M-440 -140 Q-440 -220 -300 -220 L-160 -210 Q-110 -170 -150 -110 L-440 -100 Z" fill="#f4f1ec" stroke={OUT} strokeWidth={10} />
    <path d="M-200 -110 Q-160 -210 0 -200 L480 -170 Q500 -60 480 -40 L-220 -40 Z" fill="#3e6fa8" stroke={OUT} strokeWidth={12} /><path d="M-60 -190 L-40 -40 M160 -182 L180 -40 M360 -176 L380 -40" stroke="#2f5788" strokeWidth={9} />
    {/* cabeza de perfil, mirando al techo */}
    <ellipse cx={-280} cy={-230} rx={110} ry={92} fill="#d9a77d" stroke={OUT} strokeWidth={11} />
    <path d="M-385 -250 Q-390 -320 -320 -322 Q-350 -296 -360 -250 Z" fill="#e6e6e6" stroke={OUT} strokeWidth={8} /><path d="M-300 -322 Q-240 -330 -200 -300" stroke="#e6e6e6" strokeWidth={22} fill="none" />
    <path d="M-200 -250 Q-170 -262 -176 -232" fill="#d9a77d" stroke={OUT} strokeWidth={9} />
    <ellipse cx={-252} cy={-262} rx={30} ry={22} fill="#fff" stroke={OUT} strokeWidth={7} /><circle cx={-250 + look * 8} cy={-272} r={10} fill="#1c1c1c" />
    <path d="M-290 -296 L-222 -290" stroke="#e6e6e6" strokeWidth={14} />
    <path d="M-300 -238 q20 14 46 4 M-296 -224 q24 12 52 0" stroke="#7a4f86" strokeWidth={5} fill="none" opacity={0.8} />
    <path d="M-230 -190 q16 6 30 -6" stroke={OUT} strokeWidth={7} fill="none" />
    {/* mesita con reloj 3:00 */}
    <g transform="translate(330,-150)"><rect x={-130} y={-10} width={260} height={180} fill="#5a3e30" stroke={OUT} strokeWidth={10} /></g>
  </g>);

// ---------- resta de 7 en 7 que se queda en 65 ----------
export const Resta: React.FC<{t: number; t0: number; x: number; y: number; stop: number}> = ({t, t0, x, y, stop}) => {
  const nums = [100, 93, 86, 79, 72, 65]; const k = Math.floor(clamp((t - t0) / 1.6) * nums.length);
  return (<g transform={`translate(${x},${y})`} fontFamily={F} fontWeight={900}>
    {nums.slice(0, Math.max(1, Math.min(nums.length, k + 1))).map((n, i) => <text key={n} x={0} y={i * 92} textAnchor="middle" fontSize={84} fill={i === 5 ? '#ffd54a' : '#fff'} stroke={OUT} strokeWidth={12} paintOrder="stroke" opacity={1 - Math.max(0, (k - i - 2)) * 0.25}>{i ? `− 7 = ${n}` : n}</text>)}
    {t > stop && <text x={330} y={5 * 92 + 40} textAnchor="middle" fontSize={190} fill="#ff4b3e" stroke={OUT} strokeWidth={16} paintOrder="stroke" transform={`rotate(${Math.sin(t * 5) * 6} 330 ${5 * 92 - 20})`} opacity={ease((t - stop) / 0.2)}>?</text>}
  </g>);
};

// zzz que sube
export const Zzz: React.FC<{t: number; x: number; y: number; a?: number}> = ({t, x, y, a = 1}) => (<g opacity={a} fontFamily={F} fontWeight={900}>{[0, 1, 2].map(i => { const k = (t * 0.6 + i / 3) % 1;
  return <text key={i} x={x + k * 90 + i * 10} y={y - k * 220} fontSize={60 + i * 18} fill="#c9e6ff" stroke={OUT} strokeWidth={8} paintOrder="stroke" opacity={Math.sin(k * Math.PI)}>z</text>; })}</g>);
