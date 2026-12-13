// «¿Cuánto aguantarías en el espacio sin traje?» — PREGUNTA GANCHO (15-dic). Guion en stories/espacio/. Kit: src/space.tsx (nuevo).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Meta, TL, wordTime, clamp, ramp, ease} from '../kit';
import {Cam, Banner} from '../info';
import {SpaceBg, Station, Floater, Clock, Stamp, Thermos, Lungs, Chamber, Heart, Dog, Timeline, Label} from '../space';
import p1 from '../data/espacio_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const lerp = (a: number, b: number, k: number) => a + (b - a) * clamp(k);
const V: React.FC<{children: any}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>{children}</svg>;

// gancho: se abre la escotilla y sales girando; «no explotas»
const e01: S = ({t, w}) => { const out = ramp(t, 1.0, 3.2);
  const x = lerp(780, 480, out), y = lerp(640, 900, out);
  return (<><Cam t={t} t0={0} d={6} z0={1.12} z1={1.0} cy={800}><V><SpaceBg t={t} />
    <Station t={t} x={600} y={640} s={0.8} open={ramp(t, 0.2, 0.6)} />
    <Floater t={t} x={x} y={y} s={lerp(0.35, 0.95, out)} rot={t * 40} face="shock" /></V></Cam>
    <Banner t={t} t0={0.4} big="¿CUÁNTOS SEGUNDOS?" y={180} col="#5a2a86" />
    <Stamp t={t} t0={w('explotas') - 0.05} x={540} y={1300} txt="NO EXPLOTAS" ok /></>);
};
// te hinchas, pero la piel aguanta
const e02: S = ({t, w}) => { const sw = ramp(t, w('hinchas') - 0.2, 0.8);
  return (<><Cam t={t} t0={L('e02').start} d={5} z0={1.0} z1={1.08} cy={800}><V><SpaceBg t={t} earth={0.6} />
    <Floater t={t} x={540} y={900} s={1.05} rot={Math.sin(t * 0.7) * 12} swell={sw * (0.85 + 0.15 * Math.sin(t * 3))} face="worried" />
    {sw > 0.1 && [0, 1, 2, 3].map(k => <ellipse key={k} cx={540} cy={820} rx={260 + k * 40 + Math.sin(t * 4 + k) * 10} ry={420 + k * 40} fill="none" stroke="#7fd3ff" strokeWidth={4} opacity={0.25 * sw} strokeDasharray="20 18" />)}</V></Cam>
    <Stamp t={t} t0={w('hinchas') - 0.05} x={300} y={260} txt="TE HINCHAS" ok s={0.8} rot={-5} />
    <Stamp t={t} t0={w('revientas') - 0.05} x={760} y={420} txt="REVIENTAS" s={0.8} rot={5} /></>);
};
// no te congelas de una: el vacío es como un termo
const e03: S = ({t, w}) => (<><Cam t={t} t0={L('e03').start} d={5} z0={1.0} z1={1.06} cy={800}><V><SpaceBg t={t} earth={0.5} />
  <Floater t={t} x={360} y={900} s={0.8} rot={Math.sin(t * 0.8) * 15 - 10} face="calm" frost={0.15 + 0.1 * Math.sin(t * 2)} />
  <g opacity={ramp(t, w('vacío') - 0.2, 0.4)}><Thermos t={t} x={820} y={860} s={1.0} /></g></V></Cam>
  <Stamp t={t} t0={w('congelas') - 0.05} x={540} y={270} txt="TE CONGELAS YA" s={0.85} />
  <Label t={t} t0={w('vacío') - 0.1} x={720} y={1140} txt="AÍSLA COMO UN TERMO" fs={46} col="#7fd3ff" /></>);
// el error: aguantar la respiración
const e04: S = ({t, w}) => { const hold = t < w('soltarlo') - 0.1; const inf = ramp(t, w('expande') - 0.3, 1.2) * (hold ? 1 : 1 - ramp(t, w('soltarlo'), 0.6));
  return (<><Cam t={t} t0={L('e04').start} d={7} z0={1.0} z1={1.06} cy={800}><V><SpaceBg t={t} earth={0.3} tint="#160b22" />
    <Floater t={t} x={330} y={980} s={0.85} rot={Math.sin(t * 0.8) * 10} face={hold ? 'puff' : 'exhale'} swell={hold ? 0.15 : 0} />
    <Lungs t={t} x={790} y={830} s={1.0} inflate={inf} crack={hold ? ramp(t, w('romper') - 0.1, 0.3) : 0} /></V></Cam>
    {hold ? <Stamp t={t} t0={w('aguantar') - 0.05} x={540} y={260} txt="NO LA AGUANTES" /> : <Stamp t={t} t0={w('soltarlo') - 0.05} x={540} y={260} txt="SUELTA EL AIRE" ok />}
  </>);
};
// la saliva hierve (primer plano)
const e05: S = ({t}) => { const t0 = L('e05').start;
  return (<><Cam t={t} t0={t0} d={3.6} z0={1.6} z1={2.2} cx={540} cy={760}><V><SpaceBg t={t} earth={0} tint="#120a1c" />
    <Floater t={t} x={540} y={1080} s={1.15} face="boil" /></V></Cam>
    <Clock sec={lerp(6, 10, (t - t0) / 3.6)} y={200} s={0.7} /></>);
};
// 1965: cámara de vacío (sepia)
const e06: S = ({t, w}) => { const t0 = L('e06').start; const leak = ramp(t, w('cámara') - 0.2, 0.6);
  return (<><AbsoluteFill style={{filter: 'sepia(0.75) contrast(1.05)'}}><Cam t={t} t0={t0} d={10} z0={1.0} z1={1.18} cy={760}><V><Chamber t={t} leak={leak} /></V></Cam>
    {t > w('Lo') - 0.2 && <div style={{position: 'absolute', left: 120, top: 520, width: 330, height: 220, borderRadius: 110, background: '#f4ecd8', border: '8px solid #1a140e',
      opacity: ramp(t, w('Lo') - 0.2, 0.3), overflow: 'hidden'}}><svg viewBox="0 0 330 220" width={330} height={220}>
      <path d="M40 120 Q165 40 290 120 Q250 200 165 200 Q80 200 40 120 Z" fill="#e86a7a" stroke="#1a140e" strokeWidth={8} />
      {[0, 1, 2, 3, 4, 5, 6].map(k => { const ph = (t * 1.5 + k * 0.21) % 1; return <circle key={k} cx={80 + k * 30} cy={120 - ph * 90} r={6 + ph * 14} fill="none" stroke="#5a7a8a" strokeWidth={4} opacity={1 - ph} />; })}
    </svg></div>}
    <div style={{position: 'absolute', left: 120, top: 740, width: 60, height: 60, borderRadius: 30, background: '#f4ecd8', border: '7px solid #1a140e', opacity: ramp(t, w('Lo') - 0.2, 0.3)}} />
    </AbsoluteFill>
    <Banner t={t} t0={t0 + 0.2} big="1965 · HOUSTON" y={150} col="#7a5a2a" /></>);
};
// se desmaya a los 12-15 s y lo salvan
const e07: S = ({t, w}) => { const t0 = L('e07').start; const sec = lerp(11, 15, (t - t0) / (w('Le') - t0)); const air = ramp(t, w('aire') - 0.3, 1.2);
  const dark = ramp(t, w('desmayó') - 0.1, 0.6) * (1 - air);
  return (<><AbsoluteFill style={{filter: 'sepia(0.75)'}}><V><Chamber t={t} leak={1} air={air} faint={dark} /></V></AbsoluteFill>
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 45%, rgba(0,0,0,${0.4 * dark}) 20%, rgba(0,0,0,${0.97 * dark}) 70%)`}} />
    <Clock sec={t < w('Le') ? sec : 15} y={230} s={0.9} col={t < w('Le') ? '#ffd23f' : '#ff6b6b'} />
    <Stamp t={t} t0={w('sobrevivió') - 0.05} x={540} y={1300} txt="SOBREVIVIÓ" ok /></>);
};
// al minuto la sangre casi se detiene
const e08: S = ({t}) => { const t0 = L('e08').start; const r = lerp(1, 0.25, (t - t0) / 3);
  return (<><V><SpaceBg t={t} earth={0} tint="#1a0710" />
    {[...Array(6)].map((_, i) => <path key={i} d={`M${-50 + i * 220} 1500 Q${100 + i * 200} ${900 - i * 40} ${540} 820`} stroke="#7a1020" strokeWidth={26} fill="none" opacity={0.5} />)}
    {[...Array(14)].map((_, i) => { const ph = ((t - t0) * r * 0.5 + i / 14) % 1; return <circle key={'c' + i} cx={lerp(-50 + (i % 6) * 220, 540, ph)} cy={lerp(1500, 820, ph)} r={14} fill="#ff4d5e" />; })}
    <Heart t={t} x={540} y={820} s={1.5} rate={r} /></V>
    <Clock sec={60} y={260} s={0.9} /></>);
};
// perros de laboratorio: 90 s sí, 2 min no
const e09: S = ({t, w}) => { const t0 = L('e09').start; const two = t > w('dos') - 0.15;
  return (<><V><SpaceBg t={t} earth={0} tint="#101624" />
    <rect x={140} y={560} width={800} height={560} rx={50} fill="#1f2a3a" stroke="#0a0e16" strokeWidth={12} />
    <rect x={180} y={600} width={720} height={480} rx={30} fill={two ? '#2a1218' : '#18303a'} />
    <Dog t={t} x={540} y={1020} s={1.15} sleep={two} col="#c49a6c" /></V>
    <Clock sec={two ? 120 : lerp(30, 90, (t - t0) / 3)} y={430} s={0.9} col={two ? '#ff6b6b' : '#ffd23f'} />
    {!two && <Stamp t={t} t0={w('sobrevivieron') - 0.05} x={540} y={1260} txt="SOBREVIVIERON" ok s={0.85} />}
    {two && <Stamp t={t} t0={w('murieron') - 0.05} x={540} y={1260} txt="MUCHOS MURIERON" s={0.85} />}
    <Banner t={t} t0={t0 + 0.1} big="PRUEBAS DE 1965" y={150} col="#2e86ab" /></>);
};
// resumen: línea de tiempo con zonas
const e10: S = ({t, w}) => { const t0 = L('e10').start; const p = t < w('quince') ? 0 : t < w('dos') ? lerp(0, 15, (t - w('quince')) / 0.6) : lerp(15, 118, (t - w('dos')) / 1.4);
  return (<><V><SpaceBg t={t} earth={1} />
    <Floater t={t} x={540} y={520} s={0.62} rot={Math.sin(t) * 20} face={p < 15 ? 'worried' : 'faint'} />
    <Timeline t={t} t0={t0 + 0.2} y={1030} p={p} /></V>
    <Label t={t} t0={w('quince') - 0.1} x={300} y={860} txt="15 s: TÚ SOLO" col="#7dff6a" fs={50} />
    <Label t={t} t0={w('dos') - 0.1} x={720} y={1260} txt="< 2 min: RESCATE" col="#ffd23f" fs={50} /></>);
};
const e11: S = ({t, w}) => { const t0 = L('e11').start; const nums = ['5', '10', '15', '30', '60', '90'];
  const k = Math.floor((t - t0) * 6) % nums.length;
  return (<AbsoluteFill><V><SpaceBg t={t} /><Floater t={t} x={540} y={1350} s={0.8} rot={t * 25} face="shock" /></V>
    <AbsoluteFill style={{background: 'rgba(0,0,0,.35)'}} />
    <Banner t={t} t0={t0} big="¿CUÁNTOS SEGUNDOS?" y={260} col="#5a2a86" />
    <div style={{position: 'absolute', top: 560, width: 1080, textAlign: 'center', fontFamily: 'Montserrat', fontWeight: 900, fontSize: 230, color: '#ffd23f',
      WebkitTextStroke: '14px #14121c', paintOrder: 'stroke fill', opacity: ramp(t, t0 + 0.3, 0.3)}}>{t < w('Comenta') ? nums[k] + ' s' : '¿?'}</div>
    <div style={{position: 'absolute', top: 880, width: 1080, textAlign: 'center', fontFamily: 'Montserrat', fontWeight: 900, fontSize: 64, color: '#fff',
      WebkitTextStroke: '9px #14121c', paintOrder: 'stroke fill', opacity: ramp(t, w('Comenta') - 0.1, 0.3)}}>COMENTA TU NÚMERO 👇</div>
  </AbsoluteFill>);
};

export const ESPACIO: Record<number, Meta> = {
  1: {title: ['¿Cuánto aguantarías en el espacio sin traje?', ''], badge: '', audio: 'espacio_p1.m4a', tl: TL1, grain: 0.05, vignette: 0.3, noEnd: true, capY: 1480,
    endcard: ['', '', '', ''],
    keys: ['espacio', 'segundos', 'explotas', 'elástica', 'hinchas', 'revientas', 'congelas', 'calor', 'respiración', 'pulmones', 'saliva', 'hervir', 'nasa', 'sesenta',
      'desmayó', 'doce', 'quince', 'sobrevivió', 'minuto', 'sangre', 'noventa', 'dos', 'minutos', 'rescate', 'comenta', 'número'],
    scenes: {e01, e02, e03, e04, e05, e06, e07, e08, e09, e10, e11}} as Meta,
};
