// Kit de animación «cine de terror» para Remotion: personajes Open Peeps (CC0), zombis, luz, cámara, grano.
import React from 'react';
import {useCurrentFrame, useVideoConfig, random, Img, staticFile, AbsoluteFill, Audio} from 'remotion';
import Peep from 'react-peeps';

export const W = 1080, H = 1920;
export const useT = () => { const f = useCurrentFrame(); const {fps} = useVideoConfig(); return f / fps; };
export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const ease = (x: number) => { x = clamp(x); return x * x * (3 - 2 * x); };
export const ramp = (t: number, t0: number, d: number) => ease((t - t0) / d);

// ---------- línea de tiempo (de engine/tts.py) ----------
export type Line = {scene: string; start: number; end: number; words: [string, number, number][]; text: string};
export type TL = {END: number; lines: Line[]};
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zñ0-9]/g, '');
export const wordTime = (tl: TL, scene: string, tok: string) => {
  const l = tl.lines.find(x => x.scene === scene); if (!l) return 0;
  const w = l.words.find(x => norm(x[0]) === norm(tok)); return w ? w[1] : l.start;
};

// ---------- personajes ----------
type CharProps = {x: number; y: number; h: number; pose?: string; face?: string; hair?: string; skin?: string; clothes?: string;
  flip?: boolean; zombie?: boolean; walk?: number; t: number; seed?: number; tilt?: number; accessory?: string; facialHair?: string; dim?: number;
  over?: React.ReactNode; zclothes?: string};   // over: dibujo SVG encima (coordenadas del viewBox -150 0 1300 2850); zclothes: ropa del zombi
const VB = {x: '-150', y: '0', width: '1300', height: '2850'} as any;
const ASPECT = 1300 / 2850;
export const Char: React.FC<CharProps> = ({x, y, h, pose = 'ShirtPantsBW', face = 'Calm', hair = 'Short', skin = '#c68a62', clothes = '#3b4a6b',
  flip = false, zombie = false, walk = 0, t, seed = 0, tilt = 0, accessory = 'None', facialHair = 'None', dim = 0, over, zclothes}) => {
  const w = h * ASPECT;
  const ph = t * 8 + seed;
  const bob = -Math.abs(Math.sin(ph)) * h * 0.018 * walk;
  let rot = tilt + Math.sin(ph) * 1.2 * walk + Math.sin(t * 1.1 + seed) * 0.6;   // respira y se balancea apenas
  let jx = 0;
  if (zombie) {                                       // tirones de zombi: el torso se sacude, los pies quedan en el piso
    const j = Math.sin(t * 23 + seed) * Math.sin(t * 2.7 + seed * 3);
    rot += 6 + 4 * j; jx = 6 * Math.sin(t * 17 + seed);
  }
  const zs = zombie ? '#7f9479' : skin, zc = zombie ? (zclothes || '#4f5a4c') : clothes;
  const st = '#0c0c10';
  const filt = `drop-shadow(0 ${h * 0.02}px ${h * 0.03}px rgba(0,0,0,.55)) brightness(${1 - dim})`;
  return (
    <div style={{position: 'absolute', left: x - w / 2 + jx, top: y - h + bob, width: w, height: h,
      transform: `scaleX(${flip ? -1 : 1}) rotate(${rot}deg)`, transformOrigin: '50% 96%', filter: filt}}>
      <Peep viewBox={VB} style={{position: 'absolute', width: w, height: h}} body={pose as any} face={(zombie ? 'Blank' : face) as any}
        hair={hair as any} accessory={accessory as any} facialHair={facialHair as any} strokeColor={st} backgroundColor={zc} />
      <Peep viewBox={VB} style={{position: 'absolute', width: w, height: h}} face={(zombie ? 'Blank' : face) as any}
        hair={hair as any} accessory={accessory as any} facialHair={facialHair as any} strokeColor={st} backgroundColor={zs} />
      {zombie && <ZombieFace w={w} h={h} t={t} seed={seed} />}
      {over && <svg viewBox="-150 0 1300 2850" style={{position: 'absolute', left: 0, top: 0, width: w, height: h, overflow: 'visible'}}>{over}</svg>}
    </div>);
};

// Cara de zombi encima de la cabeza (coordenadas del viewBox: ojos ≈ (480,300) y (598,295))
const ZombieFace: React.FC<{w: number; h: number; t: number; seed: number}> = ({w, h, t, seed}) => {
  const fl = 0.75 + 0.25 * Math.sin(t * 13 + seed);
  return (
    <svg viewBox="-150 0 1300 2850" style={{position: 'absolute', left: 0, top: 0, width: w, height: h}}>
      <defs>
        <radialGradient id={`g${seed}`}><stop offset="0" stopColor="#ff3a2a" stopOpacity={0.95 * fl} /><stop offset="1" stopColor="#ff0000" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx={540} cy={330} rx={150} ry={150} fill="#7f9479" />
      {[[478, 300], [600, 296]].map(([cx, cy], i) => (<g key={i}>
        <ellipse cx={cx} cy={cy} rx={42} ry={34} fill="#140808" />
        <circle cx={cx} cy={cy} r={60} fill={`url(#g${seed})`} />
        <circle cx={cx + 4} cy={cy} r={11} fill="#ffd0c0" />
      </g>))}
      <path d="M440 250 L520 280 M560 278 L640 258" stroke="#0c0c10" strokeWidth={14} strokeLinecap="round" />
      <path d="M500 400 Q560 370 625 395 L615 455 Q560 480 505 452 Z" fill="#1a0505" stroke="#0c0c10" strokeWidth={8} />
      {[0, 1, 2, 3, 4].map(k => <path key={k} d={`M${512 + k * 22} 398 l10 22 l10 -22`} fill="#e8dfc0" />)}
      <path d="M560 455 q4 40 -6 70" stroke="#6a0000" strokeWidth={10} fill="none" />
      <path d="M430 340 q-20 30 -10 60 M660 330 q10 30 0 55" stroke="#4f5f4a" strokeWidth={6} fill="none" />
    </svg>);
};

// Gorro de Papá Noel para Char (over={SANTA_HAT}); barba sucia para el zombi (over={SANTA_ZOMBIE})
export const SANTA_HAT = (<g>
  <path d="M390 215 Q420 40 600 30 Q760 30 830 170 L790 190 Q730 100 660 120 Q720 170 705 225 Z" fill="#c8202a" stroke="#0c0c10" strokeWidth={10} />
  <rect x={370} y={190} width={350} height={70} rx={35} fill="#f4f1ea" stroke="#0c0c10" strokeWidth={10} />
  <circle cx={820} cy={190} r={42} fill="#f4f1ea" stroke="#0c0c10" strokeWidth={10} /></g>);
export const SANTA_ZOMBIE = (<g>{SANTA_HAT}
  <path d="M400 390 Q395 560 470 650 Q540 720 610 650 Q690 560 680 390 Q640 470 620 470 L620 440 Q540 500 470 440 L460 470 Q430 460 400 390 Z" fill="#d8d2c2" stroke="#0c0c10" strokeWidth={9} />
  <path d="M520 480 q10 90 -10 170 M585 470 q-6 60 4 120" stroke="#8a0000" strokeWidth={14} fill="none" opacity={0.9} />
  <path d="M500 400 Q560 370 625 395 L615 455 Q560 480 505 452 Z" fill="#1a0505" stroke="#0c0c10" strokeWidth={8} />
  {[0, 1, 2, 3, 4].map(k => <path key={k} d={`M${512 + k * 22} 398 l10 22 l10 -22`} fill="#e8dfc0" />)}</g>);

// Primer plano de zombi (pantalla completa)
export const ZombieCloseup: React.FC<{t: number; k?: number; scale?: number; santa?: boolean; hair?: string}> = ({t, k = 1, scale = 1, santa = false, hair}) => {
  const sh = Math.sin(t * 41) * 6 * k;
  const fl = 0.8 + 0.2 * Math.sin(t * 17);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, transform: `translate(${sh}px,${sh * 0.5}px) scale(${scale})`}}>
      <defs>
        <radialGradient id="zc-skin" cx="0.45" cy="0.4"><stop offset="0" stopColor="#9aab92" /><stop offset="0.7" stopColor="#5f6f5a" /><stop offset="1" stopColor="#2a332a" /></radialGradient>
        <radialGradient id="zc-eye"><stop offset="0" stopColor="#ffb0a0" /><stop offset="0.25" stopColor="#ff2a1a" /><stop offset="1" stopColor="#ff0000" stopOpacity="0" /></radialGradient>
        <filter id="zc-rough"><feTurbulence baseFrequency="0.035" numOctaves="3" seed="4" /><feDisplacementMap in="SourceGraphic" scale="18" /></filter>
      </defs>
      <rect width="1080" height="1920" fill="#050304" />
      <g filter="url(#zc-rough)">
        <ellipse cx="540" cy="900" rx="430" ry="560" fill="url(#zc-skin)" stroke="#0c0c10" strokeWidth="16" />
        {[...Array(18)].map((_, i) => { const a = random('v' + i) * 6.28, r = 380; const x0 = 540 + Math.cos(a) * r, y0 = 900 + Math.sin(a) * r * 1.3;
          return <path key={i} d={`M${x0} ${y0} Q${(x0 + 540) / 2 + 40} ${(y0 + 900) / 2} ${540 + (x0 - 540) * 0.55} ${900 + (y0 - 900) * 0.55}`} stroke="#3b4a36" strokeWidth="6" fill="none" />; })}
        {[[370, 760], [710, 750]].map(([x, y], i) => (<g key={i}>
          <ellipse cx={x} cy={y} rx="120" ry="95" fill="#120606" />
          <circle cx={x} cy={y} r={150 * fl} fill="url(#zc-eye)" />
          <circle cx={x} cy={y} r="18" fill="#2a0000" />
        </g>))}
        <path d="M250 610 L470 690 M610 690 L830 600" stroke="#0c0c10" strokeWidth="34" strokeLinecap="round" />
        <path d="M300 1130 Q540 1020 790 1120 Q760 1360 540 1400 Q320 1360 300 1130 Z" fill="#140303" stroke="#0c0c10" strokeWidth="14" />
        {[...Array(9)].map((_, i) => <path key={'t' + i} d={`M${330 + i * 50} ${1110 - Math.sin(i / 8 * 3.14) * 50} l25 70 l25 -70`} fill="#e6dcbc" />)}
        {[...Array(8)].map((_, i) => <path key={'b' + i} d={`M${360 + i * 48} ${1370 - Math.sin(i / 7 * 3.14) * 20} l22 -60 l22 60`} fill="#d4c8a0" />)}
        <path d="M470 1395 q10 120 -10 230 M610 1390 q-6 90 8 170" stroke="#7a0000" strokeWidth="18" fill="none" />
        {hair && <path d="M110 1500 Q60 700 200 420 Q380 200 540 240 Q720 200 880 420 Q1020 700 970 1500 L900 1500 Q930 900 820 560 Q700 420 540 430 Q380 420 260 560 Q150 900 180 1500 Z" fill={hair} stroke="#0c0c10" strokeWidth="14" />}
        {santa && <g>
          <path d="M250 1180 Q200 1500 330 1720 Q540 1960 750 1720 Q880 1500 830 1180 Q800 1380 760 1400 Q540 1520 320 1400 Q280 1380 250 1180 Z" fill="#d8d2c2" stroke="#0c0c10" strokeWidth="14" />
          {[...Array(7)].map((_, i) => <path key={'bb' + i} d={`M${360 + i * 60} 1480 q${10 - i * 3} 120 ${-6 + i * 2} 240`} stroke="#a8a294" strokeWidth="8" fill="none" />)}
          <path d="M480 1420 q14 160 -6 330 M640 1410 q-8 120 10 240" stroke="#8a0000" strokeWidth="22" fill="none" />
          <path d="M170 520 Q230 60 600 40 Q930 50 1020 360 L940 420 Q880 230 740 230 Q860 330 850 500 Z" fill="#c8202a" stroke="#0c0c10" strokeWidth="16" />
          <rect x="130" y="440" width="820" height="150" rx="75" fill="#f4f1ea" stroke="#0c0c10" strokeWidth="16" />
          <circle cx="990" cy="420" r="80" fill="#f4f1ea" stroke="#0c0c10" strokeWidth="16" />
        </g>}
      </g>
    </svg>);
};

// ---------- luz, cámara, grano ----------
export const Grain: React.FC<{t: number; a?: number}> = ({t, a = 0.1}) => (
  <Img src={staticFile(`grain${Math.floor(t * 24) % 8}.png`)} style={{position: 'absolute', inset: 0, width: W, height: H, mixBlendMode: 'overlay', opacity: a}} />);
export const Vignette: React.FC<{a?: number; col?: string}> = ({a = 0.75, col = '0,0,0'}) => (
  <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 45%, rgba(${col},0) 35%, rgba(${col},${a}) 100%)`}} />);
export const Flash: React.FC<{t: number; at: number; col?: string; d?: number}> = ({t, at, col = '255,255,255', d = 0.25}) => {
  const k = t >= at ? clamp(1 - (t - at) / d) : 0;
  return k > 0 ? <div style={{position: 'absolute', inset: 0, background: `rgba(${col},${0.85 * k})`}} /> : null;
};
export const Camera: React.FC<{t: number; keys: [number, number, number, number][]; shake?: number; children: any}> = ({t, keys, shake = 0, children}) => {
  // keys: [tiempo, zoom, cx, cy]; transición suave entre claves
  let z = keys[0][1], cx = keys[0][2], cy = keys[0][3];
  for (let i = 1; i < keys.length; i++) {
    const k = ramp(t, keys[i][0] - 0.15, 0.45);
    z = z + (keys[i][1] - z) * k; cx = cx + (keys[i][2] - cx) * k; cy = cy + (keys[i][3] - cy) * k;
  }
  const sx = shake * Math.sin(t * 53) * 14, sy = shake * Math.cos(t * 47) * 10;
  return <div style={{position: 'absolute', inset: 0, transformOrigin: `${cx}px ${cy}px`, transform: `translate(${sx}px,${sy}px) scale(${z})`}}>{children}</div>;
};

// ---------- episodio genérico: escenas + subtítulos + título + tarjeta A/B + audio ----------
export type Meta = {title: [string, string]; badge: string; endcard: [string, string, string, string]; keys: string[]; audio: string; tl: TL;
  scenes: Record<string, React.FC<{t: number; w: (tok: string) => number}>>; preload?: string[]; overlay?: React.FC<{t: number}>; grain?: number; noEnd?: boolean; noCut?: boolean; lastCap?: boolean; vignette?: number; capY?: number | ((t: number) => number)};
const normK = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zñ0-9]/g, '');
const Captions: React.FC<{t: number; m: Meta}> = ({t, m}) => {
  const L = m.tl.lines; const last = L[L.length - 1];
  const l = L.find(x => t >= x.start - 0.05 && t < x.end + 0.3); if (!l || (l === last && !m.lastCap)) return null;
  const ws = l.words; let i = ws.findIndex(x => t < x[2]); if (i < 0) i = ws.length - 1;
  const g0 = Math.floor(i / 3) * 3, grp = ws.slice(g0, g0 + 3);
  const pop = ease((t - grp[0][1]) / 0.12); const K = new Set(m.keys.map(normK));
  return (<div style={{position: 'absolute', top: typeof m.capY === 'function' ? m.capY(t) : m.capY ?? 1180, width: W, textAlign: 'center', padding: '0 60px', boxSizing: 'border-box', transform: `scale(${0.85 + 0.15 * pop})`}}>
    {grp.map((x, j) => { const on = t >= x[1]; const key = K.has(normK(x[0]));
      return <React.Fragment key={j}><span style={{display: 'inline-block', fontFamily: 'Montserrat', fontWeight: 900, fontSize: 84, lineHeight: 1.1,
        textTransform: 'uppercase', margin: '0 12px', color: key && on ? '#ffd23a' : '#ffffff', opacity: on ? 1 : 0.55, WebkitTextStroke: '14px #000',
        paintOrder: 'stroke fill', textShadow: '0 8px 18px rgba(0,0,0,.6)'}}>{x[0]}</span>{' '}</React.Fragment>; })}
  </div>);
};
const Title: React.FC<{m: Meta}> = ({m}) => (
  <div style={{position: 'absolute', top: 110, left: 60, right: 60, background: '#fff', borderRadius: 30, padding: '30px 30px 26px', textAlign: 'center', boxShadow: '0 12px 30px rgba(0,0,0,.45)'}}>
    <div style={{position: 'absolute', top: -26, left: '50%', transform: 'translateX(-50%)', background: '#e0303a', color: '#fff', fontFamily: 'Montserrat',
      fontWeight: 900, fontSize: 32, padding: '6px 22px', borderRadius: 20, whiteSpace: 'nowrap'}}>{m.badge}</div>
    <div style={{fontFamily: 'Montserrat', fontWeight: 800, fontSize: 44, color: '#111', lineHeight: 1.25}}>{m.title[0]}<br />{m.title[1]}</div>
  </div>);
const EndCard: React.FC<{t: number; m: Meta}> = ({t, m}) => {
  const L = m.tl.lines, l = L[L.length - 1]; if (t < l.start - 0.2) return null;
  const wt = (tok: string) => wordTime(m.tl, l.scene, tok); const a = ramp(t, l.start - 0.2, 0.4);
  const opt = (lab: string, txt: string, i: number) => { const b = ramp(t, wt(lab) - 0.3, 0.35);
    return (<div style={{margin: '26px 70px', padding: '30px 36px', borderRadius: 34, display: 'flex', alignItems: 'center', gap: 28, opacity: b,
      transform: `translateY(${40 * (1 - b)}px)`, background: 'rgba(18,20,28,.94)', border: `5px solid ${i === 0 ? '#f2c230' : '#5aa0ff'}`}}>
      <div style={{minWidth: 104, height: 104, borderRadius: 52, background: i === 0 ? '#f2c230' : '#5aa0ff', color: '#111', fontSize: 66, fontWeight: 900,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Montserrat'}}>{lab}</div>
      <div style={{color: '#fff', fontSize: 48, fontWeight: 800, fontFamily: 'Montserrat', lineHeight: 1.15}}>{txt}</div></div>); };
  return (<AbsoluteFill style={{background: `rgba(0,0,0,${0.62 * a})`}}>
    <div style={{position: 'absolute', top: 500, width: W, opacity: a}}>
      <div style={{textAlign: 'center', color: '#fff', fontFamily: 'Montserrat', fontWeight: 900, fontSize: 88}}>{m.endcard[0]}</div>
      {opt('A', m.endcard[1], 0)}{opt('B', m.endcard[2], 1)}
      <div style={{textAlign: 'center', color: '#f2c230', fontFamily: 'Montserrat', fontWeight: 900, fontSize: 66, marginTop: 36}}>COMENTA A o B</div>
      <div style={{textAlign: 'center', color: '#cfd3dc', fontFamily: 'Montserrat', fontWeight: 800, fontSize: 40, marginTop: 14}}>{m.endcard[3]}</div>
    </div></AbsoluteFill>);
};
export const Episode: React.FC<{m: Meta}> = ({m}) => {
  const t = useT(); const L = m.tl.lines;
  const idx = Math.max(0, L.findIndex((l, i) => t < (L[i + 1]?.start ?? 1e9) - 0.4));
  const sc = L[idx].scene, S = m.scenes[sc];
  const st = idx === 0 ? 0 : L[idx].start - 0.4; const cut = clamp((t - st) / 0.12);
  const w = (tok: string) => wordTime(m.tl, sc, tok);
  return (<AbsoluteFill style={{background: '#000'}}>
    <AbsoluteFill style={{opacity: idx === 0 || m.noCut ? 1 : cut}}>{S ? <S t={t} w={w} /> : null}</AbsoluteFill>
    <Vignette a={m.vignette ?? 0.7} /><Grain t={t} a={m.grain ?? 0.1} />
    {m.overlay ? <m.overlay t={t} /> : null}
    {!m.noEnd && <EndCard t={t} m={m} />}
    {/* sin recuadro de título arriba (orden de Diego, 2-dic): solo subtítulos y tarjeta A/B */}
    <Captions t={t} m={m} />
    <Audio src={staticFile(m.audio)} />
  </AbsoluteFill>);
};
