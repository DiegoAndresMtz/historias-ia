import {TL} from './nadie'; import {Escondidas} from './escondidas'; import tl from '../data/escondidas_p1.json';
const c = document.getElementById('c') as HTMLCanvasElement; c.width = (window as any).ANCHO || 1080; c.height = c.width * 16 / 9; const Hh = new Escondidas(c, tl as any as TL); (window as any).H = Hh;
(window as any).cuadro = (t: number, q = .92) => { (window as any).ult = Hh.dibujar(t); return c.toDataURL('image/jpeg', q); };
(document as any).fonts.load('400 60px "Gochi Hand"').then(() => Hh.cargar()).then(() => { Hh.subt(0); console.log(Hh.T.map(x => x.n + ' ' + x.a.toFixed(2) + '-' + x.b.toFixed(2)).join(' | ')); console.log(Hh.SUB.map(x => x.x).join(' / ')); (window as any).listo = true; }).catch((e: any) => console.error(e.stack));
