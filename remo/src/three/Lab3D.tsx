// Laboratorio: prueba de personajes (no se publica)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {usePreload, useTime} from './lib3d';
import {Person, Dog, Thing} from './persona3d';
export const Lab3D: React.FC<{leg: number[]; at: number; cam: number[]; arms?: number}> = ({leg, at, cam, arms = -1}) => {
  (globalThis as any).__LEG = leg; (globalThis as any).__ARMS = arms;
  const ready = usePreload(['readyplayer.me.glb', 'facecap.glb', 'Wolf.glb', 'ShibaInu.glb', 'anims/M_Standing_Idle_Variations_002.glb', 'anims/M_Standing_Expressions_012.glb', 'anims/M_Crouch_Walk_003.glb']);
  const t = useTime() + at;
  if (!ready) return null;
  return (<AbsoluteFill style={{background: '#444'}}>
    <ThreeCanvas width={1080} height={1920} camera={{fov: 35, position: cam as any, near: 0.05, far: 60}} onCreated={({gl, camera}: any) => { gl.toneMapping = THREE.ACESFilmicToneMapping; camera.lookAt(0, 1.1, 0); }}>
      <ambientLight intensity={0.9} /><directionalLight position={[3, 6, 5]} intensity={1.6} />
      <mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[20, 20]} /><meshStandardMaterial color="#6b5a48" /></mesh>
      <Person t={t} position={[-0.9, 0, 0]} rotY={0.3} clips={[[0, 'anims/M_Standing_Idle_Variations_002.glb']]} look={[[0, [1.5, 1.0, 0.3]]]} fear={0.8} talk={0.6}
        tints={{Outfit_Top: '#6d5a44', Outfit_Bottom: '#3d3a36', Headwear: '!#b89a64'}} />
      <Dog t={t} position={[-0.3, 0, 0.9]} rotY={0.8} anims={[[0, 'Idle_2_HeadLow']]} tuck={1} tremble={1} />
      <Dog t={t} position={[0.6, 0, 1.1]} rotY={-0.5} anims={[[0, 'Death']]} />
      <Person t={t} position={[0.3, 0, -1.5]} rotY={-0.3} clips={[[0, 'anims/M_Standing_Idle_Variations_002.glb']]} tints={{Hair: '!#8f8f8f', Beard: '!#b0b0b0', Outfit_Top: '#5a4a3a', Outfit_Bottom: '#3a332c'}} seed={4} />
      <Person t={t} position={[1.4, 0, 0.6]} rotY={-1.4} clips={[[0, 'anims/M_Crouch_Walk_003.glb']]} bend={1} tilt={0.5} scale={[0.9, 1.4, 0.9]}
        tints={{Wolf3D_Head: '#7d8478', Wolf3D_Body: '#7d8478', EyeLeft: '#000000', EyeRight: '#000000', Hair: '!#6a6a6a', Beard: '!#7a7a7a', Outfit_Top: '#2a2522', Outfit_Bottom: '#1c1a18'}} seed={7} />
    </ThreeCanvas></AbsoluteFill>);
};
