import {conCam, conTex, texturas, W, H} from './base'; import {S, crear, poner} from './sets'; import {crearNad2} from './sets_nad2';
const c = document.getElementById('c') as HTMLCanvasElement; c.width = 540; c.height = 960; const k = c.getContext('2d')!; const N = ['puente', 'aldea', 'carretera', 'barro', 'trigo', 'nieve', 'desierto'];
(window as any).cuadro = (t: number) => { const n = N[Math.floor(t)]; k.setTransform(.5, 0, 0, .5, 0, 0); k.fillStyle = '#88a'; k.fillRect(0, 0, W, H); if (Array.isArray(S[n])) S[n].forEach((a: any) => conCam(k, {x: 540, y: 960, z: 1}, a.p, () => poner(k, a))); else k.drawImage(S[n], 0, 200, 2600, 1500); return c.toDataURL('image/jpeg', .9); };
texturas(); crear(); crearNad2(); (window as any).listo = true; void conTex;
