// «Brote zombi: atrapado en un centro comercial de Bogotá en diciembre» (formato trend TikTok nov-2026). Guion y voz en stories/zombi_centrocomercial/.
import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {ease, ramp, Char, ZombieCloseup, Flash, Camera, Vignette, Meta, TL, SANTA_HAT, SANTA_ZOMBIE} from '../kit';
import {FLOOR, Gate, Mall, ESC, SantaThrone, ToyStore, FoodCourt, FoodTable, Rooftop, Helicopter, MallOutside, Extinguisher, PowderCloud, Radio} from '../sets';
import p1 from '../data/zombi_centrocomercial_p1.json'; import p2 from '../data/zombi_centrocomercial_p2.json'; import p3 from '../data/zombi_centrocomercial_p3.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
// reparto: «tú» de amarillo
const YOU = {hair: 'ShortScratch', skin: '#c68a62', clothes: '#d9a521', pose: 'ShirtPantsBW'};
const HER = {hair: 'GrayShort', skin: '#a8704a', clothes: '#1f2a44', pose: 'BlazerPantsBW', facialHair: 'MoustacheThin'};
const DANI = {hair: 'Bun', skin: '#d49b74', clothes: '#2a8048', pose: 'ShirtPantsWB', accessory: 'GlassButterfly'};
const TOMI = {hair: 'ShortWavy', skin: '#c68a62', clothes: '#4aa8ff', pose: 'ShirtPantsWB'};
const KID = {hair: 'Short', skin: '#d49b74', clothes: '#e08a1a', pose: 'ClosedLegWB'};
// bufanda clara con sangre (coordenadas del viewBox del Char)
const SCARF = (<g>
  <path d="M415 500 Q540 590 665 500 L675 575 Q540 670 405 575 Z" fill="#e8dcc0" stroke="#0c0c10" strokeWidth={9} />
  <path d="M590 570 L640 780 L580 790 L555 585 Z" fill="#e8dcc0" stroke="#0c0c10" strokeWidth={9} />
  <ellipse cx={560} cy={585} rx={42} ry={26} fill="#9a0a0a" /><ellipse cx={605} cy={700} rx={18} ry={30} fill="#9a0a0a" /></g>);
const MAMA = {hair: 'Long', skin: '#b07a52', clothes: '#7a3a8a', pose: 'RestingWB', over: SCARF};
const SANTA = {hair: 'GrayShort', skin: '#d49b74', clothes: '#c8202a', facialHair: 'GrayFull', over: SANTA_HAT};
const SOLD = {hair: 'Beanie', skin: '#8a5a3a', clothes: '#4a5a3a', pose: 'PointingFingerBW'};
const SIT = 'ClosedLegWB';
const Z = (p: any) => <Char pose="RoboDanceOutline" zombie {...p} />;
const ZSANTA = (p: any) => <Z hair="GrayShort" facialHair="GrayFull" zclothes="#a8141c" over={SANTA_ZOMBIE} {...p} />;
const ZMAMA = (p: any) => <Z hair="Long" zclothes="#5a2a6a" over={SCARF} {...p} />;
const tremble = (t: number, k = 1) => k * 2.2 * Math.sin(t * 31);
const Horde: React.FC<{t: number; n: number; y?: number; dim?: number; walk?: number; x0?: number; x1?: number; h?: number; dx?: number; dy?: number}> = ({t, n, y = 1260, dim = 0.15, walk = 0, x0 = 80, x1 = 1000, h = 520, dx = 0, dy = 0}) => (<>
  {[...Array(n)].map((_, i) => <Z key={i} t={t} x={x0 + random('x' + i) * (x1 - x0) + dx} y={y + random('y' + i) * 60 + dy} h={h + random('h' + i) * 80}
    hair={['ShortMessy', 'Medium', 'Bald', 'Long', 'Afro'][i % 5]} zclothes={['#4f5a4c', '#5a4a5a', '#4a4f5a', '#5a5246', '#6a3a3a'][i % 5]} seed={i + 10} flip={random('f' + i) > 0.5} dim={dim} walk={walk} />)}</>);
// Tú cargando a Tomás
const Carry: React.FC<{t: number; x: number; y: number; h: number; face?: string; walk?: number; dim?: number}> = ({t, x, y, h, face = 'Fear', walk = 1, dim = 0}) => (<>
  <Char t={t} x={x} y={y} h={h} {...YOU} pose="WalkingBW" face={face} walk={walk} seed={5} dim={dim} />
  <Char t={t} x={x + h * 0.16} y={y - h * 0.38} h={h * 0.5} {...TOMI} face="Fear" seed={8} tilt={-8} dim={dim} /></>);

// ---------------- Día 1 ----------------
const d01: S = ({t, w}) => { const k = w('muerde'), bit = t > k - 0.15;
  if (t > k - 0.1 && t < k + 1.0) return <AbsoluteFill><ZombieCloseup t={t} santa scale={1.0 + 0.06 * ease((t - k) / 1.2)} /><Flash t={t} at={k - 0.1} col="255,30,30" /></AbsoluteFill>;
  return (<Camera t={t} keys={[[0, 1.0, 540, 1100], [0.8, 1.3, 470, 1050]]} shake={bit && t < k + 1.6 ? 0.6 : 0}>
    <Mall t={t} tree={900} red={bit ? 0.8 : 0} />
    <SantaThrone x={470} y={FLOOR} s={1.1} />
    {bit ? <ZSANTA t={t} x={470} y={FLOOR + 20} h={760} seed={1} tilt={18} />
         : <Char t={t} x={470} y={FLOOR - 10} h={700} {...SANTA} pose={SIT} face="Smile" seed={1} />}
    <Char t={t} x={bit ? 590 : 520} y={bit ? FLOOR + 30 : FLOOR - 230} h={bit ? 300 : 400} {...KID} pose={bit ? 'ShirtPantsWB' : SIT} face={bit ? 'Fear' : 'SmileBig'} seed={2} tilt={bit ? 70 : 0} />
    <Char t={t} x={150} y={FLOOR + 120} h={800} {...YOU} face={bit ? 'Awe' : 'Calm'} seed={5} />
    <Char t={t} x={880} y={FLOOR + 140} h={780} hair="Medium" skin="#b07a52" clothes="#2e6f9e" pose="ShirtPantsWB" face={bit ? 'ConcernedFear' : 'Smile'} seed={6} flip />
  </Camera>); };
const d02: S = ({t, w}) => { const co = w('corre'), run = t > co - 0.3, r = t - co + 0.3;
  if (!run) return (<Camera t={t} keys={[[0, 1.15, 540, 700], [w('bogotá'), 1.0, 540, 960]]}><Mall t={t} tree={540} light={1} /></Camera>);
  return (<Camera t={t} keys={[[co - 0.3, 1.0, 540, 1100], [w('escaleras'), 1.1, 520, 1150]]} shake={0.35}>
    <Mall t={t} esc red={0.3} />
    {[0, 1, 2, 3].map(i => { const u = Math.min(0.95, 0.05 + i * 0.18 + r * 0.12); const [x, y] = ESC(u);
      return <Char key={i} t={t} x={x} y={y} h={470} pose="WalkingBW" hair={['Long', 'Short', 'Bun', 'Medium'][i]} clothes={['#2e6f9e', '#8a5a3a', '#7a4a8a', '#3b4a6b'][i]} face="Fear" walk={1} seed={30 + i} />; })}
    {[0, 1].map(i => <Char key={'p' + i} t={t} x={1100 - r * 260 - i * 200} y={FLOOR + 140 + i * 40} h={720} pose="WalkingWB" hair={['Afro', 'MediumStraight'][i]} clothes={['#c0392b', '#2e8b57'][i]} face="Fear" walk={1} flip seed={40 + i} />)}
    <ZSANTA t={t} x={-80 + r * 150} y={FLOOR + 160} h={820} seed={1} walk={1} />
  </Camera>); };
const d03: S = ({t, w}) => { const ja = w('jala'), ba = w('baja'), s0 = w('don');
  if (t < ba - 0.3) { const p = ramp(t, ja - 0.1, 0.4);
    return (<Camera t={t} keys={[[0, 1.0, 540, 1100], [ja, 1.15, 600, 1100]]} shake={p > 0 && p < 1 ? 0.5 : 0}>
      <Mall t={t} light={0.8} red={0.25} />
      <Char t={t} x={700 - 150 * (1 - ramp(t, s0, 0.6))} y={FLOOR + 120} h={820} {...HER} pose="PointingFingerBW" face="Driven" seed={7} walk={1 - ramp(t, s0, 0.6)} flip />
      <Char t={t} x={320 + 200 * p} y={FLOOR + 120} h={800} {...YOU} face="Fear" seed={5} tilt={10 * p * (1 - p) * 4} />
      <ZSANTA t={t} x={-110 + (t - s0) * 45} y={FLOOR + 160} h={800} seed={1} dim={0.2} /></Camera>); }
  const dn = ramp(t, ba - 0.2, 1.3);
  return (<Camera t={t} keys={[[ba - 0.3, 1.0, 540, 1050], [w('juguetería'), 1.05, 540, 1000]]} shake={dn > 0.9 && dn < 1 ? 1 : 0.15}>
    <ToyStore t={t} light={0.85} />
    <Char t={t} x={380} y={FLOOR + 80} h={760} {...YOU} face="Fear" seed={5} />
    <Char t={t} x={680} y={FLOOR + 80} h={790} {...HER} pose="PointingFingerWB" face="Driven" seed={7} flip />
    <Gate t={t} down={dn} shake={dn > 0.85 ? 1 : 0} />
    <ZSANTA t={t} x={-120 + (t - ba) * 120} y={FLOOR + 300} h={980} seed={1} walk={1} dim={0.1} />
  </Camera>); };
const d04: S = ({t, w}) => { const cast: [any, string, number, number, string, number][] = [[YOU, 'tú', 160, 780, 'Concerned', 100], [HER, 'hernán', 400, 800, 'Serious', 80],
    [DANI, 'daniela', 650, 740, 'Concerned', 80], [TOMI, 'tomás', 880, 470, 'Fear', 60]];
  const tu = w('tumulto');
  return (<Camera t={t} keys={[[0, 1.0, 540, 1150], [w('tomás'), 1.3, 860, 1250]]}><ToyStore t={t} light={0.7} />
    {cast.map(([c, tok, x, h, face, dy], i) => { const k = w(tok); if (t < k - 0.3) return null; const a = ramp(t, k - 0.3, 0.45);
      const f = i === 3 && t > tu - 0.2 ? 'ConcernedFear' : face;
      return <Char key={i} t={t} x={x - 150 * (1 - a)} y={FLOOR + dy} h={h} {...c} walk={1 - a} face={f} seed={i * 4} tilt={i === 3 && t > tu ? tremble(t) : 0} />; })}
  </Camera>); };
const d05: S = ({t, w}) => { const ca = w('cara'), de = w('decenas');
  if (t > ca - 0.15 && t < de - 0.3) return (<AbsoluteFill><ZombieCloseup t={t} santa scale={1.05 + 0.08 * ease((t - ca) / 1.5)} />
    <Gate t={t} down={1} shake={0.6} /><Flash t={t} at={ca - 0.15} col="255,30,30" /></AbsoluteFill>);
  const s0 = w('afuera'), many = t > de - 0.3, appr = ramp(t, s0, Math.max(0.5, ca - 0.3 - s0));
  return (<Camera t={t} keys={many ? [[de - 0.3, 1.0, 540, 1100], [de + 1.5, 1.1, 540, 1150]] : [[0, 1.0, 540, 1100]]} shake={many ? 0.3 : 0}>
    <Mall t={t} light={0.55} tree={880} />
    {many && <Horde t={t} n={12} y={1300} h={480} dim={0.35} walk={1} dx={-(t - de) * 20} />}
    <ZSANTA t={t} x={540} y={FLOOR + 60 + 200 * appr} h={700 + 360 * appr} seed={1} walk={many ? 0 : 1} />
    <Gate t={t} down={1} shake={many ? 0.5 : 0} />
    <Char t={t} x={150} y={FLOOR + 560} h={1150} {...YOU} face="Fear" seed={5} dim={0.35} />
    <Char t={t} x={930} y={FLOOR + 420} h={720} {...TOMI} face="Fear" seed={8} dim={0.35} tilt={tremble(t)} />
    {many && <Vignette a={0.55} col="70,0,0" />}</Camera>); };
const d06: S = ({t, w}) => { const ll = w('llora'), co = w('cojea'), sa = w('sangre');
  const s0 = w('medianoche'), mx = 150 + 300 * ramp(t, s0, 3), limp = Math.max(0, Math.sin(t * 5)) * 8;
  return (<Camera t={t} keys={[[0, 1.0, 540, 1100], [ll, 1.15, 420, 1150], [co, 1.0, 540, 1100], [sa, 1.9, mx + 10, 950]]} shake={t > sa && t < sa + 0.5 ? 0.6 : 0}>
    <Mall t={t} light={0.22} />
    <Char t={t} x={mx} y={FLOOR - 40} h={640} {...MAMA} pose="WalkingWB" face="Tired" seed={9} walk={t < s0 + 3 ? 0.6 : 0} tilt={limp} dim={0.15} />
    <Gate t={t} down={1} shake={0} />
    <Char t={t} x={300} y={FLOOR + 300} h={620} {...TOMI} pose="PointingFingerWB" face={t > ll ? 'ConcernedFear' : 'Awe'} seed={8} flip dim={0.2} />
    <Char t={t} x={900} y={FLOOR + 520} h={1100} {...YOU} face="Concerned" seed={5} dim={0.35} />
    {t > sa && <Vignette a={0.5} col="90,0,0" />}<Vignette a={0.5} /></Camera>); };
const d07: S = ({t}) => (<Camera t={t} keys={[[0, 1.35, 450, 1050]]}>
  <Mall t={t} light={0.22} />
  <Char t={t} x={450} y={FLOOR - 40} h={640} {...MAMA} face="Tired" seed={9} tilt={6} dim={0.2} />
  <Gate t={t} down={1} shake={0} /><Vignette a={0.55} col="60,0,0" /></Camera>);

// ---------------- Día 2 ----------------
const e01: S = ({t, w}) => { const su = w('subiste'), en = w('entró'), ab = w('abrazó'), co = w('cortada');
  if (t < en - 0.2) { const up = ramp(t, su, 1.2);
    return (<Camera t={t} keys={[[0, 1.0, 540, 1100]]} shake={up > 0 && up < 1 ? 0.3 : 0}>
      <Mall t={t} light={0.3} />
      <Char t={t} x={450} y={FLOOR - 40 + 120 * up} h={640 + 120 * up} {...MAMA} face="Tired" seed={9} dim={0.15} />
      <Gate t={t} down={1 - 0.85 * up} shake={up > 0 && up < 1 ? 0.5 : 0} />
      <Char t={t} x={900} y={FLOOR + 520} h={1100} {...YOU} pose="PointingFingerBW" face="Concerned" seed={5} dim={0.3} flip /></Camera>); }
  const hug = ramp(t, ab - 0.3, 0.5);
  return (<Camera t={t} keys={[[en - 0.2, 1.0, 540, 1150], [co, 1.7, 560, 950]]}>
    <ToyStore t={t} light={0.55} red={t > co ? 0.6 : 0} />
    <Char t={t} x={140} y={FLOOR + 100} h={780} {...YOU} face="Concerned" seed={5} />
    <Char t={t} x={330} y={FLOOR + 80} h={790} {...HER} pose="CrossedArmsBW" face="Suspicious" seed={7} />
    <Char t={t} x={880} y={FLOOR + 80} h={740} {...DANI} face="Concerned" seed={11} flip />
    <Char t={t} x={560 + 60 * (1 - hug)} y={FLOOR + 60} h={760} {...MAMA} face={t > co ? 'Tired' : 'Smile'} seed={9} />
    <Char t={t} x={700 - 60 * hug} y={FLOOR + 80} h={470} {...TOMI} face="Smile" seed={8} flip />
    <Gate t={t} down={0.15} shake={0} /></Camera>); };
const e02: S = ({t, w}) => { const su = w('suena'), te = w('terraza');
  if (t > te - 0.2) { const hx = 1300 - 500 * ramp(t, te - 0.2, 3);
    return (<Camera t={t} keys={[[te - 0.2, 1.0, 540, 1000], [w('seis'), 1.1, 600, 900]]}>
      <Rooftop t={t} sky="dawn" /><Helicopter t={t} x={hx} y={620 + 20 * Math.sin(t * 2)} s={0.45} /><Vignette a={0.4} /></Camera>); }
  const talk = t > su - 0.1 ? 1 : 0;
  return (<Camera t={t} keys={[[0, 1.0, 540, 1150], [su, 1.45, 480, 1000]]}>
    <ToyStore t={t} light={0.5} />
    <Char t={t} x={420} y={FLOOR + 80} h={820} {...HER} pose="PointingFingerBW" face="Explaining" seed={7} />
    <Radio t={t} x={620} y={FLOOR - 600} s={0.75} talk={talk} />
    <Char t={t} x={860} y={FLOOR + 80} h={760} {...YOU} face="Awe" seed={5} flip />
    <Char t={t} x={140} y={FLOOR + 60} h={740} {...DANI} face="Concerned" seed={11} /></Camera>); };
const e03: S = ({t, w}) => { const ll = w('llena'), full = t > ll - 0.15;
  return (<Camera t={t} keys={[[0, 1.2, 540, 900], [w('comidas'), 1.0, 540, 1100], [ll, 1.15, 540, 1200]]} shake={full && t < ll + 0.6 ? 0.8 : 0}>
    <FoodCourt t={t} light={0.45} red={full ? 0.5 : 0} />
    {full ? <><Horde t={t} n={10} y={1060} h={380} dim={0.45} /><Horde t={t} n={7} y={1330} h={600} dim={0.15} x0={60} x1={1020} /></>
          : [0, 1, 2].map(i => <Z key={i} t={t} x={220 + i * 320} y={1100} h={360} seed={50 + i} dim={0.55} hair={['Long', 'Bald', 'ShortMessy'][i]} />)}
    <FoodTable x={250} y={1560} s={1.4} /><FoodTable x={840} y={1600} s={1.5} />
    <Flash t={t} at={ll - 0.15} col="255,30,30" d={0.3} />{full && <Vignette a={0.55} col="70,0,0" />}</Camera>); };
const e04: S = ({t, w}) => { const to = w('toser'), gr = w('grises'), g = ramp(t, gr - 0.3, 0.8), cough = t > to ? Math.max(0, Math.sin(t * 9)) * 7 : 0;
  const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16));
    const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
  return (<Camera t={t} keys={[[0, 1.0, 540, 1150], [to, 1.35, 600, 1050], [gr, 1.8, 600, 950]]} shake={cough * 0.04}>
    <ToyStore t={t} light={0.5} red={g * 0.4} />
    <Char t={t} x={600} y={FLOOR - 30} h={680} {...MAMA} pose={SIT} face={t > to ? 'Tired' : 'Calm'} skin={mix('#b07a52', '#8a9a80', g)} seed={9} tilt={cough} />
    <Char t={t} x={830} y={FLOOR + 60} h={470} {...TOMI} face="Concerned" seed={8} flip />
    <Char t={t} x={200} y={FLOOR + 100} h={800} {...HER} face="Suspicious" seed={7} />
    {t > gr && <Vignette a={0.55} col="40,60,40" />}</Camera>); };
const e05: S = ({t, w}) => { const la = w('lanza'), mu = w('muerde'), cu = w('cuello');
  if (t > mu - 0.15 && t < cu + 0.4) return (<AbsoluteFill><ZombieCloseup t={t} hair="#2a1a14" scale={1.04 + 0.06 * ease((t - mu) / 1.2)} /><Flash t={t} at={mu - 0.15} col="255,20,20" /></AbsoluteFill>);
  const lun = ramp(t, la - 0.3, 0.6), fell = t > cu;
  return (<Camera t={t} keys={[[0, 1.1, 480, 1100], [cu, 1.25, 420, 1250]]} shake={fell ? 0.6 : lun * 0.5}>
    <ToyStore t={t} light={0.5} red={fell ? 0.8 : 0.3} />
    <Char t={t} x={fell ? 160 : 300} y={fell ? FLOOR + 240 : FLOOR + 80} h={fell ? 700 : 820} {...HER} face={fell ? 'Rage' : 'Fear'} seed={7} tilt={fell ? 75 : -6 * lun} />
    <ZMAMA t={t} x={fell ? 520 : 760 - 360 * lun} y={fell ? FLOOR + 120 : FLOOR + 60} h={fell ? 700 : 780} seed={9} flip tilt={fell ? 30 : 20 * lun} />
    <Char t={t} x={930} y={FLOOR + 60} h={460} {...TOMI} face="Fear" seed={8} tilt={tremble(t)} />
    {fell && <Vignette a={0.7} col="90,0,0" />}</Camera>); };
const e06: S = ({t, w}) => { const gr = w('grita'), vo = w('voltea');
  if (t > vo - 0.15) return (<AbsoluteFill><ZombieCloseup t={t} hair="#2a1a14" scale={1.0 + 0.08 * ease((t - vo) / 1.5)} /><Flash t={t} at={vo - 0.15} col="255,30,30" /></AbsoluteFill>);
  return (<Camera t={t} keys={[[0, 1.0, 540, 1150], [gr, 1.5, 760, 1200]]} shake={t > gr ? 0.4 : 0}>
    <ToyStore t={t} light={0.5} red={0.6} />
    <Char t={t} x={140} y={FLOOR + 240} h={700} {...HER} face="EyesClosed" seed={7} tilt={75} dim={0.2} />
    <ZMAMA t={t} x={420} y={FLOOR + 60} h={780} seed={9} flip />
    <Char t={t} x={780} y={FLOOR + 80} h={500} {...TOMI} pose="PointingFingerWB" face={t > gr ? 'Rage' : 'Fear'} seed={8} flip />
    <Vignette a={0.6} col="70,0,0" /></Camera>); };
const e07: S = ({t}) => (<AbsoluteFill><ToyStore t={t} light={0.45} red={0.7} />
  <Char t={t} x={140} y={FLOOR + 240} h={700} {...HER} face="EyesClosed" seed={7} tilt={75} dim={0.2} />
  <ZMAMA t={t} x={520} y={FLOOR + 60} h={800} seed={9} />
  <Char t={t} x={870} y={FLOOR + 80} h={500} {...TOMI} face="Fear" seed={8} tilt={tremble(t)} flip /><Vignette a={0.6} col="70,0,0" /></AbsoluteFill>);

// ---------------- Día 3 ----------------
const f01: S = ({t, w}) => { const da = w('daniela'), x = -200 + 220 * t;
  return (<Camera t={t} keys={[[0, 1.0, 540, 1100], [da, 1.1, Math.min(700, x), 1150]]}>
    <Mall t={t} light={0.4} />
    <Carry t={t} x={x} y={FLOOR + 120} h={820} />
    {t > da - 0.6 && <><Char t={t} x={x - 420} y={FLOOR + 100} h={760} {...DANI} pose="WalkingWB" face="Driven" walk={1} seed={11} />
      <Extinguisher t={t} x={x - 380} y={FLOOR - 420} s={0.7} /></>}
    <Vignette a={0.5} /></Camera>); };
const f02: S = ({t, w}) => { const le = w('levantan'), ci = w('cientos'), up = ramp(t, le - 0.3, 1.2);
  return (<Camera t={t} keys={[[0, 1.0, 540, 1150], [ci, 1.1, 540, 1200], [le, 1.2, 540, 1300]]} shake={t > ci ? 0.35 : 0}>
    <FoodCourt t={t} light={0.4} red={t > ci ? 0.5 : 0} />
    <Horde t={t} n={12} y={1060} h={380} dim={0.45} dy={140 * (1 - up)} />
    <Horde t={t} n={6} y={1380} h={620} dim={0.1} x0={80} x1={1000} dy={300 * (1 - up)} />
    <FoodTable x={250} y={1560} s={1.5} /><FoodTable x={840} y={1600} s={1.6} />
    <Flash t={t} at={ci} col="255,30,30" d={0.3} />{t > ci && <Vignette a={0.55} col="70,0,0" />}</Camera>); };
const f03: S = ({t, w}) => { const ex = w('extintor'), gr = w('grita'), nu = w('nube'), tr = w('traga'), sp = ramp(t, ex - 0.4, 0.4), cl = ramp(t, nu - 0.2, 1.4);
  return (<Camera t={t} keys={[[0, 1.0, 540, 1100], [gr, 1.35, 300, 1050], [nu, 1.0, 540, 1100]]} shake={sp > 0 ? 0.25 : 0}>
    <FoodCourt t={t} light={0.4} red={t > tr ? 0.7 : 0.2} />
    <Horde t={t} n={6} y={1380} h={640} dim={0.1} x0={560} x1={1040} dx={-160 * cl} walk={1} />
    <Char t={t} x={260} y={FLOOR + 100} h={800} {...DANI} pose="PointingFingerWB" face={t > gr ? 'Rage' : 'Driven'} seed={11} tilt={t > tr ? 14 : 0} />
    <Extinguisher t={t} x={340} y={FLOOR - 420} s={0.9} spray={sp * (1 - cl * 0.5)} />
    <PowderCloud t={t} k={cl} x={420} y={1150} />
    {t > tr && <Horde t={t} n={5} y={1350} h={600} dim={0.5} x0={160} x1={620} walk={1} />}
    {t > tr && <Vignette a={0.6} col="80,0,0" />}</Camera>); };
const f04: S = ({t, w}) => { const te = w('terraza'), s0 = w('subes');
  if (t > te - 0.3) return (<Camera t={t} keys={[[te - 0.3, 1.0, 540, 1100]]}>
    <Rooftop t={t} sky="dawn" /><Carry t={t} x={-100 + 300 * ramp(t, te - 0.3, 1.2)} y={FLOOR + 140} h={820} face="Driven" walk={1 - ramp(t, te + 0.9, 0.3)} /></Camera>);
  const u = 0.05 + 0.85 * ramp(t, s0, Math.max(1, te - 0.8 - s0)), [x, y] = ESC(u);
  return (<Camera t={t} keys={[[0, 1.0, 540, 1150], [w('seis'), 1.0, 600, 900]]}>
    <Mall t={t} esc light={0.3} />
    <Carry t={t} x={x} y={y} h={560} />
    {[0, 1, 2].map(i => { const [zx, zy] = ESC(Math.max(0, u - 0.3 - i * 0.12)); return <Z key={i} t={t} x={zx - 40} y={zy} h={540} seed={60 + i} walk={1} dim={0.2} hair={['Long', 'ShortMessy', 'Bald'][i]} />; })}
    <Vignette a={0.55} /></Camera>); };
const f05: S = ({t, w}) => { const de = w('despegando'), un = w('uno'), lift = ramp(t, de, 3) * 90;
  return (<Camera t={t} keys={[[0, 1.0, 540, 1100], [w('soldado'), 1.15, 640, 1050], [un, 1.25, 600, 1100]]} shake={t > un && t < un + 0.6 ? 0.8 : 0.12}>
    <Rooftop t={t} sky="dawn" />
    <Helicopter t={t} x={700} y={1270 - lift} s={1.0} />
    <Char t={t} x={690} y={1205 - lift} h={300} {...SOLD} face={t > un ? 'Serious' : 'Driven'} seed={13} flip />
    <Carry t={t} x={230} y={FLOOR + 160} h={820} face="ConcernedFear" walk={0} />
    <Vignette a={0.35} /></Camera>); };
const f06: S = ({t, w}) => { const en = w('entregas'), vu = w('vuelta'), no = w('noel');
  if (t > no - 0.15) return (<AbsoluteFill><ZombieCloseup t={t} santa scale={1.02 + 0.08 * ease((t - no) / 1.5)} /><Flash t={t} at={no - 0.15} col="255,30,30" /></AbsoluteFill>);
  const lift = 90 + ramp(t, en, 3) * 160, g = ramp(t, en + 0.2, 1.2);
  if (t > vu - 0.3) return (<Camera t={t} keys={[[vu - 0.3, 1.2, 540, 1100]]} shake={0.4}>
    <Rooftop t={t} sky="dawn" />
    <ZSANTA t={t} x={760} y={FLOOR + 140} h={900} seed={1} walk={1} />
    <Char t={t} x={330} y={FLOOR + 200} h={900} {...YOU} face="Fear" seed={5} flip /><Vignette a={0.5} col="60,0,0" /></Camera>);
  return (<Camera t={t} keys={[[0, 1.15, 600, 1050]]}>
    <Rooftop t={t} sky="dawn" />
    <Helicopter t={t} x={700} y={1270 - lift} s={1.0} />
    <Char t={t} x={690} y={1205 - lift} h={300} {...SOLD} face="Driven" seed={13} flip />
    {g > 0.95 && <Char t={t} x={760} y={1230 - lift} h={300} {...TOMI} face="Fear" seed={8} />}
    <Char t={t} x={260 + 140 * g} y={FLOOR + 160} h={820} {...YOU} pose="PointingFingerBW" face="Solemn" seed={5} />
    {g <= 0.95 && <Char t={t} x={420 + 340 * g} y={FLOOR - 150 + ((1230 - lift) - (FLOOR - 150)) * g} h={410 - 110 * g} {...TOMI} face="Fear" seed={8} />}
    <Vignette a={0.35} /></Camera>); };
const f07: S = ({t, w}) => { const de = w('desde'), ap = w('apagarse'), na = w('nadie'), lt = t - w('tomás');
  if (t < de - 0.3) return (<Camera t={t} keys={[[0, 1.0, 540, 1000]]}>
    <Rooftop t={t} sky="dawn" /><Helicopter t={t} x={700 + 200 * lt} y={700 - 140 * lt} s={0.7 - 0.12 * lt} /><Vignette a={0.45} /></Camera>);
  const off = ramp(t, ap, 3.2);
  return (<Camera t={t} keys={[[de - 0.3, 1.1, 540, 1100], [na, 1.0, 540, 1150]]}>
    <MallOutside t={t} sky="dawn" off={off} />
    {t > na - 0.3 && <Horde t={t} n={14} y={1700} h={200} dim={0.3} x0={200} x1={880} walk={1} />}
    {t > na && <Vignette a={0.55} col="70,0,0" />}<Vignette a={0.4} /></Camera>); };
const f08: S = ({t}) => (<AbsoluteFill><MallOutside t={t} sky="dawn" off={1} />
  <Horde t={t} n={14} y={1700} h={200} dim={0.3} x0={200} x1={880} walk={1} /><Vignette a={0.55} col="50,0,0" /></AbsoluteFill>);

const KEYS = ['uno', 'dos', 'tres', 'papá', 'noel', 'muerde', 'niño', 'piernas', 'diciembre', 'bogotá', 'corre', 'escaleras', 'hernán', 'vigilante', 'reja', 'juguetería',
  'cuatro', 'tú', 'daniela', 'tomás', 'mamá', 'tumulto', 'cara', 'decenas', 'medianoche', 'entrar', 'cojea', 'sangre', 'bufanda', 'subiste', 'abrazó', 'cortada', 'radio',
  'ejército', 'terraza', 'seis', 'plazoleta', 'llena', 'toser', 'grises', 'manos', 'lanza', 'cuello', 'grita', 'voltea', 'cargaste', 'extintor', 'cientos', 'mesas', 'nube',
  'traga', 'apagada', 'helicóptero', 'entregas', 'vuelta', 'salvó', 'navidad', 'nadie', 'vivo'];
const TITLE: [string, string] = ['Brote zombi en Bogotá:', 'atrapado en el centro comercial'];
export const ZOMBI_CENTROCOMERCIAL: Record<number, Meta> = {
  1: {title: TITLE, badge: 'DÍA 1', keys: KEYS, audio: 'zombi_centrocomercial_p1.m4a', tl: p1 as unknown as TL, scenes: {d01, d02, d03, d04, d05, d06, d07},
      endcard: ['¿QUÉ HACES?', 'Subes la reja para que entre', 'Le tapas los ojos y no abres', 'EL DÍA 2 SALE HOY · SÍGUEME']},
  2: {title: TITLE, badge: 'DÍA 2', keys: KEYS, audio: 'zombi_centrocomercial_p2.m4a', tl: p2 as unknown as TL, scenes: {e01, e02, e03, e04, e05, e06, e07},
      endcard: ['¿QUÉ HACES?', 'Cargas a Tomás y corres', 'Te encierras en la bodega', 'EL FINAL SALE HOY · SÍGUEME']},
  3: {title: TITLE, badge: 'DÍA 3 · FINAL', keys: KEYS, audio: 'zombi_centrocomercial_p3.m4a', tl: p3 as unknown as TL, scenes: {f01, f02, f03, f04, f05, f06, f07, f08},
      endcard: ['¿LE HABRÍAS ABIERTO?', 'Sí, la dejo entrar', 'No, la reja se queda abajo', 'SÍGUEME PARA MÁS HISTORIAS']},
};
