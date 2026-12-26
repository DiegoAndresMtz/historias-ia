// «Las reseñas de la finca» — TERROR CORTO (27-dic). Guion en stories/resenas_finca/. Kit nuevo: src/resenas.tsx.
// Formato: reseñas de la app de alquiler (inventada, «VERANEO»), una por año con estrellas que bajan; el cuadro 0 y el final son la misma imagen (bucle).
import React from 'react';
import {Meta, TL, ramp, ease, wordTime} from '../kit';
import {Cam, Banner} from '../info';
import {Finca, Phone, Manos, AppScreen, Card, Notif, Reflejo, Review, Drop, cardH, lerp, INK, CORAL, TURQ, FAROL} from '../resenas';
import p1 from '../data/resenas_finca_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const W = (sc: string, tok: string) => wordTime(TL1, sc, tok);
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>{children}</svg>;

// las reseñas (inventadas)
const R22: Review = {year: 'Enero de 2022', stars: 5, name: 'Patricia M.', who: 'patricia', text: ['«La piscina es hermosa.', 'Volveremos.»'], photo: 'dia'};
const R23: Review = {year: 'Enero de 2023', stars: 4, name: 'Don Fabio', who: 'fabio', text: ['«De noche alguien nada en', 'la piscina. No es de los', 'nuestros.»']};
const R24: Review = {year: 'Enero de 2024', stars: 2, name: 'Liliana P.', who: 'liliana', text: ['«Que los niños no se metan', 'después de las doce.»']};
const R25: Review = {year: 'Enero de 2025', stars: 1, name: 'Familia Ortiz', who: 'ortiz', text: ['«Éramos seis. Volvimos cinco.»'], photo: 'familia'};
const RN: Review = {year: '1 ENE 2027', stars: 1, name: 'Sebastián R.', who: 'sebas', text: ['«El agua estaba tibia.»']};
const Y0 = 700, GAP = 34, PY0 = 120;
const YS = [R22, R23, R24, R25, RN].reduce<number[]>((a, r, i) => { a.push(i ? a[i - 1] + cardH([R22, R23, R24, R25, RN][i - 1]) + GAP : Y0); return a; }, []);
const SC = (i: number) => YS[i] - 130;           // scroll que deja la tarjeta i arriba
const SCN = YS[4] - 480;                         // la reseña nueva a media pantalla (con la de la familia Ortiz arriba)
const FY = PY0 + (30 + 480 + 125) * 0.84;          // centro de la reseña nueva en la pantalla (para el zoom)

// lista de la app; `nw` = la reseña nueva (k: aparece, typed, hl, date)
const Lista: React.FC<{t: number; scroll: number; nw?: number; typed?: number; hl?: number; dateHl?: number; t0s?: number; fam?: number; glow25?: number}> =
  ({t, scroll, nw = 0, typed = 1, hl = 0, dateHl = 0, t0s = -99, fam = 5, glow25 = 0}) => (
  <AppScreen t={t} scroll={scroll}>
    <Card r={R22} x={30} y={YS[0]} t={t} />
    <Card r={R23} x={30} y={YS[1]} t={t} />
    <Card r={R24} x={30} y={YS[2]} t={t} />
    <Card r={R25} x={30} y={YS[3]} t={t} fam={fam} glow={glow25} />
    {nw > 0 && <g opacity={nw} transform={`translate(0,${(1 - nw) * 60})`}><Card r={RN} x={30} y={YS[4]} t={t} typed={typed} hl={hl} dateHl={dateHl} t0s={t0s} glow={0.9} /></g>}
    <rect x={0} y={YS[4] + cardH(RN) + 40} width={760} height={900} fill="#fbf3e1" />
  </AppScreen>);

// gotas sobre la pantalla (coordenadas de la pantalla 760×1440)
const DT = W('f09', 'pantalla');
const DROPS: Drop[] = [[300, 700, 0], [540, 600, 0.55], [180, 560, 1.1], [420, 380, 1.45], [620, 760, 1.8], [250, 880, 2.05], [500, 1000, 2.3], [140, 330, 2.6], [660, 450, 2.9]]
  .map(([x, y, d], i) => ({x, y, t0: DT + d, r: 46 + (i % 3) * 16}));
const DROPS0: Drop[] = DROPS.map(d => ({...d, t0: -1}));     // cuadro 0: ya están todas

// fondo: finca de noche, oscurecida detrás del celular
const Fondo: React.FC<{t: number; thing?: number; dim?: number; dy?: number}> = ({t, thing = -1, dim = 0.45, dy = 0}) => (
  <g transform={`translate(0,${dy})`}><Finca t={t} thing={thing} id="bg" /><rect x={-200} y={-200} width={1480} height={2400} fill="#020806" opacity={dim} /></g>);

// el celular en las manos de Sebastián (posición estándar: deja libres los subtítulos en y≈1480)
const PX = 204, PY = PY0, PS = 0.84;
const EnMano: React.FC<{t: number; screen: React.ReactNode; drops?: Drop[]; dim?: number; wet?: number; x?: number; y?: number; s?: number; rot?: number; over?: React.ReactNode}> =
  ({t, screen, drops, dim, wet = 0, x = PX, y = PY, s = PS, rot = 0, over}) => (<g transform={`rotate(${rot} 540 960)`}>
  <Phone t={t} x={x} y={y} s={s} screen={screen} drops={drops} dim={dim} id="m" over={over} />
  <Manos x={x} y={y} s={s} wet={wet} /></g>);

// cuadro 0 (y el final): la piscina de noche arriba con la cosa nadando, y abajo el celular con la reseña nueva mojada
const NEWSCR = (t: number) => <Lista t={t} scroll={SCN} nw={1} hl={1} dateHl={1} />;
const Cero: React.FC<{t: number; t0?: number}> = ({t, t0 = 0}) => (<Cam t={t} t0={t0} d={3} z0={1.0} z1={1.05} cx={540} cy={900}><V>
  <Fondo t={t} thing={((t * 0.09) % 1)} dim={0.05} dy={-930} />
  <rect x={0} y={760} width={1080} height={1200} fill="#020806" opacity={0.25} />
  <EnMano t={t} screen={NEWSCR(t)} drops={DROPS0} x={250} y={690} s={0.68} rot={-3} wet={1} />
</V></Cam>);
const Titulo: React.FC<{t: number}> = ({t}) => (<div style={{position: 'absolute', top: 70, width: 1080, textAlign: 'center'}}>
  <div style={{display: 'inline-block', background: '#fffaf0', borderRadius: 26, border: '7px solid #1b1a17', padding: '10px 34px', transform: 'rotate(-1.5deg)', boxShadow: '0 10px 0 #1b1a17'}}>
    <div style={{fontFamily: 'Montserrat', fontWeight: 900, fontSize: 40, color: '#e2a62a', letterSpacing: 6}}>1 ★ · 1 ENE 2027</div>
    <div style={{fontFamily: 'Montserrat', fontWeight: 900, fontSize: 72, color: INK, lineHeight: 1.1}}>«El agua estaba tibia.»</div>
  </div></div>);

// 0 → «Alquilamos una finca»: cuadro 0, luego la finca de noche con la familia en el kiosko; el celular sube con la app
const s01: S = ({t, w}) => { const c = w('para') - 0.1;
  if (t < c) return <><Cero t={t} /><Titulo t={t} /></>;
  const up = ramp(t, w('reseñas') - 0.35, 0.45);
  return (<Cam t={t} t0={c} d={3} z0={1.0} z1={1.08} cx={540} cy={1100}><V>
    <Finca t={t} id="w1" />
    {up > 0 && <g transform={`translate(0,${(1 - up) * 1400})`}><EnMano t={t} screen={<Lista t={t} scroll={0} />} /></g>}
  </V></Cam>); };

// 2022, cinco estrellas: «la piscina es hermosa» (scroll)
const s02: S = ({t}) => { const s0 = L('f02').start - 0.4; const sc = lerp(0, SC(0), ease((t - s0) / 0.6));
  return <V><Fondo t={t} /><EnMano t={t} screen={<Lista t={t} scroll={sc} />} /></V>; };

// 2023, cuatro: «de noche alguien nada en la piscina»: corte a la piscina y la cosa pasa por el fondo sin avisar
const MiniCard: React.FC<{t: number; r: Review; fam?: number}> = ({t, r, fam}) => (<g transform="translate(95,70) scale(0.9)"><Card r={r} x={0} y={0} t={t} fam={fam} /></g>);
const s03: S = ({t, w}) => { const s0 = L('f03').start - 0.4, c = w('noche') - 0.15;
  if (t < c) return <V><Fondo t={t} /><EnMano t={t} screen={<Lista t={t} scroll={lerp(SC(0), SC(1), ease((t - s0) / 0.5))} />} /></V>;
  const k = (t - (w('alguien') - 0.2)) / (w('nuestros»') + 0.6 - w('alguien'));
  return (<><Cam t={t} t0={c} d={3.5} z0={1.12} z1={1.22} cx={560} cy={1350}><V><Finca t={t} thing={k < 0 || k > 1 ? -1 : k} thingA={0.85 * Math.min(1, Math.min(k, 1 - k) * 6)} id="w3" /></V></Cam>
    <V><MiniCard t={t} r={R23} /></V></>); };

// 2024, dos: «que los niños no se metan después de las doce»: los flotadores… y uno se hunde
const s04: S = ({t, w}) => { const s0 = L('f04').start - 0.4, c = w('«Que') - 0.15;
  if (t < c) return <V><Fondo t={t} /><EnMano t={t} screen={<Lista t={t} scroll={lerp(SC(1), SC(2), ease((t - s0) / 0.45))} />} /></V>;
  const pull = ramp(t, w('doce»') - 0.05, 0.6);
  return (<><Cam t={t} t0={c} d={2.6} z0={1.2} z1={1.38} cx={520} cy={1320}><V><Finca t={t} floats={1} pull={pull} id="w4" /></V></Cam>
    <V><MiniCard t={t} r={R24} /></V></>); };

// el año pasado, una: «éramos seis, volvimos cinco»: la foto de salida tiene un hueco; luego la silla vacía y las huellas mojadas
const s05: S = ({t, w}) => { const s0 = L('f05').start - 0.4, h = w('cinco»') - 0.1, c = h + 0.55;
  if (t < c) { const sc = lerp(SC(2), SC(3), ease((t - s0) / 0.5)); const z = ramp(t, w('«Éramos') - 0.2, 0.7);
    return (<Cam t={t} t0={w('«Éramos') - 0.2} d={0.7} z0={1} z1={1.45} cx={540} cy={PY + (30 + YS[3] - sc + 360) * PS}><V><Fondo t={t} />
      <EnMano t={t} screen={<Lista t={t} scroll={sc} glow25={ramp(t, h, 0.2) * (0.6 + 0.4 * Math.sin(t * 12))} />} /></V></Cam>); }
  return <Cam t={t} t0={c} d={2} z0={1.25} z1={1.32} cx={420} cy={950}><V><Finca t={t} fam={5} empty={1} id="w5" /></V></Cam>; };

// «ahorita, mientras leo, llega una nueva»: notificación
const s06: S = ({t, w}) => (<V><Fondo t={t} thing={(t - 18) / 6} dim={0.35} />
  <EnMano t={t} screen={<><Lista t={t} scroll={SC(3)} /><Notif t={t} t0={w('llega') - 0.1} /></>} /></V>);

// una estrella, mi nombre, primero de enero
const s07: S = ({t, w}) => { const s0 = L('f07').start - 0.4; const sc = lerp(SC(3), SCN, ease((t - s0) / 0.45));
  const fy = FY;
  return (<Cam t={t} t0={w('Tiene') - 0.2} d={0.6} z0={1} z1={1.35} cx={540} cy={fy}><V><Fondo t={t} dim={0.55} />
    <EnMano t={t} screen={<Lista t={t} scroll={sc} nw={ramp(t, s0 + 0.1, 0.3)} typed={0} t0s={w('estrella.') - 0.1} hl={ramp(t, w('nombre.') - 0.15, 0.3)} dateHl={ramp(t, w('Fecha:') - 0.1, 0.3)} />} /></V></Cam>); };

// dice: «el agua estaba tibia» (se escribe sola) … silencio
const s08: S = ({t, w}) => { const fy = FY; const ty = ramp(t, w('«El') - 0.15, 1.0);
  return (<Cam t={t} t0={0} d={1} z0={1.35} z1={1.35} cx={540} cy={fy}><V><Fondo t={t} dim={0.6} />
    <EnMano t={t} screen={<Lista t={t} scroll={SCN} nw={1} typed={ty} hl={1} dateHl={1} />} /></V></Cam>); };

// caen gotas en la pantalla… de mi pelo: el vidrio refleja la cara mojada y los dedos están arrugados de agua
const s09: S = ({t, w}) => { const fy = FY; const pe = ramp(t, w('pelo.') - 0.2, 0.6);
  const z = lerp(1.35, 1.0, ramp(t, w('pantalla') - 0.3, 0.8));
  return (<div style={{position: 'absolute', inset: 0, transformOrigin: `540px ${fy}px`, transform: `scale(${z})`}}><V><Fondo t={t} dim={0.6} />
    <EnMano t={t} screen={<Lista t={t} scroll={SCN} nw={1} hl={1} dateHl={1} />} over={<Reflejo t={t} a={pe} />} drops={DROPS} dim={pe * 0.8} wet={pe} /></V></div>); };

// ¿tú te meterías a la piscina? → vuelve al cuadro 0
const s10: S = ({t}) => { const q = L('f10').start - 0.4;
  return (<><Cero t={t} t0={q} /><Titulo t={t} />
    <Banner t={t} t0={q + 0.1} big="TIENE MI CARA" y={1750} col={CORAL} fs={76} /></>); };

export const RESENAS_FINCA: Record<number, Meta> = {
  1: {title: ['Las reseñas de la finca', ''], badge: '', audio: 'resenas_finca_p1.m4a', tl: TL1, grain: 0.06, vignette: 0.4, noEnd: true, endcard: ['', '', '', ''],
    capY: (t: number) => (t < W('f01', 'para') - 0.1 ? 1760 : 1480),
    keys: ['finca', 'reseñas', 'cinco', 'estrellas', 'piscina', 'hermosa', 'noche', 'nada', 'nuestros', 'niños', 'doce', 'seis', 'volvimos', 'nueva', 'estrella', 'nombre', 'primero', 'enero',
      'agua', 'tibia', 'pantalla', 'gotas', 'pelo', 'meterías'],
    scenes: {f01: s01, f02: s02, f03: s03, f04: s04, f05: s05, f06: s06, f07: s07, f08: s08, f09: s09, f10: s10}} as Meta,
};
