# «3 cosas que vinieron en los regalos de ayer» — DATOS DE MIEDO (1g, 2.ª franja 7:00 p. m. + YouTube 9:45 p. m.), para el sábado 26-dic.
# Formato NUEVO en la cuenta: «UNBOXING de miedo» — cada dato sale de una caja de regalo que se abre (vista cenital sobre el papel de regalo roto del 25).
# Por qué: los datos suben cuando terminan en TU casa y tienen algo que HACER (no toques 24-dic, uno es mentira 46 %); los de quedarse quieto (corazón 26 %, pruebas 29 %) son los peores.
# Aquí no hay espera: cada caja se abre al ritmo de la voz y el final manda a mirar debajo del árbol. El más fuerte (la pila de botón) de último.
# Sin screamer. Datos reales (FUENTES abajo).
STYLE = "3d"
PERFIL = "regalos_abiertos"
SNR_VOZ = 15
TITLE = ("3 cosas que vinieron en los regalos de ayer", "")
PARTS = {
1: [
 ("g01", "N", "Uno de estos regalos quema por dentro en dos horas… y seguro está en tu casa.", 0.35),
 ("g02", "N", "El tres parece un dulce: bolitas de hidrogel. Con agua crecen cien veces… y en la barriga de un niño, también.", 0.35),
 ("g03", "N", "El dos: imanes chiquiticos. Si un niño se traga dos, se buscan a través del intestino… y lo rompen.", 0.35),
 ("g04", "N", "Y el uno, el que casi todos tienen: la pila de botón. Atascada en la garganta, en dos horas ya quema.", 0.35),
 ("g05", "N", "Está en las luces del árbol, en los juguetes que suenan y en el control de la tele.", 0.3),
 ("g06", "N", "Ahora mira debajo de tu árbol… y cuenta cuántas pilas ves.", 1.3),
]}
KEY = {"regalos", "ayer", "quemar", "dentro", "dos", "horas", "tres", "bolitas", "hidrogel", "agua", "cien", "veces", "barriga",
       "imanes", "chiquitos", "intestino", "rompen", "uno", "pila", "botón", "garganta", "quema", "juguetes", "luces", "adornos", "navidad", "controles",
       "casa", "árbol"}
ENDCARD = {1: ("¿CUÁL HAY EN TU CASA?", "", "", "")}
# Los @ siguen a remo/src/stories/regalos_peligro.tsx (lo que se VE). Acciones y su segundo:
# 0,0 cuadro 0: la pila al rojo vivo echando vapor en la caja #1 (siseo; entrada del perfil: swipe) · 2,77 la cámara se aleja y se ven las tres cajas
# 4,27 llegan las manos a la caja #3 · 4,66–5,37 rasgan el papel y levantan la tapa · 5,42 las bolitas · 6,48 corte al vaso: cae el agua (gluglú) · 7,05 las bolitas crecen · 7,41 ×100
# 7,95 corte a la barriga: crecen adentro · 9,59 manos a la caja #2 · 9,98–10,69 papel y tapa · 10,73 los imanes · 11,66 corte a las asas del intestino: los imanes se buscan
# 13,09 ¡CLAC! se pegan a través de las paredes (sacudón) · 14,78 aparece el huequito · 15,51 zoom a la pila (siseo) · 16,71 letrero · 17,55 corte al perfil del cuello
# 18,92–20,2 el cronómetro corre 0:00 → 2:00 y la pila se pone al rojo (latido, siseo, impacto grave muy bajo al final) · 20,75 letrero · 21,22 robotico con luces (bips)
# 22,31 adorno · 23,39 control · 24,3 las tres cajas abiertas: ¿cuál hay en tu casa? · 26,35 debajo del árbol · 27,70 vuelve el cuadro 0 (siseo)
CUES = {
 "g01": [("+0.00", "siseo_largo", 0.5), ("+2.42", "r:swoosh", 0.3)],
 "g02": [("+0.00", "r:swipe", 0.25), ("+0.04", "papel_rasga", 0.8), ("+0.40", "carton", 0.55), ("+0.80", "r:pop", 0.35), ("+1.86", "r:swoosh", 0.25),
         ("+1.88", "gluglu", 0.7), ("+2.43", "squish_largo", 0.6), ("+2.79", "r:pop", 0.4), ("+3.33", "r:swoosh", 0.25), ("+3.48", "squish_largo", 0.5)],
 "g03": [("+0.00", "r:swipe", 0.25), ("+0.04", "papel_rasga", 0.8), ("+0.40", "carton", 0.55), ("+0.79", "r:pop", 0.35), ("+1.72", "r:swoosh", 0.25),
         ("+2.70", "clac", 0.95), ("+3.16", "r:golpe_seco", 0.3), ("+4.84", "squish", 0.45)],
 "g04": [("+0.00", "r:swoosh", 0.3), ("+0.00", "siseo_pila", 0.55), ("+0.80", "r:pop", 0.3), ("+1.64", "r:swoosh", 0.25), ("+3.01", "contador", 0.4),
         ("+2.98", "r:latido#1.6", 0.4), ("+3.39", "siseo_largo", 0.6), ("+4.04", "r:terror_largo#1.5", 0.15)],
 "g05": [("+0.00", "r:pop", 0.3), ("+0.29", "bip_juguete", 0.5), ("+1.36", "r:pop", 0.35), ("+2.44", "r:pop", 0.35)],
 "g06": [("+0.00", "r:swoosh", 0.25), ("+0.00", "r:pop", 0.35), ("+1.65", "r:swoosh", 0.25), ("+1.70", "r:pop_luz", 0.3), ("+3.00", "siseo_pila", 0.32), ("+3.02", "r:pop", 0.35)],
}
SILENCE = {}
MUSIC = {}
FUENTES = """
- Bolitas de hidrogel (water beads): CPSC (EE. UU.), Water Beads Information Center: «pueden crecer 100 veces su tamaño original con agua»;
  «las bolitas tragadas pueden seguir creciendo dentro del cuerpo» y causar obstrucción intestinal; casi 7.000 lesiones por ingestión atendidas en urgencias 2018–2022.
  https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Water-Beads-Information-Center
- Imanes: CPSC (2021): si se traga más de uno, «se pueden atraer entre sí a través de las paredes del intestino» y causar perforaciones, torsión u obstrucción, infección y muerte.
  https://www.cpsc.gov/Newsroom/News-Releases/2021/Ingestion-of-High-Powered-Magnetic-Balls-and-Magnetic-Cubes-Poses-Serious-Risk-of-Severe-Internal-Injury-or-Death-in-Children-and-Teens
- Pila de botón: National Capital Poison Center (poison.org): una pila atascada en el esófago puede causar quemaduras graves «en apenas 2 horas».
  https://www.poison.org/articles/button-batteries · UAB (dic.): están en «juguetes que prenden luz, adornos de Navidad, audífonos y algunos controles»;
  «pueden causar quemaduras internas graves en apenas dos horas». https://www.uab.edu/news/news-you-can-use/hidden-holiday-hazards-uab-expert-warns-parents-about-button-batteries
- Texto del post: si un niño se traga una pila o imanes, a urgencias de inmediato.
"""
