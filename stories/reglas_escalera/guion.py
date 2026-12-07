# «Las reglas de la escalera» — formato 1f (vector plano + reglas con cuenta regresiva).
# Tendencia (7-dic-2026): horror liminal en bucle (la fórmula de «Backrooms» —la película de A24 más taquillera de la historia, en HBO Max—
# y del juego/película «Exit 8»: un lugar cotidiano que se repite; si ves una anomalía, te devuelves; si todo está igual, sigues)
# + reglas para sobrevivir + mimic (la voz de tu mamá). Se copia la FÓRMULA, no la historia: personajes y giro originales,
# en la escalera de un edificio de Bogotá en diciembre (ascensor dañado, corona de Navidad en el 702, buñuelos).
# Giro: el celador que escribió las reglas lleva atrapado desde la Navidad del 98. La escalera siempre se queda con uno:
# pisas el escalón trece, te quedas tú y lo suelta a él. Final cerrado y trágico.
# Voces: N narrador, V doña Marina (la vecina muerta), B la cosa con la voz de tu mamá, P don Efraín (celador).
STYLE = "3d"          # mezcla de sonido fuerte (efectos reales)
TITLE = ("Las reglas de la escalera", "")

PARTS = {
1: [
 ("a01", "N", "Son las tres de la mañana, y llevas veinte minutos bajando las escaleras de tu edificio. Y siempre llegas al piso siete.", 0.4),
 ("a02", "N", "Y esta vez, la corona de Navidad del setecientos dos tiene ojos.", 0.9),
 ("a03", "N", "Pegada en la pared hay una hoja. Es la letra de don Efraín, el celador de la noche.", 0.4),
 ("a04", "N", "Regla número uno: si ves algo distinto, devuélvete. Regla número dos: si todo está igual, sigue bajando.", 0.4),
 ("a05", "N", "Te devuelves. Piso siete. La corona, normal. El extintor. La puerta café. Todo igual.", 0.4),
 ("a06", "N", "Bajas. Piso siete. Y la puerta del setecientos dos está entreabierta. Huele a buñuelos.", 0.4),
 ("a07", "N", "Regla número tres: si doña Marina te invita a entrar, no le contestes. Doña Marina se murió en agosto.", 0.5),
 ("a08", "V", "Mijo, ¿qué hace despierto a esta hora? Entre, que le guardé buñuelos.", 0.5),
 ("a09", "N", "Y desde abajo, alguien sube despacio por las escaleras. Con la voz de tu mamá.", 0.4),
 ("a10", "B", "¡Mi amor, baje! ¡Ya llegué del turno!", 0.6),
 ("a11", "N", "Te quedan diez segundos. ¿Qué haces? Opción A: bajas hacia tu mamá. Opción B: te devuelves hacia arriba. Comenta A o B. La parte dos sale hoy.", 1.8),
],
2: [
 ("b01", "N", "Te devuelves. Y detrás de ti, la voz de tu mamá cambia.", 0.4),
 ("b02", "B", "Baje. Baje. ¡Baje!", 0.5),
 ("b03", "N", "Te vibra el celular. Es tu mamá: mi amor, me tocó doble turno, llego a las seis.", 0.4),
 ("b04", "N", "Miras hacia abajo. La cosa sube en cuatro patas, con el uniforme de tu mamá, y la cara al revés.", 0.9),
 ("b05", "N", "Corres. Piso siete, todo igual. Bajas. Piso siete, todo igual.", 0.4),
 ("b06", "N", "En el descanso hay un señor sentado, con linterna y uniforme de celador. Es don Efraín.", 0.4),
 ("b07", "P", "Esas reglas las escribí yo, mijo. Llevo aquí desde la Navidad del noventa y ocho. Usted es el primero que llega tan lejos.", 0.5),
 ("b08", "N", "Te dice que bajando no hay salida. Que la salida es por el setecientos dos. Y te extiende la mano.", 0.4),
 ("b09", "N", "Pero en la hoja, al final, hay una regla que no habías visto.", 0.3),
 ("b10", "N", "Regla número cuatro: si cuentas trece escalones, no pises el último.", 0.5),
 ("b11", "N", "Te quedan cinco segundos. ¿Qué haces? Opción A: entras al setecientos dos con don Efraín. Opción B: sigues bajando solo. Comenta A o B. El final sale hoy.", 1.8),
],
3: [
 ("c01", "N", "Sigues bajando solo. Don Efraín se queda arriba, mirándote, sin parpadear.", 0.4),
 ("c02", "N", "Piso siete. Todo igual. Uno. Dos. Tres. Cuatro. Cinco. Seis.", 0.4),
 ("c03", "N", "Te falta uno, y son las tres y cincuenta y nueve. Cuentas los escalones. Once. Doce. Trece.", 0.4),
 ("c04", "N", "Hay uno de más. Pero ya no te quedan segundos. Y lo pisas.", 0.4),
 ("c05", "N", "Una mano gris sale de debajo del escalón, y te agarra el tobillo.", 0.9),
 ("c06", "N", "Caes. Abres los ojos en la portería. Ya es de día.", 0.4),
 ("c07", "N", "Tu mamá entra con el uniforme del hospital. Le gritas. No te oye. Pasa a través de ti.", 0.4),
 ("c08", "N", "Sube gritando tu nombre. Y en la pared, la hoja tiene una regla nueva. Con tu letra.", 0.4),
 ("c09", "N", "Regla número cinco: si un muchacho te llama desde la escalera, no le contestes.", 0.5),
 ("c10", "N", "La escalera siempre se queda con uno. Esa mañana soltó a don Efraín, después de veintiocho años.", 0.4),
 ("c11", "N", "Tu mamá se mudó en enero. Pero a las tres, en el piso siete, alguien sigue bajando. Eres tú.", 0.5),
 ("c12", "N", "¿Tú habrías pisado el escalón trece? Opción A: sí, no había tiempo. Opción B: no, me devolvía. Comenta A o B. Y sígueme para más reglas.", 2.0),
],
}

KEY = {"tres", "mañana", "escaleras", "edificio", "siete", "corona", "navidad", "setecientos", "dos", "ojos", "hoja", "efraín", "celador",
       "uno", "distinto", "devuélvete", "igual", "bajando", "extintor", "café", "entreabierta", "buñuelos", "marina", "contestes", "murió",
       "agosto", "mijo", "despierto", "abajo", "despacio", "voz", "mamá", "baje", "llegué", "turno", "diez", "segundos", "cambia", "celular",
       "doble", "seis", "cuatro", "patas", "uniforme", "revés", "corres", "descanso", "linterna", "reglas", "noventa", "ocho", "lejos",
       "salida", "mano", "trece", "escalones", "último", "cinco", "solo", "parpadear", "falta", "cincuenta", "nueve", "once", "doce",
       "más", "pisas", "gris", "tobillo", "caes", "portería", "día", "hospital", "gritas", "oye", "través", "nombre", "nueva", "letra",
       "muchacho", "escalera", "soltó", "veintiocho", "años", "enero", "tú", "a", "b", "comenta"}

ENDCARD = {1: ("¿QUÉ HACES?", "Bajas hacia tu mamá", "Te devuelves hacia arriba", "PARTE 2 HOY · SÍGUEME"),
           2: ("¿QUÉ HACES?", "Entras al 702 con don Efraín", "Sigues bajando solo", "EL FINAL SALE HOY · SÍGUEME"),
           3: ("¿HABRÍAS PISADO EL 13?", "Sí, no había tiempo", "No, me devolvía", "SÍGUEME PARA MÁS REGLAS")}

SCREAM = [("r:monsters-scream-1958", 1.0), ("r:scary-slam-3130", 1.0), ("r:horror-impact-773", 1.0), ("r:cinematic-orchestra-horror-chaos-640", 0.8)]
def scare(tok): return [(tok, k, g) for k, g in SCREAM]

CUES = {
 "a01": [("tres", "r:deep-heartbeat-impact-498", 0.8), ("bajando", "steps", 0.9), ("siete", "r:horror-movie-transition-2906", 0.9)],
 "a02": [("corona", "r:suspense-mystery-bass-685", 0.8), ("setecientos", "r:terrifying-creature-breath-2234", 0.7)] + scare("ojos"),
 "a03": [("hoja", "paper", 1.0), ("Efraín", "r:soft-horror-hit-drum-564", 0.7)],
 "a04": [("uno", "r:hard-horror-hit-drum-565", 0.9), ("dos", "r:hard-horror-hit-drum-565", 0.9), ("bajando", "steps", 0.6)],
 "a05": [("devuelves", "steps", 0.9), ("siete", "r:soft-horror-hit-drum-564", 0.7), ("igual", "r:human-single-heart-beat-490", 0.8)],
 "a06": [("Bajas", "steps", 0.9), ("siete", "r:soft-horror-hit-drum-564", 0.7), ("entreabierta", "creak", 1.0), ("buñuelos", "r:suspense-mystery-bass-685", 0.8)],
 "a07": [("tres", "r:hard-horror-hit-drum-565", 0.9), ("murió", "r:horror-impact-773", 0.9), ("agosto", "r:ghostly-whoosh-passing-2623", 0.6)],
 "a08": [("Mijo", "r:terrifying-creature-breath-2234", 0.5), ("buñuelos", "creak", 0.6)],
 "a09": [("abajo", "r:deep-heartbeat-impact-498", 0.8), ("despacio", "steps", 0.8), ("mamá", "r:suspense-mystery-bass-685", 0.9)],
 "a10": [("baje", "steps", 0.7), ("turno", "r:human-single-heart-beat-490", 0.8)],
 "a11": [("diez", "r:deep-heartbeat-impact-498", 0.7)],
 "b01": [("devuelves", "steps", 1.0), ("cambia", "r:monster-glitch-growl-1024", 0.9)],
 "b02": [("Baje", "r:terrifying-creature-breath-2234", 0.8), ("Baje", "r:horror-impact-773", 0.9)],
 "b03": [("vibra", "buzz", 1.0), ("doble", "r:soft-horror-hit-drum-564", 0.8), ("seis", "r:deep-heartbeat-impact-498", 0.9)],
 "b04": [("abajo", "r:suspense-mystery-bass-685", 0.9), ("patas", "scrape", 1.0), ("uniforme", "r:terrifying-creature-breath-2234", 0.8)] + scare("revés"),
 "b05": [("Corres", "steps", 1.0), ("igual", "r:soft-horror-hit-drum-564", 0.6), ("Bajas", "steps", 0.8)],
 "b06": [("descanso", "r:suspense-mystery-bass-685", 0.8), ("linterna", "r:light-switch-sound-2579", 0.8), ("Efraín", "r:horror-movie-transition-2906", 0.8)],
 "b07": [("yo", "r:soft-horror-hit-drum-564", 0.7), ("ocho", "r:deep-heartbeat-impact-498", 0.9)],
 "b08": [("salida", "r:suspense-mystery-bass-685", 0.8), ("mano", "r:ghostly-whoosh-passing-2623", 0.7)],
 "b09": [("hoja", "paper", 1.0)],
 "b10": [("cuatro", "r:hard-horror-hit-drum-565", 0.9), ("trece", "r:horror-impact-773", 0.9)],
 "b11": [("cinco", "r:deep-heartbeat-impact-498", 0.7)],
 "c01": [("bajando", "steps", 0.9), ("parpadear", "r:suspense-mystery-bass-685", 0.8)],
 "c02": [("siete", "steps", 0.8), ("Uno", "r:soft-horror-hit-drum-564", 0.6), ("Tres", "r:soft-horror-hit-drum-564", 0.6), ("Cinco", "r:soft-horror-hit-drum-564", 0.6), ("Seis", "r:hard-horror-hit-drum-565", 0.8)],
 "c03": [("nueve", "r:deep-heartbeat-impact-498", 0.9), ("Once", "r:human-single-heart-beat-490", 0.7), ("Doce", "r:human-single-heart-beat-490", 0.8), ("Trece", "r:horror-impact-773", 1.0)],
 "c04": [("más", "r:suspense-mystery-bass-685", 0.9), ("pisas", "r:deep-dark-horror-drum-557", 1.0)],
 "c05": [("gris", "r:terrifying-creature-breath-2234", 0.9), ("escalón", "scrape", 0.8)] + scare("tobillo"),
 "c06": [("Caes", "r:terror-sweep-of-darkness-2630", 0.9), ("día", "r:cinematic-suspense-swell-786", 0.6)],
 "c07": [("gritas", "r:ghostly-whoosh-passing-2623", 0.8), ("través", "r:horror-movie-transition-2906", 0.9)],
 "c08": [("nombre", "r:soft-horror-hit-drum-564", 0.7), ("nueva", "paper", 1.0), ("letra", "r:horror-impact-773", 0.9)],
 "c09": [("cinco", "r:hard-horror-hit-drum-565", 0.9), ("contestes", "r:suspense-mystery-bass-685", 0.8)],
 "c10": [("uno", "r:deep-heartbeat-impact-498", 0.8), ("Efraín", "steps", 0.7)],
 "c11": [("tres", "r:cinematic-suspense-swell-786", 0.7), ("bajando", "steps", 0.6), ("tú", "r:monster-glitch-growl-1024", 0.8)],
}
MUSIC = {
 1: [("a01", "amb:horror-ambience-2482+dark-cinematic-room-tone-3081"), ("a03", "amb:cinematic-suspense-ambience-2510+dark-cinematic-room-tone-3081"),
     ("a06", "amb:horror-synth-tension-648+dark-cinematic-room-tone-3081"), ("a09", "amb:dark-cinematic-room-tone-3081+cinematic-heartbeat-ambience-497"),
     ("a11", "amb:creepy-tomb-ambience-2500+cinematic-heartbeat-ambience-497")],
 2: [("b01", "amb:dark-cinematic-room-tone-3081+cinematic-heartbeat-ambience-497"), ("b05", "amb:horror-synth-tension-648+horror-ambience-2482"),
     ("b06", "amb:creepy-tomb-ambience-2500+dark-cinematic-room-tone-3081"), ("b11", "amb:creepy-tomb-ambience-2500+cinematic-heartbeat-ambience-497")],
 3: [("c01", "amb:dark-cinematic-room-tone-3081+cinematic-heartbeat-ambience-497"), ("c02", "amb:horror-synth-tension-648+dark-cinematic-room-tone-3081"),
     ("c06", "amb:cinematic-suspense-ambience-2510+horror-ambience-2482"), ("c10", "amb:intense-rain-in-a-calm-night-1252+creepy-tomb-ambience-2500"),
     ("c12", "amb:creepy-tomb-ambience-2500")],
}
SILENCE = {1: [("a02", "ojos", 1.0)], 2: [("b04", "revés", 1.0)], 3: [("c05", "tobillo", 1.0)]}
