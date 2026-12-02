# «Reglas de la finca» — «El que imita» rehecho en estilo vector plano (orden de Diego 2-dic: «Sigue este estilo de animación»).
# Fórmula del video de referencia (no su historia ni su personaje): las 3:00 a. m., alguien en la puerta, REGLAS para sobrevivir,
# cuenta regresiva arriba, retrato en círculo del que está afuera, pregunta final. Historia y personajes originales. Final cerrado en la parte 3.
# Voces: N narrador, A la cosa imitando a tu abuelo (a través de la puerta).
STYLE = "3d"          # usa la mezcla de sonido fuerte (efectos reales)
TITLE = ("Reglas de la finca", "")

PARTS = {
1: [
 ("r01", "N", "Son las tres de la mañana. Tu perra está llorando afuera, rascando la puerta para que le abras.", 0.35),
 ("r02", "N", "Pero tu perra está aquí. Dormida a tus pies.", 0.7),
 ("r03", "N", "Tu abuelo te dejó unas reglas para las noches en esta finca. Y te queda un minuto para acordarte de todas.", 0.4),
 ("r04", "N", "Regla número uno: lo que llora afuera no es tu perra. No le abras.", 0.5),
 ("r05", "N", "El llanto se detiene. Y del otro lado de la puerta, algo dice tu nombre.", 0.3),
 ("r06", "A", "Mijo... ábrame. Soy yo, su abuelo.", 0.5),
 ("r07", "N", "Regla número dos: si te habla con la voz de alguien que quieres, no contestes. Si contestas, se aprende tu voz.", 0.4),
 ("r08", "N", "Canela se mete debajo de la mesa, temblando. Ella sabe que tu abuelo se murió hace dos meses.", 0.5),
 ("r09", "N", "Regla número tres: nunca te asomes por la ventana.", 0.4),
 ("r10", "N", "Pero ya te asomaste. Y en el corredor está tu abuelo. En cuatro patas. Mirándote.", 0.9),
 ("r11", "N", "Te quedan diez segundos. ¿Qué haces? Opción A: le contestas. Opción B: apagas todo y te escondes con Canela. Comenta A o B. La parte dos sale hoy.", 1.8),
],
 2: [
 ("s01", "N", "Apagaste todo y te escondiste con Canela debajo de la cama. Son las tres y cuarto.", 0.4),
 ("s02", "N", "Afuera, algo camina alrededor de la casa. Despacio. Probando cada ventana.", 0.4),
 ("s03", "N", "Regla número cuatro: si se va la luz, no prendas el celular. La luz le dice dónde estás.", 0.5),
 ("s04", "N", "Tu celular vibra. Es un mensaje de tu mamá: mijo, voy llegando a la finca.", 0.5),
 ("s05", "N", "Regla número cinco: nadie llega a la finca antes de que cante el gallo. Nadie.", 0.5),
 ("s06", "N", "Afuera se oye la puerta de un carro. Pasos en el corredor. Y la voz de tu mamá.", 0.3),
 ("s07", "B", "Mijo, ¿dónde está? Ábrame, que hace mucho frío.", 0.5),
 ("s08", "N", "Canela ya no tiembla. Mueve la cola. Y sale corriendo hacia la puerta.", 0.6),
 ("s09", "N", "Te quedan cinco segundos. ¿Qué haces? Opción A: agarras a Canela antes de que llegue. Opción B: la dejas ir. Comenta A o B. El final sale hoy.", 1.8),
],
 3: [
 ("t01", "N", "La dejaste ir. Canela rasca la puerta, moviendo la cola, llorando de felicidad.", 0.4),
 ("t02", "N", "Y la puerta se abre sola. La cadena está quitada. Y tú no la quitaste.", 0.6),
 ("t03", "N", "Regla número seis, la última de tu abuelo: si algo entra, cierra los ojos hasta que cante el gallo.", 0.5),
 ("t04", "N", "Escuchas pasos de perro. Y luego, pasos de persona. Se acercan a la cama.", 0.4),
 ("t05", "N", "Algo se agacha y te mira debajo de la cama. Tiene la cara de Canela. Y la voz de tu mamá.", 0.3),
 ("t06", "B", "Mijo... ya llegué.", 0.6),
 ("t07", "N", "Cierras los ojos. Cuentas tus latidos. Uno. Dos. Trescientos. Y canta el gallo.", 0.7),
 ("t08", "N", "Cuando sales, la casa está vacía. Tu mamá nunca vino: seguía dormida en el pueblo. Pero Canela tampoco está.", 0.5),
 ("t09", "N", "Esa tarde, en el borde del monte, solo encontraron su collar. Lo que entró esa noche se fue con otra forma.", 0.6),
 ("t10", "N", "Desde ese día, en la finca de tu abuelo no vive nadie. ¿Tú le habrías abierto a Canela? Opción A: sí. Opción B: nunca. Comenta A o B. Y sígueme para más reglas.", 2.0),
],
}

KEY = {"cuatro", "luz", "celular", "vibra", "mamá", "llegando", "cinco", "gallo", "nadie", "carro", "frío", "cola", "corriendo", "segundos",
       "sola", "cadena", "quitaste", "seis", "ojos", "perro", "persona", "cama", "cara", "llegué", "trescientos", "vacía", "nunca", "collar", "forma",
       "tres", "mañana", "perra", "llorando", "rascando", "aquí", "dormida", "pies", "reglas", "minuto", "uno", "abras", "nombre",
       "dos", "voz", "contestes", "aprende", "canela", "temblando", "murió", "meses", "ventana", "asomaste", "abuelo", "cuatro", "patas",
       "mirándote", "diez", "segundos", "a", "b", "comenta"}

ENDCARD = {1: ("¿QUÉ HACES?", "Le contestas", "Apagas todo y te escondes con Canela", "PARTE 2 HOY · SÍGUEME"),
           2: ("¿QUÉ HACES?", "Agarras a Canela", "La dejas ir", "EL FINAL SALE HOY · SÍGUEME"),
           3: ("¿LE HABRÍAS ABIERTO?", "Sí, era Canela", "Nunca", "SÍGUEME PARA MÁS REGLAS")}

CUES = {
 "r01": [("tres", "r:deep-heartbeat-impact-498", 0.8), ("llorando", "whine", 1.0), ("rascando", "scratch", 1.0)],
 "r02": [("aquí", "r:horror-impact-773", 1.0), ("pies", "r:human-single-heart-beat-490", 0.8)],
 "r03": [("reglas", "r:soft-horror-hit-drum-564", 0.8), ("minuto", "r:horror-movie-transition-2906", 0.9)],
 "r04": [("uno", "r:hard-horror-hit-drum-565", 0.9), ("abras", "scratch", 0.7)],
 "r05": [("detiene", "r:ghostly-whoosh-passing-2623", 0.6), ("nombre", "r:terrifying-creature-breath-2234", 1.0)],
 "r06": [("Mijo", "knock", 1.0), ("abuelo", "r:deep-heartbeat-impact-498", 0.9)],
 "r07": [("dos", "r:hard-horror-hit-drum-565", 0.9), ("aprende", "r:monster-glitch-growl-1024", 0.7)],
 "r08": [("temblando", "r:cinematic-heartbeat-ambience-497", 0.8), ("murió", "r:cinematic-horror-trailer-long-sweep-561", 0.8)],
 "r09": [("tres", "r:hard-horror-hit-drum-565", 0.9), ("ventana", "r:horror-synth-tension-648", 0.7)],
 "r10": [("asomaste", "r:suspense-mystery-bass-685", 0.8), ("patas", "r:monster-glitch-growl-1024", 0.8),
         ("Mirándote", "r:monsters-scream-1958", 1.0), ("Mirándote", "r:scary-slam-3130", 1.0), ("Mirándote", "r:horror-impact-773", 1.0),
         ("Mirándote", "r:cinematic-orchestra-horror-chaos-640", 0.8)],
 "r11": [("diez", "r:deep-heartbeat-impact-498", 0.7)],
 "s01": [("cama", "r:human-single-heart-beat-490", 0.7)],
 "s02": [("camina", "r:terrifying-creature-breath-2234", 0.8), ("ventana", "knock", 0.6)],
 "s03": [("cuatro", "r:hard-horror-hit-drum-565", 0.9), ("luz", "r:light-switch-sound-2579", 0.9)],
 "s04": [("vibra", "buzz", 1.0), ("llegando", "r:suspense-mystery-bass-685", 0.8)],
 "s05": [("cinco", "r:hard-horror-hit-drum-565", 0.9), ("Nadie", "r:horror-impact-773", 0.9)],
 "s06": [("carro", "r:car-door-close-3129", 1.0), ("corredor", "scratch", 0.5), ("mamá", "r:deep-heartbeat-impact-498", 0.8)],
 "s07": [("frío", "r:ghostly-whoosh-passing-2623", 0.6)],
 "s08": [("cola", "whine", 0.7), ("corriendo", "r:monster-glitch-growl-1024", 1.0), ("corriendo", "r:scary-slam-3130", 1.0), ("corriendo", "r:horror-impact-773", 1.0)],
 "s09": [("cinco", "r:deep-heartbeat-impact-498", 0.7)],
 "t01": [("rasca", "scratch", 1.0), ("felicidad", "whine", 0.9)],
 "t02": [("sola", "r:horror-movie-transition-2906", 1.0), ("cadena", "r:hard-horror-hit-drum-565", 0.9)],
 "t03": [("seis", "r:hard-horror-hit-drum-565", 0.9), ("gallo", "r:cinematic-suspense-swell-786", 0.6)],
 "t04": [("perro", "scratch", 0.6), ("persona", "r:terrifying-creature-breath-2234", 0.9)],
 "t05": [("cara", "r:monsters-scream-1958", 1.0), ("cara", "r:scary-slam-3130", 1.0), ("cara", "r:horror-impact-773", 1.0), ("cara", "r:cinematic-orchestra-horror-chaos-640", 0.8)],
 "t07": [("Uno", "r:human-single-heart-beat-490", 0.8), ("Dos", "r:human-single-heart-beat-490", 0.8), ("Trescientos", "r:deep-heartbeat-impact-498", 0.9), ("gallo", "rooster", 1.0)],
 "t08": [("vacía", "r:soft-horror-hit-drum-564", 0.7), ("tampoco", "r:suspense-mystery-bass-685", 0.9)],
 "t09": [("collar", "r:hard-horror-hit-drum-565", 1.0), ("forma", "r:cinematic-horror-trailer-long-sweep-561", 0.8)],
}
MUSIC = {
 1: [("r01", "amb:horror-ambience-2482+night-crickets-near-the-swamp-1782"), ("r03", "amb:cinematic-suspense-ambience-2510+horror-ambience-2482"),
     ("r07", "amb:dark-cinematic-room-tone-3081+cinematic-heartbeat-ambience-497"), ("r09", "amb:horror-synth-tension-648+dark-cinematic-room-tone-3081"),
     ("r11", "amb:creepy-tomb-ambience-2500+cinematic-heartbeat-ambience-497")],
 2: [("s01", "amb:horror-ambience-2482+night-crickets-near-the-swamp-1782"), ("s04", "amb:cinematic-suspense-ambience-2510+dark-cinematic-room-tone-3081"),
     ("s07", "amb:horror-synth-tension-648+horror-ambience-2482"), ("s09", "amb:creepy-tomb-ambience-2500+cinematic-heartbeat-ambience-497")],
 3: [("t01", "amb:horror-ambience-2482+cinematic-suspense-ambience-2510"), ("t04", "amb:horror-synth-tension-648+dark-cinematic-room-tone-3081"),
     ("t08", "amb:summer-night-crickets-loop-1789+creepy-tomb-ambience-2500"), ("t10", "amb:creepy-tomb-ambience-2500")],
}
SILENCE = {1: [("r05", "nombre", 0.9), ("r10", "Mirándote", 1.0)], 2: [("s08", "corriendo", 0.9)], 3: [("t05", "cara", 1.0), ("t07", "gallo", 0.8)]}
