// «El hombre que saltó del avión» (D. B. Cooper) — 3D de cabezas redondas. Las tomas están en redondos/hombre_avion.ts.
import React from 'react';
import {staticFile} from 'remotion';
import tl from '../data/hombre_avion_p1.json';
import {Pelicula} from '../redondos/Pelicula';
import {Historia, TL} from '../redondos/hombre_avion';
export const HOMBRE_AVION_FIN = (tl as any).END as number;
export const HombreAvion: React.FC = () => <Pelicula crear={c => new Historia(c, 1080, 1920, tl as any as TL, f => staticFile(f))} tl={tl as any as TL} audio="hombre_avion_p1.m4a" clave={['saltó', 'nadie', 'corbata', 'nota', 'coqueteo', 'léala', 'bomba', 'dinero', 'paracaídas', 'billetes', 'llueve', 'salta', 'cuerpo', 'podridos', 'suyos', 'uno', 'fbi', 'famosos', 'quién']} />;
