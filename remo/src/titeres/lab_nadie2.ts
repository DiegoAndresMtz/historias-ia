import {TL} from './nadie'; import {Historia2 as Historia} from './nadie2'; import tl from '../data/nadie_se_mueve_2_p1.json';
const c = document.getElementById('c') as HTMLCanvasElement; c.width = (window as any).ANCHO || 1080; c.height = c.width * 16 / 9; const Hh = new Historia(c, tl as any as TL); (window as any).H = Hh;
(window as any).cuadro = (t: number, q = .92) => { (window as any).ult = Hh.dibujar(t); return c.toDataURL('image/jpeg', q); };
Hh.cargar().then(() => { console.log(Hh.T.map(x => x.n + ' ' + x.a.toFixed(2) + '-' + x.b.toFixed(2)).join(' | ')); Hh.subt(0); (window as any).subs = Hh.SUB.map(x => x.x).join(' / '); console.log((window as any).subs); (window as any).listo = true; }).catch(e => console.error(e.stack));
