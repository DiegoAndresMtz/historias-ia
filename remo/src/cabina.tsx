// Kit «cámara de cabina» (16-dic, historia corta «La cámara del taxi»). Paleta nueva: verde-gris de visión nocturna (IR) + rojo del REC.
// Interior del taxi visto desde la cámara del parabrisas mirando hacia atrás (ojo de pez): don Hernando al volante (abajo a la derecha),
// silla de copiloto vacía, la banca de atrás con ventanas y luneta mojada; Daniela (moño, chaqueta de jean), «el que se subió primero»
// (flaco, altísimo, cuello doblado contra el techo, sin cara, dos ojos que devuelven el infrarrojo), HUD de grabación, celular con la app,
// retrovisor en colores reales (lo que ve el ojo humano).
import React from 'react';
import {clamp, ease} from './kit';

const IR0 = '#07110c', IR1 = '#12261b', IR2 = '#1f3d2b', IR3 = '#3a6a4c', IR4 = '#7fb592', IR5 = '#d6f5de';
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// cabina completa. door = puerta de atrás izquierda abierta (0..1); girl = 0 afuera → 1 sentada; thing = opacidad de la cosa;
// lean = la cosa se inclina hacia el conductor; look = Hernando mira el retrovisor; girlLook = Daniela mira a la cosa; bright = «realce»
export const Cabin: React.FC<{t: number; door?: number; girl?: number; thing?: number; lean?: number; look?: number; girlLook?: number; talk?: number; bright?: number; eyes?: number}> =
  ({t, door = 0, girl = 1, thing = 0.2, lean = 0, look = 0, girlLook = 0, talk = 0, bright = 0, eyes = 1}) => {
  const sweep = ((t * 0.37) % 1); const lamp = Math.max(0, Math.sin(sweep * Math.PI)) ** 6;
  const bob = Math.sin(t * 9) * 2;
  return (<g transform={`translate(0,${bob})`} style={{filter: `brightness(${1 + bright * 0.9}) contrast(${1 + bright * 0.2})`}}>
    <rect width={1080} height={1920} fill={IR0} />
    {/* techo */}
    <path d="M-100 0 L1180 0 L1080 520 Q540 430 0 520 Z" fill={IR1} />
    <ellipse cx={540} cy={250} rx={120} ry={40} fill={IR2} /><rect x={500} y={235} width={80} height={30} rx={8} fill={IR3} />
    {/* luneta trasera con luces de la calle y gotas */}
    <path d="M150 560 Q540 470 930 560 L880 840 Q540 800 200 840 Z" fill="#0d1f16" stroke={IR2} strokeWidth={16} />
    {[...Array(6)].map((_, i) => { const x = ((i * 233 + t * 260) % 1100) - 50; return <circle key={i} cx={x} cy={650 + (i % 3) * 40} r={26 + (i % 2) * 18} fill={IR5} opacity={0.18 + 0.2 * rnd(i)} />; })}
    {[...Array(26)].map((_, i) => <circle key={'d' + i} cx={200 + rnd(i) * 680} cy={570 + rnd(i + 7) * 250} r={4 + rnd(i + 3) * 5} fill={IR4} opacity={0.5} />)}
    {/* ventanas laterales de atrás (la izquierda de la imagen = puerta de Daniela) */}
    <path d="M0 560 L150 580 L190 860 L0 900 Z" fill="#0b1b13" stroke={IR2} strokeWidth={10} />
    <path d="M1080 560 L930 580 L890 860 L1080 900 Z" fill="#0b1b13" stroke={IR2} strokeWidth={10} />
    {door > 0 && <g><path d={`M0 540 L${220 * door} 560 L${240 * door} 1360 L0 1420 Z`} fill={IR4} opacity={0.35 * door} />
      <path d={`M0 540 L${-200 * door + 10} 520 L${-220 * door + 10} 1400 L0 1420 Z`} fill={IR2} /></g>}
    {/* banca de atrás con 3 espaldares */}
    <path d="M60 880 Q540 820 1020 880 L1040 1320 Q540 1280 40 1320 Z" fill={IR2} stroke={IR1} strokeWidth={10} />
    {[180, 540, 900].map((x, i) => <g key={i}><rect x={x - 120} y={880 - (i === 1 ? 0 : 10)} width={240} height={330} rx={50} fill={IR3} opacity={0.55} />
      {i !== 1 && <rect x={x - 70} y={780} width={140} height={110} rx={34} fill={IR3} opacity={0.7} />}</g>)}
    <path d="M40 1300 Q540 1250 1040 1300 L1060 1420 Q540 1380 20 1420 Z" fill={IR3} opacity={0.8} />
    {/* LA COSA: detrás del conductor (derecha de la imagen), cuello doblado contra el techo */}
    {thing > 0 && <Thing t={t} x={860 - 300 * lean} y={1280} s={1 + 0.25 * lean} a={thing} lean={lean} eyes={eyes < 1 ? eyes : (thing > 0.6 ? 1 : (Math.sin(t * 1.3) > -0.2 ? 0.55 : 0))} />}
    {/* Daniela, a la izquierda de la banca */}
    {girl > 0 && <Daniela t={t} x={lerp(-260, 220, girl)} y={1300} look={girlLook} talk={talk} />}
    {/* luz de poste que barre la cabina */}
    <rect width={1080} height={1920} fill={IR5} opacity={0.08 * lamp} />
    {/* adelante: espaldar del copiloto (izq) y don Hernando (der) */}
    <path d="M-40 1360 Q200 1300 380 1380 L420 1960 L-40 1960 Z" fill={IR1} stroke={IR2} strokeWidth={12} />
    <rect x={40} y={1250} width={260} height={160} rx={60} fill={IR2} stroke={IR1} strokeWidth={8} />
    <Hernando t={t} x={790} y={1560} look={look} />
  </g>);
};
const lerp = (a: number, b: number, k: number) => a + (b - a) * clamp(k);

export const Thing: React.FC<{t: number; x: number; y: number; s?: number; a?: number; lean?: number; eyes?: number; real?: boolean}> = ({t, x, y, s = 1, a = 1, lean = 0, eyes = 1, real = false}) => {
  const tw = Math.sin(t * 0.8) * 2 + (Math.sin(t * 13) > 0.97 ? 6 : 0);
  const body = real ? '#141018' : IR0, edge = real ? '#2a2430' : IR2;
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    <g opacity={a}>{/* torso largo sentado, hombros huesudos */}
    <path d="M-120 0 Q-130 -260 -90 -420 Q0 -470 90 -420 Q130 -260 120 0 Z" fill={body} stroke={edge} strokeWidth={6} />
    <path d="M-90 -420 Q-160 -300 -150 -120 Q-150 -40 -110 0 M90 -420 Q160 -300 150 -120 Q150 -40 110 0" stroke={body} strokeWidth={44} fill="none" strokeLinecap="round" />
    {/* dedos larguísimos sobre las rodillas */}
    {[0, 1, 2, 3].map(k => <path key={k} d={`M${-130 + k * 10} -20 q${-10 + k * 6} 70 ${-6 + k * 10} 120`} stroke={edge} strokeWidth={8} fill="none" strokeLinecap="round" />)}
    {[0, 1, 2, 3].map(k => <path key={'r' + k} d={`M${100 + k * 10} -20 q${4 + k * 6} 70 ${6 + k * 10} 120`} stroke={edge} strokeWidth={8} fill="none" strokeLinecap="round" />)}</g>
    {/* cuello doblado: sube y se dobla bajo el techo, la cabeza cuelga hacia adelante */}
    <g transform={`rotate(${tw - 30 * lean} 0 -440)`}>
      <path opacity={a} d={`M0 -440 Q10 -600 ${60 - 40 * lean} -640 Q${130 - 60 * lean} -660 ${150 - 70 * lean} -600`} stroke={body} strokeWidth={46} fill="none" strokeLinecap="round" />
      <g transform={`translate(${150 - 70 * lean},${-560 + 40 * lean}) rotate(${80 - 60 * lean})`}>
        <ellipse cx={0} cy={0} rx={70} ry={96} fill={body} stroke={edge} strokeWidth={6} opacity={a} />
        {eyes > 0 && <g opacity={eyes}><ellipse cx={-26} cy={-8} rx={13} ry={9} fill={real ? '#c9c2b0' : IR5} /><ellipse cx={26} cy={-8} rx={13} ry={9} fill={real ? '#c9c2b0' : IR5} />
          <circle cx={-26} cy={-8} r={22} fill={IR5} opacity={real ? 0 : 0.18} /><circle cx={26} cy={-8} r={22} fill={IR5} opacity={real ? 0 : 0.18} /></g>}
        <path d="M-20 44 Q0 50 20 44" stroke={edge} strokeWidth={4} fill="none" opacity={a} />
      </g>
    </g>
  </g>);
};
export const Daniela: React.FC<{t: number; x: number; y: number; s?: number; look?: number; talk?: number; real?: boolean}> = ({t, x, y, s = 1, look = 0, talk = 0, real = false}) => {
  const c = real ? {skin: '#a7765a', hair: '#1a1210', jac: '#3e5a86', sh: '#2c3f5e', eye: '#f2ede4'} : {skin: IR4, hair: IR0, jac: IR3, sh: IR2, eye: IR5};
  const br = Math.sin(t * 2.6) * 3; const m = talk ? Math.abs(Math.sin(t * 16)) * 8 : 0; const ex = 10 * look;
  return (<g transform={`translate(${x},${y + br}) scale(${s})`}>
    <path d="M-150 0 Q-150 -260 -90 -320 Q0 -350 90 -320 Q150 -260 150 0 Z" fill={c.jac} />
    <path d="M-30 -330 L0 -240 L30 -330" stroke={c.sh} strokeWidth={14} fill="none" />
    {[-60, 60].map(px => <circle key={px} cx={px} cy={-200} r={7} fill={c.sh} />)}
    <rect x={-34} y={-380} width={68} height={70} fill={c.skin} />
    <g transform={`rotate(${look * 14} 0 -420)`}>
      <ellipse cx={0} cy={-440} rx={86} ry={104} fill={c.skin} />
      <path d="M-90 -450 Q-96 -560 0 -566 Q96 -560 90 -450 Q70 -520 0 -520 Q-70 -520 -90 -450 Z" fill={c.hair} />
      <circle cx={0} cy={-590} r={46} fill={c.hair} />
      <ellipse cx={-34 + ex} cy={-446} rx={15} ry={9} fill={c.eye} /><ellipse cx={34 + ex} cy={-446} rx={15} ry={9} fill={c.eye} />
      <circle cx={-34 + ex * 1.3} cy={-446} r={6} fill={IR0} /><circle cx={34 + ex * 1.3} cy={-446} r={6} fill={IR0} />
      <path d="M-50 -474 q16 -10 32 -2 M18 -476 q16 -8 32 2" stroke={c.hair} strokeWidth={6} fill="none" strokeLinecap="round" />
      <ellipse cx={0} cy={-378} rx={14} ry={3 + m} fill={real ? '#5a2a2a' : IR0} />
    </g>
  </g>);
};
export const Hernando: React.FC<{t: number; x: number; y: number; look?: number; real?: boolean}> = ({t, x, y, look = 0, real = false}) => {
  const c = real ? {skin: '#b07a58', jac: '#5a3e2a', cap: '#2b2b2b', hair: '#b9b4ab', mus: '#6b6058'} : {skin: IR4, jac: IR2, cap: IR1, hair: IR5, mus: IR2};
  const blink = ((t * 0.5) % 3.2) < 0.08;
  return (<g transform={`translate(${x},${y})`}>
    <path d="M-330 400 Q-330 60 -180 20 Q0 -20 180 20 Q330 60 330 400 Z" fill={c.jac} />
    <path d="M-60 10 L0 120 L60 10" stroke={IR1} strokeWidth={18} fill="none" />
    <rect x={-60} y={-70} width={120} height={90} fill={c.skin} />
    <g transform={`rotate(${look * -10} 0 -150)`}>
      <ellipse cx={0} cy={-170} rx={130} ry={150} fill={c.skin} />
      <path d="M-128 -200 Q-120 -330 0 -336 Q120 -330 128 -200 L150 -210 Q160 -250 120 -270 Q0 -300 -120 -270 Q-160 -250 -150 -210 Z" fill={c.cap} />
      <path d="M-150 -214 Q0 -250 150 -214 L170 -190 Q0 -222 -170 -190 Z" fill={c.cap} />
      <path d="M-130 -150 Q-140 -100 -124 -70 M130 -150 Q140 -100 124 -70" stroke={c.hair} strokeWidth={12} fill="none" />
      {blink ? <path d={`M-70 -172 h40 M30 -172 h40`} stroke={IR0} strokeWidth={6} />
        : <g><ellipse cx={-50} cy={-172} rx={22} ry={13} fill={real ? '#efe9dd' : IR5} /><ellipse cx={50} cy={-172} rx={22} ry={13} fill={real ? '#efe9dd' : IR5} />
          <circle cx={-50 + 10 * look} cy={-172 - 6 * look} r={8} fill={IR0} /><circle cx={50 + 10 * look} cy={-172 - 6 * look} r={8} fill={IR0} /></g>}
      <path d="M-80 -200 q30 -14 60 -4 M20 -204 q30 -10 60 4" stroke={c.hair} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d="M0 -160 Q-14 -110 0 -96" stroke={IR2} strokeWidth={6} fill="none" />
      <path d="M-70 -70 Q-40 -92 0 -84 Q40 -92 70 -70 Q40 -60 0 -66 Q-40 -60 -70 -70 Z" fill={c.mus} />
      <path d="M-30 -46 Q0 -40 30 -46" stroke={IR1} strokeWidth={5} fill="none" />
    </g>
  </g>);
};
// HUD de la cámara: REC, cámara, hora corriendo, velocidad, grano y líneas, viñeta de ojo de pez
export const Hud: React.FC<{t: number; clock: string; freeze?: boolean; rew?: number}> = ({t, clock, freeze = false, rew = 0}) => (
  <div style={{position: 'absolute', inset: 0, fontFamily: 'monospace', color: '#e8ffe9', textShadow: '0 0 6px #000'}}>
    <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,.85) 100%)'}} />
    <div style={{position: 'absolute', inset: 0, opacity: 0.18, background: 'repeating-linear-gradient(0deg, rgba(0,0,0,.6) 0 2px, transparent 2px 5px)'}} />
    <div style={{position: 'absolute', top: 70, left: 60, fontSize: 46, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 14}}>
      <span style={{width: 30, height: 30, borderRadius: 15, background: '#ff2a2a', opacity: freeze || Math.floor(t * 2) % 2 ? 1 : 0.15, display: 'inline-block'}} />{rew ? '◀◀ REW' : 'REC'}</div>
    <div style={{position: 'absolute', top: 70, right: 60, fontSize: 40, fontWeight: 700}}>CAM 2 · IR</div>
    <div style={{position: 'absolute', bottom: 90, left: 60, fontSize: 44, fontWeight: 700}}>2026/12/16  {clock}</div>
    <div style={{position: 'absolute', bottom: 90, right: 60, fontSize: 44, fontWeight: 700}}>{freeze ? '00' : 38 + Math.round(Math.sin(t * 0.7) * 4)} KM/H</div>
  </div>);
export const clockAt = (t: number, base = 2 * 3600 + 47 * 60 + 3) => { const s = Math.floor(base + t); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, ss = s % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(ss).padStart(2, '0')}`; };
// celular en el soporte del tablero con la app de viajes (marca inventada «RUEDA»)
export const PhoneApp: React.FC<{t: number; t0: number; pax?: number}> = ({t, t0, pax = 2}) => { const a = ease((t - t0) / 0.3);
  return (<g>
    <rect width={1080} height={1920} fill={IR0} />
    <rect x={90} y={1500} width={900} height={500} rx={40} fill={IR1} />
    <rect x={240} y={330} width={600} height={1200} rx={70} fill="#050a07" stroke={IR3} strokeWidth={14} />
    <rect x={270} y={380} width={540} height={1100} rx={40} fill={IR4} opacity={0.9} />
    <rect x={270} y={380} width={540} height={130} rx={40} fill={IR3} />
    <text x={540} y={470} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={64} fill={IR5}>RUEDA</text>
    {[...Array(8)].map((_, i) => <path key={i} d={`M${290 + i * 70} 560 L${300 + i * 60} 1000`} stroke={IR3} strokeWidth={10} opacity={0.4} />)}
    <path d="M330 900 Q450 760 560 820 Q660 880 760 700" stroke={IR0} strokeWidth={14} fill="none" strokeDasharray="30 18" />
    <g opacity={a} transform={`translate(0,${40 * (1 - a)})`}>
      <rect x={290} y={1040} width={500} height={400} rx={30} fill={IR5} stroke={IR0} strokeWidth={6} />
      <text x={540} y={1120} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={44} fill={IR0}>VIAJE ACEPTADO</text>
      {[...Array(pax)].map((_, i) => <g key={i} transform={`translate(${470 + i * 140 - (pax - 1) * 70 + 70 - 70},1230)`}><circle cx={0} cy={-30} r={30} fill={IR0} /><path d="M-50 50 Q-50 0 0 0 Q50 0 50 50 Z" fill={IR0} /></g>)}
      <text x={540} y={1400} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={64} fill={IR0}>{pax} PASAJEROS</text>
    </g>
  </g>);
};
// retrovisor: lo que ve el ojo humano (colores reales, oscuro): la banca de atrás con Daniela y la silla del lado VACÍA
export const Mirror: React.FC<{t: number}> = ({t}) => (<g>
  <rect width={1080} height={1920} fill="#05060a" />
  <path d="M-100 1500 Q540 1380 1180 1500 L1180 1920 L-100 1920 Z" fill="#0c0d12" />
  <g transform="translate(540,900)">
    <rect x={-480} y={-260} width={960} height={520} rx={120} fill="#1d1f26" stroke="#3a3d46" strokeWidth={22} />
    <defs><clipPath id="mirr"><rect x={-450} y={-230} width={900} height={460} rx={100} /></clipPath></defs>
    <g clipPath="url(#mirr)">
      <rect x={-450} y={-230} width={900} height={460} fill="#141a2a" />
      <path d="M-300 -230 Q0 -270 300 -230 L280 -90 Q0 -110 -280 -90 Z" fill="#1d2840" />
      {[...Array(4)].map((_, i) => <circle key={i} cx={((i * 260 + t * 200) % 1000) - 500} cy={-170} r={28} fill="#ffb24a" opacity={0.3} />)}
      <path d="M-450 -80 Q0 -110 450 -80 L450 230 L-450 230 Z" fill="#2a2420" />
      {/* reflejo: Daniela a la DERECHA del espejo (invertido), al lado izquierdo la silla vacía */}
      <g transform="translate(200,230) scale(0.5)"><Daniela t={t} x={0} y={0} look={-1} real /></g>
      <rect x={-330} y={-40} width={220} height={240} rx={40} fill="#3a322c" />
    </g>
    <rect x={-60} y={-330} width={120} height={80} fill="#1d1f26" />
    <path d="M-440 -200 L-300 -220" stroke="#fff" strokeWidth={8} opacity={0.15} />
  </g>
  {/* ojos de don Hernando reflejados arriba */}
</g>);
