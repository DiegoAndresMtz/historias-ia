# «¿Cuánto te demoras en caer hasta el otro lado del mundo?» — PREGUNTA GANCHO (1g, 1.ª franja 11:00), para el sábado 19-dic.
# Por qué ahora: las preguntas con número para adivinar son lo que más retiene en la cuenta (gorila 28 %, espacio 39 %); esta semana en TikTok el gancho de curiosidad
# es el que más pega (38,2 % de acierto) y el de comparación va en 34 % (virlo.ai, 16-dic-2026) → pregunta + adivina + comparación con un trancón de Bogotá.
# Se copia la FÓRMULA (pregunta → adivina → respuesta absurda pero real → bucle), no un video de otro creador. Sin sustos.
# Bucle: «te devuelves y vuelves a caer» → el último cuadro es el primero.
STYLE = "3d"
PERFIL = "caida_tierra"
SNR_VOZ = 15
TITLE = ("¿Cuánto te demoras en caer al otro lado?", "")
PARTS = {
1: [
 ("h01", "N", "¿Cuánto te demoras en caer hasta el otro lado del mundo? Di un número.", 0.3),
 ("h02", "N", "El hueco empieza en Bogotá. Y va sin aire, para que nada te frene.", 0.3),
 ("h03", "N", "En el centro hace seis mil grados, y ya vas a más de veintiocho mil kilómetros por hora.", 0.3),
 ("h04", "N", "Sales en el mar de Indonesia. Treinta y ocho minutos.", 0.35),
 ("h05", "N", "Lo mismo que diez kilómetros de trancón en Bogotá.", 0.35),
 ("h06", "N", "Pero si nadie te agarra, te devuelves. Y vuelves a caer.", 0.3),
 ("h07", "N", "¿Cuánto dijiste? Comenta tu número.", 1.0),
],
}
KEY = {"cuánto", "caer", "mundo", "número", "bogotá", "hueco", "aire", "centro", "seis", "mil", "grados", "veintiocho", "kilómetros", "hora", "indonesia", "treinta", "ocho", "minutos", "trancón", "agarra", "devuelves", "vuelves"}
ENDCARD = {1: ("¿CUÁNTO DIJISTE?", "", "", "COMENTA TU NÚMERO")}
# Los @ siguen a remo/src/stories/hueco_tierra.tsx (lo que se VE).
CUES = {
 "h01": [("@0.10", "caida_larga", 0.9), ("@2.15", "caida_larga", 0.6), ("@3.35", "r:pop", 0.5)],
 # se asoma (pita el bus), salta (6,09 s) y entra al hueco (7,04 s)
 "h02": [("@4.75", "claxon", 0.25), ("@6.10", "r:swoosh", 0.8), ("@6.30", "caida_corta", 0.8), ("@7.10", "caida_larga", 0.6)],
 # el núcleo hierve (9,43 s), el termómetro se llena, y sale el velocímetro (11,23 s)
 "h03": [("@8.55", "r:sci_whoosh", 0.5), ("@9.50", "magma", 0.9), ("@9.95", "llamas_corta", 0.4), ("@11.25", "zumba", 0.8), ("@11.70", "caida_larga", 0.6)],
 # revienta el mar (14,14 s) y corre el reloj hasta 38
 "h04": [("@14.16", "r:chapuzon", 1.0), ("@14.45", "r:salpicon", 0.6), ("@15.90", "r:tic_tac#0.8", 0.6), ("@16.80", "r:acierto", 0.5)],
 "h05": [("@17.80", "trancon", 0.7), ("@20.10", "trancon", 0.45)],
 # queda colgado, se devuelve (22,68 s), cae al mar (23,24 s) y va y viene por el hueco
 "h06": [("@21.20", "r:salpicon2", 0.25), ("@22.70", "r:swoosh", 0.7), ("@23.24", "r:chapuzon", 0.9), ("@23.70", "zumba", 0.6), ("@24.35", "zumba", 0.5)],
 "h07": [("@24.80", "caida_larga", 0.7), ("comenta", "r:pop", 0.5), ("@26.60", "caida_larga", 0.6)],
}
MUSIC = {1: []}
FUENTES = """
- 38 minutos 11 segundos por un hueco recto que pasa por el centro, con la densidad real de la Tierra y sin aire; el cálculo viejo daba 42 min 12 s (Alexander Klotz, «The Gravity Tunnel
  in a Non-Uniform Earth», American Journal of Physics 2015, arxiv.org/abs/1308.1342; livescience.com/50312).
- Velocidad: «más de 8 kilómetros por segundo» = más de 28.800 km/h (Live Science). Sin salida, vuelve a caer y va y viene como un péndulo (Live Science).
- Temperatura cerca del centro: 6.000 °C ± 500 (ESRF, 2013, esrf.fr/news/general/Earth-Center-Hotter).
- El punto opuesto a Bogotá es 4,61° S, 105,92° E: en el mar de Java, a unos 22 km de la costa de Lampung, Indonesia (geodatos.net/en/antipodes/colombia/bogota).
- Trancón: 39 min 2 s para recorrer 10 km en la hora más congestionada de Bogotá, de 6 a 7 p. m. (TomTom, medido el 2-may-2024, Blu Radio). Por eso en pantalla dice «HORA PICO».
"""
