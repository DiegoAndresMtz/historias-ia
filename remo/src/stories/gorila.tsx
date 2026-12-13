// «¿Cuántos humanos se necesitan para ganarle a un gorila?» — formato PREGUNTA GANCHO. Guion en stories/gorila/.
// v2 (12-dic): peleas coreografiadas con personajes articulados (fighters.tsx): golpes, agarres, manotazos con estela, golpe al piso con onda,
// gente que sale volando girando y rebota, carga a cuatro patas que rompe el círculo, montaña de gente encima y gorila que forcejea.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Meta, TL, wordTime, clamp, ramp} from '../kit';
import {Svg, Cam, Jungle, Stat, Banner, Meter, Counter} from '../info';
import {Human, Gorilla, HPose, Dust, Burst, Smear, Shock, Speed, Stars, flight, rnd} from '../fighters';
import p1 from '../data/gorila_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const WT = (sc: string, tok: string) => wordTime(TL1, sc, tok);
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const lerp = (a: number, b: number, k: number) => a + (b - a) * clamp(k);
const GY = 1470;   // piso de la arena (donde pisa el gorila)
type Item = {y: number; el: React.ReactElement};
const Depth: React.FC<{items: Item[]}> = ({items}) => <>{[...items].sort((a, b) => a.y - b.y).map(i => i.el)}</>;

const g01: S = ({t, w}) => (<Cam t={t} t0={0} d={5} z0={1.3} z1={1.05} cy={1250}><Svg><Jungle t={t} />
  <Gorilla t={t} x={540} y={1640} s={0.95} pose={t < w('Uno') ? 'beat' : 'roar'} />
  <Dust t={t} t0={0.2} x={540} y={1640} s={1.2} /></Svg>
  <Banner t={t} t0={w('Uno') - 0.1} big="¿1?" y={240} col="#2e86ab" /><Banner t={t} t0={w('diez') - 0.1} big="¿10?" y={420} col="#e4572e" /></Cam>);
const g02: S = ({t}) => (<Cam t={t} t0={L('g02').start} d={6.5} z0={1.0} z1={1.06}><Svg><Jungle t={t} />
  <Gorilla t={t} x={720} y={1240} s={0.5} pose="idle" /><Human t={t} x={330} y={1240} s={2.3} i={1} pose="stand" />
  <Stat t={t} t0={WT('g02', 'pesa')} y={1300} label="PESO" left={['Hombre', 75, '75 kg']} right={['Gorila', 220, '220 kg']} max={240} />
  <Stat t={t} t0={WT('g02', 'fuerte') - 0.4} y={1560} label="FUERZA" left={['Hombre', 1, 'x1']} right={['Gorila', 10, 'x10']} max={11} />
</Svg></Cam>);
const g03: S = ({t}) => (<Cam t={t} t0={L('g03').start} d={3} z0={1.0} z1={1.08}><Svg><Jungle t={t} />
  <Gorilla t={t} x={540} y={1250} s={0.55} pose="roar" />
  <Stat t={t} t0={L('g03').start + 0.3} y={1330} label="MORDIDA" left={['León', 1, 'x1']} right={['Gorila', 2, 'x2']} max={2.3} />
</Svg></Cam>);

// ---------- RONDA 1: corre, le pega en la barriga (nada), manotazo y sale volando ----------
const g04: S = ({t}) => { const t0 = L('g04').start, arrive = 18.35, punch = 18.4, sw0 = 18.55, hit = sw0 + 0.6 * 0.45;
  const run = ramp(t, t0 + 0.4, arrive - t0 - 0.4);
  const f = flight(t, hit, 400, GY, -330, 1000, GY + 30);
  const pose: HPose = t < arrive ? 'run' : t < hit ? 'punch' : f.landed ? 'dizzy' : 'fly';
  const hx = t < hit ? lerp(40, 400, run) : f.x, hy = t < hit ? GY : f.y;
  return (<><Cam t={t} t0={t0} d={3.5} z0={1.0} z1={1.1} cy={1300} shake={t > hit && t < hit + 0.25 ? 1 : 0}><Svg><Jungle t={t} />
    <Gorilla t={t} x={620} y={GY} s={0.82} pose={t < sw0 ? 'idle' : 'swipe'} k={clamp((t - sw0) / 0.6)} dir={-1} />
    <Smear t={t} t0={hit - 0.12} x={520} y={GY - 260} dir={-1} />
    <Human t={t} x={hx} y={hy} s={1.55} i={0} pose={pose} k={clamp((t - punch) / 0.2)} spin={f.spin} />
    <Burst t={t} t0={punch + 0.1} x={470} y={GY - 140} s={0.4} col="#fff" />
    <Burst t={t} t0={hit} x={430} y={GY - 160} s={1.1} txt="¡PAM!" />
    {f.landed && <><Dust t={t} t0={f.tl} x={f.x} y={GY + 30} s={0.8} /><Stars t={t} x={f.x - 40} y={GY - 20} /></>}
    {t > hit && !f.landed && <Speed x={f.x} y={f.y - 60} dir={-1} a={0.6} />}</Svg></Cam>
    <Banner t={t} t0={t0} big="RONDA 1" small="1 VS 1" y={330} /><Meter t={t} p={0} /><Counter n={1} t={t} t0={t0} /></>);
};

// ---------- RONDA 2: diez; dos se le cuelgan de los brazos, los sacude, golpe al piso y todos vuelan ----------
const g05: S = ({t}) => { const t0 = L('g05').start, inT = 22.2, shake0 = 22.6, fling = 23.55, sl0 = 23.85, slamHit = sl0 + 0.55 * 0.8;
  const gx = 540;
  const items: Item[] = [];
  items.push({y: GY, el: <Gorilla key="g" t={t} x={gx} y={GY} s={0.8} pose={t < shake0 ? 'roar' : t < fling + 0.2 ? 'struggle' : t < sl0 ? 'idle' : 'slam'} k={clamp((t - sl0) / 0.8)} />});
  for (let i = 0; i < 10; i++) {
    const side = i % 2 ? 1 : -1; const lane = Math.floor(i / 2);
    const sx = gx + side * (560 + lane * 40), sy = GY - 40 + lane * 45; const tx = gx + side * (170 + lane * 34), ty = GY - 10 + lane * 32;
    const run = ramp(t, t0 + 0.5 + lane * 0.12, inT - t0 - 0.5);
    const hanger = i < 2;
    let x = lerp(sx, tx, run), y = lerp(sy, ty, run), pose: HPose = run < 1 ? 'run' : 'punch', spin = 0, landed = false, tl = 0;
    if (hanger && t > inT) { const hx = gx + side * 250 + Math.sin(t * 23) * 30 * (t > shake0 ? 1 : 0), hy = GY - 300;
      const f = flight(t, fling, hx, hy, side * 1100, 900, GY + 40 + i * 10);
      if (t < fling) { x = lerp(tx, hx, ramp(t, inT, 0.25)); y = lerp(ty, hy, ramp(t, inT, 0.25)); pose = 'hang'; }
      else { x = f.x; y = f.y; pose = f.landed ? 'dizzy' : 'fly'; spin = f.spin; landed = f.landed; tl = f.tl; } }
    else if (!hanger && t > slamHit) { const f = flight(t, slamHit + lane * 0.04, x, y, side * (700 + rnd(i) * 500), 900 + rnd(i + 4) * 500, y + 60);
      x = f.x; y = f.y; pose = f.landed ? 'dizzy' : 'fly'; spin = f.spin; landed = f.landed; tl = f.tl; }
    items.push({y: pose === 'hang' ? GY + 5 : y, el: <g key={i}><Human t={t} x={x} y={y} s={1.12} i={i + 2} pose={pose} face={side > 0 ? -1 : 1} k={(t * 3 + i * 0.3) % 1} spin={spin} />
      {landed && <><Dust t={t} t0={tl} x={x} y={y} s={0.5} /><Stars t={t + i} x={x - 30} y={y - 20} /></>}</g>});
  }
  return (<><Cam t={t} t0={t0} d={5} z0={1.0} z1={1.06} cy={1350} shake={(t > fling && t < fling + 0.2) || (t > slamHit && t < slamHit + 0.35) ? 1 : 0}><Svg><Jungle t={t} />
    <Depth items={items} />
    <Shock t={t} t0={slamHit} x={gx} y={GY + 10} /><Dust t={t} t0={slamHit} x={gx - 160} y={GY} s={1.1} /><Dust t={t} t0={slamHit} x={gx + 160} y={GY} s={1.1} />
    <Burst t={t} t0={fling} x={gx - 300} y={GY - 300} s={0.7} /><Burst t={t} t0={fling} x={gx + 300} y={GY - 300} s={0.7} />
    <Burst t={t} t0={slamHit} x={gx} y={GY - 60} s={1.2} txt="¡BUM!" /></Svg></Cam>
    <Banner t={t} t0={t0} big="RONDA 2" small="10 VS 1" y={330} /><Meter t={t} p={lerp(0, 5, ramp(t, t0, 2))} /><Counter n={10} t={t} t0={t0} /></>);
};

// ---------- RONDA 3: treinta lo rodean; ruge y carga a cuatro patas, rompe el círculo ----------
const g06: S = ({t}) => { const t0 = L('g06').start, close = ramp(t, 27.2, 1.5), ch0 = 29.0, ch1 = 30.4;
  const gx = t < ch0 ? 540 : lerp(540, 860, (t - ch0) / (ch1 - ch0)), face: 1 | -1 = t > 31.0 ? -1 : 1;
  const items: Item[] = [{y: GY, el: <Gorilla key="g" t={t} x={gx} y={GY} s={0.7} pose={t < 28.0 ? 'idle' : t < ch0 ? 'roar' : t < ch1 ? 'charge' : t < 31.0 ? 'idle' : 'beat'} face={face} />}];
  for (let i = 0; i < 30; i++) {
    const a = (i / 30) * Math.PI * 2 + 0.2, R = lerp(500, 300, close); let x = 540 + Math.cos(a) * R, y = GY - 20 + Math.sin(a) * R * 0.42;
    let pose: HPose = close < 1 ? 'run' : 'brace', spin = 0, landed = false, tl = 0;
    const hitT = ch0 + ((x - 540) / 320) * (ch1 - ch0);
    if (x > 560 && Math.abs(y - GY) < 120 && t > hitT) { const f = flight(t, hitT, x, y, 300 + rnd(i) * 500, 1000 + rnd(i + 2) * 500, y + 40);
      x = f.x; y = f.y; pose = f.landed ? 'dizzy' : 'fly'; spin = f.spin; landed = f.landed; tl = f.tl; }
    items.push({y, el: <g key={i}><Human t={t} x={x} y={y} s={0.95} i={i} pose={pose} face={Math.cos(a) > 0 ? -1 : 1} spin={spin} />
      {landed && <Stars t={t + i} x={x - 30} y={y - 20} />}{landed && <Dust t={t} t0={tl} x={x} y={y} s={0.4} />}</g>});
  }
  return (<><Cam t={t} t0={t0} d={5.5} z0={1.0} z1={1.06} cy={1350} shake={t > ch0 && t < ch1 ? 0.5 : 0}><Svg><Jungle t={t} />
    <Depth items={items} />
    {t > ch0 && t < ch1 && <><Speed x={gx - 120} y={GY - 200} dir={1} /><Dust t={t} t0={t - 0.3} x={gx - 160} y={GY} s={0.7} /></>}
    <Burst t={t} t0={29.75} x={780} y={GY - 200} s={1.1} txt="¡ZAS!" /></Svg></Cam>
    <Banner t={t} t0={t0} big="RONDA 3" small="30 VS 1" y={330} /><Meter t={t} p={lerp(5, 25, ramp(t, t0, 2))} /><Counter n={30} t={t} t0={t0} /></>);
};

// ---------- RONDA 4: cien; avalancha, se le suben encima, forcejea y cae ----------
const SPOTS = [[-200, -330], [200, -330], [-260, -160], [260, -160], [-120, -430], [120, -430], [0, -560], [-60, -250], [60, -250], [-180, -60], [180, -60], [0, -400], [-300, -260], [300, -260]];
const g07: S = ({t}) => { const t0 = L('g07').start, run0 = 33.4, arrive = 35.0, down0 = 37.9, down1 = 39.2;
  const sink = ramp(t, down0, down1 - down0); const gx = 540;
  const gPose = t < 34.3 ? 'roar' : t < 35.3 ? 'swipe' : 'struggle';
  const items: Item[] = [{y: GY, el: <g key="g" transform={`translate(0,${sink * 150})`}><Gorilla t={t} x={gx} y={GY} s={0.72} pose={gPose} k={clamp((t - 34.3) / 0.8)} dir={1} /></g>}];
  for (let i = 0; i < 100; i++) {
    const r = Math.floor(i / 12), c = i % 12; const sx = 60 + c * 88 + (r % 2) * 40, sy = 1290 + r * 62;
    const delay = rnd(i) * 1.0 + (Math.abs(sx - 540) / 540) * 0.4;
    const k = ramp(t, run0 + delay, arrive - run0); const ang = Math.atan2(sy - GY, sx - gx);
    const ringR = 230 + (i % 3) * 70; const tx = gx + Math.cos(ang) * ringR, ty = GY + Math.sin(ang) * ringR * 0.4;
    let x = lerp(sx, tx, k), y = lerp(sy, ty, k), pose: HPose = k < 1 ? 'run' : 'punch', spin = 0, landed = false, yd = y;
    const early = i % 9 === 4;    // primeros que salen volando por el manotazo
    if (early && t > 34.6) { const f = flight(t, 34.6 + rnd(i) * 0.3, x, y, (x > gx ? 1 : -1) * (800 + rnd(i) * 400), 1200, y + 30);
      x = f.x; y = f.y; yd = y; pose = f.landed ? 'dizzy' : 'fly'; spin = f.spin; landed = f.landed; }
    const climber = i % 7 === 0 && i / 7 < SPOTS.length;
    if (climber && t > 35.4 + (i / 7) * 0.15) { const sp = SPOTS[i / 7]; const jk = ramp(t, 35.4 + (i / 7) * 0.15, 0.5);
      const shakeX = Math.sin(t * 23 + i) * 14 * (1 - sink);
      x = lerp(x, gx + sp[0] * 0.72 + shakeX, jk); y = lerp(y, GY + sp[1] * 0.72 + sink * 150 - Math.sin(jk * Math.PI) * 120, jk); yd = GY + 6; pose = jk < 1 ? 'jump' : 'hang'; }
    if (t > down1 && !early && !climber) pose = 'cheer';
    items.push({y: yd, el: <g key={i}><Human t={t} x={x} y={y} s={0.82} i={i} pose={pose} face={x > gx ? -1 : 1} k={(t * 3 + i * 0.37) % 1} spin={spin} />
      {landed && <Stars t={t + i} x={x - 26} y={y - 18} />}</g>});
  }
  return (<><Cam t={t} t0={t0} d={7} z0={1.0} z1={1.14} cy={1380} shake={t > 36 && t < down1 ? 0.35 : 0}><Svg><Jungle t={t} />
    <Depth items={items} />
    <Smear t={t} t0={34.5} x={gx + 80} y={GY - 250} dir={1} />
    {[36.2, 36.9, 37.5, 38.1].map((b, j) => <Burst key={j} t={t} t0={b} x={gx + (j % 2 ? 160 : -160)} y={GY - 300 + j * 40} s={0.7} />)}
    <Dust t={t} t0={down1 - 0.3} x={gx - 220} y={GY + 20} s={1.3} /><Dust t={t} t0={down1 - 0.3} x={gx + 220} y={GY + 20} s={1.3} />
    <Burst t={t} t0={down1 - 0.2} x={gx} y={GY - 380} s={1.2} txt="¡PUM!" /></Svg></Cam>
    <Banner t={t} t0={t0} big="RONDA 4" small="100 VS 1" y={330} /><Meter t={t} p={lerp(25, 72, ramp(t, 35, 4.5))} /><Counter n={100} t={t} t0={t0} /></>);
};

// ---------- después: muchos heridos, mareados o cojeando; el gorila agotado ----------
const g08: S = ({t}) => { const t0 = L('g08').start;
  const items: Item[] = [{y: GY, el: <g key="g" transform="translate(0,120)"><Gorilla t={t} x={540} y={GY} s={0.7} pose="tired" /></g>}];
  for (let i = 0; i < 30; i++) { const x = 80 + (i % 10) * 102 + (rnd(i) - 0.5) * 50, y = 1290 + Math.floor(i / 10) * 150 + rnd(i + 3) * 50;
    const limp = i % 6 === 1, sit = i % 6 === 3;
    const lx = limp ? x + ((t - t0) * 40 * (i % 2 ? 1 : -1)) : x;
    items.push({y, el: <g key={i}><Human t={t} x={lx} y={y} s={0.88} i={i + 5} pose={limp ? 'limp' : sit ? 'stand' : 'dizzy'} face={i % 2 ? 1 : -1} />
      {!limp && !sit && <Stars t={t + i} x={x - 30} y={y - 20} />}</g>}); }
  return (<><Cam t={t} t0={t0} d={3} z0={1.1} z1={1.18} cy={1420}><Svg><Jungle t={t} /><Depth items={items} /></Svg></Cam><Meter t={t} p={72} /></>);
};
const g09: S = ({t}) => (<><Cam t={t} t0={L('g09').start} d={6} z0={1.0} z1={1.1} cy={1250}><Svg><Jungle t={t} dusk={1} />
  <Gorilla t={t} x={540} y={1600} s={0.9} pose="sad" /></Svg></Cam>
  <Banner t={t} t0={WT('g09', 'peligro') - 0.1} big="EN PELIGRO CRÍTICO" y={330} col="#c1121f" /></>);
const g10: S = ({t}) => { const t0 = L('g10').start; const nums = ['10', '50', '100', '200', '500', '1000'];
  const k = Math.floor((t - t0) * 6) % nums.length;
  return (<AbsoluteFill><Svg><Jungle t={t} /><Gorilla t={t} x={540} y={1700} s={0.85} pose="beat" /></Svg>
    <AbsoluteFill style={{background: 'rgba(0,0,0,.45)'}} />
    <Banner t={t} t0={t0} big="¿CUÁNTOS SE NECESITAN?" y={300} col="#e4572e" />
    <div style={{position: 'absolute', top: 980, width: 1080, textAlign: 'center', fontFamily: 'Montserrat', fontWeight: 900, fontSize: 230, color: '#ffd23f',
      WebkitTextStroke: '14px #1b1b1f', paintOrder: 'stroke fill', opacity: ramp(t, t0 + 0.3, 0.3)}}>{t < WT('g10', 'Comenta') ? nums[k] : '¿?'}</div>
    <div style={{position: 'absolute', top: 1300, width: 1080, textAlign: 'center', fontFamily: 'Montserrat', fontWeight: 900, fontSize: 64, color: '#fff',
      WebkitTextStroke: '9px #1b1b1f', paintOrder: 'stroke fill', opacity: ramp(t, WT('g10', 'Comenta') - 0.1, 0.3)}}>COMENTA TU NÚMERO 👇</div>
  </AbsoluteFill>);
};

export const GORILA: Record<number, Meta> = {
  1: {title: ['¿Cuántos humanos para ganarle a un gorila?', ''], badge: '', audio: 'gorila_p1.m4a', tl: TL1, grain: 0, vignette: 0.15, noEnd: true, capY: 700,
    endcard: ['', '', '', ''],
    keys: ['gorila', 'uno', 'diez', 'doscientos', 'veinte', 'kilos', 'fuerte', 'doble', 'león', 'ronda', 'dos', 'segundos', 'muñecos', 'treinta', 'cuarenta', 'círculo',
      'cien', 'número', 'heridos', 'peligro', 'crítico', 'cuántos', 'comenta'],
    scenes: {g01, g02, g03, g04, g05, g06, g07, g08, g09, g10}} as Meta,
};
