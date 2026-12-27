import {Historia, TL, subtitulo} from './nunca_mano'; import tl from '../data/nunca_me_des_la_mano_p1.json';
const A = (window as any).ANCHO || 1080, B = A * 16 / 9; const g = document.createElement('canvas'); const c = document.getElementById('c') as HTMLCanvasElement; c.width = A; c.height = B; const q = c.getContext('2d')!; const H = new Historia(g, A, B, tl as any as TL, f => '/' + f); (window as any).H = H;
(window as any).cuadro = (t: number, k = .9) => { H.dibujar(t); q.drawImage(g, 0, 0); subtitulo(q, tl as any, t, A); return c.toDataURL('image/jpeg', k); };
const fu = new FontFace('Fredoka', 'url(/fuentes/fredoka-latin-700-normal.woff2)', {weight: '700'});
Promise.all([H.cargar(), fu.load().then(f => (document as any).fonts.add(f))]).then(() => { console.log(H.T.map(x => x.n + ' ' + x.a.toFixed(2) + '-' + x.b.toFixed(2)).join(' | ')); (window as any).listo = true; }).catch(e => console.error(e.stack));
