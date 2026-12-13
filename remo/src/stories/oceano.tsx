// «5 datos del océano que no te van a dejar dormir» — DATOS DE MIEDO (15-dic). Guion en stories/oceano/. Kit: src/deep.tsx (nuevo).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Meta, TL, clamp, ramp, ease} from '../kit';
import {Cam, Banner} from '../info';
import {Water, Rank, Tag, Boat, SeaMap, Trench, GShark, GiantEye, Ball, Tentacles, Viewfinder, BabySquid, Swarm, NightSurface} from '../deep';
import p1 from '../data/oceano_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const lerp = (a: number, b: number, k: number) => a + (b - a) * clamp(k);
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>{children}</svg>;

// gancho: bajamos al agua oscura; algo enorme pasa por debajo
const o01: S = ({t, w}) => { const d = ramp(t, 0.3, 5.0);
  return (<><Cam t={t} t0={0} d={6} z0={1.0} z1={1.12} cy={900}><V><Water t={t} depth={d} rays={1 - d} />
    <g opacity={0.85 * ramp(t, 3.2, 1)}><g style={{filter: 'brightness(0.15)'}}><GShark t={t} x={lerp(1500, -500, (t - 3.2) / 3)} y={1250} s={1.6} flip /></g></g></V></Cam>
    <Banner t={t} t0={0.3} big="5 DATOS" small="DEL OCÉANO QUE NO TE DEJAN DORMIR" y={260} col="#0b6e83" />
    <Tag t={t} t0={w('noches') - 0.15} x={540} y={760} txt="EL #1 PASA CADA NOCHE" col="#3ff2e1" fs={58} /></>);
};
// #5 solo una cuarta parte del fondo está mapeada
const o02: S = ({t, w}) => { const t0 = L('o02').start; const rev = ramp(t, w('mapeada') - 0.3, 1.6); const sweep = ((t - t0) * 0.5) % 1;
  return (<><V><rect width={1080} height={470} fill="#8fd0ef" /><Water t={t} depth={0.55} rays={0.3} />
    <rect width={1080} height={470} fill="#8fd0ef" /><path d={`M0 470 ${[...Array(19)].map((_, i) => `Q${i * 60 + 30} ${462 + Math.sin(t * 2 + i) * 6} ${i * 60 + 60} 470`).join(' ')}`} stroke="#fff" strokeWidth={5} fill="none" />
    <path d={`M540 520 L${200 + sweep * 680} 760 L${330 + sweep * 680} 760 Z`} fill="#3ff2e1" opacity={0.18} />
    {[0, 1, 2].map(k => { const ph = ((t - t0) * 0.7 + k / 3) % 1; return <ellipse key={k} cx={540} cy={520 + ph * 240} rx={60 + ph * 320} ry={18 + ph * 60} fill="none" stroke="#3ff2e1" strokeWidth={4} opacity={(1 - ph) * 0.6} />; })}
    <Boat t={t} x={540} y={410} s={0.9} />
    <g transform="translate(0,-140)"><SeaMap t={t} t0={t0} reveal={rev} /></g></V>
    <Rank t={t} t0={t0} n={5} />
    <Tag t={t} t0={w('cuarta') - 0.1} x={540} y={560} txt="SOLO ~27% MAPEADO" bg="#3ff2e1" col="#05080f" fs={52} />
    <Tag t={t} t0={w('oscuridad') - 0.1} x={540} y={1360} txt="EL RESTO: NADIE LO HA VISTO" col="#ff6b6b" fs={50} /></>);
};
// #4 la fosa más honda: presión x1000 y el Everest adentro
const o03: S = ({t, w}) => { const t0 = L('o03').start; const k = ramp(t, t0 + 0.6, w('kilómetros') - t0);
  return (<><V><Trench t={t} k={k} everest={ramp(t, w('Everest') - 0.2, 0.9)} press={ramp(t, w('presión') - 0.1, 0.4) * (1 - ramp(t, w('Everest') - 0.3, 0.4))} /></V>
    <Rank t={t} t0={t0} n={4} />
    <Tag t={t} t0={w('once') - 0.1} x={250} y={690} txt="10.935 m" bg="#ffd23f" col="#05080f" fs={60} />
    <Tag t={t} t0={w('mil') - 0.1} x={250} y={800} txt="PRESIÓN x1.000" col="#ff6b6b" fs={54} /></>);
};
// #3 tiburón de Groenlandia: ~400 años
const o04: S = ({t, w}) => { const t0 = L('o04').start; 
  return (<><Cam t={t} t0={t0} d={10} z0={1.0} z1={1.08} cy={900}><V><Water t={t} depth={0.8} rays={0.2} />
    <path d={`M0 0 L1080 0 L1080 120 ${[...Array(12)].map((_, i) => `L${1080 - i * 90 - 45} ${150 + (i % 2) * 50} L${1080 - i * 90 - 90} 120`).join(' ')} Z`} fill="#dff3ff" opacity={0.9} />
    <GShark t={t} x={lerp(1400, 300, (t - t0) / 10)} y={900} s={1.1} flip /></V></Cam>
    <Rank t={t} t0={t0} n={3} />
    <Tag t={t} t0={w('cuatrocientos') - 0.1} x={540} y={520} txt="≈ 400 AÑOS" bg="#ffd23f" col="#05080f" fs={78} />
    <Tag t={t} t0={w('nadaba') - 0.2} x={540} y={1110} txt="🦈 YA NADABA ANTES DE 1744" col="#3ff2e1" fs={50} />
    <Tag t={t} t0={w('Colombia') - 0.1} x={540} y={1200} txt="🇨🇴 1810: NACE COLOMBIA" col="#ffd23f" fs={50} />
    <Tag t={t} t0={w('país') - 0.1} x={540} y={1290} txt="ESTUDIO CIENTÍFICO DE 2016" col="#fff" fs={50} /></>);
};
// #2 el ojo más grande del reino animal + grabado vivo en 2025
const o05: S = ({t, w}) => { const t0 = L('o05').start; const open = ramp(t, w('ojos') - 0.1, 0.6); const rec = ramp(t, w('veinticinco') - 0.6, 0.4);
  const ball = ramp(t, w('balón') - 0.2, 0.4);
  return (<><AbsoluteFill style={{opacity: 1 - rec}}><Cam t={t} t0={w('ojos') - 0.1} d={4} z0={1.15} z1={1.0} cy={800}><V><Water t={t} depth={1} rays={0} />
    <Tentacles t={t} y={1150} a={ramp(t, w('ojos'), 1)} />
    <GiantEye t={t} x={lerp(540, 420, ball)} y={760} s={lerp(1.15, 0.95, ball)} open={open} />
    {ball > 0 && <g opacity={ball}><Ball x={880} y={1080} r={190 * 0.95 * 22 / 27} /></g>}</V></Cam>
    <Tag t={t} t0={w('balón') - 0.1} x={540} y={1320} txt="OJO 27 cm  ·  BALÓN 22 cm" col="#ffd23f" fs={48} /></AbsoluteFill>
    {rec > 0 && <AbsoluteFill style={{opacity: rec}}><V><Water t={t} depth={0.9} rays={0} /><g transform="translate(0,140)"><BabySquid t={t} x={540} y={760} s={1.2} /><Viewfinder t={t} /></g></V>
      <Tag t={t} t0={w('primera') - 0.1} x={540} y={1240} txt="PRIMERA VEZ GRABADO VIVO" bg="#ff3b30" col="#fff" fs={48} /></AbsoluteFill>}
    <Rank t={t} t0={t0} n={2} /></>);
};
// #1 cada noche: miles de millones suben
const o06: S = ({t, w}) => { const t0 = L('o06').start; const k = ramp(t, w('criaturas') - 1.0, 4.5);
  return (<><V><NightSurface t={t} /><Swarm t={t} k={k} /><Boat t={t} x={760} y={230} s={0.55} light /></V>
    <Rank t={t} t0={t0} n={1} col="#ff6b6b" />
    <Tag t={t} t0={w('miles') - 0.1} x={540} y={1260} txt="MILES DE MILLONES" col="#3ff2e1" fs={66} /></>);
};
const o07: S = ({t, w}) => { const t0 = L('o07').start; const k = 1 - ramp(t, t0 + 0.2, 3.2); const dawn = ramp(t, t0 + 1.5, 0.3) * (1 - ramp(t, w('duermes') - 0.6, 0.3));
  const sleep = t > w('duermes') - 0.6;
  return (<><V><NightSurface t={t} dawn={dawn} /><Swarm t={t} k={sleep ? 1 : k} />
    {sleep && <g transform="translate(540,212)">
      <rect x={-200} y={-30} width={400} height={60} rx={14} fill="#7a4a2a" stroke="#05080f" strokeWidth={7} />
      <rect x={-190} y={-62} width={380} height={44} rx={20} fill="#f4f1ea" stroke="#05080f" strokeWidth={6} />
      <path d="M-100 -62 Q60 -110 190 -62 L190 -24 L-100 -24 Z" fill="#5aa0ff" stroke="#05080f" strokeWidth={6} />
      <circle cx={-140} cy={-80} r={40} fill="#e0ac69" stroke="#05080f" strokeWidth={6} /><path d="M-160 -84 q10 6 20 0" stroke="#05080f" strokeWidth={5} fill="none" />
      {[0, 1, 2].map(z => { const ph = (t * 0.7 + z / 3) % 1; return <text key={z} x={-110 + ph * 90} y={-130 - ph * 90} fontFamily="Montserrat" fontWeight={900} fontSize={34 + ph * 20} fill="#fff" opacity={1 - ph}>z</text>; })}
    </g>}</V>
    <Tag t={t} t0={w('migración') - 0.1} x={540} y={1260} txt="LA MIGRACIÓN MÁS GRANDE DEL PLANETA" col="#ffd23f" fs={44} /></>);
};
const o08: S = ({t, w}) => { const t0 = L('o08').start; const icons = ['🗺️', '🏔️', '🦈', '👁️', '✨'];
  return (<AbsoluteFill><V><Water t={t} depth={0.9} rays={0} /><Swarm t={t} k={0.5} n={120} /></V>
    <Banner t={t} t0={t0} big="¿CUÁL TE DIO MÁS MIEDO?" y={230} col="#0b6e83" />
    <div style={{position: 'absolute', top: 520, width: 1080, display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 26}}>
      {[5, 4, 3, 2, 1].map((n, i) => { const a = ramp(t, t0 + 0.3 + i * 0.15, 0.3);
        return <div key={n} style={{width: 280, height: 250, borderRadius: 32, background: 'rgba(5,8,15,.85)', border: `7px solid ${n === 1 ? '#ff6b6b' : '#3ff2e1'}`,
          opacity: a, transform: `scale(${0.7 + 0.3 * a})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{fontSize: 100}}>{icons[i]}</div>
          <div style={{fontFamily: 'Montserrat', fontWeight: 900, fontSize: 64, color: n === 1 ? '#ff6b6b' : '#3ff2e1'}}>#{n}</div></div>; })}
    </div>
    <div style={{position: 'absolute', top: 1170, width: 1080, textAlign: 'center', fontFamily: 'Montserrat', fontWeight: 900, fontSize: 64, color: '#fff',
      WebkitTextStroke: '9px #05080f', paintOrder: 'stroke fill', opacity: ramp(t, w('Comenta') - 0.1, 0.3)}}>COMENTA EL NÚMERO 👇</div>
  </AbsoluteFill>);
};

export const OCEANO: Record<number, Meta> = {
  1: {title: ['5 datos del océano que no te van a dejar dormir', ''], badge: '', audio: 'oceano_p1.m4a', tl: TL1, grain: 0.08, vignette: 0.45, noEnd: true, capY: 1500,
    endcard: ['', '', '', ''],
    keys: ['cinco', 'cuatro', 'tres', 'dos', 'uno', 'noches', 'cuarta', 'oscuridad', 'once', 'kilómetros', 'mil', 'everest', 'tiburón', 'cuatrocientos',
      'colombia', 'calamar', 'colosal', 'ojos', 'balón', 'vivo', 'miles', 'millones', 'criaturas', 'superficie', 'amanecer', 'migración', 'duermes', 'comenta', 'número'],
    scenes: {o01, o02, o03, o04, o05, o06, o07, o08}} as Meta,
};
