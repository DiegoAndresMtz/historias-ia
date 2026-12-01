# «Brote zombi en El Campín: quedaste atrapado en la final» — formato trend TikTok nov-2026 (supervivencia zombi,
# segunda persona, por días, cada parte termina en decisión A/B). Historia original. Final cerrado y trágico en el Día 3.
STYLE = "clasico"
TITLE = ("Brote zombi en El Campín:", "quedaste atrapado en la final")

PARTS = {
1: [
 ("d01", "N", "Día uno. En pleno gol, un hincha muerde a tu primo en el cuello.", 0.4),
 ("d02", "N", "Es la final del fútbol colombiano, en El Campín, en Bogotá. Y en todas las tribunas empieza lo mismo: alguien muerde, alguien grita.", 0.4),
 ("d03", "N", "Tu primo Julián se tapa la herida con la camiseta. Wílmer, un paramédico, los jala por el túnel hasta el camerino.", 0.4),
 ("d04", "N", "Adentro quedan cinco. Tú. Julián. Wílmer. Sandra, la señora de las obleas. Y el arquero del equipo visitante, todavía con los guantes puestos.", 0.4),
 ("d05", "N", "Wílmer atranca la puerta con una camilla. Los golpes no paran. Y por la rendija ves unos ojos rojos.", 0.5),
 ("d06", "N", "A medianoche, Julián tiene fiebre y la venda está negra. Wílmer te dice en voz baja: si cambia, nos mata a todos. Hay que sacarlo al túnel.", 0.5),
 ("d07", "N", "¿Qué haces? Opción A: defiendes a tu primo y se queda adentro. Opción B: lo sacas tú mismo al túnel. Comenta A o B. Y sígueme, que el día dos sale hoy.", 1.8),
],
2: [
 ("e01", "N", "Día dos. Defendiste a Julián. Lo amarraste a una banca con las vendas de Wílmer, por si acaso.", 0.4),
 ("e02", "N", "Al amanecer, un helicóptero pasa sobre el estadio y anuncia por megáfono: buses de evacuación en la puerta norte, a las siete.", 0.4),
 ("e03", "N", "Para llegar hay que cruzar la cancha entera. Y la gramilla está llena de ellos.", 0.5),
 ("e04", "N", "Mientras planean la salida, nadie mira la banca. Las vendas están mordidas. Y la banca está vacía.", 0.5),
 ("e05", "N", "Julián salta sobre Sandra y le muerde el hombro. Las obleas ruedan por el piso.", 0.6),
 ("e06", "N", "El arquero lo estrella contra los casilleros. Y Julián voltea a mirarte. Ya no te reconoce.", 0.6),
 ("e07", "N", "¿Qué haces? Opción A: corres a la cancha con el arquero. Opción B: te quedas a ayudar a Sandra. Comenta A o B. Y sígueme, que el final sale hoy.", 1.8),
],
3: [
 ("f01", "N", "Día tres. Corriste a la cancha con el arquero. Detrás venían Wílmer y Sandra, apretándose el hombro.", 0.4),
 ("f02", "N", "De pronto se prenden las luces del estadio. Y miles de ellos se levantan de la gramilla.", 0.5),
 ("f03", "N", "El arquero patea el balón y grita: vengan por mí. Corre hacia el otro lado. Y la horda se lo traga.", 0.6),
 ("f04", "N", "A las siete en punto llegas a la puerta norte. El bus está ahí, con el motor prendido.", 0.4),
 ("f05", "N", "Sandra sube primero. En el último escalón se queda quieta. Y cuando voltea, ya no es ella.", 0.6),
 ("f06", "N", "Se te lanza encima y te muerde la mano. El soldado los saca a los dos y cierra la puerta.", 0.8),
 ("f07", "N", "El bus arranca. Wílmer te mira por la ventana. Tú te sientas en el andén, bajo las luces. Y esperas la fiebre.", 0.8),
 ("f08", "N", "¿Tú habrías defendido a tu primo? Opción A: sí, es familia. Opción B: no, lo saco al túnel. Comenta A o B. Y sígueme para más historias de supervivencia.", 1.6),
],
}

KEY = {"uno", "dos", "tres", "gol", "hincha", "muerde", "primo", "cuello", "final", "campín", "bogotá", "tribunas", "grita", "julián", "herida",
       "wílmer", "paramédico", "túnel", "camerino", "cinco", "tú", "sandra", "obleas", "arquero", "guantes", "camilla", "golpes", "ojos", "rojos",
       "medianoche", "fiebre", "negra", "cambia", "defendiste", "amarraste", "banca", "helicóptero", "evacuación", "norte", "siete", "cancha",
       "gramilla", "llena", "mordidas", "vacía", "salta", "hombro", "estrella", "voltea", "reconoce", "corriste", "luces", "miles", "levantan",
       "balón", "horda", "traga", "bus", "quieta", "ella", "mano", "soldado", "puerta", "arranca", "ventana", "a", "b", "comenta", "sígueme"}

ENDCARD = {
 1: ("¿QUÉ HACES?", "Defiendes a tu primo", "Lo sacas tú mismo al túnel", "EL DÍA 2 SALE HOY · SÍGUEME"),
 2: ("¿QUÉ HACES?", "Corres a la cancha", "Te quedas a ayudar a Sandra", "EL FINAL SALE HOY · SÍGUEME"),
 3: ("¿LO HABRÍAS DEFENDIDO?", "Sí, es familia", "No, lo saco al túnel", "SÍGUEME PARA MÁS HISTORIAS"),
}

FX = {
 "d01": [("muerde", "flash"), ("muerde", "shake"), ("muerde", "red")], "d02": [("muerde", "red"), ("grita", "shake")],
 "d03": [("herida", "red")], "d05": [("golpes", "shake"), ("ojos", "flash"), ("ojos", "shake"), ("rojos", "red")], "d06": [("negra", "red")],
 "e03": [("llena", "red")], "e04": [("vacía", "flash"), ("vacía", "red")],
 "e05": [("salta", "shake"), ("muerde", "flash"), ("muerde", "shake"), ("hombro", "red")], "e06": [("estrella", "shake"), ("voltea", "flash"), ("voltea", "red")],
 "f02": [("luces", "flash"), ("miles", "red")], "f03": [("traga", "red")], "f05": [("voltea", "flash"), ("ella", "red")],
 "f06": [("lanza", "shake"), ("muerde", "flash"), ("muerde", "shake"), ("mano", "red")], "f07": [("fiebre", "red")],
}
CUES = {
 "d01": [("gol", "whoosh", 0.7), ("muerde", "boom", 1.3), ("muerde", "growl", 1.1)], "d02": [("muerde", "growl", 0.9), ("grita", "grito", 0.5)],
 "d03": [("jala", "whoosh", 0.6), ("túnel", "steps", 0.8), ("camerino", "heart", 0.5)], "d04": [("guantes", "heart", 0.5)],
 "d05": [("camilla", "scrape", 0.9), ("golpes", "knock3", 1.0), ("ojos", "boom", 1.3), ("ojos", "growl", 1.1)],
 "d06": [("medianoche", "heart", 0.6), ("negra", "boom_s", 0.8), ("cambia", "whisper", 0.5)],
 "e01": [("amarraste", "scrape", 0.6)], "e02": [("helicóptero", "whoosh", 0.8), ("norte", "ping", 0.4)],
 "e03": [("llena", "boom_s", 0.9), ("llena", "growl", 0.9)], "e04": [("mordidas", "heart", 0.7), ("vacía", "boom", 1.2)],
 "e05": [("salta", "growl", 1.0), ("muerde", "boom", 1.3), ("muerde", "growl", 1.1), ("ruedan", "pop", 0.5)],
 "e06": [("estrella", "boom_s", 0.9), ("voltea", "boom", 1.3), ("voltea", "growl", 1.1)],
 "f01": [("corriste", "steps", 0.8)], "f02": [("luces", "boom", 1.3), ("miles", "growl", 1.2), ("levantan", "growl", 1.0)],
 "f03": [("balón", "boom_s", 0.8), ("grita", "grito", 0.5), ("traga", "growl", 1.1), ("traga", "boom", 1.1)], "f04": [("siete", "ping", 0.4), ("motor", "whoosh", 0.6)],
 "f05": [("quieta", "heart", 0.7), ("voltea", "boom", 1.3), ("voltea", "growl", 1.1)],
 "f06": [("lanza", "growl", 1.1), ("muerde", "boom", 1.4), ("muerde", "growl", 1.2), ("puerta", "lock", 0.8)],
 "f07": [("arranca", "whoosh", 0.7), ("fiebre", "boom_s", 0.8)],
}
MUSIC = {
 1: [("d01", "tense"), ("d04", "dark"), ("d06", "tense")],
 2: [("e01", "dark"), ("e03", "tense"), ("e05", "tense")],
 3: [("f01", "tense"), ("f04", "dark"), ("f07", "piano")],
}
