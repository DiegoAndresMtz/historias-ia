// «En este pueblo, en la novena siempre llega uno de más» — HISTORIA DE TERROR (15-dic). Guion en stories/novena/. Kit: src/pueblo.tsx (nuevo).
// Formato «En este pueblo…» (#inthistown). Susto nuevo: contar sombras (13 personas, 12 sombras), silencio, velas que se apagan solas, mecedora vacía.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Meta, TL, clamp, ramp} from '../kit';
import {Cam, Banner} from '../info';
import {FAMILY, ABUELA_X, ROW_Y, Chair, Pariente, Mecedora, Sala, Shadows, Pesebre, Calle, LuciaFace, CarmenFace, Retrato, BigNum, HeadCount} from '../pueblo';
import p1 from '../data/novena_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const lerp = (a: number, b: number, k: number) => a + (b - a) * clamp(k);
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>{children}</svg>;
const ALL = FAMILY.map((_, i) => i);
// zoom que además centra el punto (cx, cy) sin dejar bordes vacíos
const Focus: React.FC<{t: number; t0: number; d: number; z0?: number; z1: number; cx: number; cy: number; children: any}> = ({t, t0, d, z0 = 1, z1, cx, cy, children}) => {
  const m = clamp((t - t0) / d); const e = m * m * (3 - 2 * m); const z = z0 + (z1 - z0) * e;
  const px = clamp(540 + (cx - 540) * e, 540 / z, 1080 - 540 / z), py = clamp(960 + (cy - 960) * e, 960 / z, 1920 - 960 / z);
  return <div style={{position: 'absolute', inset: 0, transformOrigin: '0 0', transform: `translate(${540 - px * z}px,${960 - py * z}px) scale(${z})`}}>{children}</div>;
};
const NO_LUCIA = ALL.filter(i => i !== 1);
const XS = FAMILY.map(p => p.x);
const HEAD = (i: number) => ROW_Y - (FAMILY[i].kid ? 0.78 : 1) * 250;

// la sala con la familia: who = quiénes están; carmen = la abuela en la mecedora
const Room: React.FC<{t: number; light?: number; out?: number; who?: number[]; carmen?: boolean; rock?: number; sing?: boolean; scared?: boolean; shadows?: number[]; shA?: number;
  emptyMaraca?: boolean; children?: any}> = ({t, light = 1, out = 0, who = ALL, carmen = false, rock = 1, sing = true, scared = false, shadows, shA = 1, emptyMaraca = false, children}) => (
  <Sala t={t} light={light} out={out}>
    <Shadows t={t} who={shadows ?? who} out={out} a={shA * (1 - light * 0.55)} />
    {FAMILY.map((p, i) => <Chair key={'c' + i} x={p.x} y={ROW_Y} s={0.9} />)}
    {emptyMaraca && <g transform={`translate(${FAMILY[1].x},${ROW_Y - 84}) rotate(80)`}><ellipse cx={0} cy={-20} rx={13} ry={17} fill="#e63946" stroke="#1c120c" strokeWidth={3} /><rect x={-3} y={-6} width={6} height={18} fill="#8a5530" /></g>}
    {who.map(i => <Pariente key={i} t={t} p={FAMILY[i]} i={i} sing={sing} still={!sing} scared={scared} look={scared ? (FAMILY[i].x > FAMILY[1].x ? -1 : 1) : 0} />)}
    <Mecedora t={t} x={ABUELA_X} y={ROW_Y} s={0.95} rock={rock} carmen={carmen} />
    {children}
    <Pesebre t={t} out={out} />
  </Sala>);

// gancho: alguien entra por la puerta abierta
const n01: S = ({t}) => (<><Cam t={t} t0={0} d={4.5} z0={1.0} z1={1.25} cy={1150}><V><Calle t={t} who={1} k={ramp(t, -0.6, 3.6)} /></V></Cam>
  <Banner t={t} t0={-1} big="SIEMPRE LLEGA UNO DE MÁS" small="NO LO SALUDES" y={200} col="#7a3b12" /></>);
const n02: S = ({t, w}) => { const t0 = L('n02').start;
  return (<Cam t={t} t0={w('saluda') - 0.5} d={3} z0={1.0} z1={1.7} cx={225} cy={820}><V><Room t={t} rock={0} /></V></Cam>);
};
const n03: S = ({t}) => (<Cam t={t} t0={L('n03').start} d={4} z0={1.05} z1={1.12} cy={900}><V><rect width={1080} height={1920} fill="#d8c49c" /><LuciaFace t={t} f="proud" /></V></Cam>);
const n04: S = ({t, w}) => { const t0 = L('n04').start;
  return (<><V><Room t={t} rock={0}><HeadCount t={t} t0={t0 - 0.2} dt={0.09} xs={XS} y={ROW_Y - 280} /></Room></V><BigNum t={t} t0={w('doce') - 0.05} n="12" y={330} /></>);
};
const n05: S = ({t}) => (<Cam t={t} t0={L('n05').start} d={5} z0={1.0} z1={1.6} cx={300} cy={1150}><V><Room t={t} rock={0} /></V></Cam>);
// se apaga la luz: solo velitas; Lucía vuelve a contar (la mecedora ya no está vacía)
const n06: S = ({t, w}) => { const off = t > w('luz') - 0.05; const t1 = w('contar') + 0.1;
  return (<Cam t={t} t0={t1} d={4} z0={1.0} z1={1.05} cy={1100}><V><Room t={t} light={off ? 0 : 1} carmen={off} rock={0.4}>
    <HeadCount t={t} t0={t1} dt={0.32} xs={XS} y={ROW_Y - 280} /></Room></V></Cam>);
};
const n07: S = ({t}) => (<><V><rect width={1080} height={1920} fill="#d8c49c" /><LuciaFace t={t} f="shock" light={0} /></V><BigNum t={t} t0={L('n07').start} n="13" y={260} col="#ff9a3c" /></>);
// paneo por las caras: todos cantan, todos son de la familia
const n08: S = ({t}) => { const t0 = L('n08').start; const k = (t - t0) / 4.0; const cx = lerp(100, 960, k);
  return (<div style={{position: 'absolute', inset: 0, transformOrigin: `${cx}px 1000px`, transform: `translate(${540 - cx}px,0) scale(2.6)`}}><V><Room t={t} light={0} carmen rock={0.4} /></V></div>);
};
// las sombras en la pared
const n09: S = ({t, w}) => { const t1 = w('Contó');
  return (<Cam t={t} t0={L('n09').start + 0.5} d={3} z0={1.0} z1={1.25} cy={600}><V><Room t={t} light={0} carmen rock={0.4} shA={1.4}>
    <HeadCount t={t} t0={t1} dt={0.11} xs={XS.map(x => 540 + (x - 540) * 0.97)} y={460} col="#fff" /></Room></V></Cam>);
};
const n10: S = ({t, w}) => (<><Cam t={t} t0={L('n10').start} d={1.5} z0={1.25} z1={1.3} cy={600}><V><Room t={t} light={0} carmen rock={0.4} shA={1.4}>
  <ellipse cx={540 + (ABUELA_X - 540) * 0.97 - 20} cy={700} rx={90} ry={300} fill="#ffcf4a" fillOpacity={0.08} stroke="#ffcf4a" strokeWidth={9} strokeDasharray="22 14" opacity={ramp(t, w('Doce') + 0.4, 0.4)} />
  </Room></V></Cam><BigNum t={t} t0={w('Doce') - 0.05} n="12" y={1180} col="#fff" s={0.8} /></>);
const n11: S = ({t, w}) => (<Focus t={t} t0={L('n11').start} d={3.5} z1={2.3} cx={ABUELA_X} cy={980}><V><Room t={t} light={0} carmen rock={1} shA={1.4} /></V></Focus>);
const n12: S = ({t}) => (<Cam t={t} t0={L('n12').start} d={3.4} z0={1.0} z1={1.15} cy={820}><V><Retrato t={t} /></V></Cam>);
const n13: S = ({t, w}) => (<Cam t={t} t0={L('n13').start} d={6} z0={1.0} z1={1.12} cy={900}><V><rect width={1080} height={1920} fill="#3a2414" />
  <rect width={1080} height={1920} fill="#ffb347" opacity={0.15 + 0.03 * Math.sin(t * 17)} /><CarmenFace t={t} look={ramp(t, w('Lucía') - 0.6, 0.8)} /></V></Cam>);
const n14: S = ({t}) => (<V><rect width={1080} height={1920} fill="#3a2414" /><LuciaFace t={t} f="happy" wave={1} light={0.4} /></V>);
// todos se callan y la miran; las velas se apagan solas
const n15: S = ({t, w}) => { const out = ramp(t, w('solas') - 0.1, 0.35);
  return (<><Cam t={t} t0={L('n15').start} d={2} z0={1.0} z1={1.35} cx={400} cy={1050}><V><Room t={t} light={0} out={out} carmen sing={false} scared rock={0} /></V></Cam>
    <AbsoluteFill style={{background: '#000', opacity: out * 0.97}} /></>);
};
// vuelve la luz: la mecedora sola y la silla de Lucía vacía
const n16: S = ({t, w}) => { const back = ramp(t, L('n16').start + 0.1, 0.25); const toChair = t > w('silla') - 0.3;
  return (<><Focus t={t} t0={toChair ? w('silla') - 0.3 : L('n16').start + 0.3} d={toChair ? 0.01 : 2} z0={toChair ? 2.6 : 1.2} z1={toChair ? 2.6 : 2.3}
    cx={toChair ? FAMILY[1].x : ABUELA_X} cy={toChair ? 1060 : 980}><V><Room t={t} light={1} who={NO_LUCIA} carmen={false} rock={1} sing={false} scared emptyMaraca /></V></Focus>
    <AbsoluteFill style={{background: '#000', opacity: 1 - back}} /></>);
};
const n17: S = ({t, w}) => (<><Cam t={t} t0={L('n17').start} d={3} z0={1.0} z1={1.2} cy={700}><V><Room t={t} light={0} who={NO_LUCIA} rock={0} sing={false} scared shA={1.5}>
  <HeadCount t={t} t0={w('sombras') - 0.1} dt={0.12} xs={NO_LUCIA.map(i => 540 + (FAMILY[i].x - 540) * 0.97)} y={460} col="#fff" /></Room></V></Cam>
  <BigNum t={t} t0={w('once') - 0.05} n="11" y={1150} col="#ff9a3c" s={0.9} /></>);
// al año siguiente: entran dos
const n18: S = ({t}) => (<><Cam t={t} t0={L('n18').start} d={5.5} z0={1.0} z1={1.3} cy={1150}><V><Calle t={t} who={2} k={ramp(t, L('n18').start + 0.8, 4.2)} /></V></Cam>
  <Banner t={t} t0={L('n18').start + 0.2} big="AL AÑO SIGUIENTE" y={200} col="#7a3b12" /></>);
const n19: S = ({t, w}) => { const t0 = L('n19').start;
  return (<AbsoluteFill><V><Calle t={t} who={2} k={1} /></V><AbsoluteFill style={{background: 'rgba(0,0,0,.55)'}} />
    <Banner t={t} t0={t0} big="¿LA HABRÍAS SALUDADO?" y={300} col="#7a3b12" />
    <div style={{position: 'absolute', top: 640, width: 1080, display: 'flex', justifyContent: 'center', gap: 60}}>
      {['SÍ', 'NO'].map((x, i) => { const a = ramp(t, w(i ? 'no' : 'sí') - 0.2, 0.3);
        return <div key={x} style={{width: 300, height: 200, borderRadius: 40, background: i ? '#2f6b3f' : '#c0262d', border: '9px solid #1c120c', boxShadow: '0 14px 0 #1c120c',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Montserrat', fontWeight: 900, fontSize: 110, color: '#fff', opacity: a, transform: `scale(${0.7 + 0.3 * a})`}}>{x}</div>; })}
    </div>
    <div style={{position: 'absolute', top: 960, width: 1080, textAlign: 'center', fontFamily: 'Montserrat', fontWeight: 900, fontSize: 64, color: '#fff',
      WebkitTextStroke: '9px #1c120c', paintOrder: 'stroke fill', opacity: ramp(t, w('Comenta') - 0.1, 0.3)}}>COMENTA 👇 Y SÍGUEME</div>
  </AbsoluteFill>);
};

export const NOVENA: Record<number, Meta> = {
  1: {title: ['En este pueblo, en la novena siempre llega uno de más', ''], badge: '', audio: 'novena_p1.m4a', tl: TL1, grain: 0.1, vignette: 0.55, noEnd: true, capY: 1400,
    endcard: ['', '', '', ''],
    keys: ['pueblo', 'novena', 'puerta', 'abierta', 'saluda', 'lucía', 'ocho', 'contar', 'doce', 'trece', 'velitas', 'sombra', 'sombras', 'mecedora', 'abuela', 'carmen',
      'marzo', 'natilla', 'abuelita', 'solas', 'sola', 'vacía', 'once', 'dos', 'años', 'comenta'],
    scenes: {n01, n02, n03, n04, n05, n06, n07, n08, n09, n10, n11, n12, n13, n14, n15, n16, n17, n18, n19}} as Meta,
};
