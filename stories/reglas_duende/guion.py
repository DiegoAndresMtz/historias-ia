# «Las reglas del duende» — formato 1f (vector plano + reglas con cuenta regresiva).
# Tendencia (6-dic-2026): #elfideas (el duende de Navidad que «se mueve solo» es lo que más se sube en TikTok esta semana)
# + «reglas para sobrevivir» + mimic «¿cuál es el de verdad?». Se copia la FÓRMULA, no la historia: personajes y giro originales,
# en un apartamento de Bogotá en diciembre (el duende lo compró tu mamá en San Victorino; los regalos los trae el Niño Dios).
# Giro: el Samuel que te pide que no salgas es el duende; el de verdad es el que llora afuera. Para salvarlo rompes la regla 1:
# agarras al duende con las manos, te escoge a ti y te quedas en la caja. Final cerrado y trágico.
# Voces: N narrador, K Samuel (el de verdad y el que lo imita: suenan igual), J el duende (voz de Samuel con eco grave).
STYLE = "3d"          # mezcla de sonido fuerte (efectos reales)
TITLE = ("Las reglas del duende", "")

PARTS = {
1: [
 ("a01", "N", "Son las tres de la mañana, y el duende de Navidad ya no está en la repisa.", 0.4),
 ("a02", "N", "Solo quedó su caja. Y desde el pasillo suenan cascabeles.", 0.4),
 ("a03", "N", "Alumbras con el celular. El duende está en el piso, mirándote. Con los ojos abiertos.", 0.9),
 ("a04", "N", "Tu mamá trabaja de noche, te dejó cuidando a Samuel, y te dejó la tarjeta que venía con el duende.", 0.4),
 ("a05", "N", "Regla número uno: nunca lo toques con las manos. Si lo tocas, te escoge.", 0.4),
 ("a06", "N", "Regla número dos: si suenan cascabeles después de las tres, apaga el árbol.", 0.4),
 ("a07", "N", "Pero ayer Samuel lo bajó de la repisa y lo abrazó. Con las dos manos.", 0.5),
 ("a08", "N", "Corres al cuarto. La cama de Samuel está vacía.", 0.4),
 ("a09", "K", "¡Ven, mira! ¡El duende está jugando conmigo!", 0.5),
 ("a10", "N", "Grita desde la sala. Pero desde el clóset, alguien te susurra con la misma voz.", 0.4),
 ("a11", "K", "No vayas. Ese no soy yo.", 0.6),
 ("a12", "N", "Te quedan diez segundos. ¿Qué haces? Opción A: vas a la sala. Opción B: abres el clóset. Comenta A o B. La parte dos sale hoy.", 1.8),
],
2: [
 ("b01", "N", "Abres el clóset. Samuel está ahí, temblando, abrazado a sus rodillas.", 0.4),
 ("b02", "K", "Lo toqué y me habló. Dijo que esta noche alguien se queda en la caja.", 0.5),
 ("b03", "N", "En la sala, las luces del árbol titilan. Y los cascabeles vienen por el pasillo.", 0.4),
 ("b04", "N", "Volteas la tarjeta. Regla número tres: si alguien de la casa te llama, pregúntale qué le pidió al Niño Dios.", 0.4),
 ("b05", "K", "¡Ábreme! ¡Tengo miedo! ¡Soy Samuel!", 0.5),
 ("b06", "N", "Grita alguien detrás de la puerta. Les preguntas a los dos qué le pidieron al Niño Dios.", 0.4),
 ("b07", "K", "Un perrito.", 0.3),
 ("b08", "K", "¡Un perrito!", 0.5),
 ("b09", "N", "Los dos dicen lo mismo. Entonces miras las manos del Samuel del clóset. Son de trapo rojo.", 0.9),
 ("b10", "N", "Afuera, el de verdad llora. Las luces del árbol se ponen rojas. Y faltan minutos para las cuatro.", 0.4),
 ("b11", "N", "Te quedan cinco segundos. ¿Qué haces? Opción A: le abres al de la puerta. Opción B: corres a apagar el árbol. Comenta A o B. El final sale hoy.", 1.8),
],
3: [
 ("c01", "N", "Le abres. Samuel, el de verdad, se te tira encima llorando, con las manos calientes.", 0.4),
 ("c02", "N", "Detrás de ustedes, la cosa del clóset se estira hasta el techo, y se ríe con cascabeles.", 0.5),
 ("c03", "N", "Corren a la sala. Desconectas el árbol. Oscuridad total.", 0.4),
 ("c04", "N", "Los cascabeles dan vueltas.", 0.3),
 ("c05", "N", "Última regla: antes de las cuatro, el duende vuelve a su caja, o alguien se va en su lugar.", 0.4),
 ("c06", "N", "Una mano de trapo agarra a Samuel, y lo arrastra hacia la caja.", 0.4),
 ("c07", "N", "Y tú haces lo único que puedes. Agarras al duende con las dos manos.", 0.3),
 ("c08", "N", "Lo metes en la caja y la cierras, justo a las cuatro. Silencio. Y desde adentro, algo se ríe.", 0.4),
 ("c09", "J", "Te escogí.", 0.9),
 ("c10", "N", "Tus manos se ponen rojas. Suaves. De trapo.", 0.3),
 ("c11", "N", "A las seis llegó tu mamá. Samuel dormía en el sofá. Y en la repisa había un duende nuevo, con tu buzo y tu cara.", 0.4),
 ("c12", "N", "A ti nunca te encontraron. Pero cada Navidad, Samuel saca al duende y le dice: gracias, hermano.", 0.5),
 ("c13", "N", "¿Tú lo habrías agarrado por tu hermano? Opción A: sí. Opción B: no, las reglas son las reglas. Comenta A o B. Y sígueme para más reglas.", 2.0),
],
}

KEY = {"tres", "mañana", "duende", "navidad", "repisa", "caja", "pasillo", "cascabeles", "celular", "piso", "mirándote", "ojos", "abiertos",
       "noche", "samuel", "tarjeta", "uno", "toques", "manos", "escoge", "dos", "árbol", "apaga", "ayer", "abrazó", "cuarto", "vacía", "ven",
       "jugando", "sala", "clóset", "susurra", "voz", "vayas", "yo", "diez", "segundos", "temblando", "toqué", "habló", "titilan", "luces",
       "volteas", "pregúntale", "niño", "dios", "ábreme", "miedo", "puerta", "perrito", "mismo", "trapo", "rojo", "llora", "rojas", "cuatro",
       "cinco", "calientes", "techo", "ríe", "desconectas", "oscuridad", "vueltas", "última", "lugar", "brazo", "arrastra", "agarras",
       "cierras", "silencio", "escogí", "suaves", "seis", "mamá", "nuevo", "buzo", "selección", "cara", "nunca", "gracias", "hermano",
       "reglas", "a", "b", "comenta"}

ENDCARD = {1: ("¿QUÉ HACES?", "Vas a la sala", "Abres el clóset", "PARTE 2 HOY · SÍGUEME"),
           2: ("¿QUÉ HACES?", "Le abres al de la puerta", "Corres a apagar el árbol", "EL FINAL SALE HOY · SÍGUEME"),
           3: ("¿LO HABRÍAS AGARRADO?", "Sí", "No, las reglas son las reglas", "SÍGUEME PARA MÁS REGLAS")}

SCREAM = [("r:monsters-scream-1958", 1.0), ("r:scary-slam-3130", 1.0), ("r:horror-impact-773", 1.0), ("r:cinematic-orchestra-horror-chaos-640", 0.8)]
def scare(tok): return [(tok, k, g) for k, g in SCREAM]

CUES = {
 "a01": [("tres", "r:deep-heartbeat-impact-498", 0.8), ("duende", "cascabel", 0.35), ("repisa", "r:horror-movie-transition-2906", 0.8)],
 "a02": [("caja", "r:soft-horror-hit-drum-564", 0.8), ("pasillo", "cascabel", 0.8), ("cascabeles", "cascabel", 0.9)],
 "a03": [("Alumbras", "r:light-switch-sound-2579", 0.7), ("piso", "r:suspense-mystery-bass-685", 0.9), ("mirándote", "r:terrifying-creature-breath-2234", 0.8)] + scare("abiertos"),
 "a04": [("noche", "r:soft-horror-hit-drum-564", 0.6), ("tarjeta", "paper", 1.0)],
 "a05": [("uno", "r:hard-horror-hit-drum-565", 0.9), ("escoge", "r:monster-glitch-growl-1024", 0.6)],
 "a06": [("dos", "r:hard-horror-hit-drum-565", 0.9), ("cascabeles", "cascabel", 0.6), ("árbol", "r:suspense-mystery-bass-685", 0.7)],
 "a07": [("ayer", "r:soft-horror-hit-drum-564", 0.7), ("abrazó", "r:horror-movie-transition-2906", 0.8), ("manos", "r:deep-heartbeat-impact-498", 0.9)],
 "a08": [("Corres", "steps", 0.9), ("vacía", "r:horror-impact-773", 0.9)],
 "a09": [("Ven", "cascabel", 0.6), ("jugando", "r:ghostly-whoosh-passing-2623", 0.6)],
 "a10": [("sala", "cascabel", 0.5), ("clóset", "creak", 0.9), ("susurra", "whisper", 0.9)],
 "a11": [("vayas", "r:human-single-heart-beat-490", 0.8), ("yo", "r:suspense-mystery-bass-685", 0.9)],
 "a12": [("diez", "r:deep-heartbeat-impact-498", 0.7)],
 "b01": [("clóset", "creak", 1.0), ("temblando", "r:human-single-heart-beat-490", 0.7)],
 "b02": [("habló", "r:ghostly-whoosh-passing-2623", 0.6), ("caja", "r:suspense-mystery-bass-685", 0.9)],
 "b03": [("luces", "r:light-switch-sound-2579", 0.6), ("titilan", "r:horror-synth-tension-648", 0.6), ("cascabeles", "cascabel", 1.0)],
 "b04": [("tarjeta", "paper", 1.0), ("tres", "r:hard-horror-hit-drum-565", 0.9), ("Dios", "r:soft-horror-hit-drum-564", 0.7)],
 "b05": [("Ábreme", "knock", 1.0), ("miedo", "knock", 0.8), ("Samuel", "r:deep-heartbeat-impact-498", 0.8)],
 "b06": [("puerta", "knock", 0.7), ("preguntas", "r:human-single-heart-beat-490", 0.8)],
 "b07": [("perrito", "r:soft-horror-hit-drum-564", 0.7)],
 "b08": [("perrito", "r:suspense-mystery-bass-685", 0.9)],
 "b09": [("mismo", "r:deep-heartbeat-impact-498", 0.9), ("manos", "r:terrifying-creature-breath-2234", 0.8), ("trapo", "cascabel", 0.8)] + scare("rojo"),
 "b10": [("llora", "r:cinematic-heartbeat-ambience-497", 0.7), ("rojas", "r:horror-impact-773", 0.9), ("cuatro", "r:deep-heartbeat-impact-498", 0.8)],
 "b11": [("cinco", "r:deep-heartbeat-impact-498", 0.7)],
 "c01": [("abres", "creak", 1.0), ("llorando", "r:human-single-heart-beat-490", 0.7), ("calientes", "r:soft-horror-hit-drum-564", 0.7)],
 "c02": [("estira", "r:terrifying-creature-breath-2234", 1.0), ("techo", "r:horror-impact-773", 0.9), ("ríe", "cascabel", 1.0), ("cascabeles", "r:monster-glitch-growl-1024", 0.7)],
 "c03": [("Corren", "steps", 0.9), ("Desconectas", "r:light-switch-sound-2579", 1.0), ("Oscuridad", "r:terror-sweep-of-darkness-2630", 0.9)],
 "c04": [("cascabeles", "cascabel", 1.0), ("vueltas", "cascabel", 0.8), ("vueltas", "r:ghostly-whoosh-passing-2623", 0.7)],
 "c05": [("Última", "paper", 1.0), ("cuatro", "r:hard-horror-hit-drum-565", 0.9), ("lugar", "r:suspense-mystery-bass-685", 0.9)],
 "c06": [("agarra", "r:horror-impact-773", 0.9), ("arrastra", "scrape", 1.0), ("caja", "cascabel", 0.7)],
 "c07": [("Agarras", "r:deep-dark-horror-drum-557", 1.0), ("manos", "r:monster-glitch-growl-1024", 0.8)],
 "c08": [("cierras", "r:scary-slam-3130", 1.0), ("cuatro", "r:deep-heartbeat-impact-498", 0.9), ("ríe", "cascabel", 0.6)],
 "c09": scare("escogí"),
 "c10": [("rojas", "r:horror-movie-transition-2906", 0.8), ("trapo", "r:soft-horror-hit-drum-564", 0.9)],
 "c11": [("seis", "rooster", 0.6), ("nuevo", "r:suspense-mystery-bass-685", 0.8), ("cara", "r:horror-impact-773", 0.9)],
 "c12": [("nunca", "r:cinematic-suspense-swell-786", 0.7), ("hermano", "cascabel", 0.4)],
}
MUSIC = {
 1: [("a01", "amb:horror-ambience-2482+dark-cinematic-room-tone-3081"), ("a04", "amb:cinematic-suspense-ambience-2510+horror-ambience-2482"),
     ("a08", "amb:dark-cinematic-room-tone-3081+cinematic-heartbeat-ambience-497"), ("a12", "amb:creepy-tomb-ambience-2500+cinematic-heartbeat-ambience-497")],
 2: [("b01", "amb:dark-cinematic-room-tone-3081+cinematic-heartbeat-ambience-497"), ("b03", "amb:horror-synth-tension-648+horror-ambience-2482"),
     ("b09", "amb:creepy-tomb-ambience-2500+dark-cinematic-room-tone-3081"), ("b11", "amb:creepy-tomb-ambience-2500+cinematic-heartbeat-ambience-497")],
 3: [("c01", "amb:dark-cinematic-room-tone-3081+cinematic-heartbeat-ambience-497"), ("c03", "amb:horror-synth-tension-648+dark-cinematic-room-tone-3081"),
     ("c10", "amb:intense-rain-in-a-calm-night-1252+creepy-tomb-ambience-2500"), ("c13", "amb:creepy-tomb-ambience-2500")],
}
SILENCE = {1: [("a03", "abiertos", 1.0)], 2: [("b09", "rojo", 1.0)], 3: [("c09", "escogí", 1.0)]}
