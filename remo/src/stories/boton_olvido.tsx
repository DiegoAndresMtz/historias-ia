// «El botón del olvido» — 3D de cabezas redondas (motor remo/src/redondos/). Las tomas están en redondos/boton_olvido.ts.
import React from 'react';
import {staticFile} from 'remotion';
import tl from '../data/boton_olvido_p1.json';
import {Pelicula} from '../redondos/Pelicula';
import {Historia, TL} from '../redondos/boton_olvido';
export const BOTON_OLVIDO_FIN = (tl as any).END as number;
export const BotonOlvido: React.FC = () => <Pelicula crear={c => new Historia(c, 1080, 1920, tl as any as TL, f => staticFile(f))} tl={tl as any as TL} audio="boton_olvido_p1.m4a" clave={['millón', 'olvida', 'solo', 'nuevo', 'barato', 'bloquea', 'extraño', 'millones', 'mamá', 'boda', 'novio', 'bruno', 'botón', 'vez']} />;
