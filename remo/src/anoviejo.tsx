// Kit «año viejo» (24-dic, para el 26-dic: «El aviso del muñeco de año viejo»). Formato: AVISOS CLASIFICADOS del periódico del pueblo.
// Paleta NUEVA: papel periódico gris-beige con tinta negra y ESFERO AZUL; la esquina del pueblo al atardecer con cielo NARANJA-SALMÓN que pasa a CIRUELA,
// casas de bahareque BLANCAS con zócalo y puertas VERDE BOTELLA, bombillos amarillos.
// Pagina (página de clasificados de «LA CAMPANA»: `year` 2024/2025/2026, `who` julio/ofelia/marcela = el aviso grande con su foto en medio tono, `k` 0→1 el esfero
//   azul encierra el aviso, `hands` las manos de Marcela sosteniendo el periódico, `tremble`), AVISO_XY (dónde queda el aviso, para hacer zoom),
// Esquina (la esquina del pueblo: `dusk` 0 salmón → 1 ciruela, `who` marcela/julio/ofelia/none = qué muñeco está en la silla, `left` lo que quedó en la silla vacía
//   julio = sombrero / ofelia = gafas, `ash` montoncito de ceniza con humo, `others` muñecos a la venta en las otras puertas, `b` respiración 0→1),
// Muneco (muñeco de año viejo sentado en silla plástica: cara de costal, ojos de botón cosidos, boca cosida con hilo rojo, sombrero de paja, aserrín por los puños y el cuello;
//   `clothes` marcela (chaqueta roja) / julio (ruana café) / ofelia (chal morado + gafas), `b` 0→1 cuánto tiene el pecho inflado, `tag` cartelito SE VENDE, `gray` para la foto del aviso),
// Pecho (primer plano del pecho bajo la chaqueta roja: `b` respiración, aserrín que cae en cada respiro con `t`), Marcela (de frente, se abraza los brazos: flequillo y moño alto,
//   candongas, camiseta blanca; `mood` calm/worry/fear, `shiver`), Cuarto (su pieza con el armario abierto y el gancho vacío), breath(t, t0) (respiración lenta 0→1, período 2,1 s).
import React from 'react';
import {clamp, ease} from './kit';
export const INK = '#1d1a1f';
export const PAPEL = '#dcd5c4', PAPEL2 = '#c9c1ad', AZUL = '#2346c8', SALMON = '#f39a78', NARANJA = '#f7b267', CIRUELA = '#5b2a52', CIRUELA2 = '#3a1c3a',
  VERDE = '#1f5a3e', VERDE2 = '#153f2c', CAL = '#f2ede2', AMA = '#ffd65c', ROJO = '#d8262e', ROJO2 = '#a51920', COSTAL = '#b8925a', COSTAL2 = '#94713f', ASERRIN = '#d9b27a';
export const lerp = (a: number, b: number, k: number) => a + (b - a) * clamp(k);
export const rnd = (i: number) => { const x = Math.sin(i * 91.7 + 7.3) * 43758.5453; return x - Math.floor(x); };
const SERIF = 'Gelasio', HEAD = 'Archivo Black';
// respiración: 0 = vacío, 1 = pecho lleno; período 2,1 s desde t0 (antes de t0 queda en 0)
export const breath = (t: number, t0 = 0, per = 2.1) => t < t0 ? 0 : 0.5 - 0.5 * Math.cos(((t - t0) / per) * Math.PI * 2);
const mix = (a: string, b: string, k: number) => { const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * clamp(k)).toString(16).padStart(2, '0')).join(''); };

// ---------- muñeco de año viejo, sentado. Origen = centro del asiento ----------
type Ropa = 'marcela' | 'julio' | 'ofelia';
export const Muneco: React.FC<{t: number; x: number; y: number; s?: number; clothes?: Ropa; b?: number; tag?: boolean; gray?: boolean; chair?: boolean; lean?: number}> =
  ({t, x, y, s = 1, clothes = 'marcela', b = 0, tag = true, gray = false, chair = true, lean = -4}) => {
  const up = b * 10, sw = 1 + b * 0.045;
  const jac = clothes === 'marcela' ? ROJO : clothes === 'julio' ? '#7a5234' : '#6a4f86';
  const jac2 = clothes === 'marcela' ? ROJO2 : clothes === 'julio' ? '#5a3a22' : '#4d3866';
  const g = gray ? 'url(#gris)' : undefined;
  return (<g transform={`translate(${x},${y}) scale(${s})`} filter={g}>
    {chair && <g>{/* silla plástica blanca */}
      <path d="M-200 -560 Q-210 -640 -120 -650 L120 -650 Q210 -640 200 -560 L185 -40 L-185 -40 Z" fill="#f4f4f0" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      {[-110, -40, 30, 100].map(k => <rect key={k} x={k} y={-600} width={16} height={180} rx={8} fill="#d9d9d2" />)}
      <path d="M-215 -40 H215 L205 20 H-205 Z" fill="#e8e8e2" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <path d="M-190 20 L-230 330 M190 20 L230 330 M-150 20 L-130 300 M150 20 L130 300" stroke="#e8e8e2" strokeWidth={30} strokeLinecap="round" />
      <path d="M-190 20 L-230 330 M190 20 L230 330" stroke={INK} strokeWidth={6} fill="none" opacity={0.6} /></g>}
    {/* piernas: bluyín viejo relleno, rodillas al frente, medias de lana */}
    <path d="M-120 -30 Q-140 120 -150 300 L-70 305 Q-60 150 -30 -20 Z" fill="#3c5576" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M120 -30 Q140 120 150 300 L70 305 Q60 150 30 -20 Z" fill="#3c5576" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M-160 295 Q-110 280 -60 300 L-55 345 Q-120 365 -175 345 Z M160 295 Q110 280 60 300 L55 345 Q120 365 175 345 Z" fill="#3b2a22" stroke={INK} strokeWidth={8} />
    {[[-110, 300], [110, 300]].map(([cx, cy], i) => <g key={i}>{[...Array(6)].map((_, k) => <path key={k} d={`M${cx - 30 + k * 12} ${cy - 2} l${rnd(i * 9 + k) * 10 - 5} -16`} stroke={ASERRIN} strokeWidth={5} strokeLinecap="round" />)}</g>)}
    {/* torso: se ensancha y sube al respirar */}
    <g transform={`rotate(${lean}) translate(0,${-up})`}>
      <g transform={`translate(0,-40) scale(${sw},1) translate(0,40)`}>
        <path d="M-175 -40 Q-200 -300 -150 -430 Q-60 -470 0 -470 Q60 -470 150 -430 Q200 -300 175 -40 Z" fill={jac} stroke={INK} strokeWidth={11} strokeLinejoin="round" />
        {clothes === 'marcela' && <g><path d="M0 -460 V-40" stroke="#3b0b0e" strokeWidth={8} />{[...Array(14)].map((_, k) => <rect key={k} x={-7} y={-450 + k * 29} width={14} height={8} fill="#c9c9c9" />)}
          <path d="M-150 -250 Q-120 -230 -80 -250 M150 -250 Q120 -230 80 -250" stroke={jac2} strokeWidth={8} fill="none" />
          <rect x={-130} y={-170} width={80} height={14} rx={6} fill={jac2} /><rect x={50} y={-170} width={80} height={14} rx={6} fill={jac2} />
          <path d="M-150 -430 Q-80 -380 -20 -460 L0 -460 L20 -460 Q80 -380 150 -430" fill={jac2} stroke={INK} strokeWidth={8} strokeLinejoin="round" /></g>}
        {clothes === 'julio' && <g>{/* ruana café con flecos */}
          <path d="M-210 -440 Q0 -500 210 -440 L240 -120 Q0 -60 -240 -120 Z" fill={jac} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          {[...Array(16)].map((_, k) => <path key={k} d={`M${-230 + k * 30} ${-118 + Math.abs(k - 7.5) * -3} v40`} stroke={jac2} strokeWidth={7} strokeLinecap="round" />)}
          <path d="M-200 -380 H200 M-215 -300 H215" stroke={jac2} strokeWidth={9} /></g>}
        {clothes === 'ofelia' && <g>{/* chal morado tejido */}
          <path d="M-190 -440 Q0 -400 190 -440 L80 -150 Q0 -120 -80 -150 Z" fill={jac} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          {[...Array(7)].map((_, k) => <path key={k} d={`M${-150 + k * 50} -420 l25 60 l25 -60`} stroke={jac2} strokeWidth={6} fill="none" />)}
          <path d="M-60 -170 l-20 60 M0 -140 v70 M60 -170 l20 60" stroke={jac2} strokeWidth={7} strokeLinecap="round" /></g>}
      </g>
      {/* brazos caídos con aserrín por los puños */}
      {[-1, 1].map(sd => <g key={sd}>
        <path d={`M${sd * 155} -420 Q${sd * 215} -250 ${sd * 205} -60 L${sd * 140} -60 Q${sd * 150} -250 ${sd * 120} -380 Z`} fill={jac} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <ellipse cx={sd * 172} cy={-58} rx={36} ry={14} fill={jac2} stroke={INK} strokeWidth={6} />
        {[...Array(9)].map((_, k) => <circle key={k} cx={sd * 172 + (rnd(k + sd * 5) - 0.5) * 50} cy={-48 + rnd(k * 3 + sd) * 26} r={6 + rnd(k) * 5} fill={ASERRIN} stroke={INK} strokeWidth={2} />)}
      </g>)}
      {/* cuello amarrado con cabuya y aserrín */}
      <rect x={-46} y={-520} width={92} height={70} fill={COSTAL2} stroke={INK} strokeWidth={8} />
      <path d="M-55 -490 Q0 -470 55 -490" stroke="#c8a96a" strokeWidth={14} fill="none" strokeLinecap="round" />
      {[...Array(8)].map((_, k) => <circle key={k} cx={-40 + k * 11} cy={-460 + rnd(k + 40) * 10} r={7} fill={ASERRIN} stroke={INK} strokeWidth={2} />)}
      {/* cabeza de costal, un poco ladeada */}
      <g transform="translate(0,-640) rotate(6)">
        <path d="M-150 -40 Q-160 -170 -40 -180 Q110 -190 150 -80 Q175 40 120 120 Q20 175 -80 140 Q-170 90 -150 -40 Z" fill={COSTAL} stroke={INK} strokeWidth={11} strokeLinejoin="round" />
        {[...Array(9)].map((_, k) => <path key={k} d={`M-140 ${-130 + k * 32} Q0 ${-140 + k * 32} 150 ${-125 + k * 32}`} stroke={COSTAL2} strokeWidth={3} fill="none" opacity={0.55} />)}
        {[...Array(9)].map((_, k) => <path key={'v' + k} d={`M${-120 + k * 32} -170 Q${-130 + k * 32} 0 ${-115 + k * 32} 150`} stroke={COSTAL2} strokeWidth={3} fill="none" opacity={0.4} />)}
        {/* costura de la cabeza */}
        <path d="M-60 -175 Q-20 -60 -70 140" stroke="#5a3a1e" strokeWidth={5} fill="none" strokeDasharray="14 10" />
        {/* ojos de botón cosidos */}
        {[[-62, -20, 40], [62, -28, 34]].map(([cx, cy, r], i) => <g key={i}>
          <circle cx={cx} cy={cy} r={r} fill="#141114" stroke={INK} strokeWidth={6} /><circle cx={cx} cy={cy} r={r - 9} fill="none" stroke="#2c282c" strokeWidth={4} />
          {[[-8, -8], [8, -8], [-8, 8], [8, 8]].map(([dx, dy], k) => <circle key={k} cx={cx + dx} cy={cy + dy} r={4} fill={COSTAL2} />)}
          <path d={`M${cx - 10} ${cy - 10} L${cx + 10} ${cy + 10} M${cx + 10} ${cy - 10} L${cx - 10} ${cy + 10}`} stroke="#e8dcc0" strokeWidth={4} strokeLinecap="round" /></g>)}
        {/* boca cosida con hilo rojo */}
        <path d="M-70 75 Q0 100 75 70" stroke="#5a3a1e" strokeWidth={6} fill="none" />
        {[...Array(8)].map((_, k) => { const xx = -62 + k * 18; return <path key={k} d={`M${xx} ${62 + Math.abs(k - 3.5) * -1.5} l6 30`} stroke={ROJO} strokeWidth={6} strokeLinecap="round" />; })}
        {clothes === 'ofelia' && <g>{/* gafas de doña Ofelia */}
          <circle cx={-62} cy={-20} r={52} fill="none" stroke="#3a2a4a" strokeWidth={9} /><circle cx={62} cy={-28} r={48} fill="none" stroke="#3a2a4a" strokeWidth={9} />
          <path d="M-12 -26 Q0 -36 14 -28 M-114 -24 L-150 -40 M110 -32 L148 -46" stroke="#3a2a4a" strokeWidth={8} fill="none" /></g>}
        {/* sombrero de paja */}
        {clothes !== 'ofelia' && <g transform="translate(0,-150) rotate(-4)">
          <ellipse cx={0} cy={20} rx={clothes === 'julio' ? 250 : 230} ry={48} fill="#e1b95e" stroke={INK} strokeWidth={10} />
          <path d="M-120 20 Q-130 -110 0 -115 Q130 -110 120 20 Z" fill="#e8c46c" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <path d="M-122 -5 Q0 15 122 -5 L120 20 Q0 40 -120 20 Z" fill={clothes === 'julio' ? '#1b1b1b' : '#8a2b3a'} stroke={INK} strokeWidth={6} />
          {[...Array(7)].map((_, k) => <path key={k} d={`M${-100 + k * 33} -80 Q${-95 + k * 33} -30 ${-102 + k * 33} 0`} stroke="#c49a45" strokeWidth={4} fill="none" />)}
          {[...Array(10)].map((_, k) => <path key={'r' + k} d={`M${-215 + k * 46} 30 l${(rnd(k) - 0.5) * 20} ${28 + rnd(k + 3) * 20}`} stroke="#c49a45" strokeWidth={5} strokeLinecap="round" />)}</g>}
        {clothes === 'ofelia' && <path d="M-150 -60 Q-170 -190 0 -195 Q170 -190 150 -70 Q110 -150 0 -150 Q-110 -150 -150 -60 Z" fill="#8f8f9a" stroke={INK} strokeWidth={9} />}
      </g>
    </g>
    {tag && <g transform={`translate(-20,40) rotate(${Math.sin(t * 1.4) * 3})`}>
      <path d="M-40 -60 L0 0 M40 -60 L0 0" stroke="#7a6a50" strokeWidth={4} />
      <rect x={-95} y={0} width={190} height={92} rx={6} fill="#c7a06a" stroke={INK} strokeWidth={6} />
      <text x={0} y={40} textAnchor="middle" fontFamily={HEAD} fontSize={34} fill={INK}>SE VENDE</text>
      <text x={0} y={78} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={28} fill={INK}>barato</text></g>}
  </g>);
};

// ---------- la esquina del pueblo al atardecer ----------
const Casa: React.FC<{x: number; w: number; h: number; door?: boolean; win?: boolean; light?: number; zoc?: string}> = ({x, w, h, door = true, win = true, light = 1, zoc = VERDE}) => (<g>
  <rect x={x} y={1380 - h} width={w} height={h} fill={CAL} stroke={INK} strokeWidth={9} />
  {[...Array(5)].map((_, k) => <path key={k} d={`M${x + 20 + rnd(x + k) * (w - 60)} ${1380 - h + 40 + rnd(k * 7 + x) * (h - 160)} q20 6 40 -4`} stroke="#d8d0bf" strokeWidth={5} fill="none" />)}
  <rect x={x} y={1290} width={w} height={90} fill={zoc} stroke={INK} strokeWidth={8} />
  <path d={`M${x - 40} ${1380 - h} L${x + w / 2} ${1380 - h - 110} L${x + w + 40} ${1380 - h} Z`} fill="#b4553a" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
  {[...Array(Math.floor(w / 40))].map((_, k) => <path key={'t' + k} d={`M${x - 20 + k * 40} ${1380 - h - 8} q20 -14 40 0`} stroke="#8f3f2a" strokeWidth={6} fill="none" />)}
  {door && <g><rect x={x + w * 0.3} y={1380 - 360} width={w * 0.4} height={360} fill={VERDE} stroke={INK} strokeWidth={9} />
    <path d={`M${x + w * 0.5} ${1020} V1380`} stroke={VERDE2} strokeWidth={8} />
    {[0, 1, 2].map(k => <rect key={k} x={x + w * 0.33} y={1050 + k * 105} width={w * 0.14} height={80} fill={VERDE2} />)}
    {[0, 1, 2].map(k => <rect key={'b' + k} x={x + w * 0.53} y={1050 + k * 105} width={w * 0.14} height={80} fill={VERDE2} />)}</g>}
  {win && <g><rect x={x + w * 0.06} y={1380 - h + 70} width={w * 0.2} height={150} fill={light > 0.5 ? '#ffd98a' : '#3a2a3a'} stroke={INK} strokeWidth={7} />
    {[0, 1, 2].map(k => <path key={k} d={`M${x + w * 0.06 + (k + 1) * w * 0.05} ${1380 - h + 70} v150`} stroke={INK} strokeWidth={5} />)}</g>}
</g>);
export const Esquina: React.FC<{t: number; dusk?: number; who?: Ropa | 'none'; left?: 'julio' | 'ofelia' | 'none'; ash?: number; others?: boolean; b?: number; mx?: number; ms?: number}> =
  ({t, dusk = 0, who = 'marcela', left = 'none', ash = 0, others = true, b = 0, mx = 560, ms = 1}) => {
  const top = mix('#f6a06e', CIRUELA2, dusk), mid = mix(SALMON, CIRUELA, dusk), low = mix(NARANJA, '#a65a6e', dusk);
  return (<g>
    <defs><linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="0.55" stopColor={mid} /><stop offset="1" stopColor={low} /></linearGradient>
      <radialGradient id="bombi"><stop offset="0" stopColor="#fff3b0" stopOpacity={0.95} /><stop offset="0.35" stopColor={AMA} stopOpacity={0.5} /><stop offset="1" stopColor={AMA} stopOpacity={0} /></radialGradient></defs>
    <rect x={-300} y={-300} width={1680} height={2520} fill="url(#cielo)" />
    {dusk < 0.6 && <circle cx={180} cy={760} r={90} fill="#ffd08a" opacity={0.8 * (1 - dusk)} />}
    {/* torre de la iglesia al fondo */}
    <g opacity={0.9}><rect x={70} y={430} width={150} height={520} fill={mix('#c88a7a', '#4a2848', dusk)} /><path d="M50 430 L145 300 L240 430 Z" fill={mix('#b0705e', '#3a1c3a', dusk)} />
      <path d="M145 250 V310 M125 270 H165" stroke={mix('#b0705e', '#3a1c3a', dusk)} strokeWidth={10} /><circle cx={145} cy={520} r={34} fill={mix('#f0d8c0', '#6a4a60', dusk)} /></g>
    <Casa x={-60} w={420} h={480} door={false} light={dusk} zoc="#2c6a8a" />
    <Casa x={360} w={500} h={560} light={dusk} />
    <Casa x={860} w={420} h={460} light={dusk} zoc="#8a2d3a" />
    {/* cable con bombillos */}
    <path d="M-40 840 Q540 980 1120 830" stroke={INK} strokeWidth={5} fill="none" />
    {[...Array(11)].map((_, i) => { const x = -10 + i * 110, y = 840 + Math.sin((i / 10) * Math.PI) * 125 + 10; const on = 0.75 + 0.25 * Math.sin(t * 3 + i * 1.7);
      return <g key={i}><circle cx={x} cy={y + 18} r={60} fill="url(#bombi)" opacity={(0.35 + 0.65 * dusk) * on} /><circle cx={x} cy={y + 18} r={14} fill={AMA} stroke={INK} strokeWidth={4} /></g>; })}
    {/* andén y calle */}
    <rect x={-300} y={1380} width={1680} height={140} fill="#bdb3a6" stroke={INK} strokeWidth={8} />
    <rect x={-300} y={1520} width={1680} height={700} fill={mix('#8a7d76', '#3d3340', dusk)} />
    {[...Array(9)].map((_, i) => <path key={i} d={`M${-200 + i * 170} 1520 L${-260 + i * 190} 2200`} stroke={mix('#7a6d66', '#332a35', dusk)} strokeWidth={5} />)}
    {/* muñecos a la venta en las otras puertas (chiquitos, lejos) */}
    {others && <g opacity={0.95}>
      <Muneco t={t + 2} x={130} y={1300} s={0.33} clothes="julio" tag={false} lean={-10} />
      <Muneco t={t + 5} x={990} y={1300} s={0.31} clothes="ofelia" tag={false} lean={8} /></g>}
    {/* la silla de la esquina */}
    {who !== 'none' ? <Muneco t={t} x={mx} y={1300} s={ms} clothes={who} b={b} /> :
      <g transform={`translate(${mx},1300) scale(${ms})`}>
        <path d="M-200 -560 Q-210 -640 -120 -650 L120 -650 Q210 -640 200 -560 L185 -40 L-185 -40 Z" fill="#f4f4f0" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        {[-110, -40, 30, 100].map(k => <rect key={k} x={k} y={-600} width={16} height={180} rx={8} fill="#d9d9d2" />)}
        <path d="M-215 -40 H215 L205 20 H-205 Z" fill="#e8e8e2" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <path d="M-190 20 L-230 330 M190 20 L230 330 M-150 20 L-130 300 M150 20 L130 300" stroke="#e8e8e2" strokeWidth={30} strokeLinecap="round" />
        {left === 'julio' && <g transform="translate(-10,-60) rotate(-8)"><ellipse cx={0} cy={0} rx={200} ry={42} fill="#e1b95e" stroke={INK} strokeWidth={9} />
          <path d="M-105 0 Q-115 -105 0 -110 Q115 -105 105 0 Z" fill="#e8c46c" stroke={INK} strokeWidth={9} /><path d="M-106 -20 Q0 -2 106 -20 L105 0 Q0 18 -105 0 Z" fill="#1b1b1b" /></g>}
        {left === 'ofelia' && <g transform="translate(0,-62)"><circle cx={-50} cy={-20} r={42} fill="none" stroke="#3a2a4a" strokeWidth={9} /><circle cx={50} cy={-20} r={42} fill="none" stroke="#3a2a4a" strokeWidth={9} />
          <path d="M-8 -24 Q0 -34 8 -24 M-92 -20 L-140 0 M92 -20 L140 0" stroke="#3a2a4a" strokeWidth={8} fill="none" /></g>}
      </g>}
    {ash > 0 && <g opacity={ash} transform={`translate(${mx},1600)`}>
      <ellipse cx={0} cy={0} rx={240} ry={40} fill="#2a2426" /><ellipse cx={-30} cy={-14} rx={150} ry={28} fill="#4a4245" />
      {[...Array(10)].map((_, k) => <circle key={k} cx={-160 + rnd(k) * 320} cy={-10 + rnd(k + 9) * 20} r={6 + rnd(k + 4) * 8} fill={k % 3 ? '#6a6063' : '#ff7a3a'} />)}
      {[0, 1, 2].map(k => { const p = ((t * 0.35 + k / 3) % 1); return <path key={k} d={`M${-40 + k * 40} -20 q${30 * Math.sin(t + k)} -${80 + p * 140} ${-10} -${160 + p * 240}`} stroke="#d8d0d4" strokeWidth={14 - p * 8} fill="none" opacity={0.5 * (1 - p)} strokeLinecap="round" />; })}</g>}
  </g>);
};

// ---------- la página de clasificados ----------
export const AVISO_XY = {x: 540, y: 980};
const LIN = (x: number, y: number, w: number, n: number, seed: number, lh = 30) => [...Array(n)].map((_, k) =>
  <rect key={k} x={x} y={y + k * lh} width={w * (k === n - 1 ? 0.35 + rnd(seed + k) * 0.4 : 0.82 + rnd(seed + k) * 0.18)} height={11} fill="#5a5550" opacity={0.75} />);
const Chico: React.FC<{x: number; y: number; t1: string; t2: string; seed: number}> = ({x, y, t1, t2, seed}) => (<g>
  <rect x={x} y={y} width={300} height={190} fill="none" stroke="#6a655e" strokeWidth={3} />
  <text x={x + 14} y={y + 40} fontFamily={HEAD} fontSize={28} fill={INK}>{t1}</text>
  <text x={x + 14} y={y + 74} fontFamily={SERIF} fontSize={24} fill="#333">{t2}</text>
  {LIN(x + 14, y + 96, 270, 3, seed, 28)}</g>);
export const Pagina: React.FC<{t: number; year: number; who: Ropa; k?: number; hands?: number; tremble?: number}> = ({t, year, who, k = 0, hands = 0, tremble = 0}) => {
  const nombre = who === 'julio' ? 'DON JULIO' : who === 'ofelia' ? 'DOÑA OFELIA' : 'MARCELA';
  const dia = year === 2024 ? 'Martes 24 de diciembre de 2024' : year === 2025 ? 'Viernes 26 de diciembre de 2025' : 'Sábado 26 de diciembre de 2026';
  const jx = tremble * Math.sin(t * 37) * 5, jy = tremble * Math.cos(t * 29) * 4;
  // círculo de esfero azul: dos vueltas a mano alzada
  const R = [...Array(73)].map((_, i) => { const a = -2.2 + (i / 72) * Math.PI * 2 * 1.15; const r = 1 + 0.03 * Math.sin(i * 0.7) + (i / 72) * 0.04;
    return `${i ? 'L' : 'M'}${(AVISO_XY.x + Math.cos(a) * 425 * r).toFixed(1)} ${(AVISO_XY.y + Math.sin(a) * 290 * r).toFixed(1)}`; }).join(' ');
  return (<g transform={`translate(${jx},${jy})`}>
    <defs><filter id="gris"><feColorMatrix type="saturate" values="0" /><feComponentTransfer><feFuncR type="linear" slope="0.8" intercept="0.08" /><feFuncG type="linear" slope="0.8" intercept="0.07" /><feFuncB type="linear" slope="0.75" intercept="0.06" /></feComponentTransfer></filter>
      <pattern id="trama" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="1.6" fill="#000" opacity="0.28" /></pattern></defs>
    <rect x={-200} y={-200} width={1480} height={2320} fill="#2b2230" />
    <rect x={30} y={60} width={1020} height={1820} fill={PAPEL} />
    <rect x={30} y={60} width={1020} height={1820} fill="url(#trama)" opacity={0.25} />
    {[...Array(6)].map((_, i) => <path key={i} d={`M30 ${300 + i * 260} Q540 ${310 + i * 260 + (rnd(i) - 0.5) * 30} 1050 ${300 + i * 260}`} stroke={PAPEL2} strokeWidth={2} fill="none" />)}
    {/* cabezote */}
    <text x={540} y={210} textAnchor="middle" fontFamily={HEAD} fontSize={124} fill={INK} letterSpacing={6}>LA CAMPANA</text>
    <path d="M70 240 H1010 M70 252 H1010" stroke={INK} strokeWidth={4} />
    <text x={540} y={292} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize={32} fill="#333">El periódico del pueblo · {dia}</text>
    <rect x={70} y={318} width={940} height={66} fill={INK} />
    <text x={540} y={366} textAnchor="middle" fontFamily={HEAD} fontSize={46} fill={PAPEL} letterSpacing={10}>CLASIFICADOS</text>
    {/* avisos chiquitos alrededor */}
    <Chico x={70} y={410} t1="SE ARRIENDA" t2="pieza con baño, cerca al parque" seed={1} />
    <Chico x={390} y={410} t1="VENDO MARRANO" t2="gordo, para la lechona" seed={2} />
    <Chico x={710} y={410} t1="CLASES" t2="de guitarra y tiple" seed={3} />
    <Chico x={70} y={1360} t1="COMPRO" t2="chatarra y botellas" seed={4} />
    <Chico x={390} y={1360} t1="SE NECESITA" t2="señora para oficios" seed={5} />
    <Chico x={710} y={1360} t1="PÓLVORA" t2="NO. Pregunte por Nelson" seed={6} />
    {LIN(70, 1590, 940, 8, 9 + year, 34)}
    {/* el aviso grande */}
    <rect x={110} y={680} width={860} height={600} fill="#e7e1d2" stroke={INK} strokeWidth={6} />
    <text x={540} y={756} textAnchor="middle" fontFamily={HEAD} fontSize={60} fill={INK}>VENDO MUÑECO</text>
    <text x={540} y={822} textAnchor="middle" fontFamily={HEAD} fontSize={60} fill={INK}>DE AÑO VIEJO</text>
    <g clipPath="url(#fotoClip)">
      <clipPath id="fotoClip"><rect x={140} y={850} width={330} height={400} /></clipPath>
      <rect x={140} y={850} width={330} height={400} fill="#b9b2a4" />
      <Muneco t={0} x={305} y={1170} s={0.42} clothes={who} gray tag={false} />
      <rect x={140} y={850} width={330} height={400} fill="url(#trama)" opacity={0.6} />
    </g>
    <rect x={140} y={850} width={330} height={400} fill="none" stroke={INK} strokeWidth={4} />
    <text x={500} y={900} fontFamily={SERIF} fontWeight={700} fontSize={40} fill={INK}>Ya relleno.</text>
    <text x={500} y={952} fontFamily={SERIF} fontSize={36} fill={INK}>Listo para el 31.</text>
    <text x={500} y={1030} fontFamily={HEAD} fontSize={40} fill={INK}>CON LA ROPA</text>
    <text x={500} y={1086} fontFamily={HEAD} fontSize={who === 'ofelia' ? 40 : 46} fill={who === 'marcela' ? ROJO2 : INK}>DE {nombre}</text>
    <text x={500} y={1160} fontFamily={SERIF} fontStyle="italic" fontSize={30} fill="#333">Informes: la esquina</text>
    <text x={500} y={1200} fontFamily={SERIF} fontStyle="italic" fontSize={30} fill="#333">del parque. Barato.</text>
    {/* esfero azul */}
    {k > 0 && <path d={R} stroke={AZUL} strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp(k)} opacity={0.92} />}
    {/* manos que sostienen el periódico */}
    {hands > 0 && <g opacity={hands}>{[-1, 1].map(sd => <g key={sd} transform={`translate(${540 + sd * 430},1290) scale(${sd},1)`}>
      <path d="M0 -150 Q-60 -170 -80 -110 L-90 60 Q-60 120 10 110 L60 110 L60 -150 Z" fill="#c68d62" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      {[0, 1, 2, 3].map(f => <path key={f} d={`M-70 ${-110 + f * 40} Q-30 ${-120 + f * 40} 10 ${-100 + f * 40}`} stroke="#a8714a" strokeWidth={6} fill="none" />)}
      <path d="M-78 -40 Q-100 -70 -60 -80" stroke="#a8714a" strokeWidth={6} fill="none" /></g>)}</g>}
  </g>);
};

// ---------- primer plano del pecho que respira ----------
export const Pecho: React.FC<{t: number; b: number; t0: number}> = ({t, b, t0}) => {
  const sw = 1 + b * 0.06, up = b * 30;
  return (<g>
    <rect x={-200} y={-200} width={1480} height={2320} fill={mix(CIRUELA, '#24102a', 0.45)} />
    {/* espaldar de la silla plástica detrás */}
    <path d="M60 2000 L60 300 Q60 180 200 170 L880 170 Q1020 180 1020 300 L1020 2000 Z" fill="#e4e4de" stroke={INK} strokeWidth={14} />
    {[230, 400, 570, 740].map(k => <rect key={k} x={k} y={260} width={40} height={420} rx={20} fill="#c9c9c2" />)}
    <g transform={`translate(540,${1250 - up}) scale(${sw},${1 + b * 0.025}) translate(-540,-1250)`}>
      {/* brazos a los lados */}
      {[-1, 1].map(sd => <path key={sd} d={`M${540 + sd * 400} 640 Q${540 + sd * 560} 1000 ${540 + sd * 540} 2000 L${540 + sd * 360} 2000 Q${540 + sd * 380} 1100 ${540 + sd * 300} 760 Z`} fill={ROJO2} stroke={INK} strokeWidth={14} strokeLinejoin="round" />)}
      {/* torso con hombros caídos */}
      <path d="M160 2000 Q150 1100 190 800 Q230 640 400 600 Q470 585 540 585 Q610 585 680 600 Q850 640 890 800 Q930 1100 920 2000 Z" fill={ROJO} stroke={INK} strokeWidth={16} strokeLinejoin="round" />
      <path d="M540 640 V2000" stroke="#3b0b0e" strokeWidth={14} />
      {[...Array(28)].map((_, k) => <rect key={k} x={528} y={660 + k * 48} width={24} height={13} fill="#c9c9c9" />)}
      {/* cuello de la chaqueta */}
      <path d="M380 610 Q430 760 520 650 L540 660 L560 650 Q650 760 700 610 L660 560 Q540 600 420 560 Z" fill={ROJO2} stroke={INK} strokeWidth={14} strokeLinejoin="round" />
      {/* bolsillos y arrugas que se estiran con el pecho */}
      <path d="M260 1500 L440 1480 M640 1480 L820 1500" stroke={ROJO2} strokeWidth={14} strokeLinecap="round" />
      {[0, 1, 2].map(k => <path key={k} d={`M${250 + k * 50} ${860 + k * 110} Q${340 + k * 40} ${830 + k * 110 - b * 24} ${450} ${880 + k * 110}`} stroke={ROJO2} strokeWidth={9} fill="none" opacity={1 - b * 0.7} />)}
      {[0, 1, 2].map(k => <path key={'d' + k} d={`M${830 - k * 50} ${860 + k * 110} Q${740 - k * 40} ${830 + k * 110 - b * 24} ${630} ${880 + k * 110}`} stroke={ROJO2} strokeWidth={9} fill="none" opacity={1 - b * 0.7} />)}
      {/* cuello de costal con cabuya y aserrín */}
      <path d="M455 600 L450 420 L630 420 L625 600 Z" fill={COSTAL2} stroke={INK} strokeWidth={14} />
      <path d="M430 520 Q540 550 650 520" stroke="#c8a96a" strokeWidth={28} fill="none" strokeLinecap="round" />
      {[...Array(16)].map((_, k) => <circle key={k} cx={445 + k * 12} cy={575 + rnd(k + 7) * 30} r={10 + rnd(k) * 7} fill={ASERRIN} stroke={INK} strokeWidth={3} />)}
      {/* la quijada de costal con la boca cosida, cortada por arriba del cuadro */}
      <path d="M180 -40 Q170 330 330 410 Q540 480 750 410 Q910 330 900 -40 Z" fill={COSTAL} stroke={INK} strokeWidth={14} />
      {[...Array(8)].map((_, k) => <path key={k} d={`M200 ${20 + k * 50} Q540 ${10 + k * 50} 880 ${20 + k * 50}`} stroke={COSTAL2} strokeWidth={4} fill="none" opacity={0.5} />)}
      <path d="M340 230 Q540 290 740 220" stroke="#5a3a1e" strokeWidth={9} fill="none" />
      {[...Array(10)].map((_, k) => <path key={k} d={`M${360 + k * 40} ${205 + Math.abs(k - 4.5) * -2} l14 62`} stroke={ROJO} strokeWidth={11} strokeLinecap="round" />)}
    </g>
    {/* aserrín que cae del cuello y de los puños al soltar el aire */}
    {t > t0 && [...Array(44)].map((_, i) => { const per = 2.1; const cyc = Math.floor((t - t0) / per); const ph = ((t - t0) % per) / per; if (ph < 0.5) return null;
      const q = (ph - 0.5) * 2; const src = i % 3; const x0 = src === 0 ? 460 + rnd(i + cyc * 31) * 160 : src === 1 ? 120 + rnd(i) * 80 : 880 + rnd(i) * 80;
      const y0 = src === 0 ? 600 - up : 1700; const fall = q * q * (src === 0 ? 1300 : 300) * (0.7 + rnd(i) * 0.6);
      return <circle key={i} cx={x0 + (rnd(i * 5) - 0.5) * q * 160} cy={y0 + fall} r={7 + rnd(i * 3) * 8} fill={ASERRIN} stroke={INK} strokeWidth={2} opacity={1 - q * 0.6} />; })}
  </g>);
};
// ---------- Marcela (de frente, se abraza los brazos) y su pieza ----------
export const Cuarto: React.FC<{t: number}> = ({t}) => (<g>
  <rect x={-200} y={-200} width={1480} height={2320} fill="#e9dcc4" />
  <rect x={-200} y={1500} width={1480} height={800} fill="#a8573c" />
  {[...Array(10)].map((_, i) => <path key={i} d={`M${-200 + i * 160} 1500 V2200`} stroke="#8e4630" strokeWidth={5} />)}
  {/* armario abierto con el gancho vacío */}
  <g transform="translate(560,380)">
    <rect x={0} y={0} width={480} height={1120} fill="#7a4a2a" stroke={INK} strokeWidth={10} />
    <rect x={30} y={30} width={420} height={1060} fill="#2e1d16" />
    <path d="M30 120 H450" stroke="#9a9a9a" strokeWidth={10} />
    {/* ropa colgada y el gancho vacío en el medio */}
    <g transform="translate(110,120)"><path d="M0 0 q-14 -26 8 -34" stroke="#bdbdbd" strokeWidth={6} fill="none" /><path d="M-70 40 L0 10 L70 40 L60 380 L-60 380 Z" fill="#4a6ea8" stroke={INK} strokeWidth={6} /></g>
    <g transform={`translate(240,120) rotate(${Math.sin(t * 2.2) * 6})`}><path d="M0 0 q-14 -26 8 -34" stroke="#bdbdbd" strokeWidth={6} fill="none" /><path d="M-80 50 L0 10 L80 50 Z" fill="none" stroke="#d0d0d0" strokeWidth={8} strokeLinejoin="round" /></g>
    <g transform="translate(370,120)"><path d="M0 0 q-14 -26 8 -34" stroke="#bdbdbd" strokeWidth={6} fill="none" /><path d="M-60 40 L0 10 L60 40 L55 330 L-55 330 Z" fill="#e3c84a" stroke={INK} strokeWidth={6} /></g>
    <rect x={-60} y={0} width={70} height={1120} fill="#8a5a36" stroke={INK} strokeWidth={8} transform="skewY(8)" />
  </g>
  <rect x={60} y={360} width={360} height={300} fill="#5b2a52" stroke={INK} strokeWidth={10} />
  <rect x={80} y={380} width={320} height={260} fill="#f39a78" /><path d="M240 380 V640 M80 510 H400" stroke={INK} strokeWidth={8} />
</g>);
export const Marcela: React.FC<{t: number; x: number; y: number; s?: number; mood?: 'calm' | 'worry' | 'fear'; shiver?: number; look?: number}> =
  ({t, x, y, s = 1, mood = 'worry', shiver = 0.5, look = 0}) => {
  const sh = shiver * Math.sin(t * 31) * 3; const bl = ((t + 1.1) % 3.3) < 0.12;
  const SK = '#c68d62', SK2 = '#a8714a', PEL = '#16121a';
  return (<g transform={`translate(${x + sh},${y}) scale(${s})`}>
    {/* torso con camiseta blanca */}
    <path d="M-250 600 Q-270 240 -150 140 Q0 100 150 140 Q270 240 250 600 Z" fill="#f6f4ef" stroke={INK} strokeWidth={11} strokeLinejoin="round" />
    <path d="M-60 120 Q0 170 60 120" stroke={INK} strokeWidth={8} fill="none" />
    {/* brazos cruzados abrazándose */}
    <path d="M-230 250 Q-280 420 -150 470 Q20 520 190 390 L160 330 Q20 420 -140 380 Q-190 330 -170 250 Z" fill={SK} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <path d="M230 260 Q280 430 140 480 Q-20 520 -190 400 L-160 340 Q-20 430 140 390 Q190 340 170 260 Z" fill={SK} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    {[0, 1, 2, 3].map(k => <path key={k} d={`M${150 + k * 12} ${350 - k * 8} q14 10 6 30`} stroke={SK2} strokeWidth={6} fill="none" />)}
    {/* cuello y cabeza */}
    <rect x={-48} y={40} width={96} height={100} fill={SK2} stroke={INK} strokeWidth={9} />
    <g transform={`translate(0,-110) rotate(${look * 4})`}>
      {/* moño alto */}
      <ellipse cx={0} cy={-250} rx={90} ry={70} fill={PEL} stroke={INK} strokeWidth={9} />
      <path d="M-70 -210 Q0 -190 70 -210" stroke="#d8262e" strokeWidth={14} fill="none" />
      <path d="M-170 -10 Q-190 -220 0 -225 Q190 -220 170 -10 Z" fill={PEL} stroke={INK} strokeWidth={10} />
      <ellipse cx={0} cy={20} rx={150} ry={175} fill={SK} stroke={INK} strokeWidth={11} />
      {/* flequillo */}
      <path d="M-150 -40 Q-150 -185 0 -190 Q150 -185 150 -40 Q120 -70 90 -50 Q60 -80 30 -55 Q0 -85 -30 -55 Q-60 -80 -90 -50 Q-120 -70 -150 -40 Z" fill={PEL} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      {/* candongas */}
      {[-1, 1].map(sd => <g key={sd}><ellipse cx={sd * 150} cy={40} rx={22} ry={36} fill={SK} stroke={INK} strokeWidth={8} />
        <circle cx={sd * 152} cy={110 + Math.sin(t * 3 + sd) * 3} r={34} fill="none" stroke="#e8b830" strokeWidth={9} /></g>)}
      {/* cejas, ojos, boca */}
      {[-1, 1].map(sd => <path key={sd} d={mood === 'calm' ? `M${sd * 30} -40 Q${sd * 70} -55 ${sd * 110} -40` : `M${sd * 28} -30 Q${sd * 60} -58 ${sd * 108} -52`} stroke={PEL} strokeWidth={12} fill="none" strokeLinecap="round" />)}
      {bl ? [-1, 1].map(sd => <path key={sd} d={`M${sd * 40} 15 Q${sd * 68} 25 ${sd * 96} 15`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />) :
        [-1, 1].map(sd => <g key={sd}><ellipse cx={sd * 68} cy={15} rx={30} ry={mood === 'fear' ? 34 : 28} fill="#fff" stroke={INK} strokeWidth={7} />
          <circle cx={sd * 68 + look * 10} cy={18} r={mood === 'fear' ? 12 : 16} fill="#2a1a10" /><circle cx={sd * 68 + look * 10 + 5} cy={12} r={5} fill="#fff" /></g>)}
      <path d="M0 40 Q-12 85 -4 92 Q8 98 18 90" stroke={SK2} strokeWidth={7} fill="none" />
      {mood === 'fear' ? <ellipse cx={0} cy={135} rx={22} ry={26} fill="#5a1a22" stroke={INK} strokeWidth={7} /> :
        <path d={mood === 'calm' ? 'M-40 125 Q0 150 40 125' : 'M-38 135 Q0 118 38 135'} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />}
      <ellipse cx={-95} cy={85} rx={26} ry={14} fill="#e48a7a" opacity={0.5} /><ellipse cx={95} cy={85} rx={26} ry={14} fill="#e48a7a" opacity={0.5} />
    </g>
  </g>);
};
