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
}

KEY = {"tres", "mañana", "perra", "llorando", "rascando", "aquí", "dormida", "pies", "reglas", "minuto", "uno", "abras", "nombre",
       "dos", "voz", "contestes", "aprende", "canela", "temblando", "murió", "meses", "ventana", "asomaste", "abuelo", "cuatro", "patas",
       "mirándote", "diez", "segundos", "a", "b", "comenta"}

ENDCARD = {1: ("¿QUÉ HACES?", "Le contestas", "Apagas todo y te escondes con Canela", "PARTE 2 HOY · SÍGUEME")}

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
}
MUSIC = {
 1: [("r01", "amb:horror-ambience-2482+night-crickets-near-the-swamp-1782"), ("r03", "amb:cinematic-suspense-ambience-2510+horror-ambience-2482"),
     ("r07", "amb:dark-cinematic-room-tone-3081+cinematic-heartbeat-ambience-497"), ("r09", "amb:horror-synth-tension-648+dark-cinematic-room-tone-3081"),
     ("r11", "amb:creepy-tomb-ambience-2500+cinematic-heartbeat-ambience-497")],
}
SILENCE = {1: [("r05", "nombre", 0.9), ("r10", "Mirándote", 1.0)]}
