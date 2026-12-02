// Demo 3D: persecución en una calle de noche (10 s)
import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {Actor, Prop, useTime, usePreload, Screamer} from './lib3d';
import {ZombieCloseup, Flash, Vignette, Grain, ramp, clamp} from '../kit';
const FILES = ['readyplayer.me.glb', 'facecap.glb', 'anims/M_Run_001.glb', 'anims/M_Walk_001.glb', 'anims/M_Jog_001.glb', 'anims/M_Standing_Idle_Variations_002.glb', '2Story_Mat.glb', '3Story_Slim_Mat.glb', '2Story_Sign_Mat.glb', '2Story_Balcony_Mat.glb', 'Streetlight_Single.glb', 'TrafficLight.glb'];
const CamRig: React.FC<{t: number}> = ({t}) => null;
export const Test3D: React.FC = () => {
  const t = useTime();
  const ready = usePreload(FILES);
  if (!ready) return null;
  const run = Math.min(t, 5.2);
  const pz = -14 + run * 3.2;                    // el protagonista corre hacia la cámara
  const stop = t > 5.2;
  // cámara: va de espaldas delante de él, baja; a los 5.2 s gira a un plano lateral
  const side = ramp(t, 5.0, 0.8);
  const cam: [number, number, number] = [3.2 * side, 1.1 + 0.6 * side, pz + 4.2 - 1.2 * side];
  const look: [number, number, number] = [0, 1.3, pz - 6 * (1 - side)];
  const flick = (Math.floor(t * 9) % 7 === 0) ? 0.2 : 1;
  const horde = [[-1.4, -4.5, 0.62], [1.3, -5.2, 0.58], [0.2, -6.6, 0.55], [-2.2, -8.0, 0.6], [2.4, -8.8, 0.5], [-0.6, -10.5, 0.57]];
  return (<AbsoluteFill style={{background: '#04050a'}}>
    {t < 7.2 && <ThreeCanvas width={1080} height={1920} shadows camera={{fov: 55, position: cam, near: 0.1, far: 150}}
      onCreated={({gl, scene}: any) => { gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.25; scene.fog = new THREE.FogExp2('#0b1020', 0.045); }}>
      <CameraLook look={look} pos={cam} />
      <color attach="background" args={['#070a14']} />
      <ambientLight intensity={0.35} color="#5a6aa0" />
      <directionalLight position={[-8, 14, 6]} intensity={0.7} color="#9fb4ff" castShadow shadow-mapSize={[1024, 1024]} />
      {[-12, -2, 8].map((z, i) => <pointLight key={i} position={[2.6, 4.3, z]} intensity={(i === 1 ? flick : 1) * 55} distance={16} color="#ffb060" castShadow={i === 1} />)}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0, -10]}><planeGeometry args={[40, 90]} /><meshStandardMaterial color="#17191f" roughness={0.45} metalness={0.3} /></mesh>
      {[-30, -18, -6, 6].map((z, i) => <React.Fragment key={z}>
        <Prop file={['2Story_Mat.glb', '3Story_Slim_Mat.glb', '2Story_Balcony_Mat.glb', '2Story_Sign_Mat.glb'][i]} position={[-5.2, 0, z]} rotation={[0, Math.PI / 2, 0]} scale={1.3} tint="#9aa0b8" />
        <Prop file={['2Story_Sign_Mat.glb', '2Story_Mat.glb', '3Story_Slim_Mat.glb', '2Story_Balcony_Mat.glb'][i]} position={[5.2, 0, z - 4]} rotation={[0, -Math.PI / 2, 0]} scale={1.3} tint="#9aa0b8" />
      </React.Fragment>)}
      {[-12, -2, 8].map(z => <Prop key={z} file="Streetlight_Single.glb" position={[3, 0, z]} rotation={[0, -Math.PI / 2, 0]} />)}
      <Actor file="readyplayer.me.glb" animFile={stop ? 'anims/M_Standing_Idle_Variations_002.glb' : 'anims/M_Run_001.glb'} t={t} position={[0, 0, pz]} rotY={stop ? Math.PI * 0.85 : 0} speed={stop ? 1 : 1.05} />
      {horde.map(([x, dz, sp], i) =>  <Actor key={i} file="readyplayer.me.glb" animFile={i % 2 ? 'anims/M_Jog_001.glb' : 'anims/M_Walk_001.glb'} t={t} position={[x + Math.sin(t * 2 + i) * 0.2, 0, -14 + dz + t * 3.0]} rotY={0} zombie speed={sp * (i % 2 ? 1.1 : 1.6)} offset={i * 0.7} />)}
    </ThreeCanvas>}
    {t >= 7.2 && t < 8.8 && <ThreeCanvas width={1080} height={1920} camera={{fov: 32, position: [0, 0.3, 7.5 - 2.2 * ramp(t, 7.2, 1.0)], near: 0.1, far: 50}}
      onCreated={({gl}: any) => { gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.2; }}>
      <color attach="background" args={['#020102']} />
      <pointLight position={[0, -2.2, 2.6]} intensity={60} distance={12} color="#ff2a10" />
      <pointLight position={[2.2, 2.5, 2.5]} intensity={18} distance={12} color="#8fa8ff" />
      <ambientLight intensity={0.08} />
      <Screamer t={t} t0={7.25} />
    </ThreeCanvas>}
    <Flash t={t} at={7.2} col="255,30,30" d={0.35} />
    {t >= 8.8 && <AbsoluteFill style={{background: '#000', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{fontFamily: 'Montserrat', fontWeight: 900, fontSize: 92, color: '#fff', textAlign: 'center', opacity: ramp(t, 8.8, 0.4), WebkitTextStroke: '10px #000', paintOrder: 'stroke fill'}}>¿CORRES O<br />TE ESCONDES?</div>
    </AbsoluteFill>}
    <Vignette a={0.65} /><Grain t={t} a={0.08} />
    <Audio src={staticFile('demo3d.wav')} />
  </AbsoluteFill>);
};
import {useThree} from '@react-three/fiber';
const CameraLook: React.FC<{look: [number, number, number]; pos: [number, number, number]}> = ({look, pos}) => {
  const {camera} = useThree(); camera.position.set(...pos); camera.lookAt(...look); return null;
};
