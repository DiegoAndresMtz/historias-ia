# «¿Cuántos humanos se necesitan para ganarle a un gorila?» — formato PREGUNTA GANCHO (piloto 12-dic, orden de Diego:
# «Pueden ser datos curiosos de miedo también o datos curiosos preguntas que tengan gancho como cuántos humanos tienen que ser para ganarle a un gorila»).
# Trend «100 men vs 1 gorilla» (abril 2025, TikTok/X). Datos verificados (ver FUENTES abajo). Un solo video, sin partes. Termina pidiendo un número en comentarios.
# Voces: N narrador.
STYLE = "3d"          # mezcla fuerte con sonidos reales
PERFIL = "selva_pelea"   # selva + público; golpes reales sincronizados con la animación (tiempos @ = segundos)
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
 "g01": [("gorila", "r:rugido", 0.8), ("probar", "r:swoosh", 0.4)],
 "g02": [("kilos", "r:aterriza", 0.7), ("fuerte", "r:golpe_seco", 0.7)],
 "g03": [("león", "r:leopardo", 0.6)],
 # ronda 1: puñetazo a la barriga, manotazo, sale volando y cae
 "g04": [("uno", "r:redoble", 0.5), ("@18.45", "r:golpe_rapido", 0.7), ("@18.75", "r:manotazo", 0.8), ("@18.82", "r:golpe_silbido", 1.0),
         ("@19.62", "r:caida_arena", 0.8), ("@19.65", "r:abucheo", 0.4)],
 # ronda 2: se cuelgan, los sacude y los lanza, golpe al piso
 "g05": [("dos", "r:gente_grita", 0.5), ("@22.6", "r:rugido", 0.6), ("@23.55", "r:manotazo", 0.8), ("@24.29", "r:golpe_piso", 1.0),
         ("@24.9", "r:caida_arena", 0.6), ("@25.2", "r:caida_grava", 0.5)],
 # ronda 3: ruge y carga, rompe el círculo
 "g06": [("tres", "r:gente_grita", 0.5), ("@28.1", "r:rugido", 0.9), ("@29.2", "r:golpe_cuerpo", 0.8), ("@29.75", "r:golpe_silbido", 1.0),
         ("@30.4", "r:caida_arena", 0.7), ("@31.0", "r:caida_maleza", 0.5)],
 # ronda 4: avalancha, se le suben, forcejea y cae
 "g07": [("cuatro", "r:ovacion", 0.6), ("@34.5", "r:manotazo", 0.8), ("@36.2", "r:punetazo", 0.7), ("@36.9", "r:punetazo2", 0.7),
         ("@37.5", "r:golpe_cuerpo", 0.7), ("@38.1", "r:punetazo", 0.7), ("@38.9", "r:golpe_piso", 1.0), ("@39.2", "r:ovacion", 0.8)],
 "g08": [("heridos", "r:abucheo", 0.4)],
 "g09": [("peligro", "r:mono", 0.5)],
}
MUSIC = {1: [("g04", "amb:estadio"), ("g08", None)]}   # público solo durante las rondas
FUENTES = """
- Peso 136–220 kg (ultimatekilimanjaro.com); «hasta 10 veces más fuerte que un humano», mordida ~1300 psi «el doble que un león» (BBC Discover Wildlife).
- Velocidad ~40 km/h (a-z-animals / storyteller.travel).
- Tara Stoinski (Dian Fossey Gorilla Fund, vía NPR/USA Today): por el número, el gorila «probablemente terminaría dominado».
- Experto en vida silvestre (joe.co.uk): muchos saldrían gravemente heridos antes de dominarlo. Especies en peligro crítico (USA Today / Earth.org).
"""
