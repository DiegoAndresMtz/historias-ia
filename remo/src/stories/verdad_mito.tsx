// «¿Verdad o mito?» — DATOS DE MIEDO como juego (27-dic). Guion en stories/verdad_mito/. Kit nuevo: src/pizarra.tsx (pizarra de colegio con tiza).
import React from 'react';
import {Meta, TL, ramp, ease, clamp} from '../kit';
import {Cam} from '../info';
import {Defs, Tablero, Tr, Txt, kw, Sello, Cuenta, Num, Borrador, Muerto, Dedo, Flecha, Vivo, Fantasma, Corazon, lat, Pulso, Sombra, lerp,
  TIZA, AMA, ROSA, CELE, ROJO, VERDE, NARA} from '../pizarra';
import p1 from '../data/verdad_mito_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const V: React.FC<{children: any; over?: any}> = ({children, over}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}><Defs /><Tablero />
  <g filter="url(#chalk)">{children}</g>{over}</svg>;
const C1 = L("v02").end + 0.12, C2 = L("v04").end + 0.12, C3 = L("v06").end + 0.12;   // cuentas 3-2-1
const ST = (sc: string) => L(sc).start - 0.4;                                          // cuándo empieza a verse la escena
const MX = 540, MY = 960, MS = 0.72;                                                     // el muerto en el ataúd

// encabezado del dato: número en círculo + afirmación escrita a mano (renglones)
const Claim: React.FC<{t: number; t0: number; n: number; lines: string[]; fs?: number; y?: number}> = ({t, t0, n, lines, fs = 74, y = 165}) => {
  let acc = 0;
  return (<g><Num n={n} k={ramp(t, t0 - 0.25, 0.3)} />
    {lines.map((s, i) => { const a = t0 + acc / 30; acc += s.length; return <Txt key={i} x={600} y={y + i * fs * 1.05} s={s} fs={fs} c={TIZA} k={kw(t, a, s.length, 30)} />; })}
</g>);
};

// cuadro 0 (y el final): ¿VERDAD O MITO? + el muerto con pelo y uñas larguísimas
const Cero: React.FC<{t: number; title?: 'vm' | 'cuantas'; w?: (tok: string) => number; extra?: any}> = ({t, title = 'vm', w, extra}) => (<V>{extra}
  <Muerto x={MX} y={MY + 70} s={0.8} hair={1} nails={1} t={t} />
  {title === 'vm' && <g transform="rotate(-3 540 250)">
    <Txt x={540} y={270} s="¿VERDAD O MITO?" fs={126} c={AMA} />
    <Tr d="M110 320 C380 300 700 330 980 300" c={AMA} w={8} />
  </g>}
  {title === 'vm' && <g>
    <Txt x={175} y={600} s="¿PELO?" fs={66} c={ROSA} /><Flecha x1={175} y1={630} x2={330} y2={780} c={ROSA} />
    <Txt x={905} y={1170} s="¿UÑAS?" fs={66} c={ROSA} /><Flecha x1={880} y1={1110} x2={640} y2={890} c={ROSA} />
  </g>}
  {title !== 'vm' && <g transform="rotate(-2 540 220)">
    <Txt x={540} y={235} s="¿CUÁNTAS ACERTASTE?" fs={94} c={AMA} k={ramp(t, w!('¿Cuántas') - 0.15, 0.35)} />
    {['0', '1', '2', '3'].map((d, i) => { const tk = w!(['cero,', 'una,', 'dos', 'tres.'][i]) - 0.1; const k = ramp(t, tk, 0.25); const x = 285 + i * 170;
      return <g key={i}><Tr d={`M${x - 62} 420 C${x - 62} 350 ${x + 62} 350 ${x + 62} 420 C${x + 62} 490 ${x - 60} 490 ${x - 64} 425`} k={k} c={[ROJO, NARA, CELE, VERDE][i]} w={9} />
        <Txt x={x} y={455} s={d} fs={100} c={[ROJO, NARA, CELE, VERDE][i]} k={k * 3} /></g>; })}
  </g>}
</V>);

const s01: S = ({t, w}) => <Cero t={t} extra={<>
  <g transform="rotate(8 890 470)"><Txt x={890} y={490} s="¡1 SEG!" fs={84} c={ROSA} k={kw(t, w('segundo') - 0.1, 7, 20)} /></g>
  <Tr d="M790 520 C850 545 940 545 990 515" k={ramp(t, w('segundo') + 0.15, 0.25)} c={ROSA} w={7} /></>} />;

// DATO 1: se borra el título, el ataúd se dibuja de nuevo con pelo corto… y el pelo y las uñas crecen
const s02: S = ({t, w}) => { const s0 = ST('v02'); const er = ramp(t, s0, 0.4); const kd = ramp(t, s0 + 0.35, 0.9);
  const g = ramp(t, w('creciendo') - 0.1, w('muerto') + 0.5 - w('creciendo'));
  return (<V over={<Borrador k={er} />}>
    <Muerto x={MX} y={MY + 120} s={MS} k={kd} hair={0.12 + 0.88 * g} nails={0.05 + 0.95 * g} t={t} />
    {t < s0 + 0.4 && <><Muerto x={MX} y={MY + 70} s={0.8} hair={1} nails={1} t={t} /><g transform="rotate(-3 540 250)"><Txt x={540} y={270} s="¿VERDAD O MITO?" fs={126} c={AMA} /></g></>}
    <Claim t={t} t0={w('el')} n={1} lines={['EL PELO Y LAS UÑAS', 'SIGUEN CRECIENDO', 'DESPUÉS DE MUERTO']} />
    {g > 0 && g < 1 && <Flecha x1={830} y1={880} x2={720} y2={780} k={ramp(t, w('creciendo'), 0.3)} c={ROSA} />}
    <Cuenta t={t} t0={C1} x={880} y={620} />
  </V>); };

// MITO: zoom a la mano del muerto → la punta del dedo: la piel se seca y se encoge
const s03: S = ({t, w}) => { const tm = w('Mito.'), tz = w('piel') - 0.35; const zin = ramp(t, tz, 0.3);
  const sk = ramp(t, w('seca') - 0.05, w('encoge') + 0.45 - w('seca'));
  if (t < tz + 0.3) return (<Cam t={t} t0={tz} d={0.3} z0={1} z1={3.2} cx={MX} cy={MY + 120 - 10}><V over={<rect width={1080} height={1920} fill="#2c4a3a" opacity={zin} />}>
    <Muerto x={MX} y={MY + 120} s={MS} hair={1} nails={1} t={t} />
    <Claim t={99} t0={0} n={1} lines={['EL PELO Y LAS UÑAS', 'SIGUEN CRECIENDO', 'DESPUÉS DE MUERTO']} />
    <Cuenta t={t} t0={C1} x={880} y={620} />
    <Sello t={t} t0={tm} kind="mito" x={540} y={760} />
  </V></Cam>);
  return (<V>
    <Dedo x={540} y={1010} s={1.1} skin={sk} k={ramp(t, tz + 0.3, 0.5)} />
    <Txt x={540} y={250} s="LA PIEL SE SECA" fs={92} c={ROSA} k={kw(t, w('seca') - 0.2, 15, 34)} />
    <Txt x={540} y={360} s="…Y SE ENCOGE" fs={92} c={ROSA} k={kw(t, w('encoge') - 0.2, 12, 34)} />
    <Flecha x1={250} y1={720} x2={400} y2={lerp(880, 960, sk)} k={ramp(t, w('encoge') - 0.1, 0.3)} c={ROSA} />
    <Flecha x1={830} y1={720} x2={680} y2={lerp(880, 960, sk)} k={ramp(t, w('encoge') - 0.05, 0.3)} c={ROSA} />
    <g transform="rotate(-8 900 560)"><Txt x={900} y={580} s="MITO" fs={80} c={ROJO} /></g>
    <Txt x={540} y={1395} s="la uña solo se ve más larga" fs={58} c={AMA} k={kw(t, w('encoge') + 0.3, 27, 40)} />
  </V>); };

// DATO 2: se borra todo; una persona viva sola en la pizarra
const VX = 540, VY = 1210;
const s04: S = ({t, w}) => { const s0 = ST('v04'); const er = ramp(t, s0, 0.4);
  return (<V over={<Borrador k={er} />}>
    {t < s0 + 0.4 && <Dedo x={540} y={1010} s={1.1} skin={1} />}
    <Claim t={t} t0={w('hoy') - 0.1} n={2} lines={['HOY HAY MÁS GENTE VIVA', 'QUE MUERTA EN', 'TODA LA HISTORIA']} fs={70} />
    <Vivo x={VX} y={VY} s={1.05} k={ramp(t, w('gente') - 0.1, 0.8)} t={t} />
    <Txt x={VX - 250} y={VY - 470} s="VIVOS" fs={64} c={CELE} k={kw(t, w('viva') - 0.05, 5, 20)} />
    <Txt x={VX + 260} y={VY - 470} s="¿MUERTOS?" fs={64} c={TIZA} k={kw(t, w('muerta') - 0.05, 9, 26)} />
    <Cuenta t={t} t0={C2} x={880} y={1020} />
  </V>); };

// MITO: detrás del vivo aparecen catorce muertos, uno por uno
const GH: [number, number, number][] = [
  [120, 960, 0.5], [960, 960, 0.5], [260, 935, 0.5], [820, 935, 0.5], [400, 915, 0.48], [680, 915, 0.48], [540, 900, 0.46],
  [170, 1110, 0.66], [910, 1110, 0.66], [330, 1075, 0.64], [750, 1075, 0.64],
  [230, 1260, 0.82], [850, 1260, 0.82], [540, 1050, 0.6]];
const ORD = [6, 4, 5, 2, 3, 0, 1, 13, 9, 10, 7, 8, 11, 12];
const s05: S = ({t, w}) => { const tm = w('Mito.'), a = w('Por') - 0.05, b = w('muertos.') + 0.1;
  const n = clamp((t - a) / (b - a)) * 14; const lookB = ramp(t, w('muertos.') + 0.35, 0.25);
  return (<V>
    <Claim t={99} t0={0} n={2} lines={['HOY HAY MÁS GENTE VIVA', 'QUE MUERTA EN', 'TODA LA HISTORIA']} fs={70} />
    <Cuenta t={t} t0={C2} x={880} y={1020} />
    {ORD.map((gi, j) => { const [x, y, s] = GH[gi]; return <Fantasma key={gi} x={x} y={y} s={s} k={clamp(n - j)} t={t} seed={gi} />; })}
    <Vivo x={VX} y={VY} s={1.05} t={t} look={-lookB} scared={lookB} />
    {n > 0 && <g transform="rotate(-6 860 560)"><Txt x={860} y={590} s={`×${Math.max(1, Math.ceil(n))}`} fs={130} c={ROSA} /></g>}
    <g opacity={1 - ramp(t, a + 0.2, 0.3)}><Sello t={t} t0={tm} kind="mito" x={540} y={720} s={0.9} /></g>
    {t > a + 0.2 && <g transform="rotate(-8 170 560)"><Txt x={170} y={580} s="MITO" fs={70} c={ROJO} /></g>}
  </V>); };

// DATO 3: una muchacha sola… y algo alto que se dibuja detrás
const PX = 400, PY = 1250;
const s06: S = ({t, w}) => { const s0 = ST('v06'); const er = ramp(t, s0, 0.4);
  const ks = ramp(t, w('morir') - 0.1, 1.6);
  return (<V over={<Borrador k={er} />}>
    {t < s0 + 0.4 && <><Vivo x={VX} y={VY} s={1.05} t={t} look={-1} scared={1} />
      {GH.map(([x, y, s], i) => <Fantasma key={i} x={x} y={y} s={s} t={t} seed={i} />)}</>}
    <Claim t={t} t0={w('te') - 0.15} n={3} lines={['TE PUEDES MORIR', 'DE UN SUSTO']} fs={92} y={185} />
    <Sombra x={720} y={1360} s={1.05} k={ks} />
    <Vivo x={PX} y={PY} s={1.0} k={ramp(t, w('tres:') - 0.1, 0.7)} t={t} shirt={VERDE} pants={CELE} hair={'#c98bff'} long />
    <Corazon x={PX} y={PY - 210} s={0.2} b={lat(t, 70)} k={ramp(t, w('tres:') + 0.4, 0.4)} />
    <Cuenta t={t} t0={C3} x={880} y={440} />
  </V>); };

// VERDAD: ¡BU! → el corazón se acelera con la adrenalina y la línea de pulso se enloquece
const BPM0 = 72, BPM1 = 190;
export const beatPhase = (t: number, a: number, b: number) => { if (t < a) return (t - a) * BPM0 / 60; const u = Math.min(t, b) - a, D = b - a;
  return u * BPM0 / 60 + 0.5 * (BPM1 - BPM0) / 60 * u * u / D + Math.max(0, t - b) * BPM1 / 60; };
const s07: S = ({t, w}) => { const tv = w('Verdad.'), tb = w('susto') - 0.05, tc = w('adrenalina') - 0.35, tr = w('ritmo'), te = L('v07').end + 0.3;
  if (t < tc) { const bu = ramp(t, tb, 0.12); const jump = t > tb ? Math.max(0, Math.sin(clamp((t - tb) / 0.35) * Math.PI)) * 60 : 0;
    return (<Cam t={t} t0={tb} d={0.12} z0={1} z1={1.06} cx={540} cy={1000} shake={t > tb && t < tb + 0.4 ? 0.7 : 0}><V>
      <Claim t={99} t0={0} n={3} lines={['TE PUEDES MORIR', 'DE UN SUSTO']} fs={92} y={185} />
      <Sombra x={720} y={1360} s={1.05} reach={bu} />
      <Vivo x={PX} y={PY - jump} s={1.0} t={t} shirt={VERDE} pants={CELE} hair={'#c98bff'} long look={0.6 * bu} scared={bu} />
      <Corazon x={PX} y={PY - jump - 210} s={0.2 + 0.08 * bu} b={lat(t, 70 + 80 * bu)} />
      {bu > 0 && <g transform={`rotate(-12 860 470)`}><Txt x={860} y={500} s="¡BU!" fs={170 * (1 + 0.3 * Math.max(0, 1 - (t - tb) / 0.15))} c={TIZA} /></g>}
      <Sello t={t} t0={tv} kind="verdad" x={330} y={480} s={0.62} />
    </V></Cam>); }
  const ph = beatPhase(t, tc, tr); const chaos = t > tr ? 1 : 0;
  const b = chaos ? 0.45 + 0.45 * Math.sin(t * 41) * Math.sin(t * 17.3) : lat(ph * 60, 60);
  const kp = clamp((t - tc) / (te - tc)), cf = (tr - tc) / (te - tc);
  return (<V>
    <g transform="rotate(-6 840 300)"><Txt x={840} y={320} s="VERDAD" fs={90} c={VERDE} /></g>
    <Txt x={330} y={330} s="ADRENALINA" fs={78} c={AMA} k={kw(t, tc + 0.15, 10, 30)} />
    {[[-1, 560], [1, 560], [-1, 1000], [1, 1000]].map(([sd, y], i) => <Flecha key={i} x1={540 + sd * 470} y1={y} x2={540 + sd * 250} y2={y + (y < 800 ? 120 : -60)} k={ramp(t, tc + 0.2 + i * 0.08, 0.3)} c={AMA} w={8} />)}
    <Corazon x={540} y={760} s={1.4} b={b} k={ramp(t, tc, 0.35)} />
    <Pulso x={90} y={1240} w={900} k={kp} chaos={cf} c={chaos ? ROJO : VERDE} />
    {chaos > 0 && <Txt x={540} y={1040} s="¡PIERDE EL RITMO!" fs={70} c={ROJO} k={kw(t, tr, 16, 40)} />}
  </V>); };

// ¿cuántas acertaste? → vuelve al cuadro 0
const s08: S = ({t, w}) => <Cero t={t} title="cuantas" w={w} />;

export const VERDAD_MITO: Record<number, Meta> = {
  1: {title: ['¿Verdad o mito?', ''], badge: '', audio: 'verdad_mito_p1.m4a', tl: TL1, grain: 0, vignette: 0.25, noEnd: true, noCut: true, endcard: ['', '', '', ''], capY: 1465,
    keys: ['verdad', 'mito', 'segundo', 'pelo', 'uñas', 'creciendo', 'muerto', 'piel', 'seca', 'encoge', 'viva', 'muerta', 'historia', 'persona', 'catorce', 'muertos',
      'morir', 'susto', 'adrenalina', 'corazón', 'ritmo', 'acertaste', 'cero', 'una', 'dos', 'tres'],
    scenes: {v01: s01, v02: s02, v03: s03, v04: s04, v05: s05, v06: s06, v07: s07, v08: s08}} as Meta,
};
