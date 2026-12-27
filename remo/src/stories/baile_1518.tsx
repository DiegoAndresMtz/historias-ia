// «La ciudad que no podía parar de bailar» (Estrasburgo, 1518) — 3D de cabezas redondas. Las tomas están en redondos/baile.ts.
import React from 'react';
import {staticFile} from 'remotion';
import tl from '../data/baile_1518_p1.json';
import {Pelicula} from '../redondos/Pelicula';
import {Historia, TL} from '../redondos/baile';
export const BAILE_FIN = (tl as any).END as number;
export const Baile1518: React.FC = () => <Pelicula crear={c => new Historia(c, 1080, 1920, tl as any as TL, f => staticFile(f))} tl={tl as any as TL} audio="baile_1518_p1.m4a" clave={['bailar', 'parar', 'música', 'fiesta', 'semana', 'dormir', 'treinta', 'esposo', 'cuatrocientos', 'médicos', 'sangre', 'caliente', 'bailen', 'más', 'músicos', 'caían', 'peor', 'contagiaron', 'prohibieron', 'capilla', 'rojos', 'bendita', 'apagó', 'miedo', 'cuerpo', 'nadie', 'paso']} />;
