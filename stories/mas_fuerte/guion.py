# «¿Qué pasaría si cada día fueras 10 % más fuerte?» — formato nuevo QUÉ PASARÍA SI (historia en segunda persona con inicio, nudo y desenlace).
# Diego 26-dic: «haz como qué pasaría si cada día tuvieras más fuerza… como si contaras una historia, que te meterías a boxear para sacarle ventaja,
# con inicio, nudo, desenlace». Referencia de formato (NO de personajes): videos «what if» con narrador, escalada y cortes rápidos.
# Personajes 100 % propios: TÚ (gorra al revés, hoodie) y el rival (calvo, bigote). Extra del domingo 27-dic, 4:00 p. m.
# Cuentas (interés compuesto, 10 % diario): día 7 ≈ ×1,95 · día 30 ≈ ×17,4 · día 60 ≈ ×304 · día 100 ≈ ×13 781.
# NOTA: gancho 5 · curiosidad 5 · escalada 5 · giro 5 · detalles 4 · volver a ver 4 = 28/30
STYLE = "3d"
PERFIL = "estadio"
SNR_VOZ = 15
VEL = 1.12
TITLE = ("¿Qué pasaría si cada día fueras 10 % más fuerte?", "")
PARTS = {
1: [
 ("q01", "N", "¿Qué pasaría si cada mañana despertaras un diez por ciento más fuerte? El primer día solo abres el frasco que nadie podía.", 0.3),
 ("q02", "N", "Al día siete ya tienes el doble de fuerza, y se te ocurre la idea perfecta: meterte a boxear.", 0.3),
 ("q03", "N", "Día treinta: diecisiete veces más fuerte. Ganas tu primera pelea con un golpe que casi ni sientes.", 0.3),
 ("q04", "N", "Día sesenta: trescientas veces. Rompes el saco, rompes el ring… y ya nadie se quiere subir contigo.", 0.3),
 ("q05", "N", "Día cien: trece mil veces. Te dan el cinturón sin pelear, porque un golpe tuyo sería un accidente.", 0.3),
 ("q06", "N", "Hasta que una mañana no puedes ni levantar la cobija: el diez por ciento empezó a ir al revés.", 1.2),
]}
KEY = {"diez", "ciento", "fuerte?", "primer", "frasco", "siete", "doble", "boxear.", "treinta:", "diecisiete", "pelea", "golpe", "sesenta:", "trescientas",
       "saco,", "ring…", "nadie", "cien:", "trece", "mil", "cinturón", "accidente.", "mañana", "cobija:", "revés."}
ENDCARD = {1: ("", "", "", "")}
CUES = {
 "q01": [("+0.00", "r:pop_luz", 0.4), ("despertaras", "r:aves_bosque", 0.25), ("frasco", "r:pop", 0.6)],
 "q02": [("+0.00", "r:swoosh", 0.4), ("doble", "r:acierto", 0.4), ("boxear.", "r:redoble", 0.45)],
 "q03": [("+0.00", "r:redoble2", 0.45), ("Ganas", "r:punetazo", 0.9), ("Ganas", "r:golpe_silbido", 0.8), ("pelea", "r:caida_arena", 0.6), ("sientes.", "r:ovacion", 0.4)],
 "q04": [("+0.00", "r:swoosh", 0.4), ("saco,", "r:punetazo2", 0.9), ("saco,", "r:explosion", 0.4), ("ring…", "r:golpe_piso", 0.9), ("nadie", "r:abucheo", 0.35)],
 "q05": [("+0.00", "r:swoosh", 0.4), ("cinturón", "r:ovacion", 0.45), ("accidente.", "r:suspenso_golpe", 0.6)],
 "q06": [("+0.00", "r:aves_bosque", 0.25), ("mañana", "r:latido", 0.5), ("cobija:", "r:golpe_cuerpo", 0.5), ("revés.", "r:caida_bajo", 0.7)],
}
FUENTES = """
- Historia inventada (formato «¿qué pasaría si…?»). Cuentas: 1,1^7 = 1,95 · 1,1^30 = 17,45 · 1,1^60 = 304,5 · 1,1^100 = 13 780,6.
"""
