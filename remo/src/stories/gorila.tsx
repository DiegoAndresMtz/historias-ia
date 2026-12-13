// «¿Cuántos humanos se necesitan para ganarle a un gorila?» — formato PREGUNTA GANCHO (kit explicador info.tsx). Guion en stories/gorila/.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Meta, TL, wordTime, clamp, ramp, ease, Flash} from '../kit';
import {Svg, Cam, Jungle, Gorila, Person, Dizzy, Stat, Banner, Meter, Counter} from '../info';
import p1 from '../data/gorila_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const WT = (sc: string, tok: string) => wordTime(TL1, sc, tok);
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const lerp = (a: number, b: number, k: number) => a + (b - a) * clamp(k);

// gente alrededor de la arena: n personas en anillo (o rejilla si son muchas), entrando hacia el gorila con el tiempo
const crowdPos = (n: number, i: number, close: number) => {
  if (n >= 60) { const cols = 12, r = Math.floor(i / cols), c = i % cols; const x0 = 70 + c * 85 + (r % 2) * 40, y0 = 1250 + r * 70;
    return {x: lerp(x0, 540 + (x0 - 540) * 0.35, close), y: lerp(y0, 1420 + (y0 - 1500) * 0.3, close)}; }
  const a = (i / n) * Math.PI * 2 + 0.3; const R = lerp(480, 310, close);
  return {x: 540 + Math.cos(a) * R, y: 1430 + Math.sin(a) * R * 0.42};
};

const g01: S = ({t, w}) => (<Cam t={t} t0={0} d={5} z0={1.25} z1={1.05} cy={1250}><Svg><Jungle t={t} />
  <Gorila t={t} x={540} y={1600} s={1.15} pose={t < w('Uno') ? 'beat' : 'roar'} /></Svg>
  <Banner t={t} t0={w('Uno') - 0.1} big="¿1?" y={240} col="#2e86ab" /><Banner t={t} t0={w('diez') - 0.1} big="¿10?" y={420} col="#e4572e" /></Cam>);
const g02: S = ({t, w}) => (<Cam t={t} t0={L('g02').start} d={6.5} z0={1.0} z1={1.06}><Svg><Jungle t={t} />
  <Gorila t={t} x={700} y={1230} s={0.55} pose="stand" /><Person t={t} x={330} y={1230} s={2.4} i={1} />
  <Stat t={t} t0={WT('g02', 'pesa')} y={1300} label="PESO" left={['Hombre', 75, '75 kg']} right={['Gorila', 220, '220 kg']} max={240} />
  <Stat t={t} t0={WT('g02', 'fuerte') - 0.4} y={1560} label="FUERZA" left={['Hombre', 1, 'x1']} right={['Gorila', 10, 'x10']} max={11} />
</Svg></Cam>);
const g03: S = ({t, w}) => (<Cam t={t} t0={L('g03').start} d={3} z0={1.0} z1={1.08}><Svg><Jungle t={t} />
  <Gorila t={t} x={540} y={1260} s={0.6} pose="roar" />
  <Stat t={t} t0={L('g03').start + 0.3} y={1330} label="MORDIDA" left={['León', 1, 'x1']} right={['Gorila', 2, 'x2']} max={2.3} />
</Svg></Cam>);
// ronda 1: uno solo, sale volando
const g04: S = ({t, w}) => { const t0 = L('g04').start, hit = WT('g04', 'segundos') - 0.2;
  const run = ramp(t, t0 + 0.8, hit - t0 - 0.8); const fly = clamp((t - hit) / 1.1);
  const px = fly > 0 ? lerp(380, -120, fly) : lerp(120, 380, run), py = fly > 0 ? 1460 - Math.sin(fly * Math.PI) * 520 : 1460;
  return (<><Cam t={t} t0={t0} d={3.5} z0={1.0} z1={1.08} shake={fly > 0 && fly < 0.3 ? 1 : 0}><Svg><Jungle t={t} />
    <Gorila t={t} x={600} y={1500} s={0.85} pose={fly > 0 && fly < 0.6 ? 'swing' : 'stand'} />
    <Person t={t} x={px} y={py} s={1.5} i={0} pose={fly > 0 ? 'fly' : 'run'} spin={fly * 720} /></Svg></Cam>
    <Banner t={t} t0={t0} big="RONDA 1" small="1 VS 1" y={330} /><Meter t={t} p={0} /><Counter n={1} t={t} t0={t0} /></>);
};
// ronda 2: diez, salen volando de a uno
const g05: S = ({t, w}) => { const t0 = L('g05').start, close = ramp(t, t0 + 0.6, 2.4);
  return (<><Cam t={t} t0={t0} d={5} z0={1.0} z1={1.05}><Svg><Jungle t={t} />
    {[...Array(10)].map((_, i) => { const hitT = t0 + 2.6 + i * 0.28; const fly = clamp((t - hitT) / 1.0); const p = crowdPos(10, i, close);
      const fx = p.x + (p.x - 540) * 1.6 * fly, fy = p.y - Math.sin(fly * Math.PI) * 420 + 260 * fly;
      return i < 7 ? <Person key={i} t={t} x={fly > 0 ? fx : p.x} y={fly > 0 ? fy : p.y} s={1.15} i={i + 2} pose={fly > 0 ? (fly >= 1 ? 'down' : 'fly') : 'run'} spin={fly * 540} flip={p.x > 540} />
        : <Person key={i} t={t} x={p.x} y={p.y} s={1.15} i={i + 2} pose={t > t0 + 4.2 ? 'stand' : 'run'} flip={p.x > 540} />; })}
    <Gorila t={t} x={540} y={1470} s={0.8} pose={t > t0 + 2.4 ? 'swing' : 'beat'} /></Svg></Cam>
    <Banner t={t} t0={t0} big="RONDA 2" small="10 VS 1" y={330} /><Meter t={t} p={lerp(0, 5, ramp(t, t0, 2))} /><Counter n={10} t={t} t0={t0} /></>);
};
// ronda 3: treinta en círculo; el gorila corre y rompe el círculo
const g06: S = ({t, w}) => { const t0 = L('g06').start, co = WT('g06', 'corre'); const close = ramp(t, t0 + 0.5, co - t0 - 0.5);
  const gx = t < co ? 540 : lerp(540, 980, (t - co) / 1.3);
  return (<><Cam t={t} t0={t0} d={5.5} z0={1.0} z1={1.06} shake={t > co && t < co + 1.3 ? 0.6 : 0}><Svg><Jungle t={t} />
    {(() => { const ppl = [...Array(30)].map((_, i) => { const p = crowdPos(30, i, close); const hit = t > co && Math.abs(p.x - gx) < 130 && p.y > 1380;
        return {y: p.y, el: <Person key={i} t={t} x={p.x} y={p.y} s={0.95} i={i} pose={hit ? 'down' : t > co ? 'stand' : 'run'} flip={p.x > 540} />}; });
      return <>{ppl.filter(q => q.y < 1440).map(q => q.el)}<Gorila t={t} x={gx} y={1460} s={0.72} pose={t > co ? 'run' : 'roar'} />{ppl.filter(q => q.y >= 1440).map(q => q.el)}</>; })()}
    </Svg></Cam>
    <Banner t={t} t0={t0} big="RONDA 3" small="30 VS 1" y={330} /><Meter t={t} p={lerp(5, 25, ramp(t, t0, 2))} /><Counter n={30} t={t} t0={t0} /></>);
};
// ronda 4: cien; se le echan encima
const g07: S = ({t, w}) => { const t0 = L('g07').start, close = ramp(t, t0 + 0.6, 4.5);
  const pile = ramp(t, t0 + 4.0, 2.0);
  return (<><Cam t={t} t0={t0} d={7} z0={1.0} z1={1.12} cy={1350}><Svg><Jungle t={t} />
    <Gorila t={t} x={540} y={1470} s={0.72} pose={close < 0.8 ? 'beat' : 'swing'} />
    {[...Array(100)].map((_, i) => { const p = crowdPos(100, i, close); const onTop = pile > 0 && i % 4 === 0;
      const x = onTop ? lerp(p.x, 540 + (rnd(i) - 0.5) * 300, pile) : p.x, y = onTop ? lerp(p.y, 1200 + rnd(i + 7) * 260, pile) : p.y;
      return <Person key={i} t={t} x={x} y={y} s={0.8} i={i} pose={close >= 1 ? 'cheer' : 'run'} />; })}</Svg></Cam>
    <Banner t={t} t0={t0} big="RONDA 4" small="100 VS 1" y={330} /><Meter t={t} p={lerp(25, 72, ramp(t, t0 + 2, 4))} /><Counter n={100} t={t} t0={t0} /></>);
};
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
// heridos: muchos en el piso mareados
const g08: S = ({t}) => { const t0 = L('g08').start;
  return (<><Cam t={t} t0={t0} d={3} z0={1.12} z1={1.2} cy={1400}><Svg><Jungle t={t} />
    <Gorila t={t} x={540} y={1470} s={0.72} pose="sit" sad />
    {[...Array(26)].map((_, i) => { const x = 120 + (i % 9) * 105 + (rnd(i) - 0.5) * 40, y = 1300 + Math.floor(i / 9) * 140 + rnd(i + 3) * 40;
      return <g key={i}><Person t={t} x={x} y={y} s={0.85} i={i + 5} pose="down" />{i % 3 === 0 && <Dizzy t={t + i} x={x - 60} y={y - 30} />}</g>; })}</Svg></Cam>
    <Meter t={t} p={72} /></>);
};
// en peligro crítico: el gorila solo, al atardecer
const g09: S = ({t, w}) => (<><Cam t={t} t0={L('g09').start} d={6} z0={1.0} z1={1.1} cy={1250}><Svg><Jungle t={t} dusk={1} />
  <Gorila t={t} x={540} y={1560} s={1.0} pose="sit" sad /></Svg></Cam>
  <Banner t={t} t0={WT('g09', 'peligro') - 0.1} big="EN PELIGRO CRÍTICO" y={330} col="#c1121f" /></>);
// cierre: ¿cuántos crees tú? números que giran
const g10: S = ({t, w}) => { const t0 = L('g10').start; const nums = ['10', '50', '100', '200', '500', '1000'];
  const k = Math.floor((t - t0) * 6) % nums.length;
  return (<AbsoluteFill><Svg><Jungle t={t} /><Gorila t={t} x={540} y={1650} s={0.9} pose="beat" /></Svg>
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
