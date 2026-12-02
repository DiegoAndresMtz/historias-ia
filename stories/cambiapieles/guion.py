# «El que imita» — terror en 3 partes, motor 3D (Remotion + three.js).
# Fórmula viral copiada (no la historia): «mi perro llora afuera… pero mi perro está adentro» (#skinwalker / #mimic en TikTok).
# Historia original, ambientada en una finca de Santander. Segunda persona, cada parte termina en decisión A/B. Final cerrado en la parte 3.
# Voces: N narrador, Y «tú», A la cosa imitando a tu abuelo (a través de la puerta).
STYLE = "3d"
TITLE = ("Tu perra llora afuera para que le abras…", "pero tu perra está adentro")

PARTS = {
1: [
 ("p01", "N", "Tu perra está llorando afuera, rascando la puerta para que la dejes entrar.", 0.35),
 ("p02", "N", "Pero tu perra está aquí. Dormida a tus pies.", 0.7),
 ("p03", "N", "Estás solo en la finca de tu abuelo, en Santander. Son las tres de la mañana. Y Canela levanta la cabeza.", 0.4),
 ("p04", "N", "Afuera vuelve a llorar. Igualito a ella. El mismo chillido que hace Canela cuando tiene hambre.", 0.4),
 ("p05", "Y", "Canela... tranquila. Ven acá.", 0.3),
 ("p06", "N", "Canela no le ladra. Se mete debajo de la mesa, temblando, con la cola entre las patas.", 0.4),
 ("p07", "N", "Tu abuelo te dejó una sola regla: si algo te llama de noche, no le abras. Aunque suene a alguien que quieres.", 0.5),
 ("p08", "N", "El llanto se detiene. Y del otro lado de la puerta, algo dice tu nombre.", 0.3),
 ("p09", "A", "Mijo... ábrame. Soy yo.", 0.4),
 ("p10", "N", "Es la voz de tu abuelo. Que se murió hace dos meses.", 0.6),
 ("p11", "N", "Te asomas por la ventana. En el corredor está tu abuelo. En cuatro patas, olfateando la puerta. Se levanta despacio... y es más alto que la puerta.", 0.9),
 ("p12", "N", "¿Qué haces? Opción A: apagas todo y te escondes con Canela. Opción B: sales por atrás y corres al carro. Comenta A o B. Y sígueme, que la parte dos sale hoy.", 1.8),
],
}

KEY = {"perra", "afuera", "llorando", "rascando", "aquí", "dormida", "pies", "solo", "santander", "tres", "canela", "cabeza", "llorar",
       "igualito", "hambre", "ladra", "mesa", "temblando", "regla", "noche", "abras", "quieres", "nombre", "abuelo", "murió",
       "meses", "ventana", "cuatro", "patas", "olfateando", "despacio", "alto", "puerta", "a", "b", "comenta", "sígueme"}

ENDCARD = {
 1: ("¿QUÉ HACES?", "Apagas todo y te escondes con Canela", "Sales por atrás y corres al carro", "PARTE 2 HOY · SÍGUEME"),
}

# efectos de sonido: «r:<nombre>» = sonido grabado real (Mixkit / CC0, ver engine/get_sfx.sh); el resto, sintetizados
CUES = {
 "p01": [("llorando", "whine", 1.0), ("rascando", "scratch", 1.0), ("puerta", "r:deep-heartbeat-impact-498", 0.8)],
 "p02": [("aquí", "r:horror-impact-773", 1.0), ("dormida", "r:human-single-heart-beat-490", 0.8), ("pies", "r:soft-horror-hit-drum-564", 0.7)],
 "p03": [("tres", "r:soft-horror-hit-drum-564", 0.7), ("cabeza", "r:horror-movie-transition-2906", 0.9)],
 "p04": [("llorar", "whine", 1.0), ("llorar", "scratch", 0.9), ("Igualito", "r:cinematic-suspense-swell-786", 0.8), ("hambre", "whine", 0.8)],
 "p06": [("ladra", "r:suspense-mystery-bass-685", 0.8), ("temblando", "r:cinematic-heartbeat-ambience-497", 0.8)],
 "p07": [("regla", "r:deep-dark-horror-drum-557", 0.8), ("quieres", "r:ghostly-whoosh-passing-2623", 0.6)],
 "p08": [("nombre", "r:terrifying-creature-breath-2234", 1.0)],
 "p09": [("Mijo", "knock", 1.0), ("yo", "r:deep-heartbeat-impact-498", 0.9)],
 "p10": [("abuelo", "r:hard-horror-hit-drum-565", 1.0), ("murió", "r:cinematic-horror-trailer-long-sweep-561", 0.8)],
 "p11": [("ventana", "r:horror-synth-tension-648", 0.7), ("patas", "r:monster-glitch-growl-1024", 0.8), ("olfateando", "r:terrifying-creature-breath-2234", 0.9),
         ("levanta", "r:terror-sweep-of-darkness-2630", 0.8),
         ("alto", "r:monsters-scream-1958", 1.0), ("alto", "r:scary-slam-3130", 1.0), ("alto", "r:horror-impact-773", 1.0), ("alto", "r:cinematic-orchestra-horror-chaos-640", 0.8)],
 "p12": [("Opción", "r:deep-heartbeat-impact-498", 0.6)],
}
# ambiente por tramos: «amb:<sonido>+<sonido>» = capas de sonido real en bucle
MUSIC = {
 1: [("p01", "amb:horror-ambience-2482"), ("p03", "amb:night-crickets-near-the-swamp-1782+dark-cinematic-room-tone-3081"),
     ("p07", "amb:cinematic-suspense-ambience-2510+horror-ambience-2482"), ("p11", "amb:horror-synth-tension-648+dark-cinematic-room-tone-3081"), ("p12", "amb:creepy-tomb-ambience-2500+cinematic-heartbeat-ambience-497")],
}
# silencio antes del susto (sube la tensión): escena, palabra, segundos de silencio previos
SILENCE = {1: [("p08", "nombre", 0.9), ("p11", "alto", 1.0)]}
