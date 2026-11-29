# «Brote zombi: atrapado en el Metrocable» — formato trend TikTok nov-2026 (supervivencia zombi, segunda persona,
# por días, cada parte termina en decisión A/B). Historia original. Final cerrado y trágico en el Día 3.
STYLE = "clasico"
TITLE = ("Brote zombi en Medellín:", "quedaste colgado en el Metrocable")

PARTS = {
1: [
 ("d01", "N", "Día uno. En el Metrocable, el señor de enfrente muerde a la muchacha de al lado.", 0.4),
 ("d02", "N", "La cabina frena en seco. Se va la luz en toda la línea. Y quedan colgando, a cuarenta metros del suelo.", 0.4),
 ("d03", "N", "El señor se lanza otra vez. Brayan, un estudiante, abre la puerta a patadas y lo empuja al vacío.", 0.4),
 ("d04", "N", "Quedan cinco. Tú. Doña Fabiola y su nieto Samuel. Brayan. Y Valentina, la muchacha mordida, que no para de temblar.", 0.4),
 ("d05", "N", "Abajo, en las calles del barrio, la gente corre. Y detrás de ellos vienen cientos.", 0.5),
 ("d06", "N", "A medianoche, Valentina deja de temblar. Se queda quieta. Y la cabina se mece sola.", 0.5),
 ("d07", "N", "¿Qué haces? Opción A: la amarras con las correas del morral. Opción B: la dejas sentada y la vigilas toda la noche. Comenta A o B. Y sígueme, que el día dos sale hoy.", 1.8),
],
2: [
 ("e01", "N", "Día dos. La amarraste a la silla. Al amanecer, Valentina abre los ojos. Y ya no son de ella.", 0.4),
 ("e02", "N", "Las correas aguantan. Pero cada vez que se sacude, la cabina entera se mece sobre el vacío.", 0.5),
 ("e03", "N", "Entonces Brayan grita: miren el cable. Un bombero viene colgado de un arnés, cabina por cabina.", 0.4),
 ("e04", "N", "Llega y dice: el arnés aguanta a uno por viaje. Primero el niño.", 0.4),
 ("e05", "N", "Doña Fabiola le entrega a Samuel. Y en ese momento, una correa se revienta.", 0.5),
 ("e06", "N", "Valentina se suelta y le muerde el tobillo a doña Fabiola.", 0.6),
 ("e07", "N", "¿Qué haces? Opción A: empujas a Valentina por la puerta. Opción B: te cuelgas del cable y te sales de la cabina. Comenta A o B. Y sígueme, que el final sale hoy.", 1.8),
],
3: [
 ("f01", "N", "Día tres. Empujaste a Valentina. Su grito se perdió entre los techos del barrio.", 0.5),
 ("f02", "N", "El bombero se llevó a Brayan en el segundo viaje. Y te dijo: espéreme, que ya vuelvo por usted.", 0.4),
 ("f03", "N", "Pero no volvió. Desde arriba lo ves en la estación de abajo, rodeado.", 0.6),
 ("f04", "N", "A medianoche, doña Fabiola deja de rezar. Tiene las manos grises. Y te pide perdón.", 0.6),
 ("f05", "N", "Al amanecer vuelve la luz. La cabina arranca de golpe, hacia la estación de arriba.", 0.4),
 ("f06", "N", "Pero en el andén no hay soldados. Hay cientos de ellos, esperando la cabina.", 0.6),
 ("f07", "N", "Detrás de ti, doña Fabiola levanta la cabeza. Y las puertas se abren.", 0.8),
 ("f08", "N", "Brayan y Samuel se salvaron. Tú fuiste el último pasajero del Metrocable.", 0.8),
 ("f09", "N", "¿Tú habrías empujado a Valentina? Opción A: sí. Opción B: no. Comenta A o B. Y sígueme para más historias de supervivencia.", 2.0),
],
}

KEY = {"uno", "dos", "tres", "metrocable", "medellín", "muerde", "muchacha", "frena", "luz", "cuarenta", "suelo", "lanza", "brayan",
       "patadas", "vacío", "cinco", "tú", "fabiola", "samuel", "valentina", "mordida", "temblar", "corre", "cientos", "medianoche",
       "quieta", "mece", "amarraste", "ojos", "ella", "correas", "sacude", "cable", "bombero", "arnés", "uno", "niño", "revienta",
       "suelta", "tobillo", "empujaste", "grito", "techos", "volvió", "rodeado", "rezar", "grises", "perdón", "arranca", "andén",
       "soldados", "cabeza", "puertas", "salvaron", "último", "a", "b", "comenta", "sígueme"}

ENDCARD = {
 1: ("¿QUÉ HACES?", "La amarras con las correas", "La dejas sentada y la vigilas", "EL DÍA 2 SALE HOY · SÍGUEME"),
 2: ("¿QUÉ HACES?", "Empujas a Valentina", "Te cuelgas del cable", "EL FINAL SALE HOY · SÍGUEME"),
 3: ("¿LA HABRÍAS EMPUJADO?", "Sí, la empujo", "No, no soy capaz", "SÍGUEME PARA MÁS HISTORIAS"),
}

FX = {
 "d01": [("muerde", "flash"), ("muerde", "shake"), ("muerde", "red")], "d02": [("frena", "shake"), ("luz", "flash")],
 "d03": [("patadas", "shake"), ("vacío", "red")], "d05": [("cientos", "red")], "d06": [("mece", "shake")],
 "e01": [("ojos", "flash"), ("ella", "red")], "e02": [("sacude", "shake")],
 "e05": [("revienta", "flash"), ("revienta", "shake")], "e06": [("muerde", "flash"), ("muerde", "shake"), ("tobillo", "red")],
 "f01": [("grito", "red")], "f03": [("rodeado", "red")], "f04": [("grises", "red")], "f05": [("arranca", "shake")],
 "f06": [("cientos", "flash"), ("cientos", "red")], "f07": [("cabeza", "flash"), ("cabeza", "shake"), ("abren", "red")],
}
CUES = {
 "d01": [("muerde", "boom", 1.3), ("muerde", "growl", 1.0)], "d02": [("frena", "boom", 1.1), ("luz", "boom_s", 0.6), ("cuarenta", "heart", 0.6)],
 "d03": [("lanza", "growl", 0.9), ("patadas", "boom_s", 0.9), ("vacío", "boom", 1.0)], "d04": [("temblar", "heart", 0.6)],
 "d05": [("corre", "steps", 0.7), ("cientos", "growl", 0.9)], "d06": [("quieta", "heart", 0.7), ("mece", "creak", 0.9)],
 "e01": [("ojos", "boom", 1.3), ("ojos", "growl", 1.1)], "e02": [("sacude", "creak", 1.0), ("vacío", "heart", 0.6)],
 "e03": [("cable", "ping", 0.4)], "e04": [("niño", "heart", 0.5)],
 "e05": [("revienta", "boom", 1.2), ("revienta", "growl", 0.9)], "e06": [("muerde", "boom", 1.3), ("muerde", "growl", 1.1)],
 "f01": [("grito", "boom_s", 0.9)], "f02": [("vuelvo", "ping", 0.3)], "f03": [("rodeado", "growl", 0.9)],
 "f04": [("grises", "heart", 0.8), ("perdón", "growl", 0.6)], "f05": [("arranca", "boom", 1.0), ("arranca", "creak", 0.8)],
 "f06": [("cientos", "boom", 1.3), ("cientos", "growl", 1.1)], "f07": [("cabeza", "boom", 1.3), ("cabeza", "growl", 1.1), ("abren", "boom_s", 0.9)],
}
MUSIC = {
 1: [("d01", "tense"), ("d04", "dark"), ("d06", "tense")],
 2: [("e01", "tense"), ("e03", "dark"), ("e05", "tense")],
 3: [("f01", "dark"), ("f05", "tense"), ("f08", "piano")],
}
