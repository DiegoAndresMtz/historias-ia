// Hoja de prueba: 6 avatares con 6 animaciones distintas, para escoger gestos (no se publica)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {Actor, useTime, usePreload} from './lib3d';
export const AnimSheet: React.FC<{clips: string[]; at: number}> = ({clips, at}) => {
  const ready = usePreload(['readyplayer.me.glb', ...clips.map(c => 'anims/' + c + '.glb')]);
  if (!ready) return null;
  return (<AbsoluteFill style={{background: '#333'}}>
    <ThreeCanvas width={1080} height={1920} camera={{fov: 30, position: [0, 1.0, 9], near: 0.1, far: 50}}
      onCreated={({gl}: any) => { gl.toneMapping = THREE.ACESFilmicToneMapping; }}>
      <ambientLight intensity={0.8} /><directionalLight position={[2, 5, 6]} intensity={1.5} />
      {clips.map((c, i) => <Actor key={c} file="readyplayer.me.glb" animFile={'anims/' + c + '.glb'} t={at}
        position={[(i % 3 - 1) * 1.15, i < 3 ? 1.55 : -0.95, 0]} />)}
    </ThreeCanvas>
    {clips.map((c, i) => <div key={c} style={{position: 'absolute', left: 60 + (i % 3) * 330, top: i < 3 ? 120 : 1080, color: '#ff0', fontSize: 30, fontFamily: 'monospace'}}>{c.replace('M_Standing_', '')}</div>)}
  </AbsoluteFill>);
};
