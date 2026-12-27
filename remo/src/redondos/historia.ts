// Base común de las historias 3D de cabezas redondas: voz → boca, tomas pegadas a la voz, cámara, fotos hechas con el mismo motor.
import * as THREE from 'three';
import {Luces, Motor, Set3D, cargarSet} from './motor';
import {Look, Personaje, Pose} from './personaje';
import {V3, clamp, lerp, ruido} from './util';

export type Linea = {scene: string; voice: string; start: number; end: number; words: [string, number, number][]; text: string};
export type TL = {END: number; lines: Linea[]; amp: number[]};
export type Vista = {cam: V3; mira: V3; fov: number; foco?: number | null; ap?: number; roll?: number; prof?: number; mano?: number; exp?: number; flash?: number; sat?: number; vin?: number; negro?: number; ab?: number; bloom?: number; tem?: number; som?: V3; luz?: V3; apaga?: number};
export type Toma = {n: string; a: number; b: number; set: string; w: [number, number]; quitar?: string[]; bg?: string; luz: Luces; env: V3; emi?: number; ver: THREE.Object3D[]; f: (t: number) => Vista};

export abstract class HistoriaBase {
  M: Motor; tl: TL; S: Record<string, Set3D> = {}; P: Record<string, Personaje> = {}; T: Toma[] = []; url: (f: string) => string; capa = new THREE.Group(); F: Record<string, {c: HTMLCanvasElement; t: THREE.CanvasTexture}> = {};
  abstract sets: string[]; abstract reparto: Record<string, Look>;
  constructor(canvas: HTMLCanvasElement, W: number, H: number, tl: TL, url: (f: string) => string) { this.M = new Motor(canvas, W, H); this.tl = tl; this.url = url; this.M.escena.add(this.capa); }
  linea(sc: string, n = 0, voz?: string) { return this.tl.lines.filter(l => l.scene === sc && (!voz || l.voice === voz))[n]; }
  pal(sc: string, txt: string) { for (const l of this.tl.lines) if (l.scene === sc) for (const w of l.words) if (w[0].toLowerCase().includes(txt)) return w[1]; return this.linea(sc).start; }
  habla(t: number, l: Linea): {boca: number; bocaR: number} { if (t < l.start - .05 || t > l.end + .06) return {boca: 0, bocaR: 0}; const V: Record<string, [number, number]> = {a: [1, .2], á: [1, .2], e: [.62, .6], é: [.62, .6], i: [.34, .9], í: [.34, .9], o: [.72, -1], ó: [.72, -1], u: [.40, -1.3], ú: [.40, -1.3], y: [.3, .5]}; const g = (tt: number) => { for (const w of l.words) if (tt >= w[1] && tt < w[2]) { const s = w[0].toLowerCase().replace(/[^a-záéíóúñ]/g, ''); const c = s[Math.min(s.length - 1, Math.floor((tt - w[1]) / (w[2] - w[1]) * s.length))]; return V[c] || (/[mbpvf]/.test(c) ? [0, 0] : [.22, .1]); } return [0, 0]; }; let a = 0, b = 0; for (let i = -2; i <= 2; i++) { const q = g(t + i * .022); a += q[0] / 5; b += q[1] / 5; } const f = Math.round(t * 30); const am = ((this.tl.amp[f] || 0) + (this.tl.amp[f + 1] || 0) + (this.tl.amp[f - 1] || 0)) / 3; return {boca: a * lerp(.35, 1, clamp(am * 1.3)), bocaR: b}; }
  async cargar() {
    await Promise.all(this.sets.map(async n => (this.S[n] = await cargarSet(n, this.url)))); try { await (document as any).fonts.load('900 80px Montserrat'); await (document as any).fonts.load('800 80px Montserrat'); } catch (e) { /* sin fuentes */ }
    for (const k in this.reparto) { this.P[k] = new Personaje(this.reparto[k]); this.P[k].g.visible = false; this.M.escena.add(this.P[k].g); }
    this.preparar(); this.tomas(); this.T.sort((x, y) => x.a - y.a);
  }
  preparar() { /* cielos, fotos */ }
  abstract tomas(): void;
  poner(k: string, p: Pose, t: number, prev?: Pose) { const c = this.P[k]; c.g.visible = true; c.poner(p, t, prev); return c; }
  act(k: string, f: (t: number) => Pose, t: number) { return this.poner(k, f(t), t, f(t - .07)); }
  // inclina todo el cuerpo (caídas, saltos) después de ponerlo
  volcar(k: string, x: number, z: number, y?: number) { const g = this.P[k].g; g.rotation.set(x, y ?? g.rotation.y, z); g.updateMatrixWorld(true); }
  add<X extends THREE.Object3D>(o: X) { this.capa.add(o); o.visible = false; return o; }
  toma(n: string, a: number, b: number, set: string, w: [number, number], o: Partial<Toma> & {luz: Luces}, f: (t: number) => Vista) { this.T.push({n, a, b, set, w, env: [0, 1, 0], ver: [], ...o, f}); }
  ocultar() { for (const k in this.P) this.P[k].g.visible = false; this.capa.children.forEach(o => (o.visible = false)); }
  foto(w: number, h: number, x: number, y: number, s: number, filtro = '') { const c = document.createElement('canvas'); c.width = w; c.height = h; const e = this.M.W / 1080; const q = c.getContext('2d')!; if (filtro) q.filter = filtro; q.drawImage(this.M.r.domElement, x * e, y * e, w * s * e, h * s * e, 0, 0, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return {c, t}; }
  // pega un objeto a una mano: `off` en coordenadas de la mano
  enMano(k: string, lado: 0 | 1, o: THREE.Object3D, off: V3, r: V3 = [0, 0, 0]) { const h = this.P[k].mano[lado].g; o.visible = true; o.position.copy(h.localToWorld(new THREE.Vector3(...off))); o.quaternion.copy(h.getWorldQuaternion(new THREE.Quaternion())).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(...r))); return o; }
  antes(_T: Toma, _t: number) { /* por historia */ }
  trasCamara(_c: V3) { /* por historia: ya se sabe dónde quedó la cámara */ }
  dibujar(t: number) {
    const M = this.M; const T = this.T.find(q => t >= q.a && t < q.b) || this.T[this.T.length - 1]; this.ocultar(); const s = this.S[T.set]; M.poner(s, T.w); for (const k in s.partes) s.partes[k].visible = !(T.quitar || []).includes(k); T.ver.forEach(o => (o.visible = true)); M.brillo(0, [0, -99, 0], '#000', 0, 0); M.brillo(1, [0, -99, 0], '#000', 0, 0); s.mat.uniforms.uEmi.value = T.emi ?? 1;
    M.escena.background = new THREE.Color(T.bg || '#0a1022'); this.antes(T, t);
    const cl = [T.set, T.w.join(), T.env.join(), T.bg, T.emi].join('|'); if (!s.envs[cl]) { const vis = this.capa.visible; this.capa.visible = false; M.luz(T.luz, T.env); /* la luz de entorno depende solo de la toma: así no cambia el color entre tramos */ M.entorno(cl, T.env); this.capa.visible = vis; } else M.entorno(cl, T.env);
    const V = T.f(t); const m = V.mano ?? 1; const tr = V.tem || 0; const cam: V3 = [V.cam[0] + (ruido(t * .9, 1) * .007 + ruido(t * 24, 4) * .020 * tr) * m, V.cam[1] + (ruido(t * .8, 2) * .006 + ruido(t * 27, 5) * .026 * tr) * m, V.cam[2]]; const mi: V3 = [V.mira[0] + ruido(t * 22, 8) * .012 * tr, V.mira[1] + ruido(t * 25, 9) * .016 * tr, V.mira[2]];
    this.trasCamara(cam); M.luz(T.luz, V.mira); if (V.apaga) { const q = 1 - V.apaga; M.key.intensity *= q; M.relleno.intensity *= q; (M.escena as any).environmentIntensity *= .12 + .88 * q; } M.camara(cam, mi, V.fov, V.foco ?? null, V.ap ?? 1, (V.roll || 0) + ruido(t * .7, 3) * .004 * m + ruido(t * 21, 6) * .018 * tr, V.prof ?? .16); M.dibujar({t, exp: V.exp, vin: V.vin, sat: V.sat, flash: V.flash, negro: V.negro, ab: V.ab, bloom: V.bloom, som: V.som, luz: V.luz}); return T.n;
  }
}
