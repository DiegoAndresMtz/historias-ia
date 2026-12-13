# «Las reglas del Sombrerón» — formato 1f (vector plano + reglas con cuenta regresiva).
# Tendencia (10-dic-2026): en el top de TikTok terror están los videos de parálisis del sueño («me desperté y no me podía mover»,
# revisar puertas y ventanas a las 3 a. m.) y el «Hombre del sombrero» (Hat Man), la figura de la parálisis del sueño que la gente
# de todo el mundo dice haber visto a los pies de la cama. Se cruza con una leyenda colombiana con giro moderno: El Sombrerón de
# Antioquia (hombre altísimo de sombrero enorme, caballo negro y dos perros con cadenas; tira el sombrero y deja a la gente quieta).
# Se copia la FÓRMULA (parálisis + reglas + mimic de alguien de la casa), no la historia: personajes, pueblo y giro son originales.
# Giro: la regla 5, por detrás de la hoja: «si el reloj sigue en las tres, todavía no te has despertado» (el reloj de arriba nunca se movió).
# Final cerrado y trágico: a las seis tu abuela te encuentra con los ojos abiertos; no volviste a despertar; en el pueblo nadie duerme boca arriba.
# Voces: N narrador, B la cosa imitando a tu abuela (efecto de segunda voz grave).
STYLE = "3d"          # mezcla de sonido fuerte (efectos reales)
PERFIL = "pueblo_noche"   # sonido real acorde al contenido (engine/sonidos.py)
TITLE = ("Las reglas del Sombrerón", "")

PARTS = {
1: [
 ("a01", "N", "Son las tres de la mañana en la casa de tu abuela, en un pueblo de Antioquia, y te despiertas sin poder mover ni un dedo.", 0.4),
 ("a02", "N", "A los pies de la cama hay un hombre altísimo, con un sombrero enorme. Y se agacha a mirarte.", 0.9),
 ("a03", "N", "No te sale la voz. Tu abuela dice que es que se te subió el muerto.", 0.4),
 ("a05", "N", "La hoja de tu abuela dice: Regla número uno: cierra los ojos y mueve el dedo gordo del pie. Regla número dos: nunca le mires la cara debajo del sombrero.", 0.4),
 ("a06", "N", "Cierras los ojos. Mueves el dedo. Y él te pone el sombrero encima del pecho. Pesa como una lápida.", 0.5),
 ("a07", "N", "Afuera relincha un caballo, y unos perros arrastran cadenas.", 0.4),
 ("a08", "B", "Mijo, ¿está despierto? Abra los ojitos, que le traje aguadepanela.", 0.5),
 ("a09", "N", "Es la voz de tu abuela. Pero ella está roncando en el otro cuarto.", 0.4),
 ("a10", "N", "Regla número tres: si alguien de la casa te pide abrir los ojos, no es de la casa.", 0.4),
 ("a11", "N", "Y un dedo helado empieza a abrirte el párpado.", 0.5),
 ("a12", "N", "Te quedan diez segundos. ¿Qué haces? Opción A: abres los ojos. Opción B: los aprietas y mueves el dedo. Comenta A o B. La parte dos sale hoy.", 1.8),
],
2: [
 ("b01", "N", "Aprietas los ojos. Mueves el dedo una y otra vez... hasta que se mueve de verdad.", 0.4),
 ("b02", "N", "Te despiertas de un golpe. El sombrero ya no está.", 0.4),
 ("b03", "N", "Pero tu cobija está llena de barro. Y en el piso hay huellas de herradura.", 0.5),
 ("b04", "N", "En la hoja hay una regla nueva. Regla número cuatro: cuando despiertes, prende todas las luces de la casa.", 0.4),
 ("b05", "N", "Prendes la del corredor. La de la cocina. El cuarto de tu abuela está vacío. Y la puerta de la calle, abierta.", 0.5),
 ("b06", "N", "Afuera, en la calle empedrada, hay un caballo negro, dos perros con cadenas... y él, más alto que los faroles.", 0.4),
 ("b07", "N", "Tu abuela está frente a él, en levantadora y descalza, mirándole la cara.", 0.5),
 ("b08", "N", "Él se quita el sombrero y se lo pone a ella. Y tu abuela se queda quieta. Como tú en la cama.", 0.4),
 ("b09", "N", "Los perros voltean a mirarte. Y se te vienen encima, arrastrando las cadenas.", 0.9),
 ("b10", "N", "Cierras la puerta justo a tiempo.", 0.5),
 ("b11", "N", "Te quedan cinco segundos. ¿Qué haces? Opción A: sales a quitarle el sombrero a tu abuela. Opción B: te quedas adentro con las luces prendidas. Comenta A o B. El final sale hoy.", 1.8),
],
3: [
 ("c01", "N", "Sales. No vas a dejar sola a tu abuela.", 0.4),
 ("c02", "N", "En la calle solo están el caballo y los perros, quietos. Él ya no está.", 0.4),
 ("c03", "N", "Le quitas el sombrero a tu abuela... y debajo no está ella. Está él, sonriéndote.", 0.9),
 ("c04", "N", "Le viste la cara. Y el reloj de la iglesia marca las tres en punto. La misma hora a la que te despertaste.", 0.5),
 ("c05", "N", "Por detrás de la hoja dice: Regla número cinco: si el reloj sigue en las tres, todavía no te has despertado.", 0.5),
 ("c06", "N", "Nunca saliste de la cama. Sigues ahí, con el sombrero encima del pecho.", 0.4),
 ("c07", "N", "Tratas de mover el dedo gordo. Ya no se mueve.", 0.5),
 ("c08", "B", "Ahora sí, mijo... abra los ojos.", 0.6),
 ("c09", "N", "Y los abres.", 0.9),
 ("c10", "N", "A las seis, tu abuela entró con el chocolate. Estabas en la cama, con los ojos abiertos.", 0.4),
 ("c11", "N", "No volviste a despertar. En el piso había barro, y huellas de herradura.", 0.5),
 ("c12", "N", "Desde ese diciembre, en el pueblo nadie duerme boca arriba.", 0.5),
 ("c13", "N", "¿Tú le habrías quitado el sombrero? Opción A: sí, era mi abuela. Opción B: no, me quedo adentro con las luces prendidas. Comenta A o B. Y sígueme para más reglas.", 2.0),
],
}

KEY = {"tres", "mañana", "abuela", "pueblo", "antioquia", "mover", "dedo", "pies", "cama", "altísimo", "sombrero", "enorme", "mirarte",
       "gritar", "voz", "muerto", "hoja", "reglas", "uno", "cierra", "ojos", "gordo", "dos", "cara", "pecho", "lápida", "caballo",
       "perros", "cadenas", "despierto", "ojitos", "pared", "roncar", "casa", "helado", "párpado", "diez", "segundos", "aprietas",
       "verdad", "golpe", "barro", "herradura", "cuatro", "luces", "corredor", "cocina", "vacío", "abierta", "empedrada", "negro",
       "faroles", "levantadora", "descalza", "quieta", "encima", "puerta", "madera", "cinco", "sola", "quietos", "sonriéndote",
       "torre", "iglesia", "reloj", "punto", "temblorosa", "despertado", "nunca", "seis", "chocolate", "abiertos", "despertar",
       "diciembre", "boca", "arriba", "tú", "a", "b", "comenta", "abres"}

ENDCARD = {1: ("¿QUÉ HACES?", "Abres los ojos", "Los aprietas y mueves el dedo", "PARTE 2 HOY · SÍGUEME"),
           2: ("¿QUÉ HACES?", "Sales a quitarle el sombrero", "Te quedas adentro con las luces", "EL FINAL SALE HOY · SÍGUEME"),
           3: ("¿LE HABRÍAS QUITADO EL SOMBRERO?", "Sí, era mi abuela", "No, me quedo adentro", "SÍGUEME PARA MÁS REGLAS")}

SCREAM = [("r:monsters-scream-1958", 1.0), ("r:scary-slam-3130", 1.0), ("r:horror-impact-773", 1.0), ("r:cinematic-orchestra-horror-chaos-640", 0.8)]
def scare(tok): return [(tok, k, g) for k, g in SCREAM]

CUES = {
 "a01": [("tres", "r:deep-heartbeat-impact-498", 0.8), ("Antioquia", "r:horror-movie-transition-2906", 0.7), ("mover", "r:human-single-heart-beat-490", 0.9), ("dedo", "r:suspense-mystery-bass-685", 0.8)],
 "a02": [("pies", "r:soft-horror-hit-drum-564", 0.7), ("altísimo", "r:terrifying-creature-breath-2234", 0.7), ("enorme", "r:horror-impact-773", 0.9)] + scare("mirarte"),
 "a03": [("gritar", "r:ghostly-whoosh-passing-2623", 0.6), ("voz", "r:human-single-heart-beat-490", 0.8), ("muerto", "r:horror-impact-773", 0.9)],
 "a05": [("hoja", "paper", 1.0), ("uno", "r:hard-horror-hit-drum-565", 0.9), ("gordo", "r:deep-heartbeat-impact-498", 0.6), ("dos", "r:hard-horror-hit-drum-565", 0.9), ("sombrero", "r:suspense-mystery-bass-685", 0.7)],
 "a06": [("Cierras", "r:soft-horror-hit-drum-564", 0.6), ("dedo", "r:human-single-heart-beat-490", 0.7), ("pecho", "r:horror-impact-773", 1.0), ("lápida", "r:deep-dark-horror-drum-557", 0.9)],
 "a07": [("relincha", "relincho", 1.0), ("perros", "growl", 0.6), ("cadenas", "cadenas", 1.0)],
 "a08": [("Mijo", "r:terrifying-creature-breath-2234", 0.5), ("ojitos", "r:ghostly-whoosh-passing-2623", 0.6)],
 "a09": [("abuela", "r:soft-horror-hit-drum-564", 0.7), ("roncando", "ronquido", 1.0), ("cuarto", "r:horror-impact-773", 0.9)],
 "a10": [("tres", "r:hard-horror-hit-drum-565", 0.9), ("casa", "r:deep-heartbeat-impact-498", 0.8)],
 "a11": [("helado", "r:terrifying-creature-breath-2234", 0.8), ("párpado", "r:horror-impact-773", 1.0), ("párpado", "r:cinematic-suspense-swell-786", 0.6)],
 "a12": [("diez", "r:deep-heartbeat-impact-498", 0.7), ("dedo", "cadenas", 0.3)],
 "b01": [("Aprietas", "r:human-single-heart-beat-490", 0.8), ("vez", "r:soft-horror-hit-drum-564", 0.6), ("verdad", "r:horror-movie-transition-2906", 0.9)],
 "b02": [("golpe", "r:scary-slam-3130", 0.7), ("sombrero", "r:suspense-mystery-bass-685", 0.6), ("está", "r:soft-horror-hit-drum-564", 0.6)],
 "b03": [("barro", "r:horror-impact-773", 0.9), ("huellas", "cascos", 0.8), ("herradura", "r:deep-heartbeat-impact-498", 0.8)],
 "b04": [("hoja", "paper", 1.0), ("cuatro", "r:hard-horror-hit-drum-565", 0.9), ("luces", "r:light-switch-sound-2579", 0.8)],
 "b05": [("corredor", "r:light-switch-sound-2579", 1.0), ("cocina", "r:light-switch-sound-2579", 1.0), ("vacío", "r:horror-impact-773", 0.9), ("abierta", "creak", 1.0)],
 "b06": [("calle", "cascos", 0.7), ("caballo", "relincho", 0.7), ("cadenas", "cadenas", 0.9), ("faroles", "r:horror-impact-773", 1.0)],
 "b07": [("abuela", "r:soft-horror-hit-drum-564", 0.7), ("descalza", "r:suspense-mystery-bass-685", 0.7), ("cara", "r:deep-heartbeat-impact-498", 0.9)],
 "b08": [("quita", "r:ghostly-whoosh-passing-2623", 0.7), ("ella", "r:horror-impact-773", 0.9), ("quieta", "r:human-single-heart-beat-490", 0.8)],
 "b09": [("voltean", "growl", 0.9), ("cadenas", "cadenas", 1.0)] + scare("encima") + [("encima", "ladrido", 1.0)],
 "b10": [("Cierras", "r:scary-slam-3130", 1.0), ("tiempo", "cadenas", 1.0), ("tiempo", "knock", 1.0)],
 "b11": [("cinco", "r:deep-heartbeat-impact-498", 0.7), ("abuela", "cadenas", 0.3)],
 "c01": [("Sales", "creak", 0.9), ("sola", "r:soft-horror-hit-drum-564", 0.6)],
 "c02": [("calle", "cascos", 0.5), ("perros", "growl", 0.5), ("quietos", "r:suspense-mystery-bass-685", 0.8), ("está", "r:horror-impact-773", 0.9)],
 "c03": [("quitas", "r:ghostly-whoosh-passing-2623", 0.7), ("ella", "r:deep-heartbeat-impact-498", 0.8)] + scare("sonriéndote"),
 "c04": [("cara", "r:horror-impact-773", 0.8), ("reloj", "campana", 1.0), ("iglesia", "r:suspense-mystery-bass-685", 0.6), ("punto", "r:deep-dark-horror-drum-557", 0.9), ("despertaste", "r:cinematic-suspense-swell-786", 0.7)],
 "c05": [("hoja", "paper", 1.0), ("cinco", "r:hard-horror-hit-drum-565", 0.9), ("despertado", "r:horror-impact-773", 1.0)],
 "c06": [("Nunca", "r:horror-movie-transition-2906", 0.9), ("cama", "r:soft-horror-hit-drum-564", 0.7), ("pecho", "r:deep-dark-horror-drum-557", 0.9)],
 "c07": [("dedo", "r:human-single-heart-beat-490", 0.9), ("mueve", "r:horror-impact-773", 1.0)],
 "c08": [("mijo", "r:terrifying-creature-breath-2234", 0.8), ("ojos", "r:cinematic-suspense-swell-786", 0.6)],
 "c09": scare("abres"),
 "c10": [("seis", "r:soft-horror-hit-drum-564", 0.7), ("chocolate", "r:human-single-heart-beat-490", 0.6), ("abiertos", "r:horror-impact-773", 1.0)],
 "c11": [("despertar", "r:deep-dark-horror-drum-557", 0.8), ("herradura", "cascos", 0.6)],
 "c12": [("diciembre", "campana", 0.6), ("arriba", "r:terror-sweep-of-darkness-2630", 0.8)],
}
MUSIC = {
 1: [("a01", "amb:dark-cinematic-room-tone-3081+cinematic-heartbeat-ambience-497"), ("a05", "amb:horror-ambience-2482+night-crickets-near-the-swamp-1782"),
     ("a07", "amb:horror-synth-tension-648+night-crickets-near-the-swamp-1782"), ("a09", "amb:dark-cinematic-room-tone-3081+cinematic-heartbeat-ambience-497"),
     ("a12", "amb:creepy-tomb-ambience-2500+cinematic-heartbeat-ambience-497")],
 2: [("b01", "amb:cinematic-suspense-ambience-2510+cinematic-heartbeat-ambience-497"), ("b04", "amb:dark-cinematic-room-tone-3081+horror-ambience-2482"),
     ("b06", "amb:horror-synth-tension-648+night-crickets-near-the-swamp-1782"), ("b09", "amb:horror-synth-tension-648+cinematic-heartbeat-ambience-497"),
     ("b11", "amb:creepy-tomb-ambience-2500+cinematic-heartbeat-ambience-497")],
 3: [("c01", "amb:horror-synth-tension-648+night-crickets-near-the-swamp-1782"), ("c04", "amb:creepy-tomb-ambience-2500+cinematic-suspense-ambience-2510"),
     ("c06", "amb:dark-cinematic-room-tone-3081+cinematic-heartbeat-ambience-497"), ("c10", "amb:summer-night-crickets-loop-1789+creepy-tomb-ambience-2500"),
     ("c13", "amb:creepy-tomb-ambience-2500")],
}
SILENCE = {1: [("a02", "mirarte", 1.0)], 2: [("b09", "encima", 1.0)], 3: [("c03", "sonriéndote", 1.0), ("c09", "abres", 1.2)]}
