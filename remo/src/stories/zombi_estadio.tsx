// «Brote zombi en El Campín: quedaste atrapado en la final» (formato trend TikTok nov-2026). Guion y voz en stories/zombi_estadio/.
import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {ease, ramp, Char, ZombieCloseup, Flash, Camera, Vignette, Meta, TL} from '../kit';
import {FLOOR, Stadium, Tunnel, Locker, Bench, Oblea, Ball, StadiumGate, BusSide, BusDoor, Helicopter} from '../sets';
import p1 from '../data/zombi_estadio_p1.json'; import p2 from '../data/zombi_estadio_p2.json'; import p3 from '../data/zombi_estadio_p3.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
// venda en el cuello (coordenadas del viewBox del Char); col pasa de blanco a negro
const VENDA = (col: string) => (<g><path d="M440 470 Q540 525 650 470 L655 545 Q540 600 435 545 Z" fill={col} stroke="#0c0c10" strokeWidth={9} />
  <path d="M470 500 L620 500 M465 525 L625 522" stroke="#0c0c10" strokeWidth={4} opacity={0.4} /></g>);
const NECK_BLOOD = (<g><ellipse cx={590} cy={500} rx={46} ry={34} fill="#9a0a0a" /><path d="M600 520 q8 60 -4 120" stroke="#9a0a0a" strokeWidth={16} fill="none" /></g>);
// reparto: «tú» de amarillo (camiseta de hincha)
const YOU = {hair: 'ShortScratch', skin: '#c68a62', clothes: '#f2c230', pose: 'ShirtPantsBW'};
const JULI = {hair: 'ShortMessy', skin: '#d49b74', clothes: '#1f4fa8', pose: 'ShirtPantsWB'};
const WIL = {hair: 'Bald', skin: '#8a5a3a', clothes: '#e0601a', pose: 'BlazerPantsBW', facialHair: 'Goatee'};
const SANDRA = {hair: 'GrayBun', skin: '#b07a52', clothes: '#c8202a', pose: 'RestingWB', accessory: 'GlassRound'};
const ARQ = {hair: 'Afro', skin: '#6a4028', clothes: '#a8d820', pose: 'CrossedArmsBW'};
const FAN = {hair: 'Short', skin: '#d49b74', clothes: '#c8202a', pose: 'PointingFingerBW'};
const SOLD = {hair: 'Beanie', skin: '#8a5a3a', clothes: '#4a5a3a', pose: 'PointingFingerBW'};
const SIT = 'ClosedLegWB';
const Z = (p: any) => <Char pose="RoboDanceOutline" zombie {...p} />;
const ZJULI = (p: any) => <Z hair="ShortMessy" zclothes="#1f3a78" {...p} />;
const ZSANDRA = (p: any) => <Z hair="GrayBun" zclothes="#8a1a20" {...p} />;
const tremble = (t: number, k = 1) => k * 2.2 * Math.sin(t * 31);
const Horde: React.FC<{t: number; n: number; y?: number; dim?: number; walk?: number; x0?: number; x1?: number; h?: number; dx?: number; dy?: number; lie?: number}> = ({t, n, y = 1260, dim = 0.15, walk = 0, x0 = 80, x1 = 1000, h = 520, dx = 0, dy = 0, lie = 0}) => (<>
  {[...Array(n)].map((_, i) => { const l = clampL(lie * 1.4 - random('l' + i) * 0.4);
    return <Z key={i} t={t} x={x0 + random('x' + i) * (x1 - x0) + dx} y={y + random('y' + i) * 60 + dy} h={h + random('h' + i) * 80}
      hair={['ShortMessy', 'Medium', 'Bald', 'Long', 'Afro'][i % 5]} zclothes={['#1f3a78', '#8a1a20', '#4a4f5a', '#c8b040', '#e8e8e8'][i % 5]} seed={i + 10}
      flip={random('f' + i) > 0.5} dim={dim} walk={walk} tilt={l * (random('f' + i) > 0.5 ? -82 : 82)} />; })}</>);
const clampL = (x: number) => Math.max(0, Math.min(1, x));
// cortina de la rendija: solo se ve una franja en el centro
const Slit = () => (<><div style={{position: 'absolute', left: 0, top: 0, width: 250, height: 1920, background: '#3a2c20', borderRight: '14px solid #0c0c10'}} />
  <div style={{position: 'absolute', right: 0, top: 0, width: 250, height: 1920, background: '#3a2c20', borderLeft: '14px solid #0c0c10'}} /></>);

// ---------------- Día 1 ----------------
const d01: S = ({t, w}) => { const g = w('gol'), k = w('muerde'), bit = t > k - 0.1;
  if (t > k - 0.1 && t < k + 0.9) return <AbsoluteFill><ZombieCloseup t={t} hair="#3a2a1a" scale={1.0 + 0.06 * ease((t - k) / 1.2)} /><Flash t={t} at={k - 0.1} col="255,30,30" /></AbsoluteFill>;
  const jump = t > g && !bit ? Math.abs(Math.sin((t - g) * 9)) * 40 : 0;
  return (<Camera t={t} keys={[[0, 1.0, 540, 1150], [k + 0.9, 1.25, 520, 1250]]} shake={bit ? 0.6 : (t > g ? 0.25 : 0)}>
    <Stadium t={t} panic={t > g ? 0.9 : 0.2} red={bit ? 0.8 : 0} />
    {bit ? <Z t={t} x={640} y={FLOOR + 190} h={880} hair="Short" zclothes="#c8202a" seed={3} tilt={-24} flip />
         : <Char t={t} x={780} y={FLOOR + 190 - jump} h={860} {...FAN} face="SmileBig" seed={3} flip />}
    <Char t={t} x={bit ? 440 : 470} y={FLOOR + 190 - (bit ? 0 : jump * 0.8)} h={860} {...JULI} face={bit ? 'Fear' : 'SmileBig'} seed={4} tilt={bit ? -16 : 0} over={bit ? NECK_BLOOD : undefined} />
    <Char t={t} x={170} y={FLOOR + 210 - (bit ? 0 : jump * 0.6)} h={880} {...YOU} pose={bit ? 'ShirtPantsBW' : 'PointingFingerBW'} face={bit ? 'Awe' : 'SmileBig'} seed={5} />
    <Flash t={t} at={g} d={0.2} />
  </Camera>); };
const d02: S = ({t, w}) => { const tr = w('tribunas'), mu = w('muerde'), gr = w('grita'), p = ramp(t, tr - 0.3, 1), r = t - tr;
  return (<Camera t={t} keys={[[0, 1.35, 540, 820], [w('campín'), 1.0, 540, 960], [tr, 1.0, 540, 1100], [gr, 1.15, 540, 1250]]} shake={t > gr ? 0.45 : 0}>
    <Stadium t={t} panic={0.25 + 0.75 * p} zcrowd={ramp(t, mu - 0.2, 1.5)} red={t > mu ? 0.6 : 0} />
    {t > tr - 0.3 && <>
      {[0, 1, 2].map(i => <Char key={i} t={t} x={1150 - r * 330 - i * 230} y={FLOOR + 170 + i * 30} h={760} pose="WalkingWB" hair={['Long', 'Short', 'Medium'][i]}
        clothes={['#1f4fa8', '#e8e8e8', '#c8202a'][i]} face="Fear" walk={1} flip seed={30 + i} />)}
      {t > mu - 0.2 && <><Z t={t} x={360} y={FLOOR + 230} h={880} hair="Afro" zclothes="#1f4fa8" seed={21} tilt={-20} flip />
        <Char t={t} x={230} y={FLOOR + 240} h={840} hair="Bun" clothes="#f2c230" face="Fear" seed={22} tilt={-14} pose="ShirtPantsWB" /></>}
    </>}
    {t > mu && <Vignette a={0.5} col="80,0,0" />}
  </Camera>); };
const d03: S = ({t, w}) => { const he = w('herida'), wi = w('wílmer'), tu = w('túnel');
  if (t < tu - 0.3) { const a = ramp(t, wi - 0.4, 0.6);
    return (<Camera t={t} keys={[[0, 1.25, 420, 1050], [wi, 1.0, 540, 1150]]} shake={0.15}>
      <Stadium t={t} panic={1} zcrowd={0.8} red={0.5} />
      <Char t={t} x={330} y={FLOOR + 200} h={860} {...JULI} face="ConcernedFear" seed={4} tilt={-8 + tremble(t, 0.6)} over={t > he - 0.2 ? NECK_BLOOD : undefined} />
      <Char t={t} x={110} y={FLOOR + 220} h={880} {...YOU} face="Fear" seed={5} />
      {a > 0 && <Char t={t} x={1150 - 380 * a} y={FLOOR + 200} h={880} {...WIL} pose={a > 0.95 ? 'PointingFingerBW' : 'WalkingBW'} face="Driven" seed={7} walk={1 - a} flip />}
      <Vignette a={0.5} col="70,0,0" /></Camera>); }
  const u = ramp(t, tu - 0.3, 2.6);
  return (<Camera t={t} keys={[[tu - 0.3, 1.0, 540, 1200]]}>
    <Tunnel t={t} light={0.85} glow={1} shapes={ramp(t, tu + 0.6, 0.6)} />
    {[[WIL, 640, 7], [JULI, 420, 4], [YOU, 220, 5]].map(([c, x0, sd]: any, i) => { const k = clampL(u * 1.1 - i * 0.12), h = 380 + 520 * k;
      return <Char key={i} t={t} x={540 + (x0 - 540) * (0.4 + 0.6 * k)} y={1200 + 460 * k} h={h} {...c} pose="WalkingBW" face={i === 1 ? 'ConcernedFear' : 'Fear'} walk={1} seed={sd}
        over={i === 1 ? NECK_BLOOD : undefined} />; })}
  </Camera>); };
const d04: S = ({t, w}) => { const cast: [any, string, number, number, string, number][] = [[YOU, 'tú', 130, 800, 'Concerned', 120], [JULI, 'julián', 330, 780, 'Tired', 110],
    [WIL, 'wílmer', 540, 820, 'Serious', 100], [SANDRA, 'sandra', 750, 740, 'Concerned', 100], [ARQ, 'arquero', 950, 840, 'Solemn', 110]];
  return (<Camera t={t} keys={[[0, 1.0, 540, 1150], [w('guantes'), 1.4, 920, 1150]]}><Locker t={t} light={0.8} />
    {cast.map(([c, tok, x, h, face, dy], i) => { const k = w(tok); if (t < k - 0.3) return null; const a = ramp(t, k - 0.3, 0.45);
      return <Char key={i} t={t} x={x - 150 * (1 - a)} y={FLOOR + dy} h={h} {...c} walk={1 - a} face={face} seed={i * 4} over={i === 1 ? VENDA('#f4f6f8') : undefined} />; })}
    {t > w('obleas') - 0.2 && <><Oblea x={700} y={FLOOR + 70} r={42} /><Oblea x={790} y={FLOOR + 80} r={42} roll={0.3} /></>}
  </Camera>); };
const d05: S = ({t, w}) => { const at = w('atranca'), go = w('golpes'), re = w('rendija'), oj = w('ojos');
  if (t > oj - 0.1) return (<AbsoluteFill><ZombieCloseup t={t} hair="#2a2a2a" scale={1.05 + 0.08 * ease((t - oj) / 1.5)} /><Slit /><Flash t={t} at={oj - 0.1} col="255,30,30" /></AbsoluteFill>);
  const st = ramp(t, at, 1.4), kn = t > go - 0.1 ? 1 : 0;
  return (<Camera t={t} keys={[[0, 1.0, 540, 1150], [go, 1.1, 700, 1100], [re, 2.3, 719, 800]]} shake={kn * 0.25}>
    <Locker t={t} light={0.7} knock={kn} eyes={t > re ? ramp(t, re, 0.4) : 0} stretcher={st} />
    <Char t={t} x={300 + 150 * st} y={FLOOR + 110} h={820} {...WIL} pose="PointingFingerBW" face="Driven" seed={7} walk={st < 1 ? 1 : 0} />
    <Char t={t} x={110} y={FLOOR + 140} h={760} {...YOU} face={kn ? 'Fear' : 'Concerned'} seed={5} tilt={kn ? tremble(t) : 0} />
    {t > re && <Vignette a={0.5} col="60,0,0" />}</Camera>); };
const d06: S = ({t, w}) => { const ne = w('negra'), wi = w('wílmer'), ca = w('cambia'), tu = w('túnel'), col = t > ne - 0.2 ? '#1a1414' : '#f4f6f8';
  if (t < wi - 0.3) return (<Camera t={t} keys={[[0, 1.0, 540, 1150], [w('fiebre'), 1.35, 540, 1100], [ne, 2.1, 540, 900]]}>
    <Locker t={t} light={0.3} /><Bench x={540} y={FLOOR + 40} s={1.2} />
    <Char t={t} x={540} y={FLOOR + 240} h={700} {...JULI} pose={SIT} face="Tired" seed={4} tilt={tremble(t, 1.4)} over={VENDA(col)} />
    {t > ne && <Vignette a={0.55} col="40,0,0" />}<Vignette a={0.5} /></Camera>);
  return (<Camera t={t} keys={[[wi - 0.3, 1.0, 540, 1150], [ca, 1.25, 600, 1000]]}>
    <Locker t={t} light={0.3} red={t > ca ? 0.5 : 0} /><Bench x={540} y={FLOOR - 60} s={0.6} />
    <Char t={t} x={540} y={FLOOR + 50} h={380} {...JULI} pose={SIT} face="Tired" seed={4} dim={0.4} tilt={tremble(t, 1.4)} over={VENDA(col)} />
    <Char t={t} x={260} y={FLOOR + 380} h={1200} {...YOU} face="Concerned" seed={5} dim={0.15} />
    <Char t={t} x={820} y={FLOOR + 380} h={1240} {...WIL} pose={t > tu - 0.2 ? 'PointingFingerBW' : 'CrossedArmsBW'} face="Serious" seed={7} flip dim={0.15} />
    <Vignette a={0.55} /></Camera>); };
const d07: S = ({t}) => (<Camera t={t} keys={[[0, 1.4, 540, 1050]]}>
  <Locker t={t} light={0.25} red={0.4} /><Bench x={540} y={FLOOR + 40} s={1.2} />
  <Char t={t} x={540} y={FLOOR + 240} h={700} {...JULI} pose={SIT} face="Tired" seed={4} tilt={tremble(t, 1.6)} over={VENDA('#1a1414')} />
  <Vignette a={0.6} col="60,0,0" /></Camera>);

// ---------------- Día 2 ----------------
const e01: S = ({t, w}) => { const am = w('amarraste'), ti = ramp(t, am, 1.2);
  return (<Camera t={t} keys={[[0, 1.0, 540, 1150], [am, 1.3, 540, 1100], [w('acaso'), 1.15, 540, 1150]]}>
    <Locker t={t} light={0.55} />
    <Bench x={540} y={FLOOR + 40} s={1.2} tied={ti} />
    <Char t={t} x={540} y={FLOOR + 240} h={700} {...JULI} pose={SIT} face="Tired" seed={4} tilt={tremble(t, 0.8)} over={VENDA('#1a1414')} />
    <Char t={t} x={230 + 60 * ti} y={FLOOR + 120} h={820} {...YOU} pose="PointingFingerBW" face="Solemn" seed={5} />
    <Char t={t} x={900} y={FLOOR + 110} h={830} {...WIL} pose="CrossedArmsBW" face="Suspicious" seed={7} flip />
    {ti > 0.95 && <Vignette a={0.35} />}</Camera>); };
const e02: S = ({t, w}) => { const he = w('helicóptero'), me = w('megáfono'), hx = -300 + 1500 * ramp(t, he - 0.6, 6.5);
  return (<Camera t={t} keys={[[0, 1.0, 540, 1000], [me, 1.1, Math.min(900, Math.max(200, hx)), 800]]}>
    <Stadium t={t} sky="dawn" light={0} crowd={0.35} zcrowd={1} />
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
      <polygon points={`${hx},560 ${hx - 260},1500 ${hx + 260},1500`} fill="#fff6d0" opacity={0.12} />
      {t > me && [0, 1, 2].map(i => { const p = ((t * 1.3 + i / 3) % 1); return <path key={i} d={`M${hx + 120 + p * 120} ${440 - p * 60} q${50 + p * 60} ${70} 0 ${150 + p * 80}`} stroke="#fff6d0" strokeWidth={9} fill="none" opacity={0.8 * (1 - p)} />; })}
    </svg>
    <Helicopter t={t} x={hx} y={560} s={0.6} />
    <Vignette a={0.4} /></Camera>); };
const e03: S = ({t, w}) => { const ll = w('llena'), full = t > ll - 0.15;
  return (<Camera t={t} keys={[[0, 1.2, 540, 900], [w('cancha'), 1.0, 540, 1100], [ll, 1.15, 540, 1250]]} shake={full && t < ll + 0.6 ? 0.8 : 0}>
    <Stadium t={t} low sky="dawn" light={0} crowd={0.35} zcrowd={1} red={full ? 0.5 : 0} />
    {full ? <><Horde t={t} n={14} y={1140} h={300} dim={0.4} /><Horde t={t} n={9} y={1380} h={560} dim={0.15} x0={60} x1={1020} walk={0.5} /></>
          : [0, 1, 2].map(i => <Z key={i} t={t} x={220 + i * 320} y={1160} h={300} seed={50 + i} dim={0.55} hair={['Long', 'Bald', 'ShortMessy'][i]} />)}
    <Flash t={t} at={ll - 0.15} col="255,30,30" d={0.3} />{full && <Vignette a={0.55} col="70,0,0" />}</Camera>); };
const e04: S = ({t, w}) => { const ba = w('banca'), mo = w('mordidas'), va = w('vacía');
  return (<Camera t={t} keys={[[0, 1.15, 380, 1150], [ba, 1.0, 540, 1150], [mo, 2.0, 880, 1420], [va, 1.5, 860, 1400]]} shake={t > va && t < va + 0.5 ? 0.6 : 0}>
    <Locker t={t} light={0.5} red={t > va ? 0.5 : 0} />
    <Bench x={880} y={FLOOR + 40} s={0.75} torn={1} />
    {[[YOU, 90, 5, 'Explaining', false], [WIL, 240, 7, 'Serious', true], [SANDRA, 390, 11, 'Concerned', true], [ARQ, 530, 13, 'Driven', true]].map(([c, x, sd, f, fl]: any, i) =>
      <Char key={i} t={t} x={x} y={FLOOR + 120} h={720} {...c} face={t > va ? 'Fear' : f} seed={sd} flip={fl} />)}
    <Flash t={t} at={va} col="255,255,255" d={0.25} />{t > va && <Vignette a={0.55} col="60,0,0" />}</Camera>); };
const e05: S = ({t, w}) => { const sa = w('salta'), mu = w('muerde'), ho = w('hombro'), ob = w('obleas');
  if (t > mu - 0.1 && t < ho + 0.45) return (<AbsoluteFill><ZombieCloseup t={t} hair="#2a1a14" scale={1.04 + 0.06 * ease((t - mu) / 1.2)} /><Flash t={t} at={mu - 0.1} col="255,20,20" /></AbsoluteFill>);
  const lu = ramp(t, sa - 0.3, 0.6), fell = t > ho;
  return (<Camera t={t} keys={fell ? [[ho, 1.0, 540, 1150], [ob, 1.5, 620, 1450]] : [[0, 1.1, 540, 1150]]} shake={fell ? 0.3 : lu * 0.5}>
    <Locker t={t} light={0.5} red={fell ? 0.7 : 0.3} />
    <Char t={t} x={fell ? 400 : 330} y={fell ? FLOOR + 230 : FLOOR + 110} h={fell ? 700 : 780} {...SANDRA} face={fell ? 'Rage' : 'Fear'} seed={11} tilt={fell ? -62 : 6 * lu} />
    <ZJULI t={t} x={fell ? 640 : 900 - 440 * lu} y={fell ? FLOOR + 150 : FLOOR + 110} h={fell ? 720 : 800} seed={4} tilt={fell ? -30 : -22 * lu} flip />
    {fell && [0, 1, 2].map(i => <Oblea key={i} x={480 + (t - ob + 0.4) * (180 + i * 90)} y={FLOOR + 160 + i * 50} r={44} roll={(t - ob) * (1.2 + i * 0.4)} />)}
    {fell && <Vignette a={0.6} col="90,0,0" />}</Camera>); };
const e06: S = ({t, w}) => { const es = w('estrella'), vo = w('voltea');
  if (t > vo - 0.15) return (<AbsoluteFill><ZombieCloseup t={t} hair="#2a1a14" scale={1.0 + 0.08 * ease((t - vo) / 1.5)} /><Flash t={t} at={vo - 0.15} col="255,30,30" /></AbsoluteFill>);
  const p = ramp(t, es - 0.3, 0.5);
  return (<Camera t={t} keys={[[0, 1.0, 540, 1150], [es, 1.2, 380, 1150]]} shake={t > es && t < es + 0.6 ? 0.9 : 0}>
    <Locker t={t} light={0.5} red={0.5} />
    <ZJULI t={t} x={420 - 220 * p} y={FLOOR + 110} h={800} seed={4} tilt={14 * p} />
    <Char t={t} x={640 - 200 * p} y={FLOOR + 120} h={840} {...ARQ} pose="PointingFingerBW" face="Rage" seed={13} flip walk={p < 1 ? 1 : 0} />
    <Char t={t} x={930} y={FLOOR + 130} h={800} {...YOU} face="Fear" seed={5} flip tilt={tremble(t)} />
    <Vignette a={0.55} col="70,0,0" /></Camera>); };
const e07: S = ({t}) => (<AbsoluteFill><Locker t={t} light={0.45} red={0.7} />
  <Char t={t} x={330} y={FLOOR + 230} h={700} {...SANDRA} face="Tired" seed={11} tilt={-60} dim={0.2} />
  <ZJULI t={t} x={560} y={FLOOR + 110} h={820} seed={4} />
  <Char t={t} x={880} y={FLOOR + 120} h={820} {...ARQ} pose="PointingFingerBW" face="Driven" seed={13} flip /><Vignette a={0.6} col="70,0,0" /></AbsoluteFill>);

// ---------------- Día 3 ----------------
const f01: S = ({t, w}) => { const de = w('detrás'), x = -150 + 190 * t;
  return (<Camera t={t} keys={[[0, 1.0, 540, 1150], [de, 1.1, Math.min(700, Math.max(380, x - 200)), 1200]]}>
    <Stadium t={t} low sky="dawn" light={0.05} crowd={0.3} zcrowd={1} />
    <Horde t={t} n={12} y={1150} h={300} dim={0.55} lie={1} />
    <Char t={t} x={x} y={FLOOR + 200} h={820} {...YOU} pose="WalkingBW" face="Fear" walk={1} seed={5} />
    <Char t={t} x={x + 240} y={FLOOR + 180} h={860} {...ARQ} pose="WalkingBW" face="Driven" walk={1} seed={13} />
    {t > de - 0.5 && <><Char t={t} x={x - 330} y={FLOOR + 170} h={800} {...WIL} pose="WalkingBW" face="Fear" walk={1} seed={7} />
      <Char t={t} x={x - 560} y={FLOOR + 160} h={740} {...SANDRA} pose="WalkingWB" face="Tired" walk={0.7} seed={11} tilt={8} /></>}
    <Vignette a={0.55} /></Camera>); };
const f02: S = ({t, w}) => { const lu = w('luces'), mi = w('miles'), le = w('levantan'), on = ramp(t, lu - 0.1, 0.25), up = ramp(t, mi - 0.2, Math.max(0.8, le + 0.6 - mi));
  return (<Camera t={t} keys={[[0, 1.0, 540, 1150], [lu, 1.0, 540, 1050], [mi, 1.15, 540, 1250]]} shake={t > mi ? 0.35 : 0}>
    <Stadium t={t} low sky="dawn" light={0.05 + 0.95 * on} crowd={0.3} zcrowd={1} red={t > mi ? 0.4 : 0} />
    <Horde t={t} n={14} y={1150} h={300} dim={0.4} lie={1 - up} />
    <Horde t={t} n={8} y={1400} h={560} dim={0.1} x0={80} x1={1000} lie={1 - up} dy={160 * (1 - up)} />
    <Flash t={t} at={lu - 0.1} col="255,255,240" d={0.35} />{t > mi && <Vignette a={0.5} col="70,0,0" />}</Camera>); };
const f03: S = ({t, w}) => { const pa = w('patea'), ba = w('balón'), gr = w('grita'), co = w('corre'), tr = w('traga');
  const run = ramp(t, co - 0.2, 1.6), ax = 260 + 560 * run, k = clampL((t - ba + 0.2) / 1.2);
  return (<Camera t={t} keys={[[0, 1.0, 540, 1200], [gr, 1.3, 300, 1150], [co, 1.0, 540, 1200], [tr, 1.2, 780, 1250]]} shake={t > tr ? 0.5 : 0.1}>
    <Stadium t={t} low light={1} crowd={0.3} zcrowd={1} red={t > tr ? 0.6 : 0.15} />
    <Horde t={t} n={12} y={1150} h={300} dim={0.3} walk={1} dx={-60 + 200 * run} />
    {t < tr + 0.2 && <Char t={t} x={ax} y={FLOOR + 160} h={860} {...ARQ} pose={t > gr - 0.1 && t < co ? 'PointingFingerBW' : 'WalkingBW'} face={t > gr ? 'Rage' : 'Driven'}
      walk={t > co - 0.2 ? 1 : 0} seed={13} dim={t > tr ? 0.4 : 0} />}
    {t > pa - 0.1 && k < 1 && <Ball x={360 + 560 * k} y={1560 - 900 * k + 500 * k * k} r={46 - 20 * k} rot={t * 720} />}
    {t < pa - 0.1 && <Ball x={360} y={1580} r={46} />}
    <Horde t={t} n={7} y={1420} h={600} dim={0.1} walk={1} x0={-1000} x1={-350} dx={1250 * ramp(t, co + 0.3, tr - co)} />
    {t > tr && <Vignette a={0.6} col="90,0,0" />}</Camera>); };
const f04: S = ({t, w}) => { const pu = w('puerta'), bu = w('bus'), mo = w('motor'), a = ramp(t, 0, 2.2);
  return (<Camera t={t} keys={[[0, 1.0, 540, 1200], [bu, 1.0, 640, 1250], [mo, 1.15, 700, 1350]]}>
    <StadiumGate t={t} sky="dawn" lights={1} />
    <BusSide x={700} y={1570} s={0.62} col="#4a5a3a" rot={t > mo ? 0.4 * Math.sin(t * 40) : 0} />
    <Char t={t} x={930} y={1600} h={480} {...SOLD} face="Serious" seed={19} flip />
    {t > pu - 0.6 && [[YOU, 0, 5, 'Driven'], [WIL, -160, 7, 'Fear'], [SANDRA, -300, 11, 'Tired']].map(([c, dx, sd, f]: any, i) =>
      <Char key={i} t={t} x={-120 + 520 * ramp(t, pu - 0.6, 1.8) + dx} y={1720 + i * 10} h={620} {...c} pose={i === 2 ? 'WalkingWB' : 'WalkingBW'} face={f} walk={1 - ramp(t, pu + 1.0, 0.3)} seed={sd} />)}
    <Vignette a={0.35} /></Camera>); };
const f05: S = ({t, w}) => { const su = w('sube'), qu = w('quieta'), vo = w('voltea');
  if (t > vo - 0.1) return (<AbsoluteFill><ZombieCloseup t={t} hair="#9a958c" scale={1.02 + 0.08 * ease((t - vo) / 1.5)} /><Flash t={t} at={vo - 0.1} col="255,30,30" /></AbsoluteFill>);
  const cl = ramp(t, su - 0.2, Math.max(1, qu - su - 0.4)), still = t > qu - 0.2;
  return (<Camera t={t} keys={[[0, 1.0, 540, 1150], [qu, 1.35, 540, 1050]]}>
    <BusDoor t={t} open={1} vib={1} />
    <Char t={t} x={600} y={1300} h={700} {...SOLD} face="Suspicious" seed={19} dim={0.3} />
    <Char t={t} x={530} y={1760 - 380 * cl} h={980} {...SANDRA} pose={cl < 1 ? 'WalkingWB' : 'RestingWB'} face={still ? 'Blank' : 'Tired'} walk={still ? 0 : 0.6} seed={11} flip
      tilt={still ? tremble(t, 0.4) : 0} />
    {still && <Vignette a={0.55} col="40,0,0" />}<Vignette a={0.35} /></Camera>); };
const f06: S = ({t, w}) => { const la = w('lanza'), mu = w('muerde'), ma = w('mano'), so = w('soldado'), ci = w('cierra');
  if (t > mu - 0.1 && t < ma + 0.45) return (<AbsoluteFill><ZombieCloseup t={t} hair="#9a958c" scale={1.04 + 0.06 * ease((t - mu) / 1.2)} /><Flash t={t} at={mu - 0.1} col="255,20,20" /></AbsoluteFill>);
  if (t < so - 0.2) { const lu = ramp(t, la - 0.2, 0.5);
    return (<Camera t={t} keys={[[0, 1.1, 480, 1250]]} shake={lu * 0.6}>
      <BusDoor t={t} open={1} vib={1} />
      <ZSANDRA t={t} x={700 - 260 * lu} y={1700} h={980} seed={11} tilt={-24 * lu} flip />
      <Char t={t} x={260} y={1820} h={1000} {...YOU} face="Fear" seed={5} tilt={-8 * lu} /><Vignette a={0.5} col="70,0,0" /></Camera>); }
  const op = 1 - ramp(t, ci, 0.5);
  return (<Camera t={t} keys={[[so - 0.2, 1.0, 540, 1150]]} shake={t > ci && t < ci + 0.4 ? 0.7 : 0.15}>
    <BusDoor t={t} open={op} vib={1} />
    <Char t={t} x={540} y={1280} h={760} {...SOLD} pose="PointingFingerBW" face="Rage" seed={19} dim={op < 0.5 ? 0.5 : 0} />
    <ZSANDRA t={t} x={790} y={1720} h={820} seed={11} tilt={38} />
    <Char t={t} x={290} y={1740} h={820} {...YOU} face="Fear" seed={5} tilt={-30} />
    <Vignette a={0.5} col="70,0,0" /></Camera>); };
const f07: S = ({t, w}) => { const ar = w('arranca'), wi = w('wílmer'), tu = w('tú'), fi = w('fiebre'), bx = 700 + 1300 * ramp(t, ar, 4);
  if (t > wi - 0.2 && t < tu - 0.3) return (<Camera t={t} keys={[[wi - 0.2, 1.35, 540, 850]]}>
    <BusDoor t={t} open={0} vib={1} light={0.6} />
    <Char t={t} x={540} y={1275} h={800} {...WIL} face="Solemn" seed={7} />
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}><rect x={330} y={480} width={420} height={1060} fill="#9ec4e0" opacity={0.22} />
      <line x1={380} y1={900} x2={560} y2={600} stroke="#ffffff" strokeWidth={14} opacity={0.18} /></svg>
    <Vignette a={0.5} /></Camera>);
  return (<Camera t={t} keys={t < wi ? [[0, 1.0, 640, 1250]] : [[tu - 0.3, 1.0, 540, 1250], [fi, 1.3, 540, 1300]]}>
    <StadiumGate t={t} sky="dawn" lights={1} />
    {t < wi && <BusSide x={bx} y={1570} s={0.62} col="#4a5a3a" rot={0.4 * Math.sin(t * 40)} />}
    {t > tu - 0.3 && <><ZSANDRA t={t} x={540 - 120 * ramp(t, tu, 4)} y={1190} h={300} seed={11} walk={1} dim={0.4} />
      <Char t={t} x={540} y={1760} h={700} {...YOU} pose={SIT} face={t > fi ? 'Tired' : 'Solemn'} seed={5} tilt={t > fi ? tremble(t, 1.2) : 0} /></>}
    {t > fi && <Vignette a={0.6} col="80,0,0" />}<Vignette a={0.3} /></Camera>); };
const f08: S = ({t}) => (<Camera t={t} keys={[[0, 1.3, 540, 1300]]}><StadiumGate t={t} sky="dawn" lights={1} />
  <Char t={t} x={540} y={1760} h={700} {...YOU} pose={SIT} face="Tired" seed={5} tilt={tremble(t, 1.2)} /><Vignette a={0.6} col="70,0,0" /></Camera>);

const KEYS = ['uno', 'dos', 'tres', 'gol', 'hincha', 'muerde', 'primo', 'cuello', 'final', 'campín', 'bogotá', 'tribunas', 'grita', 'julián', 'herida', 'wílmer',
  'paramédico', 'túnel', 'camerino', 'cinco', 'tú', 'sandra', 'obleas', 'arquero', 'guantes', 'camilla', 'golpes', 'ojos', 'rojos', 'medianoche', 'fiebre', 'negra',
  'cambia', 'defendiste', 'amarraste', 'banca', 'helicóptero', 'evacuación', 'norte', 'siete', 'cancha', 'gramilla', 'llena', 'mordidas', 'vacía', 'salta', 'hombro',
  'estrella', 'voltea', 'reconoce', 'corriste', 'luces', 'miles', 'levantan', 'balón', 'horda', 'traga', 'bus', 'quieta', 'ella', 'mano', 'soldado', 'puerta', 'arranca', 'ventana'];
const TITLE: [string, string] = ['Brote zombi en El Campín:', 'quedaste atrapado en la final'];
export const ZOMBI_ESTADIO: Record<number, Meta> = {
  1: {title: TITLE, badge: 'DÍA 1', keys: KEYS, audio: 'zombi_estadio_p1.m4a', tl: p1 as unknown as TL, scenes: {d01, d02, d03, d04, d05, d06, d07},
      endcard: ['¿QUÉ HACES?', 'Defiendes a tu primo', 'Lo sacas tú mismo al túnel', 'EL DÍA 2 SALE HOY · SÍGUEME']},
  2: {title: TITLE, badge: 'DÍA 2', keys: KEYS, audio: 'zombi_estadio_p2.m4a', tl: p2 as unknown as TL, scenes: {e01, e02, e03, e04, e05, e06, e07},
      endcard: ['¿QUÉ HACES?', 'Corres a la cancha', 'Te quedas a ayudar a Sandra', 'EL FINAL SALE HOY · SÍGUEME']},
  3: {title: TITLE, badge: 'DÍA 3 · FINAL', keys: KEYS, audio: 'zombi_estadio_p3.m4a', tl: p3 as unknown as TL, scenes: {f01, f02, f03, f04, f05, f06, f07, f08},
      endcard: ['¿LO HABRÍAS DEFENDIDO?', 'Sí, es familia', 'No, lo saco al túnel', 'SÍGUEME PARA MÁS HISTORIAS']},
};
