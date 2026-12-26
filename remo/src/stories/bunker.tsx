// «El búnker a mitad de precio» — TERROR CORTO (26-dic, tendencia «doomsday»). Guion en stories/bunker/.
// Formato: tour del búnker cuarto por cuarto + cámara de seguridad. Cuadro 0 = final (bucle): la cámara del pasillo con seis sombras detrás de mí.
// En cada cuarto hay una sombra escondida al fondo, para volver a verlo.
import React from 'react';
import {Meta, TL, ramp, ease} from '../kit';
import {Cam, Banner} from '../info';
import {Tag} from '../deep';
import p1 from '../data/bunker_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const V: React.FC<{children: any; bg?: string}> = ({children, bg}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible', background: bg}}>{children}</svg>;
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * Math.max(0, Math.min(1, k));
const CONC = '#3a3f39', CONC2 = '#2a2e29', DARK = '#0b0e0c', AMBER = '#ffcf7a', RUST = '#8a4b2a', HOOD = '#d9672b';

// ---------- piezas ----------
// sombra de persona, de pie (sin cara), respira apenas
const Sombra: React.FC<{t: number; x: number; y: number; s?: number; a?: number; i?: number}> = ({t, x, y, s = 1, a = 1, i = 0}) => {
  const b = Math.sin(t * 1.6 + i * 1.7) * 2.5;
  return (<g transform={`translate(${x},${y}) scale(${s})`} opacity={a}>
    <ellipse cx={0} cy={4} rx={70} ry={12} fill="#000" opacity={0.35} />
    <path d={`M-58 0 L-50 ${-250 + b} Q-62 ${-300 + b} -30 ${-330 + b} L30 ${-330 + b} Q62 ${-300 + b} 50 ${-250 + b} L58 0 Z`} fill="#050706" />
    <rect x={-17} y={-358 + b} width={34} height={36} fill="#050706" />
    <ellipse cx={0} cy={-392 + b} rx={36} ry={44} fill="#050706" />
    <path d={`M-30 ${-325 + b} L-78 ${-150 + b} L-64 ${-146 + b} L-22 ${-290 + b}`} fill="#050706" />
    <path d={`M30 ${-325 + b} L78 ${-150 + b} L64 ${-146 + b} L22 ${-290 + b}`} fill="#050706" />
  </g>);
};
// yo, de espaldas, con el celular en la mano (capucha naranja)
const Yo: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => {
  const b = Math.sin(t * 2.1) * 2;
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={80} ry={14} fill="#000" opacity={0.4} />
    <path d="M-34 0 L-30 -150 L-4 -150 L-6 0 Z M34 0 L30 -150 L4 -150 L6 0 Z" fill="#26303f" />
    <path d={`M-70 ${-140 + b} Q-78 ${-300 + b} -40 ${-330 + b} L40 ${-330 + b} Q78 ${-300 + b} 70 ${-140 + b} Z`} fill={HOOD} stroke="#5a2a10" strokeWidth={5} />
    <path d={`M-42 ${-332 + b} Q0 ${-300 + b} 42 ${-332 + b} Q30 ${-380 + b} 0 ${-384 + b} Q-30 ${-380 + b} -42 ${-332 + b} Z`} fill="#b8541f" />
    <ellipse cx={0} cy={-388 + b} rx={34} ry={40} fill="#2a1a12" />
    <ellipse cx={-36} cy={-384 + b} rx={7} ry={12} fill="#c98b62" /><ellipse cx={36} cy={-384 + b} rx={7} ry={12} fill="#c98b62" />
    <path d={`M-70 ${-280 + b} L-88 ${-180 + b} L-40 ${-200 + b}`} fill={HOOD} stroke="#5a2a10" strokeWidth={5} />
    <path d={`M70 ${-280 + b} L88 ${-180 + b} L40 ${-200 + b}`} fill={HOOD} stroke="#5a2a10" strokeWidth={5} />
    <rect x={-22} y={-215 + b} width={44} height={14} rx={4} fill="#a9e6ff" opacity={0.6} />
  </g>);
};
// lámpara de jaula que parpadea
const Lampara: React.FC<{t: number; x: number; y: number; s?: number; i?: number}> = ({t, x, y, s = 1, i = 0}) => {
  const on = (Math.sin(t * 23 + i) > -0.92 && rnd(Math.floor(t * 9) + i * 7) > 0.06) ? 1 : 0.25;
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={60} rx={260} ry={150} fill={AMBER} opacity={0.08 * on} />
    <rect x={-6} y={-40} width={12} height={40} fill="#222" />
    <ellipse cx={0} cy={14} rx={26} ry={30} fill={AMBER} opacity={on} />
    {[-18, -6, 6, 18].map(dx => <line key={dx} x1={dx} y1={-10} x2={dx * 1.2} y2={42} stroke="#333" strokeWidth={4} />)}
  </g>);
};
// pasillo de concreto en perspectiva (punto de fuga en 540,760)
const Pasillo: React.FC<{t: number}> = ({t}) => (<g>
  <rect width={1080} height={1920} fill={DARK} />
  <polygon points="0,0 1080,0 700,640 380,640" fill="#22261f" />
  <polygon points="0,0 380,640 380,900 0,1920" fill={CONC} />
  <polygon points="1080,0 700,640 700,900 1080,1920" fill={CONC2} />
  <polygon points="0,1920 380,900 700,900 1080,1920" fill="#30352f" />
  <rect x={380} y={640} width={320} height={260} fill="#101310" />
  <rect x={470} y={700} width={140} height={200} fill="#1a1d19" stroke="#000" strokeWidth={4} />
  {[0.2, 0.45, 0.7].map((k, j) => <line key={j} x1={lerp(0, 380, k)} y1={lerp(1920, 900, k)} x2={lerp(1080, 700, k)} y2={lerp(1920, 900, k)} stroke="#262a25" strokeWidth={4} />)}
  <path d="M0 260 L380 690" stroke={RUST} strokeWidth={22} /><path d="M0 330 L380 715" stroke="#5c6b5a" strokeWidth={14} />
  <path d="M1080 300 L700 700" stroke="#5c6b5a" strokeWidth={18} />
  <polygon points="120,700 250,780 250,1290 120,1470" fill="#1c201b" stroke="#000" strokeWidth={4} />
  <polygon points="960,700 830,780 830,1290 960,1470" fill="#1c201b" stroke="#000" strokeWidth={4} />
  <Lampara t={t} x={540} y={150} s={1.2} /><Lampara t={t} x={540} y={520} s={0.6} i={3} />
</g>);
// filtro de cámara de seguridad: verde, ruido, líneas, REC
const CCTV: React.FC<{t: number; children: any}> = ({t, children}) => {
  const f = Math.floor(t * 12);
  return (<V bg={DARK}>
    <defs><filter id="cctv"><feColorMatrix type="matrix" values="0.25 0.45 0.1 0 0  0.35 0.6 0.15 0 0.03  0.2 0.35 0.1 0 0  0 0 0 1 0" /></filter></defs>
    <g filter="url(#cctv)">{children}</g>
    {[...Array(90)].map((_, i) => <rect key={i} x={rnd(i + f * 91) * 1080} y={rnd(i * 3 + f * 17) * 1920} width={2 + rnd(i + f) * 8} height={2} fill="#cfe8c9" opacity={0.35} />)}
    {[...Array(64)].map((_, i) => <rect key={'l' + i} x={0} y={i * 30} width={1080} height={3} fill="#000" opacity={0.22} />)}
    <rect x={0} y={((t * 260) % 2100) - 120} width={1080} height={90} fill="#cfe8c9" opacity={0.05} />
    <circle cx={86} cy={128} r={18} fill="#ff3030" opacity={Math.sin(t * 6) > 0 ? 1 : 0.2} />
    <text x={118} y={142} fontFamily="Courier New" fontWeight={700} fontSize={44} fill="#e6f2e0">REC</text>
    <text x={994} y={142} textAnchor="end" fontFamily="Courier New" fontWeight={700} fontSize={40} fill="#e6f2e0">CAM 03 · PASILLO</text>
    <text x={994} y={1850} textAnchor="end" fontFamily="Courier New" fontWeight={700} fontSize={40} fill="#e6f2e0">{`03:${String(12 + Math.floor(t / 60)).padStart(2, '0')}:${String(Math.floor(t) % 60).padStart(2, '0')}`}</text>
    <rect x={20} y={20} width={1040} height={1880} fill="none" stroke="#e6f2e0" strokeWidth={4} opacity={0.5} />
  </V>);
};
// la toma de la cámara: yo de espaldas al fondo y las seis sombras detrás de mí (más cerca de la cámara)
const SEIS = [[190, 1430, 1.0], [365, 1370, 0.93], [715, 1370, 0.93], [890, 1430, 1.0], [280, 1660, 1.15], [800, 1670, 1.15]];
const TomaPasillo: React.FC<{t: number; n?: number; a?: number}> = ({t, n = 6, a = 1}) => (<CCTV t={t}>
  <Pasillo t={t} />
  <Yo t={t} x={540} y={1090} s={0.78} />
  {SEIS.slice(0, n).map(([x, y, s], i) => <Sombra key={i} t={t} x={x} y={y} s={s} a={a} i={i} />)}
</CCTV>);

// exterior: la escotilla en la colina, al atardecer, con el letrero de venta
const Exterior: React.FC<{t: number}> = ({t}) => (<V>
  <defs><linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a1838" /><stop offset="0.55" stopColor="#c4553a" /><stop offset="1" stopColor="#f0a35a" /></linearGradient></defs>
  <rect width={1080} height={1920} fill="url(#cielo)" />
  <circle cx={760} cy={960} r={120} fill="#ffd38a" opacity={0.85} />
  <path d="M-100 1150 Q540 860 1180 1150 L1180 1920 L-100 1920 Z" fill="#2c3a24" />
  <path d="M-100 1300 Q540 1100 1180 1300 L1180 1920 L-100 1920 Z" fill="#1f2a19" />
  {[...Array(40)].map((_, i) => <path key={i} d={`M${rnd(i) * 1080} ${1240 + rnd(i + 9) * 600} l6 -34 l6 34`} stroke="#3b4d2c" strokeWidth={4} fill="none" />)}
  <path d="M330 1250 L330 1060 Q540 960 750 1060 L750 1250 Z" fill="#6b706a" stroke="#222" strokeWidth={6} />
  <path d="M420 1250 L420 1110 Q540 1060 660 1110 L660 1250 Z" fill="#2d322d" stroke="#111" strokeWidth={6} />
  <circle cx={540} cy={1170} r={40} fill="none" stroke="#9aa09a" strokeWidth={10} />
  <path d="M500 1170 L580 1170 M540 1130 L540 1210" stroke="#9aa09a" strokeWidth={8} />
  <polygon points="420,1110 660,1110 640,1100 440,1100" fill="#000" opacity={0.3} />
  <rect x={150} y={1150} width={14} height={260} fill="#4a3220" />
  <g transform={`rotate(${-4 + Math.sin(t * 2) * 1.5} 157 1160)`}>
    <rect x={40} y={1040} width={250} height={150} rx={10} fill="#f4ead2" stroke="#222" strokeWidth={6} />
    <text x={165} y={1100} textAnchor="middle" fontFamily="Archivo Black" fontSize={44} fill="#222">SE VENDE</text>
    <text x={165} y={1162} textAnchor="middle" fontFamily="Archivo Black" fontSize={54} fill="#c4302b">−50 %</text>
  </g>
</V>);

// la puerta de acero redonda, con el volante que gira; en la mirilla, una cara (escondida)
const Puerta: React.FC<{t: number; spin: number; shut: number}> = ({t, spin, shut}) => (<V bg={DARK}>
  <rect width={1080} height={1920} fill={CONC2} />
  {[...Array(14)].map((_, i) => <path key={i} d={`M${rnd(i) * 1080} ${rnd(i + 3) * 1920} l${30 + rnd(i) * 60} ${10 + rnd(i + 1) * 30}`} stroke="#1d201c" strokeWidth={3} />)}
  <circle cx={540} cy={960} r={420} fill="#232622" />
  <g transform={`translate(${shut * -8} 0)`}>
    <circle cx={540} cy={960} r={380} fill="#7d8378" stroke="#2a2d29" strokeWidth={14} />
    <circle cx={540} cy={960} r={330} fill="none" stroke="#5c6158" strokeWidth={10} />
    {[...Array(16)].map((_, i) => { const a = (i / 16) * Math.PI * 2; return <circle key={i} cx={540 + Math.cos(a) * 355} cy={960 + Math.sin(a) * 355} r={12} fill="#4a4e47" />; })}
    <circle cx={540} cy={720} r={64} fill="#1b1f1c" stroke="#4a4e47" strokeWidth={12} />
    <ellipse cx={540} cy={728} rx={22} ry={27} fill="#000" opacity={0.85} />
    <path d="M500 700 Q520 690 530 705" stroke="#9fb3ad" strokeWidth={5} fill="none" opacity={0.5} />
    <g transform={`rotate(${spin * 270} 540 1010)`}>
      <circle cx={540} cy={1010} r={150} fill="none" stroke="#3a3d38" strokeWidth={22} />
      {[0, 60, 120].map(a => <rect key={a} x={390} y={1000} width={300} height={20} rx={8} fill="#3a3d38" transform={`rotate(${a} 540 1010)`} />)}
      <circle cx={540} cy={1010} r={44} fill="#2b2e2a" />
    </g>
  </g>
  <Lampara t={t} x={880} y={330} s={0.9} i={5} />
</V>);

// despensa: estantes con latas (la mitad vacía) y latas abiertas en el piso; sombra al fondo del pasillo de estantes
const Despensa: React.FC<{t: number; empty: number}> = ({t, empty}) => {
  const lata = (x: number, y: number, c: string, k: string) => (<g key={k}>
    <rect x={x - 26} y={y - 70} width={52} height={70} rx={6} fill={c} stroke="#1b1b1b" strokeWidth={4} />
    <rect x={x - 26} y={y - 52} width={52} height={22} fill="#f2e6c6" opacity={0.8} /></g>);
  const cols = ['#b84a3a', '#3f7a5a', '#c99a2e', '#4a5f8a'];
  return (<V bg={DARK}>
    <rect width={1080} height={1920} fill="#1b1e1a" />
    <rect x={380} y={560} width={320} height={700} fill="#0b0d0b" />
    <Sombra t={t} x={540} y={1250} s={0.55} a={0.85} i={9} />
    {[0, 1].map(side => <g key={side}>
      {[640, 880, 1120, 1360].map((y, r) => { const x0 = side ? 720 : 40, n = 6;
        return (<g key={y}>
          <rect x={x0} y={y} width={320} height={22} fill="#5b5f57" stroke="#222" strokeWidth={4} />
          {[...Array(n)].map((_, c) => { const idx = side * 24 + r * 6 + c; const gone = rnd(idx + 4) < empty * (side ? 0.9 : 0.35) + (side ? 0.1 : 0);
            return gone ? null : lata(x0 + 30 + c * 52, y, cols[idx % 4], `${side}-${r}-${c}`); })}
        </g>); })}
      <rect x={side ? 1032 : 40} y={600} width={10} height={800} fill="#444" />
    </g>)}
    {[...Array(7)].map((_, i) => <g key={i} transform={`translate(${200 + i * 110 + rnd(i) * 40},${1560 + rnd(i + 2) * 120}) rotate(${-70 + rnd(i) * 140})`} opacity={empty}>
      <rect x={-26} y={-35} width={52} height={70} rx={6} fill={cols[i % 4]} stroke="#111" strokeWidth={4} />
      <ellipse cx={0} cy={-35} rx={26} ry={9} fill="#ddd" /></g>)}
    <Lampara t={t} x={540} y={300} s={1} i={2} />
  </V>);
};

// cuarto de literas: seis camas destendidas; en una de arriba se ve un bulto bajo la cobija
const Literas: React.FC<{t: number}> = ({t}) => (<V bg={DARK}>
  <rect width={1080} height={1920} fill="#202420" />
  <rect x={0} y={1450} width={1080} height={470} fill="#2c302b" />
  {[190, 540, 890].map((x, i) => <g key={x} transform={`translate(${x} 0) scale(0.92 1) translate(${-x} 0)`}>
    <rect x={x - 160} y={700} width={14} height={780} fill="#555a52" /><rect x={x + 146} y={700} width={14} height={780} fill="#555a52" />
    {[880, 1260].map((y, j) => <g key={y}>
      <rect x={x - 160} y={y} width={320} height={60} rx={10} fill="#d8d2c0" stroke="#222" strokeWidth={4} />
      <path d={`M${x - 150} ${y + 4} Q${x - 40} ${y - 30 - rnd(i * 2 + j) * 25} ${x + 60} ${y + 2} Q${x + 110} ${y - 15} ${x + 150} ${y + 6} L${x + 150} ${y + 40} L${x - 150} ${y + 40} Z`}
        fill={['#6a4a7a', '#3e6a6a', '#7a5a3a'][i]} stroke="#111" strokeWidth={4} />
      <rect x={x - 150} y={y - 26} width={80} height={34} rx={14} fill="#eee8d8" stroke="#222" strokeWidth={3} />
    </g>)}
  </g>)}
  <path d={`M410 878 Q470 ${812 + Math.sin(t * 1.6) * 6} 560 ${818 + Math.sin(t * 1.6) * 6} Q640 824 690 878 Z`} fill="#3e6a6a" stroke="#111" strokeWidth={4} />
  <Lampara t={t} x={540} y={300} s={1.05} i={7} />
</V>);
// el vaso con seis cepillos mojados; las gotas caen
const Cepillos: React.FC<{t: number; t0: number}> = ({t, t0}) => (<V bg={DARK}>
  <rect width={1080} height={1920} fill="#253029" />
  {[...Array(8)].map((_, i) => <rect key={i} x={0} y={i * 240} width={1080} height={4} fill="#1a221d" />)}
  {[...Array(5)].map((_, i) => <rect key={'v' + i} x={i * 270} y={0} width={4} height={1920} fill="#1a221d" />)}
  <path d="M140 1360 L940 1360 L880 1560 L200 1560 Z" fill="#cfd6d0" stroke="#222" strokeWidth={6} />
  <ellipse cx={540} cy={1400} rx={160} ry={26} fill="#6a7570" />
  <path d="M410 1300 L670 1300 L640 920 L440 920 Z" fill="#a9d6e6" opacity={0.55} stroke="#3a4a50" strokeWidth={6} />
  {[...Array(6)].map((_, i) => { const x = 455 + i * 34, tilt = -16 + i * 6.5;
    return (<g key={i} transform={`rotate(${tilt} ${x} 1150)`}>
      <rect x={x - 9} y={640} width={18} height={560} rx={8} fill={['#e4572e', '#2e86ab', '#ffd23f', '#3bb273', '#c1121f', '#7d5ba6'][i]} stroke="#222" strokeWidth={3} />
      <rect x={x - 14} y={600} width={28} height={70} rx={6} fill="#f4f4f4" stroke="#222" strokeWidth={3} />
      {[0, 1].map(k => { const p = ((t - t0) * 0.9 + i * 0.37 + k * 0.5) % 1; return p > 0 ? <ellipse key={k} cx={x} cy={680 + p * 230} rx={6} ry={9} fill="#bfe6ff" opacity={1 - p * 0.6} /> : null; })}
    </g>); })}
</V>);

// el celular en mis manos con el chat del vendedor; en el vidrio de arriba se refleja una sombra detrás de mí
const Chat: React.FC<{t: number; mine: number; dots: number; reply: number; refl?: number}> = ({t, mine, dots, reply, refl = 0.35}) => (<V bg={DARK}>
  <rect width={1080} height={1920} fill="#121512" />
  <Lampara t={t} x={540} y={140} s={0.9} i={11} />
  <g transform={`rotate(-3 540 1000) translate(0 ${Math.sin(t * 2.4) * 4})`}>
    <rect x={250} y={420} width={580} height={1120} rx={70} fill="#0d0f10" stroke="#2a2d30" strokeWidth={12} />
    <rect x={280} y={450} width={520} height={1060} rx={48} fill="#141a1f" />
    <g opacity={refl} transform="translate(560 760) scale(0.5)"><Sombra t={t} x={0} y={0} s={1} i={4} /></g>
    <rect x={280} y={450} width={520} height={110} rx={48} fill="#1e262d" />
    <circle cx={350} cy={505} r={30} fill="#5b6b78" /><text x={400} y={500} fontFamily="Montserrat" fontWeight={800} fontSize={30} fill="#e9eef2">Vendedor</text>
    <text x={400} y={534} fontFamily="Montserrat" fontWeight={600} fontSize={22} fill="#8fa3b0">Búnker · en línea</text>
    {mine > 0 && <g opacity={Math.min(1, mine * 3)}>
      <rect x={400} y={760} width={380} height={120} rx={30} fill="#2f7a4f" />
      <text x={420} y={810} fontFamily="Montserrat" fontWeight={700} fontSize={30} fill="#fff">{'¿Dónde están los'.slice(0, Math.ceil(mine * 16))}</text>
      <text x={420} y={852} fontFamily="Montserrat" fontWeight={700} fontSize={30} fill="#fff">{mine > 0.55 ? 'dueños de antes?'.slice(0, Math.ceil((mine - 0.55) / 0.45 * 16)) : ''}</text>
    </g>}
    {dots > 0 && reply <= 0 && <g><rect x={300} y={930} width={140} height={70} rx={30} fill="#26313a" />
      {[0, 1, 2].map(i => <circle key={i} cx={340 + i * 30} cy={965} r={9} fill="#9fb3c0" opacity={0.4 + 0.6 * (Math.sin(t * 9 - i) > 0 ? 1 : 0)} />)}</g>}
    {reply > 0 && <g opacity={Math.min(1, reply * 3)}>
      <rect x={300} y={930} width={440} height={170} rx={30} fill="#26313a" />
      <text x={322} y={985} fontFamily="Montserrat" fontWeight={700} fontSize={30} fill="#fff">Nunca salieron.</text>
      <text x={322} y={1030} fontFamily="Montserrat" fontWeight={700} fontSize={30} fill="#fff">{reply > 0.5 ? 'Por eso te lo vendí' : ''}</text>
      <text x={322} y={1075} fontFamily="Montserrat" fontWeight={700} fontSize={30} fill="#ff6b6b">{reply > 0.75 ? 'barato.' : ''}</text>
    </g>}
  </g>
  <path d="M170 1640 Q200 1380 300 1300 L330 1360 Q300 1480 330 1700 Z" fill="#c98b62" stroke="#5a3a24" strokeWidth={5} />
  <path d="M910 1640 Q880 1380 780 1300 L750 1360 Q780 1480 750 1700 Z" fill="#c98b62" stroke="#5a3a24" strokeWidth={5} />
  <path d="M140 1920 L180 1600 L340 1650 L360 1920 Z M940 1920 L900 1600 L740 1650 L720 1920 Z" fill={HOOD} stroke="#5a2a10" strokeWidth={6} />
</V>);

// ---------- escenas ----------
// cuadro 0: la cámara del pasillo (bucle con el final) → corte al exterior con el letrero
const s01: S = ({t, w}) => { const c = w('Te') - 0.15;
  if (t < c) return (<><Cam t={t} t0={0} d={3} z0={1.08} z1={1.0} cx={540} cy={1100}><TomaPasillo t={t} /></Cam>
    <Banner t={t} t0={-1} big="BÚNKER DEL FIN DEL MUNDO" small="A MITAD DE PRECIO" y={210} col="#7a1f1f" fs={66} /></>);
  return (<><Cam t={t} t0={c} d={1.6} z0={1.0} z1={1.12} cx={540} cy={1150}><Exterior t={t} /></Cam>
    <Tag t={t} t0={c} x={540} y={260} txt="¿POR QUÉ TAN BARATO?" bg="#fff" col="#1b1b1f" fs={58} /></>); };
const s02: S = ({t, w}) => { const t0 = L('b02').start, spin = ease(ramp(t, t0 + 0.2, 1.6)), shut = ramp(t, w('adentro') - 0.1, 0.12) * (1 - ramp(t, w('adentro') + 0.1, 0.3));
  return (<><Cam t={t} t0={t0} d={4.4} z0={1.0} z1={1.12} cx={540} cy={980} shake={shut}><Puerta t={t} spin={spin} shut={shut} /></Cam>
    <Tag t={t} t0={w('cuarenta') - 0.1} x={540} y={250} txt="ACERO · 40 cm" bg="#e6e6e6" col="#1b1b1f" fs={60} />
    <Tag t={t} t0={w('adentro') - 0.15} x={540} y={1440} txt="SOLO SE ABRE DESDE ADENTRO" bg="#7a1f1f" col="#fff" fs={50} /></>); };
const s03: S = ({t, w}) => { const t0 = L('b03').start, e = ramp(t, w('falta') - 0.1, 0.6);
  return (<><Cam t={t} t0={t0} d={3.8} z0={1.0} z1={1.1} cx={540} cy={1000}><Despensa t={t} empty={e} /></Cam>
    <Tag t={t} t0={w('diez') - 0.1} x={540} y={250} txt="COMIDA PARA 10 AÑOS" bg="#e6e6e6" col="#1b1b1f" fs={58} />
    <Tag t={t} t0={w('mitad') - 0.1} x={540} y={360} txt="YA FALTA LA MITAD" bg="#7a1f1f" col="#fff" fs={58} /></>); };
const s04: S = ({t, w}) => { const c = w('cepillos') - 0.35;
  if (t < c) return (<><Cam t={t} t0={L('b04').start} d={2} z0={1.0} z1={1.06} cx={540} cy={1000}><Literas t={t} /></Cam>
    <Tag t={t} t0={w('camas') - 0.2} x={540} y={250} txt="6 CAMAS" bg="#e6e6e6" col="#1b1b1f" fs={64} /></>);
  return (<><Cam t={t} t0={c} d={2.2} z0={1.0} z1={1.2} cx={540} cy={900}><Cepillos t={t} t0={c} /></Cam>
    <Tag t={t} t0={c + 0.1} x={540} y={250} txt="6 CEPILLOS" bg="#e6e6e6" col="#1b1b1f" fs={64} />
    <Tag t={t} t0={w('mojados') - 0.1} x={540} y={360} txt="TODAVÍA MOJADOS" bg="#1f5a7a" col="#fff" fs={58} /></>); };
const s05: S = ({t, w}) => { const k = ramp(t, w('¿dónde') - 0.1, w('antes?') + 0.3 - w('¿dónde'));
  return <Cam t={t} t0={L('b05').start} d={3.5} z0={1.0} z1={1.05} cx={540} cy={900}><Chat t={t} mine={k} dots={ramp(t, w('antes?') + 0.4, 0.1)} reply={0} /></Cam>; };
const s06: S = ({t, w}) => { const r = ramp(t, w('«Nunca') - 0.15, w('barato».') - w('«Nunca') + 0.3);
  return <Cam t={t} t0={L('b06').start} d={3.6} z0={1.05} z1={1.18} cx={540} cy={1000}><Chat t={t} mine={1} dots={1} reply={r} refl={0.35 + 0.4 * r} /></Cam>; };
const s07: S = ({t, w}) => { const t0 = L('b07').start, show = ramp(t, w('seis') - 0.1, 0.25);
  return (<><Cam t={t} t0={t0} d={4.5} z0={1.0} z1={1.1} cx={540} cy={1250}><TomaPasillo t={t} a={0.35 + 0.65 * show} /></Cam>
    <Tag t={t} t0={w('detrás') - 0.1} x={540} y={250} txt="DETRÁS DE MÍ" bg="#7a1f1f" col="#fff" fs={64} /></>); };

export const BUNKER: Record<number, Meta> = {
  1: {title: ['El búnker a mitad de precio', ''], badge: '', audio: 'bunker_p1.m4a', tl: TL1, grain: 0.06, vignette: 0.45, noEnd: true, endcard: ['', '', '', ''], capY: 1580,
    keys: ['búnker', 'fin', 'mundo', 'mitad', 'precio', 'acero', 'adentro', 'despensa', 'diez', 'seis', 'camas', 'cepillos', 'mojados', 'vendedor', 'dueños',
      'nunca', 'salieron', 'barato', 'cámara', 'pasillo', 'detrás', 'personas', 'paradas'],
    scenes: {b01: s01, b02: s02, b03: s03, b04: s04, b05: s05, b06: s06, b07: s07}} as Meta,
};
