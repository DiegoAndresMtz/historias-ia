# «Viernes 13: la roca del dios del caos» — DATOS DE MIEDO (1.ª franja 12:30), lunes 28-dic-2026. Reemplaza a «El Sol se apagó» (a Diego no le gustó).
# TENDENCIA: «doomsday» / fin del mundo → el asteroide Apophis (2029). Tema propio, español neutro.
# HECHO EN 3D: todas las escenas son tomas de Blender a pantalla completa (engine/blender/apophis.py); encima solo textos grandes y subtítulos.
# 10 ganchos: 1) Un viernes 13, una roca más grande que la Torre Eiffel va a pasar rozando la Tierra. 2) Ya tiene fecha el asteroide del dios del caos.
#   3) En 2004 un asteroide tuvo 3 % de chance de chocarnos. 4) La vas a ver sin telescopio… si no vives en América. 5) Pasa más cerca que los satélites de la tele.
#   6) El asteroide que más miedo ha dado en la historia vuelve en 2029. 7) La Tierra lo va a estirar hasta que tiemble. 8) Doomsday tiene fecha: viernes 13.
#   9) Dos mil millones de personas lo van a ver. 10) ¿Qué tan cerca pasa una roca de 375 metros?
#   ELEGIDO: 1 + 4 (imagen concreta, fecha de miedo, y el bucle «te lo pierdes» al final).
# NOTA: gancho 5 · curiosidad 5 · escalada 4 · giro 5 · detalles 5 · volver a ver 4 = 28/30
STYLE = "3d"
PERFIL = "espacio"
SNR_VOZ = 15
VEL = 1.07
TITLE = ("Viernes 13: la roca del dios del caos", "")
PRON = {"Apophis": "Apófis"}
PARTS = {
1: [
 ("a01", "N", "Un viernes trece, una roca más grande que la Torre Eiffel va a pasar tan cerca… que la vas a ver sin telescopio.", 0.3),
 ("a02", "N", "Se llama Apophis, como el dios del caos. Y en 2004 tuvo casi un tres por ciento de chance de chocarnos.", 0.3),
 ("a03", "N", "Nunca un asteroide había asustado tanto.", 0.3),
 ("a04", "N", "Hoy sabemos que no choca… pero pasa más cerca que los satélites de la tele.", 0.3),
 ("a05", "N", "Tan cerca, que la Tierra lo va a estirar y apretar, y puede tener temblores y derrumbes.", 0.3),
 ("a06", "N", "Será el trece de abril de 2029. Dos mil millones de personas lo van a ver… pero si vives en América, te lo pierdes.", 1.2),
]}
KEY = {"viernes", "trece,", "roca", "torre", "eiffel", "cerca…", "telescopio.", "apophis,", "caos.", "2004", "tres", "ciento", "chocarnos.", "nunca", "asteroide",
       "asustado", "choca…", "satélites", "tele.", "estirar", "apretar,", "temblores", "derrumbes.", "abril", "2029.", "dos", "mil", "millones", "américa,", "pierdes."}
ENDCARD = {1: ("", "", "", "")}
CUES = {
 "a01": [("+0.00", "r:impacto_espacio", 0.6), ("roca", "r:sci_whoosh", 0.5), ("Eiffel", "r:golpe_seco", 0.5), ("telescopio.", "r:sci_swell", 0.5)],
 "a02": [("+0.00", "r:swoosh", 0.4), ("caos.", "r:trueno_golpe", 0.55), ("2004", "r:radio_astronauta", 0.3), ("chocarnos.", "r:alarma", 0.4)],
 "a03": [("+0.00", "r:suspenso_golpe", 0.6), ("asustado", "r:latido", 0.5)],
 "a04": [("+0.00", "r:swoosh", 0.4), ("choca…", "r:acierto", 0.4), ("satélites", "r:micro_bip", 0.5), ("tele.", "r:estatica", 0.35)],
 "a05": [("+0.00", "r:espacio_drone", 0.5), ("estirar", "r:bramido", 0.45), ("temblores", "r:caida_grava", 0.6), ("derrumbes.", "r:golpe_piso", 0.6)],
 "a06": [("+0.00", "r:noche", 0.4), ("millones", "r:multitud_grita", 0.35), ("América,", "r:suspenso_golpe", 0.6), ("pierdes.", "r:caida_bajo", 0.6)],
}
FUENTES = """
- ESA, «Apophis» (Planetary Defence): el 13 de abril de 2029 pasa a menos de 32 000 km de la superficie, mide unos 375 m, por un rato estará más cerca que los
  satélites en órbita geoestacionaria (los de la tele, a ~36 000 km), se verá a simple vista desde partes de Europa, África y Asia; en 2004 el riesgo de impacto en 2029
  llegó a 2,7 % y logró la calificación más alta de la historia en la escala de Turín; la fuerza de marea de la Tierra lo va a estirar y apretar, quizá con temblores y derrumbes;
  se llamó así por el dios egipcio del caos. Torre Eiffel: 330 m (375 m > 330 m).
- Infobae (ago-2026): más de dos mil millones de personas lo verán. Cronista: máximo acercamiento a las 21:45 UTC (en América es de día → no se ve).
"""
