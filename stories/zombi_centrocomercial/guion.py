# «Brote zombi: atrapado en un centro comercial de Bogotá en diciembre» — formato trend TikTok nov-2026 (supervivencia zombi,
# segunda persona, por días, cada parte termina en decisión A/B). Historia original. Final cerrado y trágico en el Día 3.
STYLE = "clasico"
TITLE = ("Brote zombi en Bogotá:", "quedaste atrapado en el centro comercial")

PARTS = {
1: [
 ("d01", "N", "Día uno. Papá Noel muerde al niño que tenía sentado en las piernas.", 0.4),
 ("d02", "N", "Es diciembre, en un centro comercial de Bogotá. La gente corre y se atropella en las escaleras eléctricas.", 0.4),
 ("d03", "N", "Don Hernán, el vigilante, te jala del brazo y baja la reja de una juguetería.", 0.4),
 ("d04", "N", "Adentro quedan cuatro. Tú. Don Hernán. Daniela, la vendedora. Y Tomás, un niño que perdió a su mamá en el tumulto.", 0.4),
 ("d05", "N", "Afuera, Papá Noel pega la cara contra la reja. Y detrás de él vienen decenas.", 0.5),
 ("d06", "N", "A medianoche, Tomás ve a su mamá al otro lado de la reja. Llora y te pide que la dejes entrar. Pero ella cojea. Y tiene sangre en la bufanda.", 0.5),
 ("d07", "N", "¿Qué haces? Opción A: subes la reja para que entre. Opción B: le tapas los ojos a Tomás y no abres. Comenta A o B. Y sígueme, que el día dos sale hoy.", 1.8),
],
2: [
 ("e01", "N", "Día dos. Subiste la reja. La mamá de Tomás entró y lo abrazó. Dijo que solo era una cortada.", 0.4),
 ("e02", "N", "Al amanecer suena el radio de don Hernán: el ejército recoge sobrevivientes en la terraza del parqueadero, a las seis.", 0.4),
 ("e03", "N", "Para llegar hay que cruzar la plazoleta de comidas. Y está llena de ellos.", 0.5),
 ("e04", "N", "Entonces la mamá de Tomás empieza a toser. Se le ponen grises las manos.", 0.4),
 ("e05", "N", "Y se le lanza encima a don Hernán. Le muerde el cuello.", 0.6),
 ("e06", "N", "Tomás grita: mamá. Y ella voltea a mirarlo.", 0.6),
 ("e07", "N", "¿Qué haces? Opción A: cargas a Tomás y corres hacia la plazoleta. Opción B: te encierras con él en la bodega. Comenta A o B. Y sígueme, que el final sale hoy.", 1.8),
],
3: [
 ("f01", "N", "Día tres. Cargaste a Tomás y corriste. Daniela iba detrás, con un extintor.", 0.4),
 ("f02", "N", "En la plazoleta de comidas, cientos de ellos se levantan de las mesas.", 0.5),
 ("f03", "N", "Daniela les echa el extintor en la cara y te grita: no pare, no pare. Y la nube blanca se la traga.", 0.6),
 ("f04", "N", "Subes por la escalera eléctrica apagada. A las seis en punto llegas a la terraza.", 0.4),
 ("f05", "N", "El helicóptero ya está despegando. Un soldado estira la mano y grita: solo cabe uno.", 0.5),
 ("f06", "N", "Le entregas a Tomás. Y al darte la vuelta, Papá Noel está detrás de ti.", 0.8),
 ("f07", "N", "Tomás se salvó. Desde el cielo vio apagarse las luces de Navidad. Nadie más salió vivo de ese centro comercial.", 0.8),
 ("f08", "N", "¿Tú le habrías abierto la reja a la mamá de Tomás? Opción A: sí. Opción B: no. Comenta A o B. Y sígueme para más historias de supervivencia.", 2.0),
],
}

KEY = {"uno", "dos", "tres", "papá", "noel", "muerde", "niño", "piernas", "diciembre", "bogotá", "corre", "escaleras", "hernán", "vigilante",
       "reja", "juguetería", "cuatro", "tú", "daniela", "tomás", "mamá", "tumulto", "cara", "decenas", "medianoche", "entrar", "cojea",
       "sangre", "bufanda", "subiste", "abrazó", "cortada", "radio", "ejército", "terraza", "seis", "plazoleta", "llena", "toser", "grises",
       "manos", "lanza", "cuello", "grita", "voltea", "cargaste", "extintor", "cientos", "mesas", "nube", "traga", "apagada", "helicóptero",
       "uno", "entregas", "vuelta", "salvó", "navidad", "nadie", "vivo", "a", "b", "comenta", "sígueme"}

ENDCARD = {
 1: ("¿QUÉ HACES?", "Subes la reja para que entre", "Le tapas los ojos y no abres", "EL DÍA 2 SALE HOY · SÍGUEME"),
 2: ("¿QUÉ HACES?", "Cargas a Tomás y corres", "Te encierras en la bodega", "EL FINAL SALE HOY · SÍGUEME"),
 3: ("¿LE HABRÍAS ABIERTO?", "Sí, la dejo entrar", "No, la reja se queda abajo", "SÍGUEME PARA MÁS HISTORIAS"),
}

FX = {
 "d01": [("muerde", "flash"), ("muerde", "shake"), ("muerde", "red")], "d02": [("corre", "shake")],
 "d03": [("reja", "shake")], "d05": [("cara", "flash"), ("cara", "shake"), ("decenas", "red")], "d06": [("sangre", "red")],
 "e01": [("cortada", "red")], "e03": [("llena", "red")], "e04": [("grises", "red")],
 "e05": [("lanza", "shake"), ("muerde", "flash"), ("muerde", "shake"), ("cuello", "red")], "e06": [("voltea", "flash"), ("voltea", "red")],
 "f02": [("cientos", "flash"), ("cientos", "red")], "f03": [("traga", "red")], "f05": [("uno", "shake")],
 "f06": [("noel", "flash"), ("noel", "shake"), ("noel", "red")], "f07": [("nadie", "red")],
}
CUES = {
 "d01": [("muerde", "boom", 1.3), ("muerde", "growl", 1.1)], "d02": [("corre", "steps", 0.8), ("escaleras", "heart", 0.5)],
 "d03": [("jala", "whoosh", 0.6), ("reja", "scrape", 1.0), ("juguetería", "boom_s", 0.8)], "d04": [("tumulto", "heart", 0.6)],
 "d05": [("cara", "boom", 1.2), ("cara", "growl", 1.0), ("decenas", "growl", 0.9)], "d06": [("medianoche", "heart", 0.6), ("cojea", "steps", 0.5), ("sangre", "boom_s", 0.8)],
 "e01": [("subiste", "scrape", 0.9), ("cortada", "heart", 0.6)], "e02": [("radio", "ping", 0.4)],
 "e03": [("llena", "boom_s", 0.9), ("llena", "growl", 0.8)], "e04": [("toser", "heart", 0.7), ("grises", "boom_s", 0.8)],
 "e05": [("lanza", "growl", 1.0), ("muerde", "boom", 1.3), ("muerde", "growl", 1.1)], "e06": [("grita", "grito", 0.5), ("voltea", "boom", 1.3), ("voltea", "growl", 1.1)],
 "f01": [("corriste", "steps", 0.8)], "f02": [("cientos", "boom", 1.3), ("cientos", "growl", 1.1)],
 "f03": [("extintor", "whoosh", 0.9), ("traga", "growl", 0.9), ("traga", "boom_s", 0.8)], "f04": [("seis", "ping", 0.4)],
 "f05": [("helicóptero", "whoosh", 0.7), ("uno", "heart", 0.7)], "f06": [("noel", "boom", 1.4), ("noel", "growl", 1.2)],
 "f07": [("nadie", "boom_s", 0.8)],
}
MUSIC = {
 1: [("d01", "tense"), ("d04", "dark"), ("d06", "tense")],
 2: [("e01", "dark"), ("e03", "tense"), ("e05", "tense")],
 3: [("f01", "tense"), ("f04", "dark"), ("f07", "piano")],
}
