# «La voz de mi papá en el GPS» — TERROR CORTO (1g, 3.ª franja 9:30 p. m.), para el 18-dic.
# Formato narrativo NUEVO en la cuenta: UN VIAJE CONTADO POR LAS INDICACIONES DEL GPS (la pantalla del mapa + el parabrisas desde el puesto del conductor).
# Por qué ahora: los videos con la voz guardada de un papá que ya no está son un clásico que se vuelve viral cada Navidad (Upworthy, ABC7) y el terror corto con un final que
# se entiende tarde es lo que se vuelve a ver. Historia original. Sin reglas, sin imitadores, sin grito.
# Personajes: el hijo (solo se ven las manos y la manilla), don Álvaro (sombrero vueltiao, bigote blanco). Paleta nueva: morado noche + faros ámbar + GPS turquesa.
# Susto nuevo: las luces altas muestran la tumba; la última frase ya no sale del celular, sale del puesto de al lado (la mezcla quita el filtro de parlante) y el mapa dice «2 pasajeros».
# Bucle: «un año sin venir a verme» ↔ «mi papá murió hace un año».
# Voces: Y el hijo, Q don Álvaro por el parlante del GPS, S don Álvaro sentado al lado (sin filtro).
STYLE = "3d"
PERFIL = "trocha_noche"
NIVELAR = {"Q": 0.25, "S": 0.19}   # la voz del parlante y la de al lado, al mismo volumen que la del hijo
TITLE = ("La voz de mi papá en el GPS", "")
PARTS = {
1: [
 ("g01", "Y", "Mi papá murió hace un año. Pero su voz sigue en mi GPS.", 0.3),
 ("g02", "Q", "En doscientos metros, gire a la derecha, mijo.", 0.3),
 ("g03", "Y", "Él mismo la grabó. Siempre me llevaba a la casa.", 0.3),
 ("g04", "Y", "Anoche me metió por una trocha. Sin luces. Sin señal.", 0.35),
 ("g05", "Q", "Siga derecho. Ya casi.", 0.5),
 ("g06", "Q", "Ha llegado a su destino.", 0.5),
 ("g07", "Y", "Prendí las luces altas.", 1.3),
 ("g08", "Q", "Un año sin venir a verme, mijo.", 1.5),
 ("g09", "S", "Bueno. Lléveme a la casa.", 1.9),
],
}
KEY = {"papá", "murió", "año", "voz", "gps", "derecha", "mijo", "grabó", "casa", "trocha", "luces", "señal", "derecho", "casi", "destino", "altas", "verme", "lléveme"}
ENDCARD = {1: ("¿TÚ LO LLEVARÍAS?", "", "", "COMENTA SÍ O NO")}
# Los @ siguen a remo/src/stories/gps_papa.tsx (lo que se VE). En la última línea la voz deja de sonar por el parlante: está adentro del carro.
CUES = {
 "g01": [("@0.10", "gps_ding", 0.5), ("@0.30", "motor_largo", 0.28)],
 "g02": [("@4.15", "gps_ding", 0.6), ("@5.00", "motor_trocha", 0.25)],
 # él grabando
 "g03": [("@7.20", "rec", 0.4)],
 # trocha: piedras contra el piso; se van las luces (12,5 s) y la señal (12,9 s)
 "g04": [("@10.40", "motor_largo", 0.5), ("@12.75", "r:estatica", 0.25), ("@13.25", "r:bloop", 0.3)],
 "g05": [("@14.10", "motor_trocha", 0.4)],
 # frena y «ha llegado»
 "g06": [("@16.40", "freno", 1.0), ("@16.85", "gps_fin", 0.6)],
 # la palanca (20,58 s) y la tumba
 "g07": [("@19.40", "r:latido#1.1", 0.5), ("@20.64", "perilla", 1.0), ("@20.70", "r:suspenso_golpe", 0.6)],
 # las luces titilan y el sombrero ya no está (25,3 s)
 "g08": [("@25.30", "r:estatica", 0.25), ("@25.35", "soplo", 0.6)],
 # el cinturón de al lado se abrocha solo (26,0–26,4 s); arrancan para la casa (28,7 s)
 "g09": [("@25.55", "cinturon", 1.0), ("@28.75", "gps_ding", 0.6), ("@28.85", "motor_trocha", 0.35)],
}
MUSIC = {1: [("g01", None), ("g04", "amb:perros_lejos"), ("g07", None)]}
SILENCE = {1: [("g08", "Un", 1.1), ("g09", "@25.50", 0.35)]}
FUENTES = "Historia de ficción original (no hay datos reales que verificar)."
