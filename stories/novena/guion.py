# «En este pueblo, en la novena siempre llega uno de más» — formato HISTORIA DE TERROR (1g, 3.ª franja 9:30 p. m.), para el 15-dic
# (víspera del primer día de la novena de aguinaldos, 16-dic).
# Formato narrativo NUEVO en la cuenta: «En este pueblo…» (trend #inthistown, el más copiado de TikTok desde mediados de nov-2026:
# una sola costumbre extraña del pueblo en la primera frase y la historia sale de ahí). No es lista de reglas ni cuenta regresiva:
# tercera persona, una costumbre, un detalle mal (las sombras) y un final con giro sin grito.
# Personajes, paleta y escenario NUEVOS: Lucía (8 años, trenzas con moños rojos, saco navideño), la familia de 12, la abuela Carmen en la mecedora,
# la mamá; sala de pueblo boyacense con pesebre de musgo, velitas y la puerta abierta a la calle con faroles. Paleta ámbar de velas + verde musgo.
# Susto de tipo nuevo: contar sombras (13 personas, 12 sombras) + silencio + las velas que se apagan solas + la mecedora que se mece vacía.
# Historia original (la costumbre, la familia y el giro son inventados). Final cerrado: Lucía saluda a la abuela muerta y se va con ella.
# Voces: N narrador, K Lucía.
STYLE = "3d"
PERFIL = "pueblo_noche"   # sonido real acorde al contenido (engine/sonidos.py)
TITLE = ("En este pueblo, en la novena siempre llega uno de más", "")

PARTS = {
1: [
 ("n01", "N", "En este pueblo, en la novena de Navidad, siempre llega uno de más.", 0.5),
 ("n02", "N", "Se reza con la puerta abierta. Nadie lo mira. Nadie lo saluda. Porque el que lo saluda... se va con él.", 0.6),
 ("n03", "N", "Este año, Lucía tenía ocho, y por fin la dejaron contar.", 0.3),
 ("n04", "K", "Somos doce.", 0.4),
 ("n05", "N", "Rezaron, comieron buñuelos y cantaron los villancicos con maracas y panderetas.", 0.4),
 ("n06", "N", "Cuando apagaron la luz y prendieron las velitas del pesebre, Lucía volvió a contar.", 0.3),
 ("n07", "K", "Trece.", 0.7),
 ("n08", "N", "Buscó al de más. Pero todos eran de la familia. Todos cantaban.", 0.4),
 ("n09", "N", "Entonces miró la pared. Con las velas, cada uno tenía su sombra. Contó las sombras.", 0.5),
 ("n10", "N", "Doce.", 0.9),
 ("n11", "N", "La que no tenía sombra estaba en la mecedora del rincón. Era la abuela Carmen.", 0.5),
 ("n12", "N", "La abuela Carmen se murió en marzo.", 1.0),
 ("n13", "N", "Le sonreía, con el plato de natilla en las piernas, como cada diciembre. Y Lucía, sin pensarlo, dijo:", 0.2),
 ("n14", "K", "¡Hola, abuelita!", 0.8),
 ("n15", "N", "Todos dejaron de cantar. Y las velas se apagaron solas.", 1.2),
 ("n16", "N", "Cuando volvió la luz, la mecedora se estaba meciendo sola. Y la silla de Lucía estaba vacía.", 0.6),
 ("n17", "N", "Su mamá contó las sombras de la pared: once.", 0.9),
 ("n18", "N", "Dicen que en la novena del otro año llegaron dos de más. Y que una tenía ocho años.", 0.9),
 ("n19", "N", "¿Tú habrías saludado a tu abuela? Comenta sí o no. Y sígueme para más historias de terror.", 1.6),
],
}
KEY = {"pueblo", "novena", "puerta", "abierta", "saluda", "lucía", "ocho", "contar", "doce", "trece", "velitas", "sombra", "sombras",
       "mecedora", "abuela", "carmen", "marzo", "natilla", "abuelita", "solas", "sola", "vacía", "once", "dos", "años", "comenta"}
ENDCARD = {1: ("¿LA HABRÍAS SALUDADO?", "", "", "COMENTA SÍ O NO · SÍGUEME")}
CUES = {
 "n01": [("más", "r:deep-dark-horror-drum-557", 0.8)],
 "n02": [("abierta", "creak", 0.5), ("él", "r:suspense-mystery-bass-685", 0.8)],
 "n04": [("doce", "ping", 0.35)],
 "n05": [("maracas", "maracas", 0.7), ("panderetas", "pandereta", 0.7)],
 "n06": [("luz", "r:light-switch-sound-2579", 0.8), ("contar", "r:human-single-heart-beat-490", 0.6)],
 "n07": [("trece", "r:deep-heartbeat-impact-498", 0.95)],
 "n09": [("sombras", "r:cinematic-heartbeat-ambience-497", 0.5)],
 "n10": [("doce", "r:hard-horror-hit-drum-565", 0.9)],
 "n11": [("mecedora", "mecedora", 0.8), ("Carmen", "r:soft-horror-hit-drum-564", 0.6)],
 "n12": [("marzo", "r:deep-dark-horror-drum-557", 0.95)],
 "n14": [("abuelita", "r:terror-sweep-of-darkness-2630", 0.5)],
 "n15": [("cantar", "r:scary-slam-3130", 0.5), ("solas", "soplo", 0.9)],
 "n16": [("sola", "mecedora", 0.9), ("vacía", "r:deep-heartbeat-impact-498", 0.9)],
 "n17": [("once", "r:hard-horror-hit-drum-565", 0.95)],
 "n18": [("años", "r:suspense-mystery-bass-685", 0.8)],
}
# caja de música navideña desafinada (nueva) → silencio total → ambiente
MUSIC = {1: [("n01", "cajita"), ("n06", "amb:dark-cinematic-room-tone-3081"), ("n09", "tense"), ("n13", "cajita"),
             ("n15", "amb:creepy-tomb-ambience-2500"), ("n19", "piano")]}
SILENCE = {1: [("n10", "doce", 1.0), ("n15", "solas", 0.8)]}
