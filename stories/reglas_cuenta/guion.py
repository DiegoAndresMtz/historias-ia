# «Las reglas de la cuenta» — formato 1f (vector plano + reglas con cuenta regresiva).
# Tendencia (11-dic-2026): «Crampfire», la cuenta de TikTok de videos raros hechos con IA que se hizo viral a finales de noviembre
# y que muchos juraban que «no la manejaba un humano» (la borraron y la teoría creció: TV Azteca, 1-dic-2026), + el viejo
# «si ves a alguien idéntico a ti, escóndete» (mimic) + «encontré videos de mi casa grabados desde adentro» (found footage).
# Se copia la FÓRMULA (cuenta misteriosa que sube videos de TU casa cada vez más cerca + reglas en la descripción + mimic),
# no la historia: la cuenta «ya te vi», el apartamento de Bogotá, Tomás, la mamá enfermera y el giro son originales.
# Giro: la regla 5 escondida al final de la descripción: «la cuenta se va cuando tenga un dueño nuevo».
# Final cerrado y trágico: tocas tu nombre para salvar a Tomás; la cosa te mete en la pantalla; tu mamá encuentra a Tomás
# debajo de la cama; la cuenta desaparece y desde esa noche el que está parado en tu ventana a las tres eres tú (el del primer video).
# Voces: N narrador, B la cosa imitando a tu mamá (detrás de la puerta), K Tomás (7 años), J la cosa imitando a Tomás.
STYLE = "3d"          # mezcla de sonido fuerte (efectos reales)
PERFIL = "casa_noche"   # sonido real acorde al contenido (engine/sonidos.py)
TITLE = ("Las reglas de la cuenta", "")

PARTS = {
1: [
 ("a01", "N", "Son las tres de la mañana y te sale un video de tu ventana, grabado desde la calle hace un minuto.", 0.4),
 ("a02", "N", "Haces zoom. En tu ventana hay alguien parado, mirando la cámara. Pero tú estás acostado en tu cama.", 0.9),
 ("a03", "N", "Tu mamá está de turno hasta las seis. Tomás, tu hermanito, duerme en el otro cuarto.", 0.4),
 ("a04", "N", "La cuenta se llama ya te vi. Tiene un solo seguidor: tú.", 0.4),
 ("a05", "N", "En la descripción hay reglas. Regla número uno: no le des like. Regla número dos: si sales en un video, no voltees.", 0.4),
 ("a06", "N", "Se sube otro video: tu cuarto, desde el techo. Y detrás de tu cama, algo largo y gris te está grabando.", 0.6),
 ("a08", "N", "Te llega un mensaje de tu mamá: ábreme, se me quedaron las llaves. Y tocan la puerta.", 0.4),
 ("a09", "B", "Mijo, ábrame, que hace mucho frío.", 0.5),
 ("a10", "N", "Por la mirilla está tu mamá. Pero ella se fue en uniforme... y esta tiene bata y rulos.", 0.4),
 ("a11", "N", "Regla número tres: nadie que te escriba esta noche es quien dice ser.", 0.5),
 ("a12", "N", "Te quedan diez segundos. ¿Qué haces? Opción A: le abres a tu mamá. Opción B: corres al cuarto de Tomás sin voltear. Comenta A o B. La parte dos sale hoy.", 1.8),
],
2: [
 ("b01", "N", "Corres al cuarto de Tomás sin voltear. Detrás de ti, algo camina al mismo ritmo que tú.", 0.4),
 ("b02", "N", "Tomás está despierto, sentado en la cama, con la tableta en la mano.", 0.3),
 ("b03", "K", "Me salió un video tuyo... y le di like.", 0.6),
 ("b04", "N", "Regla número uno. Y la cuenta ahora tiene dos seguidores.", 0.4),
 ("b05", "N", "En la descripción aparece una regla nueva. Regla número cuatro: si los videos salen de tu propio celular, apágalo.", 0.4),
 ("b06", "N", "La lucecita de tu cámara se prende sola. Se sube un video: son ustedes dos, grabados desde el techo.", 0.4),
 ("b07", "N", "Tomás mira para arriba.", 0.9),
 ("b08", "N", "Apagas los dos celulares y lo abrazas. Todo queda negro. Y encima de la cama, algo respira.", 0.5),
 ("b09", "N", "Entonces, desde la sala, se oye la voz de Tomás.", 0.3),
 ("b10", "J", "¡Ayúdame! ¡Me tiene!", 0.6),
 ("b11", "N", "Pero Tomás está aquí, apretándote la mano. ¿O no?", 0.5),
 ("b12", "N", "Te quedan cinco segundos. ¿Qué haces? Opción A: prendes la linterna para ver a quién tienes de la mano. Opción B: te quedas quieto en la oscuridad. Comenta A o B. El final sale hoy.", 1.8),
],
3: [
 ("c01", "N", "Prendes la linterna del celular.", 0.4),
 ("c02", "N", "La mano es la de Tomás. Está llorando. Es él.", 0.4),
 ("c03", "N", "Pero el celular abre la aplicación solo. Está grabando. En vivo.", 0.4),
 ("c04", "N", "En la pantalla salen ustedes dos... y entre los dos, con la cara pegada a la tuya, él, sonriendo.", 0.9),
 ("c05", "N", "Al final de la descripción hay otra regla. Regla número cinco: la cuenta se va cuando tenga un dueño nuevo.", 0.5),
 ("c06", "N", "En la pantalla aparecen dos nombres. El tuyo... y el de Tomás.", 0.4),
 ("c07", "N", "Tomás estira el dedito para tocar el suyo. Tú tocas el tuyo primero.", 0.6),
 ("c08", "N", "La cosa se dobla, se mete en la pantalla... y la pantalla te jala.", 1.0),
 ("c09", "N", "A las seis llegó tu mamá. Encontró a Tomás debajo de la cama, abrazado a tu celular.", 0.4),
 ("c10", "N", "A ti no te encontraron nunca. Esa mañana, la cuenta ya te vi había desaparecido.", 0.5),
 ("c11", "N", "Pero desde esa noche, a las tres, en tu ventana hay alguien parado mirando para afuera. Eres tú.", 0.6),
 ("c12", "N", "¿Tú habrías tocado tu nombre? Opción A: sí, por mi hermanito. Opción B: no, tiro el celular por la ventana. Comenta A o B. Y sígueme para más reglas.", 2.0),
],
}

KEY = {"tres", "mañana", "video", "ventana", "calle", "minuto", "zoom", "alguien", "cámara", "cama", "mamá", "turno", "clínica", "seis",
       "tomás", "cuarto", "cuenta", "vi", "foto", "seguidor", "tú", "reglas", "uno", "like", "dos", "voltees", "techo", "celular",
       "largo", "gris", "grabando", "mensaje", "llaves", "puerta", "frío", "mirilla", "uniforme", "bata", "rulos", "tres", "nadie",
       "diez", "segundos", "ritmo", "despierto", "tableta", "seguidores", "cuatro", "apágalo", "lucecita", "sola", "arriba",
       "negro", "respira", "sala", "ayúdame", "tiene", "mano", "cinco", "linterna", "llorando", "él", "vivo", "sonriendo", "dueño",
       "nuevo", "nombres", "tuyo", "dedito", "primero", "pantalla", "jala", "debajo", "nunca", "desaparecido", "noche", "eres",
       "a", "b", "comenta"}

ENDCARD = {1: ("¿QUÉ HACES?", "Le abres a tu mamá", "Corres al cuarto de Tomás", "PARTE 2 HOY · SÍGUEME"),
           2: ("¿QUÉ HACES?", "Prendes la linterna", "Te quedas quieto en lo oscuro", "EL FINAL SALE HOY · SÍGUEME"),
           3: ("¿HABRÍAS TOCADO TU NOMBRE?", "Sí, por mi hermanito", "No, tiro el celular", "SÍGUEME PARA MÁS REGLAS")}

SCREAM = [("r:monsters-scream-1958", 1.0), ("r:scary-slam-3130", 1.0), ("r:horror-impact-773", 1.0), ("r:cinematic-orchestra-horror-chaos-640", 0.8)]
def scare(tok): return [(tok, k, g) for k, g in SCREAM]

CUES = {
 "a01": [("tres", "r:deep-heartbeat-impact-498", 0.8), ("ventana", "notif", 1.0), ("calle", "r:suspense-mystery-bass-685", 0.7), ("minuto", "r:horror-movie-transition-2906", 0.8)],
 "a02": [("zoom", "r:soft-horror-hit-drum-564", 0.7), ("alguien", "r:terrifying-creature-breath-2234", 0.6), ("cámara", "r:horror-impact-773", 0.9)] + scare("cama") + [("cama", "r:monster-glitch-growl-1024", 0.9)],
 "a03": [("turno", "r:human-single-heart-beat-490", 0.6), ("Tomás", "r:soft-horror-hit-drum-564", 0.6)],
 "a04": [("vi", "r:hard-horror-hit-drum-565", 0.9), ("foto", "r:suspense-mystery-bass-685", 0.6), ("tú", "r:horror-impact-773", 1.0)],
 "a05": [("reglas", "r:horror-movie-transition-2906", 0.7), ("uno", "r:hard-horror-hit-drum-565", 0.9), ("dos", "r:hard-horror-hit-drum-565", 0.9), ("voltees", "r:deep-heartbeat-impact-498", 0.8)],
 "a06": [("otro", "notif", 1.0), ("techo", "r:suspense-mystery-bass-685", 0.7), ("gris", "r:terrifying-creature-breath-2234", 0.8), ("grabando", "rec", 1.0), ("grabando", "r:horror-impact-773", 1.0), ("grabando", "r:cinematic-suspense-swell-786", 0.6)],
 "a08": [("mensaje", "buzz", 1.0), ("llaves", "r:soft-horror-hit-drum-564", 0.6), ("tocan", "knock", 1.0)],
 "a09": [("Mijo", "r:terrifying-creature-breath-2234", 0.5), ("frío", "r:ghostly-whoosh-passing-2623", 0.6)],
 "a10": [("mirilla", "r:suspense-mystery-bass-685", 0.7), ("uniforme", "r:soft-horror-hit-drum-564", 0.7), ("rulos", "r:horror-impact-773", 1.0)],
 "a11": [("tres", "r:hard-horror-hit-drum-565", 0.9), ("dice", "r:monster-glitch-growl-1024", 0.6)],
 "a12": [("diez", "r:deep-heartbeat-impact-498", 0.7), ("mamá", "knock", 0.4)],
 "b01": [("Corres", "steps", 0.9), ("ritmo", "steps", 0.7), ("tú", "r:horror-impact-773", 0.8)],
 "b02": [("despierto", "r:soft-horror-hit-drum-564", 0.6), ("tableta", "r:suspense-mystery-bass-685", 0.6)],
 "b03": [("like", "pop", 1.0), ("like", "r:horror-impact-773", 1.0)],
 "b04": [("uno", "r:hard-horror-hit-drum-565", 0.9), ("dos", "notif", 0.8), ("seguidores", "r:deep-dark-horror-drum-557", 0.9)],
 "b05": [("nueva", "r:horror-movie-transition-2906", 0.7), ("cuatro", "r:hard-horror-hit-drum-565", 0.9), ("apágalo", "r:deep-heartbeat-impact-498", 0.8)],
 "b06": [("lucecita", "rec", 1.0), ("sola", "r:horror-impact-773", 0.9), ("video", "notif", 0.9), ("techo", "r:terrifying-creature-breath-2234", 0.8)],
 "b07": scare("arriba") + [("arriba", "r:monster-glitch-growl-1024", 1.0)],
 "b08": [("Apagas", "r:light-switch-sound-2579", 1.0), ("negro", "r:deep-dark-horror-drum-557", 0.9), ("respira", "r:terrifying-creature-breath-2234", 1.0)],
 "b09": [("sala", "r:suspense-mystery-bass-685", 0.7), ("Tomás", "r:soft-horror-hit-drum-564", 0.7)],
 "b10": [("Ayúdame", "r:ghostly-whoosh-passing-2623", 0.8), ("tiene", "r:horror-impact-773", 1.0)],
 "b11": [("mano", "r:human-single-heart-beat-490", 0.9), ("no", "r:horror-movie-transition-2906", 0.9)],
 "b12": [("cinco", "r:deep-heartbeat-impact-498", 0.7), ("mano", "r:terrifying-creature-breath-2234", 0.3)],
 "c01": [("Prendes", "r:light-switch-sound-2579", 1.0), ("linterna", "r:soft-horror-hit-drum-564", 0.7)],
 "c02": [("Tomás", "r:human-single-heart-beat-490", 0.8), ("él", "r:soft-horror-hit-drum-564", 0.6)],
 "c03": [("aplicación", "notif", 1.0), ("grabando", "rec", 1.0), ("vivo", "r:horror-impact-773", 1.0)],
 "c04": [("pantalla", "r:suspense-mystery-bass-685", 0.7), ("tuya", "r:terrifying-creature-breath-2234", 0.9)] + scare("sonriendo"),
 "c05": [("regla", "r:horror-movie-transition-2906", 0.7), ("cinco", "r:hard-horror-hit-drum-565", 0.9), ("nuevo", "r:horror-impact-773", 1.0)],
 "c06": [("nombres", "pop", 0.8), ("tuyo", "r:soft-horror-hit-drum-564", 0.7), ("Tomás", "r:deep-heartbeat-impact-498", 0.8)],
 "c07": [("dedito", "r:human-single-heart-beat-490", 0.8), ("primero", "pop", 1.0), ("primero", "r:deep-dark-horror-drum-557", 1.0)],
 "c08": [("dobla", "r:monster-glitch-growl-1024", 0.9), ("pantalla", "r:ghostly-whoosh-passing-2623", 0.8)] + scare("jala"),
 "c09": [("seis", "r:soft-horror-hit-drum-564", 0.7), ("mamá", "creak", 0.8), ("celular", "r:horror-impact-773", 0.8)],
 "c10": [("nunca", "r:deep-dark-horror-drum-557", 0.8), ("desaparecido", "r:terror-sweep-of-darkness-2630", 0.8)],
 "c11": [("noche", "r:suspense-mystery-bass-685", 0.6), ("ventana", "r:horror-movie-transition-2906", 0.8), ("tú", "r:horror-impact-773", 1.0)],
}
MUSIC = {
 1: [("a01", "amb:dark-cinematic-room-tone-3081+cinematic-heartbeat-ambience-497"), ("a04", "amb:horror-ambience-2482+intense-rain-in-a-calm-night-1252"),
     ("a06", "amb:horror-synth-tension-648+intense-rain-in-a-calm-night-1252"), ("a08", "amb:dark-cinematic-room-tone-3081+cinematic-heartbeat-ambience-497"),
     ("a12", "amb:creepy-tomb-ambience-2500+cinematic-heartbeat-ambience-497")],
 2: [("b01", "amb:cinematic-suspense-ambience-2510+cinematic-heartbeat-ambience-497"), ("b04", "amb:dark-cinematic-room-tone-3081+horror-ambience-2482"),
     ("b06", "amb:horror-synth-tension-648+intense-rain-in-a-calm-night-1252"), ("b08", "amb:dark-cinematic-room-tone-3081+cinematic-heartbeat-ambience-497"),
     ("b12", "amb:creepy-tomb-ambience-2500+cinematic-heartbeat-ambience-497")],
 3: [("c01", "amb:horror-synth-tension-648+intense-rain-in-a-calm-night-1252"), ("c05", "amb:creepy-tomb-ambience-2500+cinematic-suspense-ambience-2510"),
     ("c08", "amb:horror-synth-tension-648+cinematic-heartbeat-ambience-497"), ("c09", "amb:intense-rain-in-a-calm-night-1252+creepy-tomb-ambience-2500"),
     ("c12", "amb:creepy-tomb-ambience-2500")],
}
SILENCE = {1: [("a02", "cama", 1.0)], 2: [("b07", "arriba", 1.1)], 3: [("c04", "sonriendo", 1.0), ("c08", "jala", 1.0)]}
