// «Brote zombi en Cali: quedaste atrapado en tu conjunto» (formato trend TikTok nov-2026). Guion y voz en stories/zombi_conjunto/.
// Noche de las velitas en un conjunto residencial: andén con faroles, salón comunal, piscina, escalera de la torre, sótano y retén en la Autopista Sur.
import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {ease, ramp, Char, ZombieCloseup, Flash, Camera, Vignette, Meta, TL} from '../kit';
import {FLOOR, Conjunto, Farol, Salon, SalonGlass, Rimax, KEYS_NECK, Pool, PoolFront, WindowFrame, PhoneAudio, ArmCloseup, RagHand, Stairwell, Sotano, Car,
  Moto, Reja, Checkpoint, Truck, BigCandle} from '../sets';
import p1 from '../data/zombi_conjunto_p1.json'; import p2 from '../data/zombi_conjunto_p2.json'; import p3 from '../data/zombi_conjunto_p3.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
// trapo en la mano / sangre en el brazo (coordenadas del viewBox del Char)
const ARM_BLOOD = (<g><ellipse cx={330} cy={1180} rx={60} ry={44} fill="#9a0a0a" /><path d="M330 1220 q10 70 -6 140" stroke="#9a0a0a" strokeWidth={16} fill="none" /></g>);
// reparto: «tú» de amarillo
const YOU = {hair: 'ShortScratch', skin: '#c68a62', clothes: '#f2c230', pose: 'ShirtPantsBW'};
const VALE = {hair: 'LongCurly', skin: '#d49b74', clothes: '#e05a9a', pose: 'ShirtPantsWB'};
const HERNAN = {hair: 'GrayShort', skin: '#8a5a3a', clothes: '#2e3e5c', pose: 'BlazerPantsBW', facialHair: 'Handlebars'};
const KEVIN = {hair: 'HatHip', skin: '#6a4028', clothes: '#e8702a', pose: 'CrossedArmsBW'};
const MARLENY = {hair: 'BunFancy', skin: '#c68a62', clothes: '#7d3c98', pose: 'RestingWB', accessory: 'GlassButterfly'};
const SOLD = {hair: 'Beanie', skin: '#8a5a3a', clothes: '#4a5a3a', pose: 'PointingFingerBW'};
const SIT = 'ClosedLegWB';
const Z = (p: any) => <Char pose="RoboDanceOutline" zombie {...p} />;
const ZMARLENY = (p: any) => <Z hair="BunFancy" zclothes="#5a2a6a" {...p} />;
const ZVECINO = (p: any) => <Z hair="Bald" zclothes="#4a4f5a" {...p} />;
const tremble = (t: number, k = 1) => k * 2.2 * Math.sin(t * 31);
const clampL = (x: number) => Math.max(0, Math.min(1, x));
const Horde: React.FC<{t: number; n: number; y?: number; dim?: number; walk?: number; x0?: number; x1?: number; h?: number; dx?: number; dy?: number}> = ({t, n, y = 1260, dim = 0.15, walk = 0, x0 = 80, x1 = 1000, h = 520, dx = 0, dy = 0}) => (<>
  {[...Array(n)].map((_, i) => <Z key={i} t={t} x={x0 + random('x' + i) * (x1 - x0) + dx} y={y + random('y' + i) * 60 + dy} h={h + random('h' + i) * 80}
    hair={['ShortMessy', 'Medium', 'Bald', 'Long', 'Afro'][i % 5]} zclothes={['#1f3a78', '#8a1a20', '#4a4f5a', '#c8b040', '#e8e8e8'][i % 5]} seed={i + 10}
    flip={random('f' + i) > 0.5} dim={dim} walk={walk} />)}</>);
// rodillas: «tú» agachado prendiendo un farol
const Kneel = (p: any) => <Char pose={SIT} {...p} />;

// ---------------- Día 1 ----------------
const d01: S = ({t, w}) => { const k = w('muerde'), ve = w('velitas'), bit = t > k - 0.1;
  if (t > k - 0.1 && t < k + 0.9) return <AbsoluteFill><ZombieCloseup t={t} k={1.2} scale={1.0 + 0.06 * ease((t - k) / 1.2)} /><Flash t={t} at={k - 0.1} col="255,30,30" /></AbsoluteFill>;
  return (<Camera t={t} keys={[[0, 1.25, 640, 1250], [k + 0.9, 1.0, 540, 1150], [ve, 1.3, 300, 1450]]} shake={bit ? 0.35 : 0}>
    <Conjunto t={t} lit={0.6} red={bit ? 0.5 : 0} />
    {bit ? <ZVECINO t={t} x={760} y={1560} h={820} seed={3} tilt={-22} flip /> : <Char t={t} x={800} y={1560} h={820} hair="Bald" skin="#a8a090" clothes="#4a4f5a" pose="EasingBW" face="Tired" seed={3} flip />}
    <Char t={t} x={bit ? 560 : 600} y={1570} h={780} {...MARLENY} face={bit ? 'Fear' : 'Smile'} seed={8} tilt={bit ? -14 : 0} over={bit ? ARM_BLOOD : undefined} />
    <Kneel t={t} x={260} y={1760} h={640} {...YOU} face={bit ? 'Awe' : 'Calm'} seed={5} />
    <Kneel t={t} x={90} y={1770} h={560} {...VALE} face={bit ? 'Fear' : 'Smile'} seed={6} />
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}><Farol t={t} x={380} y={1790} s={1.3} col="#f2c230" seed={2} /><Farol t={t} x={540} y={1800} s={1.3} col="#2e8bd8" seed={4} /></svg>
    {bit && <Vignette a={0.45} col="80,0,0" />}
  </Camera>); };
const d02: S = ({t, w}) => { const to = w('torres'), pa = w('patean'), mu = w('muerde'), gr = w('grita'), r = t - to;
  return (<Camera t={t} keys={[[0, 1.3, 540, 700], [to, 1.0, 540, 960], [pa, 1.15, 540, 1400], [gr, 1.05, 540, 1250]]} shake={t > gr ? 0.45 : 0}>
    <Conjunto t={t} lit={0.6 + 0.3 * Math.sin(t * 9) * ramp(t, mu, 0.3)} kicked={0.15 + 0.7 * ramp(t, pa, 1.5)} red={t > mu ? 0.6 : 0} />
    {t > to - 0.3 && <>
      {[0, 1, 2].map(i => <Char key={i} t={t} x={1150 - r * 330 - i * 230} y={1640 + i * 30} h={760} pose="WalkingWB" hair={['Long', 'Short', 'Medium'][i]}
        clothes={['#1f4fa8', '#e8e8e8', '#c8202a'][i]} face="Fear" walk={1} flip seed={30 + i} />)}
      {t > mu - 0.2 && <><Z t={t} x={380} y={1660} h={860} hair="Afro" zclothes="#1f4fa8" seed={21} tilt={-20} flip />
        <Char t={t} x={250} y={1680} h={820} hair="Bun" clothes="#3aa856" face="Fear" seed={22} tilt={-14} pose="ShirtPantsWB" /></>}
    </>}
    {t > mu && <Vignette a={0.5} col="80,0,0" />}
  </Camera>); };
const d03: S = ({t, w}) => { const he = w('hernán'), sa = w('salón'), ci = w('cierra');
  if (t < sa - 0.3) { const a = ramp(t, he - 0.4, 0.7);
    return (<Camera t={t} keys={[[0, 1.0, 540, 1250], [he, 1.15, 640, 1250]]} shake={0.15}>
      <Conjunto t={t} lit={0.5} kicked={0.85} red={0.4} />
      <Horde t={t} n={5} y={1300} h={380} dim={0.45} walk={1} x0={-100} x1={300} dx={80 * t} />
      <Char t={t} x={1150 - 400 * a} y={1640} h={860} {...HERNAN} pose={a > 0.95 ? 'PointingFingerBW' : 'WalkingBW'} face="Driven" seed={7} walk={1 - a} flip />
      <Char t={t} x={330} y={1660} h={840} {...YOU} face="Fear" seed={5} />
      <Char t={t} x={170} y={1680} h={700} {...VALE} face="Fear" seed={6} tilt={tremble(t, 0.8)} />
      <Vignette a={0.5} col="70,0,0" /></Camera>); }
  const sh = ramp(t, ci - 0.4, 0.5);
  return (<Camera t={t} keys={[[sa - 0.3, 1.0, 540, 1150], [ci, 1.2, 760, 1100]]} shake={t > ci && t < ci + 0.5 ? 0.7 : 0}>
    <Salon t={t} light={0.9} />
    <Horde t={t} n={3} y={1260} h={460} dim={0.5} walk={1} x0={700} x1={1000} />
    <SalonGlass t={t} light={0.9} />
    <Char t={t} x={980 - 200 * sh} y={1700} h={880} {...HERNAN} pose="PointingFingerBW" face="Rage" seed={7} flip />
    <Char t={t} x={420} y={1700} h={820} {...YOU} pose="WalkingBW" face="Fear" seed={5} walk={1 - ramp(t, sa, 0.8)} />
    <Char t={t} x={220} y={1720} h={680} {...VALE} pose="WalkingWB" face="Fear" seed={6} walk={1 - ramp(t, sa, 0.8)} />
  </Camera>); };
const d04: S = ({t, w}) => { const tr = w('trapo');
  if (t > tr - 0.15) return (<Camera t={t} keys={[[tr - 0.15, 1.15, 540, 950]]}><RagHand t={t} col="#e8e4da" skin="#c68a62" /><Vignette a={0.5} /></Camera>);
  const cast: [any, string, number, number, string, number][] = [[YOU, 'tú', 130, 800, 'Concerned', 160], [VALE, 'valentina', 320, 660, 'Fear', 170],
    [HERNAN, 'hernán', 530, 840, 'Serious', 130], [KEVIN, 'kevin', 740, 820, 'Suspicious', 140], [MARLENY, 'marleny', 950, 780, 'Tired', 120]];
  return (<Camera t={t} keys={[[0, 1.0, 540, 1200], [w('marleny'), 1.3, 900, 1250]]}><Salon t={t} light={0.75} />
    <SalonGlass t={t} light={0.75} />
    {cast.map(([c, tok, x, h, face, dy], i) => { const k = w(tok); if (t < k - 0.3) return null; const a = ramp(t, k - 0.3, 0.45);
      return <Char key={i} t={t} x={x - 150 * (1 - a)} y={FLOOR + dy} h={h} {...c} walk={1 - a} face={face} seed={i * 4} tilt={i === 1 ? tremble(t, 0.5) : 0} />; })}
  </Camera>); };
const d05: S = ({t, w}) => { const ca = w('caras'), vi = w('vidrio'), on = t > ca - 0.15;
  return (<Camera t={t} keys={[[0, 1.0, 540, 1150], [w('luz'), 1.4, 800, 1150], [ca, 1.45, 820, 900]]} shake={on && t < ca + 0.6 ? 0.6 : 0.05}>
    <Salon t={t} light={0.45} knock={on ? 1 : 0} />
    {on && [[650, 740, 1], [790, 800, 2], [950, 760, 3], [720, 860, 4], [880, 880, 5]].map(([x, h, sd]) =>
      <Z key={sd} t={t} x={x + 30} y={1330 + (sd > 3 ? 60 : 0)} h={h} seed={sd + 40} hair={['Medium', 'Bald', 'Long', 'Afro', 'ShortMessy'][sd - 1]} zclothes={['#1f3a78', '#8a1a20', '#4a4f5a', '#c8b040', '#e8e8e8'][sd - 1]} dim={0.15} />)}
    <SalonGlass t={t} prints={on ? ramp(t, ca, 0.6) : 0} knock={t > vi ? 1 : 0} light={0.6} />
    <Char t={t} x={200} y={1740} h={760} {...YOU} face={on ? 'Fear' : 'Concerned'} seed={5} tilt={on ? tremble(t) : 0} />
    <Char t={t} x={60} y={1760} h={640} {...VALE} face={on ? 'Fear' : 'Concerned'} seed={6} tilt={on ? tremble(t) : 0} />
    <Flash t={t} at={ca - 0.15} col="255,30,30" d={0.3} />{on && <Vignette a={0.5} col="60,0,0" />}</Camera>); };
const d06: S = ({t, w}) => { const ne = w('negro'), ag = w('agarra'), un = w('uñas'), pe = w('pero');
  if (t < ag - 0.2) { const k = ramp(t, ne - 0.6, 0.6);
    return (<Camera t={t} keys={[[0, 1.0, 540, 950], [ne, 1.3, 560, 900]]}><RagHand t={t} col={k > 0.5 ? '#1a1414' : '#e8e4da'} drip={k} skin="#c68a62" />
      {k > 0.5 && <Vignette a={0.55} col="40,0,0" />}<Vignette a={0.4} /></Camera>); }
  if (t < pe - 0.2) return (<Camera t={t} keys={[[ag - 0.2, 1.0, 540, 960], [un, 1.2, 620, 980]]} shake={t > un && t < un + 0.5 ? 0.8 : 0}>
    <ArmCloseup t={t} skin="#d49b74" sleeve="#e05a9a" grip={ramp(t, ag - 0.2, 0.35)} scratch={t > un ? ramp(t, un, 0.3) : 0} />
    <Flash t={t} at={un} col="255,30,30" d={0.3} />{t > un && <Vignette a={0.5} col="80,0,0" />}</Camera>);
  return (<Camera t={t} keys={[[pe - 0.2, 1.0, 540, 1150], [w('todo'), 1.25, 680, 1050]]}>
    <Salon t={t} light={0.3} />
    <SalonGlass t={t} light={0.3} />
    <Char t={t} x={300} y={1600} h={560} {...MARLENY} pose={SIT} face="Tired" seed={8} dim={0.35} tilt={tremble(t, 0.8)} />
    <Char t={t} x={140} y={1620} h={460} {...VALE} pose={SIT} face="Fear" seed={6} dim={0.35} />
    <Char t={t} x={800} y={1900} h={1250} {...HERNAN} pose="CrossedArmsBW" face="Suspicious" seed={7} flip dim={0.1} />
    <Vignette a={0.55} /></Camera>); };
const d07: S = ({t}) => (<Camera t={t} keys={[[0, 1.3, 540, 1150]]}>
  <Salon t={t} light={0.3} red={0.4} /><SalonGlass t={t} light={0.3} prints={1} />
  <Rimax x={480} y={1720} s={1.3} />
  <Char t={t} x={480} y={1640} h={640} {...MARLENY} pose={SIT} face="Tired" seed={8} tilt={tremble(t, 1.2)} over={KEYS_NECK} />
  <Char t={t} x={850} y={1760} h={860} {...HERNAN} pose="PointingFingerBW" face="Serious" seed={7} flip />
  <Vignette a={0.6} col="60,0,0" /></Camera>);

// ---------------- Día 2 ----------------
const e01: S = ({t, w}) => { const am = w('amarró'), ti = ramp(t, am, 1.6);
  return (<Camera t={t} keys={[[0, 1.0, 540, 1200], [am, 1.25, 520, 1250], [w('cinta'), 1.5, 500, 1250]]}>
    <Salon t={t} light={0.55} sky="dawn" flame={0.3} /><SalonGlass t={t} light={0.55} prints={1} />
    <Rimax x={480} y={1720} s={1.3} tape={ti} />
    <Char t={t} x={480} y={1640} h={640} {...MARLENY} pose={SIT} face="Tired" seed={8} tilt={tremble(t, 0.8)} over={KEYS_NECK} />
    <Char t={t} x={760 - 60 * ti} y={1760} h={860} {...HERNAN} pose="PointingFingerBW" face="Serious" seed={7} flip />
    <Char t={t} x={140} y={1740} h={780} {...YOU} pose="CrossedArmsBW" face="Solemn" seed={5} />
    {ti > 0.95 && <Vignette a={0.35} />}</Camera>); };
const e02: S = ({t, w}) => { const ve = w('ventana'), ll = w('llena'), mo = w('moverse'), up = ramp(t, mo - 0.5, 1.2);
  if (t < ve + 0.2) return (<Camera t={t} keys={[[0, 1.0, 540, 1150], [ve, 1.2, 700, 1000]]}>
    <Salon t={t} light={0.55} sky="dawn" flame={0} /><SalonGlass t={t} light={0.55} prints={1} />
    <Char t={t} x={700} y={1740} h={820} {...YOU} face="Concerned" seed={5} flip /><Vignette a={0.4} /></Camera>);
  return (<Camera t={t} keys={[[ve + 0.2, 1.0, 540, 1000], [ll, 1.25, 540, 1300], [mo, 1.1, 540, 1250]]} shake={t > mo && t < mo + 0.7 ? 0.7 : 0}>
    <Pool t={t} sky="dawn" float={1 - up} red={t > ll ? 0.35 : 0} />
    {up > 0 && [[380, 1300, 520, 1], [600, 1360, 600, 2], [800, 1330, 560, 3], [480, 1500, 720, 4], [720, 1560, 760, 5]].map(([x, y, h, sd]) =>
      <Z key={sd} t={t} x={x} y={y + 260 * (1 - up)} h={h} seed={sd + 60} hair={['Medium', 'Bald', 'Long', 'Afro', 'ShortMessy'][sd - 1]} zclothes={['#1f3a78', '#8a1a20', '#4a4f5a', '#c8b040', '#e8e8e8'][sd - 1]} dim={0.1} />)}
    {up > 0 && <PoolFront t={t} y={1250} />}
    <WindowFrame />
    <Flash t={t} at={mo} col="255,30,30" d={0.3} />{t > mo && <Vignette a={0.5} col="70,0,0" />}</Camera>); };
const e03: S = ({t, w}) => { const au = w('audio'), ej = w('ejército'), se = w('seis');
  if (t < au - 0.2) return (<Camera t={t} keys={[[0, 1.1, 540, 1150]]}>
    <Salon t={t} light={0.55} sky="dawn" flame={0} />
    <Char t={t} x={540} y={1760} h={900} {...KEVIN} pose="PointingFingerBW" face="Concerned" seed={9} /><Vignette a={0.4} /></Camera>);
  return (<Camera t={t} keys={[[au - 0.2, 1.0, 540, 960], [ej, 1.15, 560, 980], [se, 1.35, 560, 975]]}>
    <PhoneAudio t={t} play={ramp(t, au, Math.max(1, se + 0.6 - au))} />{t > se && <Vignette a={0.45} col="60,0,0" />}<Vignette a={0.4} /></Camera>); };
const e04: S = ({t, w}) => { const ll = w('llave'), cu = w('cuello');
  if (t < ll - 0.3) return (<Camera t={t} keys={[[0, 1.0, 540, 1250], [w('sótano'), 1.15, 640, 1350]]}>
    <Sotano t={t} light={0.45} />
    <Car x={230} y={1520} s={0.9} col="#8a1a20" /><Car x={860} y={1500} s={0.85} col="#c8c8c8" flip />
    <Moto x={560} y={1640} s={1.3} />
    <Vignette a={0.55} /></Camera>);
  return (<Camera t={t} keys={[[ll - 0.3, 1.0, 540, 1250], [cu, 2.0, 500, 1210]]}>
    <Salon t={t} light={0.55} sky="dawn" flame={0} /><SalonGlass t={t} light={0.55} prints={1} />
    <Rimax x={480} y={1720} s={1.3} tape={1} />
    <Char t={t} x={480} y={1640} h={640} {...MARLENY} pose={SIT} face="EyesClosed" seed={8} tilt={tremble(t, 0.5)} over={KEYS_NECK} />
    <Vignette a={0.4} /></Camera>); };
const e05: S = ({t, w}) => { const ra = w('rasca'), di = w('dice');
  if (t < di - 0.2) return (<Camera t={t} keys={[[0, 1.0, 540, 960], [ra, 1.15, 620, 980]]}>
    <ArmCloseup t={t} skin="#d49b74" sleeve="#e05a9a" scratch={1} purple={0.4} />
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>{t > ra && <g transform={`translate(${30 * Math.sin(t * 18)},0)`}>
      {[0, 1, 2, 3].map(i => <rect key={i} x={560 + i * 46} y={700} width={36} height={130} rx={18} fill="#d49b74" stroke="#0c0c10" strokeWidth={7} />)}</g>}</svg>
    <Vignette a={0.5} /></Camera>);
  return (<Camera t={t} keys={[[di - 0.2, 1.6, 540, 1050]]}>
    <Salon t={t} light={0.5} sky="dawn" flame={0} />
    <Char t={t} x={540} y={1800} h={1000} {...VALE} face="Calm" seed={6} tilt={tremble(t, 0.6)} />
    <Vignette a={0.45} col="40,0,0" /></Camera>); };
const e06: S = ({t, w}) => { const ag = w('agacha'), oj = w('ojos'), mu = w('muerde'), br = w('brazo');
  if (t > oj - 0.1 && t < br + 0.45) return (<AbsoluteFill><ZombieCloseup t={t} hair="#3a2a1a" scale={1.02 + 0.08 * ease((t - oj) / 1.5)} /><Flash t={t} at={oj - 0.1} col="255,30,30" />
    <Flash t={t} at={mu} col="255,20,20" /></AbsoluteFill>);
  const bit = t > br, c = ramp(t, ag - 0.3, 0.8);
  return (<Camera t={t} keys={bit ? [[br, 1.1, 500, 1250]] : [[0, 1.0, 540, 1200], [ag, 1.3, 520, 1200]]} shake={bit ? 0.5 : 0}>
    <Salon t={t} light={0.5} sky="dawn" flame={0} red={bit ? 0.6 : 0} />
    <Rimax x={480} y={1720} s={1.3} tape={bit ? 0 : 1} torn={bit ? 1 : 0} />
    {bit ? <ZMARLENY t={t} x={480} y={1660} h={720} seed={8} tilt={20} />
         : <Char t={t} x={480} y={1640} h={640} {...MARLENY} pose={SIT} face="EyesClosed" seed={8} over={KEYS_NECK} />}
    <Char t={t} x={bit ? 760 : 820 - 140 * c} y={1760} h={bit ? 820 : 860 - 120 * c} {...HERNAN} pose={bit ? 'ShirtPantsBW' : 'PointingFingerBW'} face={bit ? 'Fear' : 'Concerned'}
      seed={7} flip tilt={bit ? 18 : 14 * c} over={bit ? ARM_BLOOD : undefined} />
    {bit && <Vignette a={0.55} col="90,0,0" />}</Camera>); };
const e07: S = ({t}) => (<AbsoluteFill><Salon t={t} light={0.45} sky="dawn" red={0.7} flame={0} />
  <Rimax x={300} y={1720} s={1.2} torn={1} />
  <ZMARLENY t={t} x={330} y={1700} h={760} seed={8} tilt={10} />
  <Char t={t} x={560} y={1760} h={720} {...HERNAN} pose="ShirtPantsBW" face="Tired" seed={7} tilt={-50} dim={0.2} over={ARM_BLOOD} />
  <Char t={t} x={930} y={1760} h={820} {...KEVIN} pose="PointingFingerBW" face="Driven" seed={9} flip />
  <Char t={t} x={760} y={1780} h={660} {...VALE} face="Fear" seed={6} flip tilt={tremble(t)} />
  <Vignette a={0.6} col="70,0,0" /></AbsoluteFill>);

// ---------------- Día 3 ----------------
const f01: S = ({t, w}) => { const li = w('linterna'), go = w('golpea'), bang = t > go - 0.1 && t < go + 1.2 ? 1 : 0, d = ramp(t, 0.5, 6);
  return (<Camera t={t} keys={[[0, 1.0, 540, 1150], [go, 1.2, 820, 700]]} shake={bang * 0.4}>
    <Stairwell t={t} beam={t > li - 0.2 ? 1 : 0.15} bx={560 + 220 * ramp(t, go - 0.4, 0.5)} bang={bang} red={bang * 0.5} />
    <Char t={t} x={560 - 260 * d} y={900 + 300 * d} h={420} {...KEVIN} pose="WalkingBW" face="Fear" walk={1} seed={9} dim={0.45} />
    <Char t={t} x={420 - 250 * d} y={1000 + 280 * d} h={380} {...VALE} pose="WalkingWB" face="Fear" walk={1} seed={6} dim={0.45} />
    <Char t={t} x={600} y={2050} h={1100} {...YOU} face={bang ? 'Fear' : 'Concerned'} seed={5} dim={0.6} flip />
    {bang > 0 && <Vignette a={0.5} col="70,0,0" />}</Camera>); };
const f02: S = ({t, w}) => { const ab = w('abre'), op = ramp(t, ab, 1.6);
  if (t < ab - 0.3) return (<Camera t={t} keys={[[0, 1.2, 540, 1250]]}>
    <Stairwell t={t} beam={1} bx={540} />
    <Char t={t} x={540} y={1800} h={980} {...HERNAN} pose="WalkingBW" face="Tired" walk={0.6} seed={7} over={ARM_BLOOD} dim={0.2} />
    <Vignette a={0.45} /></Camera>);
  return (<Camera t={t} keys={[[ab - 0.3, 1.0, 540, 1250], [w('llaves'), 1.3, 540, 1250]]}>
    <Sotano t={t} light={0.4} />
    <Car x={230} y={1520} s={0.9} col="#8a1a20" /><Car x={860} y={1500} s={0.85} col="#c8c8c8" flip />
    <Moto x={560} y={1520} s={1.1} />
    <Reja y0={700} y1={1700} dx={-900 * op} />
    <Char t={t} x={480} y={1820} h={900} {...HERNAN} pose="PointingFingerBW" face="Driven" seed={7} over={ARM_BLOOD} />
    <Vignette a={0.5} /></Camera>); };
const f03: S = ({t, w}) => { const pr = w('prende'), re = w('retumba'), el = w('ellos'), on = t > pr - 0.1;
  if (t > el - 0.1 && t < el + 0.8) return <AbsoluteFill><ZombieCloseup t={t} hair="#2a2a2a" scale={1.0 + 0.07 * ease((t - el) / 1.2)} /><Flash t={t} at={el - 0.1} col="255,30,30" /></AbsoluteFill>;
  const come = ramp(t, el + 0.6, 2.5);
  return (<Camera t={t} keys={[[0, 1.0, 540, 1300], [pr, 1.25, 560, 1450], [re, 1.0, 540, 1250]]} shake={t > re ? 0.45 : (on ? 0.15 : 0)}>
    <Sotano t={t} light={t > re ? 0.4 + 0.4 * Math.abs(Math.sin(t * 13)) : 0.45} red={t > el ? 0.5 : 0} />
    <Car x={180} y={1460} s={0.85} col="#8a1a20" /><Car x={900} y={1450} s={0.8} col="#c8c8c8" flip />
    {t > el && <><Horde t={t} n={4} y={1440} h={560} dim={0.35} walk={1} x0={60} x1={300} dx={160 * come} /><Horde t={t} n={4} y={1430} h={560} dim={0.35} walk={1} x0={780} x1={1020} dx={-160 * come} /></>}
    <Moto x={500} y={1700} s={1.5} light={on ? 1 : 0} rot={on ? 1.2 * Math.sin(t * 50) : 0} />
    {on && [0, 1, 2].map(i => { const p = (t * 1.5 + i / 3) % 1; return <div key={i} style={{position: 'absolute', left: 300 - p * 160, top: 1560 - p * 80, width: 80 + p * 120, height: 80 + p * 120, borderRadius: '50%', background: 'rgba(170,170,180,.35)', opacity: 1 - p}} />; })}
    <Char t={t} x={890} y={1800} h={780} {...KEVIN} pose="PointingFingerBW" face={t > el ? 'Fear' : 'Driven'} seed={9} flip />
    <Char t={t} x={130} y={1800} h={620} {...VALE} face="Fear" seed={6} tilt={t > el ? tremble(t) : 0} />
    {t > el && <Vignette a={0.5} col="70,0,0" />}</Camera>); };
const f04: S = ({t, w}) => { const ci = w('cierra'), va = w('váyanse'), li = w('linterna'), ap = w('apaga'), cl = ramp(t, ci - 0.3, 0.9), off = ramp(t, ap, 0.8);
  return (<Camera t={t} keys={[[0, 1.0, 540, 1250], [va, 1.25, 540, 1150], [li, 1.0, 540, 1250]]} shake={t > va && t < va + 0.6 ? 0.6 : 0.1}>
    <Sotano t={t} light={0.35 * (1 - off)} red={0.4} />
    <Horde t={t} n={6} y={1450} h={600} dim={0.3 + 0.5 * off} walk={1} x0={80} x1={1000} dx={0} dy={0} />
    <Char t={t} x={540} y={1650} h={820} {...HERNAN} pose={t > va - 0.2 ? 'PointingFingerBW' : 'WalkingBW'} face={t > va ? 'Rage' : 'Driven'} seed={7} over={ARM_BLOOD} dim={0.6 * off} />
    {t > li - 0.3 && <div style={{position: 'absolute', left: 620, top: 1100, width: 220, height: 220, borderRadius: '50%', background: `radial-gradient(circle, rgba(255,250,220,${0.9 * (1 - off)}) 0%, rgba(255,250,220,0) 70%)`}} />}
    <Reja y0={700} y1={1720} dx={-900 * (1 - cl)} />
    {off > 0 && <div style={{position: 'absolute', inset: 0, background: `rgba(0,0,0,${0.75 * off})`}} />}
    {t > va && <Vignette a={0.55} col="80,0,0" />}</Camera>); };
const f05: S = ({t, w}) => { const so = w('soldado'), ar = w('arañazos'), mo = w('morados');
  if (t > ar - 0.3) return (<Camera t={t} keys={[[ar - 0.3, 1.0, 540, 960], [mo, 1.25, 600, 960]]}>
    <ArmCloseup t={t} skin="#d49b74" sleeve="#e05a9a" scratch={1} purple={ramp(t, ar, 1.0)} beam={1} />
    {t > mo && <Vignette a={0.5} col="60,0,30" />}</Camera>);
  return (<Camera t={t} keys={[[0, 1.0, 540, 1250], [so, 1.15, 640, 1300]]}>
    <Checkpoint t={t} sky="dusk" />
    <Truck x={820} y={1330} s={0.75} lights={0.6} />
    <Char t={t} x={700} y={1700} h={860} {...SOLD} face="Serious" seed={19} flip />
    <Char t={t} x={430} y={1720} h={700} {...VALE} face="Fear" seed={6} tilt={tremble(t, 0.5)} />
    <Char t={t} x={230} y={1730} h={840} {...YOU} face="Concerned" seed={5} />
    <Char t={t} x={60} y={1730} h={830} {...KEVIN} face="Tired" seed={9} />
    <Vignette a={0.4} /></Camera>); };
const f06: S = ({t, w}) => { const ke = w('kevin'), tu = w('tú'), go = ramp(t, tu - 0.6, 3.5);
  return (<Camera t={t} keys={[[0, 1.0, 540, 1250], [tu, 1.3, 330, 1400]]}>
    <Checkpoint t={t} sky="dusk" light={0.8} />
    <Truck x={820 + 1100 * go} y={1330} s={0.75} lights={0.6} />
    {t > ke - 0.2 && go < 0.15 && <Char t={t} x={760} y={1300} h={440} {...KEVIN} pose="WalkingBW" face="Tired" seed={9} walk={1} dim={0.2} />}
    <Char t={t} x={620} y={1700} h={860} {...SOLD} pose="PointingFingerBW" face="Rage" seed={19} flip />
    <Char t={t} x={380} y={1730} h={680} {...VALE} face="Tired" seed={6} tilt={tremble(t, 0.5)} />
    <Char t={t} x={200 + 60 * ramp(t, tu, 0.8)} y={1740} h={840} {...YOU} pose={t > tu ? 'EasingBW' : 'ShirtPantsBW'} face="Solemn" seed={5} />
    <Vignette a={0.45} /></Camera>); };
const f07: S = ({t, w}) => { const ve = w('velita'), ap = w('apaga'), oj = w('ojos'), fl = 1 - ramp(t, ap - 0.1, 0.5);
  if (t > oj - 0.1) return (<AbsoluteFill><ZombieCloseup t={t} hair="#2a1a10" scale={1.02 + 0.08 * ease((t - oj) / 1.5)} /><Flash t={t} at={oj - 0.1} col="255,30,30" /></AbsoluteFill>);
  return (<Camera t={t} keys={[[0, 1.0, 540, 1250], [ve, 1.35, 540, 1350]]}>
    <Checkpoint t={t} sky="night" light={0} />
    <Char t={t} x={360} y={1650} h={620} {...YOU} pose={SIT} face="Solemn" seed={5} dim={0.5 - 0.4 * fl} />
    <Char t={t} x={700} y={1660} h={540} {...VALE} pose={SIT} face="EyesClosed" seed={6} dim={0.5 - 0.4 * fl} tilt={tremble(t, 0.8)} />
    <BigCandle t={t} x={540} y={1840} s={0.9} flame={fl} />
    <div style={{position: 'absolute', inset: 0, background: `rgba(0,0,0,${0.7 * (1 - fl)})`}} />
    <Vignette a={0.6} /></Camera>); };
const f08: S = ({t}) => (<Camera t={t} keys={[[0, 1.3, 540, 1300]]}><Checkpoint t={t} sky="night" light={0} />
  <BigCandle t={t} x={540} y={1840} s={0.9} flame={0} /><Vignette a={0.65} col="70,0,0" /></Camera>);

const KEYS = ['uno', 'dos', 'tres', 'velitas', 'andén', 'vecino', 'muerde', 'mano', 'administradora', 'cali', 'torres', 'faroles', 'grita', 'hernán', 'celador',
  'salón', 'comunal', 'vidrio', 'cinco', 'tú', 'valentina', 'kevin', 'domiciliario', 'marleny', 'trapo', 'caras', 'medianoche', 'negro', 'uñas', 'nadie', 'llaves',
  'sótano', 'patio', 'rimax', 'cinta', 'amanecer', 'piscina', 'llena', 'boca', 'abajo', 'sol', 'moverse', 'audio', 'ejército', 'autopista', 'sur', 'seis', 'moto',
  'reja', 'cuello', 'rasca', 'brazo', 'ojos', 'escalera', 'linterna', 'golpea', 'detrás', 'retumba', 'carros', 'ellos', 'váyanse', 'apaga', 'soldado', 'arañazos',
  'morados', 'camión', 'ella', 'noche', 'última', 'velita'];
const TITLE: [string, string] = ['Brote zombi en Cali:', 'quedaste atrapado en tu conjunto'];
export const ZOMBI_CONJUNTO: Record<number, Meta> = {
  1: {title: TITLE, badge: 'DÍA 1', keys: KEYS, audio: 'zombi_conjunto_p1.m4a', tl: p1 as unknown as TL, scenes: {d01, d02, d03, d04, d05, d06, d07},
      endcard: ['¿QUÉ HACES?', 'La dejas quedarse (tiene las llaves)', 'La sacas al patio', 'EL DÍA 2 SALE HOY · SÍGUEME']},
  2: {title: TITLE, badge: 'DÍA 2', keys: KEYS, audio: 'zombi_conjunto_p2.m4a', tl: p2 as unknown as TL, scenes: {e01, e02, e03, e04, e05, e06, e07},
      endcard: ['¿QUÉ HACES?', 'Bajas por la escalera', 'Cruzas por la piscina', 'EL FINAL SALE HOY · SÍGUEME']},
  3: {title: TITLE, badge: 'DÍA 3 · FINAL', keys: KEYS, audio: 'zombi_conjunto_p3.m4a', tl: p3 as unknown as TL, scenes: {f01, f02, f03, f04, f05, f06, f07, f08},
      endcard: ['¿LA HABRÍAS DEJADO QUEDARSE?', 'Sí, tenía las llaves', 'No, la saco al patio', 'SÍGUEME PARA MÁS HISTORIAS'],
  },
};
