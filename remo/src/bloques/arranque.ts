// Entrada común para revisar y renderizar una historia (engine/hojas.py y engine/titeres_render.py).
import {subtitulo, TL} from './cuento';
export const arranca = (H_: any, tl: TL, Y = 318) => { const A = (window as any).ANCHO || 1080, B = A * 16 / 9; const g = document.createElement('canvas'); const c = document.getElementById('c') as HTMLCanvasElement; c.width = A; c.height = B; const q = c.getContext('2d')!; const H = new H_(g, A, B, tl, (f: string) => '/' + f); (window as any).H = H;
  (window as any).cuadro = (t: number, k = .9) => { H.dibujar(t); q.drawImage(g, 0, 0); subtitulo(q, tl, t, A, Y); return c.toDataURL('image/jpeg', k); };
  const fu = new FontFace('Fredoka', 'url(/fuentes/fredoka-latin-700-normal.woff2)', {weight: '700'});
  fu.load().then(f => (document as any).fonts.add(f)).then(() => H.cargar()).then(() => { console.log(H.T.map((x: any) => x.n + ' ' + x.a.toFixed(2) + '-' + x.b.toFixed(2)).join(' | ')); (window as any).listo = true; }).catch(e => console.error(e.stack)); };
