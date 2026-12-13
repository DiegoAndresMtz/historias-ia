# «¿Cuántos humanos se necesitan para ganarle a un gorila?» — formato PREGUNTA GANCHO (piloto 12-dic, orden de Diego:
# «Pueden ser datos curiosos de miedo también o datos curiosos preguntas que tengan gancho como cuántos humanos tienen que ser para ganarle a un gorila»).
# Trend «100 men vs 1 gorilla» (abril 2025, TikTok/X). Datos verificados (ver FUENTES abajo). Un solo video, sin partes. Termina pidiendo un número en comentarios.
# Voces: N narrador.
STYLE = "3d"          # mezcla fuerte con sonidos reales
TITLE = ("¿Cuántos humanos para ganarle a un gorila?", "")

PARTS = {
1: [
 ("g01", "N", "¿Cuántas personas se necesitan para ganarle a un gorila? Uno no. Ni diez. Vamos a probar.", 0.3),
 ("g02", "N", "Un gorila espalda plateada pesa hasta doscientos veinte kilos, y puede ser hasta diez veces más fuerte que un hombre.", 0.35),
 ("g03", "N", "Su mordida es el doble de fuerte que la de un león.", 0.4),
 ("g04", "N", "Ronda uno: un hombre contra el gorila. Duró dos segundos.", 0.5),
 ("g05", "N", "Ronda dos: diez hombres. Nadie le puede sujetar los brazos, y los lanza como si fueran muñecos.", 0.5),
 ("g06", "N", "Ronda tres: treinta. Lo rodean... pero corre a casi cuarenta kilómetros por hora y rompe el círculo.", 0.5),
 ("g07", "N", "Ronda cuatro: cien. Según expertos en primates, con tantos, el gorila probablemente terminaría dominado por puro número.", 0.4),
 ("g08", "N", "Pero muchos saldrían muy heridos antes de lograrlo.", 0.6),
 ("g09", "N", "Y en la vida real, el que está en peligro es él: varias especies de gorila están en peligro crítico.", 0.5),
 ("g10", "N", "Entonces, ¿cuántos crees tú que se necesitan? Comenta tu número. Y sígueme para más preguntas como esta.", 1.6),
],
}
KEY = {"gorila", "uno", "diez", "doscientos", "veinte", "kilos", "fuerte", "doble", "león", "ronda", "dos", "segundos", "muñecos",
       "treinta", "cuarenta", "círculo", "cien", "número", "heridos", "peligro", "crítico", "cuántos", "comenta"}
ENDCARD = {1: ("¿CUÁNTOS SE NECESITAN?", "", "", "COMENTA TU NÚMERO · SÍGUEME")}
CUES = {
 "g01": [("gorila", "r:deep-dark-horror-drum-557", 0.8), ("probar", "r:ghostly-whoosh-passing-2623", 0.6)],
 "g02": [("kilos", "r:soft-horror-hit-drum-564", 0.8), ("fuerte", "r:hard-horror-hit-drum-565", 0.8)],
 "g03": [("león", "r:monster-glitch-growl-1024", 0.7)],
 "g04": [("uno", "r:horror-movie-transition-2906", 0.7), ("segundos", "r:scary-slam-3130", 0.9)],
 "g05": [("dos", "r:horror-movie-transition-2906", 0.7), ("muñecos", "r:ghostly-whoosh-passing-2623", 0.8), ("muñecos", "r:soft-horror-hit-drum-564", 0.8)],
 "g06": [("tres", "r:horror-movie-transition-2906", 0.7), ("corre", "r:terror-sweep-of-darkness-2630", 0.6), ("círculo", "r:hard-horror-hit-drum-565", 0.9)],
 "g07": [("cuatro", "r:horror-movie-transition-2906", 0.7), ("número", "r:deep-heartbeat-impact-498", 0.9)],
 "g08": [("heridos", "r:soft-horror-hit-drum-564", 0.6)],
 "g09": [("peligro", "r:suspense-mystery-bass-685", 0.7)],
}
MUSIC = {1: [("g01", "beat"), ("g08", "amb:cinematic-suspense-ambience-2510"), ("g10", "beat")]}
FUENTES = """
- Peso 136–220 kg (ultimatekilimanjaro.com); «hasta 10 veces más fuerte que un humano», mordida ~1300 psi «el doble que un león» (BBC Discover Wildlife).
- Velocidad ~40 km/h (a-z-animals / storyteller.travel).
- Tara Stoinski (Dian Fossey Gorilla Fund, vía NPR/USA Today): por el número, el gorila «probablemente terminaría dominado».
- Experto en vida silvestre (joe.co.uk): muchos saldrían gravemente heridos antes de dominarlo. Especies en peligro crítico (USA Today / Earth.org).
"""
