// Kit 3D (Remotion + three.js): carga de modelos glTF, personajes animados y zombis procedurales.
import React, {useEffect, useMemo, useState} from 'react';
import {continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {clone as skClone} from 'three/examples/jsm/utils/SkeletonUtils.js';

// Carga TODOS los modelos antes de dibujar el lienzo 3D (dentro del lienzo no se puede esperar).
export const LOADED: Record<string, any> = {};
const cache: Record<string, Promise<any>> = {};
export const usePreload = (files: string[]) => {
  const [ready, setReady] = useState(files.every(f => LOADED[f]));
  const [h] = useState(() => delayRender('modelos 3D', {timeoutInMilliseconds: 180000}));
  useEffect(() => {
    Promise.all(files.map(f => { cache[f] = cache[f] || new GLTFLoader().loadAsync(staticFile('models/' + f)).then(g => (LOADED[f] = g)); return cache[f]; }))
      .then(() => setReady(true)).catch(e => { console.error(e); continueRender(h); });
  }, []);
  useEffect(() => { if (ready) continueRender(h); }, [ready]);
  return ready;
};
const useGLTF = (file: string) => LOADED[file];
export const useTime = () => { const f = useCurrentFrame(); const {fps} = useVideoConfig(); return f / fps; };

// Objeto estático (edificio, poste…)
export const Prop: React.FC<{file: string; position?: [number, number, number]; rotation?: [number, number, number]; scale?: number; tint?: string}> = ({file, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, tint}) => {
  const g = useGLTF(file);
  const obj = useMemo(() => { if (!g) return null; const o = g.scene.clone(true);
    o.traverse((m: any) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; if (tint) { m.material = m.material.clone(); m.material.color.multiply(new THREE.Color(tint)); } } }); return o; }, [g]);
  return obj ? <primitive object={obj} position={position} rotation={rotation} scale={scale} /> : null;
};

// Personaje con esqueleto: anim = nombre del clip; path = [[t, x, z], ...] para caminar por el piso
type ActorP = {file: string; anim: string; t: number; position?: [number, number, number]; rotY?: number; scale?: number; speed?: number;
  zombie?: boolean; tint?: string; offset?: number; fall?: number};
export const Actor: React.FC<ActorP> = ({file, anim, t, position = [0, 0, 0], rotY = 0, scale = 1, speed = 1, zombie = false, tint, offset = 0, fall = 0}) => {
  const g = useGLTF(file);
  const rig = useMemo(() => {
    if (!g) return null;
    const o = skClone(g.scene);
    o.traverse((m: any) => { if (m.isMesh || m.isSkinnedMesh) { m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false;
      if (zombie || tint) { m.material = m.material.clone(); m.material.color = new THREE.Color(zombie ? '#6f8a62' : tint);
        if (zombie) { m.material.emissive = new THREE.Color('#0a1a08'); m.material.roughness = 0.9; } } } });
    const mixer = new THREE.AnimationMixer(o);
    const bones: Record<string, THREE.Bone> = {}; o.traverse((b: any) => { if (b.isBone) bones[b.name.replace(/^mixamorig:?/, '')] = b; });
    if (zombie && bones['Head']) {           // ojos rojos que brillan, pegados a la cabeza
      const head = bones['Head']; const box = new THREE.Box3().setFromObject(o); const hgt = box.max.y - box.min.y;
      const s = head.getWorldScale(new THREE.Vector3()).x || 1; const u = (hgt / 1.8) / s;
      for (const sx of [-1, 1]) {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.018 * u, 10, 10), new THREE.MeshBasicMaterial({color: '#ff2a1a'}));
        eye.position.set(0.032 * u * sx, 0.09 * u, 0.1 * u); head.add(eye);
        const glow = new THREE.Mesh(new THREE.SphereGeometry(0.04 * u, 10, 10), new THREE.MeshBasicMaterial({color: '#ff0000', transparent: true, opacity: 0.35}));
        glow.position.copy(eye.position); head.add(glow);
      }
    }
    return {o, mixer, clips: g.animations as THREE.AnimationClip[], bones};
  }, [g]);
  if (!rig) return null;
  const clip = rig.clips.find(c => c.name === anim) || rig.clips[0];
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
