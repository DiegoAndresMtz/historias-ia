// «Brote zombi: colgado en el Metrocable de Medellín» (formato trend TikTok nov-2026). Guion y voz en stories/zombi_metrocable/.
import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {clamp, ease, ramp, Char, ZombieCloseup, Flash, Camera, Vignette, Meta, TL} from '../kit';
import {FLOOR, Ladera, CableLine, Pylon, Cabin, CabinInside, VoidOutside, CabinDoorFrame, Barrio, Estacion, GrayHand, Truck} from '../sets';
import p1 from '../data/zombi_metrocable_p1.json'; import p2 from '../data/zombi_metrocable_p2.json'; import p3 from '../data/zombi_metrocable_p3.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
// reparto: «tú» de amarillo
const YOU = {hair: 'ShortScratch', skin: '#c68a62', clothes: '#d9a521', pose: 'ShirtPantsBW'};
const FABI = {hair: 'GrayBun', skin: '#b07a52', clothes: '#7a3a8a', pose: 'RestingWB', accessory: 'GlassRound'};
const SAMU = {hair: 'ShortCurly', skin: '#c68a62', clothes: '#2e8b57', pose: 'ShirtPantsWB'};
const BRAY = {hair: 'Afro', skin: '#8a5a3a', clothes: '#2a4a7a', pose: 'EasingWB'};
const VALE = {hair: 'Long', skin: '#d49b74', clothes: '#e07aa0', pose: 'ShirtPantsWB'};
const SENOR = {hair: 'GrayShort', skin: '#b07a52', clothes: '#5a4a3a', pose: 'BlazerPantsWB', facialHair: 'MoustacheThin'};
const BOMB = {hair: 'BaldTop', skin: '#a8704a', clothes: '#c0392b', pose: 'BlazerPantsBW'};
const Z = (p: any) => <Char pose="RoboDanceOutline" zombie {...p} />;
const SIT = 'ClosedLegWB';
// vaivén de la cabina que se apaga solo
const swing = (t: number, t0: number, amp: number, f = 2.6) => t < t0 ? 0 : amp * Math.exp(-(t - t0) * 0.5) * Math.sin((t - t0) * f);
const tremble = (t: number, k = 1) => k * 2.2 * Math.sin(t * 31);

// casco de bombero encima de la cabeza de un Char (x = centro, top = y de la cabeza)
const Helmet: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <svg viewBox="-120 -80 240 120" style={{position: 'absolute', left: x - 120 * s, top: y - 80 * s, width: 240 * s, height: 120 * s, overflow: 'visible'}}>
    <path d="M-95 20 Q-95 -70 0 -72 Q95 -70 95 20 Z" fill="#e6c040" stroke="#0c0c10" strokeWidth={8} />
    <path d="M-118 22 L118 22 L105 36 L-105 36 Z" fill="#d4a017" stroke="#0c0c10" strokeWidth={7} />
    <rect x={-14} y={-60} width={28} height={70} fill="#c69a10" /></svg>);
// correas del morral amarrando a alguien sentado
const Straps: React.FC<{x: number; y: number; h: number; broken?: number; t: number}> = ({x, y, h, broken = 0, t}) => (
  <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
    {[0.74, 0.6].map((f, i) => { const yy = y - h * f, w = h * 0.2, br = i === 0 ? broken : 0;
      return br > 0 ? (<g key={i}><path d={`M${x - w} ${yy} l${w * 0.7} ${8 + 60 * br}`} stroke="#3a2a1a" strokeWidth={22} strokeLinecap="round" />
        <path d={`M${x + w} ${yy} l${-w * 0.7} ${-10 - 50 * br}`} stroke="#3a2a1a" strokeWidth={22} strokeLinecap="round" /></g>)
        : (<g key={i}><path d={`M${x - w} ${yy} Q${x} ${yy + 16 + Math.sin(t * 20) * 3} ${x + w} ${yy}`} stroke="#3a2a1a" strokeWidth={22} fill="none" strokeLinecap="round" />
          <rect x={x - 16} y={yy - 4} width={32} height={26} fill="#b8b8b8" stroke="#0c0c10" strokeWidth={4} /></g>); })}
  </svg>);
// manos grises que rezan (primer plano)
const PrayHands: React.FC<{t: number; k: number; gray: number}> = ({t, k, gray}) => { const sk = gray > 0.5 ? '#7f9479' : '#b07a52', sh = Math.sin(t * 29) * 3 * gray;
  return (<AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, #2a2232, #05040a 70%)'}}>
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, transform: `translate(${sh}px,0) scale(${1 + 0.05 * ease((t - k) / 2)})`}}>
      <path d="M260 1500 L400 1180 L540 1240 L560 1520 Z" fill="#7a3a8a" stroke="#0c0c10" strokeWidth={12} />
      <path d="M820 1500 L680 1180 L540 1240 L520 1520 Z" fill="#7a3a8a" stroke="#0c0c10" strokeWidth={12} />
      <path d="M540 640 Q470 650 455 760 L420 1120 Q430 1220 540 1240 Q650 1220 660 1120 L625 760 Q610 650 540 640 Z" fill={sk} stroke="#0c0c10" strokeWidth={12} />
      <line x1={540} y1={660} x2={540} y2={1230} stroke="#0c0c10" strokeWidth={8} />
      {[0, 1, 2].map(i => <path key={i} d={`M${470 + i * 8} ${780 + i * 70} q35 12 70 0 M${540} ${780 + i * 70} q35 12 70 0`} stroke="#0c0c10" strokeWidth={5} fill="none" opacity={0.5} />)}
      {gray > 0 && [...Array(6)].map((_, i) => <path key={'v' + i} d={`M${470 + i * 25} ${900 + (i % 2) * 120} q${-20} ${40} ${-10} ${90}`} stroke="#3e4c3a" strokeWidth={5} fill="none" opacity={gray} />)}
      <path d="M520 1000 q-60 30 -120 10" stroke="#e8dfc0" strokeWidth={6} fill="none" opacity={0.6} />
      {[...Array(9)].map((_, i) => <circle key={'r' + i} cx={400 + i * 16} cy={1010 + Math.sin(i / 2) * 18} r={9} fill="#e8dfc0" stroke="#0c0c10" strokeWidth={3} />)}
    </svg></AbsoluteFill>); };
// bombero colgado del arnés bajo el cable. (x,y) = punto en el cable
const Hanging: React.FC<{t: number; x: number; y: number; h: number; who?: any[]; sw?: number}> = ({t, x, y, h, who = [], sw = 0}) => {
  const rope = h * 0.25, rot = sw * Math.sin(t * 2.2);
  return (<div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transformOrigin: `${x}px ${y}px`, transform: `rotate(${rot}deg)`}}>
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}><circle cx={x} cy={y} r={20} fill="#2a2c32" stroke="#0c0c10" strokeWidth={6} />
      <line x1={x} y1={y} x2={x} y2={y + rope} stroke="#e6702a" strokeWidth={8} /></svg>
    <Char t={t} x={x} y={y + rope + h * 0.97} h={h} {...BOMB} face="Driven" seed={21} />
    <Helmet x={x} y={y + rope + h * 0.06} s={h / 1600} />
    {who.map((c, i) => <Char key={i} t={t} x={x - (i + 1) * h * 0.3} y={y + rope + h * 1.05} h={c.h || h * 0.9} {...c} seed={22 + i} />)}
  </div>); };
const Horde: React.FC<{t: number; n: number; y?: number; dim?: number; walk?: number; x0?: number; x1?: number; h?: number; dx?: number}> = ({t, n, y = 1260, dim = 0.15, walk = 0, x0 = 80, x1 = 1000, h = 520, dx = 0}) => (<>
  {[...Array(n)].map((_, i) => <Z key={i} t={t} x={x0 + random('x' + i) * (x1 - x0) + dx} y={y + random('y' + i) * 60} h={h + random('h' + i) * 80}
    hair={['ShortMessy', 'Medium', 'Bald', 'Long', 'Afro'][i % 5]} clothes={['#4f5a4c', '#5a4a5a', '#4a4f5a', '#5a5246'][i % 4]} seed={i + 10} flip={random('f' + i) > 0.5} dim={dim} walk={walk} />)}</>);
// cabina por fuera colgada sobre la ladera
const Outside: React.FC<{t: number; sky: string; cx: number; sway: number; light: number; lights?: number; ghosts?: number; zombieWin?: number; s?: number}> = ({t, sky, cx, sway, light, lights = 1, ghosts = 1, zombieWin = 0, s = 1.25}) => {
  const cy = (x: number) => 560 - (x + 50) * 0.22;
  return (<><svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}><Ladera t={t} sky={sky} top={1150} lights={lights} n={190} s={0.75} /></svg>
    <Pylon x={130} y={1500} h={1030} />
    <CableLine x0={-50} y0={cy(-50)} x1={1130} y1={cy(1130)} />
    <Cabin x={cx + 900} y={cy(cx + 900)} s={0.55} light={light * 0.8} ghosts={0.7} />
    <Cabin x={cx} y={cy(cx)} s={s} sway={sway} light={light} ghosts={ghosts} zombieWin={zombieWin} /></>); };

// ---------------- Día 1 ----------------
const d01: S = ({t, w}) => { const k = w('muerde'), bit = t > k - 0.3;
  return (<Camera t={t} keys={[[0, 1.0, 540, 1100], [k, 1.45, 700, 1050]]} shake={t > k && t < k + 0.6 ? 1 : 0}>
    <CabinInside t={t} sky="day" sway={1.2 * Math.sin(t * 1.3)} red={bit ? ramp(t, k, 0.3) : 0} />
    <Char t={t} x={860} y={FLOOR - 40} h={640} {...VALE} pose={SIT} flip face={bit ? 'Fear' : 'Calm'} seed={3} tilt={bit ? 12 * ramp(t, k, 0.3) : 0} />
    {bit ? <Z t={t} x={640 + 80 * ramp(t, k - 0.3, 0.3)} y={FLOOR} h={700} hair="GrayShort" clothes={SENOR.clothes} seed={1} flip />
         : <Char t={t} x={640} y={FLOOR - 40} h={660} {...SENOR} pose={SIT} face="Tired" seed={1} />}
    <Char t={t} x={300} y={FLOOR + 80} h={760} {...YOU} face={bit ? 'Awe' : 'Calm'} seed={5} />
    <Char t={t} x={90} y={FLOOR + 60} h={700} {...FABI} face={bit ? 'ConcernedFear' : 'Smile'} seed={6} />
    <Flash t={t} at={k} col="255,40,40" /></Camera>); };
const d02: S = ({t, w}) => { const f = w('frena'), lz = w('luz'), cu = w('cuarenta');
  const mv = t < f ? (f - t) * 140 : 0, sw = swing(t, f, 14), light = t > lz ? 0.15 : 1, sky = t > lz ? 'dusk' : 'day';
  return (<Camera t={t} keys={[[0, 1.25, 540, 700], [f, 1.25, 540, 700], [cu, 0.92, 540, 1000]]} shake={t > f && t < f + 0.6 ? 1 : 0}>
    <Outside t={t} sky={sky} cx={470 - mv} sway={sw} light={light} lights={t > lz ? 0 : 1} />
    <Flash t={t} at={lz} col="0,0,0" d={0.5} />
    <Flash t={t} at={f} col="255,255,255" d={0.2} /></Camera>); };
const d03: S = ({t, w}) => { const la = w('lanza'), br = w('brayan'), pa = w('patadas'), em = w('empuja');
  if (t < pa - 0.25) { const lun = ramp(t, la - 0.2, 0.5);
    return (<Camera t={t} keys={[[0, 1.0, 540, 1100], [la, 1.2, 420, 1050]]} shake={lun * 0.4}>
      <CabinInside t={t} sky="dusk" light={0.55} lights={0} sway={swing(t, 0, 4)} />
      <Char t={t} x={880} y={FLOOR - 40} h={640} {...VALE} pose={SIT} flip face="Fear" seed={3} tilt={tremble(t)} />
      <Z t={t} x={700 - 260 * lun} y={FLOOR + 40 * lun} h={720 + 160 * lun} hair="GrayShort" clothes={SENOR.clothes} seed={1} flip />
      <Char t={t} x={170} y={FLOOR + 80} h={760} {...YOU} face="Fear" seed={5} tilt={-6 * lun} />
      {t > br - 0.3 && <Char t={t} x={1000 - 100 * ramp(t, br - 0.3, 0.5)} y={FLOOR + 60} h={760} {...BRAY} pose="WalkingBW" face="Rage" flip walk={1 - ramp(t, br - 0.3, 0.5)} seed={7} />}
    </Camera>); }
  const op = ramp(t, pa - 0.25, 0.4), fall = ramp(t, em, 1.6);
  return (<Camera t={t} keys={[[pa - 0.25, 1.05, 540, 1000], [em, 1.0, 540, 1050]]} shake={t > pa && t < pa + 0.5 ? 1 : 0}>
    <VoidOutside t={t} sky="dusk" lights={0} />
    {fall > 0 && fall < 1 && <Z t={t} x={540 + 60 * fall} y={1500 + 900 * fall * fall} h={760 * (1 - 0.7 * fall)} hair="GrayShort" clothes={SENOR.clothes} seed={1} tilt={160 * fall} />}
    <CabinDoorFrame t={t} open={op} light={0.55} />
    {fall === 0 && <Z t={t} x={560} y={FLOOR + 40} h={820} hair="GrayShort" clothes={SENOR.clothes} seed={1} />}
    <Char t={t} x={190 + 120 * ramp(t, em - 0.4, 0.4)} y={FLOOR + 160} h={920} {...BRAY} pose="PointingFingerWB" face="Rage" seed={7} />
    <Flash t={t} at={pa} col="255,255,255" d={0.2} /><Vignette a={0.4} /></Camera>); };
const d04: S = ({t, w}) => { const cast: [any, string, number, number, string, number][] = [[YOU, 'tú', 140, 760, 'Concerned', 80], [FABI, 'fabiola', 340, 700, 'Solemn', 60],
    [SAMU, 'samuel', 500, 470, 'Fear', 60], [BRAY, 'brayan', 700, 760, 'Serious', 80]];
  const va = w('valentina');
  return (<Camera t={t} keys={[[0, 1.0, 540, 1150], [va, 1.35, 860, 1150]]}><CabinInside t={t} sky="dusk" light={0.55} lights={0} sway={1.5 * Math.sin(t)} />
    {t > va - 0.3 && <Char t={t} x={900} y={FLOOR - 40} h={640} {...VALE} pose={SIT} flip face="ConcernedFear" seed={3} tilt={tremble(t)} />}
    {t > va && <div style={{position: 'absolute', left: 860, top: FLOOR - 40 - 640 * 0.5, width: 50, height: 30, borderRadius: 15, background: '#a01818', border: '4px solid #0c0c10'}} />}
    {cast.map(([c, tok, x, h, face, dy], i) => { const k = w(tok); if (t < k - 0.3) return null; const a = ramp(t, k - 0.3, 0.45);
      return <Char key={i} t={t} x={x - 150 * (1 - a)} y={FLOOR + dy} h={h} {...c} walk={1 - a} face={face} seed={i * 4} />; })}
  </Camera>); };
const d05: S = ({t, w}) => { const co = w('corre'), ci = w('cientos'), run = Math.max(0, t - co + 0.4);
  return (<Camera t={t} keys={[[0, 1.0, 540, 900], [co, 1.0, 540, 1150], [ci, 1.15, 540, 1250]]} shake={t > ci ? 0.25 : 0}>
    <Barrio t={t} sky="dusk" cabinX={640} />
    {[0, 1, 2, 3].map(i => <Char key={i} t={t} x={-120 + run * (260 + i * 30) - i * 120} y={1500 + i * 60} h={520 + i * 40} pose="WalkingBW"
      hair={['Long', 'Short', 'Bun', 'Medium'][i]} clothes={['#2e6f9e', '#8a5a3a', '#7a4a8a', '#3b4a6b'][i]} face="Fear" walk={1} seed={30 + i} />)}
    {t > ci - 0.3 && <Horde t={t} n={10} y={1420} h={480} x0={-700} x1={-60} dx={(t - ci + 0.3) * 330} walk={1} dim={0.2} />}
    {t > ci && <Vignette a={0.55} col="70,0,0" />}</Camera>); };
const d06: S = ({t, w}) => { const te = w('temblar'), qu = w('quieta'), me = w('mece'), still = t > te, sw = me > 0 && t > me - 0.2 ? 5 * Math.sin((t - me) * 2.4) : 0;
  return (<Camera t={t} keys={[[0, 1.0, 540, 1150], [qu, 1.5, 860, 1050], [me, 1.05, 540, 1100]]}>
    <AbsoluteFill style={{transform: `rotate(${sw * 0.6}deg) scale(1.06)`}}>
      <CabinInside t={t} sky="night" light={0.3} lights={0.5} sway={sw} />
      <Char t={t} x={880} y={FLOOR - 40} h={640} {...VALE} pose={SIT} flip face={still ? 'EyesClosed' : 'ConcernedFear'} seed={3} tilt={still ? 8 : tremble(t)} dim={0.25} />
      <Char t={t} x={520} y={FLOOR - 40} h={600} {...FABI} pose={SIT} face="EyesClosed" seed={6} dim={0.3} />
      <Char t={t} x={380} y={FLOOR - 60} h={420} {...SAMU} pose={SIT} face="EyesClosed" seed={8} dim={0.3} />
      <Char t={t} x={170} y={FLOOR + 80} h={760} {...YOU} face={t > me ? 'Fear' : 'Tired'} seed={5} dim={0.15} />
    </AbsoluteFill><Vignette a={0.6} /></Camera>); };
const d07: S = ({t}) => (<AbsoluteFill style={{transform: `rotate(${2.5 * Math.sin(t * 2.4)}deg) scale(1.06)`}}>
  <CabinInside t={t} sky="night" light={0.3} lights={0.5} sway={4 * Math.sin(t * 2.4)} />
  <Char t={t} x={700} y={FLOOR - 40} h={700} {...VALE} pose={SIT} flip face="EyesClosed" seed={3} tilt={8} dim={0.25} /></AbsoluteFill>);

// ---------------- Día 2 ----------------
const e01: S = ({t, w}) => { const am = w('amarraste'), o = w('ojos');
  if (t > o - 0.15) return <AbsoluteFill><ZombieCloseup t={t} scale={1.0 + 0.06 * ease((t - o) / 2)} /><Flash t={t} at={o - 0.15} col="255,30,30" /></AbsoluteFill>;
  return (<Camera t={t} keys={[[0, 1.0, 540, 1100], [am, 1.3, 700, 1100], [w('amanecer'), 1.6, 700, 900]]}>
    <CabinInside t={t} sky="dawn" light={0.5} lights={0.3} />
    <Char t={t} x={700} y={FLOOR - 40} h={700} {...VALE} pose={SIT} face="EyesClosed" seed={3} tilt={6} />
    <Straps t={t} x={700} y={FLOOR - 40} h={700} />
    <Char t={t} x={190} y={FLOOR + 80} h={760} {...YOU} face="Tired" seed={5} />
    <Vignette a={0.45} /></Camera>); };
const e02: S = ({t, w}) => { const sa = w('sacude'), jerk = Math.sin(t * 23) * Math.sin(t * 3.1);
  if (t > sa - 0.1) return (<Camera t={t} keys={[[sa, 1.15, 540, 900], [w('vacío'), 0.95, 540, 1000]]} shake={0.3}>
    <Outside t={t} sky="dawn" cx={470} sway={12 * Math.sin((t - sa) * 2.6)} light={0.15} lights={0.2} /></Camera>);
  return (<Camera t={t} keys={[[0, 1.2, 700, 1100]]} shake={Math.abs(jerk) * 0.4}>
    <CabinInside t={t} sky="dawn" light={0.5} lights={0.3} sway={jerk * 2} />
    <Z t={t} x={700} y={FLOOR - 40} h={700} pose={SIT} hair={VALE.hair} clothes={VALE.clothes} seed={3} tilt={jerk * 8} />
    <Straps t={t} x={700} y={FLOOR - 40} h={700} />
    <Char t={t} x={170} y={FLOOR + 80} h={760} {...YOU} face="Fear" seed={5} />
    <Vignette a={0.45} col="40,0,0" /></Camera>); };
const e03: S = ({t, w}) => { const ca = w('cable'), bo = w('bombero');
  if (t > bo - 0.3) { const x = 1200 - 520 * ramp(t, bo - 0.3, 3.8);
    return (<Camera t={t} keys={[[bo - 0.3, 1.0, 540, 900], [w('cabina'), 1.2, 700, 800]]}>
      <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}><Ladera t={t} sky="dawn" top={1200} lights={0.2} n={190} s={0.7} /></svg>
      <CableLine x0={-50} y0={520} x1={1130} y1={300} />
      <Cabin x={180} y={520 - 230 * 0.186} s={1.1} light={0.15} ghosts={1} sway={2 * Math.sin(t * 2)} />
      <Hanging t={t} x={x} y={520 - (x + 50) * 0.186} h={560} sw={3} /></Camera>); }
  return (<Camera t={t} keys={[[0, 1.0, 540, 1100], [ca, 1.3, 760, 1000]]}>
    <CabinInside t={t} sky="dawn" light={0.5} lights={0.3} />
    <Char t={t} x={760} y={FLOOR + 80} h={780} {...BRAY} pose="PointingFingerBW" face="Awe" seed={7} />
    <Char t={t} x={250} y={FLOOR + 80} h={760} {...YOU} face="Concerned" seed={5} /></Camera>); };
const DoorRescue: React.FC<{t: number; open?: number; bx?: number; who?: any[]}> = ({t, open = 1, bx = 640, who = []}) => (<>
  <VoidOutside t={t} sky="dawn" lights={0.2} />
  <Hanging t={t} x={bx} y={300 - (bx + 50) * 90 / 1180 + 20} h={760} who={who} sw={1.5} />
  <CabinDoorFrame t={t} open={open} light={0.5} /></>);
const e04: S = ({t, w}) => { const ni = w('niño');
  return (<Camera t={t} keys={[[0, 1.0, 540, 1050], [w('uno'), 1.2, 600, 800], [ni, 1.05, 400, 1200]]}>
    <DoorRescue t={t} />
    {t > ni - 0.3 && <Char t={t} x={300} y={FLOOR + 140} h={560} {...SAMU} face="Fear" seed={8} />}
    {t > ni - 0.3 && <Char t={t} x={110} y={FLOOR + 160} h={860} {...FABI} face="ConcernedFear" seed={6} />}
    <Vignette a={0.4} /></Camera>); };
const e05: S = ({t, w}) => { const en = w('entrega'), re = w('revienta');
  if (t > re - 0.2) { const br = ramp(t, re - 0.1, 0.25), jerk = Math.sin(t * 23) * Math.sin(t * 3.1);
    return (<Camera t={t} keys={[[re - 0.2, 1.35, 700, 1000]]} shake={t < re + 0.6 ? 1 : 0.3}>
      <CabinInside t={t} sky="dawn" light={0.5} lights={0.3} red={0.4} />
      <Z t={t} x={700} y={FLOOR - 40} h={700} pose={SIT} hair={VALE.hair} clothes={VALE.clothes} seed={3} tilt={jerk * 10} />
      <Straps t={t} x={700} y={FLOOR - 40} h={700} broken={br} />
      <Flash t={t} at={re} col="255,40,40" d={0.3} /></Camera>); }
  const g = ramp(t, en, 1.4);
  return (<Camera t={t} keys={[[0, 1.0, 540, 1050], [en, 1.1, 520, 1000]]}>
    <DoorRescue t={t} who={g > 0.9 ? [{...SAMU, face: 'Fear', h: 420}] : []} />
    {g <= 0.9 && <Char t={t} x={300 + 260 * g} y={FLOOR + 140 - 260 * g} h={560 - 140 * g} {...SAMU} face="Fear" seed={8} />}
    <Char t={t} x={140 + 80 * g} y={FLOOR + 160} h={860} {...FABI} pose="PointingFingerWB" face="Solemn" seed={6} />
    <Vignette a={0.4} /></Camera>); };
const e06: S = ({t, w}) => { const su = w('suelta'), mu = w('muerde'), to = w('tobillo');
  if (t > mu - 0.15 && t < to + 0.1) return <AbsoluteFill><ZombieCloseup t={t} scale={1.04 + 0.06 * ease((t - mu) / 1.2)} /><Flash t={t} at={mu - 0.15} col="255,20,20" /></AbsoluteFill>;
  const lun = ramp(t, su, 0.9), fell = t > to;
  return (<Camera t={t} keys={[[0, 1.1, 600, 1100], [to, 1.3, 520, 1250]]} shake={fell ? 0.6 : lun * 0.4}>
    <CabinInside t={t} sky="dawn" light={0.45} lights={0.3} red={fell ? 0.7 : 0.2} />
    <Char t={t} x={380} y={FLOOR + 80} h={820} {...FABI} face={fell ? 'Rage' : 'ConcernedFear'} seed={6} tilt={fell ? -14 : -5 * lun} />
    <Z t={t} x={780 - 300 * lun} y={fell ? FLOOR + 160 : FLOOR + 40} h={fell ? 620 : 760} hair={VALE.hair} clothes={VALE.clothes} seed={3} flip tilt={fell ? 40 : 0} />
    {fell && <Vignette a={0.7} col="90,0,0" />}</Camera>); };
const e07: S = ({t}) => (<AbsoluteFill><CabinInside t={t} sky="dawn" light={0.45} lights={0.3} red={0.6} />
  <Char t={t} x={380} y={FLOOR + 80} h={820} {...FABI} face="Rage" seed={6} tilt={-14} />
  <Z t={t} x={520} y={FLOOR + 160} h={620} hair={VALE.hair} clothes={VALE.clothes} seed={3} flip tilt={40} /></AbsoluteFill>);

// ---------------- Día 3 ----------------
const f01: S = ({t, w}) => { const em = w('empujaste'), gr = w('grito'), fall = ramp(t, em, 2.4);
  if (t > gr + 0.6) return (<Camera t={t} keys={[[gr + 0.6, 1.0, 540, 1100], [w('barrio'), 1.25, 540, 1300]]}>
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}><Ladera t={t} sky="day" top={600} lights={0} n={240} s={0.9} /></svg><Vignette a={0.5} /></Camera>);
  return (<Camera t={t} keys={[[0, 1.0, 540, 1050]]} shake={t > em && t < em + 0.5 ? 0.8 : 0}>
    <VoidOutside t={t} sky="day" lights={0} />
    <Z t={t} x={540 + 40 * fall} y={1500 + 1000 * fall * fall} h={780 * (1 - 0.75 * fall)} hair={VALE.hair} clothes={VALE.clothes} seed={3} tilt={180 * fall} />
    <CabinDoorFrame t={t} open={1} light={0.7} />
    <Char t={t} x={200} y={FLOOR + 160} h={900} {...YOU} pose="PointingFingerWB" face="Fear" seed={5} />
    <Flash t={t} at={em} col="255,255,255" d={0.2} /></Camera>); };
const f02: S = ({t, w}) => { const es = w('espéreme');
  if (t < es - 0.3) { const x = 300 + 700 * ramp(t, 0.3, Math.max(1, es - 0.6));
    return (<Camera t={t} keys={[[0, 1.0, 540, 900]]}>
      <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}><Ladera t={t} sky="day" top={1200} lights={0} n={190} s={0.7} /></svg>
      <CableLine x0={-50} y0={520} x1={1130} y1={300} />
      <Cabin x={180} y={520 - 230 * 0.186} s={1.1} light={0.15} ghosts={1} sway={2 * Math.sin(t * 2)} />
      <Hanging t={t} x={x} y={520 - (x + 50) * 0.186} h={520} who={[{...BRAY, face: 'Fear'}]} sw={3} /></Camera>); }
  return (<Camera t={t} keys={[[es - 0.3, 1.05, 560, 900], [w('usted'), 1.2, 600, 800]]}><DoorRescue t={t} bx={600} />
    <Char t={t} x={170} y={FLOOR + 160} h={900} {...YOU} face="Concerned" seed={5} /><Vignette a={0.4} /></Camera>); };
const f03: S = ({t, w}) => { const ve = w('ves'), ro = w('rodeado'), cl = ramp(t, ro - 0.4, 1.8);
  if (t < ve - 0.3) return (<Camera t={t} keys={[[0, 1.0, 540, 1050], [w('volvió'), 1.15, 540, 900]]}><DoorRescue t={t} bx={-400} />
    <Char t={t} x={170} y={FLOOR + 160} h={900} {...YOU} face="Solemn" seed={5} /><Vignette a={0.5} /></Camera>);
  return (<Camera t={t} keys={[[ve - 0.3, 0.95, 540, 1100], [ro, 1.3, 540, 1150]]} shake={t > ro ? 0.3 : 0}>
    <Estacion t={t} sky="day" light={0.7} />
    {[0, 1].map(pass => [...Array(8)].map((_, i) => { const a = (i / 8) * Math.PI * 2 + 0.2, r = 600 - 300 * cl, side = Math.cos(a);
      if ((Math.sin(a) > 0) !== (pass === 1)) return null;
      return <Z key={pass + '-' + i} t={t} x={540 + side * r} y={FLOOR + 80 + Math.sin(a) * 120} h={560 + Math.sin(a) * 60} hair={['ShortMessy', 'Long', 'Bald', 'Afro'][i % 4]} seed={70 + i} flip={side > 0} walk={1} dim={0.1 + (pass ? 0 : 0.2)} />; })
      .concat(pass === 0 ? [<React.Fragment key="b"><Char t={t} x={540} y={FLOOR + 80} h={700} {...BOMB} face="Fear" seed={21} /><Helmet x={540} y={FLOOR + 80 - 700 * 0.91} s={700 / 1600} /></React.Fragment>] : []))}
    {t > ro && <Vignette a={0.6} col="80,0,0" />}</Camera>); };
const f04: S = ({t, w}) => { const re = w('rezar'), gr = w('grises'), pe = w('perdón');
  if (t > gr - 0.2 && t < pe - 0.3) return <PrayHands t={t} k={gr} gray={ramp(t, gr - 0.2, 0.4)} />;
  const late = t > pe - 0.3;
  return (<Camera t={t} keys={late ? [[0, 1.5, 560, 1000]] : [[0, 1.0, 540, 1150], [re, 1.3, 560, 1100]]}>
    <CabinInside t={t} sky="night" light={0.3} lights={0.6} />
    <Char t={t} x={560} y={FLOOR - 40} h={660} {...FABI} pose={SIT} face={late ? 'Solemn' : 'EyesClosed'} seed={6} dim={late ? 0.1 : 0.25} skin={late ? '#93a08a' : FABI.skin} />
    {!late && <Char t={t} x={170} y={FLOOR + 80} h={760} {...YOU} face="Tired" seed={5} dim={0.2} />}
    <Vignette a={0.6} /></Camera>); };
const f05: S = ({t, w}) => { const lu = w('luz'), ar = w('arranca'), go = t > ar ? (t - ar) * (t - ar) * 160 : 0;
  return (<Camera t={t} keys={[[0, 1.1, 540, 800], [ar, 1.0, 540, 900]]} shake={t > ar && t < ar + 0.5 ? 1 : 0}>
    <Outside t={t} sky="dawn" cx={420 + go} sway={swing(t, ar, -10)} light={t > lu ? 1 : 0.15} lights={t > lu ? 1 : 0.1} />
    <Flash t={t} at={lu} col="255,245,200" d={0.4} /></Camera>); };
const f06: S = ({t, w}) => { const ci = w('cientos');
  if (t > ci - 0.15 && t < ci + 1.1) return <AbsoluteFill><ZombieCloseup t={t} scale={1.02 + 0.06 * ease((t - ci) / 1.2)} /><Flash t={t} at={ci - 0.15} col="255,30,30" /></AbsoluteFill>;
  const many = t > ci;
  return (<Camera t={t} keys={many ? [[0, 1.0, 540, 1150]] : [[0, 1.0, 540, 1100], [w('soldados'), 1.15, 540, 1150]]} shake={many ? 0.3 : 0}>
    <Estacion t={t} sky="dawn" light={0.8} wheel={t * 0.2} />
    {many && <><Horde t={t} n={12} y={1200} h={420} dim={0.35} x0={40} x1={1040} /><Horde t={t} n={8} y={1430} h={620} dim={0.1} x0={60} x1={1020} /></>}
    {many && <Vignette a={0.55} col="70,0,0" />}</Camera>); };
const f07: S = ({t, w}) => { const ca = w('cabeza'), ab = w('abren');
  if (t > ab - 0.2) { const op = ramp(t, ab - 0.2, 0.6), rush = ramp(t, ab + 0.3, 1.8);
    return (<Camera t={t} keys={[[ab - 0.2, 1.0, 540, 1050], [ab + 1.5, 1.15, 540, 1000]]} shake={0.5}>
      <Estacion t={t} sky="dawn" light={0.8} />
      <Horde t={t} n={7} y={1300 + 200 * rush} h={620 + 500 * rush} x0={260} x1={820} dim={0.1} walk={1} />
      <CabinDoorFrame t={t} open={op} light={0.5} />
      <Flash t={t} at={ab} col="255,40,40" d={0.4} /><Vignette a={0.6} col="80,0,0" /></Camera>); }
  const up = t > ca - 0.2;
  return (<Camera t={t} keys={[[0, 1.0, 540, 1150], [ca, 1.25, 640, 1000]]} shake={up && t < ca + 0.6 ? 1 : 0}>
    <CabinInside t={t} sky="dawn" light={0.9} lights={0.5} />
    {up ? <Z t={t} x={760} y={FLOOR + 20} h={760} hair={FABI.hair} clothes={FABI.clothes} seed={6} flip />
        : <Char t={t} x={760} y={FLOOR - 40} h={660} {...FABI} pose={SIT} face="EyesClosed" seed={6} tilt={10} skin="#93a08a" />}
    <Char t={t} x={300} y={FLOOR + 160} h={960} {...YOU} face={up ? 'Fear' : 'Concerned'} seed={5} flip />
    <Flash t={t} at={ca} col="255,30,30" d={0.35} /></Camera>); };
const f08: S = ({t, w}) => { const tu = w('tú');
  if (t < tu - 0.3) return (<Camera t={t} keys={[[0, 1.0, 540, 1150]]}>
    <Barrio t={t} sky="day" cabinX={820} />
    <Truck x={820} y={1560} s={0.9} />
    <Char t={t} x={330} y={FLOOR + 120} h={760} {...BRAY} pose="WalkingBW" face="Solemn" walk={1} seed={7} />
    <Char t={t} x={520} y={FLOOR + 120} h={520} {...SAMU} pose="WalkingWB" face="Solemn" walk={1} seed={8} /><Vignette a={0.4} /></Camera>);
  return (<Camera t={t} keys={[[tu - 0.3, 1.0, 540, 800], [w('último'), 1.35, 540, 760]]}>
    <Outside t={t} sky="dusk" cx={540} sway={3 * Math.sin(t * 1.5)} light={0.6} lights={0.3} ghosts={0} zombieWin={1} s={1.5} /><Vignette a={0.55} /></Camera>); };
const f09: S = ({t}) => (<AbsoluteFill><Outside t={t} sky="dusk" cx={540} sway={3 * Math.sin(t * 1.5)} light={0.6} lights={0.3} ghosts={0} zombieWin={1} s={1.5} /></AbsoluteFill>);

const KEYS = ['uno', 'dos', 'tres', 'metrocable', 'muerde', 'muchacha', 'frena', 'luz', 'cuarenta', 'suelo', 'lanza', 'brayan', 'patadas', 'vacío', 'cinco', 'tú',
  'fabiola', 'samuel', 'valentina', 'mordida', 'temblar', 'corre', 'cientos', 'medianoche', 'quieta', 'mece', 'amarraste', 'ojos', 'ella', 'correas', 'sacude', 'cable',
  'bombero', 'arnés', 'niño', 'revienta', 'suelta', 'tobillo', 'empujaste', 'grito', 'techos', 'volvió', 'rodeado', 'rezar', 'grises', 'perdón', 'arranca', 'andén',
  'soldados', 'cabeza', 'puertas', 'salvaron', 'último'];
const TITLE: [string, string] = ['Brote zombi en Medellín:', 'colgado en el Metrocable'];
export const ZOMBI_METROCABLE: Record<number, Meta> = {
  1: {title: TITLE, badge: 'DÍA 1', keys: KEYS, audio: 'zombi_metrocable_p1.m4a', tl: p1 as unknown as TL, scenes: {d01, d02, d03, d04, d05, d06, d07},
      endcard: ['¿QUÉ HACES?', 'La amarras con las correas', 'La dejas sentada y la vigilas', 'EL DÍA 2 SALE HOY · SÍGUEME']},
  2: {title: TITLE, badge: 'DÍA 2', keys: KEYS, audio: 'zombi_metrocable_p2.m4a', tl: p2 as unknown as TL, scenes: {e01, e02, e03, e04, e05, e06, e07},
      endcard: ['¿QUÉ HACES?', 'Empujas a Valentina', 'Te cuelgas del cable', 'EL FINAL SALE HOY · SÍGUEME']},
  3: {title: TITLE, badge: 'DÍA 3 · FINAL', keys: KEYS, audio: 'zombi_metrocable_p3.m4a', tl: p3 as unknown as TL, scenes: {f01, f02, f03, f04, f05, f06, f07, f08, f09},
      endcard: ['¿LA HABRÍAS EMPUJADO?', 'Sí, la empujo', 'No, no soy capaz', 'SÍGUEME PARA MÁS HISTORIAS']},
};
