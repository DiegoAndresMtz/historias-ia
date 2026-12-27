# ESTILOS GUARDADOS (Diego, 27-dic-2026, 2:12 p. m.: «vamos a guardar este estilo de animación… y el otro de los últimos videos»)
Son dos y se piden por su nombre. No se inventa un tercero ni se mezclan en un mismo video. Antes de animar, mira la lámina del estilo y compara tus primeros cuadros con ella.
Vale para los dos: guion completo aprobado por Diego antes de animar, sin cambiar una palabra; Higgsfield nunca; personajes propios en cada historia; voz de Fernando Martínez; 1080×1920 a 30 cuadros; menos de 178 s.

## 1. TÍTERES 2D — lámina `estilos/titeres_2d.jpg`
**Usado en**: «Nadie se mueve», «Escondidas», «El mercado de medianoche» (completos en `videos/2026-12-27/`).
**Con qué se hace**: código propio en TypeScript sobre Canvas 2D (`remo/src/titeres/`). NO usa Blender.
- Cabeza blanca grande, contorno negro grueso, brazos y piernas de línea, manos de bolita, media cara en sombra.
- Fondos pintados con textura y una paleta por lugar; una luz fuerte por escena (rayo, luna, faroles) y viñeta.
- Una criatura propia por historia, con una silueta que se reconozca en negro.
- Subtítulos Montserrat 900 en mayúsculas, 1 a 3 palabras, blanco con borde negro, a y = 1480.
- Cada toma se ancla a una palabra: `pal(línea, palabra)`. Ejemplo más completo: `mercado.ts` + `vendedor.ts` + `sets_mer.ts`.
**Render**: `python3 engine/titeres_render.py remo/src/titeres/lab_X.ts stories/<slug>/build/r1 <dur> --audio … --salida …` (unos 6 min por historia).

## 2. BLOQUES 3D — lámina `estilos/bloques_3d.jpg` y muestra `estilos/bloques_3d_muestra.mp4`
**Usado en**: prueba del gancho de «El preso soy yo» (15 s).
**Con qué se hace**: Blender arma el escenario y calcula su luz real (`engine/blender/sets_carcel.py`, Cycles); los muñecos, la cámara y la animación van en Three.js (`remo/src/bloques/`, con la cámara de cine de `remo/src/redondos/motor.ts`).
- Muñecos de bloques PROPIOS con cantos redondeados, codos, rodillas y dedos que doblan, nariz y orejas. Nada de proporciones, caras o ropa de juegos conocidos.
- La cara se dibuja en cada cuadro (`CARAS`: calma, grito, súplica, pícaro, monstruo…): ojos grandes con brillo, cejas, sudor, lágrimas, barba, dientes. Pelo de mechones gruesos.
- Luz de cine: fría dentro, cálida fuera, contraluz, desenfoque de fondo y brillo en las lámparas.
- Cámara con intención: primerísimo plano → alejarse de golpe → plano de los dos → acercamiento final. Un corte cada 1 a 3 s.
- Subtítulos de UNA palabra, arriba (y = 318), con un color por personaje (narrador blanco, criatura ámbar).
- La cara cabe entera: a 34° de lente, la cámara va a 2 m o más de la cara.
**Pasos**: 1) escenario: copiar `sets_carcel.py`, dos capas de luz que cada toma mezcla, `python3 engine/blender/sets_carcel.py celda 72` (8 min; no va al repo, se regenera). 2) personajes en `reparto.ts`, verlos con `lab_reparto.ts`. 3) tomas como en `preso_prueba.ts`. 4) cuadros sueltos: `python3 engine/titeres_render.py remo/src/bloques/lab_preso.ts /tmp/x 15 --gl --ancho 540 --fotos 0.5,3,9`. 5) movimiento: `--ancho 270 --fps 10` (40 s). 6) final sin esas opciones, con `--gl --tramo 1.6 --audio … --salida …`.
**Tarda**: unos 35 s por segundo de video a tamaño completo (una historia de 2:30, cerca de hora y media).
**Ojo**: el brillo de los ojos se fija en cada cuadro, no se multiplica (si no, crece solo); en los gritos `parp: 0`; las huellas del vidrio van a los lados, nunca sobre la cara.

## Tipo de historia que pide Diego (27-dic)
Secreto o problema enorme contado en los primeros 5 segundos; desde ahí cada escena puede delatar al protagonista; diálogos; pistas que se entienden al final; final cerrado.
