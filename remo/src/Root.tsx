import React from 'react';
import {Composition} from 'remotion';
import {Episode, Meta} from './kit';
import {usePreload} from './three/lib3d';
import {STORIES} from './stories';
import {Test3D} from './three/Test3D';
import {Dbg3D} from './three/Dbg3D';
import {Line3D} from './three/Line3D';
import {AnimSheet} from './three/AnimSheet';
import {Lab3D} from './three/Lab3D';
import {BOTON_OLVIDO_FIN, BotonOlvido} from './stories/boton_olvido';
import {HOMBRE_AVION_FIN, HombreAvion} from './stories/hombre_avion';
import {TITANIC_FIN, TitanicOlympic} from './stories/titanic_olympic';
import {BAILE_FIN, Baile1518} from './stories/baile_1518';
// Una composición por historia y parte: <historia con guiones>-p<N>  (ej. zombi-super-p1).
// Las escenas son funciones: no se pasan como props (Remotion las serializa), se buscan en STORIES.
const LIST = Object.entries(STORIES).flatMap(([id, parts]) => Object.entries(parts).map(([n, m]) => {
  const mm = m as Meta;
  // historias 3D: primero se cargan todos los modelos (dentro del lienzo 3D no se puede esperar)
  const C: React.FC = mm.preload ? () => { const ok = usePreload(mm.preload!); return ok ? <Episode m={mm} /> : null; } : () => <Episode m={mm} />;
  return {id: `${id.replace(/_/g, '-')}-p${n}`, C, frames: Math.ceil((m as Meta).tl.END * 30)};
}));
export const Root: React.FC = () => (<>
  {LIST.map(x => <React.Fragment key={x.id}><Composition id={x.id} component={x.C} width={1080} height={1920} fps={30} durationInFrames={x.frames} /></React.Fragment>)}
  {/* Historias 3D de cabezas redondas (estilo definitivo) */}
  <Composition id="boton-olvido-p1" component={BotonOlvido} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(BOTON_OLVIDO_FIN * 30)} />
  <Composition id="baile-1518-p1" component={Baile1518} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(BAILE_FIN * 30)} />
  <Composition id="titanic-olympic-p1" component={TitanicOlympic} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(TITANIC_FIN * 30)} />
  <Composition id="hombre-avion-p1" component={HombreAvion} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(HOMBRE_AVION_FIN * 30)} />
  <Composition id="Test3D" component={Test3D} width={1080} height={1920} fps={30} durationInFrames={300} />
  <Composition id="Dbg3D" component={Dbg3D} width={1080} height={1920} fps={30} durationInFrames={1} />
  <Composition id="AnimSheet" component={AnimSheet as any} width={1080} height={1920} fps={30} durationInFrames={1} defaultProps={{clips: [], at: 1}} />
  <Composition id="Lab3D" component={Lab3D as any} width={1080} height={1920} fps={30} durationInFrames={30} defaultProps={{leg: [0.9, -0.6, 1.2, 0], at: 1, cam: [0, 1.4, 6]}} />
  <Composition id="Line3D" component={Line3D} width={1080} height={1920} fps={30} durationInFrames={60} />
</>);
