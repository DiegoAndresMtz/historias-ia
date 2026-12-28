// Ahorro de sombreado: SwiftShader con antialias 4x sombrea también lo que queda tapado. Un prepase barato de profundidad (sin antialias)
// deja la distancia de lo visible, dilatada un píxel, y los materiales caros se saltan el trabajo cuando están detrás. La imagen no cambia.
import * as THREE from 'three';
const G = {uOcl: {value: null as THREE.Texture | null}, uOclNo: {value: 1}, uOclNF: {value: new THREE.Vector2(.05, 80)}};
const FIN = (fondo: string) => `
uniform highp sampler2D uOcl; uniform float uOclNo; uniform vec2 uOclNF;
void main(){ float z_=gl_FragCoord.z*2.-1.; z_=2.*uOclNF.x*uOclNF.y/(uOclNF.y+uOclNF.x-z_*(uOclNF.y-uOclNF.x)); float v_=max(uOclNo,step(z_,texelFetch(uOcl,ivec2(gl_FragCoord.xy)/2,0).x*1.004+.012)); v_=max(v_,abs(dFdx(v_))); v_=max(v_,abs(dFdy(v_)));
  gl_FragColor=vec4(${fondo},0.); if(v_>.5){ cuerpo_(); } }`;
const envuelve = (s: any, fondo: string) => { Object.assign(s.uniforms, G); s.fragmentShader = s.fragmentShader.replace(/void main\s*\(\s*\)\s*\{/, 'void cuerpo_(){') + FIN(fondo); };
export class Oclusion {
  z: THREE.WebGLRenderTarget; d: THREE.WebGLRenderTarget; m: THREE.ShaderMaterial; prof = new THREE.MeshBasicMaterial({colorWrite: false}); activa = true;
  constructor(W: number, H: number) {
    this.z = new THREE.WebGLRenderTarget(W, H, {depthTexture: new THREE.DepthTexture(W, H, THREE.UnsignedIntType), minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter});
    this.d = new THREE.WebGLRenderTarget(Math.ceil(W / 2), Math.ceil(H / 2), {format: THREE.RedFormat, type: THREE.FloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false});
    this.m = new THREE.ShaderMaterial({depthTest: false, depthWrite: false, uniforms: {tD: {value: this.z.depthTexture}, uNF: G.uOclNF, uM: {value: new THREE.Vector2(W - 1, H - 1)}}, vertexShader: 'void main(){ gl_Position=vec4(position.xy,0.,1.); }',
      fragmentShader: 'uniform highp sampler2D tD; uniform vec2 uNF,uM; void main(){ ivec2 b=ivec2(gl_FragCoord.xy)*2-1; float z=0.; for(int y=0;y<4;y++) for(int x=0;x<4;x++) z=max(z,texelFetch(tD,clamp(b+ivec2(x,y),ivec2(0),ivec2(uM)),0).x); z=z*2.-1.; gl_FragColor=vec4(2.*uNF.x*uNF.y/(uNF.y+uNF.x-z*(uNF.y-uNF.x)),0.,0.,1.); }'});
  }
  // material de escenario (ShaderMaterial propio): se llama una vez al crearlo
  static escenario(m: THREE.ShaderMaterial) { envuelve(m, 'vec3(0.)'); }
  antes(M: any) { if (!this.activa) return; const r: THREE.WebGLRenderer = M.r, e: THREE.Scene = M.escena, c: THREE.PerspectiveCamera = M.cam; const set = M.set?.mat; G.uOclNF.value.set(c.near, c.far);
    e.traverseVisible((o: any) => { if (o.isLight) { o.layers.enable(1); return; } if (!o.isMesh) return; const m = o.material; let tapa = m === set;
      if (m.isMeshStandardMaterial) { if (!m.userData.ocl) { m.userData.ocl = true; const a = m.onBeforeCompile, k = m.customProgramCacheKey, clave = k === THREE.Material.prototype.customProgramCacheKey ? a.toString() : k.call(m); m.onBeforeCompile = (s: any, rr: any) => { a.call(m, s, rr); envuelve(s, 'diffuse*.25'); }; m.customProgramCacheKey = () => clave + 'ocl'; m.needsUpdate = true; } tapa = !m.transparent && m.depthWrite && m.depthTest && m.side === THREE.FrontSide && !m.alphaTest && m.colorWrite; }
      if (tapa) o.layers.enable(1); else o.layers.disable(1); });
    const cap = c.layers.mask, bg = e.background, au = r.shadowMap.autoUpdate; c.layers.set(1); e.background = null; e.overrideMaterial = this.prof; r.shadowMap.autoUpdate = false; G.uOclNo.value = 1; r.setRenderTarget(this.z); r.render(e, c); e.overrideMaterial = null; r.shadowMap.autoUpdate = au; e.background = bg; c.layers.mask = cap;
    M.pasar(this.m, this.d); G.uOcl.value = this.d.texture; G.uOclNo.value = 0; }
  despues() { G.uOclNo.value = 1; }
}
