// Utilidades de animación del estilo «cabezas redondas» (todo es función del tiempo: mismo t → mismo cuadro).
import * as THREE from 'three';
export type V3 = [number, number, number];
export const v = (a: V3) => new THREE.Vector3(a[0], a[1], a[2]);
export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const lerp3 = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
export const smooth = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
export type Ease = 'io' | 'in' | 'out' | 'lin' | 'back' | 'elas' | 'golpe' | 'hold' | 'ant';
export const ease = (e: Ease, k: number) => {
  k = clamp(k);
  switch (e) {
    case 'lin': return k;
    case 'in': return k * k * k;
    case 'out': return 1 - Math.pow(1 - k, 3);
    case 'back': { const c = 1.9; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); }
    case 'elas': return k === 0 ? 0 : k === 1 ? 1 : Math.pow(2, -9 * k) * Math.sin((k * 9 - .75) * (2 * Math.PI) / 3) + 1;
    case 'golpe': return k * k * k * k * k;
    case 'ant': { const c = 2.2; return k * k * ((c + 1) * k - c) * (1 - k) + (1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2)) * k; }
    case 'hold': return k < 1 ? 0 : 1;
    default: return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  }
};
// claves: [[t, valor, ease hacia ese valor], …] (número o V3)
export function K(t: number, ks: [number, number, Ease?][]): number;
export function K(t: number, ks: [number, V3, Ease?][]): V3;
export function K(t: number, ks: any[]): any {
  if (t <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (t < ks[i][0]) { const a = ks[i - 1], b = ks[i]; const k = ease(b[2] || 'io', (t - a[0]) / (b[0] - a[0])); return Array.isArray(a[1]) ? lerp3(a[1], b[1], k) : lerp(a[1], b[1], k); }
  return ks[ks.length - 1][1];
}
export const hash = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export const ruido = (t: number, s = 0) => { const i = Math.floor(t), f = t - i, k = f * f * (3 - 2 * f); return lerp(hash(i + s * 57.3), hash(i + 1 + s * 57.3), k) * 2 - 1; };
export const pulso = (t: number, t0: number, sube = .06, baja = .3) => t < t0 ? 0 : t < t0 + sube ? (t - t0) / sube : Math.exp(-(t - t0 - sube) / baja * 2.2);

// tubo que se puede deformar cada cuadro (brazos, piernas, cejas, mechones, torso)
export class Tubo {
  geo = new THREE.BufferGeometry(); pos: Float32Array; nor: Float32Array; n: number; m: number;
  constructor(n: number, m: number, tapa = true) {
    this.n = n; this.m = m; const nv = (n + (tapa ? 2 : 0)) * (m + 1); this.pos = new Float32Array(nv * 3); this.nor = new Float32Array(nv * 3); const idx: number[] = []; const N = n + (tapa ? 2 : 0);
    for (let i = 0; i < N - 1; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
    this.geo.setIndex(idx); this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3)); this.geo.setAttribute('normal', new THREE.BufferAttribute(this.nor, 3)); this.tapa = tapa;
  }
  tapa: boolean;
  colores(f: (i: number, j: number) => THREE.Color) { const N = this.n + (this.tapa ? 2 : 0), c = new Float32Array(N * (this.m + 1) * 3); for (let i = 0; i < N; i++) for (let j = 0; j <= this.m; j++) { const k = f(clamp(i - (this.tapa ? 1 : 0), 0, this.n - 1), j); c.set([k.r, k.g, k.b], (i * (this.m + 1) + j) * 3); } this.geo.setAttribute('color', new THREE.BufferAttribute(c, 3)); return this; }
  // P: puntos; R: radio [rx, rz] o número; X: eje «derecha» de referencia
  set(P: THREE.Vector3[], R: (number | [number, number])[], X = new THREE.Vector3(1, 0, 0)) {
    const { n, m, pos, nor, tapa } = this; const T = new THREE.Vector3(), A = new THREE.Vector3(), B = new THREE.Vector3(); let o = 0; let prev = X.clone();
    const ring = (i: number, k: number, cap: number) => {
      const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)]; T.subVectors(b, a).normalize(); A.copy(prev).addScaledVector(T, -prev.dot(T)).normalize(); prev.copy(A); B.crossVectors(T, A);
      const r = R[i]; const rx = (typeof r === 'number' ? r : r[0]) * k, rz = (typeof r === 'number' ? r : r[1]) * k;
      const r0 = R[Math.max(0, i - 1)], r1 = R[Math.min(n - 1, i + 1)]; const g = ((typeof r1 === 'number' ? r1 : r1[0]) - (typeof r0 === 'number' ? r0 : r0[0])) / Math.max(1e-4, b.distanceTo(a));
      for (let j = 0; j <= m; j++) { const th = j / m * Math.PI * 2, c = Math.cos(th), s = Math.sin(th); const p = P[i];
        pos[o] = p.x + A.x * c * rx + B.x * s * rz; pos[o + 1] = p.y + A.y * c * rx + B.y * s * rz; pos[o + 2] = p.z + A.z * c * rx + B.z * s * rz;
        let nx, ny, nz; if (cap) { nx = T.x * cap; ny = T.y * cap; nz = T.z * cap; } else { const ca = c * rz, sa = s * rx, l = Math.hypot(ca, sa) || 1; nx = A.x * ca / l + B.x * sa / l - T.x * g; ny = A.y * ca / l + B.y * sa / l - T.y * g; nz = A.z * ca / l + B.z * sa / l - T.z * g; const q = Math.hypot(nx, ny, nz); nx /= q; ny /= q; nz /= q; }
        nor[o] = nx; nor[o + 1] = ny; nor[o + 2] = nz; o += 3; }
    };
    if (tapa) ring(0, 0, -1); for (let i = 0; i < n; i++) ring(i, 1, 0); if (tapa) ring(n - 1, 0, 1);
    this.geo.attributes.position.needsUpdate = true; this.geo.attributes.normal.needsUpdate = true; return this;
  }
}
export const curva = (P: V3[], n: number) => { const c = new THREE.CatmullRomCurve3(P.map(v), false, 'centripetal'); return Array.from({length: n}, (_, i) => c.getPoint(i / (n - 1))); };
// perfil redondeado para puntas: radio r con extremos esféricos
export const huso = (n: number, r0: number, r1: number, punta0 = .15, punta1 = .15) => Array.from({length: n}, (_, i) => { const t = i / (n - 1); const a = t < punta0 ? Math.sqrt(1 - Math.pow(1 - t / punta0, 2)) : 1, b = t > 1 - punta1 ? Math.sqrt(Math.max(0, 1 - Math.pow(1 - (1 - t) / punta1, 2))) : 1; return Math.max(.0006, lerp(r0, r1, t) * a * b); });
