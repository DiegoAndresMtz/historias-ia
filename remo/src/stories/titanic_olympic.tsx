// «¿Y si no era el Titanic?» (la teoría del cambio de barcos) — 3D de cabezas redondas. Las tomas están en redondos/titanic.ts.
import React from 'react';
import {staticFile} from 'remotion';
import tl from '../data/titanic_olympic_p1.json';
import {Pelicula} from '../redondos/Pelicula';
import {Historia, TL} from '../redondos/titanic';
export const TITANIC_FIN = (tl as any).END as number;
export const TitanicOlympic: React.FC = () => <Pelicula crear={c => new Historia(c, 1080, 1920, tl as any as TL, f => staticFile(f))} tl={tl as any as TL} audio="titanic_olympic_p1.m4a" clave={['titanic', 'hundió', 'idénticos', 'olympic', 'choca', 'guerra', 'seguro', 'teoría', 'nombre', 'hundieron', 'cobrar', 'raro', 'banquero', 'canceló', 'encaja', 'bajó', 'kilómetros', 'número', 'sí', 'prueba']} />;
