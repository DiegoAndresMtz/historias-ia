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
**Usado en**: «Mi papá cree que todavía tiene poderes» (completo, 2:39, `remo/src/bloques/papa_heroe.ts`) y la prueba del gancho de «El preso soy yo» (15 s).
**Con qué se hace**: Blender arma el escenario y calcula su luz real (`engine/blender/sets_carcel.py`, Cycles); los muñecos, la cámara y la animación van en Three.js (`remo/src/bloques/`, con la cámara de cine de `remo/src/redondos/motor.ts`).
- Muñecos de bloques PROPIOS con cantos redondeados, codos, rodillas y dedos que doblan, nariz y orejas. Nada de proporciones, caras o ropa de juegos conocidos.
- La cara se dibuja en cada cuadro (`CARAS`: calma, grito, súplica, pícaro, monstruo…): ojos grandes con brillo, cejas, sudor, lágrimas, barba, dientes. Pelo de mechones gruesos.
- **LUZ FIJA (pedida por Diego el 1-ene-2027): la de «Nunca me des la mano», siempre.** Atardecer, noche o penumbra con un foco cálido; nunca mediodía, cielo claro ni blancos quemados. Medida: brillo medio .32-.37 (de 0 a 1), quemado ≤ .02.
- Luz de cine: fría dentro, cálida fuera, contraluz, desenfoque de fondo y brillo en las lámparas.
- Cámara con intención: primerísimo plano → alejarse de golpe → plano de los dos → acercamiento final. Un corte cada 1 a 3 s.
- Subtítulos de UNA palabra, arriba (y = 318), con un color por personaje (narrador blanco, criatura ámbar).
- La cara cabe entera: a 34° de lente, la cámara va a 2 m o más de la cara.
**Pasos**: 1) escenario: copiar `sets_carcel.py`, dos capas de luz que cada toma mezcla, `python3 engine/blender/sets_carcel.py celda 72` (8 min; no va al repo, se regenera). 2) personajes en `reparto.ts`, verlos con `lab_reparto.ts`. 3) tomas como en `preso_prueba.ts`. 4) cuadros sueltos: `python3 engine/titeres_render.py remo/src/bloques/lab_preso.ts /tmp/x 15 --gl --ancho 540 --fotos 0.5,3,9`. 5) movimiento: `--ancho 270 --fps 10` (40 s). 6) final sin esas opciones, con `--gl --tramo 1.6 --audio … --salida …`.
**Tarda**: unos 35 s por segundo de video a tamaño completo (una historia de 2:30, cerca de hora y media).
**Historia larga (papa_heroe)**: 1) escenarios `python3 engine/blender/sets_heroe.py avenida|torre|incendio 110` (el apartamento es `sets_redondos.py depto`); 2) voces: `stories/papa_heroe/montar_voz.py`; 3) revisar TODAS las tomas de un golpe con `python3 engine/hojas.py remo/src/bloques/lab_papa.ts /tmp/h 360 "" 0.5`, y el movimiento con una previa a 270 px y 10 fps + `python3 engine/tira.py previa.mp4 /tmp/t 2 0 159`.
**Luz que se quema**: las manos que brillan usan `brilla()` con halo pequeño; blanco total solo en destellos de menos de medio segundo. En escenas oscuras siempre un relleno azul suave de frente, para que se lea en el teléfono.
**Peso**: el render sale en ~300 MB (grano); para subirlo se comprime a dos pasadas de 4.350 kb/s con `hqdn3d=1.2:1.0:2.5:2.5` (~90 MB; GitHub y Buffer aceptan hasta 100 MB).
**Luz de entorno**: `historia.ts` la calcula con el fondo y la luz de cada toma; si depende de otra toma, la ropa cambia de color entre tramos.
**Ojo**: el brillo de los ojos se fija en cada cuadro, no se multiplica (si no, crece solo); en los gritos `parp: 0`; las huellas del vidrio van a los lados, nunca sobre la cara.

## 2b. BLOQUES 3D con cara sencilla (APROBADO por Diego el 27-dic; primera historia: `nunca_me_des_la_mano`) — `estilos/bloques_3d_sencillo.jpg`
Diego pidió «la animación como el video exacta» (referencia: niño de capucha verde, héroe que busca al asesino, voz en inglés). En común: ojos ovalados negros con un brillo, cejas finas, boca pequeña, sin nariz ni orejas, manos de bloque sin dedos, brazos anchos, melena de mechones, luz de cine fría/cálida, planos de 1,5 a 3 s con acercamiento lento, letra redonda (Fredoka) con un color por personaje, frases cortas y diálogos.
Lo nuestro: personajes, ropa, pulgar, proporciones y escenarios propios. No se copian los personajes del canal ni el avatar del juego.
Se activa con `simple: true` en `reparto.ts` (ver `MANO`); prueba en `remo/src/bloques/lab_mano.ts`, historia completa en `remo/src/bloques/nunca_mano.ts`, utilería (nube de cubos que es la muerte, esposas, taza, fotos) en `cosas_mano.ts`, escenarios en `engine/blender/sets_mano.py`.

**Series por partes (creeme, tomas, cometa)**: base común `remo/src/bloques/cuento.ts` (elenco, poses, luces por ambiente, puertas, sombras, subtítulos) y `arranque.ts`; cada parte es un archivo de tomas pegadas a palabras (`w(línea,'palabra',n)`) con su `lab_*.ts`. Pasos: `sets_*.py` en Blender → `montar_voces.py` → tomas → `engine/hojas.py <lab> <carpeta> 300 "<tomas>" "0.25,0.85" 10` para mirar todas las tomas → `stories/<parte>/sonido.py` → vista previa `--ancho 270 --fps 6` → render `--gl --tramo 1.6` (se reanuda por tramos). Los reflejos en vidrio se hacen con un segundo muñeco espejado (`refle` en `cometa1.ts`), no con un espejo real. Render más rápido (28-dic): `remo/src/redondos/oclusion.ts` hace un prepase de profundidad y los materiales se saltan lo tapado (SwiftShader con antialias 4x no lo hace solo); la imagen es la misma (diferencia media < 0,001) y baja ~25 % el tiempo por cuadro. Ojo: en SwiftShader un `if` sí se salta el trabajo; un `for` de cero vueltas no.

## Tipo de historia que pide Diego (27-dic)
Secreto o problema enorme contado en los primeros 5 segundos; desde ahí cada escena puede delatar al protagonista; diálogos; pistas que se entienden al final; final cerrado.
(27-dic, tarde) También más oscuras: protagonista con una cualidad especial que se vuelve villano, menos familiar, y gancho en la primera frase.
