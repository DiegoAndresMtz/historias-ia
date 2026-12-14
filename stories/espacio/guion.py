# «¿Cuántos segundos aguantarías en el espacio sin traje?» — formato PREGUNTA GANCHO (1g, 1.ª franja), para el 15-dic.
# Por qué ahora: las preguntas de supervivencia «¿cuánto aguantarías…? / would you survive…?» siguen entre los formatos de debate
# más comentados de TikTok (después del trend «100 hombres vs. 1 gorila»); cada video cierra pidiendo un número en comentarios.
# Se copia la FÓRMULA (pregunta → mitos → línea de tiempo segundo a segundo → caso real → «comenta tu número»), no un video de otro creador.
# Un solo video, sin partes. Sin sustos. Voces: N narrador.
STYLE = "3d"
PERFIL = "espacio"   # sonido real acorde al contenido (engine/sonidos.py)          # mezcla fuerte con sonidos reales
TITLE = ("¿Cuánto aguantarías en el espacio sin traje?", "")

PARTS = {
1: [
 ("e01", "N", "Si te sacan al espacio sin traje, ¿cuántos segundos aguantarías? No explotas.", 0.2),
 ("e04", "N", "Lo que te mata es aguantar la respiración: el aire se expande y te puede romper los pulmones. Hay que soltarlo.", 0.3),
 ("e06", "N", "A un técnico de la NASA le pasó en una cámara de vacío. Lo último que sintió: su saliva hirviendo.", 0.3),
 ("e07", "N", "Se desmayó entre los doce y los quince segundos. Le volvieron a meter aire... y sobrevivió.", 0.3),
 ("e10", "N", "Tienes unos quince segundos para salvarte solo, y menos de dos minutos para que te rescaten.", 0.3),
 ("e11", "N", "¿Y tú cuántos aguantarías? Comenta tu número.", 1.0),
],
}
KEY = {"espacio", "segundos", "explotas", "elástica", "hinchas", "revientas", "congelas", "calor", "respiración", "pulmones", "saliva", "hervir",
       "nasa", "sesenta", "cinco", "desmayó", "doce", "quince", "sobrevivió", "minuto", "sangre", "noventa", "dos", "minutos", "rescate", "comenta", "número"}
ENDCARD = {1: ("¿CUÁNTOS SEGUNDOS?", "", "", "COMENTA TU NÚMERO · SÍGUEME")}
CUES = {
 "e01": [("espacio", "r:sci_whoosh", 0.8), ("explotas", "r:impacto_espacio", 0.8)],
 "e02": [("hinchas", "r:sci_swell", 0.6), ("revientas", "r:pop", 0.6)],
 "e03": [("congelas", "r:sci_swell", 0.5)],
 "e04": [("respiración", "r:respirador", 0.8), ("pulmones", "r:tambor_scifi", 0.8), ("soltarlo", "r:sci_paso", 0.6)],
 "e05": [("hervir", "r:burbujas", 0.7)],
 "e06": [("NASA", "r:radio_astronauta", 0.7), ("hirviendo", "r:burbujas", 0.5)],
 "e07": [("desmayó", "r:latido", 0.9), ("sobrevivió", "r:respirador", 0.6)],
 "e08": [("sangre", "r:latido", 0.6)],
 "e09": [("noventa", "r:alarma", 0.4), ("murieron", "r:caida_bajo", 0.7)],
 "e10": [("quince", "r:bloop", 0.5), ("dos", "r:bloop", 0.5)],
}
MUSIC = {1: [("e01", None), ("e04", "amb:respirador"), ("e06", "amb:radio_astronauta"), ("e07", None)]}
FUENTES = """
- No explotas; la piel elástica aguanta aunque el cuerpo se hincha; no te congelas de inmediato (el vacío casi no conduce el calor);
  no aguantar la respiración porque el aire que se expande rompe los pulmones; inconsciencia en 10–15 s (Stefaan de Mey, ESA, en Space.com:
  «How long could you survive in space without a spacesuit?»).
- Accidente de 1965 en el Centro Espacial Johnson (Houston): un técnico en una cámara de vacío se desmayó a los 12–15 s; lo último que recordó fue
  la humedad de su lengua empezando a hervir; represurizado, sobrevivió. Perros (Brooks Air Force Base, 1965): hasta 90 s siempre sobrevivieron;
  con 2 min o más muchos murieron. La circulación prácticamente se detiene después de ~1 min (Scientific American,
  «Survival in Space Unprotected Is Possible—Briefly»).
"""
