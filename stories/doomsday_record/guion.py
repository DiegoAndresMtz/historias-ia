# «Tu boleta rompió un récord» — PREGUNTA/DATO de TENDENCIA (Diego 26-dic: «Doomsday avengers»). Extra del sábado 26-dic, 4:00 p. m.
# Tema: el estreno récord de «Avengers: Doomsday» contado con cifras reales. SIN personajes, logos, pósters ni escenas de la película (derechos de autor):
# solo un cine visto por detrás, contadores, gráficas y boletas dibujadas por nosotros. El título se nombra como dato.
# Español neutro, sin país (EE. UU. solo como dato de taquilla).
# NOTA: gancho 5 · curiosidad 4 · escalada 4 · giro 5 · detalles 4 · volver a ver 4 = 26/30
STYLE = "3d"
PERFIL = "cine"
SNR_VOZ = 15
TITLE = ("Tu boleta rompió un récord", "")
PARTS = {
1: [
 ("d01", "N", "Si fuiste a ver Avengers: Doomsday este fin de semana, fuiste parte de algo que solo había pasado una vez.", 0.3),
 ("d02", "N", "En tres días hizo novecientos setenta y cinco millones de dólares en todo el mundo.", 0.3),
 ("d03", "N", "Eso son unos tres mil setecientos dólares cada segundo, de día y de noche.", 0.35),
 ("d04", "N", "En Estados Unidos fue el estreno más grande de la historia. En el mundo, solo Endgame lo supera.", 0.4),
 ("d05", "N", "Y lo más loco: es la primera película de los Avengers que la crítica reprueba.", 0.3),
 ("d06", "N", "La destrozaron… y aun así la gente llenó las salas.", 0.4),
 ("d07", "N", "Así que ya lo sabes: tu boleta también rompió un récord.", 1.3),
]}
KEY = {"avengers", "doomsday", "semana", "vez", "tres", "días", "novecientos", "setenta", "cinco", "millones", "dólares", "mundo", "mil", "setecientos",
       "segundo", "estados", "unidos", "estreno", "grande", "historia", "endgame", "supera", "primera", "crítica", "reprueba", "destrozaron", "salas", "boleta", "récord"}
ENDCARD = {1: ("", "", "", "")}
CUES = {
 "d01": [("+0.00", "r:multitud_habla", 0.35), ("vez", "r:suspenso_golpe", 0.6)],
 "d02": [("+0.20", "r:swoosh", 0.4), ("millones", "r:aterriza", 0.7), ("mundo", "r:acierto", 0.5)],
 "d03": [("+0.30", "r:tic_tac", 0.5), ("segundo", "pop", 0.5), ("noche", "pop", 0.4)],
 "d04": [("estreno", "r:ovacion", 0.45), ("Endgame", "r:aterriza", 0.6)],
 "d05": [("crítica", "r:error", 0.55), ("reprueba", "r:abucheo", 0.45)],
 "d06": [("destrozaron", "r:caida_bajo", 0.6), ("salas", "r:ovacion", 0.6)],
 "d07": [("boleta", "pop", 0.45), ("récord", "r:acierto", 0.7)],
}
SILENCE = {}
MUSIC = {}
FUENTES = """
- Taquilla del primer fin de semana: 975 millones de dólares en el mundo (365 millones en Norteamérica, el mayor estreno de la historia en la región; 610 millones en el resto del mundo),
  según Box Office (EFE/Emol, 21-dic-2026). Segundo mejor estreno mundial de la historia, solo detrás de Avengers: Endgame (Merca2.0, 2026).
- 975.000.000 / (3 días × 86.400 s) ≈ 3.761 dólares por segundo (cuenta propia).
- Crítica: primera película de los Avengers con calificación «podrida» en Rotten Tomatoes (entre 39 % y 51 % según la fecha; ComicBookMovie, FandomWire, Netflix Junkie, dic-2026).
"""
