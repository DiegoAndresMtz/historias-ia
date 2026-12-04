# «Alerta de emergencia» — formato 1f (vector plano + reglas con cuenta regresiva).
# Tendencia (dic-2026): analog horror de alertas de emergencia + «reglas para sobrevivir» + mimic (la cosa aprende voces).
# Se copia la FÓRMULA, no la historia: personajes y giro originales, en un edificio de ladrillo de Bogotá en diciembre.
# Giro: las reglas de la primera alerta las mandaron ELLOS (quieren la ciudad a oscuras); la alerta oficial era la segunda.
# Voces: N narrador, V doña Gloria (la de verdad), B la cosa imitando a doña Gloria.
STYLE = "3d"          # mezcla de sonido fuerte (efectos reales)
TITLE = ("Alerta de emergencia", "")

PARTS = {
1: [
 ("a01", "N", "Son las tres de la mañana y tu celular grita. Una alerta de emergencia: no mire por la ventana.", 0.4),
 ("a02", "N", "Pero ya estás mirando. Y en el edificio de enfrente, algo largo y flaco trepa por la pared.", 0.9),
 ("a03", "N", "La alerta trae reglas. Y un contador. Dice que en un minuto llegan a tu piso.", 0.4),
 ("a04", "N", "Regla número uno: apague todas las luces. Ellos suben hacia la luz.", 0.5),
 ("a05", "N", "Apagas todo. Enfrente, los apartamentos se van quedando oscuros, piso por piso. Menos uno: el del árbol de Navidad.", 0.4),
 ("a06", "N", "Y la cosa flaca sube directo hacia esa ventana.", 0.6),
 ("a07", "N", "Regla número dos: si tocan su puerta, no abra. Ellos aprenden las voces de sus vecinos.", 0.4),
 ("a08", "N", "Tocan. Tres veces. Es doña Gloria, la vecina del quinientos dos. La única que tiene copia de tus llaves.", 0.4),
 ("a09", "V", "Mijo, ábrame. Se me fue la luz y estoy sola.", 0.6),
 ("a10", "N", "Te quedan diez segundos. ¿Qué haces? Opción A: le abres a doña Gloria. Opción B: miras por la mirilla. Comenta A o B. La parte dos sale hoy.", 1.8),
],
2: [
 ("b01", "N", "Miras por la mirilla. Es doña Gloria, en bata y con una vela en la mano. Llorando.", 0.4),
 ("b02", "V", "Mijo, la alerta es mentira. ¡Prenda la luz, por Dios!", 0.4),
 ("b03", "N", "Regla número tres: si alguien le pide que prenda la luz, es uno de ellos.", 0.4),
 ("b04", "N", "Detrás de doña Gloria, al fondo del pasillo, algo se desdobla. Es más alto que el techo.", 0.5),
 ("b05", "N", "Tu celular vibra. Una segunda alerta: la alerta anterior fue un error. Prenda todas las luces.", 0.4),
 ("b06", "N", "Regla número cuatro, de la primera alerta: si llega otra alerta, ignórela. Nosotros solo enviamos una.", 0.5),
 ("b07", "N", "La vela de doña Gloria se apaga. Y la oyes gritar.", 0.9),
 ("b08", "N", "Luego, silencio. Y del otro lado de la puerta, otra vez la voz de doña Gloria. Pero ahora, muy calmada.", 0.4),
 ("b09", "B", "Mijo... ya no hay nadie. Ábrame.", 0.6),
 ("b10", "N", "Te quedan cinco segundos. ¿Qué haces? Opción A: prendes la luz, como dice la segunda alerta. Opción B: obedeces la primera y te encierras en el baño. Comenta A o B. El final sale hoy.", 1.8),
],
3: [
 ("c01", "N", "Obedeces la primera alerta. Te encierras en el baño, a oscuras, con el celular apagado contra el pecho.", 0.4),
 ("c02", "N", "Escuchas tus llaves. Alguien abre la puerta de tu apartamento con la copia de doña Gloria.", 0.5),
 ("c03", "N", "Regla número cinco: no prenda ninguna luz, pase lo que pase.", 0.4),
 ("c04", "N", "Pasos largos. Lentos. Se detienen frente al baño. Y por debajo de la puerta entran unos dedos larguísimos.", 0.4),
 ("c05", "B", "Mijo... ¿dónde está?", 0.5),
 ("c06", "N", "Los dedos te tocan el pie. Y la puerta se abre.", 0.9),
 ("c07", "N", "Desobedeces. Prendes la linterna directo a su cara. La cosa chilla, se encoge y huye por la ventana.", 0.5),
 ("c08", "N", "Amanece. En las noticias dicen que esa noche solo hubo una alerta oficial: la segunda.", 0.4),
 ("c09", "N", "La primera la mandaron ellos. Querían a Bogotá a oscuras.", 0.6),
 ("c10", "N", "En el pasillo solo quedó la vela de doña Gloria. Y en el piso nueve, la familia que nunca apagó su árbol fue la única de la cuadra que amaneció completa.", 0.6),
 ("c11", "N", "¿Tú le habrías abierto a doña Gloria? Opción A: sí. Opción B: nunca. Comenta A o B. Y sígueme para más reglas.", 2.0),
],
}

KEY = {"tres", "mañana", "grita", "emergencia", "ventana", "mirando", "flaco", "pared", "reglas", "contador", "minuto", "piso", "uno", "luces", "luz",
       "oscuros", "árbol", "navidad", "dos", "abra", "voces", "vecinos", "tocan", "gloria", "llaves", "sola", "diez", "segundos",
       "mirilla", "vela", "llorando", "mentira", "tres", "ellos", "desdobla", "techo", "vibra", "segunda", "error", "cuatro", "ignórela", "una",
       "apaga", "gritar", "silencio", "calmada", "nadie", "cinco", "baño", "oscuras", "pecho", "copia", "ninguna", "dedos", "larguísimos",
       "pie", "abre", "linterna", "cara", "chilla", "huye", "amanece", "oficial", "primera", "bogotá", "nueve", "completa", "nunca", "a", "b", "comenta"}

ENDCARD = {1: ("¿QUÉ HACES?", "Le abres a doña Gloria", "Miras por la mirilla", "PARTE 2 HOY · SÍGUEME"),
           2: ("¿QUÉ HACES?", "Prendes la luz (2.ª alerta)", "Obedeces la 1.ª y te encierras", "EL FINAL SALE HOY · SÍGUEME"),
           3: ("¿LE HABRÍAS ABIERTO?", "Sí, era doña Gloria", "Nunca", "SÍGUEME PARA MÁS REGLAS")}

CUES = {
 "a01": [("tres", "r:deep-heartbeat-impact-498", 0.8), ("grita", "alerta", 1.0), ("ventana", "r:horror-movie-transition-2906", 0.8)],
 "a02": [("mirando", "r:suspense-mystery-bass-685", 0.8), ("flaco", "r:terrifying-creature-breath-2234", 0.9),
         ("pared", "r:monsters-scream-1958", 1.0), ("pared", "r:scary-slam-3130", 1.0), ("pared", "r:horror-impact-773", 1.0),
         ("pared", "r:cinematic-orchestra-horror-chaos-640", 0.8)],
 "a03": [("reglas", "r:soft-horror-hit-drum-564", 0.8), ("minuto", "r:horror-radio-signal-transmission-2564", 0.7)],
 "a04": [("uno", "r:hard-horror-hit-drum-565", 0.9), ("luces", "r:light-switch-sound-2579", 1.0)],
 "a05": [("Apagas", "r:light-switch-sound-2579", 0.9), ("piso", "r:soft-horror-hit-drum-564", 0.6), ("Navidad", "r:suspense-mystery-bass-685", 0.8)],
 "a06": [("flaca", "r:monster-glitch-growl-1024", 0.8), ("ventana", "r:deep-dark-horror-drum-557", 0.9)],
 "a07": [("dos", "r:hard-horror-hit-drum-565", 0.9), ("voces", "r:monster-glitch-growl-1024", 0.6)],
 "a08": [("Tocan", "knock", 1.0), ("Gloria", "r:deep-heartbeat-impact-498", 0.8), ("llaves", "r:horror-movie-transition-2906", 0.7)],
 "a09": [("sola", "r:ghostly-whoosh-passing-2623", 0.6)],
 "a10": [("diez", "r:deep-heartbeat-impact-498", 0.7)],
 "b01": [("mirilla", "r:human-single-heart-beat-490", 0.8), ("Llorando", "r:cinematic-heartbeat-ambience-497", 0.7)],
 "b02": [("mentira", "knock", 0.8)],
 "b03": [("tres", "r:hard-horror-hit-drum-565", 0.9), ("ellos", "r:monster-glitch-growl-1024", 0.7)],
 "b04": [("desdobla", "r:terrifying-creature-breath-2234", 1.0), ("techo", "r:cinematic-horror-trailer-long-sweep-561", 0.9)],
 "b05": [("vibra", "buzz", 1.0), ("segunda", "alerta", 0.9)],
 "b06": [("cuatro", "r:hard-horror-hit-drum-565", 0.9), ("una", "r:horror-impact-773", 0.8)],
 "b07": [("apaga", "r:ghostly-whoosh-passing-2623", 0.8),
         ("gritar", "r:monsters-scream-1958", 1.0), ("gritar", "r:scary-slam-3130", 1.0), ("gritar", "r:horror-impact-773", 1.0),
         ("gritar", "r:cinematic-orchestra-horror-chaos-640", 0.8)],
 "b08": [("silencio", "r:dark-cinematic-room-tone-3081", 0.6), ("calmada", "r:suspense-mystery-bass-685", 0.9)],
 "b09": [("Ábrame", "scratch", 0.8)],
 "b10": [("cinco", "r:deep-heartbeat-impact-498", 0.7)],
 "c01": [("baño", "r:human-single-heart-beat-490", 0.8)],
 "c02": [("llaves", "lock", 1.0), ("abre", "creak", 0.9), ("copia", "r:deep-heartbeat-impact-498", 0.9)],
 "c03": [("cinco", "r:hard-horror-hit-drum-565", 0.9), ("pase", "r:horror-synth-tension-648", 0.7)],
 "c04": [("Pasos", "steps", 0.9), ("detienen", "r:soft-horror-hit-drum-564", 0.7), ("dedos", "scratch", 0.9), ("larguísimos", "r:terrifying-creature-breath-2234", 1.0)],
 "c05": [("dónde", "r:ghostly-whoosh-passing-2623", 0.6)],
 "c06": [("pie", "r:deep-heartbeat-impact-498", 0.9),
         ("abre", "r:monsters-scream-1958", 1.0), ("abre", "r:scary-slam-3130", 1.0), ("abre", "r:horror-impact-773", 1.0), ("abre", "r:cinematic-orchestra-horror-chaos-640", 0.8)],
 "c07": [("linterna", "r:light-switch-sound-2579", 1.0), ("chilla", "r:monster-glitch-growl-1024", 1.0), ("huye", "r:ghostly-whoosh-passing-2623", 0.9)],
 "c08": [("Amanece", "r:cinematic-suspense-swell-786", 0.7), ("segunda", "r:soft-horror-hit-drum-564", 0.8)],
 "c09": [("ellos", "r:horror-impact-773", 0.9), ("oscuras", "r:cinematic-horror-trailer-long-sweep-561", 0.8)],
 "c10": [("vela", "r:hard-horror-hit-drum-565", 0.9), ("completa", "r:suspense-mystery-bass-685", 0.8)],
}
MUSIC = {
 1: [("a01", "amb:horror-ambience-2482+intense-rain-in-a-calm-night-1252"), ("a03", "amb:cinematic-suspense-ambience-2510+horror-ambience-2482"),
     ("a07", "amb:dark-cinematic-room-tone-3081+cinematic-heartbeat-ambience-497"), ("a10", "amb:creepy-tomb-ambience-2500+cinematic-heartbeat-ambience-497")],
 2: [("b01", "amb:dark-cinematic-room-tone-3081+cinematic-heartbeat-ambience-497"), ("b04", "amb:horror-synth-tension-648+horror-ambience-2482"),
     ("b08", "amb:creepy-tomb-ambience-2500+dark-cinematic-room-tone-3081"), ("b10", "amb:creepy-tomb-ambience-2500+cinematic-heartbeat-ambience-497")],
 3: [("c01", "amb:dark-cinematic-room-tone-3081+cinematic-heartbeat-ambience-497"), ("c04", "amb:horror-synth-tension-648+dark-cinematic-room-tone-3081"),
     ("c08", "amb:intense-rain-in-a-calm-night-1252+creepy-tomb-ambience-2500"), ("c11", "amb:creepy-tomb-ambience-2500")],
}
SILENCE = {1: [("a02", "pared", 1.0)], 2: [("b07", "gritar", 1.0)], 3: [("c06", "abre", 1.0)]}
