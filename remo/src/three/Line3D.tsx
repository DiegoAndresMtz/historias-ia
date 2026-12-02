import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {Actor, usePreload, useTime, setRetargetScale} from './lib3d';
export const Line3D: React.FC<{anim?: string; src?: string; only?: number; sc?: number}> = ({anim = 'run', src = 'Xbot.glb', only = -1, sc = 0.01}) => {
  setRetargetScale(sc);
  const t = useTime(); const ready = usePreload(['readyplayer.me.glb', 'Michelle.glb', 'Xbot.glb', 'Soldier.glb', 'anims/M_Run_001.glb', 'anims/M_Walk_001.glb']); if (!ready) return null;
  return (<AbsoluteFill style={{background: '#889'}}>
    <ThreeCanvas width={1080} height={1920} camera={{fov: 40, position: [0, 1.2, 9], near: 0.1, far: 100}}>
      <ambientLight intensity={1.5} /><directionalLight position={[3, 5, 5]} intensity={2} />
      {(only < 0 || only === 0) && <Actor file="readyplayer.me.glb" animFile="anims/M_Run_001.glb" t={t} position={[-1.6, 0, 0]}  />}
      {(only < 0 || only === 1) && <Actor file="Michelle.glb" clipsFrom={src} anim={anim} t={t} position={[0, 0, 0]}  />}
      {(only < 0 || only === 2) && <Actor file="readyplayer.me.glb" animFile="anims/M_Walk_001.glb" speed={0.6} t={t} position={[1.6, 0, 0]} zombie  />}
      {(only < 0 || only === 3) && <Actor file="Michelle.glb" clipsFrom={src} anim={anim} t={t} position={[0.8, 0, -2]} zombie  />}
    </ThreeCanvas></AbsoluteFill>);
};
