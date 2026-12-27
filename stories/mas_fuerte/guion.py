# «¿Qué pasaría si cada día fueras 10 % más fuerte?» — formato nuevo QUÉ PASARÍA SI (historia en segunda persona con inicio, nudo y desenlace).
# Diego 26-dic: «haz como qué pasaría si cada día tuvieras más fuerza… como si contaras una historia, que te meterías a boxear para sacarle ventaja,
# con inicio, nudo, desenlace». Referencia de formato (NO de personajes): videos «what if» con narrador, escalada y cortes rápidos.
# Personajes 100 % propios: TÚ (gorra al revés, hoodie) y el rival (calvo, bigote). Extra del domingo 27-dic, 4:00 p. m.
# Cuentas (interés compuesto, 10 % diario): día 7 ≈ ×1,95 · día 30 ≈ ×17,4 · día 60 ≈ ×304 · día 100 ≈ ×13 781.
# VERSIÓN 2 (Diego 26-dic 17:48: «hazlo en Blender, esa animación básica no me gustó, no hay más personajes… necesito guiones buenos y una historia que enganche»).
# Personajes 3D propios (Blender, estilo de bloques): TÚ, el ENTRENADOR, el rival de barrio, el CAMPEÓN, el árbitro y el público.
# Inicio (la regla + la cuchara) → nudo (gimnasio, peleas, el campeón) → clímax (si le pegas, lo matas) → giro (se rompe la mano contra tu cara) → cierre en bucle.
# NOTA: gancho 5 · curiosidad 5 · escalada 5 · giro 5 · detalles 4 · volver a ver 5 = 29/30
STYLE = "3d"
PERFIL = "estadio"
SNR_VOZ = 15
VEL = 1.08
TITLE = ("¿Qué pasaría si cada día fueras 10 % más fuerte?", "")
PARTS = {
1: [
 ("m01", "N", "¿Y si cada mañana despertaras un diez por ciento más fuerte? Al día siete, doblas la cuchara sin querer.", 0.3),
 ("m02", "N", "Te metes a boxear. El entrenador se ríe… hasta que revientas el saco de un golpe.", 0.3),
 ("m03", "N", "Día treinta: diecisiete veces más fuerte. Ganas cada pelea en un segundo.", 0.3),
 ("m04", "N", "Día sesenta: retas al campeón. Suena la campana… y entiendes algo: si le pegas, lo matas.", 0.3),
 ("m05", "N", "Así que bajas los brazos. Él te lanza su mejor golpe… y se rompe la mano contra tu cara.", 0.3),
 ("m06", "N", "Ganas sin tirar un solo golpe. Y mañana… vas a ser un diez por ciento más fuerte.", 1.2),
]}
KEY = {"diez", "ciento", "fuerte?", "siete,", "cuchara", "boxear.", "entrenador", "ríe…", "revientas", "saco", "golpe.", "treinta:", "diecisiete", "pelea", "segundo.", "sesenta:", "campeón.", "campana…", "pegas,", "matas.", "brazos.", "mejor", "mano", "cara.", "ganas", "solo", "mañana…", "fuerte."}
ENDCARD = {1: ("", "", "", "")}
CUES = {
 "m01": [("+0.00", "r:aves_bosque", 0.25), ("diez", "r:acierto", 0.35), ("cuchara", "r:hueso", 0.6)],
 "m02": [("+0.00", "r:swoosh", 0.4), ("ríe…", "r:gente_casa", 0.3), ("revientas", "r:punetazo", 0.9), ("saco", "r:explosion", 0.45)],
 "m03": [("+0.00", "r:redoble", 0.45), ("Ganas", "r:punetazo2", 0.9), ("Ganas", "r:golpe_silbido", 0.8), ("pelea", "r:caida_arena", 0.6), ("segundo.", "r:ovacion", 0.45)],
 "m04": [("+0.00", "r:estadio", 0.4), ("campana…", "r:reloj_campanada", 0.7), ("entiendes", "r:latido", 0.6), ("matas.", "r:suspenso_golpe", 0.7)],
 "m05": [("+0.00", "r:latido", 0.4), ("lanza", "r:golpe_silbido", 0.7), ("mano", "r:hueso", 0.9), ("mano", "r:punetazo", 0.6), ("cara.", "r:multitud_grita", 0.45)],
 "m06": [("+0.00", "r:ovacion", 0.5), ("Ganas", "r:pirotecnia", 0.4), ("mañana…", "r:latido", 0.5), ("fuerte.", "r:caida_bajo", 0.7)],
}
FUENTES = """
- Historia inventada (formato «¿qué pasaría si…?»). Cuentas: 1,1^7 = 1,95 · 1,1^30 = 17,45 · 1,1^60 = 304,5.
"""
