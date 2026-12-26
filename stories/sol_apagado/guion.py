# «El Sol se apagó» — PREGUNTA GANCHO (1g, 1.ª franja 12:30), lunes 28-dic-2026.
# TENDENCIA: «doomsday» / fin del mundo (Avengers: Doomsday, estreno del mes; el sonido «The End of the World» sube en TikTok esta semana).
#   Tema propio: el fin del mundo más silencioso. Nada de la película. Español neutro, sin país.
# DATOS de la semana: lo que más retiene es la pregunta con número sobre TI (mosquitos 52 %, hormigas 48 %) → «¿cuánto tardas en notarlo?».
# Fórmula copiada (no la historia): pregunta en el primer segundo y el video se acaba cuando se responde + una sorpresa extra (estilo Zack D. Films).
# 10 ganchos probados: 1) Si el Sol se apagara ahora, ¿cuánto tardarías en darte cuenta? 2) El Sol que ves por tu ventana podría no existir.
#   3) Hay un fin del mundo que nadie notaría en ocho minutos. 4) Doomsday: el Sol se apaga mientras ves esto. 5) Si el Sol se apaga, ¿cuántos días aguantas?
#   6) El fin del mundo más silencioso. 7) El Sol acaba de apagarse y tú todavía no lo sabes. 8) Tu sombra sigue en el piso… pero el Sol ya no está.
#   9) ¿Qué es lo primero que se apaga si el Sol muere? 10) Este video dura más que la luz que te queda.
#   ELEGIDO: 7 + 8 (te mete, imagen concreta —tu sombra—, pregunta que se responde a los 12 s y una sorpresa al final).
# 5 piezas: gancho (s01) · contexto/escena (s01-s02) · escalada (cielo → Luna → frío) · giro (el Sol que ves es de hace 8 min) · bucle (cuadro 0 = la ventana con el Sol).
# NOTA: gancho 5 · curiosidad 5 · escalada 4 · giro 5 · detalles 4 · volver a ver 5 = 28/30
STYLE = "3d"
PERFIL = "sol_apagado"
SNR_VOZ = 15
VEL = 1.03
TITLE = ("¿Cuánto tardas en notar que el Sol se apagó?", "")
PARTS = {
1: [
 ("s01", "N", "El Sol acaba de apagarse… y tu sombra sigue ahí en el piso. ¿Cuánto tardas en notarlo?", 0.4),
 ("s02", "N", "Pasan cinco minutos y las plantas siguen comiendo luz de un Sol que ya no existe.", 0.3),
 ("s03", "N", "A los ocho minutos y veinte segundos, el cielo se apaga. Sin aviso.", 0.45),
 ("s04", "N", "Un par de segundos después se apaga la Luna, porque solo brillaba con su luz.", 0.3),
 ("s05", "N", "El primer día pierdes veinte grados. Al tercero, casi todo el planeta está bajo cero.", 0.4),
 ("s06", "N", "Y lo raro: el Sol que ves ahora por tu ventana… es de hace ocho minutos.", 0.35),
 ("s07", "N", "Nadie te asegura que siga ahí.", 1.0),
]}
KEY = {"sol", "apagarse", "sombra", "piso", "cuánto", "notarlo", "cinco", "minutos", "plantas", "luz", "existe", "ocho", "veinte", "segundos", "cielo", "apaga",
       "aviso", "luna", "día", "grados", "tercero", "planeta", "cero", "ventana", "nadie", "ahí"}
ENDCARD = {1: ("", "", "", "")}
# Diseño de sonido escena por escena (lo que se VE con "+s"; lo que se NOMBRA con la palabra). Sin tambores de terror (perfil SUAVE).
CUES = {
 # cuadro 0: el Sol ya está apagado arriba (clic de interruptor de la entrada) y la última luz viaja; el cartel aparece
 "s01": [("+0.05", "r:revela", 0.35), ("+0.60", "reloj_avanza", 0.35), ("cuánto", "pop", 0.35)],
 # zoom a la planta; el cronómetro corre rápido hasta 5:00
 "s02": [("+0.00", "r:swoosh", 0.35), ("+0.30", "reloj_avanza", 0.4), ("plantas", "pop", 0.35), ("existe", "pop", 0.35)],
 # 8:20: se apaga el cielo de golpe (interruptor + caída grave suave) y Nora levanta la cabeza
 "s03": [("ocho", "pop", 0.4), ("apaga", "r:light-switch-sound-2579", 1.0), ("apaga", "r:caida_bajo#1.0", 0.3), ("aviso", "pop", 0.3)],
 # la Luna se apaga un par de segundos después
 "s04": [("+0.00", "r:swoosh", 0.3), ("Luna", "r:light-switch-sound-2579", 0.6), ("solo", "pop", 0.3)],
 # el frío: el termómetro baja, el vidrio se escarcha, la Tierra se pone blanca
 "s05": [("primer", "pop", 0.3), ("veinte", "hielo", 0.45), ("tercero", "hielo", 0.6), ("cero", "pop", 0.3)],
 # vuelve el día de hoy: zoom al Sol de tu ventana
 "s06": [("+0.00", "r:revela", 0.4), ("+0.60", "r:swoosh", 0.35), ("ocho", "pop", 0.4)],
 # el «?» parpadea en el Sol de arriba (bucle al cuadro 0)
 "s07": [("+0.00", "r:tic_tac#2.2", 0.35), ("asegura", "r:light-switch-sound-2579", 0.45)],
}
# capas: pájaros de día afuera (hasta que se apaga el cielo), viento del frío, pájaros otra vez en el «ahora»
MUSIC = {1: [("s01", "amb:aves_bosque"), ("s04", None), ("s05", "amb:viento"), ("s06", "amb:aves_bosque"), ("s07", None)]}
FUENTES = """
- La luz del Sol tarda 8 min 20 s en llegar a la Tierra: nadie sabría que se apagó hasta entonces; la Luna también se apagaría (solo refleja la luz del Sol);
  la Tierra se enfriaría unos 20 °C por cada 24 horas y en 2–3 días casi todo el mundo quedaría bajo cero (Michael Summers, George Mason University, en
  Live Science, «What would happen to Earth if the sun suddenly vanished?»).
- La Luna está a ~1,3 segundos-luz de la Tierra: se apaga uno o dos segundos después que el cielo (según la fase).
- La fotosíntesis se detiene apenas deja de llegar la luz (Popular Science, «If the sun went out, how long could life on Earth survive?», 2013).
- Tendencia: «Avengers: Doomsday» se estrenó el 18-dic-2026 (récord de preventas y 975 millones en el estreno mundial, El Comercio / Forbes Argentina);
  en yotrends.ai (25-dic) el sonido «The End of the World» de la película es el que más sube en TikTok. No se usa nada de la película.
"""
