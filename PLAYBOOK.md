# 🧪 EN PRUEBA (27-dic, tarde): MUÑECOS DE BLOQUES 3D — falta el OK de Diego
Diego mandó un video 3D de bloques con una historia de secreto («el asesino soy yo») y pidió ver cómo quedaría. No es el estilo definitivo: lo decide él después de ver la prueba.
- **Por qué engancha la referencia**: el secreto se cuenta en los primeros 5 s y desde ahí cada escena puede delatar al protagonista; hay diálogos con varias voces, un corte cada 1 a 3 s y subtítulos de una palabra con color por personaje.
- **Guion propuesto**: `stories/el_preso/guion_propuesto.txt` («El preso soy yo», final cerrado). NO animar el resto sin su OK.
- **Motor**: `remo/src/bloques/muneco.ts` (muñecos propios: codos, rodillas, dedos, nariz, cara dibujada; nada copiado de juegos), `reparto.ts`, `preso_prueba.ts` (5 tomas) y escenario `engine/blender/sets_carcel.py celda 72` (unos 8 min; deja la luz en `remo/public/sets3d/`, que no va al repo). Usa la cámara y la luz de `remo/src/redondos/motor.ts`.
- **Render**: `python3 engine/titeres_render.py remo/src/bloques/lab_preso.ts <carpeta> <dur> --gl` (con `--fotos 1.2,3.4` saca cuadros sueltos; con `--ancho 270 --fps 10` una vista previa en 40 s). A 1080 tarda unos 35 s por cada segundo de video.
- **Voz**: ElevenLabs ya está en plan Starter (33.121 créditos al mes, con uso comercial): lo que se genere desde el 27-dic por la tarde no lleva «elevenlabs.io» en el título; lo generado antes en el plan gratis sí. `creative_get_flow_run_status` devuelve los tiempos de cada palabra: ya no hace falta alinear.

# ⭐⭐ ESTILO ACTUAL (Diego, 27-dic 2:58 a. m.) — MANDA SOBRE TODO LO DE ABAJO
«Ahora usaremos este estilo de animación y las historias serán así como la del video. Una vez al año X… y ¿qué pasaría si…?» (video de referencia: títeres 2D). Reemplaza el 3D y las secciones de suspenso, datos y teorías.
- **Historias**: solo dos moldes, «Una vez al año…» y «¿Qué pasaría si…?». Historia completa (2:30 a 2:58), con detalles concretos, reglas o precio, amenaza que crece, al menos un giro que obligue a volver a verla y un final que deje frío. Las dos primeras («La cena», «Siete días invisible») no pasaron: «algo más interesante» = amenaza y juego antes que tristeza.
- **Orden**: guion completo → OK de Diego → voz → animación. No se anima ni se cambia una palabra sin su OK. **Higgsfield no se usa nunca.** Nada de Colombia. No se programa ni publica sin su OK.
- **Voz**: Fernando Martínez, ElevenLabs (`dlGxemPxFMTY7iXagmOj`, eleven_v4, una sola toma, unos 2.300 créditos por historia; plan gratis 10.000 al mes, «elevenlabs.io» en el título y sin uso comercial). Se baja con `fallback_download_url`.
- **Dibujo**: títeres propios (cabeza blanca, contorno negro grueso, brazos de línea), fondos pintados con textura, luz fuerte por escena, subtítulos Montserrat 900 en mayúsculas a y=1480; caras por encima de y≈1330. Cada historia con criatura propia: nada que se parezca a personajes conocidos (la primera versión del «miedo» parecía un personaje de cine y se cambió).
## Cómo se hace (todo en el repo, sin GPU, ~1 h por historia)
1. `stories/<slug>/guion.txt` (una frase por línea, línea en blanco = escena) y `build/p1/voz_eleven.mp3` → `python3 engine/alinear.py stories/<slug> build/p1/voz_eleven.mp3`.
2. `stories/<slug>/respirar.py` (silencios entre frases con `engine/pausas.py`) → `remo/src/data/<slug>_p1.json`. Total ≤ 178 s para que quepa en Shorts.
3. Escenarios y tomas en `remo/src/titeres/` (motor: `base`, `titere`, `sets`, `nadie`; ejemplos: `nadie.ts`, `escondidas.ts` + `contador.ts` + `sets_esc.ts`, `mercado.ts` + `vendedor.ts` + `sets_mer.ts`). Una clase por historia que hereda de la anterior; cada toma se ancla a una palabra con `pal(línea, palabra)`.
4. Vista previa entera en 1 min: `python3 engine/titeres_render.py remo/src/titeres/lab_X.ts /tmp/prev <dur> --ancho 270 --fps 4 --salida /tmp/prev.mp4` y hojas de cuadros. Final a 1080: el mismo comando sin `--ancho` (unos 6 min); `--solo a-b` rehace un tramo.
5. `stories/<slug>/sonido.py` (con `engine/sonido_2d.py`): un tema propio por historia, efectos en cada acción y un sonido escondido que se entienda al final. Revisar con `python3 engine/oir.py stories/<slug>`.

# (EN PAUSA desde el 27-dic) FORMA DE TRABAJO Y ESTILO 3D (Diego, 26-dic 7:56 p. m.)
«No vamos a volver a cambiar de estilo visual cada dos días.» «El primer filtro será siempre el guion.» Sin Higgsfield ni generadores de video de pago.

**Identidad editorial (Diego, 26-dic 10:16 p. m.):** lee `IDENTIDAD_EDITORIAL.md` antes de proponer nada. Misma exigencia para todas las secciones; los datos curiosos son reales y con fuente.
**TEMAS FAMOSOS (Diego, 26-dic 10:24 p. m.):** usar historias, datos y teorías FAMOSAS e interesantes (casos reales, misterios y leyendas conocidas), no tramas inventadas por Claude. Esto reemplaza la regla de «evitar datos demasiado conocidos» de IDENTIDAD_EDITORIAL.md. Lo nuevo es la forma de contarlo.
**SON 3 SECCIONES SEPARADAS (Diego, 26-dic 10:22 p. m.: «no 3 en uno»):** 1) SUSPENSO, 2) DATOS INTERESANTES, 3) TEORÍAS DE CONSPIRACIÓN. Cada video pertenece a UNA sola sección y no mezcla las otras. Cada ronda de propuestas trae una de cada sección.
**TEORÍAS DE CONSPIRACIÓN:** Se cuentan como teoría, con personajes y giro, y el video deja claro qué está comprobado y qué no. Nada de salud, elecciones ni acusar a grupos o personas reales de hoy.
Descartada por Diego: «La caja de mañana» (no volver a proponerla ni variantes).
Antes de animar se presentan TRES propuestas, cada una con: título, gancho exacto, concepto, desarrollo, elemento diferenciador, giro, final, duración estimada y potencial de retención. La duración la decide la historia; no se recorta una buena historia para hacerla corta.

**Flujo (en este orden, nunca al revés):** 1) tres propuestas distintas (formato de arriba) → 2) guion completo de la elegida, APROBADO por Diego → 3) storyboard → 4) animación → 5) publicación → 6) análisis con números reales.
No se programa, modela ni anima nada antes de que Diego apruebe el guion. La tarea diaria de 3 videos quedó en pausa el 26-dic.
Español neutro, sin Colombia, final potente, sin «¿qué opinas?».

**Estilo visual:** 3D estilizado de CABEZAS REDONDAS: cabezas grandes, ojos expresivos, cuerpos blandos, luz de cine, desenfoque, escenarios llenos. Nada de bloques, nada plano, nadie rígido.
Motor: `remo/src/redondos/` (three.js dentro de Remotion) + escenarios con luz real horneada en Blender.
- `engine/blender/sets_redondos.py <set|todos> 200` arma los escenarios (depto, bano, pasillo, parque, oficina, cocina) y deja la luz en `remo/public/sets3d/` (no va al repo: se regenera, unos 25 min).
  Para un escenario nuevo: copia una función, usa `caja/torno/cojin/esf/planta…`, declara las luces por capa (dos por escenario, ej. día y noche) y agrégalo a `SETS`.
- `personaje.ts`: clase `Personaje` + `REPARTO` (piel, pelo, ropa, lentes, bigote…). Cada historia lleva personajes nuevos: agrega un `Look`. Las caras están en `CARAS` y se mezclan con `caras(t, [[t, 'nombre'], …])`.
- `boton_olvido.ts` es el ejemplo completo: cada `toma(...)` va pegada a una frase de la voz (`L('s05')`, `pal('s03','presiona')`), así que si cambia la voz se mueve todo solo.
- `cosas.ts`: botón, billetes, celular, fotos, ciudad. `motor.ts`: cámara, luces, desenfoque, brillo, color.
- Sonido: `python3 stories/<slug>/sonido.py` (ambiente por lugar + efectos en cada acción + música propia con instrumentos sampleados; baja con la voz).
- Pasos: `tts.py` → copiar `timeline.json` a `remo/src/data/<slug>_p1.json` → `sonido.py` → mirar cuadros con `npx remotion still … --gl=swangle` → `bash engine/remo_render_tramos.sh <slug> 1 videos/<fecha>/<slug>.mp4` (≈1,3 s por cuadro, retoma si se corta).
- Subtítulos a la altura y = 1470 de 1920: no pongas nada importante ahí.

# (ANTERIOR, YA NO SE USA) 🎨 ESTILO DE LAS HISTORIAS «¿QUÉ PASARÍA SI…?» (Diego 26-dic 19:32, con video de referencia: «esas animaciones se ven rígidas. Que sea este estilo»)
Caricatura plana de CABEZAS REDONDAS (contorno grueso, cara de líneas simples, media cara en sombra), fondos PINTADOS con mucha luz (rayos, bokeh,
polvo en el aire, gradación de color y viñeta), BRILLOS de energía (auras, chispas, ondas de impacto, ojos que brillan) y CÁMARA que se mueve suave
(acercamientos lentos, primeros planos, golpes de zoom en los impactos). El movimiento lo hacen la cámara y los efectos, no tanto los cuerpos.
Ejemplo y piezas reutilizables: remo/src/stories/mas_fuerte.tsx (`Cabeza`, `Pj`, `Cam`, `Grade`, `Rayos`, `Bokeh`, `Chispas`, `Onda`, fondos `Cuarto`,
`Gimnasio`, `Estadio`). Ya NO se usa el 3D de bloques de Blender para estas historias (a Diego le pareció rígido); Blender queda para planetas y objetos.
Personajes siempre propios: el estilo se copia, los personajes no.

# 🤔 FORMATO NUEVO: «¿QUÉ PASARÍA SI…?» CONTADO COMO HISTORIA (Diego 26-dic)
«Haz como qué pasaría si cada día tuvieras más fuerza… como si contaras una historia (que te meterías a boxear para sacarle ventaja), con inicio,
nudo y desenlace, y más historias de qué pasaría si». Luego (26-dic 17:48): «hazlo en Blender, esa animación básica no me gustó, no hay más personajes…
necesito guiones buenos y una buena historia que enganche». → Estos videos se hacen EN 3D con Blender y con VARIOS personajes:
ejemplo completo `engine/blender/mas_fuerte.py` (clase `P` = personaje de bloques con poses y caras; escenarios cocina, gimnasio, ring con público;
`--paso2` + `intercalar.py`, ≈ 75 min de render). Reglas:
- En segunda persona («tú»), con un protagonista PROPIO y al menos 3 personajes más (todos inventados, en 3D de bloques con la clase `P`).
  Nunca personajes con derechos de autor. El guion: gancho con la regla en la primera frase, escalada con números, clímax con dilema y giro ingenioso.
- INICIO (la regla del superpoder y la primera prueba chiquita) → NUDO (escala por días/niveles con un marcador en pantalla que sube, y el protagonista
  lo usa para sacar ventaja: deporte, trabajo, dinero, fama) → DESENLACE con giro y final cerrado (el poder se vuelve problema o se voltea).
- Números reales si hay cuentas (ej. 10 % diario compuesto: día 30 ×17, día 60 ×304, día 100 ×13 781).
- Ideas: ¿y si pudieras leer mentes 10 segundos al día? ¿y si cada mentira te quitara un año de vida? ¿y si dejaras de necesitar dormir? ¿y si cada día
  fueras 1 cm más alto? ¿y si pudieras pausar el tiempo 1 minuto? ¿y si te dieran 1 dólar por cada paso? Uno de estos va al menos 3 veces por semana.

# 🎥 BLENDER EN LOS DATOS CURIOSOS (Diego 26-dic: «usa Blender para mejorar los videos de datos curiosos que enganchen… necesito videos súper virales»)
Los videos de DATOS CURIOSOS y PREGUNTA GANCHO llevan al menos una toma 3D hecha en Blender (planetas, el Sol, objetos, máquinas, animales en 3D sencillo,
cámaras que vuelan): `engine/blender/<slug>.py` arma la escena con Python (bpy), la sincroniza con `remo/src/data/<slug>_p1.json` y renderiza
cuadros JPG a `remo/public/<slug>3d/fNNNN.jpg` (30 fps); la escena de Remotion los pone con <Img> y encima van textos y cronómetros.
- Motor: Cycles en CPU (EEVEE no funciona sin GPU). Con `use_persistent_data` sale ~1 cuadro/s a 612×312 y 8 muestras → panel o recuadro;
  para pantalla completa usa 540×960 y ~6 muestras (unos 3–5 s/cuadro): solo para tomas cortas (3–6 s), lo demás en 2D.
- Prueba 4–6 cuadros sueltos con `--test` y míralos ANTES del render completo (en segundo plano con nohup).
- Ejemplos: `engine/blender/apophis.py` (TODO el video en 3D a pantalla completa: asteroide con cráteres, Tierra con textura real, anillo de satélites,
  escombros, toma nocturna) y `engine/blender/sol_apagado.py` (panel). A Diego NO le gustó el panel 3D chiquito del Sol: preferir 3D a pantalla completa.
- Pantalla completa 540×960: ~9 s por cuadro → renderiza con `--paso2` (un cuadro sí, uno no) y rellena con `python3 engine/blender/intercalar.py <slug>`
  (≈ 1 h para 35 s). Arranca el render apenas tengas el audio y haz las otras cosas mientras tanto.
- Nada de personajes o diseños con derechos de autor en 3D tampoco.
- Películas y series de moda: NO se hacen videos sobre la película (sin poder mostrar a los personajes no sirven). La tendencia se usa como tema propio
  (doomsday → fin del mundo, búnkeres, asteroides, el Sol), como en «El Sol se apagó».

# 🌎 SIN COLOMBIA (Diego 26-dic: «Deja de ambientar en Colombia, que sea general»): todo lo que diga abajo de «ambientar en Colombia», leyendas colombianas,
#    Bogotá, banderas o comidas de aquí queda ANULADO. Historias, datos y lugares universales, español neutro, hashtags sin país. (Las horas de publicación siguen en hora de Bogotá.)

# 🔥 TENDENCIAS DEL MOMENTO (Diego 26-dic: «usa tendencias del momento como doomsday»)
Cada día, AL MENOS 2 de los 3 videos se cuelgan de algo que la gente ya está buscando ESA semana (película/serie/juego del momento, meme, noticia rara,
trend de TikTok). La palabra de la tendencia va en el gancho, en el texto grande del cuadro 0 y en los hashtags (ej. #doomsday).
Ejemplo dic-2026: «Avengers: Doomsday» (el estreno más grande del año) y el meme «Doomsday movie interview» → temas propios con «doomsday»:
el Reloj del Juicio Final, el pez del fin del mundo (pez remo), la bóveda del fin del mundo (Svalbard), el asteroide Apophis (2029),
búnkeres de millonarios, «¿cuántos días durarías si mañana se acaba el mundo?». NUNCA personajes, logos ni escenas de la obra con derechos:
la tendencia es el gancho del tema, no se copia la película.

# ✍️ GUIONES: lee y cumple GUIONES.md (incluye 🗣️ PRONUNCIACIÓN de palabras en inglés y 🧲 DATOS CURIOSOS QUE RETENGAN) antes de escribir cualquier guion (Diego 26-dic: «están muy malos»).

# ⚠️ LO QUE DICEN LOS DATOS (13-dic) — MANDA SOBRE TODO LO DEMÁS
Medido en Buffer (TikTok, 24-nov a 13-dic, ~60 videos): TODOS se quedan en 300–450 vistas. La gente se va a los **6–10 segundos**
(retención 7–17 % en videos de 45–90 s). TikTok no empuja un video que la gente abandona tan rápido; no es el tema, es la duración y el arranque.
Lo que mejor retuvo: la PREGUNTA GANCHO del gorila (17 s promedio, 29 %). Las partes 2 y 3 de series y los videos de 80–90 s son los peores.
Reglas nuevas (Diego 13-dic: «No quiero más videos de reglas. Ya llevamos tiempo y nada que nos hacemos virales»):
1. **CERO videos de «reglas»** (ni listas de reglas, ni «regla número…», ni reglamentos encontrados). Prohibido para siempre.
2. **Duración 20–35 s.** Nunca más de 40 s. Nada de partes ni series: cada video se entiende solo y cierra.
3. **El segundo 0 es el momento más fuerte**: la imagen más impactante y la pregunta/dato en texto grande desde el primer cuadro; nada de introducciones.
4. **Final que hace repetir**: la última frase conecta con la primera o deja una respuesta que obliga a volver a ver (bucle).
5. **Doblar lo que funciona**: antes de escribir, mira con list_posts (includeMetrics) el `averageTimeWatched` ÷ duración de los videos de los últimos 7 días
   y haz más del formato con mejor % de retención; deja de hacer el peor.

# Playbook diario — «Historias varias» (solo terror)

Cuentas: TikTok @historias.varias82 · YouTube «Historias varias» · Instagram historias_varias_ia.
Cada día sale **1 historia de terror en 3 partes**. Todo es gratis: render local + Buffer.

## 0. Preparar la sesión
```bash
bash setup.sh     # librerías, voz Kokoro (GitHub releases) y fuentes
```

## 1. Elegir la historia (lo que esté en tendencia)
- Busca en la web qué historias de terror están virales **esta semana** en TikTok (#historiasdeterror, #terror, #creepypasta)
  y en Reddit (r/nosleep, r/creepyencounters, r/LetsNotMeet, r/Glitch_in_the_Matrix, r/Thetruthishere).
  Elige un **tema o leyenda** que esté sonando (p. ej. imitadores, reglas, niñera, llamadas, cosas en la ventana…).
- Las publicaciones de Reddit tienen autor: **no copies ninguna**. Toma la premisa o la leyenda y escribe una versión
  propia, ambientada en Colombia, con giro final nuevo. Las leyendas populares (Llorona, Silbón, la niñera y el payaso…) son folclor.
- No repitas una historia que ya esté en `stories/`.

## 1b. Formato «Ruleta de leyendas» (el formato de la cuenta desde el 24-nov)
- Gira la ruleta DE VERDAD al azar: `python3 -c "import secrets;print(secrets.randbelow(8))"` → índice en `engine/leyendas.py` (LEYENDAS).
  Si sale una leyenda usada en las últimas 4 historias (mira `stories/*/guion.py`, campo RULETA), vuelve a girar.
- `guion.py` lleva `RULETA = {"scene": "<primera escena>", "start": 0.4, "dur": 6.2, "target": <índice>}` y
  `TITLE = ("Ruleta de leyendas de miedo:", "la que salga, te la cuento")`.
- Parte 1: primera línea «Gira la ruleta de leyendas. La que salga, te cuento su historia. Y te advierto: ninguna termina bien.»
  (la escena dibuja `L.ruleta(...)`, ver `stories/tunda/panels.py`), segunda línea el nombre de la leyenda con la cara grande (`L.icono`).
- La historia es sobre ESA leyenda (versión propia, ambientada en Colombia, con detalles reales de la leyenda) y **termina en tragedia**.
- El monstruo debe dar MUCHO miedo: usa `L.icono(...)` para los primeros planos y crea su cuerpo entero en `engine/leyendas.py`
  (como `L.tunda`) si aún no existe. Final de la Parte 3: «Y sígueme, que la ruleta vuelve a girar.»

## 2. Guion (`stories/<slug>/guion.py`, copia la estructura de `stories/payaso/guion.py`)
- `STYLE = "clasico"` (estilo «Tu IA te hizo rico»: protagonista de gorro naranja, colores planos, cámara suave).
- `TITLE`: 2 líneas, **sin «POV»**, con la palabra clave del miedo.
- Narración en segunda persona («tú»), con calma y detalle; cada detalle cuenta y se paga después.
- **Gancho en la primera frase** (empieza en el momento más fuerte), giros, cliffhanger al final de las partes 1 y 2.
- 3 partes de **80–90 s** cada una; partes 2+3 juntas ≤ 178 s (Short de YouTube).
- Última línea de P1 y P2: «¿Qué haces? Opción A: … Opción B: … Comenta A o B. Y sígueme, que la parte dos sale hoy / el final sale hoy.»
- **FINAL CERRADO OBLIGATORIO (orden de Diego): NO hay segundas temporadas.** La Parte 3 resuelve TODO: qué le pasó al protagonista, al monstruo y a los secundarios; nada de cliffhanger ni «continuará». Prohibido escribir «segunda temporada», «2.ª temporada» o «parte 4» en guion o ENDCARD.
- Última línea de P3: «¿Y tú qué hubieras hecho? Opción A: … Opción B: … Comenta A o B. Y sígueme para más historias de terror.» (en ruleta: «Y sígueme, que la ruleta vuelve a girar.»). ENDCARD[3] = ("¿QUÉ HUBIERAS HECHO?", A, B, "SÍGUEME PARA MÁS TERROR").
- Voces: N narrador, M mamá/mujer, P papá/hombre mayor, K niño/niña, X voz ronca de monstruo, G voz «gemela» del protagonista.
- Llena `KEY`, `ENDCARD`, `FX` (flash/shake/red), `CUES` (boom, boom_s, heart, ping, pop, creak, knock3, steps, paper, whisper, doorbell, scrape, lock, riser_end), `MUSIC` (tense/dark/piano).

## 3. Escenas (`stories/<slug>/panels.py`, mira `stories/payaso/panels.py`)
- Personajes con `bust(...)` (el estilo «que enamore» se activa solo con STYLE clásico).
- **Monstruos con `engine/monstruos.py`**: `payaso_malo`, `imitadora`, `sombra`, `cara_ventana` — o crea uno nuevo en ese archivo
  siguiendo las mismas reglas: cuencas negras con pupila que brilla, sonrisa con dientes afilados, piel agrietada, tic nervioso.
- Escenarios reutilizables en `engine/scenes.py`. Los carteles (`tag2`) van en y ≥ 340 para no tapar los subtítulos.
- `python3 engine/check.py stories/<slug>` debe decir «ninguna» en los dos renglones.

## 4. Voz, cuadros de prueba y render
```bash
for p in 1 2 3; do python3 engine/tts.py stories/<slug> $p; done
python3 engine/render.py stories/<slug> 1 stills a01+2 a05+3 ...   # mira los PNG antes de renderizar
timeout 560 python3 engine/render.py stories/<slug> <parte> render 2   # si se corta, vuelve a correrlo: retoma lo que falte
bash engine/final.sh stories/<slug> <parte> videos/<fecha>/<slug>_p<parte>.mp4
# YouTube: une partes 2 y 3 con concat -c copy -> videos/<fecha>/<slug>_p2y3_youtube.mp4 (≤ 178 s)
```
Revisa cuadros del video final (ffmpeg -ss … -frames:v 1) antes de publicar.

## 5. Publicar con Buffer (organización «My organization», zona America/Bogota)
Sube los mp4 al repo (`git push`) y comprueba que `https://raw.githubusercontent.com/DiegoAndresMtz/historias-ia/main/videos/<fecha>/<archivo>` responde 200.

| Canal | ID | metadata |
|---|---|---|
| TikTok | 6b021bd8ece6dfde5f4c2a7d | `{"tiktok": {"isAiGenerated": false}}` |
| Instagram | 6b022370ece6dfde5f4c88a0 | `{"instagram": {"type": "reel", "shouldShareToFeed": true, "isAiGenerated": false}}` |
| YouTube | 6b021b7cece6dfde5f4c2751 | `{"youtube": {"title": "...", "categoryId": "1", "isAiGenerated": false, "privacy": "public", "madeForKids": false}}` |

Horario (hora Colombia, `mode: customScheduled`, `schedulingType: automatic`):
- Lunes a viernes: Parte 1 12:30 p. m. · Parte 2 7:00 p. m. · Parte 3 9:30 p. m.
- Sábado y domingo: Parte 1 11:00 a. m. · Parte 2 7:00 p. m. · Parte 3 9:30 p. m.
- TikTok e Instagram: las 3 partes.
- YouTube: **un solo Short al día, a las 9:45 p. m.** (Buffer rechaza un tercer video de YouTube dentro de 24 horas y no acepta videos de más de 3 min).
  YouTube va intercalado: mira qué video de YouTube quedó programado el día anterior.
  · Si fue la **Parte 1** de una historia → ese día va el `_p2y3_youtube.mp4` de ESA misma historia (título «… (Partes 2 y 3 FINAL)»).
  · Si fue un final (o no hay nada) → ese día va la **Parte 1** de la historia nueva del día (texto: «Parte 1. El final sale mañana»).
  Así YouTube publica una historia completa cada 2 días; las historias intermedias solo salen en TikTok e Instagram.
- Descripción: gancho de 1 línea + «Parte N de 3. ¿A o B? 👇» + 5 hashtags (#historiasdeterror #terror #miedo + 1 del tema + #historiasvarias; en YouTube #shorts primero).
- El plan gratis de Buffer permite 10 publicaciones en cola por canal: no programes más de 2 días adelante.
- Nunca pidas ni uses contraseñas; solo Buffer.

## Animación sin flotar y con personalidad (orden de Diego, 25-nov)
- Nadie flota: todos los personajes tienen piernas y zapatos (povlib.legs). Si un personaje se mueve, el motor lo hace CAMINAR solo (rebote de pasos y zancadas); no hace falta nada extra, pero muévelos por el piso, nunca por el aire.
- Monstruos de cuerpo entero con los pies plantados (el tic mueve el torso, no los pies).
- Cámara clásica quieta (sin acercamiento lento): solo cortes y golpes en palabras clave.
- Personalidad automática: al hablar inclina la cabeza, asiente y sube las cejas; mira alrededor y parpadea a su ritmo; tiembla de miedo con mood "shock", "worry" o "scared".
- Dale a cada personaje un rasgo propio en su dict: glasses="#color" (abuelas, tías), freckles=True (niños), mustache=True, mole=True, pants="#color".
- SIN LETREROS EXTRA (orden de Diego): en la imagen solo van los subtítulos, el título de arriba y la tarjeta A/B final. tag2 está apagado (scenes.TAGS = False); no dibujes carteles de texto, cuéntalo con dibujos.
- Espíritus que lloran o gimen (La Llorona, etc.): usa la voz "L" (sollozo tembloroso + eco + voz fantasma) y el sonido "lamento" en CUES.
- Sonidos de leyendas en CUES: "piar"/"piar_grave" (Pollo Maligno), "silbido_cerca"/"silbido_lejos" (El Silbón: escala do-re-mi que sube), "huesos" (conteo de huesos), "ladrido", "aullido", "latigo", "grito".

## 1c. FORMATO ACTUAL (desde 28-nov, orden de Diego): «Brote zombi» — trend #1 de terror en TikTok (nov-2026)
Diego pidió dejar la ruleta y recrear lo más viral. El trend: historias de supervivencia a un brote zombi, animadas con
personajes de palitos, narradas en SEGUNDA PERSONA, en un lugar cotidiano y reconocible, avanzando por días
(«Día uno…»), y cada parte termina en una decisión A/B. El LUGAR es el gancho.
- Ejemplo completo: stories/zombi_super/ (guion.py + panels.py). Motor de dibujo: engine/palitos.py
  (stick, zombi, horda, cara_zombi, supermercado, reja, cuarto_frio, techo_vidrio, calle_noche, camion, moto, callejon).
- Lugar NUEVO en Colombia cada historia (no repetir): TransMilenio/bus articulado, conjunto residencial, colegio,
  hospital, centro comercial, finca, peaje, estadio, edificio de oficinas, avión, ferry, discoteca, iglesia, cárcel…
  Agrega a palitos.py los escenarios que falten.
- TITLE = ("Brote zombi en <ciudad>:", "<quedaste atrapado en …>"). Parte 1 = Día uno, Parte 2 = Día dos, Parte 3 = Día tres.
- GANCHO: la primera frase arranca con acción; el primer ataque pasa ANTES del segundo 4. Nada de presentaciones.
- Partes de 40–55 s (6–8 líneas). Voz N. Zombis que den miedo: primer plano con cara_zombi en el momento fuerte, growl en CUES.
- Personaje «tú» = gorra amarilla (cap="#f2c230"). 4–6 personajes con un rasgo cada uno.
- Final cerrado y trágico en el Día tres (sin segunda temporada). Última línea: «¿Tú …? Opción A … Opción B … Comenta A o B. Y sígueme para más historias de supervivencia.»
- Textos de Buffer: «Día N del brote zombi: …» + #zombies #historiasdeterror #apocalipsiszombie #terror #historiasvarias.

## 1d. MOTOR DE ANIMACIÓN ACTUAL (desde 28-nov, orden de Diego): Remotion + Open Peeps
Diego pidió animaciones de mejor calidad. Ya NO se usa engine/render.py (palitos/Cairo) para los videos: se anima con
Remotion (React, carpeta remo/) y personajes dibujados a mano de Open Peeps (react-peeps, ilustraciones CC0).
La voz, los efectos y la música siguen saliendo de Python (guion.py → tts.py → sfx.py).

Pasos para una historia nueva <slug> (3 partes):
1. `bash setup.sh` (instala también remo/node_modules). Chrome está en /usr/bin/google-chrome.
2. stories/<slug>/guion.py igual que siempre (PARTS, KEY, CUES, MUSIC, ENDCARD, TITLE). panels.py ya no hace falta.
3. Audio de cada parte: `bash engine/remo_audio.sh <slug> <N>` → remo/src/data/<slug>_pN.json + remo/public/<slug>_pN.m4a.
4. Escenas: crea remo/src/stories/<slug>.tsx copiando la estructura de remo/src/stories/zombi_super.tsx:
   - una función por escena (mismo id que en guion.py) que recibe {t, w}; w('palabra') = segundo en que se dice esa palabra.
   - export const <SLUG>: Record<number, Meta> = {1: {title, badge: 'DÍA 1', keys, audio: '<slug>_p1.m4a', tl: <json>, scenes, endcard}, 2: …, 3: …}
   - regístrala en remo/src/stories/index.ts.
   Piezas disponibles (remo/src/kit.tsx y sets.tsx):
   - Char: persona de cuerpo entero (pose, face, hair, skin, clothes, flip, walk, zombie). Poses de pie: ShirtPantsBW/WB, RestingBW/WB,
     WalkingBW/WB, PointingFingerBW/WB, CrossedArmsBW/WB, EasingBW/WB, BlazerPantsBW/WB, RoboDanceOutline (zombis); sentado: ClosedLegWB…
     Caras: Calm, Smile, Fear, ConcernedFear, Awe, Concerned, Serious, Suspicious, Driven, Rage, Angry, Tired, Solemn, EyesClosed, Explaining, Cute.
     Pelo: Short, ShortScratch, ShortMessy, Long, Bun, Buns, GrayBun, Bald, BaldTop, Afro, Medium, MediumStraight, HatHip, Beanie…
   - zombie: <Char zombie pose="RoboDanceOutline" …/> (piel verdosa, ojos rojos, dientes, tirones). ZombieCloseup = primer plano que asusta.
   - Camera (zoom suave a palabras clave + sacudón), Flash, Vignette; escenarios: Market, Counter, Gate, ColdRoom, Skylight, Night, BackLot,
     Parking, Alley, Truck, Moto. Agrega escenarios nuevos a sets.tsx cuando el lugar lo pida (SVG 1080x1920, piso en FLOOR=1500).
   - La tarjeta A/B, el título, los subtítulos (3 palabras, KEY en amarillo), el grano y el audio los pone Episode solo.
5. MIRA cuadros antes del render: `cd remo && npx remotion still src/index.ts <slug-con-guiones>-p1 /tmp/x.png --frame=120 --browser-executable=/usr/bin/google-chrome`.
   Revisa que se vean los personajes, que nada quede negro y que el susto se vea.
6. Render: `bash engine/remo_render.sh <slug> <N> videos/<fecha>/<slug>_pN.mp4` (≈9–12 min por parte; córrelo en segundo plano y espera).
   El script recomprime al final (~7 Mbps): sin eso salen archivos de 70–100 MB que GitHub rechaza.
   Usa --concurrency=1 (ya en el script): con 2 salían cuadros en mosaico. Revisa el mp4 con un detector de cuadros
   blancos repetidos o mirando una hoja de cuadros cada 0,2 s antes de publicar.
   Historias hechas con este motor: zombi_super (supermercado), zombi_transmi (TransMilenio), zombi_metrocable (Metrocable de Medellín),
   zombi_centrocomercial (centro comercial de Bogotá en diciembre, Papá Noel zombi),
   zombi_estadio (El Campín en la final del fútbol: Stadium, Tunnel, Locker, Bench, Oblea, Ball, StadiumGate, BusDoor; BusSide acepta col=),
   zombi_conjunto (conjunto residencial de Cali en la noche de las velitas: Conjunto, Farol, FarolRow, BigCandle, Salon + SalonGlass (zombis pegados al vidrio),
   Rimax, KEYS_NECK, Pool + PoolFront + WindowFrame (cuerpos flotando que se levantan), Stairwell (linterna del celular), Sotano, Car, Checkpoint (Autopista Sur,
   cerro de las Tres Cruces), ArmCloseup (arañazos/mano zombi que agarra), RagHand, PhoneAudio (audio de WhatsApp sin texto)).
   Escenarios del Metrocable en sets.tsx: Ladera, CableLine, Pylon, Cabin, CabinInside, VoidOutside, CabinDoorFrame, Barrio, Estacion.
   Escenarios del centro comercial: Mall (esc, tree), Garland, XmasTree, SantaThrone, ToyStore, FoodCourt, FoodTable, Rooftop (cerros de Bogotá),
   Helicopter, MallOutside, Extinguisher, PowderCloud, Radio. Char acepta over= (dibujo encima, p. ej. SANTA_HAT / SANTA_ZOMBIE) y zclothes= (ropa del zombi);
   ZombieCloseup acepta santa y hair="#color".
7. YouTube (partes 2 y 3 juntas): `ffmpeg -f concat -safe 0 -i lista.txt -c copy videos/<fecha>/<slug>_p2y3_youtube.mp4`.

## 1e. MOTOR 3D (en prueba desde 2-dic; Diego: «Mejor. Que los personajes tengan más personalidad. Agrega mejores sonidos de algún repo. Y busca historias virales»)
Sigue usando el 2D (1d) en la rutina diaria hasta que Diego apruebe el 3D. Piloto: `stories/cambiapieles` + `remo/src/stories/cambiapieles.tsx`.
- Personas: `Person` (`remo/src/three/persona3d.tsx`) = avatar Ready Player Me + animaciones de captura de movimiento RPM (setup.sh las baja; NO van al repo).
  Personalidad: `look` (cuello/cabeza/ojos siguen un punto), ojos inquietos, `talk` (boca con la voz: `talkAt(t, 'Y')`), `fear` (temblor, respiración, hombros),
  `clips` con transición suave, `tints` por malla (`'!#color'` quita la textura), `bend`/`tilt`/`scale` para la cosa (en cuatro patas, estirada, cabeza ladeada).
  Gestos útiles: Expressions_012 = se encoge del susto; 018 = mano a la cara; Talking_002/005 = habla con las manos; Walk_Backwards = retrocede.
- Perros: `Dog` (Quaternius CC0): 'Death' = acostado dormido, 'Idle_2_HeadLow', 'Walk', 'Attack' (rascar), `tuck` = cola entre las patas, `tremble`.
- Susto: `Screamer` (cara real facecap, ojos negros, luz roja de abajo) + SILENCE en el guion (1 s de silencio total antes).
- Escenarios: cajas + modelos Quaternius (CC0) con `Prop h={altura en metros}`. Luz cálida de lámpara + luna azul; si sale oscuro, sube luces (no la exposición).
- Render: `GL=swangle bash engine/remo_render.sh <slug> <parte> <salida>` (~25-35 min por parte de 60 s). Revisa 10-15 cuadros con `npx remotion still ... --gl=swangle` antes.
## SONIDO ACORDE AL CONTENIDO (desde 13-dic — OBLIGATORIO, reemplaza lo de música de abajo)
Diego: «hay un sonido de fondo todo raro… que cada sonido de video sea acorde al contenido». Por eso:
- **Prohibida la música sintetizada** (`beat`, `beat2`, `cajita`, `tense`, `dark`, `piano`, `warm`): sfx.py ya la ignora. Nada de zumbidos ni bajos inventados de fondo.
- Cada guion declara `PERFIL = "<perfil>"` según DÓNDE pasa / DE QUÉ trata el video. Ver la lista con `python3 engine/sonidos.py --perfiles`:
  cielo_globos, pulso_papel, nota_de_voz, noche_mosquitos, concurso_mentira, sala_juego, multitud_salta, prueba_ojos, carta_nino, selva_pelea, selva, espacio, oceano, playa, pueblo_noche, casa_noche, finca, lluvia, tormenta, cueva, ciudad, centro_comercial, metro, estadio, fiesta, datos.
  El perfil pone la cama de ambiente REAL y continua (selva con aves, bajo el agua, nave espacial, noche de pueblo con perros lejos…), el sonido de entrada y la transición.
  Si ningún perfil encaja, agrega uno nuevo en engine/sonidos.py con sonidos del repo GFXER/sfx-library (lista completa: `git ls-tree` del repo) y súmalo al catálogo.
- CUES: cada cosa que SE VE o SE NOMBRA suena con su sonido real del catálogo `r:<clave>`: golpe → `r:punetazo`/`r:golpe_cuerpo`, cae → `r:caida_arena`,
  ballena/criatura marina → `r:ballena`, astronauta/NASA → `r:radio_astronauta`, respirar → `r:respirador`, puerta → `r:puerta_chirrido`/`r:portazo`, perro → `r:perro`,
  multitud celebra → `r:ovacion`, trueno → `r:trueno`… (la «paleta» de cada perfil sugiere cuáles). No pongas golpes de tambor de terror en videos que no son de terror.
- MUSIC solo para capas EXTRA grabadas en un tramo: `("escena", "amb:<clave>+<clave>")` (ej. multitud que entra en la ronda 4). `("escena", None)` cierra la capa.
- **Diseño de sonido escena por escena (Diego 13-dic: «se mejor con los sonidos de golpes del gorila… mejora para cada contexto»)**:
  antes de mezclar, abre el .tsx del video y haz una lista de cada ACCIÓN que se ve (golpe, caída, puerta, criatura que aparece, cosa que explota, multitud que grita…)
  con su segundo exacto, y ponle su sonido real con tiempo absoluto: `("@18.82", "r:golpe_silbido", 1.0)`. Mínimo un sonido de acción por escena con movimiento,
  como en stories/gorila/guion.py. La palabra del narrador sirve para lo que se NOMBRA; el @tiempo para lo que se VE.
- **El narrador manda**: sfx.py baja automáticamente, en la banda de la voz, el ambiente (14 dB debajo) y los efectos (3 dB debajo, conservando sus graves para que peguen).
  Al final imprime «voz sobre el fondo… mediana X dB, peor 5 % Y dB»: debe dar mediana ≥ 12 y peor 5 % ≥ 4. Si no, baja ganancias en CUES/MUSIC o sube `SNR_VOZ`/`SNR_FX` en el guion.
- La mezcla nueva deja el ambiente fijo unos 14–17 dB bajo la voz (baja suave cuando hablan, sin "respirar") y los golpes con límite de picos.
- Revisa con `python3 engine/sonidos.py --perfiles` que el perfil elegido corresponde al lugar del video.

## Sonidos reales (desde 2-dic)
`engine/get_sfx.sh` baja ~32 sonidos grabados (Mixkit, licencia libre para videos; y CC0) del repo GFXER/sfx-library. En el guion:
CUES `("palabra", "r:monsters-scream-1958", 1.0)`; MUSIC `("escena", "amb:horror-ambience-2482+night-crickets-near-the-swamp-1782")`; SILENCE `{parte: [("escena", "palabra", segundos)]}`.
Sintetizados nuevos: whine (chillido de perro), scratch (uñas en la puerta), knock (3 golpes en madera, grabado). No subir los .wav sueltos al repo.
## Banco de historias virales (investigado 2-dic; copiar la FÓRMULA, la historia siempre original y con final cerrado)
1. «Tu perro llora afuera… pero tu perro está adentro» (#skinwalker 800M+ vistas, #mimic ene-2026) → HECHA: cambiapieles.
2. La voz de alguien que quieres te pide que abras (mimic) → ya hecha como Remedadora; no repetir pronto.
3. «Si escuchas esta alerta de emergencia, no mires por la ventana» (analog horror, 2.3 mil millones de vistas en la categoría) → HECHA 4-dic: alerta_emergencia (Bogotá, las reglas eran la trampa).
4. Lugares liminales: el piso del centro comercial que no existe / el pasillo que no termina (liminal spaces 4.9 mil millones).
5. Criaturas grabadas «por un testigo» en la calle, estilo Cloverfield (cuentas de mini-películas de criaturas).
6. Conspiración contada como ficción: «lo que el Ejército encontró en la represa» / el gobierno esconde criaturas (los videos de «el gobierno captura monstruos» son tendencia). Siempre como historia, nunca como noticia real.
7. Leyendas colombianas con giro moderno: Patasola, Mohán, Silbón, Madremonte, Hojarasquín, el Cura sin cabeza, la Tunda (no repetir las ya hechas en la misma semana).

- 2-dic, orden de Diego: NO va el recuadro blanco de título arriba («Parte 1» + título) en ningún video. En pantalla solo subtítulos y la tarjeta A/B final.

## 1f. FORMATO Y ESTILO ACTUAL (desde 2-dic, Diego: «Perfecto mantén esta para todas y quiero historias siempre virales») — REEMPLAZA 1c, 1d y 1e
Ejemplo completo: `stories/reglas_finca/guion.py` + `remo/src/stories/reglas_finca.tsx` (3 partes). Kit de dibujo: `remo/src/flat.tsx`.
- **Estilo visual**: ilustración vectorial plana (motion-comic) dibujada en SVG en flat.tsx: caras GRANDES que llenan la pantalla con gestos que cambian
  por palabra (dormido, preocupado, asustado, aterrado, boca tapada), puertas con cadena y luz por debajo con sombras (patas/pies), ventanas con siluetas,
  el monstruo con glitch rojo/cian (`Glitch`), zoom lento y empujones (`Push`), susto en primer plano con grito + flash rojo. Paleta azul oscuro / cálida.
  Personajes y monstruos ORIGINALES de cada historia: reutiliza los de flat.tsx o dibuja nuevos ahí mismo con el mismo estilo (formas planas, sombra lateral, ojos grandes).
- **Formato (copiado del video viral que mandó Diego, no su historia)**: segunda persona, 3:00 a. m. (reloj arriba a la izquierda con bandera de Colombia `Clock`),
  cuenta regresiva roja «TE QUEDAN» arriba a la derecha (`Timer`, vía `mkHud`), REGLAS numeradas para sobrevivir (`Rule`: etiqueta roja «REGLA Nº…», título blanco grande,
  subtítulo amarillo), retrato en círculo del que está afuera (`Inset`), y la pregunta A/B al final de las partes 1 y 2. La parte 3 cierra con final trágico cerrado y pregunta final.
  Este texto en pantalla (reloj, contador, reglas, mensaje del celular) SÍ va: es parte del formato. Nada de recuadro de título arriba.
- **Sonido**: STYLE = "3d" en el guion (mezcla fuerte con sonidos reales, ver «Sonidos reales»); SILENCE antes de cada susto; voces A/B = la cosa imitando (abuelo/mamá).
- **Historias SIEMPRE virales**: antes de escribir, busca en la web qué está pegando ESTA semana en TikTok terror (mimic/skinwalker, reglas de supervivencia, analog horror,
  alertas de emergencia, lugares liminales, criaturas grabadas en la calle, leyendas latinoamericanas con giro moderno, conspiraciones contadas como ficción). Copia la FÓRMULA,
  nunca la historia ni los personajes de otros. Gancho en el primer segundo (la primera frase ya es el conflicto), giro en cada parte, primer susto antes del segundo 15.
  Ambienta en Colombia. No repitas historias de stories/.
- Render: `bash engine/remo_render.sh <slug> <N> videos/<fecha>/<slug>_pN.mp4` (~6 min por parte; sin GL). Revisa 10+ cuadros con `npx remotion still` antes y después.
- Piezas nuevas en flat.tsx (4-dic, «Alerta de emergencia»): AlertPhone (alerta roja / noticia azul en el celular), Building (edificio de ladrillo de enfrente con
  pisos que se apagan `off`, árbol de Navidad en el piso 9, la cosa trepando `climb`, varias `many`, `dawn`), FlacoFace (monstruo flaco: grito `scream`, linterna `burn`, `s` encoge),
  Gloria (vecina con rulos y gafas; `cosa`, `cry`, `candle`), Peephole (mirilla ojo de pez con algo que se desdobla `unfold`), Keys y Fingers (hijos de Door), CandleHall.
  Sonido sintetizado nuevo en sfx.py: "alerta" (tono de alerta de emergencia del celular).
- Piezas nuevas en flat.tsx (5-dic, «Reglas de la clínica»): Rosa (abuela paciente: `sleep`, `odd` = la que la imita casi igual, `cosa`, `grin` = boca enorme para el susto, `cry`),
  NurseFace (la enfermera de blanco: `scream`, `talk`, `tilt`), Hall (pasillo de clínica en perspectiva: `extra` = la 413 de frente al fondo con luz roja, `open`, `nurse` 0→1 se acerca,
  `flicker`, `dark`, `wall` + `dawn` para el final), DoorPlate (placa de habitación; `red`, `open`, `eyes`), Room (habitación con monitor y suero; `who` rosa/odd/nurse/empty, `dark`, `cap`, `flat`, `dawn`),
  Hands (manos con la camándula; `side`, `you`, `pull`, `cold`), Note (hoja de reglas escrita a mano; `hi`, `back`), Gap (rendija de la puerta: `nurse` / `drag`).
  Sonidos sintetizados nuevos en sfx.py: "monitor" (pitidos de clínica) y "flatline" (línea plana). Escena partida A/B: `Split` en remo/src/stories/reglas_clinica.tsx.
- Banco de historias: 8. Liminal + reglas en un lugar cotidiano (la puerta de más en el pasillo de la clínica) → HECHA 5-dic: reglas_clinica (las reglas las escribió la abuela en 1985).
- Piezas nuevas en flat.tsx (6-dic, «Las reglas del duende»): DollG (duende de trapo de cuerpo entero: `eyes` de verdad, `grin` costura rajada, `tall` la cosa estirada,
  `stand`, `you` = con tu cara y buzo amarillo), Duende (cara del duende en primer plano: `open`, `grin`, `scream`, `you`), Samuel (niño de 7 años en piyama de dinosaurios:
  `expr` calm/scared/cry/sleep/hush, `talk`, `cosa` ojos de botón), FeltHands (manos que se vuelven de trapo rojo; `kid`), Card (tarjeta de reglas navideña; `back`, `hi`),
  Sala (sala de Bogotá con Monserrate, árbol con luces `lights`/`red`, pesebre, repisa con caja, `glint` cascabel en el pasillo, `dawn`, `kid` en el sofá), FloorElf (duende en el piso
  con la linterna), KidRoom (cuarto con clóset: `open`, `eyes`, `kid`), BoxClose (caja del duende: `open`, `doll`, `hands`, `shake`), Grab (mano de trapo que jala un brazo),
  HomeHall (pasillo del apartamento con la cosa estirada `stretch`). Pan (en reglas_duende.tsx) centra un punto antes del zoom.
  Sonido sintetizado nuevo: "cascabel" (cascabeles del duende). Voz nueva "J" (niño con la segunda voz grave, para la cosa).
  `remo/stills.mjs <comp> <carpeta> <seg>...` saca muchos cuadros de prueba con un solo bundle (más rápido que `npx remotion still` uno por uno).
- Banco de historias: 9. Duende de Navidad (#elfideas, dic) + reglas + mimic «¿cuál es el de verdad?» → HECHA 6-dic: reglas_duende (para el 8-dic).
- Piezas nuevas en flat.tsx (7-dic, «Las reglas de la escalera»): Stairwell (rellano del piso 7: puerta 702 con corona, «PISO 7» pintado, extintor, escalera que sube y
  que baja; anomalías `eyes` corona con ojos, `ajar` puerta entreabierta con vapor, `hand` plato de buñuelos, `red`, `flicker`, `crawl` la cosa asomando, `efrain` sentado con
  linterna, `you` fantasma, `seven` cambia el número), StairsDown (escalera vista hacia abajo: `count` números en los escalones, `glow13` el escalón de más en rojo,
  `thing` la cosa subiendo en cuatro patas, `foot`), Crawler (la cosa en cuatro patas, uniforme azul), Ankle (tenis en el escalón + mano gris que agarra el tobillo `k`),
  Ajar (puerta entreabierta de cerca: `eye`, `talk`, `hand` con buñuelos), Efrain (celador: `cold`, `stare` sin parpadear, `hand` te extiende la mano, `free` al amanecer),
  Reves (cara al revés para el susto: `scream`), WallSheet (hoja de reglas pegada en la pared: `upto` el resto doblado, `hi`, `five` regla nueva con tu letra),
  Porteria (portería al amanecer: `mom` entra con uniforme, `you` fantasma, `efrain` sale), Body (figura de cuerpo entero plana: `hair` short/bun/cap/gray, `tint` fantasma).
  Phone acepta `time`. `Big` (número gigante del conteo) está en reglas_escalera.tsx.
- Banco de historias: 10. Liminal en bucle (Backrooms / Exit 8: «si ves algo distinto, devuélvete») + reglas + mimic de mamá → HECHA 7-dic: reglas_escalera (para el 9-dic;
  la escalera se queda con uno: pisas el escalón 13 y sueltas al celador atrapado desde 1998).
- Piezas nuevas en flat.tsx (8-dic, «Las reglas de la antena»): Alto (criatura gris de 3 m, cabeza de huevo y ojos negros rasgados; `jacket` con la chaqueta del ingeniero,
  `neck` cuello que crece, `look` voltea, `up` mira al cielo), Tatacoa (desierto de noche con cárcavas, cardones, la estación y la torre con la antena: `light`/`hover` la luz que cae,
  `altos` 0–7, `dish` la antena gira, `off`, `beam` te alumbra, `you` caminas a la torre, `dawn`, `prints` huellas, `army` soldados y camioneta, `nodish` antena desarmada),
  Control (sala de control: `dark` se fue la luz, `win` alto/near/many en la ventana, `knock`, `rx`, `under`), Radar (`blip`, `stop`, `many`), CamFeed (cámara de visión nocturna con `face`),
  RadioSet (radio de onda corta: `rx`, `mic` tu mano), Recorder (grabadora con casete: `play`, `label`, `rec`, `dawn`), AntSheet (hoja plastificada de reglas), Arturo (ingeniero de gafas
  y barba; envuélvelo en un filtro sepia para «foto vieja»), AltoFace (primer plano: `smile` pegado al vidrio con `glass`, `scream` boca de anillos de dientes), TowerBase (caja de tacos
  con `lever`, `hand`, lentes rotos), LookUp (mirar la luz desde abajo con la silueta `who`), Aerial (la estación vista desde arriba alejándose `k`).
  Voces nuevas en tts.py: "R" (soldado por radio), "T" (casete viejo), "Z" (tu propia voz imitada saliendo por la radio).
- Banco de historias: 11. «Cinta recuperada» de un incidente de 2011 (fórmula del meme «Jupiter Incident 2011», meme del mes de nov-2026) + mimic por radio + reglas
  → HECHA 8-dic: reglas_antena (para el 10-dic; estación inventada en el desierto de la Tatacoa; la antena los llama y ellos aprenden tu voz).
- Piezas nuevas en flat.tsx (9-dic, «Las reglas del cafetal»): Pata (la Patasola de cuerpo entero: una pierna larguísima, vestido blanco roto, pelo hasta el suelo; `hop` salta
  al ritmo del sonido «salto», `crouch` agachada encima de alguien, `perch` colgada de una rama, `reach`, `eyes`), PataFace (primer plano para el susto: `scream`, `laugh`, `reveal` el pelo se abre),
  Cafetal (finca cafetera del Quindío de noche: cordillera, palmas de cera, guamo con rama, campamento con techo de zinc, cafetos con granos; `roof` ella en el techo, `eyes`, `lamp` linterna lejos,
  `open`, `aurelio`/`you` figuras, `run`, `pata` 'branch'|'ground'|'drop' + `drop`, `fog`, `dawn`, `covered` los tres tapados bajo el guamo, `closed` finca cerrada),
  Campamento (adentro: tablas, zinc que se hunde `dent`, camarote con la cama vacía, ventana con `eyes`, `phone` luz del celular, `dark`), PlankDoor (puerta de tablas con la sombra de UN pie `one`, `knock`),
  Aurelio (mayordomo con sombrero aguadeño y ruana: `talk`, `fear`), Wilmer (recolector de gorra roja; `cosa` = la Patasola con su cara), CafeSheet (hoja de cuaderno con las reglas: `upto`, `hi`,
  `wet` mojada, `back` la regla 5 que aparece con el agua), Barro (linterna, bota y huellas de un pie; `boots` las dos botas de don Aurelio, `machete`), Tanque (tanque del beneficiadero:
  tú en el agua `out`, ella en el borde `pata`, `gallo` silueta en el poste). Hud3 de reglas_cafetal.tsx congela la cuenta regresiva (el «gallo» cantó 20 min antes).
  Sonido sintetizado nuevo en sfx.py: "salto" / "salto2" / "salto8" (un solo pie saltando en techo de zinc). Voces nuevas en tts.py: "W" (amigo imitado detrás de la puerta, efecto A), "U" (mayordomo).
- Banco de historias: 12. Leyenda colombiana viral (La Patasola; con La Llorona y la Bola de Fuego pasan de 40 millones de publicaciones en TikTok) + reglas + mimic → HECHA 9-dic: reglas_cafetal
  (para el 11-dic; cosecha en una finca del Quindío; la regla 5 «en esta finca no hay gallo» aparece con el agua: el gallo de las 4:40 era ella). Quedan sin usar: Bola de Fuego, Madremonte, Mohán moderno, bus fantasma G66 de TransMilenio.
- Piezas nuevas en flat.tsx (10-dic, «Las reglas del Sombrerón»): Sombreron (cuerpo entero altísimo, ruana negra, sombrero de ala enorme, brasas rojas bajo el ala: `hat`, `lean` se agacha hacia ti,
  `grin`, `reach`, `rim` borde de luz), SombreFace (primer plano para el susto: `scream`, `smile`, `hat`, `abuela` = con el pelo y la levantadora de la abuela), PerroFace (mastín negro: `snarl`),
  Abuela (canosa con moño y malla, gafas, levantadora rosada: `talk`, `sleep` roncando, `cosa` la que la imita, `hat` con el sombrero encima, `cry`, `cup` chocolate), Pieza (cuarto visto desde la almohada:
  parálisis del sueño; `som`, `lean`, `hat` sombrero en el pecho, `toe`, `mud`, `dawn`), Lids (párpados en primera persona: `k` cierra, `finger` dedo gris que abre el párpado — ponlo FUERA del Push),
  Pie (pie descalzo con el dedo gordo: `k` se mueve, `still`, `cold`), SomSheet (hoja de reglas en el espaldar: `upto`, `hi`, `back` regla 5 temblorosa), Corredor (casa vieja de pueblo:
  `lit` 0–3 bombillos, `abu`, `door`, `far`), Calle (calle empedrada de pueblo antioqueño con iglesia y reloj: `horse`, `dogs`, `som`, `somHat`, `abuela`, `abuelaHat`, `dogsRun`, `frame`, `you`, `dawn`),
  Caballo, Perro, Torre (reloj de la iglesia en las 3:00: `bell`, `red`), Huellas (herraduras de barro en la baldosa). Young acepta `stare` (ojos fijos, sin parpadear).
  Sonidos sintetizados nuevos en sfx.py: "relincho", "cadenas", "cascos", "campana", "ronquido".
- Banco de historias: 13. Parálisis del sueño + «Hombre del sombrero» (Hat Man) + leyenda colombiana (El Sombrerón de Antioquia) + reglas + mimic de la abuela → HECHA 10-dic: reglas_sombreron
  (para el 12-dic; el reloj de arriba nunca se mueve de las 3:00: regla 5 «si el reloj sigue en las tres, todavía no te has despertado»). Quedan sin usar: Bola de Fuego, Madremonte, bus fantasma G66.
- Piezas nuevas en flat.tsx (11-dic, «Las reglas de la cuenta»): Grabador (la cosa que graba: gris, altísima, ojos de lente con punto rojo de REC y celular con flash;
  `phone`, `grin`, `walk`, `dark` silueta, `tilt`), GrabaFace (primer plano para el susto: `scream`, `smile`, `tilt`, `flash`), PhoneShell (celular grande en pantalla; adentro va HTML de 816x1616),
  Feed (video del «Para ti» con una escena adentro: `mode` night/cam/plain, `live` EN VIVO, `rec`, `liked` + `likeT` corazón que salta, `cap`, `ago`, `prog`, `buzz`),
  Perfil (perfil de la cuenta @ya.te.vi: `upto`/`hi` reglas de la descripción, `five` regla 5 escondida, `followers`, `vids`, `dimTop` apaga el encabezado para zoom a la descripción,
  `pick` ventana «¿Nuevo dueño?» con `you`/`kid` dedos, `gone` «Esta cuenta no existe»), Fachada (edificio de ladrillo desde la calle con lluvia; tu ventana del 3er piso con `who` thing/you/none),
  CuartoCam (tu cuarto desde la esquina del techo: `thing` detrás del espaldar; `kids` cama vista desde arriba con `look`), Pasillo (pasillo del apartamento: `you` corre hacia la cámara, `thing` detrás; you=-1 sin nadie).
  Gloria acepta `scrubs` (uniforme de enfermera, sin rulos). Selfie y DarkAbove están en reglas_cuenta.tsx. Sonidos sintetizados nuevos en sfx.py: "notif" (video nuevo) y "rec" (la cámara empieza a grabar).
- Banco de historias: 14. Cuenta misteriosa de TikTok «que no maneja un humano» (Crampfire, viral fines de nov-2026) + videos de tu casa cada vez más cerca + reglas en la descripción + mimic
  → HECHA 11-dic: reglas_cuenta (para el 13-dic; la regla 5 «la cuenta se va cuando tenga un dueño nuevo»; tocas tu nombre para salvar a Tomás). Quedan sin usar: Bola de Fuego, Madremonte, bus fantasma G66.
- Buffer (15-dic): upload_asset con `url` YA FUNCIONA (devuelve id y `ready`); usa `assets: [{"video": {"id": "<id>"}}]`. El mismo id sirve para TikTok, Instagram y YouTube. Plan B si vuelve a fallar:
- Buffer (11-dic): upload_asset falla («requires additional permissions»). Para create_post pasa el video directo por URL: `assets: [{"video": {"url": "https://raw.githubusercontent.com/.../x.mp4"}}]` (funciona).
- Piezas nuevas en flat.tsx (12-dic, «Las reglas del cuarto escondido»): WallPaper (patrón de papel de colgadura verde con flores, id único), Pared (tu cuarto: grieta, clóset que se corre `closet`,
  puertica del tamaño de un niño con candado por tu lado `open`/`lock`/`eyes`, `cement` la tapan, `bulge`+`bx`/`by` cara que se infla en el papel, `rip`+`grab` papel roto con dedos larguísimos,
  `bed` espaldar con tu cabeza adelante, `plain` sin clóset ni puertica, `knock`), Grieta (la grieta de cerca con el ojo `eye`), Cuartico (el cuartico escondido: colchón, platos, dibujos de ti durmiendo,
  `others` dibujos de los inquilinos anteriores con años, `who` la cosa doblada al fondo, `you` + `hug` tú encerrado), InquiFace (el Inquilino: piel de papel de colgadura, ojos de hueco, boca que se rasga
  como papel `scream`, `smile`, `fold`), Ines (doña Inés, la dueña: moño canoso, gafas, pañolón, vela; `talk`, `smile` fría, `pray`), InesSheet (hoja de reglas: `upto`, `hi`, `back` regla 4, `five` regla 5 + firma).
  En reglas_pared.tsx: Cam (zoom que además SUBE el punto a la altura `to` para que los subtítulos no lo tapen), Down, Mirilla (ojo de pez con doña Inés), Tapia (desde adentro, el cemento sube), Letrero («SE ARRIENDA · BARATO»).
- Banco de historias: 15. «Encontré un cuarto escondido detrás de la pared» (puertas secretas detrás del clóset, 6,9 M+ vistas) + alguien vive en tus paredes + mimic de la mamá + reglas → HECHA 12-dic:
  reglas_pared (para el 14-dic; las reglas las escribió doña Inés, la dueña: regla 5 «él se calma cuando tiene un inquilino nuevo»). Quedan sin usar: Bola de Fuego, Madremonte, bus fantasma G66.

## 1g. MEZCLA DIARIA DE FORMATOS (desde 12-dic) — REEMPLAZA «una historia en 3 partes» y el formato fijo de reglas (1f queda solo como UNA opción más)
Diego (12-dic): «Siempre son las mismas historias de reglas… falta originalidad. Siempre tienes que estar innovando… pueden ser datos curiosos de miedo también
o preguntas que tengan gancho como cuántos humanos tienen que ser para ganarle a un gorila, cosas así que enganchen».
Cada día van 3 videos DISTINTOS e independientes (cada uno se entiende solo, 40–75 s), uno por franja:
1. **PREGUNTA GANCHO** (1.ª franja: 12:30 / fin de semana 11:00): «¿Cuántos…?», «¿Quién gana…?», «¿Qué pasaría si…?», «¿Cuánto sobrevivirías…?», «¿Qué es más peligroso…?».
   Busca qué debates/preguntas están virales esta semana en TikTok. Datos REALES verificados en la web (anota FUENTES en el guion; nunca inventes cifras).
   Visual explicador (kit `remo/src/info.tsx`, ejemplo `stories/gorila` + `remo/src/stories/gorila.tsx`): rondas, medidores, tarjetas de datos con barras,
   multitudes, comparaciones de tamaño, giro final y cierre que pide un número/opinión en comentarios. Sonido: PERFIL del tema (ver «SONIDO ACORDE AL CONTENIDO»). Sin sustos.
2. **DATOS DE MIEDO** (2.ª franja: 7:00 p. m.): «5 datos que no te van a dejar dormir», «cosas que pasan en tu cuerpo mientras duermes», «lugares donde no puedes entrar»,
   «sonidos inexplicables grabados», «animales que…». Solo datos REALES verificados (FUENTES en el guion). Cuenta regresiva 5→1 con el más fuerte al final,
   una ilustración/animación distinta por dato. Ambiente inquietante, sin screamer (o uno muy distinto a los ya usados).
3. **HISTORIA DE TERROR** (3.ª franja: 9:30 p. m.): UNA historia corta y completa (20–35 s, final cerrado con giro), cada día con un FORMATO NARRATIVO distinto
   (chat de WhatsApp, nota de voz, cámara de seguridad, diario/carta encontrada, llamada a las 3 a. m., leyenda colombiana contada por un abuelo, confesión,
   transmisión en vivo, anuncio de clasificados, POV, reglas — este último máximo 1 vez cada 2 semanas). Personajes, monstruo, escenario y paleta NUEVOS
   (dibújalos nuevos en flat.tsx o en un kit nuevo; NO reutilices la cara `Young` ni el abuelo-cosa). El susto, si hay, debe ser de un tipo nuevo
   (algo que aparece en el fondo sin avisar, un silencio y un detalle mal, un objeto que se mueve, una voz que no cuadra, un final con giro sin grito…).
- **CATALOGO.md** manda: léelo antes de escribir y agrega una fila por video al terminar. Si una idea choca con algo de los últimos 14 días, cámbiala.
- YouTube: un Short al día a las 9:45 p. m.: el video del día con mejor gancho (rota: pregunta / datos / historia).
- Textos del post: gancho + pregunta para comentar + 5 hashtags acordes (no siempre los mismos: #datoscuriosos #sabiasque #preguntas #terror #historiasdeterror…).

### Peleas y acción (desde 12-dic)
Para cualquier pelea, persecución o "X contra Y" usa `remo/src/fighters.tsx`, no los muñecos viejos de info.tsx:
`Human` (poses run/punch/grab/hang/fly/dizzy/limp/cheer/brace…) y `Gorilla` (idle/beat/swipe/slam/charge/roar/struggle/tired…),
`flight()` para gente que sale volando con giro, caída y rebote, y los efectos Burst («¡PAM!»), Smear (estela del manotazo),
Shock (onda al golpear el piso), Speed, Dust y Stars. Coreografía siempre con causa → impacto → reacción, sincronizada con la palabra del guion,
y dibujo por profundidad (componente Depth en stories/gorila.tsx). Ejemplo completo: stories/gorila.tsx.

### Kits nuevos (13-dic, para el 15-dic)
- `remo/src/space.tsx` (preguntas de supervivencia en el espacio): SpaceBg (estrellas, nebulosa, la Tierra `earth`), Station (escotilla `open`), Floater (el que flota sin traje:
  `swell` hinchazón, `face` shock/puff/exhale/boil/faint/calm/worried, `frost`), Clock (cronómetro grande), Stamp (sello ✓/✗), Thermos, Lungs (`inflate`, `crack`),
  Chamber (cámara de vacío de 1965: `leak`, `air`, `faint`, manómetro), Heart (`rate` se frena), Dog, Timeline (zonas 15 s / 90 s / 2 min), Label. Ejemplo: stories/espacio.tsx.
- `remo/src/deep.tsx` (datos del mar): Water (`depth` 0→1 se oscurece, rayos, nieve marina), Rank (#5…#1), Tag, Boat, SeaMap (`reveal`), Trench (fosa con regla en km,
  `everest`, `press`), GShark (tiburón de Groenlandia), GiantEye (`open`), Ball, Tentacles, Viewfinder (REC), BabySquid, Swarm (enjambre bioluminiscente `k`), NightSurface (`dawn`). Ejemplo: stories/oceano.tsx.
- `remo/src/pueblo.tsx` (historia de pueblo en diciembre): FAMILY (12 parientes), Pariente (sentado, canta con maracas/pandereta/plato; `sil` = su sombra; `scared`, `look`),
  Chair, Mecedora (`carmen`, `rock`), Sala (`light` bombillo/velitas, `out` velas apagadas), Shadows (sombras en la pared desde las velitas), Pesebre de musgo, Calle (pueblo de noche,
  `who` 1–2 siluetas que entran), LuciaFace (`proud/count/shock/happy/worried`, `wave`), CarmenFace (`look`), Retrato (foto con moño de luto), BigNum, HeadCount. `Focus` (en novena.tsx)
  centra el punto del zoom sin dejar bordes vacíos.
- Sonidos sintetizados nuevos en sfx.py: "burbujas" (saliva que hierve), "sonar", "maracas", "pandereta", "mecedora", "soplo" (velas que se apagan). (La música "cajita" quedó retirada el 13-dic: nada de música sintetizada.)
- Formato narrativo nuevo usado: «En este pueblo…» (#inthistown, trend de TikTok desde mediados de nov-2026): una costumbre extraña en la primera frase, tercera persona, sin lista de reglas.

### Kits nuevos (14-dic, para el 16-dic)
- `remo/src/fighters.tsx`: Hippo (`open` boca con colmillos, `head` levanta la cabeza, pose idle/charge) y Croc (`open`, pose idle/lunge/swim/flip, `rot`).
- `remo/src/rio.tsx`: River (sabana, `bank`), WaterFront (tapa lo que está en el agua), Splash, RioCol (río Magdalena al atardecer), HippoHead, DangerSign, Seesaw (balanza),
  VsMeter (medidor ¿quién gana? con nombres), NameTag. Ejemplo: stories/hipo_cocodrilo.tsx.
- `remo/src/micro.tsx` (datos del cuerpo): Bed, Valentina (`eyes`), Lens (lupa con contenido recortado), SkinTex (poros), DustMite, Demodex, Bacteria, BodyOutline, PoreCut. Ejemplo: stories/bichos_cara.tsx.
- `remo/src/cabina.tsx` (cámara de cabina en visión nocturna): Cabin (`door`, `girl`, `thing`, `lean`, `look`, `girlLook`, `bright`), Thing, Daniela, Hernando (`real` = colores reales),
  Hud (REC, hora, `rew`), clockAt, PhoneApp (app inventada «RUEDA»), Mirror. Ejemplo: stories/taxi_camara.tsx.
- Perfiles de sonido nuevos en engine/sonidos.py: `rio_pelea` (río con aves; bramido, salpicones), `taxi_noche` (lluvia en el pavimento + carros que pasan; puerta de carro, notificación, VHS),
  `cuarto_micro` (casa de noche + tono de cuarto; bip de microscopio y whoosh).
- Formato narrativo nuevo usado: «cámara de cabina + avistamiento escondido» (la cosa está desde el cuadro 0 y el final manda a volver al segundo 0).

### Kits nuevos (15-dic, para el 17-dic)
- `remo/src/hormigas.tsx`: Park (picnic, `blanket`), Ant (hormiga grande: `lift`, `eyes` ok/scared/push, `walk`), Mini y Carpet (alfombra de hormigas: `k` llegan, `up` patas arriba, `dy`),
  BetoLying / BetoHead (`mood` sleep/shock/happy/eat), BigN (número gigante con ✓/✗), Planet, Hill, Canyon (Chicamocha), Culona (`bite`). Ejemplo: stories/hormigas.tsx.
- `remo/src/zombis.tsx`: Wood (bosque de noche), SnailFace / SnailSide (ojos con saco que late, `eaten`), LeafPerch, BirdHead, Roach (`z` zombi), Wasp (`sting`, `fly`, `walk`), Burrow, Larva,
  Mouse (`calm`), CatFace (`pupil`, `open`, `spiral`), HeadBrain, Crowd47, FearBar. Ejemplo: stories/zombis_reales.tsx.
- `remo/src/adviento.tsx`: Calendar (24 puerticas: `open(n)`, `inside(n)`, `hot(n)`), RealBuilding (misma cuadrícula, `lit(n)`), Choco (`who`, `bite`, `eyes`, `wig`), Mariana (`mood`), Portero, Bubble,
  EmptyApt, Room17 (`seam`, `rip` la pared se abre), GiantFingers, GiantEye. `At` (en calendario.tsx) hace zoom a un punto exacto. Ejemplo: stories/calendario.tsx.
- Banner (info.tsx) acepta `fs` (tamaño de letra) para que los títulos largos queden en un renglón.
- Perfiles de sonido: `parque_hormigas`, `bosque_bichos`, `adviento_noche`. Efectos nuevos hechos en sfx.py: patitas, crujido, viscoso, avispa, raton, ronroneo, carton, carton_grande, mordida.
  Voz nueva en tts.py: "H" (niño gigante). Los subtítulos no muestran la ÚLTIMA línea del guion: si hace falta leerla, ponla con Tag/Banner.
- Formato narrativo nuevo usado: «calendario de adviento» puerta por puerta en primera persona (la puerta = el día en que se publica).
- En las corridas automáticas no se puede listar el repo GFXER/sfx-library con `gh api` (403); usa el catálogo que baja setup.sh y, si falta algo, hazlo en sfx.py.

### Kits nuevos (16-dic, para el 18-dic)
- `remo/src/trineo.tsx`: SkyRush (cielo a toda velocidad, `hot`), Reno (`gal` galope, `burn` en llamas, `eye`, `tint` silueta), Trineo (Papá Noel `mood`), Fire (llamas hacia atrás), Velocimetro, Colombia (mapa; `mp(lon,lat)` da el punto),
  Manada, NinoDios, Gift, SantaBust (`soot`). Ejemplo: stories/santa_renos.tsx.
- `remo/src/prohibido.tsx`: Vibora, ViboraAtaca (boca de frente), Letrero (`l1`/`l2`), Selva, Maleza, IslaMar, Suelo (`k` víboras), Veneno, Sentinel, Flecha, Playa (`steps` huellas), Sotano (`man`), Radiacion, Reloj, Trebol, PuertaAcero, Corte, Puertas.
  Ejemplo: stories/prohibidos.tsx. A los pueblos indígenas reales NO se les dibuja como monstruos: se muestra el lugar, no la gente.
- `remo/src/ruta.tsx`: Camino (carretera que avanza: `d`, `paved`, `fog`, `high`), Tablero (timón y manos), Retrovisor, Gps (`mode` guia/trocha/llego/casa, `talk`, `pax`), Alvaro, Sombrero, Tumba, Cementerio (`k` luz), Copiloto (`belt`, `man`, `turn`).
  Ejemplo: stories/gps_papa.tsx.
- Perfiles de sonido: `trineo_navidad`, `lugar_prohibido`, `trocha_noche`. Efectos nuevos en sfx.py: llamas, llamas_corta, galope, zumba, geiger, geiger_largo, flecha, motor_trocha, motor_largo, gps_ding, gps_fin, freno, perilla, cinturon.
- En CUES `"r:caballo#1.5"` usa solo los primeros 1,5 s de una grabación larga (caballo, latido, cohete, abucheo, burbujas… duran 8–30 s: siempre recórtalas).
- Voces nuevas en tts.py: "Q" (papá por el parlante del GPS) y "S" (el mismo, sentado al lado, sin filtro). `NIVELAR = {"Q": 0.25}` en el guion empareja el volumen de las voces con filtro.
- `capY` del Meta ahora también acepta una función de `t` (mover los subtítulos según la escena).
- Formato narrativo nuevo usado: «viaje contado por el GPS» (la voz cambia de lugar al final).
- Ideas para los próximos días (verificar antes): datos de miedo de Navidad para el 22–23-dic (gato gigante de Islandia que se come al que no estrena, árbol seco que se prende en menos de un minuto, la noche del 24 como pico de infartos en un estudio sueco).

### Kits nuevos (17-dic, para el 19-dic)
- `remo/src/hueco.tsx`: Tunel (tubo de roca en perspectiva, `heat` 0→1, `v`), Caedor (Wilson: `pose` fall/stand/hang, `mood` scream/hot/calm/puff), Gotas, Termo, Bogota (Monserrate, articulado, hueco en la calle),
  Globo (la Tierra cortada, `k` -1…1 por dónde va), MarJava, Chorro (salida del agua), Trancon (carros de espaldas, `pito`). Ejemplo: stories/hueco_tierra.tsx.
- `remo/src/sonido.tsx` (afiche impreso): Papel (`inv` crema/rojo/tinta), Ondas, Barras (ecualizador), Calavera (silbato, `blow`), Volumen, Mar (`loud`, `sil`), Hielo (`k`), Cabezas (100, 2 despiertas), Desvelado,
  Entierro (`glow`), Cerebro, Oreja. Cartel y Num están en stories/sonidos_miedo.tsx.
- `remo/src/album.tsx`: Sala1 (misma sala, `era` 98/106/115/126, `who` win/door/back/none, `n` conteo), Senor (`look`, `down`, `cam`, `grin`), Cara/Pariente (familia con edades), Foto (papel con fecha), Celular, Circulo (marcador),
  Bola (reflejo), Espalda. `Zoom` (en foto_familiar.tsx) lleva un punto de la foto al centro; el svg necesita `overflow: 'visible'` para que no salgan franjas negras.
- Perfiles de sonido: `caida_tierra`, `sonidos_raros`, `album_noche`. Efectos nuevos en sfx.py: caida_larga, caida_corta, magma, claxon, trancon, bloop_mar, hielo, zumbido, zumbido_fin, silbato, silbato_corto, hoja_album, flash_carga, flash_pum, marcador.
- Tonos finos (flash_carga) y graves largos (bloop_mar) salen más duros de lo que parece: mide el RMS del tramo contra la voz y déjalos a ±3 dB.
- Formato narrativo nuevo usado: «álbum de fotos» (misma escena, distintos años; el espectador busca al intruso).
- Los datos con participación (oír, contar, buscar, adivinar) antes que la lista pasiva: océano fue el corto que menos retuvo (≈24 %).
- Ideas para los próximos días: el muñeco de año viejo que respira (28–31-dic), el amigo secreto cuyo último regalo eres tú, datos de miedo de Navidad (22–23-dic, ver arriba).

### Kits nuevos (18-dic, para el 20-dic)
- `remo/src/salto.tsx`: `brinco(t)` (altura 0–1) y `golpe(t)` (sacudida al caer): TODOS los saltos caen juntos en 0,36 s + 0,72 s·k, así el sonido de cada caída sale de una lista (`_caidas` en stories/saltos_temblor/guion.py).
  Piezas: Rayos, Nubia, Chancla, Grietas, Mini y Masa (filas de gente; `back` de espaldas), Tarima, Sismografo (`amp(t)`), PerroDormido, MapaSalta (Colombia con cara y piernas), Tinto, Mundo, Regla (escala 0–8),
  Edificios (`sh` se mecen, `alarm` gente en las ventanas, `nums` números 1–5), Hincha (`bombo`), Vecino (en piyama), Globito.
- `remo/src/prueba.tsx`: Negativo + Punto + Claro (POSTIMAGEN: 10 s quietos y después pantalla gris clara; se dibuja con los colores al revés; para ver el resultado: `convert cuadro.png -negate`), Cuenta, Ciego (punto ciego: ojo DERECHO,
  cruz a la izquierda y objeto a la derecha, separados 840 px ≈ 20 cm de distancia en celular; arriba de y=800 para que los botones de TikTok no lo tapen), Pasos, OjoCorte, Bano (`m` deforma la cara), Cincuenta.
  En estas pruebas: viñeta 0, grano 0, nada se mueve cerca del punto y sin subtítulos mientras se mira fijo.
- `remo/src/carta.tsx`: Crayon (filtro que vuelve crayola cualquier dibujo: tiembla a 6 cuadros por segundo y deja grano de cera), Hoja, Letra (Gochi Hand, la instala setup.sh; `k` la va escribiendo), Ray (relleno a rayones), Mateo, Abril, Mama,
  Cama, Cuarto, Nube, Noche, CaraMateo, Punteado, ManoLarga, Arriba (cuarto real desde el techo; `look`, `cr`), Colgando.
- kit.tsx: `noCut: true` en el Meta quita el parpadeo negro de 0,12 s entre escenas (necesario si dos escenas seguidas son la misma imagen quieta).
- Subtítulos: `capY` 1440–1480 (antes 1590) para que no los tape el texto del post en TikTok.
- Perfiles de sonido: `multitud_salta`, `prueba_ojos`, `carta_nino`. Efectos nuevos en sfx.py: salto_masa, salto_lejos, bombo, temblor, taza, aguja, crayon, crayon_corto, crayon_cae, viga, viga_corta, aliento.
- Formato narrativo nuevo usado: «carta en crayola» (la posdata cambia quién escribe y desde dónde).
- Ideas para los próximos días: datos de Navidad (22–23-dic, ver arriba) pero con algo que HACER, no en lista; el amigo secreto cuyo último regalo eres tú (23–24-dic); el muñeco de año viejo que respira (28–31-dic); pregunta con número: ¿cuántas luces
  de Navidad se necesitan para verse desde el espacio? (la NASA midió ciudades 20–50 % más brillantes en diciembre; verificar).

### Kits nuevos (19-dic, para el 21-dic)
- `remo/src/mosquitos.tsx`: Zancudo (origen = punta del pico; `fill` barriga que se llena de sangre, `fly`, `crown`), Jairo (cara de frente, `pale` se queda sin sangre), Nube (enjambre: `n`, `k`, `hole` deja libre el centro), Cuchara, Bolsa, Gotas,
  Cuerpo (silueta de vidrio con el nivel `p` 1→0: sirve para cualquier «cuánto de tu cuerpo…»), Tundra, Trono (animal sobre el mundo), Brazo (`slap`), RelojDos, Num (número gigante). Ejemplo: stories/mosquitos.tsx.
- `remo/src/juego.tsx`: Maquina (el Mentirómetro: televisor de concurso con ojos, `needle` -1 verdad … 1 mentira, `hot` botones encendidos; los hijos se dibujan en la pantalla de 940×900), Pollo (Mike), Granja, Gotero, Calendario, Pez, BocaPez, Bicho, Mar2,
  Bovedas, Vitrina, Mano, Pueblo. Ejemplo: stories/dato_falso.tsx. La Maquina se puede volver a usar cada 2–3 semanas con otros 3 datos (no antes) y cambiando el giro.
- `remo/src/pasatiempo.tsx`: Pagina (hoja con dos dibujos de 1000×560), Sala (`time`, `door`, `yo`, `man`, `feet`), Lapiz (círculo rojo con número), Nota (letra a mano), Flecha, YoSale; y la casa real: RelojReal, PuertaReal (`turn`), CortinaReal (`k`).
  `Z` (en diferencias.tsx) lleva cualquier punto de la hoja al centro con zoom. Ejemplo: stories/diferencias.tsx.
- Perfiles de sonido: `noche_mosquitos`, `concurso_mentira`, `sala_juego`. Efectos nuevos en sfx.py: mosco, mosco_cerca, mosco_corto, enjambre, enjambre_largo, chupa, goteo, contador, correteo (_corto/_largo), losa, cortina.
- `r:caida_bajo` en un hueco sin voz sale más duro que el narrador: úsalo a 0,25–0,35.
- Formato narrativo nuevo usado: «pasatiempo de revista» (encuentra las diferencias, con una quinta escondida que se pregunta en el texto del post).
- Ideas para los próximos días: datos de Navidad con algo que HACER (22–23-dic), el amigo secreto cuyo último regalo eres tú (23–24-dic), el muñeco de año viejo que respira (28–31-dic), ¿cuántas luces de Navidad se necesitan para verse desde el espacio? (verificar).

### Kits nuevos (20-dic, para el 22-dic)
- `remo/src/globos.tsx`: Cielo (`a`/`b` colores), Nubes (`v` velocidad: suben o bajan), Globo, Racimo (`n` globos con cuerdas a un punto; `k` cuántos han salido, `pops(i)` cuáles revientan), Penol (Guatapé desde arriba), Kelly (`pose` hang/stand, `mood`), Moneda, Arroz, Bascula,
  Casita, Silla (silueta), Altimetro, Gps, MarTarde, Gavilan (`peck`), Num. Ejemplo: stories/globos.tsx. Los POPS del guion usan la misma fórmula `rnd` que el .tsx para que cada globo suene cuando revienta.
- `remo/src/corazon.tsx` (cartulina recortada, sin contornos): P (pieza con sombra corrida), Fondo (capas con hueco; `cols` de 5 colores), Corazon (`b` = latido), `lat(t, bpm)` (latido doble; el sonido va con la misma fórmula en el guion: L72 / L96), Vera (dos dedos en el cuello), Chispa, Caja, Dormida, Extrano, Onda,
  RelojNoche, Hojita, Cuenta (aro de n segundos). Ejemplo: stories/tu_corazon.tsx. Cuando el que mira tiene que contar algo de su cuerpo, la pantalla y el sonido se quedan quietos.
- `remo/src/nota.tsx` (la onda del audio es el escenario): Onda (`h(i)` altura de cada barra, `pos` por dónde va), Anda (caminante de perfil nico/pau, `run`, `quieto`, `voltea`), Alto (del ancho de una barra), Encab (nombre, nota, tiempo; va FUERA de Cam para que el zoom no lo corte), Burbuja, PauCara (`mood` juego/risa/llanto), CuartoNico, Pantalla.
  Ejemplo: stories/aguinaldo.tsx.
- Voces nuevas en tts.py: "E" (nota de voz grabada en la calle) y "F" (la misma, pegada al micrófono). Perfiles: `cielo_globos`, `pulso_papel`, `nota_de_voz`. Efectos nuevos en sfx.py: globo_roce (1), globo_pum, helio, moneda (1), arroz, chispa, papel_capa, pasos_grava, pasos_corre, pasos_huye, pasos_lentos, grabando.
- Formato narrativo nuevo usado: «notas de voz» (el juego real de los aguinaldos «hablar y no contestar»; la última línea no lleva subtítulo, va en letra grande).
- Ideas para los próximos días: el amigo secreto cuyo último regalo eres tú (23–24-dic), Nochebuena (24-dic), el muñeco de año viejo que respira (28–31-dic), ¿cuántas luces de Navidad se necesitan para verse desde el espacio? (verificar), ¿cuántas uvas…? (31-dic).

### Kits nuevos (21-dic, para el 23-dic)
- `remo/src/desvelo.tsx`: Cuarto (noche azul petróleo, lámpara), Yeison (`sleepy` 0→1: ojos rojos y párpados que caen), Reloj (HORAS DESPIERTO), Copita, Periodico (foto en medio tono), Taco (calendario), Rata (plataformita sobre agua), Viejo, Resta, Zzz. Ejemplo: stories/sin_dormir.tsx
  (el microsueño apaga la pantalla 0,6 s con SILENCE en el guion: el que mira lo «siente»).
- `remo/src/sombras.tsx` (TEATRO DE SOMBRAS): pantalla de papel con luz de vela + marco de madera y cortinas, siluetas negras recortadas, tintes por escena, números de papel; gato gigante, Mari Lwyd, cantores, Frau Perchta, muñeco de trapo, casas con ventanas. Ejemplo: stories/monstruos_navidad.tsx.
- `remo/src/ojos.tsx` («el video del trend»): marco de video vertical inventado (barra de progreso, usuario, corazón), Luciana con ojos controlables (mirada, párpados, cejas, presets help/cute/annoyed/stare), cuarto oliva con lucecitas, aro de luz, cocina, chat con foto. Ejemplo: stories/trend_ojos.tsx.
- Perfiles: `desvelo_noche`, `teatro_sombras`, `trend_cuarto`. Efectos nuevos en sfx.py: copa, hojas, chillido, mandibula, toc_toc, escoba, paja, piedritas, ronroneo_grande, zarpazo, costura, tijera, tic_ojo, sube_video, vibra, tecleo.
- Formato narrativo nuevo usado: «el video del trend» (montar la historia sobre el trend de la semana: el que mira participa leyendo los ojos).
- Producción en paralelo: se puede hacer cada video en una copia aislada (/home/claude/w/<slug> con node_modules enlazado y public con cp -al) y juntar al final (bloques delimitados en sfx.py).
- YouTube: confirmado que el canal solo acepta un Short cada dos noches (falla día de por medio con «daily posting limit»).
- Ideas para los próximos días: el amigo secreto cuyo último regalo eres tú (24-dic), Nochebuena, el muñeco de año viejo que respira (28–31-dic), ¿cuántas uvas…? (31-dic).

### Kits nuevos (22-dic, para el 24-dic)
- `remo/src/bengala.tsx`: Barrio (noche de diciembre con alumbrados que titilan, pólvora lejana `boom`, `dim`), Chispa (luz de bengala con chispas; `k`), Simon (`glow`, `mouth`, `look`), ManoChispa, Termometro (0–1.200 °C: `v`, `marks`, `burst`; `TY(v)`), Grados, Olla (`boil`), Horno (`glow`), Lata (`melt`, `fire`),
  Mapa (Colombia con `n` puntos y `kids`; `mq(lon,lat)`), Miron (`lit`, `kid`, `hat`). Ejemplo: stories/bengala.tsx. La escalera de comparaciones con termómetro sirve para cualquier «¿a cuántos grados…?».
- `remo/src/chiquitos.tsx` (CUADERNO DE NATURALISTA): Papel (`night`), Sello, Nombre, Rama, Oruga (`crawl`, `bristle`), Dedo, Lupa, Tubo (sangre que no cuaja), Cronometro, Hoja, Lluvia, Rana (`throat`, `glow`, `blink`), Regla, Hombres (`off(i)`), Arana (`walk`, `rot`), Brazo (`patch`), Pared, Cuadro (`lift`, `legs`, `twitch`). Ejemplo: stories/no_toques.tsx.
- `remo/src/chat.tsx` (app de chat INVENTADA, sin marca): Chat (mensajes anclados en y=1400, Header con «escribiendo…»; tipos `in`, `me`, `sys`, `photo` con `cap`/`capK`, `typing`), GiftIcon, MamaAvatar, NoneAvatar, FotoEspalda (`dedos`, `luz`), FotoDormida (`mano`), Dedos (`curl`), Polaroid, Puerta, Bombon, Nota (Gochi que se escribe sola), Llavero.
  En el render no hay fuente de emoji: los íconos se dibujan en SVG. Ejemplo: stories/amigo_secreto.tsx.
- Perfiles: `polvora_noche`, `bichos_chiquitos` (capa `amb:selva` solo en oruga y rana), `chat_nochebuena`. Efectos nuevos en sfx.py: bengala, prende, hervor, horno, lata, termo_sube, vidrio, patitas_arana (_corta/_larga), croar, gotitas, roce_cuadro, pelitos, sello, pluma, llaves, envia.
- Formato narrativo nuevo usado: «chat de grupo familiar» (el susto es una foto tomada desde donde está el que mira; cuadro 0 = final). Formato de datos nuevo: el #1 «puede estar en tu casa» con el cuadro 0 escondido en el cuarto del que mira.
- Producción en paralelo con 3 copias aisladas (/home/claude/w/<slug>, node_modules enlazado, public con cp -al, `flock /home/claude/w/render.lock` para renderizar de a uno) y merge al final: los bloques de sfx.py y los perfiles se copian del archivo de cada copia, no con git apply (choca).
- Ideas para los próximos días: el muñeco de año viejo que respira (28–31-dic), ¿cuántas uvas…? (31-dic), ¿cuánta pólvora…? NO repetir (ya está la chispita).

### Kits nuevos (23-dic, para el 25-dic)
- `remo/src/cuello.tsx`: Sala (sala del 25-dic lima-limón con estrellitas berenjena, ventana con sol, guirnalda, arbolito, sofá celeste, alfombra tomate; `wide`, `dim`), Kevin (de perfil y sentado; `a` = grados de la cabeza 0–60: el cuello pivota y la espalda se encorva; `mood` calm/ugh/happy, `glow` luz del celular),
  `nuca(x,y,s,a)` (punto de la nuca), Tomasito (primito de 8 años sentado en la nuca; `arms`, `rot`), Dial (báscula de aguja «PESO EN TU CUELLO» 0–30 kg), Arco (transportador), Flecha (`v` en kg), Reloj (horas al día), Pariente (`hair` bun/cap/bald/long), `KG(a)` (grados → kilos, Hansraj 2014). Ejemplo: stories/cabeza_celular.tsx.
- `remo/src/pausa.tsx` (FICHAS DE OFICINA DE EMPLEO RETRO): Escritorio, Ficha (`kind` 0 plato / 1 casco / 2 libreta), Baraja (una carta cada 1/`rate` s; la que queda quieta es «la que te salió»), Comedor + Mesa, Plato (`skull`), Probadora (`lift`, `chew`, `gulp`, `fear`), Drenaje (`level`, `dark`), Buzo (`reach`, `beam`), ManoTurbia, Burbujas,
  Granja (`pan`), Lona, Moscas, Cerca, Investigadora (`write`), Formulario (`name`, `stamp`), Pila (`n`). Ejemplo: stories/trabajos_pausa.tsx. En MUSIC la primera entrada siempre arranca en 0 s: si la primera capa no va desde el principio, pon primero `("<escena1>", None)`.
- `remo/src/emisora.tsx` (casa de pueblo de tierra caliente antes del amanecer: añil, terracota, luz yema): Cocina (`door`, `slip` pantuflas en el umbral, `ring` teléfono, `tune`, `amp`), Radio (rejilla que late con `amp`, dial 88.7 con `tune`; RadioDefs), Cabina (emisora con AL AIRE, banderín «ECOS DEL VALLE 88.7 FM», LÍNEA 1; `fader`, `lean`, `dark`),
  Mama (`shock`, `drop`), Taza y Astillas (`k`), Esteban (`look`, `mouth`, `glow`, `fear`), Pasillo (puerta verde de tablas con palma bendita: `open`, `slip`, `step`), Pantuflas, Telefono (`ring`), Gafas (con camándula). `ampAt` (en emisora_abuela.tsx) hace latir la rejilla solo con las voces del radio. Ejemplo: stories/emisora_abuela.tsx.
- Perfiles: `sala_navidad`, `oficina_empleo`, `emisora_madrugada`. Efectos nuevos en sfx.py: bascula, pesa, pesa_fuerte, crujido_cuello, barajar (_largo/_medio/_corto), carta_cae, tenedor, trago, casco, moscas (_larga), dial, radio_cola (_larga), taza_cae, pantuflas, timbre_fijo / timbre_uno / timbre_tres.
- Voces nuevas en tts.py: «C» (abuela por teléfono al aire), «D» (locutor de emisora, radio AM), «O» (tu propia voz saliendo por el radio). `NIVELAR = {"C": 0.2, "D": 0.19, "O": 0.19, "Y": 0.17}`.
- Formatos nuevos usados: datos «pausa el video» (las cartas barajan desde el cuadro 0 y el final vuelve a barajar para que el que mira pause otra vez) e historia «llamada a la emisora del pueblo» (el susto es una voz que no cuadra).
- La voz de Kokoro cambia un poco en cada corrida: después de poner los @ en CUES, remezcla solo con `python3 engine/sfx.py stories/<slug> 1` (no vuelvas a correr remo_audio.sh) para que los tiempos no se muevan.
- Ideas para los próximos días: el muñeco de año viejo que respira (28–31-dic), ¿cuántas uvas…? (31-dic).

### Kits nuevos (24-dic, para el 26-dic)
- `remo/src/recalentado.tsx`: Comedor (`night`, `fridge` luz de la nevera, `sky` noche/alba/dia, `table`, `win`), Lechona (`bite`), Tamal, Natilla, Bunuelos, Bacteria (`split` se parte en dos, `dead`, `mood`), Swarm (enjambre en una elipse: `n`, `t0`/`dur`, `dead`),
  Contador (`fmt` con puntos de miles, `hot`), Reloj (`h` hora decimal, `arc`), Fercho (`mood` calm/hungry/shock/ugh, `fork`, `plate`, `look`), Micro (`on`; hijos recortados en la ventana), Plato (`spin`), Nube (veneno, `k`), Sol (con termómetro 32 °C), Palmera, Nevera (`open`).
  Ejemplo: stories/recalentado.tsx (Titulo de hasta 3 renglones, Mesa, Cero = cuadro 0 que vuelve al final). La escalera «reloj + contador que se duplica» sirve para cualquier «¿cuánto tiempo…?».
- `remo/src/unboxing.tsx` (UNBOXING DE MIEDO, vista cenital): Defs (patrones de papel), Piso, Caja (`n`, `paper` mid/kraft, `open` tapa hacia la cámara, `glow`, contenido como hijos), Manos (`k`, `out`), Pila (CR2032 `hot` + Vapor), Bolitas, Vaso (`water`, `g` ×100), Torso, Barriga (`g`),
  Intestino (`k` imanes que se buscan, `hole`), Iman, Cuello (esófago, `hot`), Crono (0:00→2:00), Juguete, Adorno y Control (con TapaPila resaltada), Arbol (a ras del piso). Ejemplo: stories/regalos_peligro.tsx.
- `remo/src/anoviejo.tsx` (CLASIFICADOS del periódico inventado «LA CAMPANA»): Pagina (`year`, `who` julio/ofelia/marcela, `k` esfero azul que encierra, `hands`, `tremble`; AVISO_XY para el zoom), Esquina (`dusk`, `who`, `left` lo que quedó en la silla, `ash`, `others`, `b`, `mx`/`ms`),
  Muneco (`clothes` marcela/julio/ofelia, `b` pecho que respira, `tag`, `gray`), Pecho (primer plano del pecho con aserrín), Marcela (`mood`, `shiver`, `look`), Cuarto (armario con el gancho vacío), `breath(t, t0, per)`. Ejemplo: stories/ano_viejo.tsx (Recorte, Hook).
- Perfiles: `cocina_recalentado`, `regalos_abiertos` (los dos en SUAVE) y `esquina_ano_viejo`. Efectos nuevos en sfx.py: plip (_muchos, _largo), reloj_avanza (_largo), micro_hum (_largo), micro_ding, nevera, ventilador, papel_rasga (_largo), gluglu, squish (_largo), clac, siseo_pila (_largo), bip_juguete,
  periodico, esfero (_corto), silla_cruje, aserrin (_corto), respira_relleno, respira_uno.
- engine/tts.py ya usa temporales con el número de proceso (/tmp/_l_<pid>.wav): antes, dos copias generando voz a la vez se pisaban («Format not recognised»).
- Formatos nuevos usados: datos «unboxing de miedo» (cada dato sale de una caja de regalo) e historia «avisos clasificados del periódico del pueblo» (el mismo aviso cada año; el susto es un objeto que respira).
- Ideas para los próximos días: ¿cuántas uvas…? (31-dic), pólvora y quemados NO repetir; el muñeco de año viejo YA se usó (26-dic).

### Kits nuevos (25-dic, para el 27-dic)
- `remo/src/abejas.tsx`: panal ámbar de fondo, abeja (cejas bravas, alas), enjambre, Duván (turista de safari), siluetas que se llenan de puntos rojos con contador de picaduras, sabana ocre de 1962 con acacias, río con el hombre del récord y su perro (cocodrilo solo ojos y crestas), camino con regla 0–400 m. Ejemplo: stories/abejas.tsx.
- `remo/src/pizarra.tsx` (PIZARRA DE COLEGIO): tablero verde con marco de madera, tiza con textura que se dibuja sola, borrador que barre, sellos ¡MITO!/¡VERDAD!, cuenta 3-2-1 de ~1 s, ataúd con el muerto de tiza, 14 siluetas, corazón de tiza con línea de pulso. Ejemplo: stories/verdad_mito.tsx. Sirve para cualquier «¿verdad o mito?» (reusar cada 2–3 semanas con otros datos).
- `remo/src/resenas.tsx`: finca de tierra caliente de noche con piscina turquesa (cáusticas), kiosko con farol, la cosa que nada (sombra larguísima bajo el agua), app inventada VERANEO con tarjetas de reseña y estrellas, manos que hacen scroll, gotas que caen SOBRE la pantalla (lentes que agrandan el texto). Ejemplo: stories/resenas_finca.tsx.
- Perfiles: `enjambre_abejas` (SUAVE), `salon_tiza` (SUAVE), `finca_piscina`. Efectos nuevos en sfx.py: abeja, abeja_corta, abejas_nube, abejas_larga, picadura, picaduras, glub; tiza, tiza_corta, tiza_larga, tiza_golpe, tiza_sello, borrador, tic_cuenta, tiza_puntos, latido_uno; agua_piscina, scroll_app, gota_vidrio, gotas_vidrio.
- Formatos nuevos usados: datos «¿verdad o mito?» en pizarra (1 s para contestar cada uno) e historia «reseñas de la app de alquiler» (una reseña por año, la última con tu nombre y fecha futura).
- Ideas para los próximos días: ¿cuántas uvas…? (31-dic); el muñeco de año viejo YA se usó (26-dic), pólvora/quemados YA (24-dic); finca de fin de año YA (27-dic).

### Kits nuevos (26-dic, para el 28-dic)
- `remo/src/stories/sol_apagado.tsx`: Espacio (panel de arriba: Sol encendido/apagado, banda de la última luz que viaja `p`, cronómetro `sec` o `txt`, Tierra que se congela `ice`, Luna `moonOff`, «?» `q`), Sala (sala de tarde con ventana, techos sin país, matera, rayo de sol en el piso con la sombra; `dk` noche, `moon`, `frost`), Nora (`look`, `shock`, `cold`), termómetro.
  La PANTALLA PARTIDA «lo que pasa / lo que ves» sirve para cualquier pregunta de «¿cuánto tardas en notarlo?».
- `remo/src/stories/boton_rojo.tsx`: Pantalla (monitor de fósforo verde con trayectorias de misiles `n`/`k` y alerta), Boton (botón rojo con tapa; `press`, `finger`), Cuenta (3-2-1 visible desde el cuadro 0), Norte (costa, radar y cohete en arco), Maletin (`open`), Aurora, Sub (submarino con cargas que revientan `exp`), Votos (sellos SÍ/SÍ/NO a contraluz), Bunker83, Comparar (5 contra cientos), Reflejo (Sol en las nubes desde el satélite).
- `remo/src/stories/reloj_pasos.tsx`: Reloj (`mode` meta/pasos/corazon, `strap` flat/loop con radio `r`, `vib`), Dedos (dedos grises larguísimos `k`), Mesita (`lamp`, `morning`, `drawer`, `key2`), Ivan (dormido de lado), Plano (apartamento desde arriba con huellas que dan vueltas a la cama `k`).
- kit.tsx: `lastCap: true` en el Meta muestra también los subtítulos de la ÚLTIMA línea (antes nunca salían). engine/tts.py: `VEL = 1.1` en el guion acelera al narrador para quedar en 20–35 s.
- Perfiles: `sol_apagado` (SUAVE), `boton_rojo` (SUAVE), `reloj_noche`.
- Formatos nuevos usados: pregunta en pantalla partida, datos «tú tienes el botón» (decides en 3 s y el #1 es la pantalla del principio) e historia «notificaciones del reloj inteligente».
- Ideas para los próximos días: ¿cuántas uvas…? (31-dic); doomsday sigue sirviendo (Apophis el viernes 13 de abril de 2029 a 31.860 km, más cerca que los satélites —USGS—; la bóveda de semillas de Svalbard; el pez remo).

## 1h. PRODUCCIÓN 3D CABEZAS REDONDAS (desde 26-dic — estilo definitivo)
Cada historia nueva reutiliza estas piezas; no se empieza de cero:
- `remo/src/redondos/historia.ts` (`HistoriaBase`: tomas, actores, cámara) y `stories/<slug>` con `storyboard.md`, `guion.py`, `sonido.py`. Ejemplo completo: `hombre_avion`.
- `engine/sonido_base.py`: música, efectos y mezcla (la voz queda unos 18 dB por encima del fondo).
- Escenarios: un archivo `engine/blender/sets_<tema>.py` por historia, con la luz horneada (`python3 engine/blender/sets_avion.py todos 160`). Los `sets3d/` no se suben: se regeneran.
- Render: `engine/remo_obrero.sh <slug> 1 adelante` y `… atras` a la vez (~110 s por tramo de 60 cuadros). 60 s de video ≈ 30 min con los dos.
- Antes del render final: hojas de contacto de TODAS las tomas. Revisar pupilas muy de lado (el ojo queda blanco), reflejos en gafas, ropa que atraviesan las piernas al caminar.
- Verificar fechas y cifras del guion ANTES de pedir aprobación, restando las fechas exactas.
- Escenarios con varios objetos en el mismo origen (barcos, submarino): `s.despl = {grupo: (dx, dy, dz)}` en el set, o se manchan de negro al hornear.
- Focos en movimiento sobre un escenario: `M.faro(i, desde, hacia, color, fuerza, apertura)`; la SEGUNDA capa del set tiene que ser la oclusión (`cielo('ao', 1)`). Niebla submarina: `M.niebla(color, densidad)`.
- Los subtítulos ocupan la franja y ≈ 72–80 % del cuadro: caras, nombres y objetos clave van por encima del 68 %.
- Letras pegadas a un casco: `bordePopa()` en `cosas_barco.ts` (misma fórmula del casco que `sets_titanic.py`).
- Efectos: la lista completa de nombres se saca clonando `GFXER/sfx-library` sin archivos (`git clone --filter=blob:none --no-checkout` + `git ls-tree`).
