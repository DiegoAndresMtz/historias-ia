// Kit 3D (Remotion + three.js): carga de modelos glTF, personajes animados y zombis procedurales.
import React, {useEffect, useMemo, useState} from 'react';
import {continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {clone as skClone, retargetClip} from 'three/examples/jsm/utils/SkeletonUtils.js';
import {KTX2Loader} from 'three/examples/jsm/loaders/KTX2Loader.js';
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js';
let LOADER: GLTFLoader | null = null;
const loader = () => {
  if (LOADER) return LOADER;
  LOADER = new GLTFLoader(); LOADER.setMeshoptDecoder(MeshoptDecoder);
  const k = new KTX2Loader().setTranscoderPath(staticFile('basis/'));
  const r = new THREE.WebGLRenderer(); k.detectSupport(r); r.dispose(); LOADER.setKTX2Loader(k);
  return LOADER;
};

// Carga TODOS los modelos antes de dibujar el lienzo 3D (dentro del lienzo no se puede esperar).
export const LOADED: Record<string, any> = {};
const RT: Record<string, THREE.AnimationClip[]> = {};
let SCALE_OPT = 0.01; const IP: Record<string, THREE.AnimationClip> = {};
// clip «en el sitio»: quita el avance de la cadera (x, z) para que el personaje lo movamos nosotros
const inPlace = (f: string) => {
  if (IP[f]) return IP[f];
  const c = (LOADED[f].animations[0] as THREE.AnimationClip).clone();
  c.tracks.forEach(tr => { if (/Hips\.position$/.test(tr.name)) { const v = tr.values; const x0 = v[0], z0 = v[2];
    for (let i = 0; i < v.length; i += 3) { v[i] = x0; v[i + 2] = z0; } } });
  return (IP[f] = c);
};
export const setRetargetScale = (s: number) => { SCALE_OPT = s; };
const cache: Record<string, Promise<any>> = {};
export const usePreload = (files: string[]) => {
  const [ready, setReady] = useState(files.every(f => LOADED[f]));
  const [h] = useState(() => delayRender('modelos 3D', {timeoutInMilliseconds: 180000}));
  useEffect(() => {
    Promise.all(files.map(f => { cache[f] = cache[f] || loader().loadAsync(staticFile(f.startsWith('anims/') ? f : 'models/' + f)).then(g => (LOADED[f] = g)); return cache[f]; }))
      .then(() => setReady(true)).catch(e => { console.error(e); continueRender(h); });
  }, []);
  useEffect(() => { if (ready) continueRender(h); }, [ready]);
  return ready;
};
const useGLTF = (file: string) => LOADED[file];
export const useTime = () => { const f = useCurrentFrame(); const {fps} = useVideoConfig(); return f / fps; };

// Objeto estático (edificio, poste…)
export const Prop: React.FC<{file: string; position?: [number, number, number]; rotation?: [number, number, number]; scale?: number; tint?: string; h?: number; emissive?: string}> = ({file, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, tint, h, emissive}) => {
  const g = useGLTF(file);
  const obj = useMemo(() => { if (!g) return null; const o = g.scene.clone(true);
    o.traverse((m: any) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; if (tint || emissive) { m.material = m.material.clone(); if (tint) m.material.color.multiply(new THREE.Color(tint));
      if (emissive) { m.material.emissive = new THREE.Color(emissive); m.material.emissiveIntensity = 1.5; } } } });
    const wrap = new THREE.Group(); wrap.add(o);
    if (h) { o.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(o); const k = h / Math.max(1e-6, b.max.y - b.min.y);
      o.scale.multiplyScalar(k); o.updateMatrixWorld(true); const b2 = new THREE.Box3().setFromObject(o); const c = b2.getCenter(new THREE.Vector3());
      o.position.x -= c.x; o.position.z -= c.z; o.position.y -= b2.min.y; }
    return wrap; }, [g]);
  return obj ? <primitive object={obj} position={position} rotation={rotation} scale={scale} /> : null;
};

// Personaje con esqueleto: anim = nombre del clip; path = [[t, x, z], ...] para caminar por el piso
type ActorP = {file: string; anim?: string; animFile?: string; clipsFrom?: string; t: number; position?: [number, number, number]; rotY?: number; scale?: number; speed?: number;
  zombie?: boolean; tint?: string; offset?: number; fall?: number};
export const Actor: React.FC<ActorP> = ({file, anim = '', animFile, clipsFrom, t, position = [0, 0, 0], rotY = 0, scale = 1, speed = 1, zombie = false, tint, offset = 0, fall = 0}) => {
  const g = useGLTF(file);
  const rig = useMemo(() => {
    if (!g) return null;
    const o = skClone(g.scene);
    o.traverse((m: any) => { if (m.isMesh || m.isSkinnedMesh) { m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false;
      if (zombie || tint) { const mats = (Array.isArray(m.material) ? m.material : [m.material]).map((mt: any) => { const x = mt.clone(); const nm = (mt.name + ' ' + m.name).toLowerCase();
          if (!zombie) { x.color = new THREE.Color(tint); return x; }
          if (/eye/.test(nm)) { x.color = new THREE.Color('#ff1a0a'); x.emissive = new THREE.Color('#ff1a0a'); x.emissiveIntensity = 3; x.map = null; }
          else if (/skin|body|head|face|teeth/.test(nm) || /michelle|ch0|mesh/.test(nm) && !/outfit|hair|top|bottom|foot/.test(nm)) { x.color = new THREE.Color('#8fa08a'); x.roughness = 0.95; x.emissive = new THREE.Color('#050a04'); }
          else { x.color = new THREE.Color('#4a3c38'); x.roughness = 1; }
          return x; });
        m.material = Array.isArray(m.material) ? mats : mats[0]; } } });
    const mixer = new THREE.AnimationMixer(o);
    const bones: Record<string, THREE.Bone> = {}; o.traverse((b: any) => { if (b.isBone) bones[b.name.replace(/^mixamorig:?/, '')] = b; });
    // animaciones de otro archivo con esqueleto tipo Mixamo: se re-apuntan con retargetClip (corrige la pose de descanso)
    let clips = g.animations as THREE.AnimationClip[];
    let mx = mixer;
    if (clipsFrom && LOADED[clipsFrom]) {
      let tgt: any = null; o.traverse((m: any) => { if (m.isSkinnedMesh && !tgt) tgt = m; });
      const key = file + '<' + clipsFrom;
      if (!RT[key]) {
        const src = skClone(LOADED[clipsFrom].scene); let srcMesh: any = null; src.traverse((m: any) => { if (m.isSkinnedMesh && !srcMesh) srcMesh = m; });
        const srcNames = new Set<string>(); srcMesh.skeleton.bones.forEach((b: any) => srcNames.add(b.name));
        const sp = [...srcNames].some(n => n.startsWith('mixamorig')) ? 'mixamorig' : '';
        const names: Record<string, string> = {};
        tgt.skeleton.bones.forEach((b: any) => { const base = b.name.replace(/^mixamorig:?/, ''); if (srcNames.has(sp + base)) names[b.name] = sp + base; });
        src.updateMatrixWorld(true); o.updateMatrixWorld(true);
        const srcSkel = new THREE.Skeleton(new THREE.SkeletonHelper(src).bones);
        const ss = srcMesh.skeleton.bones[0].getWorldScale(new THREE.Vector3()).x, ts = tgt.skeleton.bones[0].getWorldScale(new THREE.Vector3()).x;
        RT[key] = (LOADED[clipsFrom].animations as THREE.AnimationClip[]).map(c => {
          const r = retargetClip(tgt, srcSkel, c, {names, hip: sp + 'Hips', scale: SCALE_OPT, hipInfluence: new THREE.Vector3(0, 1, 0), fps: 30});
          r.name = c.name; return r; });
      }
      clips = RT[key]; mx = new THREE.AnimationMixer(tgt);
    }
    return {o, mixer: mx, clips, bones};
  }, [g]);
  if (!rig) return null;
  const clip = animFile ? inPlace(animFile) : (rig.clips.find(c => c.name === anim) || rig.clips[0]);
  rig.mixer.stopAllAction();
  const act = rig.mixer.clipAction(clip); act.reset().play();
  rig.mixer.setTime((t + offset) * speed);
  if (zombie) {   // pose de zombi: brazos al frente, cabeza ladeada, tirones
    const j = Math.sin(t * 19 + offset) * Math.sin(t * 2.3 + offset);
    const B = rig.bones;
    for (const s of ['Left', 'Right']) {
      const arm = B[s + 'Arm']; const fore = B[s + 'ForeArm'];
      if (arm) { const sg = s === 'Left' ? 1 : -1; arm.rotateX(1.25 + 0.12 * Math.sin(t * 7 + offset + sg)); arm.rotateZ(0.2 * sg); }
      if (fore) fore.rotateX(-0.25);
    }
    if (B['Head']) { B['Head'].rotateZ(0.45 + 0.15 * j); B['Head'].rotateX(0.25); }
    if (B['Spine']) B['Spine'].rotateX(0.18 + 0.05 * j);
  }
  return <primitive object={rig.o} position={position} rotation={[-fall * Math.PI / 2, rotY, 0]} scale={scale} />;
};

// Susto 3D: cara humana real (facecap, 52 gestos) que abre la boca y los ojos de golpe, luz roja desde abajo
export const Screamer: React.FC<{t: number; t0: number}> = ({t, t0}) => {
  const g = LOADED['facecap.glb'];
  const face = useMemo(() => { if (!g) return null; const o = skClone(g.scene);
    o.traverse((m: any) => { if (m.isMesh) { m.frustumCulled = false; const nm = (m.name || '').toLowerCase();
      m.material = m.material.clone();
      if (/eye/.test(nm) || /eye/.test((m.parent && m.parent.name || '').toLowerCase())) { m.material.color = new THREE.Color('#000000'); m.material.map = null; m.material.emissive = new THREE.Color('#300000'); }
      else { m.material.color = new THREE.Color('#a9b3a2'); m.material.roughness = 0.85; } } });
    return o; }, [g]);
  if (!face) return null;
  const k = Math.max(0, Math.min(1, (t - t0) / 0.18));
  face.traverse((m: any) => { if (m.morphTargetDictionary) { const d = m.morphTargetDictionary, inf = m.morphTargetInfluences;
    const set = (n: string, v: number) => { if (d[n] !== undefined) inf[d[n]] = v; };
    set('jawOpen', k); set('mouthStretch_L', 0.9 * k); set('mouthStretch_R', 0.9 * k); set('eyeWide_L', k); set('eyeWide_R', k);
    set('browInnerUp', k); set('browOuterUp_L', k); set('browOuterUp_R', k); set('mouthUpperUp_L', 0.7 * k); set('mouthUpperUp_R', 0.7 * k);
    set('noseSneer_L', 0.8 * k); set('noseSneer_R', 0.8 * k); } });
  const sh = (t - t0) < 0.9 ? 1 : 0.3;
  face.position.set(Math.sin(t * 61) * 0.04 * sh, Math.cos(t * 53) * 0.04 * sh, 0);
  face.rotation.set(0.05 * Math.sin(t * 9), 0.12 * Math.sin(t * 3.3), 0.06 * Math.sin(t * 7));
  return <primitive object={face} />;
};
