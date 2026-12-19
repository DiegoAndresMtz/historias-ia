# «Uno de estos tres datos es mentira» — DATOS DE MIEDO con juego (1g, 2.ª franja 7:00 p. m.), para el lunes 21-dic.
# Por qué ahora: el juego «dos verdades y una mentira» con datos raros tiene búsquedas propias en TikTok («two truths and a lie wild facts», «2 verdades 1 mentira»), y los datos en lista son lo que menos retiene aquí:
# hay que darle algo que HACER al que mira (escoger 1, 2 o 3). Se copia la FÓRMULA del juego; los datos, el dibujo y el giro son propios.
# Giro y bucle: «la única mentira fue la primera frase: los tres son verdad» → obliga a volver al segundo 0. Sin screamer.
STYLE = "3d"
PERFIL = "concurso_mentira"
SNR_VOZ = 15
TITLE = ("Uno de estos 3 datos es mentira", "")
PARTS = {
1: [
 ("d01", "N", "Uno de estos tres datos es mentira. Adivina cuál.", 0.3),
 ("d02", "N", "Uno: un pollo vivió dieciocho meses sin cabeza. Le daban de comer con un gotero.", 0.35),
 ("d03", "N", "Dos: hay un bicho que le tumba la lengua a un pez, y se queda a vivir en su boca, haciendo de lengua.", 0.35),
 ("d04", "N", "Tres: en un pueblo cerca de Bogotá hay muertos que no se pudren. Algunos todavía tienen ojos y uñas.", 0.35),
 ("d05", "N", "¿Cuál es la mentira?", 1.5),
 ("d06", "N", "La primera frase. Los tres son verdad.", 0.4),
 ("d07", "N", "El pueblo se llama San Bernardo. Y nadie ha podido explicar por qué pasa.", 1.2),
]}
KEY = {"uno", "tres", "mentira", "adivina", "pollo", "dieciocho", "meses", "cabeza", "gotero", "dos", "bicho", "tumba", "lengua", "pez", "boca", "pueblo", "bogotá", "muertos", "pudren", "ojos", "uñas", "primera", "frase", "verdad", "nadie"}
ENDCARD = {1: ("¿CUÁL JURASTE?", "", "", "")}
# Los @ siguen a remo/src/stories/dato_falso.tsx (lo que se VE).
CUES = {
 # el pollo corre desde el cuadro 0; los botones parpadean
 "d01": [("@0.15", "correteo_largo", 0.6), ("@1.18", "r:micro_bip", 0.35), ("@2.55", "r:pop", 0.45)],
 # calendario 1→18 (4,63 s); gotero (6,39 s)
 "d02": [("@3.50", "correteo_largo", 0.55), ("@4.73", "contador", 0.6), ("@5.62", "r:pop", 0.45), ("@6.44", "r:swoosh", 0.45), ("@6.95", "goteo", 0.7), ("@7.55", "goteo", 0.7), ("@8.20", "goteo", 0.7)],
 # el bicho nada y se mete (9,5–10,4 s); se cae la lengua (10,35 s); abre la boca (11,24 s) y saluda
 "d03": [("@8.55", "r:zambullida#1.2", 0.5), ("@9.55", "patitas", 0.6), ("@10.45", "viscoso", 0.9), ("@11.30", "r:burbujas#1.2", 0.5), ("@11.55", "viscoso", 0.8), ("@12.20", "r:bloop", 0.5), ("@12.60", "patitas", 0.5)],
 # se corre la lápida (16,34 s), la vitrina (17,11 s), se acerca (18,21 s), la mano (19,27 s)
 "d04": [("@14.25", "r:swoosh", 0.4), ("@16.40", "losa", 1.0), ("@17.16", "r:puerta_chirrido#1.2", 0.5), ("@18.28", "r:swoosh", 0.35), ("@19.32", "r:caida_bajo#1.2", 0.35)],
 # tres tarjetas y cuenta 3-2-1
 "d05": [("@20.65", "r:pop", 0.5), ("@20.78", "r:pop", 0.5), ("@20.90", "r:pop", 0.5), ("@21.00", "r:redoble#2.3", 0.5), ("@22.07", "r:micro_bip", 0.6), ("@22.52", "r:micro_bip", 0.6), ("@22.97", "r:micro_bip", 0.6)],
 # sello MENTIRA (24,26 s) y tres chulos (24,55 s)
 "d06": [("@24.31", "r:golpe_seco", 1.0), ("@24.36", "r:error", 0.4), ("@24.62", "r:pop", 0.5), ("@24.82", "r:pop", 0.5), ("@25.02", "r:pop", 0.5), ("@25.35", "r:acierto", 0.55)],
 "d07": [("@26.05", "r:swoosh", 0.4), ("@27.40", "r:pop", 0.4), ("@28.20", "r:swoosh", 0.4), ("@30.90", "correteo_corto", 0.7), ("@31.20", "r:micro_bip", 0.45)],
}
MUSIC = {1: [("d01", "amb:finca"), ("d03", "amb:bajo_agua"), ("d04", "amb:viento"), ("d05", None), ("d07", "amb:viento")]}
FUENTES = """
- 1) Mike, el pollo sin cabeza: decapitado el 10-sep-1945 en Fruita, Colorado; vivió 18 meses (hasta el 17-mar-1947). Lo alimentaban con agua y comida líquida con un gotero; el hacha dejó casi todo el tronco del cerebro
  (Guinness World Records, «The unbelievable tale of the chicken that lived headless for over a year», récord «Longest surviving headless chicken»; Scientific American).
- 2) Cymothoa exigua, el piojo comelenguas: entra por las agallas, corta la circulación de la lengua hasta que se cae, se agarra del muñón y el pez lo usa como lengua. Vive en el Pacífico oriental (de California al golfo
  de Guayaquil), sobre todo en pargos. No le hace daño a la gente (Wikipedia «Cymothoa exigua»). «Le tumba la lengua» = la lengua se seca y se cae.
- 3) San Bernardo, Cundinamarca, a poco más de 100 km al sur de Bogotá: desde 1963 aparecen cuerpos momificados solos en las bóvedas del cementerio; 14 están en el museo y algunos conservan ojos y uñas. En los ochenta eran
  unos 50 casos al año; hoy, muy pocos. Ninguna universidad ha podido determinar la causa (AFP en La Nación, 5-may-2024; gobernación: cundinamarca.gov.co). Se dibuja con respeto: sin monstruos ni sustos.
"""
