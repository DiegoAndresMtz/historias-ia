# «Las reglas de la antena» — formato 1f (vector plano + reglas con cuenta regresiva).
# Tendencia (8-dic-2026): el «Jupiter Incident 2011», meme del mes de noviembre en Know Your Meme: una supuesta «cinta de caja negra»
# recuperada de una misión condenada, la tripulación atacada por criaturas y casi nadie sobrevive; + las cuentas de TikTok de
# «secretos ocultos» y conspiraciones (Crampfire) + mimic (la cosa aprende voces). Se copia la FÓRMULA (grabación recuperada,
# incidente de 2011, criaturas que bajan del cielo, un solo testigo), no la historia: personajes y giro originales, en una
# estación de rastreo satelital (inventada) en el desierto de la Tatacoa, Huila.
# Giro: la radio no es el Ejército; cada palabra que le dices, ellos la aprenden. La antena es la que los llama.
# Final cerrado y trágico: apagas la antena, la luz te lleva; el Ejército de verdad llega a las seis, desarman la antena
# y nada vuelve a bajar. A ti nunca te encuentran, igual que al ingeniero Arturo. La «última grabación» del gancho es tu casete.
# Voces: N narrador, A la cosa con la voz del ingeniero (detrás de la puerta), R «el Ejército» por radio, T el ingeniero en el casete,
# Z tu propia voz imitada por la radio.
STYLE = "3d"          # mezcla de sonido fuerte (efectos reales)
TITLE = ("Las reglas de la antena", "")

PARTS = {
1: [
 ("a01", "N", "Esta es la última grabación de la antena del desierto de la Tatacoa. Son las tres de la mañana, y estás solo de turno.", 0.4),
 ("a02", "N", "El radar marca algo que viene cayendo del cielo. Prendes la cámara de la antena... y eso te está mirando.", 0.9),
 ("a03", "N", "Se va la luz. Solo queda la radio, y una hoja pegada en el escritorio.", 0.4),
 ("a04", "N", "Es la letra del ingeniero Arturo, que desapareció aquí en el dos mil once.", 0.4),
 ("a05", "N", "Regla número uno: si algo baja del cielo, no salgas. Regla número dos: nadie viene antes de las seis.", 0.4),
 ("a06", "N", "Afuera, en la arena, hay alguien de pie. Muy alto. Demasiado flaco.", 0.5),
 ("a07", "N", "Y tocan la puerta. Tres golpes.", 0.5),
 ("a08", "A", "Ábrame, mijo. Soy Arturo. Llevo quince años allá afuera.", 0.5),
 ("a09", "N", "Tiene la chaqueta del ingeniero. Pero el cuello le sigue creciendo, hasta el techo.", 0.5),
 ("a10", "N", "Y la radio se prende sola.", 0.3),
 ("a11", "R", "Estación Tatacoa, aquí el Ejército. Vamos en camino. No abra esa puerta.", 0.5),
 ("a12", "N", "Te quedan diez segundos. ¿Qué haces? Opción A: le abres al ingeniero. Opción B: le contestas a la radio. Comenta A o B. La parte dos sale hoy.", 1.8),
],
2: [
 ("b01", "N", "Le contestas a la radio. Del otro lado, se quedan callados un momento.", 0.4),
 ("b02", "R", "¿Usted sigue vivo? Escúcheme. En el dos mil once encontramos esa estación vacía. No le abra a nada que hable.", 0.5),
 ("b03", "N", "Los golpes paran. Y afuera, en la arena, ya no hay uno. Hay muchos. Todos mirando la antena.", 0.5),
 ("b04", "N", "La antena empieza a girar sola, hacia el cielo. Como si los estuviera llamando.", 0.4),
 ("b05", "N", "En la grabadora hay un casete viejo. Dice: Arturo, dos mil once. Le das play.", 0.4),
 ("b06", "T", "Si alguien oye esto: es la antena la que los llama. Hay que apagarla desde afuera. Y por nada del mundo le hable a la radio.", 0.5),
 ("b07", "N", "En la hoja, al final, hay una regla que no habías visto.", 0.3),
 ("b08", "N", "Regla número tres: no le hables a la radio. Ellos aprenden tu voz.", 0.5),
 ("b09", "N", "La radio se prende otra vez. Y ahora habla con tu voz.", 0.4),
 ("b10", "Z", "Ábreme. Ya estoy afuera.", 0.5),
 ("b11", "N", "Y pegado al vidrio de la ventana, algo te sonríe.", 0.9),
 ("b12", "N", "Te quedan cinco segundos. ¿Qué haces? Opción A: sales a apagar la antena. Opción B: te escondes hasta las seis. Comenta A o B. El final sale hoy.", 1.8),
],
3: [
 ("c01", "N", "Sales a apagar la antena. La arena está helada. Los altos no se mueven, solo giran la cabeza.", 0.4),
 ("c02", "N", "Llegas a la torre. Al pie de la escalera están los lentes del ingeniero Arturo, rotos.", 0.4),
 ("c03", "N", "Bajas la palanca. La antena se detiene, y todos los altos miran hacia arriba.", 0.4),
 ("c04", "N", "Del cielo baja una luz, despacio, justo encima de ti.", 0.4),
 ("c05", "N", "Regla número cuatro: si la luz te alumbra, no mires hacia arriba.", 0.4),
 ("c06", "N", "Pero desde la luz, tu mamá te llama por tu nombre. Y miras.", 0.9),
 ("c07", "N", "Lo último que ves es la estación, cada vez más pequeña, con la ventana prendida.", 0.5),
 ("c08", "N", "A las seis llegó el Ejército de verdad. En la arena había huellas de pies descalzos, larguísimos.", 0.4),
 ("c09", "N", "En la grabadora encontraron un casete nuevo. Era tu voz, diciendo: no le hablen a la radio.", 0.4),
 ("c10", "N", "Esa tarde desarmaron la antena, y nada volvió a bajar. Pero a ti nunca te encontraron. Igual que al ingeniero Arturo.", 0.5),
 ("c11", "N", "¿Tú habrías salido a apagar la antena? Opción A: sí, alguien tenía que hacerlo. Opción B: no, me quedaba adentro. Comenta A o B. Y sígueme para más reglas.", 2.0),
],
}

KEY = {"última", "grabación", "antena", "desierto", "tatacoa", "tres", "mañana", "solo", "radar", "cielo", "cámara", "mirando",
       "luz", "radio", "hoja", "escritorio", "letra", "ingeniero", "arturo", "desapareció", "once", "uno", "salgas", "dos", "nadie",
       "seis", "ventana", "arena", "alto", "flaco", "puerta", "golpes", "ábrame", "quince", "años", "frío", "chaqueta", "cuello",
       "techo", "sola", "ejército", "abra", "diez", "segundos", "contestas", "callados", "vivo", "vacía", "hable", "muchos", "girar",
       "llamando", "grabadora", "casete", "play", "apagarla", "afuera", "regla", "nada", "tres", "voz", "ábreme", "vidrio", "sonríe",
       "cinco", "helada", "altos", "cabeza", "torre", "lentes", "rotos", "palanca", "detiene", "arriba", "despacio", "cuatro", "mires",
       "mamá", "nombre", "miras", "pequeña", "verdad", "abierta", "huellas", "descalzos", "larguísimos", "nuevo", "desarmaron",
       "nunca", "encontraron", "tú", "a", "b", "comenta"}

ENDCARD = {1: ("¿QUÉ HACES?", "Le abres al ingeniero", "Le contestas a la radio", "PARTE 2 HOY · SÍGUEME"),
           2: ("¿QUÉ HACES?", "Sales a apagar la antena", "Te escondes hasta las 6", "EL FINAL SALE HOY · SÍGUEME"),
           3: ("¿HABRÍAS SALIDO?", "Sí, alguien tenía que hacerlo", "No, me quedaba adentro", "SÍGUEME PARA MÁS REGLAS")}

SCREAM = [("r:monsters-scream-1958", 1.0), ("r:scary-slam-3130", 1.0), ("r:horror-impact-773", 1.0), ("r:cinematic-orchestra-horror-chaos-640", 0.8)]
def scare(tok): return [(tok, k, g) for k, g in SCREAM]
RADIO = "r:horror-radio-signal-transmission-2564"

CUES = {
 "a01": [("última", "r:deep-heartbeat-impact-498", 0.8), ("Tatacoa", "r:horror-movie-transition-2906", 0.8), ("solo", "r:soft-horror-hit-drum-564", 0.7)],
 "a02": [("radar", "ping", 0.7), ("cayendo", "r:suspense-mystery-bass-685", 0.8), ("cámara", "r:light-switch-sound-2579", 0.8),
         ("antena", "r:terrifying-creature-breath-2234", 0.6)] + scare("mirando"),
 "a03": [("luz", "r:light-switch-sound-2579", 1.0), ("luz", "r:deep-dark-horror-drum-557", 0.8), ("radio", RADIO, 0.5), ("hoja", "paper", 1.0)],
 "a04": [("Arturo", "r:soft-horror-hit-drum-564", 0.7), ("desapareció", "r:horror-impact-773", 0.9), ("once", "r:ghostly-whoosh-passing-2623", 0.6)],
 "a05": [("uno", "r:hard-horror-hit-drum-565", 0.9), ("dos", "r:hard-horror-hit-drum-565", 0.9), ("seis", "r:deep-heartbeat-impact-498", 0.8)],
 "a06": [("arena", "r:suspense-mystery-bass-685", 0.8), ("alto", "r:terrifying-creature-breath-2234", 0.8), ("flaco", "r:horror-impact-773", 0.9)],
 "a07": [("tocan", "knock", 1.0), ("golpes", "r:knocking-sub-bass-2300", 0.9)],
 "a08": [("Ábrame", "r:terrifying-creature-breath-2234", 0.5), ("Arturo", "knock", 0.6), ("afuera", "r:ghostly-whoosh-passing-2623", 0.6)],
 "a09": [("chaqueta", "r:soft-horror-hit-drum-564", 0.7), ("cuello", "r:monster-glitch-growl-1024", 0.8), ("techo", "r:horror-impact-773", 1.0)],
 "a10": [("radio", RADIO, 1.0), ("sola", "r:suspense-mystery-bass-685", 0.8)],
 "a11": [("Estación", RADIO, 0.5), ("puerta", "knock", 0.7)],
 "a12": [("diez", "r:deep-heartbeat-impact-498", 0.7)],
 "b01": [("contestas", RADIO, 0.7), ("callados", "r:human-single-heart-beat-490", 0.8)],
 "b02": [("vivo", "r:soft-horror-hit-drum-564", 0.7), ("vacía", "r:horror-impact-773", 0.9), ("hable", RADIO, 0.5)],
 "b03": [("paran", "r:suspense-mystery-bass-685", 0.8), ("muchos", "r:horror-impact-773", 1.0), ("antena", "r:terrifying-creature-breath-2234", 0.7)],
 "b04": [("girar", "scrape", 1.0), ("cielo", "r:cinematic-suspense-swell-786", 0.8), ("llamando", "r:monster-glitch-growl-1024", 0.7)],
 "b05": [("grabadora", "r:light-switch-sound-2579", 0.7), ("Arturo", "r:soft-horror-hit-drum-564", 0.7), ("play", "lock", 0.9)],
 "b06": [("antena", "r:soft-horror-hit-drum-564", 0.6), ("afuera", "r:deep-heartbeat-impact-498", 0.8), ("radio", "r:horror-impact-773", 0.9)],
 "b07": [("hoja", "paper", 1.0)],
 "b08": [("tres", "r:hard-horror-hit-drum-565", 0.9), ("voz", "r:horror-impact-773", 0.9)],
 "b09": [("radio", RADIO, 1.0), ("voz", "r:monster-glitch-growl-1024", 0.8)],
 "b10": [("Ábreme", "r:terrifying-creature-breath-2234", 0.6), ("afuera", "knock", 0.8)],
 "b11": [("vidrio", "r:suspense-mystery-bass-685", 0.7)] + scare("sonríe"),
 "b12": [("cinco", "r:deep-heartbeat-impact-498", 0.7)],
 "c01": [("Sales", "r:car-door-close-3129", 0.8), ("helada", "r:ghostly-whoosh-passing-2623", 0.7), ("cabeza", "r:terrifying-creature-breath-2234", 0.8)],
 "c02": [("torre", "r:soft-horror-hit-drum-564", 0.7), ("lentes", "r:horror-impact-773", 0.9), ("rotos", "r:human-single-heart-beat-490", 0.8)],
 "c03": [("palanca", "lock", 1.0), ("palanca", "r:deep-dark-horror-drum-557", 0.9), ("detiene", "scrape", 0.8), ("arriba", "r:horror-movie-transition-2906", 0.9)],
 "c04": [("luz", "r:cinematic-suspense-swell-786", 0.9), ("encima", "r:deep-heartbeat-impact-498", 0.8)],
 "c05": [("cuatro", "r:hard-horror-hit-drum-565", 0.9), ("mires", "r:suspense-mystery-bass-685", 0.8)],
 "c06": [("mamá", "r:ghostly-whoosh-passing-2623", 0.7)] + scare("miras"),
 "c07": [("último", "r:terror-sweep-of-darkness-2630", 0.9), ("pequeña", "r:cinematic-suspense-swell-786", 0.6)],
 "c08": [("seis", "r:soft-horror-hit-drum-564", 0.7), ("huellas", "r:horror-impact-773", 0.9)],
 "c09": [("casete", "lock", 0.8), ("voz", "r:deep-heartbeat-impact-498", 0.9), ("radio", RADIO, 0.6)],
 "c10": [("desarmaron", "r:hard-horror-hit-drum-565", 0.8), ("nunca", "r:horror-impact-773", 0.9), ("Arturo", "r:ghostly-whoosh-passing-2623", 0.7)],
}
MUSIC = {
 1: [("a01", "amb:horror-ambience-2482+night-crickets-near-the-swamp-1782"), ("a03", "amb:dark-cinematic-room-tone-3081+cinematic-suspense-ambience-2510"),
     ("a06", "amb:horror-synth-tension-648+night-crickets-near-the-swamp-1782"), ("a09", "amb:dark-cinematic-room-tone-3081+cinematic-heartbeat-ambience-497"),
     ("a12", "amb:creepy-tomb-ambience-2500+cinematic-heartbeat-ambience-497")],
 2: [("b01", "amb:dark-cinematic-room-tone-3081+cinematic-heartbeat-ambience-497"), ("b03", "amb:horror-synth-tension-648+horror-ambience-2482"),
     ("b05", "amb:creepy-tomb-ambience-2500+dark-cinematic-room-tone-3081"), ("b09", "amb:horror-synth-tension-648+cinematic-heartbeat-ambience-497"),
     ("b12", "amb:creepy-tomb-ambience-2500+cinematic-heartbeat-ambience-497")],
 3: [("c01", "amb:horror-ambience-2482+summer-night-crickets-loop-1789"), ("c03", "amb:horror-synth-tension-648+dark-cinematic-room-tone-3081"),
     ("c07", "amb:cinematic-suspense-ambience-2510+horror-ambience-2482"), ("c08", "amb:summer-night-crickets-loop-1789+creepy-tomb-ambience-2500"),
     ("c11", "amb:creepy-tomb-ambience-2500")],
}
SILENCE = {1: [("a02", "mirando", 1.0)], 2: [("b11", "sonríe", 1.0)], 3: [("c06", "miras", 1.0)]}
