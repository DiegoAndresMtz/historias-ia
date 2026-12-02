import React from 'react';
import {AbsoluteFill} from 'remotion';
import * as THREE from 'three';
import {usePreload, LOADED} from './lib3d';
const F = ['readyplayer.me.glb', 'Michelle.glb', 'facecap.glb', 'Soldier.glb', 'Xbot.glb'];
export const Dbg3D: React.FC = () => {
  const ready = usePreload(F); if (!ready) return null;
  const info = F.map(f => { const g = LOADED[f]; const b = new THREE.Box3().setFromObject(g.scene); const s = b.getSize(new THREE.Vector3()); const c = b.getCenter(new THREE.Vector3());
    const bones: string[] = []; g.scene.traverse((x: any) => { if (x.isBone) bones.push(x.name); });
    const meshes: string[] = []; g.scene.traverse((x: any) => { if (x.isMesh) meshes.push(x.name + ':' + (Array.isArray(x.material) ? 'multi' : x.material.name)); });
    return `${f} size ${s.x.toFixed(2)},${s.y.toFixed(2)},${s.z.toFixed(2)} center ${c.x.toFixed(2)},${c.y.toFixed(2)},${c.z.toFixed(2)} bones ${bones.length} ${bones.slice(0, 3).join('|')} meshes ${meshes.slice(0, 6).join(' ')}`; });
  return <AbsoluteFill style={{background: '#fff', padding: 30, fontSize: 26, fontFamily: 'monospace'}}>{info.map(x => <div key={x} style={{marginBottom: 20}}>{x}</div>)}</AbsoluteFill>;
};
