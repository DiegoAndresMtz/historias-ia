# «Las reglas del cafetal» — formato 1f (vector plano + reglas con cuenta regresiva).
# Tendencia (9-dic-2026): las leyendas urbanas colombianas están pegando en TikTok (La Patasola, La Llorona y La Bola de Fuego
# pasan de 40 millones de publicaciones juntas, ColombiaOne) + la fórmula de reglas para sobrevivir + mimic (la cosa imita la voz
# de alguien que quieres). Se copia la FÓRMULA, no la historia: personajes, finca y giro son originales.
# La Patasola: mujer de una sola pierna que salta por el monte, imita voces y se lleva a los hombres al cafetal.
# Escenario: el campamento de recolectores de una finca cafetera del Quindío en plena cosecha de diciembre.
# Giro: la regla 5, escrita por detrás de la hoja, solo aparece con el agua: «en esta finca no hay gallo». El gallo que cantó a las 4:40 era ella.
# Final cerrado y trágico: a las seis encuentran a Wilmer, a don Aurelio y a ti debajo del guamo; cierran la finca para siempre.
# Voces: N narrador, W la Patasola imitando a Wilmer (detrás de la puerta), U don Aurelio, el mayordomo.
STYLE = "3d"          # mezcla de sonido fuerte (efectos reales)
TITLE = ("Las reglas del cafetal", "")

PARTS = {
1: [
 ("a01", "N", "Son las tres de la mañana en una finca cafetera del Quindío, y algo está saltando en un solo pie encima del techo de zinc.", 0.4),
 ("a02", "N", "Alumbras con el celular por la ventana... y entre los cafetos, algo te está mirando.", 0.9),
 ("a03", "N", "Apagas todo. La cama de Wilmer, tu compañero de cosecha, está vacía.", 0.4),
 ("a04", "N", "En la pared está la hoja de reglas de don Aurelio, el mayordomo.", 0.4),
 ("a05", "N", "Regla número uno: si oyes un solo pie en el techo, apaga la luz. Regla número dos: nadie sale antes de que cante el gallo.", 0.4),
 ("a06", "N", "Los saltos bajan del techo. Y tocan la puerta. Despacio.", 0.5),
 ("a07", "W", "Parce, ábrame. Me perdí en el cafetal y está haciendo un frío horrible.", 0.5),
 ("a08", "N", "Es la voz de Wilmer. Pero por debajo de la puerta se ve la sombra de un solo pie.", 0.5),
 ("a09", "N", "Regla número tres: si la voz es de alguien que conoces, cuéntale los pies.", 0.4),
 ("a10", "N", "Y entonces, lejos, en el fondo del cafetal, otro Wilmer grita tu nombre.", 0.5),
 ("a11", "N", "Te quedan diez segundos. ¿Qué haces? Opción A: le abres al Wilmer de la puerta. Opción B: sales a buscar al otro. Comenta A o B. La parte dos sale hoy.", 1.8),
],
2: [
 ("b01", "N", "No abres. Sales por la ventana de atrás, descalzo, hacia el cafetal.", 0.4),
 ("b02", "N", "Entre los cafetos está la linterna de Wilmer, prendida en el barro. Al lado, su bota. Y huellas de un solo pie, enormes.", 0.5),
 ("b03", "N", "Miras hacia el campamento. La puerta está abierta de par en par.", 0.5),
 ("b04", "N", "Entre la neblina viene alguien con un machete y una vela. Dice que es don Aurelio.", 0.4),
 ("b05", "N", "Regla número tres. Le alumbras los pies: tiene dos botas. Es él.", 0.5),
 ("b06", "U", "¿Qué hace afuera, mijo? Esa es la Patasola. Hace treinta años se llevó a mi hermano, en esta misma cosecha.", 0.4),
 ("b07", "U", "Vamos al beneficiadero, rápido. Ella no cruza el agua.", 0.5),
 ("b08", "N", "Corren entre los cafetos. Detrás de ustedes, el tac, tac, tac, cada vez más rápido.", 0.4),
 ("b09", "N", "Y desde la rama de un guamo, con el pelo hasta el suelo, ella salta encima de don Aurelio.", 0.9),
 ("b10", "N", "El machete cae a tus pies. Y don Aurelio te grita que corras.", 0.5),
 ("b11", "N", "Te quedan cinco segundos. ¿Qué haces? Opción A: agarras el machete y te devuelves por don Aurelio. Opción B: corres al agua sin mirar atrás. Comenta A o B. El final sale hoy.", 1.8),
],
3: [
 ("c01", "N", "Te devuelves con el machete. Ella está agachada encima de don Aurelio, en una sola pierna, larguísima.", 0.4),
 ("c02", "N", "Le das con el machete. Y ella se ríe... con la risa de Wilmer.", 0.5),
 ("c03", "U", "¡Al agua, mijo! ¡Y no salga hasta que cante el gallo!", 0.4),
 ("c04", "N", "Te tiras al tanque del beneficiadero. Ella se queda en la orilla, saltando en un solo pie.", 0.4),
 ("c05", "N", "Te llama con la voz de don Aurelio. Después con la de Wilmer. Después con la de tu mamá.", 0.5),
 ("c06", "N", "Y a las cuatro y cuarenta... canta el gallo.", 0.5),
 ("c07", "N", "Ella se mete al cafetal. Sales del agua temblando, con la hoja de las reglas empapada.", 0.4),
 ("c08", "N", "Con el agua apareció lo que don Aurelio escribió por detrás. Regla número cinco: en esta finca no hay gallo.", 0.5),
 ("c09", "N", "Y el gallo vuelve a cantar. Pero ahora, justo detrás de ti.", 0.9),
 ("c10", "N", "A las seis, debajo del guamo, encontraron a Wilmer, a don Aurelio y a ti. Descalzos.", 0.4),
 ("c11", "N", "Esa misma semana cerraron la finca para siempre.", 0.5),
 ("c12", "N", "¿Tú habrías salido del agua? Opción A: sí, ya había cantado el gallo. Opción B: no, hasta que saliera el sol. Comenta A o B. Y sígueme para más reglas.", 2.0),
],
}

KEY = {"tres", "mañana", "finca", "cafetera", "quindío", "solo", "pie", "techo", "zinc", "celular", "ventana", "cafetos", "mirando",
       "apagas", "wilmer", "vacía", "hoja", "aurelio", "mayordomo", "cosecha", "uno", "luz", "dos", "gallo", "saltos", "puerta",
       "despacio", "ábrame", "frío", "voz", "sombra", "pies", "cuéntale", "lejos", "nombre", "diez", "segundos", "descalzo",
       "linterna", "barro", "bota", "huellas", "enormes", "abierta", "neblina", "machete", "vela", "botas", "patasola", "treinta",
       "hermano", "beneficiadero", "agua", "tac", "rápido", "guamo", "pelo", "encima", "corras", "cinco", "agachada", "pierna",
       "larguísima", "ríe", "risa", "tanque", "helada", "orilla", "mamá", "cuarenta", "canta", "temblando", "empapada", "detrás",
       "seis", "descalzos", "cerraron", "nadie", "café", "habrías", "tú", "a", "b", "comenta"}

ENDCARD = {1: ("¿QUÉ HACES?", "Le abres al Wilmer de la puerta", "Sales a buscar al otro", "PARTE 2 HOY · SÍGUEME"),
           2: ("¿QUÉ HACES?", "Te devuelves por don Aurelio", "Corres al agua", "EL FINAL SALE HOY · SÍGUEME"),
           3: ("¿HABRÍAS SALIDO DEL AGUA?", "Sí, ya había cantado el gallo", "No, hasta que saliera el sol", "SÍGUEME PARA MÁS REGLAS")}

SCREAM = [("r:monsters-scream-1958", 1.0), ("r:scary-slam-3130", 1.0), ("r:horror-impact-773", 1.0), ("r:cinematic-orchestra-horror-chaos-640", 0.8)]
def scare(tok): return [(tok, k, g) for k, g in SCREAM]

CUES = {
 "a01": [("tres", "r:deep-heartbeat-impact-498", 0.8), ("Quindío", "r:horror-movie-transition-2906", 0.7), ("saltando", "salto", 1.0), ("zinc", "salto2", 0.9)],
 "a02": [("celular", "r:light-switch-sound-2579", 0.8), ("cafetos", "r:suspense-mystery-bass-685", 0.8), ("algo", "r:terrifying-creature-breath-2234", 0.6)] + scare("mirando"),
 "a03": [("Apagas", "r:light-switch-sound-2579", 1.0), ("Wilmer", "r:soft-horror-hit-drum-564", 0.7), ("vacía", "r:horror-impact-773", 0.9)],
 "a04": [("hoja", "paper", 1.0), ("Aurelio", "r:soft-horror-hit-drum-564", 0.6)],
 "a05": [("uno", "r:hard-horror-hit-drum-565", 0.9), ("techo", "salto2", 0.6), ("dos", "r:hard-horror-hit-drum-565", 0.9), ("gallo", "r:deep-heartbeat-impact-498", 0.7)],
 "a06": [("saltos", "salto", 0.9), ("techo", "r:suspense-mystery-bass-685", 0.7), ("tocan", "knock", 1.0), ("Despacio", "r:knocking-sub-bass-2300", 0.8)],
 "a07": [("Parce", "r:terrifying-creature-breath-2234", 0.5), ("cafetal", "knock", 0.5), ("horrible", "r:ghostly-whoosh-passing-2623", 0.6)],
 "a08": [("Wilmer", "r:soft-horror-hit-drum-564", 0.7), ("debajo", "r:suspense-mystery-bass-685", 0.8), ("solo", "r:horror-impact-773", 1.0), ("pie", "salto2", 0.7)],
 "a09": [("tres", "r:hard-horror-hit-drum-565", 0.9), ("pies", "r:deep-heartbeat-impact-498", 0.8)],
 "a10": [("lejos", "r:ghostly-whoosh-passing-2623", 0.7), ("otro", "r:horror-impact-773", 1.0), ("nombre", "r:cinematic-suspense-swell-786", 0.7)],
 "a11": [("diez", "r:deep-heartbeat-impact-498", 0.7), ("Wilmer", "knock", 0.4)],
 "b01": [("abres", "r:soft-horror-hit-drum-564", 0.6), ("ventana", "creak", 0.9), ("descalzo", "r:ghostly-whoosh-passing-2623", 0.6)],
 "b02": [("linterna", "r:suspense-mystery-bass-685", 0.7), ("bota", "r:soft-horror-hit-drum-564", 0.8), ("huellas", "r:horror-impact-773", 0.9), ("enormes", "r:deep-heartbeat-impact-498", 0.8)],
 "b03": [("campamento", "r:suspense-mystery-bass-685", 0.7), ("abierta", "creak", 1.0), ("par", "r:horror-impact-773", 0.9)],
 "b04": [("neblina", "r:ghostly-whoosh-passing-2623", 0.6), ("machete", "r:soft-horror-hit-drum-564", 0.7), ("Aurelio", "r:human-single-heart-beat-490", 0.8)],
 "b05": [("tres", "r:hard-horror-hit-drum-565", 0.9), ("pies", "r:light-switch-sound-2579", 0.6), ("botas", "r:deep-heartbeat-impact-498", 0.7)],
 "b06": [("Patasola", "r:horror-impact-773", 1.0), ("Patasola", "salto2", 0.6), ("hermano", "r:soft-horror-hit-drum-564", 0.7)],
 "b07": [("beneficiadero", "r:soft-horror-hit-drum-564", 0.6), ("agua", "r:hard-horror-hit-drum-565", 0.9)],
 "b08": [("Corren", "steps", 1.0), ("tac", "salto8", 1.0), ("rápido", "r:cinematic-suspense-swell-786", 0.9)],
 "b09": [("guamo", "r:suspense-mystery-bass-685", 0.8), ("pelo", "r:terrifying-creature-breath-2234", 0.7)] + scare("salta"),
 "b10": [("machete", "r:cc0_impact-wood-light", 1.0), ("grita", "r:horror-impact-773", 0.8), ("corras", "r:deep-heartbeat-impact-498", 0.8)],
 "b11": [("cinco", "r:deep-heartbeat-impact-498", 0.7)],
 "c01": [("machete", "r:soft-horror-hit-drum-564", 0.7), ("agachada", "r:terrifying-creature-breath-2234", 0.8), ("larguísima", "r:horror-impact-773", 1.0)],
 "c02": [("machete", "r:scary-slam-3130", 0.9), ("ríe", "r:monster-glitch-growl-1024", 0.8), ("Wilmer", "r:horror-impact-773", 1.0)],
 "c03": [("agua", "r:hard-horror-hit-drum-565", 0.8), ("gallo", "r:deep-heartbeat-impact-498", 0.7)],
 "c04": [("tiras", "r:horror-movie-transition-2906", 0.9), ("orilla", "r:suspense-mystery-bass-685", 0.7), ("saltando", "salto", 1.0)],
 "c05": [("Aurelio", "r:terrifying-creature-breath-2234", 0.6), ("Wilmer", "r:soft-horror-hit-drum-564", 0.7), ("mamá", "r:horror-impact-773", 0.9)],
 "c06": [("cuarenta", "r:human-single-heart-beat-490", 0.8), ("canta", "rooster", 1.0), ("gallo", "r:cinematic-suspense-swell-786", 0.6)],
 "c07": [("cafetal", "r:ghostly-whoosh-passing-2623", 0.6), ("Sales", "r:soft-horror-hit-drum-564", 0.6), ("hoja", "paper", 1.0)],
 "c08": [("apareció", "r:cinematic-suspense-swell-786", 0.7), ("cinco", "r:hard-horror-hit-drum-565", 0.9), ("gallo", "r:horror-impact-773", 1.0)],
 "c09": [("vuelve", "rooster", 1.0), ("ahora", "r:suspense-mystery-bass-685", 0.8)] + scare("detrás"),
 "c10": [("seis", "r:soft-horror-hit-drum-564", 0.7), ("guamo", "r:deep-heartbeat-impact-498", 0.8), ("Descalzos", "r:horror-impact-773", 1.0)],
 "c11": [("cerraron", "r:hard-horror-hit-drum-565", 0.8), ("siempre", "r:terror-sweep-of-darkness-2630", 0.8)],
}
MUSIC = {
 1: [("a01", "amb:horror-ambience-2482+night-crickets-near-the-swamp-1782"), ("a03", "amb:dark-cinematic-room-tone-3081+cinematic-suspense-ambience-2510"),
     ("a06", "amb:horror-synth-tension-648+night-crickets-near-the-swamp-1782"), ("a08", "amb:dark-cinematic-room-tone-3081+cinematic-heartbeat-ambience-497"),
     ("a11", "amb:creepy-tomb-ambience-2500+cinematic-heartbeat-ambience-497")],
 2: [("b01", "amb:intense-rain-in-a-calm-night-1252+horror-ambience-2482"), ("b04", "amb:horror-synth-tension-648+night-crickets-near-the-swamp-1782"),
     ("b06", "amb:dark-cinematic-room-tone-3081+cinematic-heartbeat-ambience-497"), ("b08", "amb:horror-synth-tension-648+cinematic-heartbeat-ambience-497"),
     ("b11", "amb:creepy-tomb-ambience-2500+cinematic-heartbeat-ambience-497")],
 3: [("c01", "amb:horror-synth-tension-648+intense-rain-in-a-calm-night-1252"), ("c04", "amb:creepy-tomb-ambience-2500+night-crickets-near-the-swamp-1782"),
     ("c06", "amb:cinematic-suspense-ambience-2510+summer-night-crickets-loop-1789"), ("c09", "amb:horror-synth-tension-648+cinematic-heartbeat-ambience-497"),
     ("c10", "amb:summer-night-crickets-loop-1789+creepy-tomb-ambience-2500"), ("c12", "amb:creepy-tomb-ambience-2500")],
}
SILENCE = {1: [("a02", "mirando", 1.0)], 2: [("b09", "salta", 1.0)], 3: [("c09", "detrás", 1.0)]}
