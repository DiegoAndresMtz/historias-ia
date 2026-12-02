// «El que imita» (Parte 1) — motor 3D: finca en Santander de noche. Guion y voz en stories/cambiapieles/.
// Personajes: tú (sombrero de paja), Canela (Shiba, CC0 Quaternius), tu abuelo (recuerdo en sepia), la cosa (tu abuelo estirado, en cuatro patas).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {Meta, TL, wordTime, clamp, ease, ramp, Flash} from '../kit';
import {Prop, Screamer} from '../three/lib3d';
import {Person, Dog} from '../three/persona3d';
import p1 from '../data/cambiapieles_p1.json';

type V3 = [number, number, number];
type S = React.FC<{t: number; w: (tok: string) => number}>;
const TL1 = p1 as unknown as TL & {amp: number[]};
const WT = (sc: string, tok: string) => wordTime(TL1, sc, tok);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lerp3 = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
// boca: amplitud de la voz solo mientras habla «tú»
const talkAt = (t: number, voice: string) => { const l = TL1.lines.find(x => t >= x.start && t <= x.end); if (!l || (l as any).voice !== voice) return 0;
  return clamp((TL1.amp[Math.floor(t * 30)] || 0) * 1.1); };

export const FILES = ['readyplayer.me.glb', 'facecap.glb', 'ShibaInu.glb', 'Door_1.glb', 'Couch_Medium1.glb', 'Table_RoundLarge.glb', 'Chair_1.glb', 'Window_Large1.glb',
  'Light_Floor1.glb', 'Carpet_1.glb', 'Bookshelf.glb', 'Houseplant_1.glb', 'Shelf_1.glb', 'CommonTree_Dead_1.glb', 'CommonTree_Dead_3.glb', 'PineTree_1.glb', 'PineTree_3.glb',
  'Bush_1.glb', 'Rock_1.glb', 'anims/M_Standing_Idle_001.glb',
  'anims/M_Standing_Idle_Variations_002.glb', 'anims/M_Standing_Idle_Variations_005.glb', 'anims/M_Standing_Expressions_012.glb', 'anims/M_Standing_Expressions_018.glb',
  'anims/M_Talking_Variations_005.glb', 'anims/M_Talking_Variations_002.glb', 'anims/M_Walk_001.glb', 'anims/M_Walk_Backwards_001.glb', 'anims/M_Crouch_Walk_003.glb'];

// ---------------- reparto ----------------
// tú: un muchacho joven (sin bigote, chaqueta y jean), sombrero de paja
const YOU = {tints: {Outfit_Top: '!#3b4656', Outfit_Bottom: '!#2a3550', Footwear: '!#d8d8d8', Headwear: '#e8cf96'}, hide: ['Beard']};
const ABUELO = {tints: {Headwear: '!#6f6a63', Beard: '!#c9c6bf', Outfit_Top: '#5a4a3a', Outfit_Bottom: '#3a332c'}};
const COSA = {tints: {Wolf3D_Head: '#6f766a', Wolf3D_Body: '#6f766a', EyeLeft: '!#000000', EyeRight: '!#000000', Headwear: '!#3a3836', Beard: '!#8a8a86',
  Outfit_Top: '#1e1a18', Outfit_Bottom: '#141210', Teeth: '#5a5040'}};
const IDLE = 'anims/M_Standing_Idle_Variations_002.glb', IDLE2 = 'anims/M_Standing_Idle_Variations_005.glb', FLINCH = 'anims/M_Standing_Expressions_012.glb',
  WORRY = 'anims/M_Standing_Expressions_018.glb', TALK = 'anims/M_Talking_Variations_005.glb', TALK2 = 'anims/M_Talking_Variations_002.glb',
  WALK = 'anims/M_Walk_001.glb', BACK = 'anims/M_Walk_Backwards_001.glb', CRAWL = 'anims/M_Crouch_Walk_003.glb';

// ---------------- cámara (con pulso de cámara en mano) ----------------
const Cam: React.FC<{pos: V3; look: V3; fov?: number; t: number; hand?: number}> = ({pos, look, fov = 38, t, hand = 1}) => {
  const {camera} = useThree() as any;
  const h = hand * 0.012;
  camera.position.set(pos[0] + Math.sin(t * 1.3) * h, pos[1] + Math.sin(t * 1.7 + 1) * h, pos[2] + Math.sin(t * 0.9 + 2) * h);
  camera.lookAt(look[0] + Math.sin(t * 1.1) * h * 1.5, look[1] + Math.sin(t * 1.4) * h, look[2]);
  if (camera.fov !== fov) { camera.fov = fov; camera.updateProjectionMatrix(); }
  return null;
};
const Canvas: React.FC<{children: any; fog?: string; dens?: number; exp?: number}> = ({children, fog = '#0a0e18', dens = 0.05, exp = 1.45}) => (
  <ThreeCanvas width={1080} height={1920} shadows camera={{fov: 38, position: [0, 1.6, 3], near: 0.05, far: 120}}
    onCreated={({gl, scene}: any) => { gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = exp; gl.shadowMap.type = THREE.PCFSoftShadowMap;
      scene.fog = new THREE.FogExp2(fog, dens); scene.background = new THREE.Color(fog); }}>{children}</ThreeCanvas>);

// ---------------- sala de la finca ----------------
const Box: React.FC<{p: V3; s: V3; c: string; r?: number; e?: string; ei?: number}> = ({p, s, c, r = 0.9, e, ei = 1}) => (
  <mesh position={p} castShadow receiveShadow><boxGeometry args={s} /><meshStandardMaterial color={c} roughness={r} emissive={e || '#000'} emissiveIntensity={e ? ei : 0} /></mesh>);
const Room: React.FC<{t: number; lamp?: number; doorShake?: number; under?: number; bedUser?: boolean}> = ({t, lamp = 1, doorShake = 0, under = 1, bedUser = false}) => {
  const fl = 1 - 0.12 * (Math.sin(t * 13) > 0.93 ? 1 : 0);
  const ds = doorShake * Math.sin(t * 60) * 0.012;
  return (<>
    <ambientLight intensity={0.35} color="#6a6f90" />
    <hemisphereLight args={['#ffd0a0', '#201510', 0.35]} />
    <pointLight position={[0.0, 2.3, 0.9]} intensity={14 * lamp} distance={6} decay={2} color="#ffc890" />
    <pointLight position={[1.9, 1.55, -1.2]} intensity={45 * lamp * fl} distance={9} decay={2} color="#ffae5c" castShadow shadow-mapSize={[1024, 1024]} shadow-bias={-0.002} />
    <spotLight position={[-5.5, 3.2, -0.6]} target-position={[0, 0, -0.4]} angle={0.45} penumbra={0.6} intensity={120} distance={14} color="#7f9cff" castShadow />
    {/* piso de tablas, paredes de bahareque encalado con zócalo, vigas */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[6.4, 5.4]} /><meshStandardMaterial color="#4a3423" roughness={0.75} /></mesh>
    {[...Array(14)].map((_, i) => <Box key={i} p={[-3.1 + i * 0.46, 0.002, 0]} s={[0.012, 0.004, 5.4]} c="#2a1c12" />)}
    <Box p={[0, 1.4, -2.6]} s={[6.4, 2.8, 0.1]} c="#a99878" /><Box p={[-3.15, 1.4, 0]} s={[0.1, 2.8, 5.4]} c="#9d8d70" /><Box p={[3.15, 1.4, 0]} s={[0.1, 2.8, 5.4]} c="#a39377" />
    <Box p={[0, 0.45, -2.54]} s={[6.4, 0.9, 0.04]} c="#4f3a28" /><Box p={[-3.1, 0.45, 0]} s={[0.04, 0.9, 5.4]} c="#4f3a28" /><Box p={[3.1, 0.45, 0]} s={[0.04, 0.9, 5.4]} c="#4f3a28" />
    <Box p={[0, 2.85, 0]} s={[6.4, 0.1, 5.4]} c="#3a2a1e" />
    {[-1.6, 0, 1.6].map(z => <Box key={z} p={[0, 2.72, z]} s={[6.3, 0.16, 0.18]} c="#2e2016" />)}
    {/* puerta (con luz que se cuela por debajo) */}
    <group position={[0.2 + ds, 0, -2.5]}><Prop file="Door_1.glb" h={2.15} tint="#7a5536" /></group>
    <mesh position={[0.2, 0.012, -2.47]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[0.95, 0.06]} /><meshBasicMaterial color="#c9d6ff" transparent opacity={0.55 * under} /></mesh>
    {/* ventana con luz de luna */}
    <group position={[-3.08, 1.0, -0.6]} rotation={[0, Math.PI / 2, 0]}><Prop file="Window_Large1.glb" h={1.3} /></group>
    <mesh position={[-3.09, 1.65, -0.6]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[1.2, 1.2]} /><meshBasicMaterial color="#1b2747" /></mesh>
    {/* muebles */}
    {/* cama sencilla de madera (cabecera hacia la lámpara), cobija roja */}
    <Box p={[BED[0], 0.18, BED[2]]} s={[1.0, 0.36, 2.0]} c="#4a3020" /><Box p={[BED[0], 0.45, BED[2]]} s={[0.95, 0.18, 1.95]} c="#d6cdbb" />
    {bedUser ? <Box p={[BED[0], 0.72, BED[2] + 0.45]} s={[0.99, 0.27, 1.12]} c="#7a2e2a" r={1} /> : <Box p={[BED[0], 0.56, BED[2] + 0.3]} s={[0.99, 0.06, 1.35]} c="#7a2e2a" />}<Box p={[BED[0], 0.6, BED[2] - 0.78]} s={[0.6, 0.12, 0.34]} c="#ece6da" />
    <Box p={[BED[0], 0.55, BED[2] - 1.0]} s={[1.0, 1.1, 0.07]} c="#3f2818" /><Box p={[BED[0], 0.35, BED[2] + 1.0]} s={[1.0, 0.7, 0.06]} c="#3f2818" />
    <group position={[1.9, 0, -1.2]}><Prop file="Light_Floor1.glb" h={1.6} emissive="#ffb060" /></group>
    <group position={[1.3, 0, -0.9]}><Prop file="Table_RoundLarge.glb" h={0.76} tint="#8a6a4a" /></group>
    <group position={[0.65, 0, -0.95]} rotation={[0, Math.PI / 2, 0]}><Prop file="Chair_1.glb" h={0.95} tint="#8a6a4a" /></group>
    <group position={[-0.2, 0.01, 0.2]}><Prop file="Carpet_1.glb" h={0.02} tint="#b04a32" /></group>
    <group position={[-2.75, 0, 1.6]} rotation={[0, Math.PI / 2, 0]}><Prop file="Bookshelf.glb" h={1.9} tint="#7a5a3a" /></group>
    <group position={[-2.6, 0, -2.1]}><Prop file="Houseplant_1.glb" h={1.1} /></group>
    <group position={[1.6, 1.55, -2.5]}><Prop file="Shelf_1.glb" h={0.3} tint="#6a4a2a" /></group>
  </>);
};
// ---------------- corredor de afuera ----------------
const Outside: React.FC<{t: number; bulb?: number}> = ({t, bulb = 1}) => {
  const fl = Math.sin(t * 9) > 0.85 || Math.sin(t * 23) > 0.95 ? 0.25 : 1;
  return (<>
    <ambientLight intensity={0.28} color="#40507a" />
    <hemisphereLight args={['#6f86c8', '#10140c', 0.3]} />
    <directionalLight position={[-6, 9, 8]} intensity={1.6} color="#8aa4ff" castShadow shadow-mapSize={[1024, 1024]} />
    <directionalLight position={[4, 3, -6]} intensity={0.9} color="#9fb6ff" />
    <pointLight position={[0.9, 2.4, 0.6]} intensity={22 * bulb * fl} distance={7} decay={2} color="#ffb870" castShadow />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.25, 6]} receiveShadow><planeGeometry args={[60, 40]} /><meshStandardMaterial color="#1d2418" roughness={1} /></mesh>
    {/* fachada encalada, sucia; puerta; ventana encendida por dentro */}
    <Box p={[0, 1.5, -0.1]} s={[9, 3.2, 0.2]} c="#b9b09c" />
    <Box p={[0, 0.35, 0.0]} s={[9, 0.7, 0.05]} c="#3d4a3a" />
    <group position={[0.2, 0, 0.0]}><Prop file="Door_1.glb" h={2.15} tint="#6a5040" /></group>
    <Box p={[-2.2, 1.55, 0.02]} s={[1.2, 1.1, 0.04]} c="#ffc77a" e="#ffaa55" ei={1.3} />
    <Box p={[-2.2, 1.55, 0.06]} s={[0.06, 1.1, 0.04]} c="#2a1c12" /><Box p={[-2.2, 1.55, 0.06]} s={[1.2, 0.06, 0.04]} c="#2a1c12" />
    {/* corredor: piso de madera, alero con tejas, pilares */}
    <Box p={[0, -0.05, 1.2]} s={[9, 0.2, 2.4]} c="#4d3826" />
    <Box p={[0, 2.95, 1.25]} s={[9.4, 0.12, 2.8]} c="#5a2e22" />
    {[-3.6, -1.2, 1.6, 3.8].map(x => <Box key={x} p={[x, 1.45, 2.3]} s={[0.16, 2.9, 0.16]} c="#3b2a1c" />)}
    <mesh position={[0.9, 2.82, 0.5]}><sphereGeometry args={[0.035, 10, 10]} /><meshBasicMaterial color={fl > 0.5 ? '#ffd9a0' : '#664'} /></mesh>
    {/* monte: árboles secos y pinos en la neblina */}
    {[[-7, 9, 'PineTree_1', 7], [6, 11, 'PineTree_3', 8], [-3.5, 14, 'CommonTree_Dead_1', 6], [3, 16, 'CommonTree_Dead_3', 7], [9, 6, 'CommonTree_Dead_1', 5], [-9.5, 5, 'PineTree_3', 6]].map(([x, z, f, h], i) =>
      <group key={i} position={[x as number, -0.25, z as number]}><Prop file={f + '.glb'} h={h as number} tint="#55605a" /></group>)}
    {[[-4.5, 4], [4.2, 3.5], [-1.5, 6]].map(([x, z], i) => <group key={'b' + i} position={[x, -0.25, z]}><Prop file="Bush_1.glb" h={0.9} tint="#3a4a3a" /></group>)}
  </>);
};

// ---------------- estado del mundo en el tiempo ----------------
const YOU_POS: V3 = [-0.25, 0, 0.35];
// la cama contra la pared derecha; tú acostado de lado mirando a la pared, Canela dormida a tus pies
const BED: V3 = [2.55, 0, 0.35]; const MAT = 0.6;
const SLEEP_YOU: V3 = [2.6, 0.66, 1.38], SLEEP_DOG: V3 = [2.4, 0.85, 1.0];
const DOG_SLEEP: V3 = [0.15, 0, 0.75], TABLE: V3 = [1.3, 0, -0.85];
const DOOR_IN: V3 = [0.2, 1.2, -2.5];

// ---------------- escenas ----------------
const p01: S = ({t}) => { const k = ramp(t, 0, 4.6);   // afuera: «tu perra» rasca la puerta
  return (<Canvas fog="#0b1020" dens={0.06} exp={1.2}><Cam t={t} pos={lerp3([1.3, 1.05, 3.4], [0.55, 0.7, 1.95], k)} look={[0.2, 0.5, 0.3]} fov={36} />
    <Outside t={t} />
    <Dog t={t} position={[0.25, 0.05, 0.45]} rotY={Math.PI + 0.15} anims={[[0, 'Attack']]} speed={0.55} tint="#9a8a7a" h={0.58} />
  </Canvas>); };
const Sleeper: React.FC<{t: number}> = ({t}) => <Person t={t} position={SLEEP_YOU} rotY={Math.PI / 2} lie clips={[[0, 'anims/M_Standing_Idle_001.glb']]} seed={2} {...YOU} />;
const p02: S = ({t}) => { const k = ramp(t, 5.6, 1.9);   // adentro: estás dormido; Canela dormida a tus pies, en la cama
  return (<Canvas fog="#120c08" dens={0.03}><Cam t={t} pos={lerp3([0.55, 1.85, 2.15], [1.15, 1.55, 1.75], ramp(t, 5.0, 2.5))} look={lerp3([2.45, 0.8, 0.9], [2.5, 0.75, 0.2], ramp(t, 5.0, 2.5))} fov={44} />
    <Room t={t} lamp={0.6} bedUser />
    <Sleeper t={t} />
    <Dog t={t} position={SLEEP_DOG} rotY={1.2} anims={[[0, 'Death']]} h={0.45} />
  </Canvas>); };
const p03: S = ({t}) => { const up = WT('p03', 'cabeza');   // plano general del cuarto; a las tres, Canela levanta la cabeza
  return (<Canvas fog="#120c08" dens={0.025}><Cam t={t} pos={lerp3([-0.9, 2.35, 2.35], [-0.5, 2.1, 2.25], ramp(t, 8.2, 6))} look={[2.3, 0.75, 0.3]} fov={46} />
    <Room t={t} lamp={0.6} bedUser />
    <Sleeper t={t} />
    <Dog t={t} position={SLEEP_DOG} rotY={1.2} anims={[[0, 'Death'], [up - 0.2, 'Idle_2_HeadLow']]} h={0.45} tuck={ramp(t, up + 0.5, 1)} />
  </Canvas>); };
const p04: S = ({t}) => { const wh = WT('p04', 'llorar'), hb = WT('p04', 'hambre');   // por encima del hombro: la puerta
  return (<Canvas fog="#120c08" dens={0.03}><Cam t={t} pos={[0.35, 1.68, 1.45]} look={lerp3([0.0, 1.3, -2.4], [0.15, 1.0, -2.5], ramp(t, 14.7, 5))} fov={lerp(40, 30, ramp(t, 14.7, 5.5))} />
    <Room t={t} doorShake={(t > wh && t < wh + 1.4) || (t > hb && t < hb + 1.2) ? 1 : 0} under={0.7 + 0.3 * Math.sin(t * 3)} />
    <Person t={t} position={YOU_POS} rotY={0.1} clips={[[0, WORRY], [17, IDLE2]]} look={[[0, DOOR_IN]]} fear={0.6} seed={2} {...YOU} />
    <Dog t={t} position={[0.15, 0, 0.55]} rotY={Math.PI} anims={[[0, 'Idle_2_HeadLow']]} tuck={1} tremble={1} h={0.5} />
  </Canvas>); };
const p05: S = ({t}) => (   // primer plano: le hablas a Canela (boca con la voz)
  <Canvas fog="#120c08" dens={0.02}><Cam t={t} pos={[0.2, 1.62, 1.35]} look={[-0.25, 1.52, 0.35]} fov={30} />
    <Room t={t} />
    <Person t={t} position={YOU_POS} rotY={0.4} clips={[[0, TALK2]]} look={[[0, [0.15, 0.3, 0.8]]]} talk={talkAt(t, 'Y')} fear={0.5} seed={2} {...YOU} />
    <Dog t={t} position={[0.15, 0, 0.75]} rotY={Math.PI * 1.2} anims={[[0, 'Idle_2_HeadLow']]} tuck={1} tremble={1} h={0.5} />
  </Canvas>);
const p06: S = ({t}) => { const t0 = 22.9, k = ramp(t, t0 + 0.3, 2.2), hid = t > t0 + 2.4;   // Canela corre a esconderse bajo la mesa
  const dp = lerp3([0.15, 0, 0.65], [TABLE[0] - 0.1, 0, TABLE[2] + 0.05], k);
  return (<Canvas fog="#120c08" dens={0.025}><Cam t={t} pos={[-0.35, 0.55, 1.9]} look={lerp3([0.3, 0.3, 0.4], [1.2, 0.3, -0.75], k)} fov={38} />
    <Room t={t} />
    <Person t={t} position={YOU_POS} rotY={0.9} clips={[[0, IDLE2]]} look={[[0, [dp[0], 0.3, dp[2]]]]} fear={0.6} seed={2} {...YOU} />
    <Dog t={t} position={dp} rotY={hid ? Math.PI * 0.8 : Math.atan2(TABLE[0] - 0.15, TABLE[2] - 0.65)} anims={[[0, 'Walk'], [t0 + 2.4, 'Idle_2_HeadLow']]} speed={1.3} tuck={1} tremble={hid ? 1.4 : 0.3} h={0.5} />
  </Canvas>); };
const p07: S = ({t}) => (   // recuerdo en sepia: tu abuelo, junto a la puerta, te deja la regla
  <AbsoluteFill style={{filter: 'sepia(0.85) contrast(1.15) brightness(0.95)'}}>
    <Canvas fog="#1a120a" dens={0.02} exp={1.35}><Cam t={t} pos={[0.95, 1.55, -0.15]} look={[0.0, 1.5, -1.7]} fov={34} hand={0.6} />
      <Room t={t} lamp={1.4} />
      <Person t={t} position={[-0.15, 0, -1.75]} rotY={0.55} clips={[[0, TALK]]} look={[[0, [0.95, 1.55, -0.15]], [31.5, DOOR_IN], [33, [0.95, 1.55, -0.15]]]} seed={9} {...ABUELO} />
    </Canvas>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 30%, rgba(20,10,0,.85) 100%)'}} />
  </AbsoluteFill>);
const p08: S = ({t}) => { const st = 34.9, nm = WT('p08', 'nombre'), k = ramp(t, st + 0.4, nm - st - 0.6);   // caminas hacia la puerta… algo dice tu nombre
  const pos = lerp3(YOU_POS, [0.05, 0, -1.25], k);
  return (<Canvas fog="#0e0a08" dens={0.035}><Cam t={t} pos={[pos[0] + 0.75, 1.25, pos[2] + 1.6]} look={[pos[0] - 0.1, 1.3, pos[2] - 1.0]} fov={40} />
    <Room t={t} lamp={0.8} under={t > nm - 0.3 ? 1 : 0.5} />
    <Person t={t} position={pos} rotY={Math.PI + 0.1} clips={[[0, WALK], [nm - 0.6, IDLE2], [nm, FLINCH]]} look={[[0, DOOR_IN]]} fear={t > nm ? 1 : 0.6} seed={2} {...YOU} />
  </Canvas>); };
const p09: S = ({t}) => { const mj = WT('p09', 'Mijo');   // la puerta, de cerca: golpes y sombra de pies por debajo
  return (<Canvas fog="#0e0a08" dens={0.03}><Cam t={t} pos={[0.45, 1.05, -1.25]} look={[0.2, 0.75, -2.5]} fov={lerp(42, 34, ramp(t, 39.3, 2.2))} />
    <Room t={t} lamp={0.7} doorShake={t > mj - 0.1 && t < mj + 1.2 ? 1.5 : 0} under={0.25 + 0.2 * Math.sin(t * 2)} />
  </Canvas>); };
const p10: S = ({t}) => { const st = 41.9, ab = WT('p10', 'abuelo'), k = ramp(t, st, 3.2);   // tu cara: retrocedes
  const pos = lerp3([0.05, 0, -1.25], [0.0, 0, -0.55], k);
  return (<Canvas fog="#0e0a08" dens={0.03}><Cam t={t} pos={[pos[0] + 0.15, 1.6, pos[2] - 0.95]} look={[pos[0], 1.58, pos[2]]} fov={t > ab ? 27 : 33} hand={t > ab ? 2.5 : 1} />
    <Room t={t} lamp={0.8} />
    <Person t={t} position={pos} rotY={Math.PI} clips={[[0, BACK], [st + 2.6, FLINCH]]} look={[[0, DOOR_IN]]} fear={1} seed={2} {...YOU} />
  </Canvas>); };
const p11: S = ({t}) => {   // la ventana → afuera: tu abuelo en cuatro patas olfatea la puerta, se levanta, es más alto que la puerta → susto
  const ab = WT('p11', 'abuelo'), ol = WT('p11', 'olfateando'), lv = WT('p11', 'levanta'), al = WT('p11', 'alto');
  if (t < ab - 0.2) return (<Canvas fog="#0e0a08" dens={0.03}><Cam t={t} pos={[-1.35, 1.75, 1.0]} look={[-3.0, 1.45, -0.7]} fov={40} />
    <Room t={t} lamp={0.6} />
    <Person t={t} position={[-2.45, 0, -0.35]} rotY={-Math.PI / 2 - 0.25} clips={[[0, IDLE2]]} look={[[0, [-6, 1.3, -1.0]]]} fear={0.9} seed={2} {...YOU} />
  </Canvas>);
  if (t >= al - 0.05) return (<AbsoluteFill style={{background: '#000'}}>{t < al + 1.35 &&
    <ThreeCanvas width={1080} height={1920} camera={{fov: 30, position: [0, 0.25, 6.8 - 2.0 * ramp(t, al, 0.5)], near: 0.1, far: 50}}
      onCreated={({gl}: any) => { gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.15; }}>
      <color attach="background" args={['#010101']} />
      <pointLight position={[0, -2.4, 2.4]} intensity={55} distance={12} color="#ff2a10" />
      <pointLight position={[2.4, 2.6, 2.2]} intensity={14} distance={12} color="#8fa8ff" />
      <ambientLight intensity={0.06} />
      <Screamer t={t} t0={al} />
    </ThreeCanvas>}<Flash t={t} at={al} col="255,30,30" d={0.3} /></AbsoluteFill>);
  // afuera, visto desde la ventana
  const crawlK = ramp(t, ab, ol - ab), x = lerp(-1.6, -0.25, crawlK);
  const up = ramp(t, lv, al - lv - 0.15);
  return (<Canvas fog="#0b1020" dens={0.05} exp={1.15}><Cam t={t} pos={lerp3([-2.4, 1.6, 2.2], [-1.9, 1.5, 2.0], ramp(t, ab, 5))} look={[x + 0.2, lerp(0.7, 1.9, up), 0.75]} fov={lerp(44, 36, up)} hand={0.7} />
    <Outside t={t} bulb={1 - 0.5 * up} />
    <Person t={t} position={[x, 0, 0.75]} rotY={up > 0.5 ? 2.2 : Math.PI / 2 + 0.6 * ramp(t, ol, 0.8)} clips={[[0, CRAWL], [lv, IDLE]]}
      bend={1 - up} tilt={0.15 + 0.5 * up} scale={[0.9, 1 + 0.48 * up, 0.9]} look={[[0, null], [lv + 0.5, [-1.9, 1.5, 2.0]]]} seed={7} {...COSA} />
    {/* la ventana en primer plano (estás detrás del vidrio) */}
    <Box p={[-2.4, 0.55, 1.7]} s={[1.6, 0.08, 0.08]} c="#1a120c" /><Box p={[-2.4, 2.55, 1.7]} s={[1.6, 0.08, 0.08]} c="#1a120c" />
  </Canvas>); };
const p12: S = ({t}) => (   // tarjeta final sobre la cosa quieta, de pie, en el corredor
  <Canvas fog="#0b1020" dens={0.055} exp={1.0}><Cam t={t} pos={[-0.5, 1.5, 6.2]} look={[0.1, 1.5, 0.6]} fov={38} hand={0.5} />
    <Outside t={t} bulb={0.4} />
    <Person t={t} position={[-0.3, 0, 0.75]} rotY={0.05} clips={[[0, IDLE]]} tilt={0.6} scale={[0.9, 1.48, 0.9]} look={[[0, [-0.5, 1.5, 6.2]]]} seed={7} {...COSA} />
  </Canvas>);

export const CAMBIAPIELES: Record<number, Meta> = {
  1: {title: ['Tu perra llora afuera para que le abras…', 'pero tu perra está adentro'], badge: 'PARTE 1', audio: 'cambiapieles_p1.m4a', tl: TL1,
    endcard: ['¿QUÉ HACES?', 'Apagas todo y te escondes con Canela', 'Sales por atrás y corres al carro', 'PARTE 2 HOY · SÍGUEME'],
    keys: ['perra', 'afuera', 'llorando', 'rascando', 'aquí', 'dormida', 'pies', 'solo', 'santander', 'tres', 'canela', 'cabeza', 'llorar', 'igualito', 'hambre', 'ladra',
      'mesa', 'temblando', 'regla', 'noche', 'abras', 'quieres', 'nombre', 'abuelo', 'murió', 'meses', 'ventana', 'cuatro', 'patas', 'olfateando', 'despacio', 'alto', 'puerta', 'a', 'b', 'comenta', 'sígueme'],
    scenes: {p01, p02, p03, p04, p05, p06, p07, p08, p09, p10, p11, p12}, preload: FILES} as Meta,
};
