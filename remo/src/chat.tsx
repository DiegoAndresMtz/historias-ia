// Kit «chat de grupo» (24-dic, «Nadie me sacó en el amigo secreto»). App de mensajes INVENTADA (sin marca): fondo verde petróleo
// muy oscuro con pinitos y estrellas, encabezado mostaza, burbujas durazno (los demás) y coral (yo), avisos del sistema en chips.
// Fotos del chat dibujadas en SVG: FotoEspalda (Sara de espaldas mirando el celular, con los Dedos en el borde), FotoDormida (desde la ventana).
// Ilustraciones: Puerta (con el Bombon y la tarjeta), Nota (letra a mano que se escribe sola), Llavero (llaves con la chivita), Polaroid.
import React from 'react';
import {clamp, ease} from './kit';

export const F = 'Montserrat';
export const INK = '#10191a';
export const BG = '#0d2a2b';
export const MOSTAZA = '#e2ae3c';
export const DURAZNO = '#ffd8bf';
export const CORAL = '#ff7a63';
export const PIZARRA = '#2c3a4f';
export const lerp = (a: number, b: number, k: number) => a + (b - a) * clamp(k);
const rnd = (i: number) => { const x = Math.sin(i * 91.7 + 13.3) * 43758.5453; return x - Math.floor(x); };

export const V: React.FC<{children: any; vb?: string}> = ({children, vb = '0 0 1080 1920'}) =>
  <svg width={1080} height={1920} viewBox={vb} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>{children}</svg>;

// ---------- fondo del chat: pinitos y estrellitas apagadas ----------
export const ChatBg: React.FC = () => (<V>
  <rect x={-100} y={-100} width={1280} height={2120} fill={BG} />
  {[...Array(46)].map((_, i) => { const x = rnd(i) * 1080, y = 200 + rnd(i + 50) * 1700, s = 0.6 + rnd(i + 99) * 0.6;
    return i % 3 === 0 ? <path key={i} d={`M${x} ${y - 26 * s} L${x + 16 * s} ${y + 4 * s} L${x + 8 * s} ${y + 4 * s} L${x + 20 * s} ${y + 26 * s} L${x - 20 * s} ${y + 26 * s} L${x - 8 * s} ${y + 4 * s} L${x - 16 * s} ${y + 4 * s} Z`} fill="#14393a" />
      : <path key={i} d={`M${x} ${y - 10 * s} L${x + 3 * s} ${y - 3 * s} L${x + 10 * s} ${y} L${x + 3 * s} ${y + 3 * s} L${x} ${y + 10 * s} L${x - 3 * s} ${y + 3 * s} L${x - 10 * s} ${y} L${x - 3 * s} ${y - 3 * s} Z`} fill="#16403f" />; })}
</V>);

// ícono del grupo: regalo con moño
export const GiftIcon: React.FC<{s?: number}> = ({s = 1}) => (<svg width={96 * s} height={96 * s} viewBox="0 0 96 96">
  <circle cx={48} cy={48} r={48} fill={CORAL} /><rect x={22} y={42} width={52} height={34} rx={4} fill="#fff4e6" /><rect x={18} y={32} width={60} height={14} rx={4} fill="#fff4e6" />
  <rect x={44} y={32} width={8} height={44} fill={BG} /><path d="M48 32 C36 16 24 24 34 32 Z M48 32 C60 16 72 24 62 32 Z" fill="#fff4e6" stroke={BG} strokeWidth={4} /></svg>);
// avatar de la mamá: crespa con gafas rojas
export const MamaAvatar: React.FC<{s?: number}> = ({s = 1}) => (<svg width={84 * s} height={84 * s} viewBox="0 0 84 84">
  <circle cx={42} cy={42} r={42} fill="#7fc6a4" />{[...Array(11)].map((_, i) => <circle key={i} cx={42 + Math.cos(i / 11 * 6.28 - 1.6) * 24} cy={36 + Math.sin(i / 11 * 6.28 - 1.6) * 20} r={11} fill="#4a2a1e" />)}
  <ellipse cx={42} cy={44} rx={18} ry={21} fill="#c98d68" /><circle cx={34} cy={42} r={7} fill="none" stroke="#e3262f" strokeWidth={3} /><circle cx={50} cy={42} r={7} fill="none" stroke="#e3262f" strokeWidth={3} />
  <path d="M41 42 h2" stroke="#e3262f" strokeWidth={3} /><path d="M35 54 Q42 59 49 54" stroke="#6b2a22" strokeWidth={3} fill="none" strokeLinecap="round" /><path d="M10 84 Q42 62 74 84" fill="#e66f8a" /></svg>);
// avatar del número desconocido: silueta gris
export const NoneAvatar: React.FC<{s?: number}> = ({s = 1}) => (<svg width={84 * s} height={84 * s} viewBox="0 0 84 84">
  <circle cx={42} cy={42} r={42} fill="#5b6466" /><circle cx={42} cy={34} r={15} fill="#9aa3a5" /><path d="M14 76 Q42 44 70 76 Z" fill="#9aa3a5" /></svg>);

// ---------- encabezado ----------
export const Header: React.FC<{sub: string; hora?: string; hot?: number}> = ({sub, hora = '11:52 p. m.', hot = 0}) => (
  <div style={{position: 'absolute', top: 0, left: 0, width: 1080, height: 250, background: MOSTAZA, boxShadow: '0 8px 24px rgba(0,0,0,.4)'}}>
    <div style={{position: 'absolute', top: 16, left: 46, right: 46, display: 'flex', justifyContent: 'space-between', fontFamily: F, fontWeight: 800, fontSize: 32, color: INK}}>
      <span>{hora}</span><span>▮▮▮ 38 %</span></div>
    <div style={{position: 'absolute', top: 92, left: 34, display: 'flex', alignItems: 'center', gap: 22}}>
      <svg width={40} height={56} viewBox="0 0 40 56"><path d="M32 6 L10 28 L32 50" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
      <GiftIcon s={1.12} />
      <div><div style={{fontFamily: F, fontWeight: 900, fontSize: 46, color: INK, lineHeight: 1.1}}>Amigo secreto · Familia Ospina</div>
        <div style={{fontFamily: F, fontWeight: 700, fontSize: 34, color: hot > 0 ? `rgb(${lerp(16, 190, hot)},${lerp(25, 20, hot)},${lerp(26, 20, hot)})` : '#3d3a2a', marginTop: 4}}>{sub}</div></div></div>
  </div>);

// ---------- piezas del chat ----------
export type Item = {t0: number; kind: 'in' | 'me' | 'sys' | 'photo' | 'typing'; who?: string; col?: string; avatar?: 'mama' | 'none'; text?: string; photo?: React.ReactNode; cap?: string; capK?: number; h?: number};
const avatarOf = (a?: string) => a === 'mama' ? <MamaAvatar /> : a === 'none' ? <NoneAvatar /> : <div style={{width: 84}} />;
const Dots: React.FC<{t: number}> = ({t}) => (<span style={{display: 'inline-flex', gap: 12, padding: '6px 4px'}}>{[0, 1, 2].map(i =>
  <span key={i} style={{width: 18, height: 18, borderRadius: 9, background: '#6b5a50', opacity: 0.35 + 0.65 * Math.max(0, Math.sin(t * 7 - i * 0.9))}} />)}</span>);
const Row: React.FC<{it: Item; t: number}> = ({it, t}) => {
  const a = ease((t - it.t0) / 0.22); if (a <= 0) return null;
  const st: React.CSSProperties = {opacity: a, transform: `translateY(${(1 - a) * 40}px) scale(${0.94 + 0.06 * a})`, transformOrigin: it.kind === 'me' ? '100% 100%' : '0% 100%', margin: '14px 0'};
  if (it.kind === 'sys') return (<div style={{...st, textAlign: 'center'}}><span style={{display: 'inline-block', background: 'rgba(255,240,220,.14)', color: '#f4e6d2', fontFamily: F, fontWeight: 700, fontSize: 34,
    padding: '10px 26px', borderRadius: 22, border: '2px solid rgba(255,240,220,.18)'}}>{it.text}</span></div>);
  if (it.kind === 'me') return (<div style={{...st, display: 'flex', justifyContent: 'flex-end', paddingRight: 34}}>
    <div style={{maxWidth: 720, background: CORAL, color: '#fff', fontFamily: F, fontWeight: 700, fontSize: 44, lineHeight: 1.25, padding: '22px 30px 16px', borderRadius: '34px 34px 8px 34px', boxShadow: '0 6px 0 rgba(0,0,0,.25)'}}>
      {it.text}<div style={{textAlign: 'right', fontSize: 24, opacity: 0.8, marginTop: 6}}>11:41 ✓✓</div></div></div>);
  const bubble = it.kind === 'typing' ? <Dots t={t} /> : it.kind === 'photo' ? (<>
    <div style={{width: 700, height: (it.h ?? 840), borderRadius: 22, overflow: 'hidden', position: 'relative', background: '#000'}}>{it.photo}</div>
    {it.cap && <div style={{fontFamily: F, fontWeight: 800, fontSize: 46, marginTop: 14, color: INK, minHeight: 56}}>{it.cap.slice(0, Math.round(it.cap.length * clamp(it.capK ?? 1)))}</div>}</>)
    : <div style={{fontFamily: F, fontWeight: 700, fontSize: 44, lineHeight: 1.25, color: INK}}>{it.text}</div>;
  return (<div style={{...st, display: 'flex', alignItems: 'flex-end', gap: 16, paddingLeft: 26}}>
    {avatarOf(it.avatar)}
    <div style={{maxWidth: it.kind === 'photo' ? 760 : 740, background: DURAZNO, padding: it.kind === 'photo' ? '14px 14px 16px' : '16px 30px 18px', borderRadius: '34px 34px 34px 8px', boxShadow: '0 6px 0 rgba(0,0,0,.25)'}}>
      {it.who && it.kind !== 'typing' && <div style={{fontFamily: F, fontWeight: 900, fontSize: 32, color: it.col ?? '#b5402e', marginBottom: 6, paddingLeft: it.kind === 'photo' ? 10 : 0}}>{it.who}</div>}
      {bubble}</div></div>);
};
// lista de mensajes anclada abajo (el más nuevo justo encima de la franja de subtítulos)
export const Chat: React.FC<{t: number; items: Item[]; bottom?: number; sub: string; hora?: string; hot?: number; compose?: string; dy?: number}> = ({t, items, bottom = 1400, sub, hora, hot, compose = '', dy = 0}) => (<>
  <ChatBg />
  <div style={{position: 'absolute', left: 0, width: 1080, top: 250, height: bottom - 250, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', overflow: 'hidden'}}>
    <div style={{transform: `translateY(${dy}px)`}}>{items.filter(it => t >= it.t0).map((it, i) => <Row key={i} it={it} t={t} />)}</div></div>
  <div style={{position: 'absolute', left: 26, right: 26, top: 1748, height: 104, borderRadius: 52, background: '#163d3e', border: '3px solid #1f5352', display: 'flex', alignItems: 'center', padding: '0 36px',
    fontFamily: F, fontWeight: 600, fontSize: 40, color: compose ? '#f4e6d2' : '#5f8584'}}>{compose || 'Escribe un mensaje'}{compose && <span style={{opacity: Math.sin(t * 9) > 0 ? 1 : 0}}>|</span>}</div>
  <Header sub={sub} hora={hora} hot={hot} />
</>);

// ---------- dedos larguísimos que agarran el borde de la foto (desde el lado del que mira) ----------
export const Dedos: React.FC<{x?: number; y?: number; s?: number; a?: number; curl?: number; t?: number}> = ({x = 0, y = 0, s = 1, a = 1, curl = 0, t = 0}) => {
  // cada dedo: 3 falanges larguísimas que se doblan hacia abajo sobre el borde, uña oscura y puntuda, arrugas en los nudillos
  const fing = (i: number) => {
    const y0 = i * 70, L = [1, 1.18, 1.12, 0.86][i], c = curl + 0.08 * Math.sin(t * 1.1 + i * 2);
    const ang = [0.05 + 0.1 * i, 0.55 + 0.45 * c, 1.15 + 0.5 * c], len = [170 * L, 140 * L, 110 * L], wd = [40, 34, 28];
    const pts: [number, number][] = [[-60, y0]]; let px = -60, py = y0;
    for (let k = 0; k < 3; k++) { px += Math.cos(ang[k]) * len[k]; py += Math.sin(ang[k]) * len[k]; pts.push([px, py]); }
    const seg = (k: number, col: string, wpl: number) => <path key={col + k} d={`M${pts[k][0]} ${pts[k][1]} L${pts[k + 1][0]} ${pts[k + 1][1]}`} stroke={col} strokeWidth={wd[k] + wpl} strokeLinecap="round" />;
    const [tx, ty] = pts[3], na = ang[2];
    return (<g key={i}>{[0, 1, 2].map(k => seg(k, '#262b2d', 10))}{[0, 1, 2].map(k => seg(k, '#8f8a86', 0))}
      {[0, 1, 2].map(k => <path key={'h' + k} d={`M${pts[k][0]} ${pts[k][1] - wd[k] * 0.25} L${pts[k + 1][0]} ${pts[k + 1][1] - wd[k] * 0.25}`} stroke="#a9a39e" strokeWidth={wd[k] * 0.22} strokeLinecap="round" opacity={0.4} />)}
      {[1, 2].map(k => <g key={'n' + k}>{[-1, 0, 1].map(j => <path key={j} d={`M${pts[k][0] + Math.cos(ang[k] + 1.57) * j * 9 - 6} ${pts[k][1] + Math.sin(ang[k] + 1.57) * j * 9} q6 -4 12 0`} stroke="#4a5254" strokeWidth={3.5} fill="none" />)}</g>)}
      <path d={`M${tx} ${ty} l${Math.cos(na) * 46 - Math.sin(na) * 11} ${Math.sin(na) * 46 + Math.cos(na) * 11} l${Math.sin(na) * 22} ${-Math.cos(na) * 22} Z`} fill="#141617" stroke="#262b2d" strokeWidth={4} strokeLinejoin="round" /></g>);
  };
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={a}>{[3, 2, 1, 0].map(fing)}</g>;
};

// ---------- Sara de espaldas, en su cuarto de noche, mirando el celular (foto de 700×840) ----------
export const FotoEspalda: React.FC<{t: number; dedos?: number; luz?: number}> = ({t, dedos = 0.25, luz = 0}) => {
  const tw = (i: number) => 0.55 + 0.45 * Math.sin(t * 2.2 + i * 1.7);
  const lights = ['#ff5a4e', '#ffd34a', '#5fe0a8', '#5fb6ff', '#ff8fd0'];
  return (<svg width={700} height={840} viewBox="0 0 700 840" style={{position: 'absolute', inset: 0, filter: `brightness(${1 + luz * 0.45}) contrast(${1 + luz * 0.2})`}}>
    <defs><radialGradient id="fe-glow" cx="0.5" cy="0.5"><stop offset="0" stopColor="#d9f3ff" stopOpacity="0.55" /><stop offset="1" stopColor="#d9f3ff" stopOpacity="0" /></radialGradient>
      <radialGradient id="fe-vig" cx="0.5" cy="0.45"><stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.75" /></radialGradient></defs>
    <rect width={700} height={840} fill="#1a2433" />
    {/* ventana con la fiesta de abajo: luces de colores */}
    <rect x={380} y={70} width={270} height={330} fill="#121a2a" stroke="#0b1018" strokeWidth={14} /><path d="M515 70 V400 M380 235 H650" stroke="#0b1018" strokeWidth={10} />
    {[...Array(9)].map((_, i) => <circle key={i} cx={400 + i * 30} cy={330 + Math.sin(i) * 16} r={9} fill={lights[i % 5]} opacity={tw(i)} />)}
    <rect x={380} y={70} width={270} height={330} fill="#ffb86b" opacity={0.08 + 0.04 * Math.sin(t * 3)} />
    {/* guirnalda del cuarto */}
    <path d="M0 40 Q175 110 350 50 Q520 0 700 60" stroke="#0b1018" strokeWidth={3} fill="none" />
    {[...Array(12)].map((_, i) => { const x = i * 62 + 10, y = i < 6 ? 40 + Math.sin(i / 5.6 * 3.14) * 62 : 50 + Math.sin((i - 6) / 5.6 * 3.14) * -30 + 10; return <circle key={i} cx={x} cy={y + 8} r={8} fill={lights[(i + 2) % 5]} opacity={tw(i + 3)} />; })}
    {/* cama y pared */}
    <rect x={0} y={640} width={700} height={200} fill="#232e40" /><path d="M0 640 H700" stroke="#121a26" strokeWidth={6} />
    {/* brillo del celular alrededor de la cabeza */}
    <ellipse cx={330} cy={430} rx={300} ry={260} fill="url(#fe-glow)" opacity={0.85} />
    {/* Sara: hombros con saco rojo de Navidad (rombos blancos), pelo negro largo con mechón morado */}
    <path d="M90 840 Q110 610 230 560 Q330 525 430 560 Q560 610 590 840 Z" fill="#b8242c" />
    {[0, 1, 2, 3, 4, 5].map(i => <path key={i} d={`M${150 + i * 70} 700 l22 -22 l22 22 l-22 22 Z`} fill="#f6efe2" opacity={0.9} />)}
    <path d="M110 760 Q340 735 575 760" stroke="#f6efe2" strokeWidth={14} fill="none" opacity={0.85} />
    <path d="M220 330 Q215 190 330 175 Q450 175 445 330 Q470 470 450 640 Q330 690 210 640 Q190 470 220 330 Z" fill="#0c0c10" />
    <path d="M395 210 Q440 300 430 420 Q425 540 440 640 L420 645 Q405 540 410 420 Q412 300 380 220 Z" fill="#7b4bc7" opacity={0.95} />
    <path d="M240 260 Q330 200 425 255" stroke="#9fdcff" strokeWidth={6} fill="none" opacity={0.45} />
    {[0, 1, 2, 3, 4, 5].map(i => <path key={i} d={`M${250 + i * 28} ${230 + Math.abs(i - 2.5) * 12} Q${240 + i * 30} 420 ${232 + i * 34} 630`} stroke="#22262e" strokeWidth={5} fill="none" opacity={0.9} />)}
    <path d="M222 330 Q205 470 214 640" stroke="#7fb6d8" strokeWidth={5} fill="none" opacity={0.35} /><path d="M445 330 Q462 470 448 640" stroke="#7fb6d8" strokeWidth={5} fill="none" opacity={0.3} />
    {/* arete de bolita roja */}
    <circle cx={214} cy={420} r={13} fill="#ff3b3b" /><circle cx={210} cy={416} r={4} fill="#fff" opacity={0.7} />
    {/* esquina del celular que se asoma a la derecha: el MISMO chat */}
    <g transform="translate(456 402) rotate(8)"><rect width={120} height={210} rx={16} fill="#0b0f12" /><rect x={8} y={10} width={104} height={190} rx={10} fill={BG} />
      <rect x={8} y={10} width={104} height={30} rx={6} fill={MOSTAZA} /><rect x={24} y={60} width={78} height={92} rx={6} fill="#1a2433" /><rect x={40} y={98} width={30} height={54} rx={10} fill="#b8242c" />
      <rect x={24} y={162} width={60} height={12} rx={6} fill={DURAZNO} /></g>
    {/* la mano del que toma la foto: dedos larguísimos sobre el borde izquierdo */}
    <Dedos x={-10} y={430} s={0.85} a={dedos} curl={0.3} t={t} />
    <rect width={700} height={840} fill="url(#fe-vig)" />
    {[...Array(60)].map((_, i) => <circle key={i} cx={rnd(i + Math.floor(t * 12) * 7) * 700} cy={rnd(i + 300 + Math.floor(t * 12) * 3) * 840} r={1.6} fill="#fff" opacity={0.12} />)}
  </svg>);
};

// ---------- Sara dormida vista desde afuera de la ventana (foto impresa) ----------
export const FotoDormida: React.FC<{t: number; mano?: number}> = ({t, mano = 0.3}) => (
  <svg width={640} height={640} viewBox="0 0 640 640" style={{position: 'absolute', inset: 0}}>
    <rect width={640} height={640} fill="#162130" />
    {/* adentro: cuarto oscuro con la cama */}
    <rect x={70} y={70} width={500} height={500} fill="#24324a" />
    <rect x={110} y={330} width={420} height={170} rx={20} fill="#e9e2d6" /><path d="M110 380 Q320 350 530 390 V500 H110 Z" fill="#c7576b" />
    <ellipse cx={200} cy={350} rx={70} ry={38} fill="#f4efe6" />
    <path d="M150 340 Q170 300 230 312 Q260 330 250 362 Q220 372 190 368 Q160 360 150 340 Z" fill="#0c0c10" /><path d="M222 316 Q248 332 246 360" stroke="#7b4bc7" strokeWidth={9} fill="none" />
    <path d="M185 350 q10 6 20 0" stroke="#5a3a30" strokeWidth={4} fill="none" />
    <rect x={410} y={230} width={90} height={70} rx={6} fill="#30405c" /><circle cx={455} cy={265} r={14} fill="#ffd34a" opacity={0.4} />
    {/* marco de la ventana y vidrio con reflejo */}
    <rect x={70} y={70} width={500} height={500} fill="none" stroke="#0b1018" strokeWidth={26} /><path d="M320 70 V570 M70 320 H570" stroke="#0b1018" strokeWidth={14} />
    <path d="M110 110 L250 110 L110 250 Z" fill="#9fc9e8" opacity={0.08} />
    {/* la mano apoyada en el vidrio, apenas visible */}
    <g opacity={mano} transform="translate(410 120)"><path d="M0 120 Q-10 60 10 40 L18 -40 Q24 -54 32 -40 L36 30 L44 -60 Q52 -74 60 -60 L60 30 L72 -48 Q80 -60 86 -46 L80 40 L98 -10 Q108 -18 110 -4 L96 80 Q90 140 40 150 Q8 150 0 120 Z" fill="#a8b6c2" opacity={0.5} /></g>
    {[...Array(40)].map((_, i) => <circle key={i} cx={rnd(i + 7) * 640} cy={rnd(i + 70) * 640} r={1.4} fill="#fff" opacity={0.15} />)}
  </svg>);

export const Polaroid: React.FC<{t: number; x: number; y: number; s?: number; rot?: number; mano?: number}> = ({t, x, y, s = 1, rot = 0, mano}) => (
  <div style={{position: 'absolute', left: x - 350 * s, top: y - 410 * s, width: 700, height: 820, transform: `scale(${s}) rotate(${rot}deg)`, transformOrigin: '0 0', background: '#f6f1e6', borderRadius: 10, boxShadow: '0 24px 40px rgba(0,0,0,.55)'}}>
    <div style={{position: 'absolute', left: 30, top: 30, width: 640, height: 640, overflow: 'hidden'}}><FotoDormida t={t} mano={mano} /></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 690, textAlign: 'center', fontFamily: 'Gochi Hand', fontSize: 70, color: '#2a2a2a'}}>3</div></div>);

// ---------- la puerta del apartamento con el bombón y la tarjeta ----------
export const Puerta: React.FC<{t: number; bombon?: number}> = ({t, bombon = 1}) => (<>
  <rect x={-100} y={-100} width={1280} height={2120} fill="#3b2f3f" />
  <rect x={-100} y={1560} width={1280} height={460} fill="#5b4b52" />{[...Array(9)].map((_, i) => <path key={i} d={`M${i * 140 - 80} 1560 L${i * 170 - 220} 2020`} stroke="#4c3e45" strokeWidth={6} />)}
  <rect x={250} y={160} width={580} height={1410} fill="#7a4a2c" stroke="#2a1a12" strokeWidth={16} />
  {[[300, 220, 480, 560], [300, 860, 480, 640]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} rx={10} fill="none" stroke="#5c341e" strokeWidth={14} />)}
  <rect x={480} y={330} width={120} height={64} rx={8} fill="#d9b160" stroke="#2a1a12" strokeWidth={6} /><text x={540} y={377} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={42} fill="#2a1a12">302</text>
  <circle cx={760} cy={880} r={30} fill="#d9b160" stroke="#2a1a12" strokeWidth={6} /><rect x={748} y={930} width={24} height={60} rx={6} fill="#2a1a12" />
  {/* luz del pasillo y franja de luz bajo la puerta */}
  <ellipse cx={540} cy={60} rx={520} ry={320} fill="#ffd9a0" opacity={0.12} />
  <rect x={160} y={1590} width={760} height={190} rx={18} fill="#2f5a47" stroke="#1d3a2d" strokeWidth={8} /><text x={540} y={1708} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={60} fill="#7fb59a" letterSpacing={6}>BIENVENIDOS</text>
  <g opacity={bombon} transform={`translate(540 ${1660 - 30 * (1 - bombon)})`}><Bombon /></g>
</>);
export const Bombon: React.FC<{s?: number}> = ({s = 1}) => (<g transform={`scale(${s})`}>
  <ellipse cx={0} cy={58} rx={150} ry={22} fill="#000" opacity={0.35} />
  <path d="M-80 0 L-170 -50 L-160 50 Z M80 0 L170 -50 L160 50 Z" fill="#d0242d" stroke="#5a0d12" strokeWidth={6} strokeLinejoin="round" />
  <ellipse cx={0} cy={0} rx={96} ry={66} fill="#e5303a" stroke="#5a0d12" strokeWidth={7} /><path d="M-50 -30 Q0 -55 50 -30" stroke="#ff8a8f" strokeWidth={12} fill="none" strokeLinecap="round" />
  <path d="M60 30 Q120 70 150 120" stroke="#e8d6b0" strokeWidth={4} fill="none" />
  <g transform="translate(150 120) rotate(14)"><rect x={-60} y={0} width={130} height={86} rx={8} fill="#fff8ea" stroke="#8a7a60" strokeWidth={4} /><circle cx={-42} cy={16} r={7} fill="#8a7a60" /></g>
</g>);
// la tarjeta de cerca con la letra que se escribe sola
export const Nota: React.FC<{k: number; txt?: string; x?: number; y?: number}> = ({k, txt = 'Te estoy mirando', x = 540, y = 820}) => (
  <div style={{position: 'absolute', left: x - 420, top: y - 260, width: 840, height: 520, background: '#fff8ea', borderRadius: 26, transform: 'rotate(-4deg)', boxShadow: '0 30px 50px rgba(0,0,0,.6)', border: '6px solid #8a7a60'}}>
    <div style={{position: 'absolute', left: 50, top: 40, width: 38, height: 38, borderRadius: 19, background: '#8a7a60'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: 'Gochi Hand', fontSize: 128, color: '#3a2a28', lineHeight: 1}}>
      {txt.slice(0, Math.round(txt.length * clamp(k)))}</div></div>);

// llavero: tres llaves con la chivita de colores
export const Llavero: React.FC<{t: number; x: number; y: number; s?: number; swing?: number}> = ({t, x, y, s = 1, swing = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${swing * Math.sin(t * 6) * Math.exp(-0.6 * Math.max(0, t))})`}>
    <circle cx={0} cy={0} r={70} fill="none" stroke="#c9ccd1" strokeWidth={14} />
    {[[-40, 30, '#d8b45a'], [10, 60, '#c9ccd1'], [55, 25, '#b08a5a']].map(([dx, rot, c], i) => (
      <g key={i} transform={`rotate(${(rot as number) - 10}) translate(0 70)`}><circle cx={0} cy={40} r={40} fill={c as string} stroke="#3a3a3a" strokeWidth={6} /><circle cx={0} cy={40} r={12} fill="#3b2f3f" />
        <rect x={-14} y={76} width={28} height={200} fill={c as string} stroke="#3a3a3a" strokeWidth={6} />{[0, 1, 2].map(j => <rect key={j} x={10} y={150 + j * 36} width={30} height={20} fill={c as string} stroke="#3a3a3a" strokeWidth={5} />)}</g>))}
    {/* chivita de colores colgando */}
    <g transform="rotate(-40) translate(0 110)"><path d="M0 -40 V0" stroke="#c9ccd1" strokeWidth={8} />
      <rect x={-110} y={0} width={220} height={120} rx={14} fill="#f2c230" stroke="#3a3a3a" strokeWidth={6} /><rect x={-110} y={60} width={220} height={22} fill="#2d6fd6" /><rect x={-110} y={82} width={220} height={16} fill="#d8242d" />
      {[0, 1, 2, 3].map(j => <rect key={j} x={-96 + j * 52} y={14} width={38} height={36} rx={4} fill="#bfe4ff" stroke="#3a3a3a" strokeWidth={4} />)}
      <rect x={-118} y={-12} width={236} height={20} rx={8} fill="#7a4a2c" stroke="#3a3a3a" strokeWidth={5} />
      <circle cx={-62} cy={124} r={22} fill="#222" /><circle cx={62} cy={124} r={22} fill="#222" /></g>
  </g>);
