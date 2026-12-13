# «¿Cuántos segundos aguantarías en el espacio sin traje?» — formato PREGUNTA GANCHO (1g, 1.ª franja), para el 15-dic.
# Por qué ahora: las preguntas de supervivencia «¿cuánto aguantarías…? / would you survive…?» siguen entre los formatos de debate
# más comentados de TikTok (después del trend «100 hombres vs. 1 gorila»); cada video cierra pidiendo un número en comentarios.
# Se copia la FÓRMULA (pregunta → mitos → línea de tiempo segundo a segundo → caso real → «comenta tu número»), no un video de otro creador.
# Un solo video, sin partes. Sin sustos. Voces: N narrador.
STYLE = "3d"          # mezcla fuerte con sonidos reales
TITLE = ("¿Cuánto aguantarías en el espacio sin traje?", "")

PARTS = {
1: [
 ("e01", "N", "Si te sacan al espacio sin traje, ¿cuántos segundos aguantarías? Primero lo primero: no explotas.", 0.4),
 ("e02", "N", "Tu piel es tan elástica que aguanta. Te hinchas, sí... pero no revientas como en las películas.", 0.4),
 ("e03", "N", "Tampoco te congelas de una: en el vacío casi no hay nada que te robe el calor.", 0.4),
 ("e04", "N", "El error que te mata es otro: aguantar la respiración. El aire se expande y te puede romper los pulmones. Hay que soltarlo.", 0.5),
 ("e05", "N", "Segundos después, la saliva de tu lengua empieza a hervir.", 0.4),
 ("e06", "N", "Esto le pasó de verdad a un técnico de la NASA en mil novecientos sesenta y cinco, dentro de una cámara de vacío. Lo último que recordó fue eso: la saliva hirviendo.", 0.4),
 ("e07", "N", "Se desmayó entre los doce y los quince segundos. Le volvieron a meter aire... y sobrevivió.", 0.5),
 ("e08", "N", "Al minuto, tu sangre casi deja de circular.", 0.4),
 ("e09", "N", "En pruebas de esa época, perros que estuvieron hasta noventa segundos en el vacío sobrevivieron. Con dos minutos o más, muchos murieron.", 0.5),
 ("e10", "N", "O sea: tienes unos quince segundos para salvarte tú solo... y menos de dos minutos para que alguien te rescate.", 0.6),
 ("e11", "N", "¿Y tú cuántos segundos crees que aguantarías? Comenta tu número. Y sígueme para más preguntas como esta.", 1.6),
],
}
KEY = {"espacio", "segundos", "explotas", "elástica", "hinchas", "revientas", "congelas", "calor", "respiración", "pulmones", "saliva", "hervir",
       "nasa", "sesenta", "cinco", "desmayó", "doce", "quince", "sobrevivió", "minuto", "sangre", "noventa", "dos", "minutos", "rescate", "comenta", "número"}
ENDCARD = {1: ("¿CUÁNTOS SEGUNDOS?", "", "", "COMENTA TU NÚMERO · SÍGUEME")}
CUES = {
 "e01": [("espacio", "r:ghostly-whoosh-passing-2623", 0.8), ("explotas", "r:hard-horror-hit-drum-565", 0.8)],
 "e02": [("hinchas", "r:cinematic-suspense-swell-786", 0.6), ("revientas", "pop", 0.7)],
 "e03": [("congelas", "r:soft-horror-hit-drum-564", 0.6)],
 "e04": [("respiración", "r:human-single-heart-beat-490", 0.8), ("pulmones", "r:hard-horror-hit-drum-565", 0.8), ("soltarlo", "whoosh", 0.6)],
 "e05": [("hervir", "burbujas", 0.8)],
 "e06": [("NASA", "r:horror-radio-signal-transmission-2564", 0.4), ("hirviendo", "burbujas", 0.6)],
 "e07": [("desmayó", "r:deep-heartbeat-impact-498", 0.9), ("sobrevivió", "r:horror-movie-transition-2906", 0.6)],
 "e08": [("sangre", "r:cinematic-heartbeat-ambience-497", 0.6)],
 "e09": [("noventa", "r:soft-horror-hit-drum-564", 0.6), ("murieron", "r:suspense-mystery-bass-685", 0.7)],
 "e10": [("quince", "ping", 0.5), ("dos", "ping", 0.5)],
}
MUSIC = {1: [("e01", "beat2"), ("e04", "amb:dark-cinematic-room-tone-3081"), ("e06", "beat2"), ("e09", "amb:cinematic-suspense-ambience-2510"), ("e11", "beat2")]}
FUENTES = """
- No explotas; la piel elástica aguanta aunque el cuerpo se hincha; no te congelas de inmediato (el vacío casi no conduce el calor);
  no aguantar la respiración porque el aire que se expande rompe los pulmones; inconsciencia en 10–15 s (Stefaan de Mey, ESA, en Space.com:
  «How long could you survive in space without a spacesuit?»).
- Accidente de 1965 en el Centro Espacial Johnson (Houston): un técnico en una cámara de vacío se desmayó a los 12–15 s; lo último que recordó fue
  la humedad de su lengua empezando a hervir; represurizado, sobrevivió. Perros (Brooks Air Force Base, 1965): hasta 90 s siempre sobrevivieron;
  con 2 min o más muchos murieron. La circulación prácticamente se detiene después de ~1 min (Scientific American,
  «Survival in Space Unprotected Is Possible—Briefly»).
"""
