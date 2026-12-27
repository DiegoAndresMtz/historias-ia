// Componente de Remotion para las historias 3D de cabezas redondas: lienzo WebGL + subtítulos sincronizados + audio.
import React, {useLayoutEffect, useRef, useState} from 'react';
import {AbsoluteFill, Audio, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import type {TL} from './boton_olvido';

type H3 = {cargar: () => Promise<void>; dibujar: (t: number) => string};
type Trozo = {a: number; b: number; w: [string, number, number][]; voz: string};
// trozos de 2 a 4 palabras que no cruzan signos de puntuación
export const trozos = (tl: TL): Trozo[] => { const o: Trozo[] = []; for (const l of tl.lines) { let g: [string, number, number][] = []; const cerrar = () => { if (g.length) o.push({a: g[0][1], b: g[g.length - 1][2], w: g, voz: l.voice}); g = []; }; l.words.forEach((w, i) => { g.push(w); const largo = g.map(x => x[0]).join(' ').length; const quedan = l.words.length - i - 1; if (/[.,:;?!]$/.test(w[0]) || (g.length >= 3 && quedan !== 1) || (largo >= 15 && quedan !== 1) || g.length >= 4) cerrar(); }); cerrar(); }
  for (let i = 0; i < o.length - 1; i++) o[i].b = Math.min(o[i + 1].a, o[i].b + .35); o[o.length - 1].b += .35; return o; };
export const Subtitulos: React.FC<{tl: TL; clave: Set<string>; y?: number}> = ({tl, clave, y = 1470}) => { const f = useCurrentFrame(), {fps} = useVideoConfig(); const t = f / fps; const T = React.useMemo(() => trozos(tl), [tl]); const c = T.find(x => t >= x.a - .03 && t < x.b); if (!c) return null; const k = Math.min(1, (t - c.a + .03) / .10); const s = .84 + .16 * (1 - Math.pow(1 - k, 3)) + .05 * Math.sin(Math.min(1, k) * Math.PI);
  return <div style={{position: 'absolute', left: 70, right: 70, top: y, transform: `translateY(-50%) scale(${s})`, textAlign: 'center', fontFamily: 'Montserrat, Arial', fontWeight: 900, fontSize: 82, lineHeight: 1.04, letterSpacing: -1.5, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 22}}>
    {c.w.map((w, i) => { const on = t >= w[1] - .02 && t < (c.w[i + 1]?.[1] ?? c.b); const lim = w[0].toLowerCase().replace(/[^a-záéíóúñ]/g, ''); const col = on || (clave.has(lim) && t >= w[1]) ? '#FFD23F' : '#FFFFFF'; return <span key={i} style={{color: col, WebkitTextStroke: '16px #0b0d14', paintOrder: 'stroke fill', textShadow: '0 8px 0 rgba(0,0,0,.55), 0 10px 26px rgba(0,0,0,.55)', fontStyle: c.voz === 'N' ? 'normal' : 'italic'} as React.CSSProperties}>{w[0]}</span>; })}
  </div>; };
export const Pelicula: React.FC<{crear: (c: HTMLCanvasElement) => H3; tl: TL; audio: string; clave: string[]}> = ({crear, tl, audio, clave}) => { const ref = useRef<HTMLCanvasElement>(null); const h = useRef<H3 | null>(null); const f = useCurrentFrame(), {fps} = useVideoConfig(); const [listo, setListo] = useState(false); const [d] = useState(() => delayRender('historia 3D', {timeoutInMilliseconds: 300000})); const cl = React.useMemo(() => new Set(clave), []);
  useLayoutEffect(() => { const x = crear(ref.current!); x.cargar().then(() => { h.current = x; setListo(true); }).catch(e => { console.error(e?.stack || e); throw e; }); }, []);
  useLayoutEffect(() => { if (listo && h.current) { h.current.dibujar(f / fps); continueRender(d); } }, [f, listo]);
  return <AbsoluteFill style={{background: '#000'}}><canvas ref={ref} width={1080} height={1920} style={{width: 1080, height: 1920}} /><Subtitulos tl={tl} clave={cl} /><Audio src={staticFile(audio)} /></AbsoluteFill>; };
