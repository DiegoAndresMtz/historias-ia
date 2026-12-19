// «Uno de estos tres datos es mentira» — DATOS DE MIEDO con juego (21-dic). Guion en stories/dato_falso/. Kit nuevo: src/juego.tsx.
import React from 'react';
import {Meta, TL, ramp, ease, clamp} from '../kit';
import {Cam} from '../info';
import {Tag} from '../deep';
import {Maquina, Granja, Pollo, Gotero, Calendario, Mar2, Pez, Bicho, BocaPez, Bovedas, Vitrina, Mano, Pueblo, lerp, OUT} from '../juego';
import p1 from '../data/dato_falso_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const F = 'Montserrat';
const Txt: React.FC<{y: number; fs: number; children: any; col?: string; x?: number; rot?: number}> = ({y, fs, children, col = '#fff', x = 470, rot = 0}) => <text x={x} y={y} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={fs} fill={col} stroke={OUT} strokeWidth={fs * 0.2} paintOrder="stroke" strokeLinejoin="round" transform={`rotate(${rot} ${x} ${y})`}>{children}</text>;
const jig = (t: number) => Math.sin(t * 13) * 0.55 + Math.sin(t * 7.3) * 0.35;
const Corre: React.FC<{t: number}> = ({t}) => (<><Granja t={t} v={420} /><Pollo t={t} x={440} y={862} s={1.06} run={1} /></>);

const d01: S = ({t, w}) => (<Cam t={t} t0={0} d={3.4} z0={1.04} z1={1} cy={700}><Maquina t={t} needle={jig(t)} lx={Math.sin(t * 2)} ly={0.8} hot={t > w('tres') && t < w('mentira') ? [1 + Math.floor((t * 9) % 3)] : []}><Corre t={t} />
  <Txt y={128} fs={74}>UNO DE ESTOS 3</Txt><Txt y={222} fs={84} col="#ff5147">ES MENTIRA</Txt></Maquina></Cam>);
const d02: S = ({t, w}) => { const s0 = L('d02').start, f = w('Le') - 0.15; const n = Math.round(lerp(1, 18, ease((t - w('vivió')) / 0.9)));
  return (<Maquina t={t} needle={t < f ? lerp(-0.2, 0.6, (t - s0) / 1.5) + jig(t) * 0.2 : 0.35 + jig(t) * 0.25} hot={[1]} lx={t < f ? Math.sin(t * 3) * 0.6 : 0.2} ly={0.9}>
    {t < f ? <g transform={`translate(${-60 * ramp(t, s0, 2)},0)`}><Granja t={t} v={420} /><Pollo t={t} x={420} y={850} s={1.1} run={1} /></g> : <g transform="translate(470,450) scale(1.32) translate(-520,-400)"><Granja t={0} /><Pollo t={t} x={420} y={830} s={1.1} feed /><Gotero t={t} x={581} y={262} /></g>}
    <Calendario n={n} x={780} y={210} k={ramp(t, w('dieciocho') - 0.35, 0.25)} />{t < f && <Txt x={190} y={170} fs={130} col="#ffe04a">1</Txt>}</Maquina>); };
const d03: S = ({t, w}) => { const s0 = L('d03').start, a = w('tumba') - 0.1, b = w('y') - 0.25; const k = ease((t - w('bicho') + 0.1) / 0.9);
  const tong = clamp((t - a - 0.25) / 0.7);
  return (<Maquina t={t} needle={lerp(0.2, 0.85, (t - s0) / 4) + jig(t) * 0.15} hot={[2]} lx={t < b ? Math.sin(t * 3) * 0.5 : 0} ly={0.9}>
    {t < b ? <g><Mar2 t={t} /><Pez t={t} x={500} y={500} s={1.12} scared={t > a} /><Bicho t={t} x={lerp(980, 320, k)} y={lerp(130, 560, k) + Math.sin(t * 2.4) * 10} s={lerp(1.15, 0.42, k)} rot={lerp(-60, -90, k)} wave />
        {t > a && <g transform={`translate(${lerp(140, 60, tong)},${580 + tong * tong * 330}) rotate(${tong * 200})`}><path d="M-60 -24 Q10 -44 60 -14 Q84 8 56 26 Q0 44 -60 24 Z" fill="#ff6f8d" stroke={OUT} strokeWidth={10} /><path d="M-40 0 H34" stroke="#c43a5c" strokeWidth={7} strokeLinecap="round" /></g>}</g>
      : <g transform={`translate(470,470) scale(${1 + 0.1 * ramp(t, b, 2.4)}) translate(-470,-470)`}><Mar2 t={t} /><BocaPez t={t} open={0.1 + 0.9 * ease((t - b) / 0.35)} bug={ease((t - b - 0.3) / 0.5)} /></g>}
    <Txt x={130} y={170} fs={130} col="#ffe04a">2</Txt></Maquina>); };
const d04: S = ({t, w}) => { const s0 = L('d04').start, b = w('que') - 0.15, c = w('Algunos') - 0.2, u = w('uñas') - 0.75;
  return (<Maquina t={t} needle={lerp(-0.3, 0.7, (t - s0) / 5) + jig(t) * 0.2} hot={[3]} lx={Math.sin(t * 1.4) * 0.4} ly={1}>
    {t < b ? <g transform={`translate(368,620) scale(${1 + 0.5 * ease((t - s0) / 2.8)}) translate(-368,-620)`}><Bovedas t={t} open={ease((t - w('muertos') + 0.5) / 0.6)} /></g> : t < u ? <g transform={`translate(470,${t > c ? 250 : 450}) scale(${t > c ? 1.35 + 0.1 * ramp(t, c, 1.2) : 1 + 0.06 * ramp(t, b, 1)}) translate(-470,${t > c ? -270 : -450})`}><Vitrina t={t} k={1} /></g> : <Mano t={t} k={ramp(t, u, 1.1)} />}
    <Txt x={130} y={170} fs={130} col="#ffe04a">3</Txt></Maquina>); };
// escoge: las tres tarjetas y cuenta 3-2-1
const d05: S = ({t, w}) => { const s0 = L('d05').start, e = L('d05').end; const i = Math.floor((t * 7) % 3); const n = 3 - Math.floor(clamp((t - e + 0.15) / 1.35, 0, 0.99) * 3);
  const card = (k: number, ch: any, vb: string) => { const x = 160 + k * 310, on = i === k; const a = ramp(t, s0 - 0.4 + k * 0.12, 0.25); return <g key={k} transform={`translate(${x},${470 + 40 * (1 - a)}) scale(${on ? 1.08 : 1})`} opacity={a}><rect x={-140} y={-210} width={280} height={420} rx={30} fill={on ? '#ffe04a' : '#f4e6c1'} stroke={OUT} strokeWidth={13} /><svg x={-120} y={-190} width={240} height={270} viewBox={vb} preserveAspectRatio="xMidYMid slice">{ch}</svg><text y={180} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={110} fill={OUT}>{k + 1}</text></g>; };
  return (<Maquina t={t} needle={Math.sin(t * 9) * 0.9} hot={[i + 1]} lx={Math.sin(t * 7)} ly={0.6}><rect x={-50} y={-50} width={1040} height={1000} fill="#d8262c" />{[...Array(12)].map((_, j) => <path key={j} d="M470 450 L390 -500 L550 -500 Z" transform={`rotate(${j * 30 + t * 20} 470 450)`} fill="#e8622c" />)}
    {card(0, <><Granja t={0} /><Pollo t={t} x={430} y={860} s={1.2} run={1} /></>, '130 130 680 765')}{card(1, <><Mar2 t={t} /><BocaPez t={t} open={1} bug={1} /></>, '70 80 800 900')}{card(2, <Bovedas t={t} open={1} />, '100 300 620 698')}
    {t > e - 0.15 ? <Txt y={220} fs={190}>{n}</Txt> : <Txt y={180} fs={84}>¿CUÁL ES?</Txt>}<Txt y={830} fs={76} col="#ffe04a">ESCOGE YA</Txt></Maquina>); };
const d06: S = ({t, w}) => { const s0 = L('d06').start, v = w('Los') - 0.15, st = w('frase') + 0.05;
  return (<Cam t={t} t0={s0} d={2} z0={1} z1={1.03} cy={700} shake={t > st && t < st + 0.2 ? 0.9 : 0}><Maquina t={t} needle={t < v ? 0.98 * ease((t - s0 + 0.3) / 0.3) : lerp(0.98, -0.98, ease((t - v) / 0.35))} hot={t > v ? [1, 2, 3] : []} lx={0} ly={t < v ? 0.3 : 0.8} happy={t > v}>
    {t < v ? <><rect x={-50} y={-50} width={1040} height={1000} fill="#f4e6c1" /><Txt y={330} fs={88} col="#fff">«UNO DE ESTOS</Txt><Txt y={440} fs={88}>TRES DATOS</Txt><Txt y={550} fs={88}>ES MENTIRA»</Txt>
      {t > st && <g transform={`translate(470,480) rotate(-14) scale(${1 + 0.8 * Math.max(0, 1 - (t - st) / 0.14)})`}><rect x={-370} y={-110} width={740} height={220} rx={26} fill="#f4e6c1" fillOpacity={0.75} stroke="#d8262c" strokeWidth={24} /><text y={54} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={150} fill="#d8262c">MENTIRA</text></g>}</>
      : <><rect x={-50} y={-50} width={1040} height={1000} fill="#2fa85a" />{[0, 1, 2].map(k => { const a = ramp(t, v + k * 0.2, 0.18); const ch = k === 0 ? <><Granja t={0} /><Pollo t={t} x={430} y={860} s={1.2} run={1} /></> : k === 1 ? <><Mar2 t={t} /><BocaPez t={t} open={1} bug={1} /></> : <Bovedas t={t} open={1} />;
          return <g key={k} transform={`translate(${160 + k * 310},400) scale(${0.6 + 0.4 * a})`} opacity={a}><rect x={-140} y={-190} width={280} height={330} rx={30} fill="#f4e6c1" stroke={OUT} strokeWidth={13} /><svg x={-120} y={-170} width={240} height={290} viewBox={['130 130 680 822', '70 80 800 966', '100 300 600 725'][k]} preserveAspectRatio="xMidYMid slice">{ch}</svg><circle cy={200} r={70} fill="#fff" stroke={OUT} strokeWidth={12} /><path d="M-34 200 L-8 228 L38 172" stroke="#2fa85a" strokeWidth={24} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>; })}<Txt y={800} fs={84}>LOS 3 SON VERDAD</Txt></>}
  </Maquina></Cam>); };
const d07: S = ({t, w}) => { const s0 = L('d07').start, n = w('Y') - 0.2, e = L('d07').end - 0.05;
  return (<Maquina t={t} needle={t > e ? jig(t) : -0.9 + jig(t) * 0.06} hot={t > e ? [] : [3]} lx={t > n && t < e ? Math.sin(t * 2.4) : 0} ly={0.8} wink={t > e + 0.35 && t < e + 0.8}>
    {t < n ? <g transform={`translate(470,560) scale(${1 + 0.12 * ramp(t, s0, 2)}) translate(-470,-560)`}><Pueblo t={t} /></g> : t < e ? <g transform={`translate(368,620) scale(${1.5 + 0.35 * ease((t - n) / 2.4)}) translate(-368,-620)`}><Bovedas t={t} open={1} /></g> : <Corre t={t} />}
    {t > n + 0.3 && t < e && <Txt y={830} fs={72} col="#ffe04a">NADIE SABE POR QUÉ</Txt>}{t > w('San') - 0.1 && t < n && <><Txt y={140} fs={92}>SAN BERNARDO</Txt><Txt y={222} fs={58} col="#ffe04a">CUNDINAMARCA</Txt></>}{t > e && <><Txt y={128} fs={80}>¿CUÁL CREÍSTE</Txt><Txt y={222} fs={80} col="#ff5147">QUE ERA MENTIRA?</Txt></>}</Maquina>); };

export const DATO_FALSO: Record<number, Meta> = {
  1: {title: ['Uno de estos 3 datos es mentira', ''], badge: '', audio: 'dato_falso_p1.m4a', tl: TL1, grain: 0.03, vignette: 0.15, noEnd: true, noCut: true, capY: 1188, endcard: ['', '', '', ''],
    keys: ['uno', 'tres', 'mentira', 'adivina', 'pollo', 'dieciocho', 'meses', 'cabeza', 'gotero', 'dos', 'bicho', 'tumba', 'lengua', 'pez', 'boca', 'pueblo', 'bogotá', 'muertos', 'pudren', 'ojos', 'uñas', 'primera', 'frase', 'verdad', 'nadie'],
    scenes: {d01, d02, d03, d04, d05, d06, d07}} as Meta,
};
