# «Brote zombi en Cali: quedaste atrapado en tu conjunto» — formato trend TikTok nov-2026 (supervivencia zombi,
# segunda persona, por días, cada parte termina en decisión A/B). Historia original. Final cerrado y trágico en el Día 3.
# Lugar: conjunto residencial de Cali la noche de las velitas (salón comunal, piscina, escalera de la torre, sótano, Autopista Sur).
STYLE = "clasico"
TITLE = ("Brote zombi en Cali:", "quedaste atrapado en tu conjunto")

PARTS = {
1: [
 ("d01", "N", "Día uno. Tu vecino le muerde la mano a la administradora, mientras prendes las velitas en el andén.", 0.4),
 ("d02", "N", "Es un conjunto de Cali. Y en todas las torres empieza lo mismo: patean los faroles, alguien muerde, alguien grita.", 0.4),
 ("d03", "N", "Don Hernán, el celador, los mete al salón comunal y cierra la puerta de vidrio.", 0.4),
 ("d04", "N", "Adentro quedan cinco. Tú. Tu hermana Valentina. Don Hernán. Kevin, el domiciliario. Y Marleny, la administradora, con la mano envuelta en un trapo.", 0.4),
 ("d05", "N", "Afuera, las velitas siguen prendidas. Y a su luz ves las caras pegadas al vidrio.", 0.5),
 ("d06", "N", "A medianoche, Valentina ve que el trapo está negro. Marleny la agarra del brazo y le clava las uñas: no le digas a nadie. Pero don Hernán lo vio todo.", 0.5),
 ("d07", "N", "¿Qué haces? Opción A: la dejas quedarse, tiene las llaves del sótano. Opción B: la sacas al patio. Comenta A o B. Y sígueme, que el día dos sale hoy.", 1.8),
],
2: [
 ("e01", "N", "Día dos. Dejaste que Marleny se quedara. Don Hernán la amarró a una silla Rimax con cinta de embalar.", 0.4),
 ("e02", "N", "Al amanecer miras por la ventana. La piscina del conjunto está llena de ellos, flotando boca abajo. Y cuando les pega el sol, empiezan a moverse.", 0.5),
 ("e03", "N", "A Kevin le llega un audio: el Ejército está evacuando en la Autopista Sur. Solo hasta las seis.", 0.4),
 ("e04", "N", "Su moto está en el sótano. Y la llave de la reja la tiene Marleny, colgada del cuello.", 0.4),
 ("e05", "N", "Valentina se rasca el brazo. Dice que no es nada.", 0.5),
 ("e06", "N", "Don Hernán se agacha a quitarle las llaves. Marleny abre los ojos. Y le muerde el brazo.", 0.6),
 ("e07", "N", "¿Qué haces? Opción A: bajas al sótano por la escalera de la torre. Opción B: cruzas por la piscina, el camino corto. Comenta A o B. Y sígueme, que el final sale hoy.", 1.8),
],
3: [
 ("f01", "N", "Día tres. Bajaste por la escalera de la torre, con la linterna del celular. En cada piso, una puerta golpea.", 0.4),
 ("f02", "N", "Don Hernán viene detrás, apretándose el brazo. Abre la reja del sótano con las llaves.", 0.4),
 ("f03", "N", "Kevin prende la moto. El ruido retumba en todo el sótano. Y de entre los carros salen ellos.", 0.6),
 ("f04", "N", "Don Hernán cierra la reja por dentro y grita: váyanse. Su linterna se apaga.", 0.6),
 ("f05", "N", "En la Autopista Sur, un soldado les revisa los brazos. Valentina tiene los arañazos de Marleny, morados.", 0.6),
 ("f06", "N", "No la dejan subir al camión. Kevin se sube. Tú te quedas con ella.", 0.6),
 ("f07", "N", "Esa noche, en el andén, prendes la última velita. Cuando se apaga, Valentina abre los ojos. Y ya no son los de ella.", 0.9),
 ("f08", "N", "¿Tú habrías dejado quedarse a Marleny? Opción A: sí, tenía las llaves. Opción B: no, la saco al patio. Comenta A o B. Y sígueme para más historias de supervivencia.", 1.6),
],
}

KEY = {"uno", "dos", "tres", "velitas", "andén", "vecino", "trescientos", "muerde", "mano", "administradora", "cali", "torres", "faroles", "grita",
       "hernán", "celador", "salón", "comunal", "vidrio", "cinco", "tú", "valentina", "kevin", "domiciliario", "maletín", "marleny", "trapo",
       "caras", "medianoche", "negro", "uñas", "nadie", "llaves", "sótano", "patio", "rimax", "cinta", "amanecer", "piscina", "llena",
       "boca", "abajo", "sol", "moverse", "audio", "ejército", "autopista", "sur", "seis", "moto", "reja", "cuello", "rasca", "brazo",
       "ojos", "escalera", "linterna", "golpea", "detrás", "retumba", "carros", "ellos", "váyanse", "apagándose", "soldado", "arañazos",
       "morados", "camión", "ella", "noche", "última", "velita", "apaga", "a", "b", "comenta", "sígueme"}

ENDCARD = {
 1: ("¿QUÉ HACES?", "La dejas quedarse (tiene las llaves)", "La sacas al patio", "EL DÍA 2 SALE HOY · SÍGUEME"),
 2: ("¿QUÉ HACES?", "Bajas por la escalera", "Cruzas por la piscina", "EL FINAL SALE HOY · SÍGUEME"),
 3: ("¿LA HABRÍAS DEJADO QUEDARSE?", "Sí, tenía las llaves", "No, la saco al patio", "SÍGUEME PARA MÁS HISTORIAS"),
}

FX = {
 "d01": [("muerde", "flash"), ("muerde", "shake"), ("muerde", "red")], "d02": [("muerde", "red"), ("grita", "shake")],
 "d03": [("cierra", "shake")], "d05": [("caras", "flash"), ("caras", "shake"), ("vidrio", "red")],
 "d06": [("negro", "red"), ("uñas", "flash"), ("uñas", "shake")],
 "e02": [("llena", "red"), ("moverse", "flash"), ("moverse", "shake")], "e05": [("nada", "red")],
 "e06": [("ojos", "flash"), ("muerde", "flash"), ("muerde", "shake"), ("brazo", "red")],
 "f01": [("golpea", "shake")], "f03": [("ellos", "flash"), ("ellos", "red")], "f04": [("váyanse", "shake"), ("apaga", "red")],
 "f05": [("morados", "red")], "f07": [("ojos", "flash"), ("ella", "red")],
}
CUES = {
 "d01": [("velitas", "whoosh", 0.5), ("muerde", "boom", 1.3), ("muerde", "growl", 1.1)], "d02": [("faroles", "pop", 0.6), ("muerde", "growl", 0.9), ("grita", "grito", 0.5)],
 "d03": [("mete", "steps", 0.8), ("cierra", "lock", 0.9)], "d04": [("trapo", "heart", 0.5)],
 "d05": [("velitas", "whisper", 0.4), ("caras", "boom", 1.3), ("caras", "growl", 1.1), ("vidrio", "knock3", 1.0)],
 "d06": [("medianoche", "heart", 0.6), ("negro", "boom_s", 0.8), ("uñas", "boom_s", 0.9), ("nadie", "whisper", 0.5)],
 "e01": [("cinta", "scrape", 0.7)], "e02": [("llena", "boom_s", 0.9), ("moverse", "boom", 1.2), ("moverse", "growl", 1.0)],
 "e03": [("audio", "ping", 0.5), ("seis", "heart", 0.5)], "e04": [("reja", "lock", 0.5), ("cuello", "heart", 0.6)],
 "e05": [("rasca", "scrape", 0.4), ("nada", "boom_s", 0.7)],
 "e06": [("agacha", "heart", 0.7), ("ojos", "boom", 1.3), ("muerde", "growl", 1.2), ("muerde", "boom", 1.3), ("brazo", "grito", 0.6)],
 "f01": [("linterna", "pop", 0.4), ("golpea", "knock3", 1.1), ("golpea", "growl", 0.7)], "f02": [("reja", "lock", 0.8), ("brazo", "heart", 0.5)],
 "f03": [("moto", "whoosh", 0.8), ("retumba", "boom_s", 0.9), ("ellos", "boom", 1.3), ("ellos", "growl", 1.2)],
 "f04": [("cierra", "lock", 0.9), ("váyanse", "grito", 0.5), ("apaga", "growl", 1.0)],
 "f05": [("soldado", "steps", 0.6), ("morados", "boom_s", 0.9)], "f06": [("camión", "whoosh", 0.6), ("ella", "heart", 0.6)],
 "f07": [("velita", "whisper", 0.4), ("apaga", "boom_s", 0.8), ("ojos", "boom", 1.4), ("ojos", "growl", 1.2)],
}
MUSIC = {
 1: [("d01", "tense"), ("d04", "dark"), ("d06", "tense")],
 2: [("e01", "dark"), ("e02", "tense"), ("e05", "dark"), ("e06", "tense")],
 3: [("f01", "tense"), ("f05", "dark"), ("f07", "piano")],
}
