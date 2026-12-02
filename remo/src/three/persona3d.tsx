// Personajes 3D con personalidad: mirada que sigue cosas, ojos inquietos, boca que habla con la voz, miedo (temblor y respiración),
// cambio suave entre animaciones de captura de movimiento. Perros con cola y orejas que reaccionan. La «cosa»: cuerpo de perro en dos patas con cara humana.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {clone as skClone} from 'three/examples/jsm/utils/SkeletonUtils.js';
import {LOADED} from './lib3d';

const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = (x: number) => { x = clamp(x); return x * x * (3 - 2 * x); };
const IP: Record<string, THREE.AnimationClip> = {};
const inPlace = (f: string) => {   // clip sin avance de cadera: el desplazamiento lo decide la escena
  if (IP[f]) return IP[f];
  const c = (LOADED[f].animations[0] as THREE.AnimationClip).clone();
  c.tracks.forEach(tr => { if (/Hips\.position$/.test(tr.name)) { const v = tr.values; const x0 = v[0], z0 = v[2];
    for (let i = 0; i < v.length; i += 3) { v[i] = x0; v[i + 2] = z0; } } });
  return (IP[f] = c);
};
// claves [t, valor]: valor vigente con transición suave de d segundos
export function keyed<T>(keys: [number, T][], t: number): {a: T; b: T; k: number} {
  let i = 0; while (i + 1 < keys.length && t >= keys[i + 1][0]) i++;
  return {a: i > 0 ? keys[i - 1][1] : keys[0][1], b: keys[i][1], k: i > 0 ? sm((t - keys[i][0]) / 0.45) : 1};
}
type V3 = [number, number, number];
const noise = (t: number, s: number) => Math.sin(t * 1.7 + s) * 0.5 + Math.sin(t * 3.9 + s * 2.1) * 0.3 + Math.sin(t * 8.3 + s * 0.7) * 0.2;

export type PersonP = {t: number; file?: string; position: V3; rotY?: number;
  clips: [number, string][];                 // [desde t, animación RPM] (crossfade 0.45 s)
  look?: [number, V3 | null][];              // [desde t, punto al que mira] (null = donde mande la animación)
  talk?: number;                             // 0..1 apertura de boca (de la amplitud de la voz)
  fear?: number;                             // 0..1 temblor + respiración agitada + hombros encogidos
  tints?: Record<string, string>;            // por malla: {Top: '#..', Bottom: '#..'}
  hide?: string[];                           // mallas a esconder (ej. 'Headwear')
  seed?: number;
  scale?: V3;                                // estirar (la cosa es más alta y flaca)
  bend?: number;                             // 0..1 doblado hacia delante, manos al piso (en cuatro patas)
  tilt?: number;                             // cabeza ladeada (radianes)
  arms?: number};                            // brazos: rotación extra hacia delante (prueba)
export const Person: React.FC<PersonP> = ({t, file = 'readyplayer.me.glb', position, rotY = 0, clips, look = [], talk = 0, fear = 0, tints = {}, hide = [], seed = 1, scale = [1, 1, 1], bend = 0, tilt = 0, arms}) => {
  const g = LOADED[file];
  const rig = useMemo(() => {
    const o = skClone(g.scene);
    o.traverse((m: any) => { if (m.isMesh || m.isSkinnedMesh) { m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false;
      for (const [k, c] of Object.entries(tints)) if (m.name.includes(k)) { m.material = m.material.clone();
        if (c.startsWith('!')) { m.material.map = null; m.material.color = new THREE.Color(c.slice(1)); } else m.material.color = new THREE.Color(c); }
      if (hide.some(h => m.name.includes(h))) m.visible = false; } });
    const bones: Record<string, THREE.Bone> = {}; o.traverse((b: any) => { if (b.isBone) bones[b.name] = b; });
    const faces: any[] = []; o.traverse((m: any) => { if (m.morphTargetDictionary && m.morphTargetDictionary.mouthOpen !== undefined) faces.push(m); });
    return {o, mixer: new THREE.AnimationMixer(o), bones, faces};
  }, [g]);
  // animación con transición suave
  const c = keyed(clips, t);
  rig.mixer.stopAllAction();
  const A = rig.mixer.clipAction(inPlace(c.b)); A.reset().play(); A.setEffectiveWeight(c.k);
  if (c.k < 1 && c.a !== c.b) { const P = rig.mixer.clipAction(inPlace(c.a)); P.reset().play(); P.setEffectiveWeight(1 - c.k); }
  rig.mixer.setTime(t);
  const B = rig.bones;
  // miedo: hombros arriba, pecho que respira rápido, temblor fino
  const br = Math.sin(t * (1.6 + 3.2 * fear) * Math.PI) * (0.012 + 0.03 * fear);
  if (B.Spine1) B.Spine1.rotateX(br);
  if (B.Spine2) B.Spine2.rotateX(0.06 * fear);
  for (const s of ['Left', 'Right']) if (B[s + 'Shoulder']) B[s + 'Shoulder'].rotateZ((s === 'Left' ? -1 : 1) * 0.12 * fear);
  if (fear > 0 && B.Spine) { B.Spine.rotateZ(Math.sin(t * 37 + seed) * 0.006 * fear); B.Spine.rotateX(Math.sin(t * 29 + seed) * 0.005 * fear); }
  // mirada: cuello y cabeza giran hacia el punto (con transición), más un vaivén vivo
  const L = keyed(look.length ? look : [[0, null]], t);
  const ang = (p: V3 | null) => { if (!p) return [0, 0];
    const dx = p[0] - position[0], dy = p[1] - (position[1] + 1.62), dz = p[2] - position[2];
    let yaw = Math.atan2(dx, dz) - rotY; yaw = Math.atan2(Math.sin(yaw), Math.cos(yaw));
    return [clamp(yaw, -1.25, 1.25), clamp(Math.atan2(dy, Math.hypot(dx, dz)), -0.6, 0.5)]; };
  const [ya, pa] = ang(L.a), [yb, pb] = ang(L.b);
  const yaw = ya + (yb - ya) * L.k + noise(t * 0.6, seed) * 0.05, pit = pa + (pb - pa) * L.k + noise(t * 0.5, seed + 3) * 0.03;
  if (B.Neck) { B.Neck.rotateY(yaw * 0.4); B.Neck.rotateX(-pit * 0.35); }
  if (B.Head) { B.Head.rotateY(yaw * 0.55); B.Head.rotateX(-pit * 0.55); }
  // ojos: pequeños saltos (sacádicos), más rápidos con miedo
  const sacc = Math.floor(t * (1.3 + 2.5 * fear) + seed);
  const ex = (Math.sin(sacc * 12.9898 + seed) * 43758.5453 % 1) * 0.18 * (0.5 + fear), ey = (Math.sin(sacc * 78.233 + seed) * 12345.678 % 1) * 0.08;
  for (const e of ['LeftEye', 'RightEye']) if (B[e]) { B[e].rotateY(ex + yaw * 0.25); B[e].rotateX(ey - pit * 0.2); }
  // la cosa: doblada en cuatro patas, cabeza ladeada
  if (bend > 0) {
    if (B.Spine) B.Spine.rotateX(0.55 * bend); if (B.Spine1) B.Spine1.rotateX(0.4 * bend); if (B.Spine2) B.Spine2.rotateX(0.3 * bend);
    if (B.Neck) B.Neck.rotateX(-0.7 * bend); if (B.Head) B.Head.rotateX(-0.5 * bend);
    const ar = arms ?? ((globalThis as any).__ARMS ?? -1.0);
    for (const sd of ['Left', 'Right']) { if (B[sd + 'Arm']) B[sd + 'Arm'].rotateX(ar * bend); if (B[sd + 'ForeArm']) B[sd + 'ForeArm'].rotateX(-0.2 * bend); }
    if (B.Hips) B.Hips.position.y *= 1 - 0.35 * bend;
    for (const sd of ['Left', 'Right']) { if (B[sd + 'UpLeg']) B[sd + 'UpLeg'].rotateX(-0.9 * bend); if (B[sd + 'Leg']) B[sd + 'Leg'].rotateX(1.3 * bend); }
  }
  if (tilt && B.Head) B.Head.rotateZ(tilt);
  // boca
  for (const m of rig.faces) { const d = m.morphTargetDictionary; m.morphTargetInfluences[d.mouthOpen] = clamp(talk * 0.85 + fear * 0.12);
    if (d.mouthSmile !== undefined) m.morphTargetInfluences[d.mouthSmile] = -0.0; }
  return <primitive object={rig.o} position={position} rotation={[0, rotY, 0]} scale={scale} />;
};

// ---------------- perros (Quaternius, CC0) ----------------
export type DogP = {t: number; file?: string; position: V3; rotY?: number; h?: number;
  anims: [number, string][];        // [desde t, clip] p. ej. 'Idle', 'Walk', 'Death' (Death se queda acostado = dormido)
  tuck?: number;                    // 0..1 cola entre las patas + orejas atrás + agachado
  tremble?: number; tint?: string; speed?: number};
const dogClip = (g: any, n: string) => (g.animations as THREE.AnimationClip[]).find(c => c.name.endsWith('|' + n)) || g.animations[0];
export const Dog: React.FC<DogP> = ({t, file = 'ShibaInu.glb', position, rotY = 0, h = 0.55, anims, tuck = 0, tremble = 0, tint, speed = 1}) => {
  const g = LOADED[file];
  const rig = useMemo(() => {
    const o = skClone(g.scene);
    o.traverse((m: any) => { if (m.isMesh || m.isSkinnedMesh) { m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false;
      if (tint && /Main/.test(m.material.name)) { m.material = m.material.clone(); m.material.color.multiply(new THREE.Color(tint)); } } });
    o.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(o); const k = h / (b.max.y - b.min.y);
    const wrap = new THREE.Group(); o.scale.multiplyScalar(k); o.position.y -= b.min.y * k; wrap.add(o);
    const bones: Record<string, THREE.Bone> = {}; o.traverse((x: any) => { if (x.isBone) bones[x.name] = x; });
    return {wrap, mixer: new THREE.AnimationMixer(o), bones};
  }, [g]);
  const c = keyed(anims, t);
  rig.mixer.stopAllAction();
  const start = anims.filter(a => a[0] <= t).slice(-1)[0]?.[0] ?? 0;
  const play = (n: string, w: number, t0: number) => { const a = rig.mixer.clipAction(dogClip(g, n));
    if (n === 'Death' || n === 'Jump_ToIdle') { a.setLoop(THREE.LoopOnce, 1); a.clampWhenFinished = true; }
    a.reset().play(); a.setEffectiveWeight(w); a.time = n === 'Death' ? 99 : Math.max(0, (t - t0) * speed); };
  rig.mixer.time = 0;
  play(c.b, c.k, start); if (c.k < 1 && c.a !== c.b) play(c.a, 1 - c.k, 0);
  rig.mixer.update(0);
  const B = rig.bones;
  if (tuck > 0) {
    for (const [n, a] of [['Tail1', 0.9], ['Tail2', 0.45], ['Tail3', 0.3]] as [string, number][]) if (B[n]) B[n].rotateX(a * tuck);
    for (const s of ['L', 'R']) { if (B['Ear1.' + s]) B['Ear1.' + s].rotateX(-0.7 * tuck); }
    if (B.Neck1) B.Neck1.rotateX(0.25 * tuck);
  }
  const sh = tremble * 0.006;
  return <primitive object={rig.wrap} position={[position[0] + Math.sin(t * 47) * sh, position[1], position[2] + Math.cos(t * 41) * sh]} rotation={[0, rotY, 0]} />;
};

// ---------------- la cosa: perro gigante parado en dos patas, con cara humana ----------------
export const Thing: React.FC<{t: number; position: V3; rotY?: number; h?: number; anim?: string; headTilt?: number; scream?: number}> = ({t, position, rotY = 0, h = 2.7, anim = 'Idle', headTilt = 0, scream = 0}) => {
  const g = LOADED['Wolf.glb'], fg = LOADED['facecap.glb'];
  const rig = useMemo(() => {
    const o = skClone(g.scene);
    o.traverse((m: any) => { if (m.isMesh || m.isSkinnedMesh) { m.castShadow = true; m.frustumCulled = false; m.material = m.material.clone();
      if (/Eyes/.test(m.material.name)) m.visible = false; else { m.material.color = new THREE.Color(/Light/.test(m.material.name) ? '#4a4540' : '#1b1816'); m.material.roughness = 1; } } });
    o.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(o);
    const len = b.max.z - b.min.z; const k = h / len;           // de largo pasa a alto: se para en las patas de atrás
    o.scale.multiplyScalar(k);
    const stand = new THREE.Group(); stand.add(o); stand.rotation.x = -1.32;
    const wrap = new THREE.Group(); wrap.add(stand); wrap.updateMatrixWorld(true); const b2 = new THREE.Box3().setFromObject(stand); stand.position.y -= b2.min.y;
    const bones: Record<string, THREE.Bone> = {}; o.traverse((x: any) => { if (x.isBone) bones[x.name] = x; });
    // cara humana pegada a la cabeza del perro (facecap, 52 gestos)
    const face = skClone(fg.scene);
    face.traverse((m: any) => { if (m.isMesh) { m.frustumCulled = false; m.material = m.material.clone(); const nm = (m.name + (m.parent?.name || '')).toLowerCase();
      if (/eye/.test(nm)) { m.material.color = new THREE.Color('#050505'); m.material.map = null; m.material.emissive = new THREE.Color('#140000'); }
      else { m.material.color = new THREE.Color('#b9b2a6'); m.material.roughness = 0.9; } } });
    const holder = new THREE.Group(); holder.add(face); bones.Head?.add(holder);
    return {wrap, mixer: new THREE.AnimationMixer(o), bones, face, holder, k};
  }, [g]);
  rig.mixer.stopAllAction(); const a = rig.mixer.clipAction(dogClip(g, anim)); a.reset().play(); rig.mixer.setTime(t * 0.8);
  const B = rig.bones;
  const LG = (globalThis as any).__LEG || [0.9, -0.6, 1.2, 0];
  for (const s of ['L', 'R']) { if (B['FrontUpperLeg.' + s]) B['FrontUpperLeg.' + s].rotateX(LG[0]); if (B['FrontLowerLeg.' + s]) B['FrontLowerLeg.' + s].rotateX(LG[1]);
    if (B['BackUpperLeg.' + s]) B['BackUpperLeg.' + s].rotateX(LG[2]); if (B['BackLeg.' + s]) B['BackLeg.' + s].rotateX(LG[3]); }
  if (B.Neck1) B.Neck1.rotateX(0.9);                         // el cuello compensa: la cara mira al frente
  if (B.Head) { B.Head.rotateZ(headTilt); B.Head.rotateX(0.25 + 0.06 * Math.sin(t * 1.3)); }
  // la cara: escala en el espacio del hueso (que viene escalado por el modelo)
  const hs = 1 / (rig.k * 100);
  rig.holder.scale.setScalar(hs * 0.0042); rig.holder.position.set(0, 0.0016 / (rig.k * 0.01) * 0.0, 0);
  rig.holder.rotation.set(-Math.PI / 2 + 0.2, 0, 0);
  rig.face.traverse((m: any) => { if (m.morphTargetDictionary) { const d = m.morphTargetDictionary, inf = m.morphTargetInfluences;
    const set = (n: string, v: number) => { if (d[n] !== undefined) inf[d[n]] = v; };
    set('jawOpen', scream); set('mouthStretch_L', 0.9 * scream); set('mouthStretch_R', 0.9 * scream); set('eyeWide_L', 0.4 + 0.6 * scream); set('eyeWide_R', 0.4 + 0.6 * scream);
    set('browInnerUp', scream); set('mouthSmile_L', 0.35 * (1 - scream)); set('mouthSmile_R', 0.35 * (1 - scream)); set('noseSneer_L', 0.8 * scream); set('noseSneer_R', 0.8 * scream); } });
  return <primitive object={rig.wrap} position={position} rotation={[0, rotY, 0]} />;
};
