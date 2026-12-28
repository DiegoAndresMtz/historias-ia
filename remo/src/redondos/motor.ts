// Motor del estilo «cabezas redondas»: escenarios con luz horneada en Blender + personajes en vivo + cámara de cine (desenfoque, brillo, color).
import * as THREE from 'three';
import {V3, v} from './util';
import {Oclusion} from './oclusion';

const VS = `
#include <common>
#include <shadowmap_pars_vertex>
attribute vec2 mat; attribute vec3 luzA; attribute vec3 luzB; uniform vec2 uW; uniform vec2 uWb; varying vec3 vL2;
varying vec3 vCol; varying vec2 vMat; varying vec3 vL; varying vec3 vAO; varying vec3 vN; varying vec3 vP; varying vec2 vUv2;
void main(){
  vCol = color; vMat = mat; vL = luzA*uW.x + luzB*uW.y; vL2 = luzA*uWb.x + luzB*uWb.y; vAO = luzB; vUv2 = uv;
  vec3 transformed = position; vec4 worldPosition = modelMatrix*vec4(transformed,1.); vP = worldPosition.xyz; vN = normalize(mat3(modelMatrix)*normal);
  vec3 transformedNormal = normalMatrix*normal;
  #include <shadowmap_vertex>
  gl_Position = projectionMatrix*viewMatrix*worldPosition;
}`;
const FS = `
#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
varying vec3 vCol; varying vec2 vMat; varying vec3 vL; varying vec3 vL2; varying vec3 vAO; varying vec3 vN; varying vec3 vP; varying vec2 vUv2; uniform vec4 uOnda; uniform vec3 uOndaP;   // onda: centro y radio; pasado el radio valen los pesos uWb y el brillo uOndaP.x (uOndaP.y = ancho del borde)
uniform vec4 uFaP[2]; uniform vec4 uFaD[2]; uniform vec3 uFaC[2]; uniform vec4 uFog; uniform vec3 uKeyDir; uniform vec3 uKeyCol; uniform vec4 uPt[4]; uniform vec3 uPc[4]; uniform float uEmi; uniform float uSombra; uniform samplerCube uEnv; uniform float uSpec; uniform vec3 uTint;
float h1(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float linea(float x,float w){ float d=abs(fract(x-.5)-.5); float a=fwidth(x)*1.2; return 1.-smoothstep(w,w+a,d); }
void main(){
  vec3 N = dot(vN,vN)<1e-6 ? normalize(cameraPosition-vP) : normalize(vN); vec3 V = normalize(cameraPosition-vP); float m = floor(vMat.x+.5); if(!gl_FrontFacing){ if(m!=7.) discard; N=-N; }
  vec3 alb = vCol; float gloss = .0, rough=.6; vec2 u = vUv2;
  if(m==1.){ // madera
    float tabla=floor(u.y/.13); float g=ns(vec2(u.x*2.2+tabla*7.,u.y*60.))*.6+ns(vec2(u.x*6.+tabla*3.,u.y*140.))*.4; alb*=.82+.30*g; alb*=.9+.2*h1(vec2(tabla,floor(u.x/1.1+h1(vec2(tabla,3.))*5.)));
    float piso=smoothstep(.98,1.,abs(N.y))*step(vP.y,.04); alb*=1.-.55*piso*max(linea(u.y/.13,.02),linea(u.x/1.1+h1(vec2(tabla,3.))*5.,.003)); gloss=.22; rough=.35; }
  else if(m==2.){ // baldosa
    vec2 q=u/.2; vec2 c=floor(q); float j=max(linea(q.x,.018),linea(q.y,.018)); alb*=.93+.14*h1(c); alb=mix(alb,vec3(.62,.58,.52)*dot(alb,vec3(.5))+.12,j*.75); gloss=.45*(1.-j); rough=.15; }
  else if(m==3.){ // tela
    float w=ns(u*150.)*.5+ns(vec2(u.x*420.,u.y*60.))*.25+ns(vec2(u.x*60.,u.y*420.))*.25; alb*=.86+.28*w; float f=pow(1.-max(dot(N,V),0.),3.); alb+=alb*f*.7; }
  else if(m==4.){ alb*=.965+.07*ns(u*34.)*ns(u*7.); float r=step(.5,fract(u.x/.32)); alb*=mix(1.,.955,r*step(.02,abs(N.x)+abs(N.z))); }
  else if(m==6.){ gloss=.75; rough=.08; }
  else if(m==7.){ alb*=.8+.4*ns(vP.xz*9.+vP.y*5.); }
  else if(m==8.){ gloss=1.; rough=.2; }
  float sh = mix(1., getShadowMask(), uSombra);
  float ond = smoothstep(uOnda.w, uOnda.w+uOndaP.y, distance(vP,uOnda.xyz)); vec3 L = mix(vL,vL2,ond)*mix(vec3(.42,.40,.48), vec3(1.), sh);
  for(int i=0;i<4;i++){ if(uPt[i].w>0.){ vec3 d=uPt[i].xyz-vP; float r2=dot(d,d); float k=max(dot(N,normalize(d))*.75+.25,0.)/(r2+.03); L+=uPc[i]*uPt[i].w*k; } }
  for(int i=0;i<2;i++){ if(uFaP[i].w>0.){ vec3 d=uFaP[i].xyz-vP; float q=length(d); vec3 l=d/q; float a=dot(-l,uFaD[i].xyz); float k=smoothstep(uFaD[i].w,mix(uFaD[i].w,1.,.6),a)*(max(dot(N,l),0.)*.88+.12)/(1.+q*q*.045)*exp(-q*.09); L+=uFaC[i]*uFaP[i].w*k*clamp(vAO*1.15,0.,1.3); } } // focos en movimiento (la capa B guarda la oclusión)
  vec3 c = alb*L;
  if(gloss>0.){ vec3 R=reflect(-V,N); float fr=.04+.96*pow(1.-max(dot(N,V),0.),5.); vec3 e=textureCube(uEnv,R,rough*6.).rgb; float met=step(7.5,m); c = mix(c, alb*e*1.1, met*.8); c += e*fr*gloss*uSpec;
    vec3 H=normalize(uKeyDir+V); c += uKeyCol*pow(max(dot(N,H),0.),mix(220.,30.,rough))*gloss*.6*sh; }
  c += vCol*vMat.y*mix(uEmi,uOndaP.x,ond)*2.2;
  if(uFog.w>0.) c=mix(uFog.rgb,c,exp(-length(cameraPosition-vP)*uFog.w));
  if(any(isnan(c))||any(isinf(c))) c=vec3(0.); gl_FragColor = vec4(clamp(c*uTint,0.,60.),1.);
}`;

export type Luces = {key: V3; hacia?: V3; col: string; int: number; ang?: number; radio?: number; rim?: [V3, string, number]; relleno?: [V3, string, number]; amb: [string, string, number]; env?: number; sombra?: number};
const vacio = () => { const c = new THREE.CubeTexture(Array.from({length: 6}, () => { const x = document.createElement('canvas'); x.width = x.height = 2; return x; })); c.needsUpdate = true; return c; };

export class Set3D {
  grupo = new THREE.Group(); mat: THREE.ShaderMaterial; capas: string[] = []; partes: Record<string, THREE.Mesh> = {}; envs: Record<string, {cube: THREE.WebGLCubeRenderTarget; pm: THREE.Texture}> = {}; nombre: string; extra = new THREE.Group();
  constructor(nombre: string, info: any, bin: ArrayBuffer) {
    this.nombre = nombre; this.capas = info.capas;
    this.mat = new THREE.ShaderMaterial({vertexShader: VS, fragmentShader: FS, vertexColors: true, lights: true, side: THREE.DoubleSide, uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.lights, {uW: {value: new THREE.Vector2(1, 0)}, uWb: {value: new THREE.Vector2(1, 0)}, uOnda: {value: new THREE.Vector4(0, 0, 0, 1e9)}, uOndaP: {value: new THREE.Vector3(1, 1, 0)}, uKeyDir: {value: new THREE.Vector3(0, 1, 0)}, uKeyCol: {value: new THREE.Color(1, 1, 1)},
      uPt: {value: [0, 1, 2, 3].map(() => new THREE.Vector4())}, uPc: {value: [0, 1, 2, 3].map(() => new THREE.Vector3())}, uFaP: {value: [0, 1].map(() => new THREE.Vector4(0, 0, 0, 0))}, uFaD: {value: [0, 1].map(() => new THREE.Vector4(0, 0, 0, 0))}, uFaC: {value: [0, 1].map(() => new THREE.Vector3())}, uFog: {value: new THREE.Vector4(0, 0, 0, 0)}, uEmi: {value: 1}, uSombra: {value: 1}, uEnv: {value: null}, uSpec: {value: 1}, uTint: {value: new THREE.Vector3(1, 1, 1)}}])});
    this.mat.uniforms.uEnv.value = vacio(); Oclusion.escenario(this.mat);
    for (const g of info.grupos) { const G = new THREE.BufferGeometry(); const f = (p: number[], k: number) => new THREE.BufferAttribute(new Float32Array(bin, p[0], p[1]), k);
      G.setAttribute('position', f(g.pos, 3)); G.setAttribute('normal', f(g.nor, 3)); G.setAttribute('uv', f(g.uv, 2)); G.setAttribute('color', f(g.col, 3)); G.setAttribute('mat', f(g.mat, 2));
      G.setAttribute('luzA', f(g.luz[this.capas[0]], 3)); G.setAttribute('luzB', f(g.luz[this.capas[1] || this.capas[0]], 3)); G.setIndex(new THREE.BufferAttribute(new Uint32Array(bin, g.idx[0], g.idx[1]), 1));
      const m = new THREE.Mesh(G, this.mat); m.receiveShadow = true; m.castShadow = false; m.name = g.n; this.partes[g.n] = m; this.grupo.add(m); }
    this.grupo.add(this.extra);
  }
  // pivote para puertas: gira el grupo `n` alrededor de un eje vertical en (x, z)
  girar(n: string, x: number, z: number, ang: number) { const m = this.partes[n]; m.matrixAutoUpdate = false; m.matrix.makeTranslation(x, 0, z).multiply(new THREE.Matrix4().makeRotationY(ang)).multiply(new THREE.Matrix4().makeTranslation(-x, 0, -z)); m.matrixWorldNeedsUpdate = true; }
}

const QUAD_VS = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`;
export class Motor {
  r: THREE.WebGLRenderer; W: number; H: number; escena = new THREE.Scene(); cam: THREE.PerspectiveCamera; key: THREE.SpotLight; rim: THREE.SpotLight; relleno: THREE.PointLight; amb: THREE.HemisphereLight; rojo: THREE.PointLight[] = [];
  rt: THREE.WebGLRenderTarget; med: THREE.WebGLRenderTarget; med2: THREE.WebGLRenderTarget; bl: THREE.WebGLRenderTarget[] = []; q: THREE.Mesh; qs = new THREE.Scene(); qc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); pm: THREE.PMREMGenerator;
  ocl: Oclusion; mCoc: THREE.ShaderMaterial; mDof: THREE.ShaderMaterial; mBri: THREE.ShaderMaterial; mBlur: THREE.ShaderMaterial; mFin: THREE.ShaderMaterial; set: Set3D | null = null;
  constructor(canvas: HTMLCanvasElement, W: number, H: number) {
    this.W = W; this.H = H; const r = (this.r = new THREE.WebGLRenderer({canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance'})); r.setPixelRatio(1); r.setSize(W, H, false);
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.NoToneMapping; r.outputColorSpace = THREE.LinearSRGBColorSpace;
    this.cam = new THREE.PerspectiveCamera(30, W / H, .05, 80); this.escena.background = new THREE.Color(0);
    const sp = (s: boolean) => { const l = new THREE.SpotLight('#fff', 1, 0, .6, .7, 2); if (s) { l.castShadow = true; l.shadow.mapSize.set(1536, 1536); l.shadow.radius = 5; l.shadow.bias = -.0006; l.shadow.normalBias = .012; l.shadow.camera.near = .3; l.shadow.camera.far = 14; } this.escena.add(l, l.target); return l; };
    this.key = sp(true); this.rim = sp(false); this.relleno = new THREE.PointLight('#fff', 0, 0, 2); this.amb = new THREE.HemisphereLight('#fff', '#888', .5); this.escena.add(this.relleno, this.amb);
    for (let i = 0; i < 2; i++) { const p = new THREE.PointLight('#ff2a1a', 0, 0, 2); this.rojo.push(p); this.escena.add(p); }
    const hf = {type: THREE.HalfFloatType, colorSpace: THREE.LinearSRGBColorSpace, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter};
    this.rt = new THREE.WebGLRenderTarget(W, H, {...hf, samples: 4, depthTexture: new THREE.DepthTexture(W, H, THREE.UnsignedIntType)});
    this.med = new THREE.WebGLRenderTarget(W / 2, H / 2, {...hf, depthBuffer: false}); this.med2 = new THREE.WebGLRenderTarget(W / 2, H / 2, {...hf, depthBuffer: false});
    for (let i = 0; i < 6; i++) { const k = [4, 4, 8, 8, 16, 16][i]; this.bl.push(new THREE.WebGLRenderTarget(Math.ceil(W / k), Math.ceil(H / k), {...hf, depthBuffer: false})); }
    this.pm = new THREE.PMREMGenerator(r); this.ocl = new Oclusion(W, H);
    const M = (fs: string, u: any) => new THREE.ShaderMaterial({vertexShader: QUAD_VS, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false});
    const DEP = `uniform sampler2D tD; uniform vec2 uNF; uniform vec3 uFoc; float lz(vec2 u){ float z=texture2D(tD,u).x*2.-1.; return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-z*(uNF.y-uNF.x)); }
      float coc(float d){ float s=(d-uFoc.x); float a=abs(s)-uFoc.z; return clamp(max(a,0.)*sign(s)/d*uFoc.y,-1.,1.); }`;
    const dep = () => ({tD: {value: this.rt.depthTexture}, uNF: {value: new THREE.Vector2(.05, 80)}, uFoc: {value: new THREE.Vector3(3, 1, .2)}});
    this.mCoc = M(`varying vec2 vUv; uniform sampler2D tC; uniform vec2 uPx; ${DEP} void main(){ vec3 c=vec3(0.); float k=0.; for(int i=0;i<4;i++){ vec2 u=vUv+uPx*vec2(float(i%2)-.5,float(i/2)-.5); vec3 q=texture2D(tC,u).rgb; if(any(isnan(q))||any(isinf(q))) q=vec3(0.); c+=clamp(q,0.,6.); k+=coc(lz(u)); } gl_FragColor=vec4(c*.25,k*.25); }`, {tC: {value: this.rt.texture}, uPx: {value: new THREE.Vector2(1 / W, 1 / H)}, ...dep()});
    this.mDof = M(`varying vec2 vUv; uniform sampler2D tC; uniform vec2 uPx; void main(){ vec4 o=texture2D(tC,vUv); vec3 c=o.rgb; float w=1.; float R=22.; float g0=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832; float fg=max(-o.a,0.);
      for(int i=1;i<44;i++){ float r=sqrt(float(i)/44.); float a=float(i)*2.39996+g0; vec2 d=vec2(cos(a),sin(a))*r*R; vec4 s=texture2D(tC,vUv+d*uPx); float sc=abs(s.a)*R; float lim= s.a<0. ? sc : min(sc, abs(o.a)*R+1.5); float k=smoothstep(r*R-1.5,r*R+1.5,lim); float b=1.+dot(s.rgb,vec3(.33))*1.2; c+=s.rgb*k*b; w+=k*b; if(s.a<0.) fg=max(fg,-s.a*k); }
      gl_FragColor=vec4(c/w,max(abs(o.a),fg)); }`, {tC: {value: this.med.texture}, uPx: {value: new THREE.Vector2(2 / W, 2 / H)}});
    this.mBri = M(`varying vec2 vUv; uniform sampler2D tC; uniform vec2 uPx; void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec3 q=texture2D(tC,vUv+uPx*vec2(float(i%2)*2.-1.,float(i/2)*2.-1.)).rgb; if(any(isnan(q))||any(isinf(q))) q=vec3(0.); c+=clamp(q,0.,12.); } c*=.25; float l=max(c.r,max(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(.75,1.8,l),1.); }`, {tC: {value: this.rt.texture}, uPx: {value: new THREE.Vector2(1 / W, 1 / H)}});
    this.mBlur = M(`varying vec2 vUv; uniform sampler2D tC; uniform vec2 uD; void main(){ vec3 c=texture2D(tC,vUv).rgb*.1964; c+=(texture2D(tC,vUv+uD*1.41).rgb+texture2D(tC,vUv-uD*1.41).rgb)*.2969; c+=(texture2D(tC,vUv+uD*3.29).rgb+texture2D(tC,vUv-uD*3.29).rgb)*.0945; c+=(texture2D(tC,vUv+uD*5.18).rgb+texture2D(tC,vUv-uD*5.18).rgb)*.0104; gl_FragColor=vec4(c,1.); }`, {tC: {value: null}, uD: {value: new THREE.Vector2()}});
    this.mFin = M(`varying vec2 vUv; uniform sampler2D tC,tB,b0,b1,b2; uniform float uExp,uVin,uBl,uSat,uT,uNegro,uFlash; uniform vec3 uSom,uLuz,uFc; uniform vec4 uAb;
      ${DEP}
      vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
      float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
      void main(){ vec2 d=vUv-.5; vec3 c; float k=smoothstep(.04,.30,texture2D(tB,vUv).a); 
        vec3 s=texture2D(tC,vUv).rgb; if(any(isnan(s))||any(isinf(s))) s=vec3(0.); vec2 px=vec2(1.6/1080.,1.6/1920.); vec3 b=(texture2D(tB,vUv+px).rgb+texture2D(tB,vUv-px).rgb+texture2D(tB,vUv+vec2(px.x,-px.y)).rgb+texture2D(tB,vUv+vec2(-px.x,px.y)).rgb)*.25; c=mix(s,b,k);
        if(uAb.x>0.){ vec2 o=d*uAb.x; c.r=mix(texture2D(tC,vUv+o).r,texture2D(tB,vUv+o).r,k); c.b=mix(texture2D(tC,vUv-o).b,texture2D(tB,vUv-o).b,k); }
        c+= (texture2D(b0,vUv).rgb*.45+texture2D(b1,vUv).rgb*.35+texture2D(b2,vUv).rgb*.30)*uBl;
        c*=uExp; c*=1.-uVin*smoothstep(.25,.95,length(d*vec2(.95,1.15))*1.35);
        c=aces(c*.82); float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,uSat); c=mix(c*uSom,c*uLuz,smoothstep(.0,.75,l)); c=pow(clamp(c,0.,1.),vec3(1./2.2));
        c=mix(c,smoothstep(0.,1.,c),.22); c+= (h(vUv*vec2(1080.,1920.)+uT)-.5)*.022; c=mix(c,uFc,uFlash); c*=1.-uNegro; gl_FragColor=vec4(c,1.); }`,
      {tC: {value: this.rt.texture}, tB: {value: this.med2.texture}, b0: {value: this.bl[0].texture}, b1: {value: this.bl[2].texture}, b2: {value: this.bl[4].texture}, uExp: {value: 1}, uVin: {value: .45}, uBl: {value: .8}, uSat: {value: 1.12}, uT: {value: 0}, uNegro: {value: 0}, uFlash: {value: 0}, uFc: {value: new THREE.Vector3(1, .95, .9)}, uSom: {value: new THREE.Vector3(.96, .99, 1.06)}, uLuz: {value: new THREE.Vector3(1.03, 1, .96)}, uAb: {value: new THREE.Vector4()}, ...dep()});
    this.q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mFin); this.q.frustumCulled = false; this.qs.add(this.q);
  }
  pasar(m: THREE.ShaderMaterial, t: THREE.WebGLRenderTarget | null) { this.q.material = m; this.r.setRenderTarget(t); this.r.render(this.qs, this.qc); }
  poner(s: Set3D | null, pesos: [number, number] = [1, 0]) { if (this.set) this.escena.remove(this.set.grupo); this.set = s; if (s) { this.escena.add(s.grupo); s.mat.uniforms.uW.value.set(pesos[0], pesos[1]); } }
  // mapa de reflejos tomado del propio escenario (con esa luz): los personajes reciben la luz real del lugar
  entorno(clave: string, pos: V3, ocultar: THREE.Object3D[] = []) { const s = this.set!; if (!s.envs[clave]) {
      const vis = ocultar.map(o => o.visible); ocultar.forEach(o => (o.visible = false)); const cube = new THREE.WebGLCubeRenderTarget(128, {type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, colorSpace: THREE.LinearSRGBColorSpace}); const cc = new THREE.CubeCamera(.05, 60, cube); cc.position.copy(v(pos));
      const old = s.mat.uniforms.uEnv.value; const env0 = this.escena.environment; this.escena.environment = null; const sh = s.mat.uniforms.uSombra.value; s.mat.uniforms.uSombra.value = 0; this.escena.add(cc); cc.updateMatrixWorld(true); cc.update(this.r, this.escena); this.escena.remove(cc); s.mat.uniforms.uEnv.value = old; s.mat.uniforms.uSombra.value = sh; this.escena.environment = env0;
      s.envs[clave] = {cube, pm: this.pm.fromCubemap(cube.texture).texture}; ocultar.forEach((o, i) => (o.visible = vis[i])); }
    const e = s.envs[clave]; s.mat.uniforms.uEnv.value = e.cube.texture; this.escena.environment = e.pm; }
  luz(L: Luces, foco: V3) {
    const h = L.hacia || foco; this.key.position.set(...L.key); this.key.target.position.set(...h); this.key.color.set(L.col); this.key.intensity = L.int; this.key.angle = L.ang || .55; this.key.shadow.radius = L.radio || 5;
    const R = L.rim; this.rim.intensity = R ? R[2] : 0; if (R) { this.rim.position.set(...R[0]); this.rim.color.set(R[1]); this.rim.target.position.set(...foco); this.rim.angle = .8; }
    const F = L.relleno; this.relleno.intensity = F ? F[2] : 0; if (F) { this.relleno.position.set(...F[0]); this.relleno.color.set(F[1]); }
    this.amb.color.set(L.amb[0]); this.amb.groundColor.set(L.amb[1]); this.amb.intensity = L.amb[2]; (this.escena as any).environmentIntensity = L.env ?? 1;
    if (this.set) { const u = this.set.mat.uniforms; u.uKeyDir.value.set(L.key[0] - h[0], L.key[1] - h[1], L.key[2] - h[2]).normalize(); u.uKeyCol.value.set(L.col).multiplyScalar(Math.min(1.4, L.int / 60)); u.uSombra.value = L.sombra ?? .8; }
  }
  brillo(i: number, pos: V3, col: string, int: number, enSet = int) { const p = this.rojo[i]; p.position.set(...pos); p.color.set(col); p.intensity = int; if (this.set) { const u = this.set.mat.uniforms; u.uPt.value[i].set(pos[0], pos[1], pos[2], enSet > 0 ? 1 : 0); const c = new THREE.Color(col); u.uPc.value[i].set(c.r, c.g, c.b).multiplyScalar(enSet); } }
  // faro: foco en movimiento sobre el escenario (i = 0 o 1). La segunda capa horneada del escenario debe ser la oclusión.
  faro(i: number, pos: V3, hacia: V3, col: string, int: number, abre = .30) { if (!this.set) return; const u = this.set.mat.uniforms; const d = v(hacia).sub(v(pos)).normalize(); u.uFaP.value[i].set(pos[0], pos[1], pos[2], int); u.uFaD.value[i].set(d.x, d.y, d.z, Math.cos(abre)); const c = new THREE.Color(col); u.uFaC.value[i].set(c.r, c.g, c.b); }
  niebla(col: string | null, dens = 0) { const c = new THREE.Color(col || '#000'); if (this.set) this.set.mat.uniforms.uFog.value.set(c.r, c.g, c.b, col ? dens : 0); this.escena.fog = col ? new THREE.FogExp2(c, dens * .55) : null; }
  camara(pos: V3, mira: V3, fov: number, foco: number | null, apertura = 1, rueda = 0, prof = .16) { const c = this.cam; c.position.set(...pos); c.up.set(Math.sin(rueda), Math.cos(rueda), 0); c.lookAt(...mira); c.fov = fov; c.updateProjectionMatrix(); c.updateMatrixWorld(true);
    const f = foco ?? c.position.distanceTo(v(mira)); for (const m of [this.mCoc, this.mFin]) m.uniforms.uFoc.value.set(f, apertura * 1.6, prof); }
  dibujar(o: {t: number; exp?: number; vin?: number; bloom?: number; sat?: number; negro?: number; flash?: number; ab?: number; som?: V3; luz?: V3}) {
    const r = this.r; this.ocl.antes(this); r.setRenderTarget(this.rt); r.render(this.escena, this.cam); this.ocl.despues(); this.pasar(this.mCoc, this.med); this.pasar(this.mDof, this.med2);
    this.pasar(this.mBri, this.bl[0]); let src = this.bl[0]; for (let i = 0; i < 3; i++) { const a = this.bl[i * 2], b = this.bl[i * 2 + 1]; if (i) { this.mBlur.uniforms.tC.value = src.texture; this.mBlur.uniforms.uD.value.set(.5 / a.width, .5 / a.height); this.pasar(this.mBlur, a); }
      for (let k = 0; k < 2; k++) { this.mBlur.uniforms.tC.value = a.texture; this.mBlur.uniforms.uD.value.set(1.2 / a.width, 0); this.pasar(this.mBlur, b); this.mBlur.uniforms.tC.value = b.texture; this.mBlur.uniforms.uD.value.set(0, 1.2 / a.height); this.pasar(this.mBlur, a); } src = a; }
    const u = this.mFin.uniforms; u.uExp.value = o.exp ?? 1; u.uVin.value = o.vin ?? .45; u.uBl.value = o.bloom ?? .8; u.uSat.value = o.sat ?? 1.03; u.uT.value = (o.t * 7.13) % 1; u.uNegro.value = o.negro ?? 0; u.uFlash.value = o.flash ?? 0; u.uAb.value.x = o.ab ?? 0; u.uSom.value.set(...(o.som || [.96, .99, 1.06])); u.uLuz.value.set(...(o.luz || [1.012, 1, .985]));
    this.pasar(this.mFin, null); }
}
export const cargarSet = async (n: string, url: (f: string) => string) => { const [i, b] = await Promise.all([fetch(url(`sets3d/${n}.json`)).then(r => r.json()), fetch(url(`sets3d/${n}.bin`)).then(r => r.arrayBuffer())]); return new Set3D(n, i, b); };
