# «Reglas de la clínica» — formato 1f (vector plano + reglas con cuenta regresiva).
# Tendencia (5-dic-2026): «reglas para sobrevivir» + horror liminal (el pasillo con una puerta de más, estilo Backrooms / Exit 8,
# que volvió con la película de 2026) + mimic «¿a quién le crees?» + leyenda latinoamericana de la enfermera fantasma de los hospitales.
# Se copia la FÓRMULA, no la historia: personajes y giro originales, en una clínica de Colombia en diciembre.
# Giro: las reglas las escribió tu abuela, que fue enfermera de ese piso en 1985 y la única que se le escapó a la de blanco.
# Su propia regla 4 («no le abras a nadie antes de las seis, aunque tenga mi voz») es la que la deja afuera. Final cerrado y trágico.
# Voces: N narrador, B la enfermera de blanco / la cosa, V tu abuela (la de verdad y la que la imita en la cama).
STYLE = "3d"          # mezcla de sonido fuerte (efectos reales)
TITLE = ("Reglas de la clínica", "")

PARTS = {
1: [
 ("a01", "N", "Son las tres de la mañana en la clínica, y el pasillo del cuarto piso tiene una puerta de más.", 0.4),
 ("a02", "N", "Cuatrocientos once. Doce. Trece. Esa habitación no existe.", 0.5),
 ("a03", "N", "La trece se abre sola. Y algo vestido de blanco se te tira encima.", 0.9),
 ("a04", "N", "Corres a la cuatrocientos siete, donde duerme tu abuela, y sacas la hoja que ella te dio al llegar.", 0.4),
 ("a05", "N", "Es su letra, temblorosa. Regla número uno: si cuentas trece puertas, no mires la trece.", 0.4),
 ("a06", "N", "Regla número dos: la enfermera de turno se viste de azul. Si ves una de blanco, no le hables.", 0.4),
 ("a07", "N", "Tu abuela respira tranquila. Tiene su camándula en la mano derecha, como siempre.", 0.5),
 ("a08", "N", "Y tocan la puerta. Tres veces.", 0.5),
 ("a09", "B", "Buenas noches, familiar. Vengo por la paciente. Le toca traslado.", 0.6),
 ("a10", "N", "Por debajo de la puerta se ve una falda blanca.", 0.4),
 ("a11", "N", "Te quedan diez segundos. ¿Qué haces? Opción A: le contestas. Opción B: te quedas callado. Comenta A o B. La parte dos sale hoy.", 1.8),
],
2: [
 ("b01", "N", "Te quedas callado. Te tapas la boca. Del otro lado de la puerta, la enfermera se ríe bajito.", 0.4),
 ("b02", "B", "Yo sé que está despierto, mijo.", 0.5),
 ("b03", "N", "Y se va la luz. Todo el piso queda a oscuras. Solo se oye el monitor de tu abuela.", 0.5),
 ("b04", "N", "Regla número tres: si se va la luz, no sueltes la mano de tu paciente.", 0.4),
 ("b05", "N", "Buscas su mano en la oscuridad. La agarras. Está helada. Y algo te la jala con fuerza.", 0.5),
 ("b06", "N", "Vuelve la luz un segundo. Y en la cama, en vez de tu abuela, está ella. Mirándote.", 0.9),
 ("b07", "N", "Oscuridad otra vez. Cuando la luz vuelve, tu abuela está ahí, sonriendo.", 0.4),
 ("b08", "V", "Tranquilo, mijo. Ya se fue.", 0.5),
 ("b09", "N", "Pero ahora tiene la camándula en la mano izquierda. Y alguien golpea la puerta, llorando.", 0.4),
 ("b10", "V", "¡Mijo, ábrame! ¡Esa que está en la cama no soy yo!", 0.6),
 ("b11", "N", "Te quedan cinco segundos. ¿A quién le crees? Opción A: a la abuela de la cama. Opción B: a la voz de la puerta. Comenta A o B. El final sale hoy.", 1.8),
],
3: [
 ("c01", "N", "Le crees a la voz. Pero la regla número cuatro de la hoja está subrayada dos veces.", 0.4),
 ("c02", "N", "No le abras a nadie antes de las seis. Aunque tenga mi voz.", 0.5),
 ("c03", "N", "No abres. Y la abuela de la cama te mira sin parpadear.", 0.4),
 ("c04", "V", "Mijo, por favor. Me está llevando.", 0.5),
 ("c05", "N", "Por debajo de la puerta ves dos sombras: unos pies descalzos, y otros que arrastran algo.", 0.4),
 ("c06", "N", "Regla número cinco: si oyes que se la llevan, no mires.", 0.4),
 ("c07", "N", "La voz se aleja hasta la trece. Y la trece se cierra.", 0.6),
 ("c08", "N", "A las seis en punto amanece. La de la cama se sienta despacio, y se ríe con una boca enorme.", 0.9),
 ("c09", "N", "Parpadeas. La cama está vacía. En la almohada solo queda una cofia blanca.", 0.5),
 ("c10", "N", "A tu abuela la encontraron muerta a las tres y trece, frente a una pared del pasillo.", 0.5),
 ("c11", "N", "Detrás de la hoja había una fecha: diciembre de mil novecientos ochenta y cinco. Tu abuela fue enfermera de ese piso, la única que se le escapó. Y la de blanco volvió por ella.", 0.4),
 ("c12", "N", "¿Tú le habrías abierto? Opción A: sí. Opción B: no, las reglas son las reglas. Comenta A o B. Y sígueme para más reglas.", 2.0),
],
}

KEY = {"tres", "mañana", "clínica", "cuarto", "piso", "puerta", "más", "trece", "existe", "abre", "blanco", "encima", "siete", "abuela", "hoja",
       "letra", "uno", "dos", "azul", "hables", "camándula", "derecha", "tocan", "veces", "traslado", "falda", "diez", "segundos",
       "callado", "boca", "ríe", "despierto", "mijo", "luz", "oscuras", "monitor", "mano", "suelte", "sueltes", "helada", "fuerza", "ella", "mirándote",
       "sonriendo", "izquierda", "llorando", "ábrame", "cama", "cinco", "voz", "cuatro", "subrayada", "nadie", "seis", "parpadear", "llevando",
       "sombras", "descalzos", "arrastran", "mires", "cierra", "amanece", "enorme", "vacía", "cofia", "enfermera", "pared", "fecha",
       "ochenta", "escapó", "volvió", "nunca", "reglas", "a", "b", "comenta"}

ENDCARD = {1: ("¿QUÉ HACES?", "Le contestas", "Te quedas callado", "PARTE 2 HOY · SÍGUEME"),
           2: ("¿A QUIÉN LE CREES?", "A la abuela de la cama", "A la voz de la puerta", "EL FINAL SALE HOY · SÍGUEME"),
           3: ("¿LE HABRÍAS ABIERTO?", "Sí", "No, las reglas son las reglas", "SÍGUEME PARA MÁS REGLAS")}

SCREAM = [("r:monsters-scream-1958", 1.0), ("r:scary-slam-3130", 1.0), ("r:horror-impact-773", 1.0), ("r:cinematic-orchestra-horror-chaos-640", 0.8)]
def scare(tok): return [(tok, k, g) for k, g in SCREAM]

CUES = {
 "a01": [("tres", "r:deep-heartbeat-impact-498", 0.8), ("clínica", "monitor", 0.6), ("más", "r:horror-movie-transition-2906", 0.8)],
 "a02": [("once", "steps", 0.6), ("Doce", "steps", 0.6), ("Trece", "r:suspense-mystery-bass-685", 0.9), ("existe", "r:soft-horror-hit-drum-564", 0.8)],
 "a03": [("abre", "creak", 1.0), ("blanco", "r:terrifying-creature-breath-2234", 0.9)] + scare("encima"),
 "a04": [("Corres", "steps", 0.9), ("abuela", "monitor", 0.6), ("hoja", "paper", 1.0)],
 "a05": [("letra", "r:suspense-mystery-bass-685", 0.7), ("uno", "r:hard-horror-hit-drum-565", 0.9)],
 "a06": [("dos", "r:hard-horror-hit-drum-565", 0.9), ("blanco", "r:monster-glitch-growl-1024", 0.6)],
 "a07": [("respira", "monitor", 0.6), ("camándula", "r:soft-horror-hit-drum-564", 0.6)],
 "a08": [("tocan", "knock", 1.0), ("veces", "r:deep-heartbeat-impact-498", 0.9)],
 "a09": [("paciente", "r:ghostly-whoosh-passing-2623", 0.6), ("traslado", "r:suspense-mystery-bass-685", 0.8)],
 "a10": [("falda", "r:horror-movie-transition-2906", 0.8)],
 "a11": [("diez", "r:deep-heartbeat-impact-498", 0.7)],
 "b01": [("boca", "r:human-single-heart-beat-490", 0.8), ("ríe", "r:ghostly-whoosh-passing-2623", 0.7)],
 "b02": [("mijo", "r:monster-glitch-growl-1024", 0.7)],
 "b03": [("luz", "r:light-switch-sound-2579", 1.0), ("oscuras", "r:terror-sweep-of-darkness-2630", 0.8), ("monitor", "monitor", 0.9)],
 "b04": [("tres", "r:hard-horror-hit-drum-565", 0.9), ("mano", "monitor", 0.5)],
 "b05": [("agarras", "r:human-single-heart-beat-490", 0.8), ("helada", "r:soft-horror-hit-drum-564", 0.8), ("fuerza", "r:terrifying-creature-breath-2234", 1.0)],
 "b06": [("luz", "r:light-switch-sound-2579", 0.9), ("cama", "r:deep-heartbeat-impact-498", 0.8)] + scare("Mirándote"),
 "b07": [("Oscuridad", "r:light-switch-sound-2579", 0.8), ("vuelve", "r:light-switch-sound-2579", 0.8), ("sonriendo", "r:suspense-mystery-bass-685", 0.8)],
 "b08": [("fue", "monitor", 0.5)],
 "b09": [("izquierda", "r:horror-impact-773", 0.9), ("golpea", "knock", 1.0), ("llorando", "r:cinematic-heartbeat-ambience-497", 0.7)],
 "b10": [("Mijo", "knock", 0.9), ("yo", "r:deep-heartbeat-impact-498", 0.9)],
 "b11": [("cinco", "r:deep-heartbeat-impact-498", 0.7)],
 "c01": [("hoja", "paper", 1.0), ("cuatro", "r:hard-horror-hit-drum-565", 0.9)],
 "c02": [("seis", "r:soft-horror-hit-drum-564", 0.8), ("voz", "r:suspense-mystery-bass-685", 0.9)],
 "c03": [("abres", "r:human-single-heart-beat-490", 0.8), ("parpadear", "r:monster-glitch-growl-1024", 0.7)],
 "c04": [("favor", "knock", 0.7), ("llevando", "r:ghostly-whoosh-passing-2623", 0.8)],
 "c05": [("sombras", "r:soft-horror-hit-drum-564", 0.8), ("arrastran", "scrape", 1.0)],
 "c06": [("cinco", "r:hard-horror-hit-drum-565", 0.9), ("mires", "r:horror-synth-tension-648", 0.7)],
 "c07": [("aleja", "steps", 0.6), ("trece", "r:suspense-mystery-bass-685", 0.8), ("cierra", "r:scary-slam-3130", 1.0), ("cierra", "r:deep-dark-horror-drum-557", 0.9)],
 "c08": [("seis", "rooster", 0.7), ("despacio", "r:terrifying-creature-breath-2234", 0.9)] + scare("enorme"),
 "c09": [("vacía", "r:ghostly-whoosh-passing-2623", 0.8), ("cofia", "r:hard-horror-hit-drum-565", 0.9)],
 "c10": [("muerta", "flatline", 0.8), ("pared", "r:horror-impact-773", 0.9)],
 "c11": [("fecha", "paper", 0.9), ("ochenta", "r:soft-horror-hit-drum-564", 0.8), ("escapó", "r:cinematic-suspense-swell-786", 0.7), ("ella", "r:horror-impact-773", 0.9)],
}
MUSIC = {
 1: [("a01", "amb:horror-ambience-2482+dark-cinematic-room-tone-3081"), ("a04", "amb:cinematic-suspense-ambience-2510+horror-ambience-2482"),
     ("a08", "amb:dark-cinematic-room-tone-3081+cinematic-heartbeat-ambience-497"), ("a11", "amb:creepy-tomb-ambience-2500+cinematic-heartbeat-ambience-497")],
 2: [("b01", "amb:dark-cinematic-room-tone-3081+cinematic-heartbeat-ambience-497"), ("b03", "amb:horror-synth-tension-648+horror-ambience-2482"),
     ("b07", "amb:creepy-tomb-ambience-2500+dark-cinematic-room-tone-3081"), ("b11", "amb:creepy-tomb-ambience-2500+cinematic-heartbeat-ambience-497")],
 3: [("c01", "amb:dark-cinematic-room-tone-3081+cinematic-heartbeat-ambience-497"), ("c05", "amb:horror-synth-tension-648+dark-cinematic-room-tone-3081"),
     ("c09", "amb:intense-rain-in-a-calm-night-1252+creepy-tomb-ambience-2500"), ("c12", "amb:creepy-tomb-ambience-2500")],
}
SILENCE = {1: [("a03", "encima", 1.0)], 2: [("b06", "Mirándote", 1.0)], 3: [("c08", "enorme", 1.0)]}
