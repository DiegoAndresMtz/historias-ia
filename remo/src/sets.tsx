// Escenarios reutilizables (SVG 1080x1920). El piso de los personajes está en FLOOR.
import React from 'react';
import {random} from 'remotion';
export const FLOOR = 1500;
const SV: React.FC<{children: any; style?: any}> = ({children, style}) => (
  <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, ...style}}>{children}</svg>);
const Defs = () => (<defs>
  <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b303b" /><stop offset="1" stopColor="#171a21" /></linearGradient>
  <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a2d34" /><stop offset="1" stopColor="#0d0f13" /></linearGradient>
  <linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#05070d" /><stop offset="1" stopColor="#151b2a" /></linearGradient>
  <radialGradient id="tube"><stop offset="0" stopColor="#e8f0ff" stopOpacity="0.55" /><stop offset="1" stopColor="#e8f0ff" stopOpacity="0" /></radialGradient>
  <radialGradient id="warm"><stop offset="0" stopColor="#fff2c0" stopOpacity="0.6" /><stop offset="1" stopColor="#fff2c0" stopOpacity="0" /></radialGradient>
  <filter id="blur6"><feGaussianBlur stdDeviation="6" /></filter>
  <filter id="blur3"><feGaussianBlur stdDeviation="3" /></filter>
</defs>);
const Tubes: React.FC<{t: number; light: number; y?: number; n?: number}> = ({t, light, y = 250, n = 4}) => (<>{[...Array(n)].map((_, i) => {
  const a = ((Math.floor(t * 7 + i * 5) % 13 === 0) ? 0.25 : 0.85 + 0.15 * Math.sin(t * 50 + i)) * light; const x = 140 + i * (920 / n);
  return (<g key={i}><rect x={x} y={y} width={180} height={18} rx={6} fill={`rgba(240,246,255,${0.3 + 0.7 * a})`} />
    <ellipse cx={x + 90} cy={y + 50} rx={260} ry={220} fill="url(#tube)" opacity={a} /></g>); })}</>);

export const Market: React.FC<{t: number; light?: number; red?: number}> = ({t, light = 1, red = 0}) => {
  const shelf = (side: number) => [...Array(5)].map((_, r) => (<g key={side + 'r' + r}>
    {[...Array(9)].map((_, j) => <rect key={j} x={(side < 0 ? 40 : 760) + j * 34} y={490 + r * 150} width={28} height={70}
      fill={['#b03a2e', '#d4a017', '#2e6f9e', '#2e8b57', '#d9822b', '#7d3c98', '#cfd6d8'][(j + r * 2 + side + 7) % 7]} opacity={0.85} />)}
    <rect x={side < 0 ? 30 : 750} y={560 + r * 150} width={320} height={12} fill="#6b7280" /></g>));
  return (<SV><Defs />
    <rect width="1080" height="1920" fill="url(#wall)" /><rect y="1250" width="1080" height="670" fill="url(#floor)" />
    {[...Array(13)].map((_, i) => <line key={i} x1={i * 90 - 60} y1={1920} x2={540 + (i - 6) * 26} y2={1250} stroke="#33373f" strokeWidth={3} />)}
    <g filter="url(#blur6)">{shelf(-1)}{shelf(1)}</g>
    <rect x="360" y="380" width="360" height="70" rx="8" fill="#b8241c" />
    <text x="540" y="430" fill="#fff" fontFamily="Montserrat" fontWeight={900} fontSize="40" textAnchor="middle">SUPERMERCADO</text>
    <Tubes t={t} light={light} />
    <ellipse cx="540" cy="1520" rx="520" ry="90" fill="#000" opacity={0.35} />
    {red > 0 && <rect width="1080" height="1920" fill="#ff0010" opacity={0.18 * red} />}
    <rect width="1080" height="1920" fill="#000" opacity={0.55 * (1 - light)} />
  </SV>);
};
export const Counter: React.FC<{x: number}> = ({x}) => (<SV>
  <rect x={x} y={FLOOR - 260} width={420} height={260} rx={10} fill="#4b5260" stroke="#0c0c10" strokeWidth={8} />
  <rect x={x} y={FLOOR - 280} width={420} height={30} fill="#6b7280" stroke="#0c0c10" strokeWidth={6} />
  <rect x={x + 290} y={FLOOR - 390} width={100} height={110} fill="#1f232b" stroke="#0c0c10" strokeWidth={6} />
  <rect x={x + 300} y={FLOOR - 380} width={80} height={60} fill="#5ad0ff" /></SV>);
export const Gate: React.FC<{t: number; down: number; shake: number}> = ({t, down, shake}) => {
  const h = 1150 * down, dx = Math.sin(t * 40) * 8 * shake;
  return (<SV style={{transform: `translateX(${dx}px)`}}>
    {[...Array(31)].map((_, i) => <line key={i} x1={i * 36} y1={250} x2={i * 36} y2={250 + h} stroke="#9aa0aa" strokeWidth={7} />)}
    {[...Array(Math.floor(h / 70) + 1)].map((_, j) => <line key={'h' + j} x1={0} y1={250 + j * 70} x2={1080} y2={250 + j * 70} stroke="#b4b9c2" strokeWidth={6} />)}
    <rect x={0} y={250 + h - 20} width={1080} height={26} fill="#c8ccd4" stroke="#0c0c10" strokeWidth={4} /></SV>);
};
export const ColdRoom: React.FC<{t: number; knock: number}> = ({t, knock}) => {
  const dx = Math.sin(t * 50) * 8 * knock;
  return (<SV><Defs /><rect width="1080" height="1920" fill="#1b232d" /><rect y="1320" width="1080" height="600" fill="#12161c" />
    <rect x={250 + dx} y={560} width={580} height={800} rx={14} fill="#aebac3" stroke="#0c0c10" strokeWidth={10} />
    <rect x={285 + dx} y={600} width={510} height={720} rx={8} fill="#9aa7b0" />
    {[0, 1, 2].map(i => <rect key={i} x={300 + dx} y={680 + i * 220} width={480} height={10} fill="#8a96a0" />)}
    <rect x={760 + dx} y={900} width={36} height={150} rx={8} fill="#4a545c" stroke="#0c0c10" strokeWidth={5} />
    <rect x={250} y={470} width={580} height={70} rx={8} fill="#2a6aa0" />
    <text x="540" y="520" fill="#fff" fontFamily="Montserrat" fontWeight={900} fontSize="38" textAnchor="middle">CUARTO FRÍO</text>
    {knock > 0 && <ellipse cx={540} cy={1360} rx={420} ry={60} fill="#9ad0ff" opacity={0.15 * knock} />}
    <Tubes t={t} light={0.8} y={300} n={3} /></SV>);
};
export const Skylight: React.FC<{t: number; crack: number}> = ({t, crack}) => (<SV><Defs />
  <rect width="1080" height="1920" fill="url(#night)" />
  {[0, 1, 2].map(i => <g key={i}><rect x={60 + i * 340} y={380} width={300} height={700} fill="#0d1422" stroke="#2a3446" strokeWidth={10} />
    <rect x={70 + i * 340} y={390} width={280} height={680} fill="#3a5070" opacity={0.28} /></g>)}
  {crack > 0 && [...Array(Math.floor(40 * crack))].map((_, k) => { const x0 = 420 + random('cx' + k) * 260, y0 = 450 + random('cy' + k) * 560, a = random('ca' + k) * 6.28, L = (40 + random('cl' + k) * 170) * crack;
    return <line key={k} x1={x0} y1={y0} x2={x0 + Math.cos(a) * L} y2={y0 + Math.sin(a) * L} stroke="#d8e8ff" strokeWidth={4} />; })}
</SV>);
export const Night: React.FC<{t: number; frame?: boolean}> = ({t, frame}) => frame ? (<SV>
  <rect width="1080" height="200" fill="#0a0c12" /><rect width="70" height="1920" fill="#0a0c12" /><rect x="1010" width="70" height="1920" fill="#0a0c12" />
  <rect y="1700" width="1080" height="220" fill="#0a0c12" /><line x1="540" y1="200" x2="540" y2="1700" stroke="#0a0c12" strokeWidth="26" /></SV>) : (<SV><Defs />
  <rect width="1080" height="1920" fill="url(#night)" />
  {[...Array(6)].map((_, i) => { const h = 500 + ((i * 197) % 400); return (<g key={i}><rect x={i * 190 - 40} y={1300 - h} width={170} height={h} fill="#0b0e16" />
    {[...Array(Math.floor(h / 90))].map((_, k) => (i + k) % 3 === 0 ? <rect key={k} x={i * 190 - 10 + (k % 2) * 70} y={1340 - h + k * 90} width={44} height={40} fill="#f0c060" opacity={0.35} /> : null)}</g>); })}
  <rect y="1300" width="1080" height="620" fill="#171a22" /><rect y="1520" width="1080" height="14" fill="#c8b040" opacity={0.7} />
  {frame && <g><rect width="1080" height="200" fill="#0a0c12" /><rect width="70" height="1920" fill="#0a0c12" /><rect x="1010" width="70" height="1920" fill="#0a0c12" />
    <rect y="1700" width="1080" height="220" fill="#0a0c12" /><line x1="540" y1="200" x2="540" y2="1700" stroke="#0a0c12" strokeWidth="26" /></g>}
</SV>);
export const BackLot: React.FC<{t: number}> = ({t}) => (<SV><Defs />
  <rect width="1080" height="1920" fill="url(#night)" /><rect y="1350" width="1080" height="570" fill="#15181f" />
  <rect x="0" y="560" width="1080" height="40" fill="#3a3f4a" />
  {[...Array(9)].map((_, i) => <g key={i}><rect x={430 + (i % 3) * 200} y={1350 - Math.floor(i / 3) * 190 - 190} width={190} height={180} fill="#2a5a8a" stroke="#0c0c10" strokeWidth={8} />
    {[0, 1, 2].map(k => <line key={k} x1={445 + (i % 3) * 200} y1={1350 - Math.floor(i / 3) * 190 - 150 + k * 50} x2={605 + (i % 3) * 200} y2={1350 - Math.floor(i / 3) * 190 - 150 + k * 50} stroke="#1d4268" strokeWidth={8} />)}</g>)}
  <ellipse cx="200" cy="500" rx="120" ry="120" fill="#d8dcea" opacity={0.85} />
</SV>);
export const Parking: React.FC<{t: number}> = ({t}) => (<SV><Defs />
  <rect width="1080" height="1920" fill="#10131c" /><rect y="1250" width="1080" height="670" fill="#22252e" />
  {[0, 1, 2, 3].map(i => <rect key={i} x={60 + i * 280} y={1250} width={14} height={670} fill="#e6c840" opacity={0.6} />)}
  {[0, 1, 2].map(i => <rect key={'c' + i} x={-40 + i * 400} y={300} width={60} height={950} fill="#1a1d26" />)}
  <Tubes t={t} light={0.55} y={240} n={3} /></SV>);
export const Alley: React.FC<{t: number}> = ({t}) => (<SV><Defs />
  <rect width="1080" height="1920" fill="#07080d" />
  <polygon points="0,0 300,420 300,1350 0,1920" fill="#0d0f15" /><polygon points="1080,0 780,420 780,1350 1080,1920" fill="#0d0f15" />
  <polygon points="300,1350 780,1350 1080,1920 0,1920" fill="#1a1d26" />
  <rect x="330" y="1120" width="110" height="230" fill="#24302a" stroke="#0c0c10" strokeWidth={6} />
  <rect x="640" y="1080" width="120" height="270" fill="#20242c" stroke="#0c0c10" strokeWidth={6} />
  <ellipse cx="540" cy="1400" rx="300" ry="60" fill="#fff2c0" opacity={0.06} /></SV>);
export const Truck: React.FC<{x: number; y: number; s: number; lights?: number}> = ({x, y, s, lights = 1}) => (
  <svg viewBox="-420 -420 840 460" style={{position: 'absolute', left: x - 420 * s, top: y - 420 * s, width: 840 * s, height: 460 * s, overflow: 'visible'}}>
    <rect x={-380} y={-330} width={500} height={290} fill="#4a5a3a" stroke="#0c0c10" strokeWidth={10} />
    <rect x={-380} y={-345} width={500} height={24} fill="#3a4a2c" />
    {[...Array(6)].map((_, k) => <line key={k} x1={-370 + k * 90} y1={-330} x2={-370 + k * 90} y2={-40} stroke="#3e4c30" strokeWidth={8} />)}
    <rect x={120} y={-250} width={220} height={210} fill="#55683f" stroke="#0c0c10" strokeWidth={10} /><rect x={160} y={-230} width={140} height={90} fill="#9ab0c8" />
    {[-250, 230].map(wx => <g key={wx}><circle cx={wx} cy={-30} r={62} fill="#15161a" /><circle cx={wx} cy={-30} r={24} fill="#5a5c62" /></g>)}
    {lights > 0 && <ellipse cx={380} cy={-100} rx={260} ry={160} fill="url(#warm)" opacity={lights} />}
    <defs><radialGradient id="warm"><stop offset="0" stopColor="#fff2c0" stopOpacity="0.6" /><stop offset="1" stopColor="#fff2c0" stopOpacity="0" /></radialGradient></defs>
  </svg>);
export const Moto: React.FC<{x: number; y: number; s: number; light?: number; rot?: number}> = ({x, y, s, light = 0, rot = 0}) => (
  <svg viewBox="-200 -220 400 240" style={{position: 'absolute', left: x - 200 * s, top: y - 220 * s, width: 400 * s, height: 240 * s, overflow: 'visible',
    transform: `rotate(${rot}deg)`, transformOrigin: '50% 100%'}}>
    {[-110, 110].map(wx => <g key={wx}><circle cx={wx} cy={-50} r={50} fill="#15161a" /><circle cx={wx} cy={-50} r={18} fill="#6a6c72" /></g>)}
    <path d="M-120 -90 L40 -120 L120 -90 L90 -60 L-90 -60 Z" fill="#c0392b" stroke="#0c0c10" strokeWidth={6} />
    <rect x={-10} y={-160} width={90} height={42} rx={8} fill="#e8702a" stroke="#0c0c10" strokeWidth={5} />
    <line x1={110} y1={-60} x2={90} y2={-170} stroke="#2a2a30" strokeWidth={12} />
    {light > 0 && <ellipse cx={200} cy={-110} rx={160} ry={70} fill="#fff2c0" opacity={0.3 * light} />}
  </svg>);

// ---------- TransMilenio (historia zombi_transmi) ----------
const TM_RED = '#b3131b';
// Edificios y postes que pasan por la ventana (move = velocidad del bus)
const Outside: React.FC<{t: number; sky: string; move: number; y0: number; y1: number}> = ({t, sky, move, y0, y1}) => {
  const c = sky === 'day' ? ['#8fa9c4', '#d9c7a0'] : sky === 'dawn' ? ['#33405e', '#c9875a'] : ['#04060b', '#141a28'];
  const lit = sky === 'day' ? 0 : 1;
  return (<g>
    <defs><linearGradient id={`sk-${sky}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient></defs>
    <rect x={0} y={y0} width={1080} height={y1 - y0} fill={`url(#sk-${sky})`} />
    {[...Array(9)].map((_, i) => { const x = ((i * 190 - t * move * 420) % 1710 + 1710) % 1710 - 300, h = 180 + ((i * 137) % 230);
      return (<g key={i}><rect x={x} y={y1 - h} width={160} height={h} fill={sky === 'day' ? '#6d7684' : '#0b0e16'} />
        {lit ? [...Array(Math.floor(h / 60))].map((_, k) => (i + k) % 2 === 0 ? <rect key={k} x={x + 20 + (k % 2) * 70} y={y1 - h + 20 + k * 60} width={36} height={28} fill="#f0c060" opacity={0.4} /> : null) : null}</g>); })}
    {[...Array(4)].map((_, i) => { const x = ((i * 380 - t * move * 900) % 1520 + 1520) % 1520 - 200;
      return (<g key={'p' + i}><rect x={x} y={y0 + 40} width={14} height={y1 - y0} fill="#1a1d24" />
        {lit ? <circle cx={x + 7} cy={y0 + 50} r={90} fill="url(#warm)" opacity={0.6} /> : null}</g>); })}
  </g>);
};
export const BusInside: React.FC<{t: number; light?: number; red?: number; sky?: string; move?: number}> = ({t, light = 1, red = 0, sky = 'night', move = 0}) => (
  <SV><Defs />
    <rect width="1080" height="1920" fill="#262a33" />
    <Outside t={t} sky={sky} move={move} y0={430} y1={970} />
    {[0, 1, 2].map(i => <rect key={i} x={30 + i * 360} y={430} width={300} height={540} fill="none" stroke="#14161b" strokeWidth={14} rx={10} />)}
    {[0, 1, 2].map(i => <rect key={'w' + i} x={40 + i * 360} y={440} width={140} height={520} fill="#ffffff" opacity={0.05} />)}
    <rect x="0" y="430" width="30" height="540" fill={TM_RED} /><rect x="330" y="430" width="60" height="540" fill={TM_RED} />
    <rect x="690" y="430" width="60" height="540" fill={TM_RED} /><rect x="1050" y="430" width="30" height="540" fill={TM_RED} />
    <rect y="0" width="1080" height="430" fill="#b9bec7" /><rect y="330" width="1080" height="100" fill={TM_RED} />
    <rect y="970" width="1080" height="290" fill={TM_RED} /><rect y="1250" width="1080" height="670" fill="#4d5159" />
    {[...Array(6)].map((_, i) => <path key={'s' + i} d={`M${20 + i * 180} 1270 q0 -190 30 -210 h110 q30 20 30 210 Z`} fill="#2f4f7a" stroke="#0c0c10" strokeWidth={6} />)}
    <rect y="1270" width="1080" height="12" fill="#e6c840" opacity={0.7} />
    {[...Array(40)].map((_, i) => <circle key={'d' + i} cx={(i * 97) % 1080} cy={1320 + ((i * 53) % 560)} r={4} fill="#3b3f47" />)}
    <rect y="300" width="1080" height="16" fill="#cfd4db" stroke="#0c0c10" strokeWidth={3} />
    {[...Array(8)].map((_, i) => <g key={'h' + i}><line x1={70 + i * 135} y1={316} x2={70 + i * 135} y2={380} stroke="#2a2d34" strokeWidth={6} />
      <ellipse cx={70 + i * 135} cy={400} rx={20} ry={24} fill="none" stroke="#e6c840" strokeWidth={8} /></g>)}
    {[110, 970].map(x => <rect key={x} x={x - 11} y={300} width={22} height={1220} fill="#c7ccd3" stroke="#0c0c10" strokeWidth={4} />)}
    <Tubes t={t} light={light} y={120} n={4} />
    {red > 0 && <rect width="1080" height="1920" fill="#ff0010" opacity={0.2 * red} />}
    <rect width="1080" height="1920" fill="#000" opacity={0.6 * (1 - light)} />
  </SV>);
// Afuera de la puerta (estación/troncal de noche)
export const DoorOutside: React.FC<{t: number}> = ({t}) => (<SV><Defs />
  <rect width="1080" height="1920" fill="url(#night)" />
  <Outside t={t} sky="night" move={0} y0={0} y1={1250} />
  <rect y="1250" width="1080" height="670" fill="#1b1e26" /><rect y="1250" width="1080" height="40" fill="#5a5e66" />
  <ellipse cx="800" cy="1300" rx="420" ry="120" fill="#ffb060" opacity={0.08} /></SV>);
// Marco de la puerta de vidrio (se pone ENCIMA de lo que hay afuera). open: 0 cerrada · 1 abierta
export const DoorFrame: React.FC<{t: number; open?: number; light?: number}> = ({t, open = 0, light = 1}) => {
  const L = 220, R = 860, T = 380, B = 1560, m = 540, d = open * 300;
  return (<SV><Defs />
    <path fillRule="evenodd" d={`M0 0H1080V1920H0Z M${L} ${T}H${R}V${B}H${L}Z`} fill="#262a33" />
    <path fillRule="evenodd" d={`M0 0H1080V330H0Z`} fill="#b9bec7" /><rect y="330" width="1080" height="50" fill={TM_RED} />
    <rect x={0} y={380} width={L} height={1180} fill={TM_RED} /><rect x={R} y={380} width={1080 - R} height={1180} fill={TM_RED} />
    <rect y={B} width="1080" height={1920 - B} fill="#4d5159" /><rect y={B} width="1080" height="14" fill="#e6c840" opacity={0.75} />
    {[[L - d, m - d], [m + d, R + d]].map(([a, b], i) => (<g key={i}>
      <rect x={a} y={T} width={b - a} height={B - T} fill="#9ec4e0" opacity={0.13} stroke="#111317" strokeWidth={18} />
      <line x1={a + 40} y1={T + 300} x2={a + 160} y2={T + 120} stroke="#ffffff" strokeWidth={10} opacity={0.12} />
      <line x1={a + 60} y1={T + 520} x2={a + 230} y2={T + 280} stroke="#ffffff" strokeWidth={6} opacity={0.1} />
      <rect x={i === 0 ? b - 40 : a + 22} y={T + 80} width={18} height={150} rx={8} fill="#c7ccd3" stroke="#0c0c10" strokeWidth={4} /></g>))}
    <rect x={L - 30} y={T - 30} width={R - L + 60} height={30} fill="#111317" />
    <rect x={L - 30} y={T - 30} width={30} height={B - T + 30} fill="#111317" /><rect x={R} y={T - 30} width={30} height={B - T + 30} fill="#111317" />
    <Tubes t={t} light={light} y={150} n={3} />
    <rect width="1080" height="1920" fill="#000" opacity={0.6 * (1 - light)} />
  </SV>);
};
// Fuelle de caucho entre los dos vagones. tear 0..1 = hueco rasgado; eyes = ojos rojos del otro lado; broken = roto del todo
export const Fuelle: React.FC<{t: number; tear?: number; eyes?: number; shake?: number; light?: number}> = ({t, tear = 0, eyes = 0, shake = 0, light = 1}) => {
  const dx = Math.sin(t * 47) * 10 * shake, cx = 540, cy = 860;
  return (<SV><Defs />
    <rect width="1080" height="1920" fill="#262a33" /><rect y="0" width="1080" height="300" fill="#b9bec7" />
    <g transform={`translate(${dx},0)`}>
      {[...Array(9)].map((_, k) => <rect key={k} x={cx - 500 + k * 44} y={cy - 620 + k * 52} width={1000 - k * 88} height={1240 - k * 104} rx={90 - k * 6}
        fill={k % 2 ? '#34353c' : '#26272d'} stroke="#111216" strokeWidth={14} />)}
      <rect x={cx - 104} y={cy - 152} width={208} height={304} rx={30} fill="#3a0c10" />
      <rect x={cx - 104} y={cy - 152} width={208} height={304} rx={30} fill="#000" opacity={0.55} />
      {tear > 0 && (<g>
        <circle cx={cx + 60} cy={cy + 40} r={300 * tear} fill="#ff1a1a" opacity={0.12} />
        <path d={[...Array(14)].map((_, i) => { const a = i / 14 * 6.283, r = (150 + 70 * random('tr' + i)) * tear * 1.6;
          return `${i ? 'L' : 'M'}${cx + 60 + Math.cos(a) * r} ${cy + 40 + Math.sin(a) * r * 1.3}`; }).join(' ') + 'Z'} fill="#070203" stroke="#15161a" strokeWidth={10} />
        {[...Array(6)].map((_, i) => { const a = i / 6 * 6.283 + 0.3, r = 230 * tear * 1.5;
          return <path key={i} d={`M${cx + 60 + Math.cos(a) * r} ${cy + 40 + Math.sin(a) * r * 1.3} l${Math.cos(a) * 60} ${Math.sin(a) * 90 + 30}`} stroke="#2c2d33" strokeWidth={22} strokeLinecap="round" />; })}
      </g>)}
      {eyes > 0 && [...Array(6)].map((_, i) => { const ex = cx - 60 + (i % 3) * 70 + 60 * tear, ey = cy - 60 + Math.floor(i / 3) * 120 + 40 * tear, f = 0.6 + 0.4 * Math.sin(t * 9 + i);
        return <g key={'e' + i} opacity={eyes * f}><circle cx={ex} cy={ey} r={9} fill="#ff2a1a" /><circle cx={ex + 26} cy={ey - 2} r={9} fill="#ff2a1a" />
          <circle cx={ex + 13} cy={ey} r={34} fill="#ff0000" opacity={0.18} /></g>; })}
    </g>
    <rect y="1380" width="1080" height="540" fill="#4d5159" />
    <ellipse cx="540" cy="1470" rx="470" ry="90" fill="#7a7f88" stroke="#0c0c10" strokeWidth={8} />
    {[0, 1, 2, 3].map(i => <ellipse key={i} cx="540" cy="1470" rx={400 - i * 90} ry={74 - i * 16} fill="none" stroke="#5f646c" strokeWidth={5} />)}
    <Tubes t={t} light={light} y={150} n={3} />
    <rect width="1080" height="1920" fill="#000" opacity={0.6 * (1 - light)} />
  </SV>);
};
// Brazo gris de zombi que sale de un hueco (apunta hacia la derecha-abajo; reach 0..1)
export const GrayHand: React.FC<{x: number; y: number; s?: number; rot?: number; reach?: number; t: number}> = ({x, y, s = 1, rot = 0, reach = 1, t}) => {
  const tw = Math.sin(t * 19) * 3;
  return (<svg viewBox="-40 -120 520 240" style={{position: 'absolute', left: x - 40 * s, top: y - 120 * s, width: 520 * s, height: 240 * s, overflow: 'visible',
    transform: `rotate(${rot + tw}deg) translateX(${-260 * (1 - reach) * s}px)`, transformOrigin: `${40 * s}px ${120 * s}px`}}>
    <path d="M-40 -34 L300 -40 Q330 -42 340 -30 L420 -60 Q440 -66 444 -50 L380 -14 L470 -30 Q488 -30 486 -14 L392 6 L462 22 Q478 28 470 42 L384 34 L430 70 Q438 86 422 88 L340 44 Q320 50 300 40 L-40 40 Z"
      fill="#7f9479" stroke="#0c0c10" strokeWidth={9} strokeLinejoin="round" />
    <path d="M60 -20 q30 10 60 -4 M140 10 q40 14 80 0 M220 -24 q20 8 40 0" stroke="#4f5f4a" strokeWidth={6} fill="none" />
    <path d="M180 -36 q10 30 -6 70" stroke="#5a0a0a" strokeWidth={8} fill="none" opacity={0.8} />
    <path d="M-40 -34 L100 -38 L100 40 L-40 40 Z" fill="#3e3a44" stroke="#0c0c10" strokeWidth={9} />
  </svg>);
};
export const CandyCart: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <svg viewBox="-160 -300 320 300" style={{position: 'absolute', left: x - 160 * s, top: y - 300 * s, width: 320 * s, height: 300 * s, overflow: 'visible'}}>
    <rect x={-140} y={-230} width={280} height={170} rx={10} fill="#d9822b" stroke="#0c0c10" strokeWidth={8} />
    <rect x={-140} y={-170} width={280} height={14} fill="#a85f1a" />
    {[...Array(10)].map((_, i) => <rect key={i} x={-130 + (i % 5) * 52} y={-290 + Math.floor(i / 5) * 32} width={44} height={28} rx={6}
      fill={['#e0303a', '#f2c230', '#2e8b57', '#5aa0ff', '#e07aa0'][i % 5]} stroke="#0c0c10" strokeWidth={4} />)}
    <line x1={140} y1={-200} x2={190} y2={-280} stroke="#2a2d34" strokeWidth={10} strokeLinecap="round" />
    {[-100, 100].map(wx => <circle key={wx} cx={wx} cy={-30} r={30} fill="#15161a" stroke="#0c0c10" strokeWidth={6} />)}
  </svg>);
export const Bundle: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <svg viewBox="-110 -80 220 160" style={{position: 'absolute', left: x - 110 * s, top: y - 80 * s, width: 220 * s, height: 160 * s, overflow: 'visible'}}>
    <ellipse cx={0} cy={0} rx={100} ry={62} fill="#a9c7e8" stroke="#0c0c10" strokeWidth={7} />
    <path d="M-60 -30 q40 30 100 10 M-70 20 q50 20 120 -6" stroke="#7a9cc4" strokeWidth={6} fill="none" />
    <circle cx={-55} cy={-12} r={30} fill="#e8b898" stroke="#0c0c10" strokeWidth={6} />
    <path d="M-66 -14 q5 4 9 0 M-50 -16 q5 4 9 0" stroke="#0c0c10" strokeWidth={4} fill="none" />
  </svg>);
// Bus articulado rojo visto de lado (va hacia la derecha)
export const BusSide: React.FC<{x: number; y: number; s?: number; lights?: number; rot?: number; col?: string}> = ({x, y, s = 1, lights = 1, rot = 0, col = TM_RED}) => (
  <svg viewBox="-620 -330 1240 340" style={{position: 'absolute', left: x - 620 * s, top: y - 330 * s, width: 1240 * s, height: 340 * s, overflow: 'visible',
    transform: `rotate(${rot}deg)`, transformOrigin: '50% 100%'}}>
    {[[-600, -30], [30, 600]].map(([a, b], i) => (<g key={i}>
      <rect x={a} y={-300} width={b - a} height={250} rx={i ? 40 : 24} fill={col} stroke="#0c0c10" strokeWidth={10} />
      <rect x={a + 20} y={-270} width={b - a - 40} height={100} rx={10} fill="#1d2633" stroke="#0c0c10" strokeWidth={6} />
      {[...Array(5)].map((_, k) => <rect key={k} x={a + 34 + k * ((b - a - 60) / 5)} y={-262} width={(b - a - 60) / 5 - 14} height={84} fill="#f3d98a" opacity={0.28 * lights} />)}
      <rect x={a + (b - a) / 2 - 50} y={-160} width={100} height={110} fill="#8a96a0" stroke="#0c0c10" strokeWidth={6} />
      <rect x={a} y={-90} width={b - a} height={16} fill="#e8e8e8" opacity={0.85} /></g>))}
    {[...Array(6)].map((_, k) => <rect key={'f' + k} x={-30 + k * 10} y={-280} width={8} height={220} fill={k % 2 ? '#26272d' : '#3a3b42'} />)}
    <rect x={560} y={-280} width={40} height={140} fill="#9ab0c8" stroke="#0c0c10" strokeWidth={6} />
    {[-480, -150, 170, 480].map(wx => <g key={wx}><circle cx={wx} cy={-40} r={48} fill="#15161a" /><circle cx={wx} cy={-40} r={18} fill="#5a5c62" /></g>)}
    {lights > 0 && <ellipse cx={760} cy={-90} rx={220} ry={80} fill="#fff2c0" opacity={0.3 * lights} />}
  </svg>);
// Troncal de noche (move = velocidad: las rayas y los edificios corren a la izquierda)
export const Road: React.FC<{t: number; move?: number}> = ({t, move = 0}) => (<SV><Defs />
  <rect width="1080" height="1920" fill="url(#night)" />
  <Outside t={t} sky="night" move={move * 0.4} y0={300} y1={1250} />
  <rect y="1250" width="1080" height="80" fill="#4a4e57" stroke="#0c0c10" strokeWidth={6} />
  <rect y="1330" width="1080" height="590" fill="#1c1f27" />
  {[...Array(8)].map((_, i) => { const x = ((i * 260 - t * move * 1400) % 2080 + 2080) % 2080 - 300; return <rect key={i} x={x} y={1640} width={150} height={18} fill="#e8e8e8" opacity={0.6} />; })}
</SV>);
// Portal de llegada (techo de estación, reflectores del ejército)
export const Portal: React.FC<{t: number}> = ({t}) => (<SV><Defs />
  <rect width="1080" height="1920" fill="url(#night)" />
  <path d="M-40 640 L1120 560 L1120 640 L-40 720 Z" fill="#20242e" stroke="#0c0c10" strokeWidth={8} />
  {[80, 400, 720, 1000].map(x => <rect key={x} x={x} y={620} width={34} height={700} fill="#1a1d24" />)}
  {[[160, 360], [920, 330]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={30 + 4 * Math.sin(t * 5 + i)} fill="#fffbe8" />
    <circle cx={x} cy={y} r={260} fill="#fff6d0" opacity={0.12} /></g>)}
  <polygon points="160,360 -100,1500 500,1500" fill="#fff6d0" opacity={0.06} /><polygon points="920,330 600,1500 1180,1500" fill="#fff6d0" opacity={0.06} />
  <rect y="1300" width="1080" height="620" fill="#1c1f27" />
</SV>);
// Reja (barrotes) para poner delante de los personajes
export const Reja: React.FC<{y0?: number; y1?: number; dx?: number; bent?: number}> = ({y0 = 820, y1 = 1560, dx = 0, bent = 0}) => (<SV>
  {[...Array(19)].map((_, i) => { const x = 20 + i * 58 + dx, b = bent * Math.max(0, 1 - Math.abs(i - 9) / 5) * 120;
    return <path key={i} d={`M${x} ${y0} Q${x + b * 0.5} ${(y0 + y1) / 2} ${x} ${y1}`} stroke="#8d939c" strokeWidth={12} fill="none" />; })}
  {[y0 + 20, y1 - 60].map(y => <rect key={y} x={0} y={y} width={1080} height={16} fill="#a3a9b2" stroke="#0c0c10" strokeWidth={3} />)}
</SV>);

// ---------- Metrocable de Medellín (historia zombi_metrocable) ----------
const SKY: Record<string, [string, string]> = {day: ['#7fa6cf', '#d8d2b8'], dusk: ['#2a2f55', '#d0784a'], night: ['#03050a', '#121a2c'], dawn: ['#33405e', '#d08c5c']};
// Ladera de la comuna: casitas de ladrillo amontonadas en la montaña (vista desde arriba/lejos). top = altura de la cresta
export const Ladera: React.FC<{t: number; sky?: string; top?: number; lights?: number; n?: number; s?: number}> = ({t, sky = 'night', top = 700, lights = 1, n = 170, s = 1}) => {
  const day = sky === 'day', c = SKY[sky] || SKY.night;
  const ridge = (x: number) => top + 120 * Math.sin(x / 260 + 1) + 0.18 * x;
  const brick = day ? ['#b5583a', '#a04a30', '#c46a48', '#8e3e28', '#d18a62'] : ['#4a2a22', '#3e231c', '#55322a', '#342019', '#5e3b30'];
  return (<g>
    <defs><linearGradient id={`ls-${sky}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient></defs>
    <rect width="1080" height="1920" fill={`url(#ls-${sky})`} />
    <path d={`M0 ${top - 220} Q300 ${top - 380} 620 ${top - 260} T1080 ${top - 320} V1920 H0 Z`} fill={day ? '#5f7a6a' : '#0c121a'} />
    <path d={`M0 ${ridge(0)} ${[...Array(28)].map((_, i) => `L${i * 40} ${ridge(i * 40)}`).join(' ')} L1080 ${ridge(1080)} V1920 H0 Z`} fill={day ? '#6f5a48' : '#151216'} />
    {[...Array(n)].map((_, i) => { const x = random('hx' + i) * 1120 - 40, y0 = ridge(x) + 10, y = y0 + Math.pow(random('hy' + i), 0.8) * (1920 - y0);
      const k = 0.5 + (y - top) / 1400, w = (60 + random('hw' + i) * 70) * k * s, h = (50 + random('hh' + i) * 60) * k * s, col = brick[i % 5];
      const lit = !day && random('hl' + i) < 0.55 * lights;
      return (<g key={i}><rect x={x} y={y - h} width={w} height={h} fill={col} stroke="#0c0c10" strokeWidth={2 * k} />
        <rect x={x - 3} y={y - h - 6 * k} width={w + 6} height={8 * k} fill={day ? '#8a8f96' : '#2a2c32'} />
        <rect x={x + w * 0.2} y={y - h * 0.7} width={w * 0.22} height={h * 0.28} fill={lit ? '#f4c862' : (day ? '#3a3f4a' : '#12141a')} opacity={lit ? 0.85 : 1} />
        <rect x={x + w * 0.58} y={y - h * 0.7} width={w * 0.22} height={h * 0.28} fill={lit && i % 3 ? '#f4c862' : (day ? '#3a3f4a' : '#12141a')} opacity={0.85} /></g>); })}
    {!day && <rect width="1080" height="1920" fill="#000" opacity={0.15} />}
  </g>);
};
// Cable de acero (dos hilos) de (x0,y0) a (x1,y1)
export const CableLine: React.FC<{x0: number; y0: number; x1: number; y1: number}> = ({x0, y0, x1, y1}) => (<SV>
  <line x1={x0} y1={y0} x2={x1} y2={y1} stroke="#0d0e12" strokeWidth={9} /><line x1={x0} y1={y0 + 26} x2={x1} y2={y1 + 26} stroke="#0d0e12" strokeWidth={6} opacity={0.8} /></SV>);
// Torre del cable (cercha de acero)
export const Pylon: React.FC<{x: number; y: number; h: number}> = ({x, y, h}) => (<SV>
  <path d={`M${x - h * 0.08} ${y} L${x - 14} ${y - h} L${x + 14} ${y - h} L${x + h * 0.08} ${y} Z`} fill="none" stroke="#1a1c22" strokeWidth={10} />
  {[...Array(7)].map((_, i) => { const a = y - (h / 7) * i, b = y - (h / 7) * (i + 1), wa = h * 0.08 * (1 - i / 7) + 14 * i / 7, wb = h * 0.08 * (1 - (i + 1) / 7) + 14 * (i + 1) / 7;
    return <path key={i} d={`M${x - wa} ${a} L${x + wb} ${b} M${x + wa} ${a} L${x - wb} ${b}`} stroke="#1a1c22" strokeWidth={5} />; })}
  <rect x={x - 90} y={y - h - 20} width={180} height={22} fill="#1a1c22" /></SV>);
// Cabina vista desde afuera. (x,y) = punto donde la pinza agarra el cable. sway en grados; light = luz interior; ghosts = siluetas en las ventanas
export const Cabin: React.FC<{x: number; y: number; s?: number; sway?: number; light?: number; ghosts?: number; zombieWin?: number}> = ({x, y, s = 1, sway = 0, light = 1, ghosts = 0, zombieWin = 0}) => (
  <svg viewBox="-220 -20 440 600" style={{position: 'absolute', left: x - 220 * s, top: y - 20 * s, width: 440 * s, height: 600 * s, overflow: 'visible',
    transform: `rotate(${sway}deg)`, transformOrigin: `${220 * s}px ${20 * s}px`}}>
    <rect x={-40} y={-14} width={80} height={36} rx={10} fill="#2a2c32" stroke="#0c0c10" strokeWidth={6} />
    <path d="M0 20 L0 150 Q0 170 -20 180" stroke="#3a3d45" strokeWidth={22} fill="none" />
    <rect x={-170} y={170} width={340} height={330} rx={40} fill="#dfe3e8" stroke="#0c0c10" strokeWidth={10} />
    <rect x={-170} y={170} width={340} height={40} rx={20} fill="#2f7a4a" stroke="#0c0c10" strokeWidth={6} />
    <rect x={-150} y={225} width={300} height={170} rx={18} fill={light > 0.3 ? '#3a3622' : '#11141b'} stroke="#0c0c10" strokeWidth={7} />
    {light > 0.3 && <rect x={-150} y={225} width={300} height={170} rx={18} fill="#f3d98a" opacity={0.35 * light} />}
    <line x1={0} y1={225} x2={0} y2={395} stroke="#0c0c10" strokeWidth={8} />
    {ghosts > 0 && [-95, -35, 45, 100].map((gx, i) => <g key={i} opacity={ghosts}><circle cx={gx} cy={300} r={22} fill="#0c0c10" /><rect x={gx - 26} y={318} width={52} height={80} rx={20} fill="#0c0c10" /></g>)}
    {zombieWin > 0 && <g opacity={zombieWin}><circle cx={-60} cy={300} r={34} fill="#7f9479" stroke="#0c0c10" strokeWidth={5} />
      <circle cx={-72} cy={296} r={8} fill="#ff2a1a" /><circle cx={-48} cy={296} r={8} fill="#ff2a1a" /><rect x={-100} y={330} width={80} height={70} fill="#d9a521" /></g>}
    <rect x={-170} y={410} width={340} height={14} fill="#2f7a4a" />
    <rect x={-160} y={480} width={320} height={20} rx={10} fill="#9aa0aa" />
  </svg>);
// Interior de la cabina: ventanal con la ladera; sway = la vista se mece; light 0..1; red 0..1
export const CabinInside: React.FC<{t: number; sky?: string; sway?: number; light?: number; red?: number; lights?: number}> = ({t, sky = 'day', sway = 0, light = 1, red = 0, lights = 1}) => (
  <SV><Defs />
    <clipPath id="cwin"><rect x={40} y={360} width={1000} height={700} rx={40} /></clipPath>
    <rect width="1080" height="1920" fill="#2c313c" />
    <g clipPath="url(#cwin)"><g transform={`rotate(${sway} 540 0) translate(0 ${-200 + 8 * sway})`}><Ladera t={t} sky={sky} top={760} lights={lights} n={130} /></g></g>
    <rect x={40} y={360} width={1000} height={700} rx={40} fill="none" stroke="#14161b" strokeWidth={22} />
    {[370, 710].map(x => <rect key={x} x={x - 12} y={360} width={24} height={700} fill="#14161b" />)}
    <rect x={40} y={370} width={300} height={680} fill="#ffffff" opacity={0.04} />
    <rect y="0" width="1080" height="340" fill="#c9ced6" /><rect y="300" width="1080" height="60" fill="#2f7a4a" />
    <rect y="1060" width="1080" height="200" fill="#d7dbe1" />
    <rect x={20} y={1150} width={1040} height={110} rx={20} fill="#2f4f7a" stroke="#0c0c10" strokeWidth={7} />
    <rect y="1260" width="1080" height="660" fill="#50555e" />
    {[...Array(40)].map((_, i) => <circle key={'d' + i} cx={(i * 97) % 1080} cy={1320 + ((i * 53) % 560)} r={4} fill="#3b3f47" />)}
    <rect x={480} y={0} width={120} height={60} fill="#9aa0aa" />
    <Tubes t={t} light={light} y={150} n={3} />
    {red > 0 && <rect width="1080" height="1920" fill="#ff0010" opacity={0.2 * red} />}
    <rect width="1080" height="1920" fill="#000" opacity={0.62 * (1 - light)} />
  </SV>);
// Lo que se ve por la puerta abierta: el vacío y el barrio muy abajo
export const VoidOutside: React.FC<{t: number; sky?: string; lights?: number}> = ({t, sky = 'day', lights = 1}) => (<SV><Defs />
  <Ladera t={t} sky={sky} top={1050} lights={lights} n={200} s={0.6} />
  <line x1={-50} y1={300} x2={1130} y2={210} stroke="#0d0e12" strokeWidth={8} /><line x1={-50} y1={326} x2={1130} y2={236} stroke="#0d0e12" strokeWidth={5} opacity={0.8} /></SV>);
// Marco de la puerta de la cabina (va encima). open 0..1
export const CabinDoorFrame: React.FC<{t: number; open?: number; light?: number}> = ({t, open = 0, light = 1}) => {
  const L = 250, R = 830, T = 360, B = 1500, m = 540, d = open * 290;
  return (<SV><Defs />
    <path fillRule="evenodd" d={`M0 0H1080V1920H0Z M${L} ${T}H${R}V${B}H${L}Z`} fill="#2c313c" />
    <rect width="1080" height="300" fill="#c9ced6" /><rect y="300" width="1080" height="60" fill="#2f7a4a" />
    <rect y={B} width="1080" height={1920 - B} fill="#50555e" /><rect y={B} width="1080" height="14" fill="#e6c840" opacity={0.75} />
    <rect x={0} y={360} width={L} height={1140} fill="#d7dbe1" /><rect x={R} y={360} width={1080 - R} height={1140} fill="#d7dbe1" />
    {[[L - d, m - d], [m + d, R + d]].map(([a, b], i) => (<g key={i}>
      <rect x={a} y={T} width={b - a} height={B - T} fill="#9ec4e0" opacity={0.14} stroke="#14161b" strokeWidth={18} />
      <line x1={a + 40} y1={T + 300} x2={a + 160} y2={T + 120} stroke="#ffffff" strokeWidth={10} opacity={0.12} /></g>))}
    <rect x={0} y={360} width={L} height={1140} fill="#d7dbe1" /><rect x={R} y={360} width={1080 - R} height={1140} fill="#d7dbe1" />
    <rect x={L - 24} y={T - 24} width={R - L + 48} height={24} fill="#14161b" />
    <rect x={L - 24} y={T - 24} width={24} height={B - T + 24} fill="#14161b" /><rect x={R} y={T - 24} width={24} height={B - T + 24} fill="#14161b" />
    <Tubes t={t} light={light} y={130} n={3} />
    <rect width="1080" height="1920" fill="#000" opacity={0.6 * (1 - light)} />
  </SV>);
};
// Calle del barrio (escaleras y fachadas de ladrillo) con el cable pasando por encima
export const Barrio: React.FC<{t: number; sky?: string; cabinX?: number}> = ({t, sky = 'dusk', cabinX = 700}) => { const c = SKY[sky] || SKY.night;
  return (<SV><Defs />
    <defs><linearGradient id={`bs-${sky}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient></defs>
    <rect width="1080" height="1920" fill={`url(#bs-${sky})`} />
    <line x1={-50} y1={330} x2={1130} y2={210} stroke="#0d0e12" strokeWidth={6} />
    <g transform={`translate(${cabinX} ${330 - (cabinX + 50) * 120 / 1180}) scale(0.32)`}>
      <rect x={-40} y={-14} width={80} height={36} rx={10} fill="#2a2c32" /><rect x={-11} y={20} width={22} height={150} fill="#3a3d45" />
      <rect x={-170} y={170} width={340} height={330} rx={40} fill="#cfd4da" stroke="#0c0c10" strokeWidth={14} /><rect x={-150} y={225} width={300} height={170} rx={18} fill="#11141b" /></g>
    {[[0, 380], [700, 380]].map(([x0, w], s) => [...Array(4)].map((_, k) => { const y = 620 + k * 170, x = s ? x0 + k * 10 : x0 - k * 10;
      return (<g key={s + '-' + k}><rect x={x} y={y} width={w} height={180} fill={['#a04a30', '#b5583a', '#8e3e28', '#c46a48'][(k + s) % 4]} stroke="#0c0c10" strokeWidth={6} />
        {[0, 1, 2].map(j => <rect key={j} x={x + 40 + j * 110} y={y + 50} width={60} height={70} fill={(j + k + s) % 2 ? '#f4c862' : '#14161b'} opacity={0.85} stroke="#0c0c10" strokeWidth={4} />)}
        {[...Array(8)].map((_, j) => <line key={'l' + j} x1={x} y1={y + 20 + j * 20} x2={x + w} y2={y + 20 + j * 20} stroke="#0c0c10" strokeWidth={1.5} opacity={0.35} />)}</g>); }))}
    <path d="M380 1260 L700 1260 L1080 1920 L0 1920 Z" fill="#3a3a40" />
    {[...Array(9)].map((_, i) => { const y = 1280 + i * 70, k = (y - 1260) / 660; return <line key={i} x1={380 - 380 * k} y1={y} x2={700 + 380 * k} y2={y} stroke="#24242a" strokeWidth={8} />; })}
    <rect y="1250" width="1080" height="16" fill="#5a5e66" />
  </SV>); };
// Estación del Metrocable (techo inclinado, rueda grande, andén con borde amarillo)
export const Estacion: React.FC<{t: number; sky?: string; light?: number; wheel?: number}> = ({t, sky = 'dawn', light = 1, wheel = 0}) => { const c = SKY[sky] || SKY.night;
  return (<SV><Defs />
    <defs><linearGradient id={`es-${sky}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient></defs>
    <rect width="1080" height="1920" fill={`url(#es-${sky})`} />
    <path d="M-40 520 L1120 380 L1120 470 L-40 620 Z" fill="#3a3f4a" stroke="#0c0c10" strokeWidth={8} />
    <g transform={`rotate(${wheel * 120} 540 640)`}><circle cx={540} cy={640} r={260} fill="none" stroke="#1d2027" strokeWidth={28} />
      {[0, 1, 2, 3, 4, 5].map(i => <line key={i} x1={540} y1={640} x2={540 + 260 * Math.cos(i * 1.047)} y2={640 + 260 * Math.sin(i * 1.047)} stroke="#1d2027" strokeWidth={12} />)}</g>
    {[60, 330, 750, 1010].map(x => <rect key={x} x={x - 18} y={540} width={36} height={720} fill="#2a2e36" stroke="#0c0c10" strokeWidth={5} />)}
    <rect x={0} y={1000} width={1080} height={260} fill="#2f7a4a" opacity={0.85} />
    <rect y="1250" width="1080" height="670" fill="#5c6069" /><rect y="1250" width="1080" height="22" fill="#e6c840" />
    <Tubes t={t} light={light} y={740} n={3} />
    <rect width="1080" height="1920" fill="#000" opacity={0.55 * (1 - light)} />
  </SV>); };

// ---------- Centro comercial en diciembre (historia zombi_centrocomercial) ----------
const XMAS = ['#ff3b3b', '#ffd23a', '#3bd16f', '#4aa8ff', '#ff7ad9'];
// Guirnalda de bombillos de colores entre (x0,y0) y (x1,y1). off 0..1 = fracción apagada (de izquierda a derecha)
export const Garland: React.FC<{t: number; x0: number; y0: number; x1: number; y1: number; sag?: number; n?: number; off?: number; light?: number}> = ({t, x0, y0, x1, y1, sag = 60, n = 16, off = 0, light = 1}) => {
  const P = (u: number) => [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u + sag * 4 * u * (1 - u)];
  return (<g><path d={`M${x0} ${y0} Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + sag * 2} ${x1} ${y1}`} stroke="#14120f" strokeWidth={4} fill="none" />
    {[...Array(n)].map((_, i) => { const u = (i + 0.5) / n, [x, y] = P(u); const on = u >= off ? 1 : 0; const tw = 0.7 + 0.3 * Math.sin(t * 4 + i * 1.7);
      const c = XMAS[i % 5];
      return (<g key={i}><circle cx={x} cy={y + 12} r={26} fill={c} opacity={0.32 * on * tw * light} /><ellipse cx={x} cy={y + 10} rx={8} ry={11} fill={on ? c : '#2a2a2e'} opacity={on ? 0.6 + 0.4 * tw * light : 1} />
        <rect x={x - 4} y={y - 4} width={8} height={7} fill="#3a3a3a" /></g>); })}</g>);
};
// Árbol de Navidad (base en x,y; h = alto). fall 0..1 = se cae hacia la derecha
export const XmasTree: React.FC<{t: number; x: number; y: number; h?: number; fall?: number; light?: number}> = ({t, x, y, h = 900, fall = 0, light = 1}) => {
  const w = h * 0.62;
  return (<g transform={`rotate(${78 * fall * fall} ${x} ${y})`}>
    <rect x={x - h * 0.05} y={y - h * 0.12} width={h * 0.1} height={h * 0.12} fill="#5a3a22" stroke="#0c0c10" strokeWidth={6} />
    {[0, 1, 2].map(k => { const top = y - h * (0.42 + k * 0.27) - h * 0.15, bot = y - h * 0.1 - k * h * 0.27, ww = w * (1 - k * 0.24) / 2;
      return <path key={k} d={`M${x} ${top} L${x + ww} ${bot} Q${x} ${bot + 30} ${x - ww} ${bot} Z`} fill={['#1d5a34', '#227040', '#2a8048'][k]} stroke="#0c0c10" strokeWidth={7} />; })}
    {[...Array(26)].map((_, i) => { const v = random('tv' + i), u = random('tu' + i) - 0.5, yy = y - h * 0.12 - v * h * 0.75, ww = w * 0.45 * (1 - v * 0.85);
      const c = XMAS[i % 5], tw = 0.6 + 0.4 * Math.sin(t * 5 + i * 2.1);
      return (<g key={i}><circle cx={x + u * 2 * ww} cy={yy} r={h * 0.04} fill={c} opacity={0.3 * tw * light} /><circle cx={x + u * 2 * ww} cy={yy} r={h * 0.016} fill={c} /></g>); })}
    <path d={`M${x} ${y - h * 1.02} l${h * 0.03} ${h * 0.06} l${h * 0.065} ${h * 0.005} l${-h * 0.05} ${h * 0.04} l${h * 0.02} ${h * 0.065} l${-h * 0.065} ${-h * 0.04} l${-h * 0.065} ${h * 0.04} l${h * 0.02} ${-h * 0.065} l${-h * 0.05} ${-h * 0.04} l${h * 0.065} ${-h * 0.005} Z`}
      fill="#ffd23a" stroke="#0c0c10" strokeWidth={5} />
    {[[-0.28, '#c8202a'], [0.18, '#4aa8ff'], [0.34, '#3bd16f'], [-0.08, '#ffd23a']].map(([dx, c], i) => (<g key={'g' + i}>
      <rect x={x + (dx as number) * h - h * 0.06} y={y - h * (0.1 + (i % 2) * 0.02)} width={h * 0.12} height={h * (0.1 + (i % 2) * 0.02)} fill={c as string} stroke="#0c0c10" strokeWidth={5} />
      <rect x={x + (dx as number) * h - h * 0.01} y={y - h * (0.1 + (i % 2) * 0.02)} width={h * 0.02} height={h * (0.1 + (i % 2) * 0.02)} fill="#f4f1ea" /></g>))}
  </g>);
};
// Atrio del centro comercial: dos pisos de vitrinas, guirnaldas, piso brillante. tree = x del árbol (o -1); esc = escalera eléctrica
export const ESC = (u: number): [number, number] => [150 + 700 * u, 1560 - 770 * u];   // punto sobre la escalera (u 0..1)
export const Mall: React.FC<{t: number; light?: number; red?: number; tree?: number; fall?: number; esc?: boolean; off?: number}> = ({t, light = 1, red = 0, tree = -1, fall = 0, esc = false, off = 0}) => {
  const win = ['#ffcf7a', '#9ad8ff', '#ff9ab8', '#b8ffa0', '#ffe08a', '#c9a8ff'];
  const shop = (x: number, y: number, w: number, h: number, i: number) => (<g key={'s' + x + y}>
    <rect x={x} y={y} width={w} height={h} fill="#141118" stroke="#0c0c10" strokeWidth={6} />
    <rect x={x + 14} y={y + 64} width={w - 28} height={h - 78} fill={win[i % 6]} opacity={0.12 + 0.3 * light} />
    <rect x={x} y={y} width={w} height={50} fill={['#7a1f2a', '#1f4a7a', '#2a6a3a', '#6a3a7a', '#8a5a1a', '#1f6a6a'][i % 6]} stroke="#0c0c10" strokeWidth={5} />
    {[...Array(4)].map((_, k) => <rect key={k} x={x + 30 + k * (w - 60) / 4} y={y + h - 80 - (k % 2) * 50} width={(w - 60) / 4 - 16} height={60 + (k % 2) * 50} fill={XMAS[(i + k) % 5]} opacity={0.35 + 0.3 * light} stroke="#0c0c10" strokeWidth={3} />)}
    <line x1={x + w / 2} y1={y + 64} x2={x + w / 2} y2={y + h} stroke="#0c0c10" strokeWidth={5} /></g>);
  return (<SV><Defs />
    <defs><linearGradient id="mallw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2e2634" /><stop offset="1" stopColor="#1a151e" /></linearGradient>
      <linearGradient id="mallf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a5058" /><stop offset="1" stopColor="#1e1a20" /></linearGradient></defs>
    <rect width="1080" height="1920" fill="url(#mallw)" />
    <rect x="0" y="0" width="1080" height="150" fill="#3a3540" /><rect x="0" y="150" width="1080" height="14" fill="#4a4552" />
    {[0, 1, 2, 3].map(i => shop(-40 + i * 290, 330, 270, 380, i))}
    <rect x="0" y="710" width="1080" height="80" fill="#3c3644" stroke="#0c0c10" strokeWidth={6} />
    <rect x="0" y="640" width="1080" height="70" fill="#a8d0e0" opacity={0.18} />
    {[...Array(12)].map((_, i) => <rect key={'r' + i} x={i * 96} y={640} width={6} height={70} fill="#8a8f99" />)}
    <rect x="0" y="632" width="1080" height="10" fill="#c8ccd4" />
    {[0, 1, 2].map(i => shop(30 + i * 350, 830, 320, 430, i + 4))}
    {[0, 1, 2, 3].map(i => <rect key={'c' + i} x={-20 + i * 360} y={160} width={40} height={1100} fill="#3a3540" stroke="#0c0c10" strokeWidth={4} />)}
    <rect y="1260" width="1080" height="660" fill="url(#mallf)" />
    {[...Array(13)].map((_, i) => <line key={'f' + i} x1={i * 90 - 60} y1={1920} x2={540 + (i - 6) * 40} y2={1260} stroke="#2a252c" strokeWidth={3} />)}
    {[1330, 1440, 1600, 1800].map(y => <line key={y} x1={0} y1={y} x2={1080} y2={y} stroke="#2a252c" strokeWidth={3} />)}
    <Garland t={t} x0={-20} y0={180} x1={540} y1={200} sag={50} n={14} off={off} light={light} />
    <Garland t={t} x0={540} y0={200} x1={1100} y1={180} sag={50} n={14} off={off} light={light} />
    <Garland t={t} x0={-20} y0={790} x1={1100} y1={790} sag={45} n={26} off={off} light={light} />
    {tree >= 0 && <XmasTree t={t} x={tree} y={1500} h={980} fall={fall} light={light} />}
    {esc && <g>
      <polygon points="40,1600 260,1600 960,830 760,830" fill="#2c2a32" stroke="#0c0c10" strokeWidth={8} />
      {[...Array(18)].map((_, i) => { const u = i / 17, [a, b] = [40 + 720 * u, 1600 - 770 * u]; return <line key={i} x1={a} y1={b} x2={a + 220} y2={b} stroke="#55525c" strokeWidth={5} />; })}
      <polygon points="0,1560 60,1560 760,790 700,790" fill="#9ad0e8" opacity={0.25} stroke="#c8ccd4" strokeWidth={4} />
      <path d="M0 1520 L700 760" stroke="#0e0e12" strokeWidth={18} strokeLinecap="round" />
      <polygon points="280,1640 330,1640 1030,870 980,870" fill="#9ad0e8" opacity={0.2} stroke="#c8ccd4" strokeWidth={4} />
      <path d="M290 1610 L990 840" stroke="#0e0e12" strokeWidth={18} strokeLinecap="round" /></g>}
    <ellipse cx="540" cy="1540" rx="520" ry="80" fill="#000" opacity={0.3} />
    {red > 0 && <rect width="1080" height="1920" fill="#ff0010" opacity={0.18 * red} />}
    <rect width="1080" height="1920" fill="#000" opacity={0.6 * (1 - light)} />
  </SV>);
};
// Silla de Papá Noel con regalos (x = centro, y = piso)
export const SantaThrone: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <svg viewBox="-300 -760 600 780" style={{position: 'absolute', left: x - 300 * s, top: y - 760 * s, width: 600 * s, height: 780 * s, overflow: 'visible'}}>
    <path d="M-220 -330 L-220 -640 Q0 -800 220 -640 L220 -330 Z" fill="#a0141c" stroke="#0c0c10" strokeWidth={10} />
    <path d="M-190 -350 L-190 -620 Q0 -750 190 -620 L190 -350 Z" fill="none" stroke="#e8b830" strokeWidth={10} />
    <rect x={-260} y={-340} width={520} height={110} rx={20} fill="#b81a22" stroke="#0c0c10" strokeWidth={10} />
    <rect x={-280} y={-460} width={70} height={340} rx={20} fill="#b81a22" stroke="#0c0c10" strokeWidth={10} />
    <rect x={210} y={-460} width={70} height={340} rx={20} fill="#b81a22" stroke="#0c0c10" strokeWidth={10} />
    <rect x={-240} y={-230} width={30} height={230} fill="#e8b830" stroke="#0c0c10" strokeWidth={6} /><rect x={210} y={-230} width={30} height={230} fill="#e8b830" stroke="#0c0c10" strokeWidth={6} />
    {[[-250, '#2a8048', 120], [170, '#4aa8ff', 150], [260, '#ffd23a', 100]].map(([gx, c, gh], i) => (<g key={i}>
      <rect x={(gx as number) - 60} y={-(gh as number)} width={120} height={gh as number} fill={c as string} stroke="#0c0c10" strokeWidth={6} />
      <rect x={(gx as number) - 10} y={-(gh as number)} width={20} height={gh as number} fill="#c8202a" /></g>))}
  </svg>);
// Interior de la juguetería (estantes de peluches, balones y cajas)
export const ToyStore: React.FC<{t: number; light?: number; red?: number}> = ({t, light = 1, red = 0}) => (<SV><Defs />
  <rect width="1080" height="1920" fill="#3a2a40" />
  {[...Array(8)].map((_, i) => <rect key={'st' + i} x={i * 140} y={0} width={70} height={1260} fill="#42304a" />)}
  {[0, 1, 2, 3].map(r => (<g key={r}>
    <rect x={20} y={470 + r * 200} width={1040} height={18} fill="#8a6a4a" stroke="#0c0c10" strokeWidth={4} />
    {[...Array(9)].map((_, j) => { const x = 50 + j * 112, y = 470 + r * 200, k = (j + r * 3) % 4, c = XMAS[(j + r) % 5];
      return k === 0 ? (<g key={j}><circle cx={x + 40} cy={y - 50} r={42} fill="#a0703e" stroke="#0c0c10" strokeWidth={5} />
          <circle cx={x + 10} cy={y - 88} r={16} fill="#a0703e" stroke="#0c0c10" strokeWidth={4} /><circle cx={x + 70} cy={y - 88} r={16} fill="#a0703e" stroke="#0c0c10" strokeWidth={4} />
          <circle cx={x + 28} cy={y - 58} r={5} fill="#0c0c10" /><circle cx={x + 52} cy={y - 58} r={5} fill="#0c0c10" /></g>)
        : k === 1 ? <circle key={j} cx={x + 40} cy={y - 42} r={40} fill={c} stroke="#0c0c10" strokeWidth={5} />
        : k === 2 ? (<g key={j}><rect x={x + 5} y={y - 130} width={75} height={130} fill={c} stroke="#0c0c10" strokeWidth={5} /><rect x={x + 18} y={y - 110} width={50} height={60} fill="#e8f0ff" opacity={0.6} /></g>)
        : (<g key={j}><rect x={x + 10} y={y - 60} width={80} height={40} rx={10} fill={c} stroke="#0c0c10" strokeWidth={5} /><circle cx={x + 25} cy={y - 14} r={14} fill="#15161a" /><circle cx={x + 75} cy={y - 14} r={14} fill="#15161a" /></g>); })}</g>))}
  <Garland t={t} x0={-20} y0={300} x1={1100} y1={300} sag={50} n={22} light={light} />
  <rect y="1260" width="1080" height="660" fill="#2a2030" />
  {[...Array(9)].map((_, i) => <line key={'fl' + i} x1={i * 135} y1={1260} x2={i * 135 - 200} y2={1920} stroke="#221a28" strokeWidth={4} />)}
  <Tubes t={t} light={light * 0.8} y={140} n={3} />
  {red > 0 && <rect width="1080" height="1920" fill="#ff0010" opacity={0.18 * red} />}
  <rect width="1080" height="1920" fill="#000" opacity={0.6 * (1 - light)} />
</SV>);
// Plazoleta de comidas: locales con toldos de colores y mesas
export const FoodCourt: React.FC<{t: number; light?: number; red?: number}> = ({t, light = 1, red = 0}) => (<SV><Defs />
  <rect width="1080" height="1920" fill="#241f28" />
  {[0, 1, 2, 3].map(i => { const x = -30 + i * 285; return (<g key={i}>
    <rect x={x} y={420} width={270} height={560} fill="#18141c" stroke="#0c0c10" strokeWidth={6} />
    {[...Array(6)].map((_, k) => <path key={k} d={`M${x + k * 45} 420 l45 0 l0 70 q-22 26 -45 0 Z`} fill={k % 2 ? '#f4f1ea' : ['#c8202a', '#2a8048', '#e08a1a', '#1f6aa8'][i]} stroke="#0c0c10" strokeWidth={3} />)}
    <rect x={x + 20} y={530} width={230} height={110} fill={['#ffcf7a', '#b8ffa0', '#ffb07a', '#9ad8ff'][i]} opacity={0.15 + 0.35 * light} />
    {[0, 1, 2].map(k => <rect key={'m' + k} x={x + 34 + k * 72} y={548} width={58} height={74} fill="#0c0c10" opacity={0.35} />)}
    <rect x={x} y={840} width={270} height={140} fill="#5a4a3a" stroke="#0c0c10" strokeWidth={6} /></g>); })}
  <rect y="980" width="1080" height="940" fill="#3a343c" />
  {[...Array(9)].map((_, i) => <line key={'fl' + i} x1={i * 135} y1={980} x2={(i - 4) * 260 + 540} y2={1920} stroke="#2c272e" strokeWidth={4} />)}
  {[[140, 1120], [420, 1110], [700, 1120], [960, 1110]].map(([x, y], i) => (<g key={'t' + i}>
    <rect x={x - 8} y={y} width={16} height={110} fill="#1a1a1e" /><ellipse cx={x} cy={y} rx={110} ry={26} fill="#c8ccd4" stroke="#0c0c10" strokeWidth={6} />
    <rect x={x - 70} y={y - 14} width={40} height={14} fill="#e08a1a" /><circle cx={x + 40} cy={y - 8} r={14} fill="#f4f1ea" stroke="#0c0c10" strokeWidth={3} /></g>))}
  <Garland t={t} x0={-20} y0={250} x1={1100} y1={250} sag={60} n={22} light={light} />
  <Tubes t={t} light={light} y={130} n={3} />
  {red > 0 && <rect width="1080" height="1920" fill="#ff0010" opacity={0.18 * red} />}
  <rect width="1080" height="1920" fill="#000" opacity={0.6 * (1 - light)} />
</SV>);
// Mesa de la plazoleta en primer plano (para poner delante de los personajes)
export const FoodTable: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <svg viewBox="-200 -40 400 260" style={{position: 'absolute', left: x - 200 * s, top: y - 40 * s, width: 400 * s, height: 260 * s, overflow: 'visible'}}>
    <rect x={-12} y={0} width={24} height={210} fill="#1a1a1e" /><ellipse cx={0} cy={210} rx={80} ry={14} fill="#1a1a1e" />
    <ellipse cx={0} cy={0} rx={190} ry={40} fill="#c8ccd4" stroke="#0c0c10" strokeWidth={8} />
    <rect x={-120} y={-24} width={70} height={22} fill="#e08a1a" stroke="#0c0c10" strokeWidth={4} /><circle cx={70} cy={-12} r={22} fill="#f4f1ea" stroke="#0c0c10" strokeWidth={4} />
  </svg>);
// Cerros orientales de Bogotá + ciudad (fondo de la terraza)
const Cerros: React.FC<{sky: string; top: number}> = ({sky, top}) => { const c = SKY[sky] || SKY.night;
  return (<g><defs><linearGradient id={`cs-${sky}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient></defs>
    <rect width="1080" height="1920" fill={`url(#cs-${sky})`} />
    <path d={`M-20 ${top} Q150 ${top - 260} 330 ${top - 330} Q420 ${top - 360} 470 ${top - 300} Q620 ${top - 120} 800 ${top - 220} Q960 ${top - 300} 1100 ${top - 120} V1920 H-20 Z`} fill="#26323a" />
    <rect x={318} y={top - 372} width={26} height={44} fill="#e8e4da" /><path d={`M312 ${top - 372} l19 -24 l19 24 Z`} fill="#e8e4da" />
    {[...Array(14)].map((_, i) => { const h = 90 + ((i * 131) % 220); return <rect key={i} x={i * 80 - 20} y={top + 120 - h} width={70} height={h + 200} fill="#141a22" />; })}
    {[...Array(30)].map((_, i) => <rect key={'w' + i} x={(i * 37) % 1080} y={top + 20 + ((i * 53) % 120)} width={10} height={12} fill="#f0c060" opacity={sky === 'day' ? 0 : 0.35} />)}</g>); };
// Terraza del parqueadero al amanecer (cerros de Bogotá al fondo)
export const Rooftop: React.FC<{t: number; sky?: string}> = ({t, sky = 'dawn'}) => (<SV><Defs />
  <Cerros sky={sky} top={1000} />
  <rect y="1120" width="1080" height="800" fill="#4a4b50" />
  <rect y="1100" width="1080" height="40" fill="#6a6b70" stroke="#0c0c10" strokeWidth={5} />
  {[0, 1, 2, 3, 4].map(i => <line key={i} x1={i * 270 - 60} y1={1140} x2={i * 330 - 200} y2={1920} stroke="#e6c840" strokeWidth={10} opacity={0.6} />)}
  <ellipse cx={600} cy={1560} rx={360} ry={90} fill="none" stroke="#e8e8e8" strokeWidth={14} opacity={0.6} />
</SV>);
// Helicóptero del ejército (x,y = centro de los patines). door = puerta abierta
export const Helicopter: React.FC<{t: number; x: number; y: number; s?: number; rot?: number}> = ({t, x, y, s = 1, rot = 0}) => {
  const r = Math.cos(t * 38);
  return (<svg viewBox="-520 -360 1040 380" style={{position: 'absolute', left: x - 520 * s, top: y - 360 * s, width: 1040 * s, height: 380 * s, overflow: 'visible',
    transform: `rotate(${rot}deg)`, transformOrigin: '50% 100%'}}>
    <path d="M120 -170 L500 -200 L510 -170 L140 -120 Z" fill="#3e4c30" stroke="#0c0c10" strokeWidth={8} />
    <ellipse cx={500} cy={-200} rx={14} ry={70 * Math.abs(Math.sin(t * 40)) + 10} fill="#2a2c32" opacity={0.7} />
    <path d="M-330 -90 Q-360 -260 -160 -280 L120 -280 Q230 -270 240 -170 L230 -80 Q200 -40 120 -40 L-250 -40 Q-320 -50 -330 -90 Z" fill="#4a5a3a" stroke="#0c0c10" strokeWidth={10} />
    <path d="M-320 -110 Q-330 -230 -200 -250 L-150 -250 L-150 -120 Z" fill="#9ab0c8" stroke="#0c0c10" strokeWidth={7} />
    <rect x={-100} y={-250} width={210} height={190} fill="#121418" stroke="#0c0c10" strokeWidth={7} />
    <rect x={-20} y={-320} width={60} height={40} fill="#3a4a2c" stroke="#0c0c10" strokeWidth={6} />
    <line x1={-280} y1={0} x2={220} y2={0} stroke="#1a1a1e" strokeWidth={14} strokeLinecap="round" />
    {[-180, 120].map(k => <line key={k} x1={k} y1={-40} x2={k - 20} y2={0} stroke="#1a1a1e" strokeWidth={10} />)}
    <ellipse cx={10} cy={-325} rx={480} ry={22} fill="#1a1a1e" opacity={0.25} />
    <line x1={10 - 480 * r} y1={-325} x2={10 + 480 * r} y2={-325} stroke="#1a1a1e" strokeWidth={14} strokeLinecap="round" />
    <line x1={10 - 200 * Math.sin(t * 38)} y1={-330} x2={10 + 200 * Math.sin(t * 38)} y2={-320} stroke="#1a1a1e" strokeWidth={10} strokeLinecap="round" opacity={0.6} />
  </svg>);
};
// Fachada del centro comercial vista desde el helicóptero; off 0..1 = luces de Navidad que se apagan
export const MallOutside: React.FC<{t: number; sky?: string; off?: number; top?: number}> = ({t, sky = 'dawn', off = 0, top = 800}) => (<SV><Defs />
  <Cerros sky={sky} top={top - 150} />
  <rect x={-20} y={top} width={1120} height={1920 - top} fill="#2a2830" />
  <rect x={-20} y={top} width={1120} height={40} fill="#3a3842" stroke="#0c0c10" strokeWidth={6} />
  {[0, 1, 2].map(r => [...Array(6)].map((_, i) => <rect key={r + '-' + i} x={30 + i * 175} y={top + 90 + r * 190} width={140} height={130} fill="#141218" stroke="#0c0c10" strokeWidth={4} />))}
  <rect x={340} y={top + 680} width={400} height={1920} fill="#101014" stroke="#0c0c10" strokeWidth={8} />
  {[0, 1, 2, 3].map(r => <Garland key={r} t={t} x0={-20} y0={top + 60 + r * 190} x1={1100} y1={top + 60 + r * 190} sag={40} n={22} off={clamp01(off * 1.6 - r * 0.2)} />)}
  <XmasTree t={t} x={540} y={top + 660} h={420} light={1 - off} />
</SV>);
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
// Extintor rojo (x,y = boquilla). spray 0..1 = chorro blanco
export const Extinguisher: React.FC<{x: number; y: number; s?: number; spray?: number; t: number}> = ({x, y, s = 1, spray = 0, t}) => (
  <svg viewBox="-60 -40 700 300" style={{position: 'absolute', left: x - 60 * s, top: y - 40 * s, width: 700 * s, height: 300 * s, overflow: 'visible'}}>
    {spray > 0 && [...Array(9)].map((_, i) => <circle key={i} cx={40 + i * 60 * spray + Math.sin(t * 9 + i) * 8} cy={Math.sin(t * 7 + i * 2) * 14 * spray} r={(20 + i * 14) * spray} fill="#f4f6f8" opacity={0.7 - i * 0.05} />)}
    <rect x={-40} y={20} width={60} height={200} rx={24} fill="#c8202a" stroke="#0c0c10" strokeWidth={7} />
    <rect x={-30} y={0} width={40} height={30} fill="#2a2a2e" /><path d="M-10 10 Q20 -20 30 0" stroke="#1a1a1e" strokeWidth={10} fill="none" />
  </svg>);
// Nube blanca del extintor que lo cubre todo (k 0..1)
export const PowderCloud: React.FC<{t: number; k: number; x?: number; y?: number}> = ({t, k, x = 640, y = 1150}) => (<SV>
  {[...Array(16)].map((_, i) => { const a = random('pc' + i) * 6.28, d = random('pd' + i) * 380 * k;
    return <circle key={i} cx={x + Math.cos(a) * d + Math.sin(t * 2 + i) * 20} cy={y + Math.sin(a) * d * 0.7} r={(120 + random('pr' + i) * 160) * k} fill="#eef0f3" opacity={0.75} />; })}
</SV>);
// Radio de vigilante (x,y = centro). talk = ondas
export const Radio: React.FC<{x: number; y: number; s?: number; talk?: number; t: number}> = ({x, y, s = 1, talk = 0, t}) => (
  <svg viewBox="-160 -260 320 420" style={{position: 'absolute', left: x - 160 * s, top: y - 260 * s, width: 320 * s, height: 420 * s, overflow: 'visible'}}>
    {talk > 0 && [0, 1, 2].map(i => { const p = ((t * 1.5 + i / 3) % 1); return <path key={i} d={`M${70 + p * 60} ${-190 - p * 40} q${30 + p * 40} ${40} 0 ${90 + p * 60}`} stroke="#7aff9a" strokeWidth={8} fill="none" opacity={talk * (1 - p)} />; })}
    <rect x={20} y={-250} width={16} height={110} fill="#1a1a1e" />
    <rect x={-60} y={-150} width={120} height={280} rx={18} fill="#22252c" stroke="#0c0c10" strokeWidth={8} />
    <rect x={-40} y={-120} width={80} height={60} fill="#3a6a4a" /><circle cx={-30} cy={-160} r={9} fill={talk > 0 && Math.sin(t * 10) > 0 ? '#7aff9a' : '#2a4a2a'} />
    {[0, 1, 2, 3].map(i => <line key={i} x1={-40} y1={-20 + i * 26} x2={40} y2={-20 + i * 26} stroke="#0c0c10" strokeWidth={6} />)}
  </svg>);

// ---------- Estadio El Campín en la final (historia zombi_estadio) ----------
const FANS = ['#1f4fa8', '#e8e8e8', '#c8202a', '#f2c230', '#1f4fa8', '#2a2d34'];
// Torre de reflectores (x = centro, y = base del panel). on 0..1
const Floodlight: React.FC<{t: number; x: number; y: number; on: number; s?: number}> = ({t, x, y, on, s = 1}) => (<g>
  <rect x={x - 10 * s} y={y} width={20 * s} height={900 * s} fill="#15171d" />
  <rect x={x - 110 * s} y={y - 120 * s} width={220 * s} height={130 * s} fill="#22252c" stroke="#0c0c10" strokeWidth={5} />
  {[...Array(12)].map((_, i) => <circle key={i} cx={x - 80 * s + (i % 4) * 53 * s} cy={y - 90 * s + Math.floor(i / 4) * 38 * s} r={15 * s}
    fill={on > 0.05 ? '#fffbe8' : '#3a3d45'} opacity={0.3 + 0.7 * on} />)}
  {on > 0.05 && <><circle cx={x} cy={y - 55 * s} r={260 * s} fill="#fff6d0" opacity={0.22 * on} /><circle cx={x} cy={y - 55 * s} r={120 * s} fill="#ffffff" opacity={0.35 * on} /></>}
</g>);
// Tribunas llenas vistas de lejos (banda de puntos). panic = la gente se agita
const Crowd: React.FC<{t: number; y0: number; y1: number; n: number; panic: number; light: number; red?: number}> = ({t, y0, y1, n, panic, light, red = 0}) => (<g>
  <path d={`M-20 ${y0} Q540 ${y0 - 90} 1100 ${y0} L1100 ${y1} L-20 ${y1} Z`} fill="#1b1d24" />
  {[...Array(7)].map((_, k) => <path key={k} d={`M-20 ${y0 + (y1 - y0) * k / 7 + 10} Q540 ${y0 - 90 + (y1 - y0 + 90) * k / 7 + 10} 1100 ${y0 + (y1 - y0) * k / 7 + 10}`} stroke="#2a2d36" strokeWidth={3} fill="none" />)}
  {[...Array(n)].map((_, i) => { const u = random('cu' + i), v = random('cv' + i), x = -10 + u * 1100, top = y0 - 90 * 4 * u * (1 - u) + 14;
    const y = top + v * (y1 - top - 10), jx = panic * Math.sin(t * (6 + random('cj' + i) * 9) + i) * 7, jy = panic * Math.cos(t * 8 + i) * 4 - (1 - panic) * Math.max(0, Math.sin(t * 6 + i)) * 3;
    const zr = red > 0 && random('cz' + i) < 0.35 * red;
    return <circle key={i} cx={x + jx} cy={y + jy} r={6 + v * 4} fill={zr ? '#7f9479' : FANS[i % 6]} opacity={0.35 + 0.55 * light} />; })}
</g>);
// Estadio: low=false → desde la tribuna (primer plano de gradas, cancha al fondo); low=true → a ras de la gramilla
export const Stadium: React.FC<{t: number; light?: number; red?: number; low?: boolean; crowd?: number; panic?: number; sky?: string; zcrowd?: number}> = ({t, light = 1, red = 0, low = false, crowd = 1, panic = 0, sky = 'night', zcrowd = 0}) => {
  const c = SKY[sky] || SKY.night, fy = low ? 900 : 760, gy = low ? 1060 : 980, n = Math.round(320 * crowd);
  return (<SV><Defs />
    <defs><linearGradient id={`st-${sky}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient>
      <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f6a34" /><stop offset="1" stopColor="#2f8a44" /></linearGradient></defs>
    <rect width="1080" height="1920" fill={`url(#st-${sky})`} />
    <Floodlight t={t} x={90} y={low ? 300 : 230} on={light} s={0.9} /><Floodlight t={t} x={990} y={low ? 300 : 230} on={light} s={0.9} />
    <Floodlight t={t} x={400} y={low ? 470 : 400} on={light} s={0.5} /><Floodlight t={t} x={690} y={low ? 470 : 400} on={light} s={0.5} />
    {crowd > 0 ? <Crowd t={t} y0={fy - 330} y1={gy} n={n} panic={panic} light={0.4 + 0.6 * light} red={zcrowd} />
      : <path d={`M-20 ${fy - 330} Q540 ${fy - 420} 1100 ${fy - 330} L1100 ${gy} L-20 ${gy} Z`} fill="#1b1d24" />}
    <rect x={-20} y={gy - 30} width={1120} height={36} fill="#3a3f4a" stroke="#0c0c10" strokeWidth={4} />
    {[...Array(6)].map((_, i) => <rect key={'ad' + i} x={-20 + i * 190} y={gy - 26} width={170} height={28} fill={['#1f4fa8', '#c8202a', '#f2c230'][i % 3]} opacity={0.35 + 0.5 * light} />)}
    <rect y={gy} width="1080" height={1920 - gy} fill="url(#grass)" />
    {[...Array(8)].map((_, i) => { const a = gy + (1920 - gy) * Math.pow(i / 8, 1.6), b = gy + (1920 - gy) * Math.pow((i + 0.5) / 8, 1.6);
      return <rect key={'m' + i} y={a} width={1080} height={b - a} fill="#000" opacity={0.08} />; })}
    <g stroke="#f4f6f0" strokeWidth={low ? 8 : 5} fill="none" opacity={0.85}>
      <line x1={-20} y1={gy + 40} x2={1100} y2={gy + 40} />
      <line x1={540} y1={gy + 40} x2={540} y2={1920} />
      <ellipse cx={540} cy={gy + (low ? 360 : 300)} rx={low ? 330 : 240} ry={low ? 120 : 80} />
    </g>
    {!low && <g>
      <rect y={1180} width="1080" height="740" fill="#3c3f47" />
      {[0, 1, 2, 3, 4].map(k => <g key={k}><rect y={1180 + k * 150} width="1080" height={22} fill="#565a63" /><rect y={1202 + k * 150} width="1080" height={128} fill={k % 2 ? '#34373f' : '#3c3f47'} /></g>)}
      {[...Array(14)].map((_, i) => <rect key={'sd' + i} x={i * 80 + 10} y={1215 + (i % 5) * 150} width={56} height={36} rx={8} fill="#1f4fa8" opacity={0.55} />)}
    </g>}
    {light > 0.05 && <polygon points={`90,${low ? 250 : 180} -200,1920 500,1920`} fill="#fff6d0" opacity={0.05 * light} />}
    {light > 0.05 && <polygon points={`990,${low ? 250 : 180} 580,1920 1280,1920`} fill="#fff6d0" opacity={0.05 * light} />}
    {red > 0 && <rect width="1080" height="1920" fill="#ff0010" opacity={0.18 * red} />}
    <rect width="1080" height="1920" fill="#000" opacity={0.5 * (1 - Math.max(light, sky === 'night' ? 0 : 0.6))} />
  </SV>);
};
// Túnel de los camerinos (concreto, bombillos, al fondo la boca a la cancha). glow = luz/verde del fondo
export const Tunnel: React.FC<{t: number; light?: number; red?: number; glow?: number; shapes?: number}> = ({t, light = 1, red = 0, glow = 1, shapes = 0}) => (<SV><Defs />
  <rect width="1080" height="1920" fill="#22242a" />
  <polygon points="0,0 1080,0 700,760 380,760" fill="#2c2e35" /><polygon points="0,1920 1080,1920 700,1180 380,1180" fill="#3a3c42" />
  <polygon points="0,0 380,760 380,1180 0,1920" fill="#1b1d22" /><polygon points="1080,0 700,760 700,1180 1080,1920" fill="#1b1d22" />
  <rect x={380} y={760} width={320} height={420} fill={`rgb(${120 + 100 * glow},${170 + 70 * glow},${130 + 80 * glow})`} />
  <rect x={380} y={1080} width={320} height={100} fill="#2f8a44" />
  {shapes > 0 && [...Array(5)].map((_, i) => <g key={i} opacity={shapes}><circle cx={420 + i * 60} cy={1000 + (i % 2) * 14} r={18} fill="#0c0c10" />
    <rect x={404 + i * 60} y={1016 + (i % 2) * 14} width={32} height={80} rx={12} fill="#0c0c10" transform={`rotate(${8 * Math.sin(t * 5 + i)} ${420 + i * 60} 1060)`} /></g>)}
  {[...Array(10)].map((_, i) => { const k = i / 10, y = 1180 + (1920 - 1180) * k * k; return <line key={i} x1={380 - 380 * k * k} y1={y} x2={700 + 380 * k * k} y2={y} stroke="#2d2f35" strokeWidth={4} />; })}
  {[0.15, 0.4, 0.7].map((k, i) => { const y = 760 * (1 - k), a = (0.8 + 0.2 * Math.sin(t * 40 + i)) * light * ((Math.floor(t * 6 + i * 3) % 11 === 0) ? 0.3 : 1);
    return <g key={'l' + i}><rect x={540 - 60 * (1 - k * 0.6)} y={y} width={120 * (1 - k * 0.6)} height={14} fill={`rgba(255,250,220,${0.3 + 0.7 * a})`} />
      <ellipse cx={540} cy={y + 60} rx={300 * (1 - k * 0.5)} ry={160} fill="url(#warm)" opacity={a} /></g>; })}
  <rect x={0} y={1500} width={1080} height={420} fill="#000" opacity={0.25} />
  {red > 0 && <rect width="1080" height="1920" fill="#ff0010" opacity={0.18 * red} />}
  <rect width="1080" height="1920" fill="#000" opacity={0.6 * (1 - light)} />
</SV>);
// Camerino: casilleros azules con camisetas colgadas, baldosas, puerta a la derecha.
// knock = la puerta tiembla; eyes = ojos rojos por la rendija; stretcher = camilla atrancando la puerta
export const Locker: React.FC<{t: number; light?: number; red?: number; knock?: number; eyes?: number; stretcher?: number}> = ({t, light = 1, red = 0, knock = 0, eyes = 0, stretcher = 0}) => {
  const dx = Math.sin(t * 46) * 9 * knock;
  return (<SV><Defs />
    <rect width="1080" height="1920" fill="#d8dde2" />
    {[...Array(14)].map((_, i) => <line key={'v' + i} x1={i * 80} y1={0} x2={i * 80} y2={1260} stroke="#b8bfc7" strokeWidth={3} />)}
    {[...Array(16)].map((_, i) => <line key={'h' + i} x1={0} y1={i * 80} x2={1080} y2={i * 80} stroke="#b8bfc7" strokeWidth={3} />)}
    {[...Array(5)].map((_, i) => { const x = 20 + i * 136; return (<g key={i}>
      <rect x={x} y={380} width={128} height={880} fill="#1f4fa8" stroke="#0c0c10" strokeWidth={6} />
      {[0, 1, 2].map(k => <rect key={k} x={x + 30} y={410 + k * 16} width={68} height={8} fill="#163a7a" />)}
      <rect x={x + 100} y={760} width={12} height={60} rx={4} fill="#c7ccd3" />
      <path d={`M${x + 24} 560 l28 -26 h24 l28 26 l-16 18 l-10 -8 v150 h-48 v-150 l-10 8 Z`} fill={['#f4f6f8', '#c8202a', '#f2c230', '#f4f6f8', '#1f4fa8'][i]} stroke="#0c0c10" strokeWidth={5} />
      <text x={x + 64} y={650} fontFamily="Montserrat" fontWeight={900} fontSize={42} textAnchor="middle" fill={i === 4 ? '#f4f6f8' : '#1f4fa8'}>{[1, 7, 10, 9, 5][i]}</text></g>); })}
    <g transform={`translate(${dx},0)`}>
      <rect x={720} y={500} width={330} height={780} fill="#5a4a3a" stroke="#0c0c10" strokeWidth={10} />
      <rect x={750} y={540} width={270} height={300} fill="#4a3a2c" stroke="#0c0c10" strokeWidth={5} /><rect x={750} y={880} width={270} height={360} fill="#4a3a2c" stroke="#0c0c10" strokeWidth={5} />
      <circle cx={750} cy={900} r={16} fill="#c7ccd3" stroke="#0c0c10" strokeWidth={4} />
      <rect x={712} y={500} width={14} height={780} fill="#0a0506" />
      {eyes > 0 && [0, 1].map(i => <g key={i} opacity={eyes * (0.7 + 0.3 * Math.sin(t * 11 + i))}><circle cx={719} cy={760 + i * 34} r={11} fill="#ff2a1a" /><circle cx={719} cy={760 + i * 34} r={42} fill="#ff0000" opacity={0.35} /></g>)}
    </g>
    {stretcher > 0 && <g transform={`translate(${380 * (1 - stretcher)},0) rotate(-58 760 1250)`}>
      <rect x={760} y={1190} width={560} height={70} rx={14} fill="#e0601a" stroke="#0c0c10" strokeWidth={8} />
      <rect x={780} y={1170} width={520} height={30} fill="#f4f6f8" stroke="#0c0c10" strokeWidth={5} />
      {[820, 1240].map(lx => <g key={lx}><line x1={lx} y1={1260} x2={lx} y2={1350} stroke="#9aa0aa" strokeWidth={12} /><circle cx={lx} cy={1360} r={18} fill="#15161a" /></g>)}</g>}
    <rect y="1260" width="1080" height="660" fill="#8a9098" />
    {[...Array(14)].map((_, i) => <line key={'fv' + i} x1={i * 90 - 90} y1={1260} x2={(i - 6.5) * 180 + 540} y2={1920} stroke="#767c84" strokeWidth={4} />)}
    {[1330, 1430, 1580, 1780].map(y => <line key={y} x1={0} y1={y} x2={1080} y2={y} stroke="#767c84" strokeWidth={4} />)}
    <Tubes t={t} light={light} y={150} n={3} />
    {red > 0 && <rect width="1080" height="1920" fill="#ff0010" opacity={0.18 * red} />}
    <rect width="1080" height="1920" fill="#000" opacity={0.62 * (1 - light)} />
  </SV>);
};
// Banca de madera del camerino (x = centro, y = piso). tied = vendas amarradas; torn = vendas mordidas colgando
export const Bench: React.FC<{x: number; y: number; s?: number; tied?: number; torn?: number}> = ({x, y, s = 1, tied = 0, torn = 0}) => (
  <svg viewBox="-330 -200 660 220" style={{position: 'absolute', left: x - 330 * s, top: y - 200 * s, width: 660 * s, height: 220 * s, overflow: 'visible'}}>
    <rect x={-310} y={-170} width={620} height={46} rx={10} fill="#a8743e" stroke="#0c0c10" strokeWidth={8} />
    {[-260, 260].map(lx => <rect key={lx} x={lx - 14} y={-130} width={28} height={130} fill="#6a4a2a" stroke="#0c0c10" strokeWidth={6} />)}
    {tied > 0 && [-150, 120].map(bx => <g key={bx} opacity={tied}><rect x={bx - 20} y={-190} width={40} height={160} fill="#f4f6f8" stroke="#0c0c10" strokeWidth={5} />
      <line x1={bx - 20} y1={-150} x2={bx + 20} y2={-140} stroke="#b8bfc7" strokeWidth={4} /></g>)}
    {torn > 0 && [-150, 120].map(bx => <g key={'t' + bx} opacity={torn}>
      <path d={`M${bx - 18} -170 L${bx - 10} -110 L${bx - 2} -126 L${bx + 6} -90 L${bx + 18} -130 L${bx + 18} -170 Z`} fill="#e8e4dc" stroke="#0c0c10" strokeWidth={5} />
      <circle cx={bx} cy={-120} r={10} fill="#8a0a0a" /><path d={`M${bx + 30} -10 q30 -20 60 0 q-20 10 -60 0`} fill="#e8e4dc" stroke="#0c0c10" strokeWidth={4} /></g>)}
  </svg>);
// Oblea (galleta grande con arequipe). roll = gira rodando
export const Oblea: React.FC<{x: number; y: number; r?: number; roll?: number}> = ({x, y, r = 60, roll = 0}) => (
  <svg viewBox="-70 -70 140 140" style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, overflow: 'visible', transform: `rotate(${roll * 360}deg)`}}>
    <circle r={62} fill="#f0dca8" stroke="#0c0c10" strokeWidth={6} />
    {[...Array(5)].map((_, i) => <line key={i} x1={-50 + i * 25} y1={-40} x2={-50 + i * 25} y2={40} stroke="#d8c08a" strokeWidth={4} />)}
    <path d="M-62 0 A62 62 0 0 0 62 0" fill="#8a4a1a" opacity={0.65} /></svg>);
// Balón de fútbol
export const Ball: React.FC<{x: number; y: number; r?: number; rot?: number}> = ({x, y, r = 50, rot = 0}) => (
  <svg viewBox="-60 -60 120 120" style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, overflow: 'visible', transform: `rotate(${rot}deg)`}}>
    <circle r={54} fill="#f4f6f8" stroke="#0c0c10" strokeWidth={6} />
    <polygon points="0,-18 17,-6 11,15 -11,15 -17,-6" fill="#15161a" />
    {[0, 1, 2, 3, 4].map(i => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; return <polygon key={i} points={`${Math.cos(a) * 52},${Math.sin(a) * 52} ${Math.cos(a + 0.35) * 40},${Math.sin(a + 0.35) * 40} ${Math.cos(a - 0.35) * 40},${Math.sin(a - 0.35) * 40}`} fill="#15161a" />; })}
  </svg>);
// Afuera del estadio: muro curvo con arcos, puerta norte abierta, andén y calle. lights = reflectores encendidos
export const StadiumGate: React.FC<{t: number; sky?: string; lights?: number}> = ({t, sky = 'dawn', lights = 0}) => { const c = SKY[sky] || SKY.night;
  return (<SV><Defs />
    <defs><linearGradient id={`sg-${sky}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient></defs>
    <rect width="1080" height="1920" fill={`url(#sg-${sky})`} />
    <Floodlight t={t} x={170} y={330} on={lights} s={0.8} /><Floodlight t={t} x={930} y={300} on={lights} s={0.8} />
    <path d="M-20 700 Q540 600 1100 700 L1100 1280 L-20 1280 Z" fill="#8a8478" stroke="#0c0c10" strokeWidth={8} />
    {[...Array(9)].map((_, i) => { const x = 10 + i * 125; return <path key={i} d={`M${x} 1280 L${x} 900 Q${x + 50} 840 ${x + 100} 900 L${x + 100} 1280 Z`} fill="#3a372f" stroke="#0c0c10" strokeWidth={5} />; })}
    <path d="M-20 760 Q540 660 1100 760" stroke="#6a6458" strokeWidth={24} fill="none" />
    <rect x={380} y={880} width={320} height={400} fill="#0c0c10" />
    {[...Array(7)].map((_, i) => <line key={'g' + i} x1={300 + i * 14} y1={890} x2={300 + i * 14} y2={1280} stroke="#5a5e66" strokeWidth={8} />)}
    {[...Array(7)].map((_, i) => <line key={'h' + i} x1={700 + i * 14} y1={890} x2={700 + i * 14} y2={1280} stroke="#5a5e66" strokeWidth={8} />)}
    <rect y="1280" width="1080" height="110" fill="#8a8c90" stroke="#0c0c10" strokeWidth={5} />
    <rect y="1390" width="1080" height="530" fill="#2a2c32" />
    {[...Array(5)].map((_, i) => <rect key={'r' + i} x={i * 260 - 40} y={1700} width={150} height={16} fill="#e8e8e8" opacity={0.55} />)}
  </SV>); };
// Puerta del bus de evacuación en primer plano (escalones). open 0..1
export const BusDoor: React.FC<{t: number; open?: number; light?: number; vib?: number}> = ({t, open = 1, light = 1, vib = 0}) => {
  const dy = Math.sin(t * 60) * 3 * vib, d = open * 170;
  return (<SV><Defs /><g transform={`translate(0,${dy})`}>
    <rect width="1080" height="1920" fill="#4a5a3a" />
    <rect x={0} y={260} width={1080} height={180} fill="#1d2633" stroke="#0c0c10" strokeWidth={8} />
    <rect x={30} y={280} width={1020} height={140} fill="#f3d98a" opacity={0.15 * light} />
    <rect x={330} y={480} width={420} height={1060} fill="#14161b" stroke="#0c0c10" strokeWidth={10} />
    <rect x={350} y={500} width={380} height={760} fill="#f3d98a" opacity={0.12 * light} />
    {[0, 1, 2].map(k => <rect key={k} x={330} y={1260 + k * 100} width={420} height={30} fill="#6a6e76" stroke="#0c0c10" strokeWidth={5} />)}
    <rect x={330 - d} y={480} width={210} height={1060} fill="#9ec4e0" opacity={0.25} stroke="#0c0c10" strokeWidth={10} />
    <rect x={540 + d} y={480} width={210} height={1060} fill="#9ec4e0" opacity={0.25} stroke="#0c0c10" strokeWidth={10} />
    <rect x={0} y={1080} width={1080} height={24} fill="#e8e8e8" opacity={0.8} />
    <rect y="1560" width="1080" height="360" fill="#2a2c32" /></g></SV>);
};

// ---------- Conjunto residencial de Cali, noche de las velitas (historia zombi_conjunto) ----------
const FAROL_COL = ['#e8402a', '#f2c230', '#2e8bd8', '#3aa856', '#e05a9a', '#f08a2a'];
// Farol de papel con vela adentro (x = centro, y = piso). flame 0..1 (0 = apagada); down = pateado (rotación)
export const Farol: React.FC<{t: number; x: number; y: number; s?: number; col?: string; flame?: number; down?: number; seed?: number}> = ({t, x, y, s = 1, col = '#e8402a', flame = 1, down = 0, seed = 0}) => {
  const fl = flame * (0.8 + 0.2 * Math.sin(t * 19 + seed * 3) * Math.sin(t * 7 + seed));
  return (<g transform={`translate(${x},${y}) scale(${s}) rotate(${down * 95})`}>
    {fl > 0.02 && <circle cx={0} cy={-55} r={120} fill="#ffb84a" opacity={0.22 * fl} />}
    <path d="M-34 0 L-40 -110 L40 -110 L34 0 Z" fill={col} opacity={0.55 + 0.4 * fl} stroke="#0c0c10" strokeWidth={5} />
    {[-14, 14].map(k => <line key={k} x1={k} y1={-108} x2={k * 0.9} y2={-2} stroke="#0c0c10" strokeWidth={2} opacity={0.35} />)}
    <rect x={-44} y={-118} width={88} height={12} rx={4} fill="#3a2c20" /><rect x={-38} y={-4} width={76} height={8} fill="#3a2c20" />
    {fl > 0.02 && <><ellipse cx={0} cy={-48} rx={10 * fl} ry={20 * fl} fill="#ffe08a" /><ellipse cx={0} cy={-44} rx={4} ry={9 * fl} fill="#ffffff" /></>}
  </g>);
};
// Fila de faroles sobre el andén (y = línea del andén). kicked 0..1 = cuántos quedan tirados y apagados
export const FarolRow: React.FC<{t: number; y?: number; n?: number; s?: number; kicked?: number; flame?: number; x0?: number; x1?: number}> = ({t, y = 1330, n = 9, s = 0.7, kicked = 0, flame = 1, x0 = 40, x1 = 1040}) => (<SV>
  {[...Array(n)].map((_, i) => { const k = random('fk' + i) < kicked;
    return <Farol key={i} t={t} x={x0 + (x1 - x0) * (i + 0.5) / n} y={y} s={s} col={FAROL_COL[i % 6]} flame={k ? 0 : flame} down={k ? (random('fd' + i) > 0.5 ? 1 : -1) : 0} seed={i} />; })}
</SV>);
// Torre de apartamentos de ladrillo con balcones (x = izquierda, top = altura). lit = ventanas prendidas
const Torre: React.FC<{x: number; top: number; w: number; lit: number; seed: number; day?: boolean}> = ({x, top, w, lit, seed, day}) => (<g>
  <rect x={x} y={top} width={w} height={1300 - top} fill={day ? '#a85a3a' : '#4a2a20'} stroke="#0c0c10" strokeWidth={6} />
  <rect x={x - 10} y={top - 20} width={w + 20} height={26} fill={day ? '#d8d2c2' : '#2a2422'} />
  {[...Array(Math.floor((1260 - top) / 110))].map((_, r) => [...Array(Math.floor(w / 95))].map((_, c) => { const on = random(`tw${seed}-${r}-${c}`) < lit;
    return (<g key={r + '-' + c}><rect x={x + 18 + c * 95} y={top + 40 + r * 110} width={60} height={56} fill={on ? '#f0c060' : (day ? '#5a6a7a' : '#14161c')} opacity={on ? 0.75 : 1} />
      <rect x={x + 12 + c * 95} y={top + 98 + r * 110} width={72} height={10} fill={day ? '#d8d2c2' : '#2a2422'} /></g>); }))}
</g>);
const Palma: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-12 0 Q-30 -300 8 -560 L26 -560 Q0 -300 14 0 Z" fill="#3a3024" stroke="#0c0c10" strokeWidth={5} />
  {[...Array(7)].map((_, i) => { const a = -170 + i * 50 + 4 * Math.sin(t * 1.5 + i); return <path key={i} d="M16 -560 Q120 -600 230 -520 Q120 -570 16 -548 Z" fill="#1f4a2a" stroke="#0c0c10" strokeWidth={4} transform={`rotate(${a + 20} 16 -556)`} />; })}
</g>);
// Exterior del conjunto: torres, palmas, zona verde, andén con faroles. lit = luz en las ventanas; kicked = faroles tirados
export const Conjunto: React.FC<{t: number; sky?: string; lit?: number; red?: number; kicked?: number; flame?: number; rows?: boolean}> = ({t, sky = 'night', lit = 0.5, red = 0, kicked = 0, flame = 1, rows = true}) => { const c = SKY[sky] || SKY.night, day = sky === 'day';
  return (<SV><Defs />
    <defs><linearGradient id={`cj-${sky}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient></defs>
    <rect width="1080" height="1920" fill={`url(#cj-${sky})`} />
    <path d="M-20 760 Q200 600 420 700 Q640 560 860 690 Q980 640 1100 700 L1100 900 L-20 900 Z" fill={day ? '#4a5a6a' : '#0a0d16'} />
    <Torre x={-40} top={420} w={420} lit={lit} seed={1} day={day} /><Torre x={660} top={360} w={460} lit={lit} seed={2} day={day} />
    <Torre x={380} top={640} w={300} lit={lit} seed={3} day={day} />
    <rect y="1150" width="1080" height="160" fill={day ? '#4a8a3a' : '#132a18'} />
    <Palma x={300} y={1240} s={0.9} t={t} /><Palma x={820} y={1260} s={1.05} t={t + 2} />
    <rect y="1300" width="1080" height="70" fill={day ? '#b8b4aa' : '#4a4a4e'} stroke="#0c0c10" strokeWidth={5} />
    <rect y="1370" width="1080" height="550" fill={day ? '#8a8a8a' : '#24262c'} />
    {[...Array(9)].map((_, i) => <line key={i} x1={i * 130} y1={1370} x2={i * 130 - 200} y2={1920} stroke="#1a1c22" strokeWidth={4} opacity={0.6} />)}
    {rows && <FarolRow t={t} y={1340} n={8} s={0.62} kicked={kicked} flame={flame} />}
    {red > 0 && <rect width="1080" height="1920" fill="#ff0010" opacity={0.18 * red} />}
  </SV>); };
// Vela grande en primer plano (cierre de la historia). flame 0..1
export const BigCandle: React.FC<{t: number; x: number; y: number; s?: number; flame?: number}> = ({t, x, y, s = 1, flame = 1}) => {
  const fl = flame * (0.85 + 0.15 * Math.sin(t * 21) * Math.sin(t * 6.3)), sw = 6 * Math.sin(t * 3.1) * flame;
  return (<svg viewBox="-200 -520 400 560" style={{position: 'absolute', left: x - 200 * s, top: y - 520 * s, width: 400 * s, height: 560 * s, overflow: 'visible'}}>
    {fl > 0.02 && <circle cx={0} cy={-330} r={260} fill="#ffb84a" opacity={0.25 * fl} />}
    <rect x={-46} y={-300} width={92} height={300} rx={10} fill="#f4efe2" stroke="#0c0c10" strokeWidth={7} />
    <path d="M-46 -290 q20 30 30 0 q10 50 30 10 q10 30 32 -6" fill="#e8e0cc" stroke="#0c0c10" strokeWidth={4} />
    <line x1={0} y1={-300} x2={0} y2={-330} stroke="#2a2420" strokeWidth={6} />
    {fl > 0.02 ? <g transform={`rotate(${sw} 0 -330)`}><path d={`M0 ${-330 - 110 * fl} Q38 -360 0 -326 Q-38 -360 0 ${-330 - 110 * fl} Z`} fill="#ffcf5a" />
      <path d={`M0 ${-330 - 60 * fl} Q16 -350 0 -330 Q-16 -350 0 ${-330 - 60 * fl} Z`} fill="#ffffff" /></g>
      : [0, 1, 2].map(i => { const p = (t * 0.6 + i / 3) % 1; return <path key={i} d={`M${-4 + 10 * Math.sin(p * 9)} ${-340 - p * 200} q14 -20 0 -40`} stroke="#8a8a8a" strokeWidth={5} fill="none" opacity={0.6 * (1 - p)} />; })}
  </svg>);
};
// Salón comunal: paredes crema, baldosa, sillas Rimax apiladas, mesa; a la derecha la puerta de vidrio que da al andén (con faroles)
export const Salon: React.FC<{t: number; light?: number; red?: number; sky?: string; knock?: number; flame?: number}> = ({t, light = 1, red = 0, sky = 'night', knock = 0, flame = 1}) => { const c = SKY[sky] || SKY.night;
  return (<SV><Defs />
    <defs><linearGradient id={`sl-${sky}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient></defs>
    <rect width="1080" height="1920" fill="#e8dcc0" />
    <rect y="1000" width="1080" height="320" fill="#c8b48e" />
    <rect x={560} y={420} width={480} height={900} fill={`url(#sl-${sky})`} />
    <rect x={560} y={1150} width={480} height={170} fill="#24262c" />
    <g transform={`translate(${Math.sin(t * 47) * 5 * knock},0)`}><FarolRow t={t} y={1200} n={4} s={0.75} x0={570} x1={1030} flame={flame} /></g>
    {[...Array(6)].map((_, i) => <g key={i} transform={`translate(${40},${1150 - i * 34})`}>
      <path d="M0 0 L20 -200 L170 -200 L190 0 M10 -90 L180 -90" stroke="#f4f4f0" strokeWidth={16} fill="none" strokeLinejoin="round" />
      <path d="M0 0 L20 -200 L170 -200 L190 0" stroke="#0c0c10" strokeWidth={3} fill="none" opacity={0.4} /></g>)}
    <rect x={250} y={1040} width={280} height={24} fill="#8a6a4a" stroke="#0c0c10" strokeWidth={5} />
    {[270, 500].map(lx => <rect key={lx} x={lx} y={1064} width={14} height={250} fill="#6a4a2a" />)}
    <rect y="1320" width="1080" height="600" fill="#b8a888" />
    {[...Array(12)].map((_, i) => <line key={'fv' + i} x1={i * 100 - 40} y1={1320} x2={(i - 5.5) * 220 + 540} y2={1920} stroke="#9a8a6a" strokeWidth={4} />)}
    {[1380, 1480, 1630, 1840].map(y => <line key={y} x1={0} y1={y} x2={1080} y2={y} stroke="#9a8a6a" strokeWidth={4} />)}
    <Tubes t={t} light={light} y={150} n={3} />
    {red > 0 && <rect width="1080" height="1920" fill="#ff0010" opacity={0.18 * red} />}
    <rect width="1080" height="1920" fill="#000" opacity={0.65 * (1 - light)} />
  </SV>); };
// Vidrio y marco de la puerta del salón (va ENCIMA de los zombis que están afuera). prints = manos marcadas en el vidrio
export const SalonGlass: React.FC<{t: number; prints?: number; knock?: number; light?: number}> = ({t, prints = 0, knock = 0, light = 1}) => { const dx = Math.sin(t * 47) * 5 * knock;
  return (<SV><g transform={`translate(${dx},0)`}>
    <rect x={560} y={420} width={480} height={900} fill="#9ec4e0" opacity={0.14} />
    <line x1={620} y1={1000} x2={820} y2={600} stroke="#ffffff" strokeWidth={22} opacity={0.12} /><line x1={700} y1={1150} x2={960} y2={640} stroke="#ffffff" strokeWidth={10} opacity={0.1} />
    {prints > 0 && [...Array(7)].map((_, i) => { const x = 610 + random('hp' + i) * 380, y = 640 + random('hq' + i) * 560;
      return <g key={i} opacity={prints * 0.7} transform={`translate(${x},${y}) rotate(${(random('hr' + i) - 0.5) * 40})`}>
        <ellipse cx={0} cy={0} rx={30} ry={36} fill="#7a8a70" />{[-24, -8, 8, 24].map(fx => <rect key={fx} x={fx - 6} y={-80} width={12} height={46} rx={6} fill="#7a8a70" />)}
        <rect x={26} y={-20} width={12} height={34} rx={6} fill="#7a8a70" transform="rotate(-40 26 -20)" /></g>; })}
    <rect x={548} y={408} width={504} height={924} fill="none" stroke="#3a3c42" strokeWidth={26} />
    <line x1={800} y1={420} x2={800} y2={1320} stroke="#3a3c42" strokeWidth={18} />
    <rect x={770} y={820} width={14} height={110} rx={5} fill="#c7ccd3" /><rect x={816} y={820} width={14} height={110} rx={5} fill="#c7ccd3" />
  </g>{light < 1 && <rect x={540} y={400} width={520} height={940} fill="#000" opacity={0.3 * (1 - light)} />}</SV>); };
// Silla Rimax blanca (x = centro, y = piso). tape = cinta de embalar; empty = solo la silla
export const Rimax: React.FC<{x: number; y: number; s?: number; tape?: number; torn?: number}> = ({x, y, s = 1, tape = 0, torn = 0}) => (
  <svg viewBox="-200 -520 400 540" style={{position: 'absolute', left: x - 200 * s, top: y - 520 * s, width: 400 * s, height: 540 * s, overflow: 'visible'}}>
    <path d="M-120 -500 Q0 -540 120 -500 L110 -260 L-110 -260 Z" fill="#f4f4f0" stroke="#0c0c10" strokeWidth={8} />
    {[-60, 0, 60].map(k => <rect key={k} x={k - 10} y={-470} width={20} height={150} rx={8} fill="#d8d8d2" />)}
    <path d="M-160 -270 L160 -270 L150 -220 L-150 -220 Z" fill="#f4f4f0" stroke="#0c0c10" strokeWidth={8} />
    <path d="M-140 -220 L-170 0 M140 -220 L170 0 M-100 -220 L-90 0 M100 -220 L90 0" stroke="#f4f4f0" strokeWidth={26} strokeLinecap="round" />
    <path d="M-140 -220 L-170 0 M140 -220 L170 0" stroke="#0c0c10" strokeWidth={3} opacity={0.3} />
    {tape > 0 && [-430, -330].map(ty => <rect key={ty} x={-130} y={ty} width={260} height={34} fill="#a88a5a" opacity={tape * 0.95} stroke="#0c0c10" strokeWidth={3} />)}
    {torn > 0 && [-430, -330].map(ty => <g key={'t' + ty} opacity={torn}><path d={`M-130 ${ty} l60 0 l-10 30 l20 40 l-50 -10 Z`} fill="#a88a5a" stroke="#0c0c10" strokeWidth={3} />
      <path d={`M130 ${ty} l-50 0 l10 50 l-30 30 l70 -20 Z`} fill="#a88a5a" stroke="#0c0c10" strokeWidth={3} /></g>)}
  </svg>);
// Llavero (over= de Char: va colgado del cuello)
export const KEYS_NECK = (<g>
  <path d="M470 470 Q540 640 620 470" stroke="#8a6a2a" strokeWidth={8} fill="none" />
  <circle cx={545} cy={640} r={30} fill="none" stroke="#c7ccd3" strokeWidth={10} />
  {[-1, 0, 1].map(k => <g key={k} transform={`rotate(${k * 25} 545 660)`}><rect x={535} y={660} width={20} height={90} rx={4} fill="#e0c060" stroke="#0c0c10" strokeWidth={4} />
    <rect x={555} y={720} width={18} height={10} fill="#e0c060" /></g>)}</g>);
// Piscina del conjunto al amanecer, vista desde arriba en perspectiva. float = cuerpos flotando boca abajo; frame = marco de la ventana
export const WindowFrame = () => (<SV><rect width="1080" height="240" fill="#d8ccb0" /><rect width="90" height="1920" fill="#d8ccb0" /><rect x="990" width="90" height="1920" fill="#d8ccb0" />
  <rect y="1760" width="1080" height="160" fill="#d8ccb0" /><rect x={90} y={240} width={900} height={1520} fill="none" stroke="#3a3c42" strokeWidth={20} />
  <line x1="540" y1="240" x2="540" y2="1760" stroke="#3a3c42" strokeWidth={16} /></SV>);
export const Pool: React.FC<{t: number; sky?: string; float?: number; frame?: boolean; red?: number}> = ({t, sky = 'dawn', float = 1, frame = false, red = 0}) => { const c = SKY[sky] || SKY.night;
  return (<SV><Defs />
    <defs><linearGradient id={`pl-${sky}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient>
      <linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a9ab0" /><stop offset="1" stopColor="#1a6a8a" /></linearGradient></defs>
    <rect width="1080" height="1920" fill={`url(#pl-${sky})`} />
    <Torre x={-60} top={300} w={360} lit={0.1} seed={5} day={sky === 'day'} /><Torre x={780} top={260} w={360} lit={0.1} seed={6} day={sky === 'day'} />
    <rect y="900" width="1080" height="1020" fill="#c8c0b0" />
    {[...Array(14)].map((_, i) => <line key={i} x1={0} y1={900 + i * 75} x2={1080} y2={900 + i * 75} stroke="#b0a898" strokeWidth={3} />)}
    <Palma x={160} y={1000} s={0.8} t={t} /><Palma x={950} y={980} s={0.85} t={t + 1} />
    <polygon points="230,1020 850,1020 1020,1700 60,1700" fill="url(#water)" stroke="#e8e4da" strokeWidth={22} />
    {[...Array(6)].map((_, i) => { const y = 1080 + i * 110 + 8 * Math.sin(t * 2 + i); return <path key={i} d={`M${200 - i * 25} ${y} q60 -14 120 0 t120 0 t120 0 t120 0 t120 0 t120 0`} stroke="#8ad8e8" strokeWidth={5} fill="none" opacity={0.35} />; })}
    {float > 0 && [...Array(7)].map((_, i) => { const x = 300 + random('px' + i) * 480, y = 1110 + random('py' + i) * 480, s = 0.7 + (y - 1100) / 900, b = 5 * Math.sin(t * 1.8 + i);
      return <g key={i} opacity={float} transform={`translate(${x},${y + b}) scale(${s}) rotate(${(random('pr' + i) - 0.5) * 60})`}>
        <ellipse cx={0} cy={0} rx={90} ry={34} fill={['#1f3a78', '#8a1a20', '#4a4f5a', '#c8b040', '#e8e8e8', '#2e8b57', '#7d3c98'][i]} stroke="#0c0c10" strokeWidth={5} />
        <circle cx={-100} cy={0} r={28} fill="#3a2a1a" stroke="#0c0c10" strokeWidth={5} />
        <rect x={60} y={-30} width={90} height={18} rx={9} fill="#2a2c34" /><rect x={60} y={12} width={90} height={18} rx={9} fill="#2a2c34" /></g>; })}
    {red > 0 && <rect width="1080" height="1920" fill="#ff0010" opacity={0.18 * red} />}
    {frame && <g><rect width="1080" height="240" fill="#d8ccb0" /><rect width="90" height="1920" fill="#d8ccb0" /><rect x="990" width="90" height="1920" fill="#d8ccb0" />
      <rect y="1760" width="1080" height="160" fill="#d8ccb0" /><rect x={90} y={240} width={900} height={1520} fill="none" stroke="#3a3c42" strokeWidth={20} />
      <line x1="540" y1="240" x2="540" y2="1760" stroke="#3a3c42" strokeWidth={16} /></g>}
  </SV>); };
// Agua de la piscina por delante (tapa las piernas de los que están adentro). y = superficie
export const PoolFront: React.FC<{t: number; y: number}> = ({t, y}) => (<SV>
  <path d={`M0 ${y} ${[...Array(10)].map((_, i) => `Q${i * 120 + 60} ${y + 14 * Math.sin(t * 3 + i)} ${(i + 1) * 120} ${y}`).join(' ')} L1080 1920 L0 1920 Z`} fill="#1f80a0" opacity={0.86} />
  <path d={`M0 ${y} ${[...Array(10)].map((_, i) => `Q${i * 120 + 60} ${y + 14 * Math.sin(t * 3 + i)} ${(i + 1) * 120} ${y}`).join(' ')}`} stroke="#9ae0f0" strokeWidth={8} fill="none" opacity={0.7} />
</SV>);
// Escalera de la torre a oscuras: tramos de concreto, baranda, puerta metálica en el descanso. bang = la puerta golpea;
// beam = linterna del celular (x del haz, 0 = apagada)
export const Stairwell: React.FC<{t: number; bang?: number; beam?: number; bx?: number; red?: number}> = ({t, bang = 0, beam = 1, bx = 540, red = 0}) => { const dx = Math.sin(t * 55) * 10 * bang;
  return (<SV><Defs />
    <defs><mask id="beam"><rect width="1080" height="1920" fill="white" />
      <polygon points={`${bx - 40},1920 ${bx + 40},1920 ${bx + 420},500 ${bx - 420},500`} fill="black" opacity={0.85 * beam} filter="url(#blur6)" />
      <ellipse cx={bx} cy={900} rx={460} ry={520} fill="black" opacity={0.5 * beam} filter="url(#blur6)" /></mask></defs>
    <rect width="1080" height="1920" fill="#5a5c62" />
    <rect y="1240" width="1080" height="680" fill="#6a6c70" />
    {[...Array(8)].map((_, i) => <g key={'s' + i}><rect x={20 + i * 62} y={1240 - (i + 1) * 62} width={620 - i * 62} height={62} fill={i % 2 ? '#7a7c80' : '#6e7074'} stroke="#3a3c40" strokeWidth={4} /></g>)}
    <path d="M60 1180 L560 680" stroke="#2a2c30" strokeWidth={14} /><path d="M60 1240 L60 1180 M310 990 L310 930 M560 740 L560 680" stroke="#2a2c30" strokeWidth={10} />
    <rect x={640} y={730} width={440} height={30} fill="#7a7c80" stroke="#3a3c40" strokeWidth={4} /><rect x={640} y={760} width={440} height={480} fill="#4a4c50" />
    <g transform={`translate(${dx},0)`}><rect x={720} y={300} width={260} height={440} fill="#7a3a2a" stroke="#0c0c10" strokeWidth={10} />
      <rect x={745} y={330} width={210} height={100} fill="#6a3224" stroke="#0c0c10" strokeWidth={4} /><circle cx={748} cy={540} r={15} fill="#c7ccd3" stroke="#0c0c10" strokeWidth={4} />
      <rect x={720} y={734} width={260} height={8} fill={bang > 0 ? '#ff4a3a' : '#0c0c10'} opacity={bang > 0 ? 0.7 : 1} /></g>
    {red > 0 && <rect width="1080" height="1920" fill="#ff0010" opacity={0.18 * red} />}
    <rect width="1080" height="1920" fill="#000" opacity={0.92} mask="url(#beam)" />
  </SV>); };
// Carro parqueado (x = centro, y = piso)
export const Car: React.FC<{x: number; y: number; s?: number; col?: string; flip?: boolean}> = ({x, y, s = 1, col = '#8a8c90', flip = false}) => (
  <svg viewBox="-300 -230 600 240" style={{position: 'absolute', left: x - 300 * s, top: y - 230 * s, width: 600 * s, height: 240 * s, overflow: 'visible', transform: flip ? 'scaleX(-1)' : undefined}}>
    <path d="M-280 -40 L-270 -120 L-150 -130 L-90 -210 L110 -210 L180 -130 L270 -115 L285 -40 Z" fill={col} stroke="#0c0c10" strokeWidth={8} />
    <path d="M-80 -195 L-10 -195 L-10 -135 L-130 -135 Z M10 -195 L100 -195 L160 -135 L10 -135 Z" fill="#2a3440" />
    {[-170, 170].map(wx => <g key={wx}><circle cx={wx} cy={-30} r={50} fill="#15161a" /><circle cx={wx} cy={-30} r={20} fill="#6a6c72" /></g>)}
    <rect x={250} y={-110} width={30} height={20} fill="#f0e0a0" /><rect x={-282} y={-110} width={22} height={20} fill="#a02020" />
  </svg>);
// Sótano con carros y columnas, luces que titilan
export const Sotano: React.FC<{t: number; light?: number; red?: number}> = ({t, light = 0.6, red = 0}) => (<SV><Defs />
  <rect width="1080" height="1920" fill="#14161c" /><rect y="1150" width="1080" height="770" fill="#26282e" />
  <rect y="180" width="1080" height="60" fill="#1e2026" />
  {[0, 1, 2, 3].map(i => <rect key={i} x={60 + i * 280} y={1150} width={12} height={770} fill="#e6c840" opacity={0.45} />)}
  {[100, 540, 980].map(x => <g key={x}><rect x={x - 40} y={240} width={80} height={910} fill="#30333a" stroke="#0c0c10" strokeWidth={5} />
    <rect x={x - 40} y={900} width={80} height={60} fill="#e6c840" opacity={0.5} /><rect x={x - 40} y={980} width={80} height={60} fill="#1a1a1a" opacity={0.6} /></g>)}
  <Tubes t={t} light={light} y={270} n={3} />
  {red > 0 && <rect width="1080" height="1920" fill="#ff0010" opacity={0.18 * red} />}
  <rect width="1080" height="1920" fill="#000" opacity={0.6 * (1 - light)} />
</SV>);
// Retén del Ejército en la Autopista Sur al atardecer: cerros de Cali con las tres cruces, barricada, reflector
export const Checkpoint: React.FC<{t: number; sky?: string; light?: number}> = ({t, sky = 'dusk', light = 1}) => { const c = SKY[sky] || SKY.night;
  return (<SV><Defs />
    <defs><linearGradient id={`ck-${sky}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient></defs>
    <rect width="1080" height="1920" fill={`url(#ck-${sky})`} />
    <path d="M-20 900 Q160 560 360 640 Q520 420 700 560 Q860 470 1100 640 L1100 1000 L-20 1000 Z" fill="#1c2430" />
    {[[620, 470], [660, 455], [700, 470]].map(([x, y], i) => <path key={i} d={`M${x} ${y} v-70 M${x - 18} ${y - 48} h36`} stroke="#d8dcea" strokeWidth={8} />)}
    {[...Array(8)].map((_, i) => { const h = 160 + ((i * 97) % 200); return <rect key={i} x={i * 140 - 20} y={1000 - h} width={120} height={h} fill="#10141c" />; })}
    <rect y="1000" width="1080" height="80" fill="#4a4e57" stroke="#0c0c10" strokeWidth={6} />
    <rect y="1080" width="1080" height="840" fill="#2a2c32" />
    {[...Array(5)].map((_, i) => <rect key={i} x={i * 260 - 40} y={1500} width={150} height={16} fill="#e8e8e8" opacity={0.5} />)}
    <g><rect x={40} y={1200} width={420} height={60} fill="#e8e8e8" stroke="#0c0c10" strokeWidth={6} />
      {[0, 1, 2, 3].map(i => <polygon key={i} points={`${60 + i * 100},1200 ${110 + i * 100},1200 ${80 + i * 100},1260 ${30 + i * 100},1260`} fill="#c8202a" />)}
      {[80, 420].map(lx => <rect key={lx} x={lx} y={1260} width={16} height={90} fill="#3a3c42" />)}</g>
    <circle cx={980} cy={420} r={34 + 3 * Math.sin(t * 5)} fill="#fffbe8" opacity={light} /><circle cx={980} cy={420} r={260} fill="#fff6d0" opacity={0.14 * light} />
    <polygon points="980,420 560,1600 1180,1600" fill="#fff6d0" opacity={0.07 * light} />
  </SV>); };
// Primer plano de un brazo: scratch = arañazos (morados con el tiempo, 0..1); grip = mano gris con uñas que aprieta; beam = linterna
export const ArmCloseup: React.FC<{t: number; skin?: string; sleeve?: string; scratch?: number; purple?: number; grip?: number; beam?: number}> = ({t, skin = '#d49b74', sleeve = '#e05a9a', scratch = 0, purple = 0, grip = 0, beam = 0}) => (<SV>
  <rect width="1080" height="1920" fill="#0a0b10" />
  {beam > 0 && <ellipse cx={540} cy={960} rx={600} ry={520} fill="#fff6d0" opacity={0.12 * beam} />}
  <g transform="rotate(-12 540 960)">
    <rect x={-100} y={780} width={1300} height={360} rx={170} fill={skin} stroke="#0c0c10" strokeWidth={12} />
    <rect x={-100} y={760} width={360} height={400} rx={40} fill={sleeve} stroke="#0c0c10" strokeWidth={12} />
    <ellipse cx={1120} cy={960} rx={160} ry={190} fill={skin} stroke="#0c0c10" strokeWidth={12} />
    {scratch > 0 && [0, 1, 2, 3].map(i => <path key={i} d={`M${470 + i * 70} ${850 + i * 6} q30 ${120 * scratch} ${70} ${230 * scratch}`} stroke={purple > 0.5 ? '#5a2a6a' : '#b01818'} strokeWidth={18} fill="none" strokeLinecap="round" />)}
    {purple > 0 && <ellipse cx={600} cy={960} rx={230} ry={150} fill="#5a2a6a" opacity={0.35 * purple} />}
    {purple > 0 && [...Array(10)].map((_, i) => { const a = random('vn' + i) * 6.28; return <path key={i} d={`M${600 + Math.cos(a) * 120} ${960 + Math.sin(a) * 80} q${Math.cos(a) * 60} ${Math.sin(a) * 30 + 20} ${Math.cos(a) * 180} ${Math.sin(a) * 100}`} stroke="#3a1a4a" strokeWidth={6} fill="none" opacity={0.6 * purple} />; })}
  </g>
  {grip > 0 && <g transform={`translate(0,${-260 * (1 - grip)})`} opacity={Math.min(1, grip * 2)}>
    <path d="M380 520 L460 900 L780 900 L820 520 Z" fill="#7f9479" stroke="#0c0c10" strokeWidth={12} />
    {[0, 1, 2, 3].map(i => <g key={i}><rect x={430 + i * 90} y={860} width={70} height={230} rx={34} fill="#7f9479" stroke="#0c0c10" strokeWidth={10} />
      <path d={`M${438 + i * 90} 1070 l27 60 l27 -60 Z`} fill="#e6dcbc" stroke="#0c0c10" strokeWidth={5} /></g>)}
    <path d="M400 520 L380 300 M800 520 L830 300" stroke="#3a3c42" strokeWidth={30} />
  </g>}
</SV>);
// Mano envuelta en un trapo (primer plano). col pasa de blanco a negro; drip = gotas
export const RagHand: React.FC<{t: number; col?: string; drip?: number; skin?: string}> = ({t, col = '#e8e4da', drip = 0, skin = '#c68a62'}) => (<SV>
  <rect width="1080" height="1920" fill="#0a0b10" />
  <rect x={430} y={1250} width={260} height={700} rx={60} fill="#7d3c98" stroke="#0c0c10" strokeWidth={12} />
  <rect x={460} y={1050} width={210} height={260} rx={50} fill={skin} stroke="#0c0c10" strokeWidth={12} />
  <path d="M380 1100 Q360 760 560 700 Q760 720 740 1100 Q560 1180 380 1100 Z" fill={col} stroke="#0c0c10" strokeWidth={12} />
  {[0, 1, 2].map(i => <path key={i} d={`M${400 + i * 20} ${900 + i * 70} Q560 ${860 + i * 70} ${720 - i * 10} ${920 + i * 70}`} stroke="#0c0c10" strokeWidth={5} fill="none" opacity={0.35} />)}
  {[0, 1, 2, 3].map(i => <rect key={'f' + i} x={420 + i * 75} y={600 - (i === 1 || i === 2 ? 40 : 0)} width={62} height={150} rx={30} fill="#8aa082" stroke="#0c0c10" strokeWidth={8} />)}
  {[0, 1, 2, 3].map(i => <path key={'n' + i} d={`M${428 + i * 75} ${606 - (i === 1 || i === 2 ? 40 : 0)} l23 -50 l23 50 Z`} fill="#e6dcbc" stroke="#0c0c10" strokeWidth={4} />)}
  {drip > 0 && [0, 1, 2].map(i => { const p = (t * 0.8 + i / 3) % 1; return <ellipse key={i} cx={520 + i * 50} cy={1130 + p * 500} rx={12} ry={18} fill="#1a0a0a" opacity={drip * (1 - p)} />; })}
</SV>);
// Celular con un audio de WhatsApp (sin texto): burbuja verde con onda que avanza. play 0..1
export const PhoneAudio: React.FC<{t: number; play?: number}> = ({t, play = 0}) => (<SV>
  <rect width="1080" height="1920" fill="#0a0b10" />
  <ellipse cx={540} cy={960} rx={520} ry={700} fill="#9ad0ff" opacity={0.08} />
  <rect x={250} y={380} width={580} height={1160} rx={70} fill="#15161a" stroke="#0c0c10" strokeWidth={10} />
  <rect x={280} y={440} width={520} height={1040} rx={30} fill="#e8dfd2" />
  <rect x={280} y={440} width={520} height={110} fill="#1f6a5a" /><circle cx={340} cy={495} r={32} fill="#c8d0d8" />
  <rect x={390} y={470} width={180} height={20} rx={10} fill="#e8f0ea" opacity={0.8} />
  <g transform="translate(330,900)"><rect x={0} y={0} width={440} height={150} rx={30} fill="#d8f8c8" stroke="#0c0c10" strokeWidth={4} />
    <polygon points="40,45 40,105 90,75" fill="#4a5a60" />
    {[...Array(22)].map((_, i) => { const h = 16 + 50 * Math.abs(Math.sin(i * 1.7 + 0.5)) * (i / 22 < play ? 0.8 + 0.2 * Math.sin(t * 20 + i) : 1);
      return <rect key={i} x={120 + i * 13} y={75 - h / 2} width={7} height={h} rx={3} fill={i / 22 < play ? '#1f8a5a' : '#8aa0a0'} />; })}
    <circle cx={120 + 286 * play} cy={75} r={13} fill="#1f8a5a" /></g>
  <rect x={190} y={1250} width={220} height={420} rx={100} fill="#d49b74" stroke="#0c0c10" strokeWidth={10} transform="rotate(-20 300 1460)" />
</SV>);
