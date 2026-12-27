# «El botón del olvido» — ESTILO DEFINITIVO (Diego 26-dic, 7:56 p. m.): 3D estilizado, cabezas redondas, cuerpos suaves, luz de cine.
# Guion aprobado por Diego el 26-dic a las 8:00 p. m. NO cambiar palabras sin su visto bueno.
# Pista de volver a ver: en «Bruno vive solo» hay DOS cepillos de dientes. El último plano regresa a ellos.
STYLE = "3d"
PERFIL = "boton_olvido"   # el sonido de este estilo se hace con stories/boton_olvido/sonido.py (no con engine/sfx.py)
SNR_VOZ = 15
VEL = 1.10
NIVELAR = {"N": 0.17, "P": 0.17, "V": 0.15, "M": 0.16}
TITLE = ("El botón del olvido", "")
PARTS = {
1: [
 ("s01", "N", "Este botón te da un millón de dólares.", 0.22),
 ("s01", "N", "El precio: alguien que te conoce te olvida para siempre.", 0.42),
 ("s02", "N", "Bruno vive solo.", 0.30),
 ("s03", "N", "Lo presiona sin pensarlo.", 0.80),
 ("s04", "N", "A la mañana siguiente, su vecino lo mira raro:", 0.18),
 ("s04", "P", "¿Usted es nuevo aquí?", 0.45),
 ("s05", "N", "Un millón por un vecino.", 0.18),
 ("s05", "N", "Barato.", 0.28),
 ("s05", "N", "Otra vez.", 0.35),
 ("s06", "N", "Su mejor amigo le bloquea el número.", 0.32),
 ("s07", "N", "Otra vez.", 0.30),
 ("s08", "N", "Su jefe llama a seguridad: hay un extraño en la oficina.", 0.50),
 ("s09", "N", "Bruno se ríe.", 0.22),
 ("s09", "N", "Nueve veces, nueve millones.", 0.40),
 ("s10", "N", "Llama a su mamá para contárselo.", 0.95),
 ("s11", "V", "¿Quién habla?", 2.15),
 ("s12", "N", "Esa noche tocan la puerta.", 0.75),
 ("s13", "N", "Es una mujer que no ha visto en su vida.", 0.30),
 ("s13", "N", "Está llorando.", 0.55),
 ("s14", "M", "Perdóname.", 0.35),
 ("s14", "M", "No sabía que ibas a ser tú.", 0.70),
 ("s15", "N", "Le muestra una foto de boda.", 0.45),
 ("s15", "N", "El novio es Bruno.", 0.75),
 ("s16", "N", "Y saca del bolsillo un botón igual al suyo.", 0.75),
 ("s17", "M", "Yo solo lo presioné una vez.", 2.90),
]}
KEY = set(); CUES = {}; MUSIC = {}; ENDCARD = {1: ("", "", "", "")}
