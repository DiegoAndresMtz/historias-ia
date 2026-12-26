# «4 detalles de Avengers: Doomsday que se te pasaron» (CON SPOILERS) — DATOS CURIOSOS de TENDENCIA, extra del sábado 26-dic, 4:00 p. m.
# Diego 26-dic: «datos muy obvios, nada de lo que pasó en la película», «cero dinámico», quiere ver personajes.
# NO se dibuja a ningún personaje de Marvel (ni Iron Man, ni Doom, ni nadie) ni fotos de la película o actores: el protagonista en pantalla es un FAN
# nuestro en el cine que reacciona a cada detalle; los objetos (reloj, casco roto, cápsula) son diseños propios genéricos.
# Cuenta regresiva 4→1, bucle abierto desde el segundo 0 («el último te pone la piel de gallina»), corte cada 1–3 s.
# NOTA: gancho 5 · curiosidad 5 · escalada 4 · giro 5 · detalles 5 · volver a ver 4 = 28/30
STYLE = "3d"
PERFIL = "cine"
SNR_VOZ = 15
VEL = 1.08
TITLE = ("4 detalles de Avengers: Doomsday que se te pasaron", "")
PRON = {"Mobius": "Móbius", "Stan Lee": "Stan Li", "Doom": "Dum", "Johnny Storm": "Yóni Storm", "Back in Black": "Bak in Blak", "Capi": "Cápi"}
PARTS = {
1: [
 ("c01", "N", "¡Ojo, spoilers! Si viste Avengers: Doomsday, hay cuatro detalles que se te pasaron… y el último te pone la piel de gallina.", 0.3),
 ("c02", "N", "Cuatro: el reloj de Mobius está parado en las doce y veintiocho. El veintiocho de diciembre nació Stan Lee.", 0.3),
 ("c03", "N", "Tres: en la oficina de Doom hay un casco roto, de trofeo. Es de Kang… el villano que iba a tener esta película.", 0.3),
 ("c04", "N", "Dos: Johnny Storm le pregunta al Capi si él estuvo en los Cuatro Fantásticos. Y sí: Chris Evans fue la Antorcha Humana.", 0.3),
 ("c05", "N", "Y uno: al final cae una cápsula que dice Stark… y suena Back in Black, la canción con la que empezó Iron Man.", 0.3),
 ("c06", "N", "Y adentro… Tony Stark abre los ojos.", 1.4),
]}
KEY = {"spoilers!", "avengers:", "doomsday,", "cuatro", "gallina.", "cuatro:", "reloj", "doce", "veintiocho.", "veintiocho", "diciembre", "stan", "lee.", "tres:", "casco", "roto,", "trofeo.", "kang…", "villano", "dos:", "johnny", "storm", "capi", "fantásticos.", "chris", "evans", "antorcha", "humana.", "uno:", "cápsula", "stark…", "back", "black,", "iron", "man.", "tony", "stark", "ojos."}
ENDCARD = {1: ("", "", "", "")}
CUES = {
 "c01": [("+0.00", "r:golpe_seco", 0.7), ("spoilers!", "r:alarma", 0.35), ("Avengers:", "r:sci_whoosh", 0.5), ("gallina.", "r:suspenso_golpe", 0.7)],
 "c02": [("+0.00", "r:swoosh", 0.5), ("Cuatro:", "r:golpe_rapido", 0.6), ("reloj", "r:tic_tac", 0.5), ("veintiocho.", "r:reloj_campanada", 0.55), ("Lee.", "r:pirotecnia", 0.4)],
 "c03": [("+0.00", "r:swoosh", 0.5), ("Tres:", "r:golpe_rapido", 0.6), ("casco", "r:revela", 0.6), ("Kang…", "r:trueno_golpe", 0.55), ("película.", "r:multitud_grita", 0.3)],
 "c04": [("+0.00", "r:swoosh", 0.5), ("Dos:", "r:golpe_rapido", 0.6), ("pregunta", "r:pop", 0.5), ("Antorcha", "r:explosion", 0.5), ("Humana.", "r:ovacion", 0.35)],
 "c05": [("+0.00", "r:swoosh", 0.5), ("uno:", "r:golpe_rapido", 0.7), ("cae", "r:cohete", 0.5), ("Stark…", "r:impacto_espacio", 0.8), ("Back", "r:riser_corte", 0.5)],
 "c06": [("adentro…", "r:latido", 0.6), ("ojos.", "r:sci_swell", 0.6), ("ojos.", "r:multitud_grita", 0.4)],
}
SILENCE = {}
MUSIC = {}
FUENTES = """
- #4: el reloj de Mobius marca las 12:28; Stan Lee nació el 28 de diciembre (HollywoodLife, «Avengers: Doomsday Easter Eggs Explained», dic-2026).
- #3: en la oficina de Doom está el casco roto de Kang, exhibido como trofeo; Kang iba a ser el gran villano de Marvel (HollywoodLife; el título original era
  «Avengers: The Kang Dynasty», cambiado en la Comic-Con 2024).
- #2: Johnny Storm le pregunta a Steve Rogers si estuvo en los 4 Fantásticos; Chris Evans fue la Antorcha Humana en «4 Fantásticos» (2005) (HollywoodLife).
- #1: Tony Stark llega en una cápsula marcada «Stark Solutions» mientras suena «Back in Black» de AC/DC, la canción que abrió «Iron Man» (2008)
  (HollywoodLife, citando a EW); la última escena antes de los créditos muestra la nave con el logo Stark aterrizando y a Tony Stark abriendo los ojos (KinoCheck).
- Pronunciación: Avengers/Doomsday/Iron Man/Chris Evans van con PRON de engine/tts.py; Mobius/Stan Lee/Doom/Johnny Storm/Back in Black con PRON del guion.
"""
