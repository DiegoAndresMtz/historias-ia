# «Las reglas del cuarto escondido» — formato 1f (vector plano + reglas con cuenta regresiva).
# Tendencia (12-dic-2026): «encontré un cuarto escondido detrás de la pared de mi casa» (los videos de puertas secretas
# detrás del clóset / pared falsa pasan de 6,9 millones de vistas y vuelven cada temporada) + «alguien vive en tus paredes»
# + mimic (la voz de tu mamá desde adentro) + reglas para sobrevivir escritas por el inquilino anterior.
# Se copia la FÓRMULA (puertica detrás del clóset + cuartico con colchón y dibujos tuyos durmiendo + reglas + voz que imita),
# no la historia: el apartamento de La Candelaria, doña Inés, el Inquilino (cosa con la piel de papel de colgadura) y el giro son originales.
# Giro: las reglas las escribió doña Inés, la dueña. Ella no lo encerró: lo alimenta. Regla 5: «se calma cuando tiene un inquilino nuevo».
# Final cerrado y trágico: le abres a doña Inés, ella cierra con llave, él te mete por la puertica y ella la tapa con cemento.
# Adentro están los dibujos de todos los inquilinos anteriores. Al otro día: «se arrienda, barato». El nuevo inquilino oye tres golpes
# desde la pared: eres tú. Pero él ya leyó la regla número uno.
# Voces: N narrador, B la cosa imitando a tu mamá (desde la pared), V doña Inés, L las voces de los encerrados (susurro).
STYLE = "3d"          # mezcla de sonido fuerte (efectos reales)
PERFIL = "casa_noche"   # sonido real acorde al contenido (engine/sonidos.py)
TITLE = ("Las reglas del cuarto escondido", "")

PARTS = {
1: [
 ("a01", "N", "Son las tres de la mañana y alguien está tocando desde adentro de la pared de tu cuarto.", 0.4),
 ("a02", "N", "Pegas el ojo a una grieta del papel de colgadura... y del otro lado, un ojo te está mirando.", 0.9),
 ("a03", "N", "Te mudaste hace una semana a La Candelaria. La dueña, doña Inés, solo te pidió una cosa: no mover el clóset.", 0.4),
 ("a04", "N", "Lo mueves. Detrás hay una puertica del tamaño de un niño. Y el candado está por tu lado.", 0.5),
 ("a05", "N", "Adentro hay un colchón, platos sucios... y cientos de dibujos de ti, durmiendo.", 0.6),
 ("a06", "N", "En la pared hay una hoja. Regla número uno: si tocan tres veces, no contestes.", 0.4),
 ("a07", "N", "Regla número dos: la puertica se cierra antes de las tres y cinco. Son las tres y cuatro.", 0.4),
 ("a08", "N", "Y desde el fondo, sale la voz de tu mamá.", 0.3),
 ("a09", "B", "Mijo, ayúdeme. No me deje sola.", 0.5),
 ("a10", "N", "Pero tu mamá vive en Cali. Y te acaba de escribir buenas noches.", 0.4),
 ("a11", "N", "Regla número tres: nadie que te hable desde la pared es quien dice ser.", 0.5),
 ("a12", "N", "Te quedan quince segundos. Opción A: cierras con candado. Opción B: metes la linterna. Comenta A o B. La parte dos sale hoy.", 1.8),
],
2: [
 ("b01", "N", "Cierras con candado. Del otro lado, tu mamá llora... y se ríe, con otra voz.", 0.5),
 ("b02", "N", "Te sientas en la cama, a esperar que amanezca.", 0.4),
 ("b03", "N", "Entonces, la pared de enfrente se infla. Como si alguien respirara detrás.", 0.5),
 ("b04", "N", "Se marca una cara. Larga, con la boca abierta, pegada al papel.", 0.5),
 ("b05", "N", "Detrás de la hoja hay otra regla. Regla número cuatro: si ves su cara en la pared, no lo mires a los ojos.", 0.4),
 ("b06", "N", "Ya lo miraste. La cara se mueve hacia el espaldar de tu cama.", 0.6),
 ("b07", "N", "Y justo detrás de tu cabeza, el papel se rompe.", 0.9),
 ("b08", "N", "Unos dedos larguísimos te agarran del pelo. Te sueltas y corres a la sala.", 0.4),
 ("b09", "N", "Tocan la puerta. Por la mirilla está doña Inés, con una vela.", 0.4),
 ("b10", "V", "¿Movió el clóset, cierto? Ábrame, mijo. Yo sé cómo calmarlo.", 0.5),
 ("b11", "N", "Y desde adentro de la pared, alguien te susurra:", 0.2),
 ("b12", "L", "No le abras. Ella es la que nos encierra.", 0.6),
 ("b13", "N", "Te quedan cinco segundos. Opción A: le abres a doña Inés. Opción B: le haces caso a la pared. Comenta A o B. El final sale hoy.", 1.8),
],
3: [
 ("c01", "N", "Nadie que te hable desde la pared es quien dice ser. Así que le abres a doña Inés.", 0.4),
 ("c02", "N", "Entra con la vela y un balde de cemento. Mira las paredes... y no se asusta.", 0.4),
 ("c03", "V", "Quieto, que ya le traje comida.", 0.6),
 ("c04", "N", "Al fondo de la hoja está la firma: Inés. Y la última regla. Regla número cinco: él se calma cuando tiene un inquilino nuevo.", 0.5),
 ("c05", "N", "Clic. Doña Inés cerró la puerta con llave. Y sonríe.", 0.6),
 ("c06", "N", "Detrás de ti, él sale de la pared, se dobla como un papel... y te mete por la puertica.", 1.0),
 ("c07", "N", "Lo último que ves es a doña Inés tapando la puertica con cemento, mientras reza.", 0.5),
 ("c08", "N", "En lo oscuro hay más dibujos. De una muchacha, de un señor, de un niño. Todos los que vivieron aquí.", 0.5),
 ("c09", "N", "Al otro día, en la ventana apareció el letrero: se arrienda, barato.", 0.5),
 ("c10", "N", "A las tres de la mañana, el nuevo inquilino oyó tres golpes desde la pared. Eras tú.", 0.4),
 ("c11", "N", "Pero él ya había leído la regla número uno.", 0.8),
 ("c12", "N", "¿Tú le habrías abierto? Opción A: sí, era una viejita. Opción B: jamás, le hago caso a la pared. Comenta A o B. Y sígueme para más reglas.", 2.0),
],
}

KEY = {"tres", "mañana", "tocando", "adentro", "pared", "cuarto", "ojo", "grieta", "mirando", "semana", "candelaria", "baratísimo",
       "inés", "clóset", "puertica", "niño", "candado", "colchón", "platos", "dibujos", "durmiendo", "hoja", "uno", "contestes",
       "dos", "cinco", "cuatro", "mamá", "ayúdeme", "sola", "cali", "diez", "noches", "nadie", "quince", "segundos", "llora",
       "ríe", "voz", "amanezca", "infla", "respirara", "cara", "boca", "ojos", "miraste", "espaldar", "rompe", "dedos", "pelo",
       "sala", "mirilla", "vela", "calmarlo", "susurra", "abras", "encierra", "cemento", "comida", "última", "inquilino", "nuevo",
       "clic", "llave", "sonríe", "dobla", "papel", "reza", "oscuro", "vivieron", "letrero", "arrienda", "barato", "golpes", "tú",
       "eras", "a", "b", "comenta"}

ENDCARD = {1: ("¿QUÉ HACES?", "Cierras con candado", "Metes la linterna", "PARTE 2 HOY · SÍGUEME"),
           2: ("¿QUÉ HACES?", "Le abres a doña Inés", "Le haces caso a la pared", "EL FINAL SALE HOY · SÍGUEME"),
           3: ("¿LE HABRÍAS ABIERTO?", "Sí, era una viejita", "Jamás, le hago caso a la pared", "SÍGUEME PARA MÁS REGLAS")}

SCREAM = [("r:monsters-scream-1958", 1.0), ("r:scary-slam-3130", 1.0), ("r:horror-impact-773", 1.0), ("r:cinematic-orchestra-horror-chaos-640", 0.8)]
def scare(tok): return [(tok, k, g) for k, g in SCREAM]

CUES = {
 "a01": [("tres", "r:deep-heartbeat-impact-498", 0.8), ("tocando", "knock", 1.0), ("pared", "r:suspense-mystery-bass-685", 0.7), ("cuarto", "knock", 0.7)],
 "a02": [("ojo", "r:soft-horror-hit-drum-564", 0.7), ("grieta", "r:terrifying-creature-breath-2234", 0.6), ("lado", "r:horror-movie-transition-2906", 0.6)] + scare("mirando") + [("mirando", "r:monster-glitch-growl-1024", 0.9)],
 "a03": [("semana", "r:human-single-heart-beat-490", 0.5), ("Inés", "r:soft-horror-hit-drum-564", 0.6), ("clóset", "r:hard-horror-hit-drum-565", 0.9)],
 "a04": [("mueves", "scrape", 1.0), ("puertica", "creak", 0.8), ("niño", "r:suspense-mystery-bass-685", 0.7), ("lado", "r:horror-impact-773", 1.0)],
 "a05": [("Adentro", "creak", 0.9), ("colchón", "r:soft-horror-hit-drum-564", 0.6), ("dibujos", "paper", 1.0), ("durmiendo", "r:horror-impact-773", 1.0), ("durmiendo", "r:cinematic-suspense-swell-786", 0.6)],
 "a06": [("hoja", "paper", 0.9), ("uno", "r:hard-horror-hit-drum-565", 0.9), ("contestes", "r:deep-heartbeat-impact-498", 0.8)],
 "a07": [("dos", "r:hard-horror-hit-drum-565", 0.9), ("tres", "buzz", 0.8), ("cuatro", "r:horror-impact-773", 1.0)],
 "a08": [("fondo", "r:terrifying-creature-breath-2234", 0.7), ("mamá", "r:horror-movie-transition-2906", 0.8)],
 "a09": [("Mijo", "r:ghostly-whoosh-passing-2623", 0.6), ("sola", "r:terrifying-creature-breath-2234", 0.5)],
 "a10": [("Cali", "r:soft-horror-hit-drum-564", 0.7), ("noches", "r:horror-impact-773", 1.0), ("acaba", "buzz", 0.8)],
 "a11": [("tres", "r:hard-horror-hit-drum-565", 0.9), ("dice", "r:monster-glitch-growl-1024", 0.7)],
 "a12": [("quince", "r:deep-heartbeat-impact-498", 0.7), ("candado", "knock", 0.4)],
 "b01": [("candado", "lock", 1.0), ("llora", "r:ghostly-whoosh-passing-2623", 0.5), ("ríe", "r:monster-glitch-growl-1024", 1.0), ("voz", "r:horror-impact-773", 0.9)],
 "b02": [("cama", "r:soft-horror-hit-drum-564", 0.6), ("amanezca", "r:human-single-heart-beat-490", 0.6)],
 "b03": [("pared", "r:suspense-mystery-bass-685", 0.7), ("infla", "r:terrifying-creature-breath-2234", 1.0), ("respirara", "r:terrifying-creature-breath-2234", 0.8)],
 "b04": [("cara", "r:horror-impact-773", 1.0), ("abierta", "r:cinematic-suspense-swell-786", 0.6), ("papel", "paper", 0.7)],
 "b05": [("hoja", "paper", 0.8), ("cuatro", "r:hard-horror-hit-drum-565", 0.9), ("ojos", "r:deep-heartbeat-impact-498", 0.8)],
 "b06": [("miraste", "r:horror-impact-773", 1.0), ("mueve", "scratch", 0.9), ("espaldar", "r:terrifying-creature-breath-2234", 0.8)],
 "b07": [("cabeza", "r:human-single-heart-beat-490", 0.8), ("papel", "paper", 1.0)] + scare("rompe"),
 "b08": [("dedos", "r:monster-glitch-growl-1024", 0.8), ("pelo", "r:horror-impact-773", 0.9), ("corres", "steps", 1.0)],
 "b09": [("Tocan", "knock", 1.0), ("mirilla", "r:suspense-mystery-bass-685", 0.7), ("vela", "r:soft-horror-hit-drum-564", 0.6)],
 "b10": [("clóset", "r:soft-horror-hit-drum-564", 0.6), ("calmarlo", "r:horror-movie-transition-2906", 0.7)],
 "b11": [("pared", "r:terrifying-creature-breath-2234", 0.6), ("susurra", "whisper", 0.9)],
 "b12": [("abras", "r:ghostly-whoosh-passing-2623", 0.6), ("encierra", "r:horror-impact-773", 1.0)],
 "b13": [("cinco", "r:deep-heartbeat-impact-498", 0.7), ("Inés", "knock", 0.4)],
 "c01": [("Nadie", "r:hard-horror-hit-drum-565", 0.8), ("abres", "lock", 0.9), ("Inés", "creak", 0.9)],
 "c02": [("vela", "r:soft-horror-hit-drum-564", 0.6), ("cemento", "r:hard-horror-hit-drum-565", 0.8), ("asusta", "r:suspense-mystery-bass-685", 0.7)],
 "c03": [("Quieto", "r:terrifying-creature-breath-2234", 0.8), ("comida", "r:horror-impact-773", 1.0)],
 "c04": [("firma", "paper", 0.9), ("Inés", "r:soft-horror-hit-drum-564", 0.8), ("cinco", "r:hard-horror-hit-drum-565", 0.9), ("nuevo", "r:horror-impact-773", 1.0)],
 "c05": [("Clic", "lock", 1.0), ("llave", "r:deep-dark-horror-drum-557", 0.8), ("sonríe", "r:cinematic-suspense-swell-786", 0.8)],
 "c06": [("pared", "paper", 1.0), ("dobla", "r:monster-glitch-growl-1024", 1.0)] + scare("mete"),
 "c07": [("tapando", "scrape", 1.0), ("cemento", "scrape", 1.0), ("reza", "r:terror-sweep-of-darkness-2630", 0.8)],
 "c08": [("oscuro", "r:deep-dark-horror-drum-557", 0.8), ("dibujos", "paper", 0.8), ("aquí", "r:horror-impact-773", 0.9)],
 "c09": [("letrero", "r:soft-horror-hit-drum-564", 0.7), ("barato", "r:horror-movie-transition-2906", 0.8)],
 "c10": [("tres", "r:deep-heartbeat-impact-498", 0.7), ("golpes", "knock", 1.0), ("tú", "r:horror-impact-773", 1.0)],
 "c11": [("uno", "r:deep-dark-horror-drum-557", 1.0), ("uno", "r:terror-sweep-of-darkness-2630", 0.7)],
}
MUSIC = {
 1: [("a01", "amb:dark-cinematic-room-tone-3081+cinematic-heartbeat-ambience-497"), ("a03", "amb:horror-ambience-2482+intense-rain-in-a-calm-night-1252"),
     ("a05", "amb:horror-synth-tension-648+creepy-tomb-ambience-2500"), ("a08", "amb:dark-cinematic-room-tone-3081+cinematic-heartbeat-ambience-497"),
     ("a12", "amb:creepy-tomb-ambience-2500+cinematic-heartbeat-ambience-497")],
 2: [("b01", "amb:cinematic-suspense-ambience-2510+cinematic-heartbeat-ambience-497"), ("b03", "amb:horror-synth-tension-648+intense-rain-in-a-calm-night-1252"),
     ("b08", "amb:dark-cinematic-room-tone-3081+horror-ambience-2482"), ("b11", "amb:creepy-tomb-ambience-2500+cinematic-heartbeat-ambience-497")],
 3: [("c01", "amb:dark-cinematic-room-tone-3081+intense-rain-in-a-calm-night-1252"), ("c04", "amb:horror-synth-tension-648+cinematic-heartbeat-ambience-497"),
     ("c07", "amb:creepy-tomb-ambience-2500+cinematic-suspense-ambience-2510"), ("c09", "amb:intense-rain-in-a-calm-night-1252+creepy-tomb-ambience-2500"),
     ("c12", "amb:creepy-tomb-ambience-2500")],
}
SILENCE = {1: [("a02", "mirando", 1.0)], 2: [("b07", "rompe", 1.1)], 3: [("c06", "mete", 1.0)]}
