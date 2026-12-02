import React from 'react';
import {Composition} from 'remotion';
import {Episode, Meta} from './kit';
import {STORIES} from './stories';
import {Test3D} from './three/Test3D';
import {Dbg3D} from './three/Dbg3D';
import {Line3D} from './three/Line3D';
// Una composición por historia y parte: <historia con guiones>-p<N>  (ej. zombi-super-p1).
// Las escenas son funciones: no se pasan como props (Remotion las serializa), se buscan en STORIES.
const LIST = Object.entries(STORIES).flatMap(([id, parts]) => Object.entries(parts).map(([n, m]) => {
  const C: React.FC = () => <Episode m={m as Meta} />;
  return {id: `${id.replace(/_/g, '-')}-p${n}`, C, frames: Math.ceil((m as Meta).tl.END * 30)};
}));
export const Root: React.FC = () => (<>
  {LIST.map(x => <React.Fragment key={x.id}><Composition id={x.id} component={x.C} width={1080} height={1920} fps={30} durationInFrames={x.frames} /></React.Fragment>)}
  <Composition id="Test3D" component={Test3D} width={1080} height={1920} fps={30} durationInFrames={300} />
  <Composition id="Dbg3D" component={Dbg3D} width={1080} height={1920} fps={30} durationInFrames={1} />
  <Composition id="Line3D" component={Line3D} width={1080} height={1920} fps={30} durationInFrames={60} />
</>);
