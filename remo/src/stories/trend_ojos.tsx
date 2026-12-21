// «El trend de los ojos» — TERROR CORTO (23-dic). Guion en stories/trend_ojos/. Kit nuevo: src/ojos.tsx.
// Lo que se ve casi todo el tiempo ES el video grabado del trend. El video dura más de lo que grabaron y en el cuarto mensaje los ojos dejan de mirar al hermano.
import React from 'react';
import {Meta, TL, clamp, ease} from '../kit';
import {Cam} from '../info';
import {V, Luciana, Cuarto, AroLuz, VideoUI, Letrero, Mano, Cocina, Mama, Lucecitas, MOODS, mixF, blinkAt, lerp, F, CORAL, CREMA, INK, Face} from '../ojos';
import p1 from '../data/trend_ojos_p1.json';

type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL;
const L = (sc: string) => TL1.lines.find(l => l.scene === sc)!;
const T0 = L('o02').start - 0.4;              // el video del trend empieza (0:00)
const REC = L('o05').start - 0.4 - T0;        // hasta aquí lo grabaron ellos
const TOTAL = 16;
const g = (f: Face, o: Partial<Face>): Face => ({...f, ...o});
// parpadeos naturales (no en la mirada fija)
const blinks = (t: number, list: number[]) => Math.max(0, ...list.map(b => blinkAt(t, b)));

// el cuadro del video: cuarto + Luciana + luz del aro
const Clip: React.FC<{t: number; f: Face; blink?: number}> = ({t, f, blink = 0}) => (<V><Cuarto t={t} /><Luciana t={t} x={540} y={930} s={1.05} f={f} blink={blink} /><AroLuz /></V>);

// cuadro 0: ojos de «ayúdame» mirando DIRECTO a la cámara (igual que el final)
const o01: S = ({t, w}) => {
  const cut = w('trend') - 0.05;
  if (t < cut) return (<><Cam t={t} t0={0} d={1.6} z0={1.08} z1={1.12} cx={540} cy={900}><Clip t={t} f={MOODS.help} /></Cam><VideoUI vt={0} total={TOTAL} /><Letrero t={t} t0={-1} n="MENSAJE 1:" msg="AYÚDAME" /></>);
  // la preparación: el celular en el trípode con el aro de luz; ella en la cama mira a su hermano (a la izquierda)
  const k = ease((t - cut) / 2.5); const ch = (i: number, tx: string, at: number) => { const a = clamp((t - at) / 0.2); return a <= 0 ? null :
    <div key={i} style={{position: 'absolute', left: 70, top: 1010 + i * 120, opacity: a, transform: `translateX(${(1 - a) * -40}px)`, background: '#fff', borderRadius: 22, padding: '10px 28px', fontFamily: F, fontWeight: 900, fontSize: 50, color: INK, boxShadow: '0 8px 0 rgba(0,0,0,.25)'}}>
      <span style={{color: CORAL}}>{i + 1}</span> {tx}</div>; };
  const m = w('mensajes') - 0.1;
  return (<><Cam t={t} t0={cut} d={3.4} z0={1.0} z1={1.06} cx={540} cy={1000}><V><Cuarto t={t} /><Luciana t={t} x={470} y={860} s={0.52} f={g(MOODS.calm, {gx: -0.7, gy: 0.1, mouth: 1})} blink={blinks(t, [cut + 1.2, cut + 3.0])} />
    <path d="M-40 1330 Q300 1290 1120 1320 V1920 H-40 Z" fill="#e8603f" /><path d="M-40 1400 Q400 1350 1120 1390" stroke="#ff9a7a" strokeWidth={14} fill="none" />
    {/* trípode con el aro de luz y el celular (de espaldas) */}
    <g transform={`translate(${800 - k * 10} 1180)`}><path d="M0 230 L-120 760 M0 230 L120 760 M0 230 L0 760" stroke="#222" strokeWidth={16} /><rect x={-10} y={160} width={20} height={90} fill="#222" />
      <circle cx={0} cy={0} r={200} fill="none" stroke="#fff6dd" strokeWidth={44} /><circle cx={0} cy={0} r={250} fill="none" stroke="#fff3d9" strokeWidth={30} opacity={0.18} />
      <rect x={-62} y={-110} width={124} height={230} rx={20} fill="#111" stroke="#333" strokeWidth={6} /><circle cx={-28} cy={-80} r={14} fill="#333" /><circle cx={4} cy={-80} r={14} fill="#333" />
      <circle cx={34} cy={-80} r={6} fill="#ff3b3b" opacity={0.5 + 0.5 * Math.sin(t * 6)} /></g>
    <AroLuz a={0.7} /></V></Cam>
    <div style={{position: 'absolute', top: 210, width: 1080, textAlign: 'center', opacity: clamp((t - cut - 0.1) / 0.25)}}><span style={{background: CORAL, color: '#fff', fontFamily: F, fontWeight: 900, fontSize: 70, padding: '10px 36px', borderRadius: 24, border: `6px solid ${INK}`}}>EL TREND DE LOS OJOS</span></div>
    {ch(0, 'AYÚDAME', m)}{ch(1, 'QUÉ LINDO', m + 0.25)}{ch(2, 'QUÉ FASTIDIO', m + 0.5)}</>);
};

// los tres mensajes, grabados (ella le mira a él: a la izquierda de la cámara)
const HELP_L = g(MOODS.help, {gx: -0.78, gy: 0.05, tilt: -2});
const CUTE_L = g(MOODS.cute, {gx: -0.85, gy: 0.18});
const ANNOY = g(MOODS.annoyed, {gx: -0.15});
const faceAt = (t: number): Face => {
  const a = L('o02').start - 0.4, b = L('o03').start - 0.4, c = L('o04').start - 0.4;
  if (t < a + 0.3) return mixF(MOODS.calm, HELP_L, (t - a) / 0.3);
  if (t < b) return HELP_L;
  if (t < c) return mixF(HELP_L, CUTE_L, (t - b) / 0.35);
  const roll = L('o04').words[2][1] - 0.15;     // «fastidio»
  if (t < roll) return mixF(CUTE_L, g(MOODS.annoyed, {gx: -0.4, gy: 0.1, lid: -0.1}), (t - c) / 0.3);
  return mixF(g(MOODS.annoyed, {gx: -0.4, gy: 0.1, lid: -0.1}), ANNOY, (t - roll) / 0.45);
};
const msgs: [string, string][] = [['MENSAJE 1:', 'AYÚDAME'], ['MENSAJE 2:', 'QUÉ LINDO'], ['MENSAJE 3:', 'QUÉ FASTIDIO']];
const Mensajes: S = ({t}) => {
  const st = ['o02', 'o03', 'o04'].map(s => L(s).start - 0.4); const i = t < st[1] ? 0 : t < st[2] ? 1 : 2;
  const bl = blinks(t, [st[1] + 0.5, st[2] + 0.4]);
  return (<><Cam t={t} t0={st[0]} d={6} z0={1.0} z1={1.05} cx={540} cy={900}><Clip t={t} f={faceAt(t)} blink={bl} /></Cam><VideoUI vt={t - T0} total={TOTAL} />
    <Letrero t={t} t0={st[i]} n={msgs[i][0]} msg={msgs[i][1]} big={i === 2 ? 84 : 96} /></>);
};

// «acerté los tres y lo subimos»: el celular de Emiliano
const o05: S = ({t, w}) => {
  const s0 = L('o05').start - 0.4, up = w('subimos') - 0.05; const k = clamp((t - s0 - 0.3) / (up - s0 - 0.3)); const done = t > up;
  const likes = done ? Math.round(lerp(0, 1204, ease((t - up) / 1.3))) : 0;
  return (<><V bg="#2b2f1a"><Lucecitas t={t} y={120} amp={50} /><g opacity={0.4}><rect width={1080} height={1920} fill="#000" /></g>
    <Mano x={540} y={900} s={1.2} rot={-3}>
      <text x={0} y={-405} fill="#fff" fontFamily={F} fontWeight={800} fontSize={34} textAnchor="middle">{done ? 'Tu video' : 'Publicar'}</text>
      <g transform="translate(0 -90)"><rect x={-150} y={-260} width={300} height={500} rx={24} fill="#5f6a33" /><clipPath id="th"><rect x={-150} y={-260} width={300} height={500} rx={24} /></clipPath>
        <g clipPath="url(#th)"><g transform="translate(-150 -260) scale(0.2777)"><Cuarto t={t} /><Luciana t={t} x={540} y={930} s={1.05} f={ANNOY} /></g></g>
        <rect x={-130} y={-240} width={150} height={44} rx={10} fill="#fff" /><text x={-55} y={-210} fontFamily={F} fontWeight={900} fontSize={22} textAnchor="middle" fill={INK}>MENSAJE 3</text></g>
      <rect x={-190} y={180} width={380} height={26} rx={13} fill="#333" /><rect x={-190} y={180} width={380 * k} height={26} rx={13} fill={done ? '#3ccf7a' : CORAL} />
      <text x={0} y={262} fill="#fff" fontFamily={F} fontWeight={900} fontSize={40} textAnchor="middle">{done ? '¡PUBLICADO!' : `Subiendo… ${Math.round(k * 100)} %`}</text>
      {done && <g transform="translate(0 335)"><path d="M-70 -10 q-30 -40 0 -50 q20 -6 30 14 q10 -20 30 -14 q30 10 0 50 l-30 30 Z" fill="#ff3d6b" transform="translate(-40 0)" />
        <text x={30} y={10} fill="#fff" fontFamily={F} fontWeight={900} fontSize={52} textAnchor="middle">{likes.toLocaleString('es-CO')}</text></g>}
    </Mano></V></>);
};

// «hoy mi mamá lo vio y se puso pálida»
const o06: S = ({t, w}) => {
  const s0 = L('o06').start - 0.4, pa = w('pálida') - 0.1; const pale = ease((t - pa) / 0.45); const buzz = t > s0 + 0.15 && t < s0 + 1.0;
  const cup = t > pa + 0.05 ? Math.sin(t * 55) * 5 * Math.exp(-(t - pa) * 1.5) : 0;
  return (<><Cam t={t} t0={s0} d={2.8} z0={1.0} z1={1.1} cx={540} cy={850} shake={buzz ? 0.15 : 0}><V><Cocina t={t} /><Mama t={t} x={540} y={760} s={1.05} pale={pale} shake={pale * 0.6} />
    {/* el celular en la mano, con el video adentro */}
    <g transform={`translate(${540 + (buzz ? Math.sin(t * 90) * 6 : 0)} 1430) rotate(-8)`}><rect x={-120} y={-220} width={240} height={420} rx={30} fill="#111" /><rect x={-108} y={-206} width={216} height={392} rx={20} fill="#5f6a33" />
      <clipPath id="mph"><rect x={-108} y={-206} width={216} height={392} rx={20} /></clipPath><g clipPath="url(#mph)"><g transform="translate(-108 -206) scale(0.2)"><Cuarto t={t} /><Luciana t={t} x={540} y={930} s={1.05} f={HELP_L} /></g></g>
      <path d="M-150 -60 Q-240 0 -200 140 L-120 200 Z" fill="#c48c68" /><path d="M150 -20 Q230 40 190 160 L120 200 Z" fill="#c48c68" />
      {buzz && <g stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.9}><path d="M-160 -250 l-30 -30 M160 -250 l30 -30 M-175 -190 l-40 -8 M175 -190 l40 -8" /></g>}</g>
    <g transform={`translate(${880 + cup} 1530)`}><ellipse cx={0} cy={40} rx={110} ry={24} fill="#fff" stroke={INK} strokeWidth={6} /><path d="M-70 -60 H70 L58 34 Q0 50 -58 34 Z" fill="#fff" stroke={INK} strokeWidth={6} /><path d="M70 -40 q50 0 40 40 q-8 20 -44 20" fill="none" stroke={INK} strokeWidth={10} /><ellipse cx={0} cy={-58} rx={68} ry={12} fill="#5a3418" /></g>
  </V></Cam></>);
};

// «Luciana está desde el viernes en la finca de mi tía. Sin señal.» — el chat con la foto
const o07: S = ({t, w}) => {
  const s0 = L('o07').start - 0.4, sn = w('Sin') - 0.1; const ph = ease((t - s0 - 0.2) / 0.4); const sig = clamp((t - sn) / 0.2); const pop = 1 + 0.3 * Math.max(0, 1 - (t - sn) / 0.3);
  return (<><V bg="#232814">
    <rect x={0} y={0} width={1080} height={250} fill="#3c441d" /><circle cx={130} cy={150} r={62} fill={CORAL} stroke="#fff" strokeWidth={6} />
    <g transform="translate(130 150)"><path d="M0 0 L-26 -20 Q-34 0 -26 18 Z M0 0 L26 -20 Q34 0 26 18 Z" fill="#ff8fb8" stroke={INK} strokeWidth={3} /></g>
    <text x={225} y={140} fill="#fff" fontFamily={F} fontWeight={900} fontSize={52}>Luci</text><text x={225} y={195} fill="#d9dcc4" fontFamily={F} fontWeight={600} fontSize={34}>últ. vez: viernes 4:12 p. m.</text>
    <rect x={370} y={300} width={340} height={64} rx={32} fill="#4b5426" /><text x={540} y={344} fill="#fff" fontFamily={F} fontWeight={800} fontSize={32} textAnchor="middle">VIERNES 18 DIC</text>
    <g transform={`translate(0 ${(1 - ph) * 80})`} opacity={ph}>
      <rect x={70} y={400} width={720} height={860} rx={36} fill="#fff" />
      <clipPath id="fin"><rect x={94} y={424} width={672} height={700} rx={24} /></clipPath>
      <g clipPath="url(#fin)"><rect x={94} y={424} width={672} height={700} fill="#8fd0ef" />
        <path d="M94 820 Q250 640 420 760 Q560 600 766 720 V1124 H94 Z" fill="#4f8a3a" /><path d="M94 900 Q300 800 500 880 Q640 830 766 870 V1124 H94 Z" fill="#3a6e2c" />
        <g transform="translate(640 790)"><rect x={-70} y={0} width={140} height={110} fill="#f1e0b8" stroke={INK} strokeWidth={5} /><path d="M-95 0 L0 -70 L95 0 Z" fill="#c4502f" stroke={INK} strokeWidth={5} /><rect x={-20} y={50} width={40} height={60} fill="#7a4e2e" /></g>
        {[[170, 860], [250, 900]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><rect x={-6} y={-120} width={12} height={160} fill="#6d4c2a" /><path d="M0 -120 Q-80 -150 -110 -90 M0 -120 Q60 -170 110 -100 M0 -120 Q-30 -190 20 -200" stroke="#2f6a2a" strokeWidth={26} fill="none" strokeLinecap="round" /></g>)}
        <g transform="translate(430 1160) scale(0.62)"><Luciana t={t} x={0} y={-420} s={1} f={g(MOODS.calm, {mouth: 1, low: 0.5, lid: -0.3})} cap burn={1} /></g></g>
      <text x={100} y={1185} fill={INK} fontFamily={F} fontWeight={700} fontSize={36}>Llegué donde la tía. Aquí no entra</text><text x={100} y={1232} fill={INK} fontFamily={F} fontWeight={700} fontSize={36}>señal, nos vemos el 24</text>
    </g>
    {sig > 0 && <g transform={`translate(880 560) scale(${pop})`} opacity={sig}><circle cx={0} cy={0} r={120} fill="#fff" stroke={INK} strokeWidth={8} />
      {[0, 1, 2, 3].map(i => <rect key={i} x={-66 + i * 36} y={40 - i * 26} width={26} height={30 + i * 26} rx={5} fill="#b9b9b9" />)}<path d="M-80 -80 L80 80" stroke="#ff3d3d" strokeWidth={20} strokeLinecap="round" /></g>}
  </V></>);
};

// «¿con quién grabé esto?» — el video congelado al final del tres; zoom a los ojos; parpadea aunque está en pausa
const o08: S = ({t, w}) => {
  const s0 = L('o08').start - 0.4; const bl = blinkAt(t, L('o08').end + 0.15);
  return (<><Cam t={t} t0={s0} d={3.2} z0={1.02} z1={1.85} cx={540} cy={900}><Clip t={t * 0} f={ANNOY} blink={bl} /></Cam>
    <VideoUI vt={REC} total={TOTAL} mark={REC} paused /></>);
};
// «Y el video no se acaba en el tres. Hay un cuarto mensaje.»
const o09: S = ({t, w}) => {
  const s0 = L('o09').start - 0.4; const vt = REC + (t - s0); const f = mixF(ANNOY, g(MOODS.stare, {gx: -0.8}), (t - s0 - 0.2) / 0.5);
  const m4 = w('cuarto') - 0.1;
  return (<><Cam t={t} t0={s0} d={4} z0={1.0} z1={1.06} cx={540} cy={900}><Clip t={t} f={f} /></Cam><VideoUI vt={vt} total={TOTAL} mark={REC} />
    {t > m4 && <Letrero t={t} t0={m4} n="MENSAJE 4:" msg="" />}</>);
};
// «Es el uno otra vez. Pero ya no me mira a mí.» — sin subtítulo; los ojos pasan del hermano a la cámara
const o10: S = ({t, w}) => {
  const s0 = L('o10').start - 0.4; const vt = REC + (t - (L('o09').start - 0.4));
  const u = w('uno') - 0.05, pe = w('Pero'), mi = w('mí') + 0.2; const fin = mi + 0.25;
  let f = mixF(g(MOODS.stare, {gx: -0.8}), g(HELP_L, {gx: -0.8}), (t - u) / 0.3);
  if (t > pe) f = g(HELP_L, {gx: lerp(-0.8, 0, ease((t - pe) / (mi - pe))), tilt: lerp(-2, 0, ease((t - pe) / (mi - pe)))});
  const typed = clamp((t - u) / 0.5) * 7;
  const a = clamp((t - fin) / 0.3);
  return (<><Cam t={t} t0={pe} d={2.6} z0={1.0} z1={1.12} cx={540} cy={900}><Clip t={t} f={f} /></Cam><VideoUI vt={Math.min(vt, TOTAL - 0.5)} total={TOTAL} mark={REC} />
    <Letrero t={t} t0={s0} n="MENSAJE 4:" msg="AYÚDAME" typed={t < u ? 0 : typed} />
    {a > 0 && <div style={{position: 'absolute', top: 1420, width: 1080, textAlign: 'center', opacity: a, transform: `scale(${0.9 + 0.1 * a})`}}>
      <div style={{fontFamily: F, fontWeight: 900, fontSize: 92, color: '#fff', lineHeight: 1.1, WebkitTextStroke: '14px #000', paintOrder: 'stroke fill', textShadow: '0 8px 18px rgba(0,0,0,.6)'}}>…Y AHORA</div>
      <div style={{fontFamily: F, fontWeight: 900, fontSize: 110, color: '#ffd23a', lineHeight: 1.1, WebkitTextStroke: '16px #000', paintOrder: 'stroke fill', textShadow: '0 8px 18px rgba(0,0,0,.6)'}}>TE MIRA A TI</div></div>}</>);
};

export const TREND_OJOS: Record<number, Meta> = {
  1: {title: ['El trend de los ojos', ''], badge: '', audio: 'trend_ojos_p1.m4a', tl: TL1, grain: 0.05, vignette: 0.25, noEnd: true, noCut: true, capY: (t: number) => (t > L('o06').start - 0.4 && t < L('o07').start - 0.4 ? 1680 : 1440), endcard: ['', '', '', ''],
    keys: ['hermana', 'trend', 'ojos', 'tres', 'mensajes', 'hablar', 'uno', 'ayúdame', 'dos', 'lindo', 'fastidio', 'acerté', 'subimos', 'mamá', 'pálida', 'luciana', 'viernes', 'finca', 'señal', 'quién', 'grabé', 'video', 'cuarto', 'mensaje', 'otra', 'vez', 'mí'],
    scenes: {o01, o02: Mensajes, o03: Mensajes, o04: Mensajes, o05, o06, o07, o08, o09, o10}} as Meta,
};
