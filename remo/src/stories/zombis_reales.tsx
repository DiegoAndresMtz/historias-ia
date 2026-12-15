// «Los zombis existen» — DATOS DE MIEDO (17-dic). Guion en stories/zombis_reales/. Kit nuevo: src/zombis.tsx.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Meta, TL, clamp, ramp, ease} from '../kit';
import {Cam, Banner} from '../info';
import {Rank, Tag} from '../deep';
import {Wood, SnailFace, SnailSide, LeafPerch, BirdHead, Roach, Wasp, Burrow, Larva, Mouse, CatFace, HeadBrain, Crowd47, FearBar} from '../zombis';
import p1 from '../data/zombis_reales_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const lerp = (a: number, b: number, k: number) => a + (b - a) * clamp(k);
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>{children}</svg>;

const z01: S = ({t, w}) => { const c = w('último') - 0.15;
  if (t < c) return (<><Cam t={t} t0={0} d={1.8} z0={1.18} z1={1.04} cy={1250}><V><Wood t={t} /><SnailFace t={t} x={540} y={1380} s={1.22} /></V></Cam>
    <Banner t={t} t0={-1} big="LOS ZOMBIS" small="EXISTEN DE VERDAD" y={200} col="#2f8f3a" fs={128} /></>);
  return (<><AbsoluteFill style={{background: 'radial-gradient(circle at 50% 60%, #1c2c4a, #070b16 75%)'}} /><Cam t={t} t0={c} d={2.8} z0={1.0} z1={1.18} cy={1050}><V><HeadBrain t={t} x={520} y={1260} s={1.35} k={ramp(t, w('puede') - 0.1, 0.9)} /></V></Cam>
    <Banner t={t} t0={w('puede') - 0.1} big="¿EN TU CABEZA?" y={230} col="#c1121f" fs={92} /></>); };

// #3 el caracol: gusano en los ojos que laten → pájaro en picada
const z02: S = ({t, w}) => { const bd = w('pájaro') - 0.25, hit = w('coma') - 0.05; const dn = ease((t - bd) / (hit - bd)), up = ease((t - hit - 0.15) / 0.5); const zo = ramp(t, w('gusano') - 0.5, 0.4) * (1 - ramp(t, w('para') - 0.2, 0.4));
  return (<><Cam t={t} t0={L('z02').start} d={5.5} z0={1.0} z1={1.07} cy={1350} shake={t > hit && t < hit + 0.25 ? 1 : 0}>
    <div style={{position: 'absolute', inset: 0, transformOrigin: '770px 1180px', transform: `scale(${1 + 0.75 * zo})`}}><V><Wood t={t} floor={1640} /><LeafPerch t={t} />
      <SnailSide t={t} x={500} y={1460} s={1.0} rot={-8} eaten={t > hit} />
      {t > bd && <BirdHead x={lerp(900, 800, dn) + 40 * up} y={lerp(-260, 985, dn) - 1500 * up} s={1.0} open={t < hit ? 0.9 : 0.1} rot={8} />}
      {t > hit && <g transform={`translate(${800 + 40 * up},${1130 - 1500 * up}) rotate(60)`}><rect x={-30} y={-90} width={60} height={170} rx={30} fill="#2fa84f" stroke="#12100f" strokeWidth={8} /><path d="M-30 -40 h60 M-30 10 h60" stroke="#e8f5b8" strokeWidth={18} /></g>}</V></div></Cam>
    <Rank t={t} t0={w('Tres') - 0.1} n={3} col="#ffd23f" />
    <Tag t={t} t0={w('gusano') - 0.1} x={705} y={190} txt="CARACOL ZOMBI" bg="#ffd23f" col="#05080f" fs={58} />
    <Tag t={t} t0={w('latir') - 0.1} x={705} y={310} txt="60–80 LATIDOS / MIN" fs={48} /></>); };

// #2 la avispa: pica en la cabeza → se la lleva de la antena → la cría se la come viva
const z03: S = ({t, w}) => { const st = w('inyecta') - 0.1, ve = w('veneno'), ld = w('lleva') - 0.4, br = w('cría') - 0.25;
  if (t < ld) { const inn = ease((t - L('z03').start + 0.3) / (st - L('z03').start + 0.2)); const sk = ramp(t, st - 0.1, 0.35) * (1 - ramp(t, ve + 1.0, 0.35)); const z = ramp(t, ve + 0.15, 0.2);
    return (<><Cam t={t} t0={st} d={2.6} z0={1.0} z1={1.2} cx={640} cy={1400} shake={t > ve - 0.05 && t < ve + 0.2 ? 0.7 : 0}><V><Wood t={t} col={['#1a0f2a', '#3a2352']} floor={1500} />
      <Roach t={t} x={400} y={1640} s={1.35} z={z} walk={t < st ? 18 : 0} />
      <Wasp t={t} x={lerp(1250, 575, inn)} y={lerp(760, 1215, inn) + Math.sin(t * 5) * 10 * (1 - sk)} s={1.12} sting={sk} fly={1} rot={sk * 22} />
      {t > ve - 0.05 && t < ve + 0.6 && [...Array(8)].map((_, i) => { const a = i / 8 * 6.28, k = (t - ve + 0.05) / 0.6; return <path key={i} d={`M${690 + Math.cos(a) * 80} ${1540 + Math.sin(a) * 80} l${Math.cos(a) * 110 * k} ${Math.sin(a) * 110 * k}`} stroke="#8dff5a" strokeWidth={14 * (1 - k)} strokeLinecap="round" />; })}</V></Cam>
      <Rank t={t} t0={w('Dos') - 0.1} n={2} col="#8dff5a" />
      <Tag t={t} t0={w('avispa') - 0.1} x={705} y={190} txt="AVISPA ESMERALDA" bg="#1cc49b" col="#05080f" fs={50} />
      <Tag t={t} t0={w('cerebro') - 0.1} x={705} y={300} txt="VENENO AL CEREBRO" bg="#c1121f" fs={50} /></>); }
  if (t < br) { const k = (t - ld) / (br - ld); const x = lerp(0, 180, k); return (<><Cam t={t} t0={ld} d={1.8} z0={1.06} z1={1.0} cy={1400}><V><Wood t={t} col={['#1a0f2a', '#3a2352']} floor={1500} />
      <ellipse cx={1010} cy={1630} rx={130} ry={60} fill="#050302" /><path d="M870 1640 Q900 1540 1010 1540 Q1120 1540 1150 1640" stroke="#5a3a22" strokeWidth={26} fill="none" />
      <Roach t={t} x={280 + x} y={1650} s={1.0} z={1} walk={9} /><Wasp t={t} x={790 + x} y={1590} s={0.82} fly={0} walk={12} face={1} /></V></Cam>
      <Rank t={t} t0={0} n={2} col="#8dff5a" /><Tag t={t} t0={w('antena') - 0.25} x={705} y={190} txt="COMO CON CORREA" bg="#1cc49b" col="#05080f" fs={50} /></>); }
  return (<><Cam t={t} t0={br} d={1.8} z0={1.0} z1={1.18} cx={560} cy={1300}><V><Burrow t={t} k={1}><Roach t={t} x={430} y={1480} s={1.25} z={1} /><Larva t={t} x={560} y={1290} s={1.3} /></Burrow></V></Cam>
    <Rank t={t} t0={0} n={2} col="#8dff5a" /><Tag t={t} t0={w('viva') - 0.15} x={705} y={190} txt="SE LA COME VIVA" bg="#c1121f" fs={56} /></>); };

// #1 el parásito del gato: el ratón pierde el miedo y camina hacia él
const z04: S = ({t, w}) => { const mi = w('miedo') - 0.35, go = L('z04').words[11][1] - 0.1, sn = L('z05').start - 0.8; const v = lerp(100, 0, ease((t - mi) / 0.6)); const k = ease((t - go) / (sn - go));
  return (<><Cam t={t} t0={L('z04').start} d={5} z0={1.0} z1={1.1} cx={700} cy={1300} shake={t > sn ? 0.6 : 0}><V><rect width={1080} height={1920} fill="#2b2036" /><path d="M0 1560 L1080 1560 L1080 1920 L0 1920 Z" fill="#5a3f2e" /><path d="M0 1560 H1080 M0 1680 H1080 M240 1560 V1680 M760 1560 V1680 M480 1680 V1920" stroke="#3a281c" strokeWidth={9} />
    {[...Array(9)].map((_, i) => <path key={i} d={`M${i * 135 - 20} 400 V1560`} stroke="#352843" strokeWidth={34} />)}<rect x={0} y={1520} width={1080} height={46} fill="#1d1526" />
    <path d="M640 1920 Q560 1500 720 1330 L1080 1330 L1080 1920 Z" fill="#e08a3c" stroke="#12100f" strokeWidth={12} /><path d="M700 1500 l90 20 M680 1620 l100 10" stroke="#a85a1c" strokeWidth={26} strokeLinecap="round" />
    <CatFace t={t} x={800} y={1190} s={0.84} pupil={0.1 + 0.9 * k} open={t > sn - 0.25 ? ramp(t, sn - 0.25, 0.25) : 0} tilt={-6 + 4 * k} />
    <Mouse t={t} x={lerp(230, 520, k)} y={1800} s={0.95} calm={t > mi + 0.4 ? 1 : 0} walk={t > go && t < sn ? 14 : 0} />
    {t > go && [0, 1, 2].map(i => { const q = ((t * 0.9 + i * 0.33) % 1); return <path key={i} transform={`translate(${lerp(330, 620, k) + i * 34},${1560 - q * 150}) scale(${0.9 - q * 0.4})`} d="M0 20 Q-44 -14 -22 -36 Q-4 -46 0 -22 Q4 -46 22 -36 Q44 -14 0 20 Z" fill="#ff5d7a" stroke="#12100f" strokeWidth={6} opacity={1 - q} />; })}</V></Cam>
    <Rank t={t} t0={w('Uno') - 0.1} n={1} col="#ff6b6b" />
    <Tag t={t} t0={w('parásito') - 0.1} x={660} y={190} txt="TOXOPLASMA" bg="#ff6b6b" col="#05080f" fs={72} />
    {t > mi - 0.4 && <FearBar v={v} y={380} a={ramp(t, mi - 0.4, 0.25)} />}</>); };

// Colombia: casi la mitad de la gente
const z05: S = ({t, w}) => { const k = (t - w('rastro') + 0.2) / 1.4; return (<><AbsoluteFill style={{background: 'linear-gradient(#ffcd00 0 22%, #003893 22% 31%, #ce1126 31% 40%, #16202e 40%)'}} /><AbsoluteFill style={{background: 'linear-gradient(rgba(8,12,20,.5), rgba(8,12,20,.82) 45%)'}} />
  <Cam t={t} t0={L('z05').start} d={5} z0={1.0} z1={1.05} cy={1400}><V><Crowd47 t={t} k={k} /></V></Cam>
  <Banner t={t} t0={w('Colombia') - 0.1} big="COLOMBIA" y={170} col="#ce1126" fs={84} />
  <Tag t={t} t0={w('casi') - 0.15} x={540} y={330} txt="47 %" col="#8dff5a" fs={230} />
  <Tag t={t} t0={w('mitad') + 0.1} x={540} y={930} txt="En personas casi nunca da síntomas" fs={44} /></>); };

// remate: el gato te mira
const z06: S = ({t, w}) => { const k = ramp(t, w('gatos') - 0.4, 0.7); return (<><AbsoluteFill style={{background: 'radial-gradient(circle at 50% 62%, #3b2a52, #0d0816 78%)'}} /><Cam t={t} t0={L('z06').start - 0.4} d={3.6} z0={1.0} z1={1.22} cy={1230}><V>
    <path d="M120 1920 Q140 1500 540 1480 Q940 1500 960 1920 Z" fill="#e08a3c" stroke="#12100f" strokeWidth={14} /><CatFace t={t} x={540} y={1290} s={1.28} pupil={0.1 + 0.9 * k} spiral={k * 0.9} tilt={Math.sin(t * 1.2) * 3} /></V></Cam>
    <Banner t={t} t0={w('gustan') - 0.1} big="¿TE GUSTAN LOS GATOS?" small="COMENTA SÍ O NO" y={230} col="#c1121f" fs={66} /></>); };

export const ZOMBIS_REALES: Record<number, Meta> = {
  1: {title: ['Los zombis existen', ''], badge: '', audio: 'zombis_reales_p1.m4a', tl: TL1, grain: 0.06, vignette: 0.4, noEnd: true, capY: 660,
    endcard: ['', '', '', ''],
    keys: ['zombis', 'existen', 'último', 'cabeza', 'tres', 'caracol', 'gusano', 'ojos', 'latir', 'pájaro', 'dos', 'avispa', 'veneno', 'cerebro', 'cucaracha', 'antena', 'viva', 'uno',
      'parásito', 'gato', 'miedo', 'ratón', 'directo', 'colombia', 'mitad', 'gustan', 'gatos'],
    scenes: {z01, z02, z03, z04, z05, z06}} as Meta,
};
