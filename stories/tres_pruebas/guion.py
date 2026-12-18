# «Mira el punto rojo: en diez segundos vas a ver un fantasma» — DATOS DE MIEDO con participación (1g, 2.ª franja 7:00 p. m.), para el domingo 20-dic.
# Por qué ahora: los datos en lista son el formato que MENOS retiene (océano 24 %, bichos 25 %); las ilusiones «mira fijo el punto» y los videos de espejos siguen siendo búsquedas fijas en TikTok (scary illusions, optical illusion).
# Aquí el dato le pasa al que mira: hay que quedarse 10 segundos para ver el fantasma. Se copia la FÓRMULA (prueba en vivo), el dibujo y el guion son propios.
# Bucle: «¿no la viste? vuelve al punto rojo» = cuadro 0. Sin screamer.
STYLE = "3d"
PERFIL = "prueba_ojos"
SNR_VOZ = 15
TITLE = ("3 pruebas de miedo para hacer ahora mismo", "")
PARTS = {
1: [
 ("p01", "N", "Mira el punto rojo y no parpadees. En diez segundos vas a ver un fantasma.", 0.3),
 ("p02", "N", "No lo sueltes. Tus ojos la están grabando.", 0.5),
 ("p02a", "N", "Tres.", 0.32),
 ("p02b", "N", "Dos.", 0.32),
 ("p02c", "N", "Uno.", 0.18),
 ("p03", "N", "¿La ves? No está en el video. Está en tus ojos.", 0.6),
 ("p04", "N", "Ahora tápate el ojo izquierdo, mira la cruz y acércate despacio. La muñeca desaparece. Ahí hay un hueco, y tu cerebro lo tapa.", 0.4),
 ("p05", "N", "La última, a solas: un espejo, poca luz, diez minutos. En un experimento, casi la mitad vio un monstruo.", 0.3),
 ("p06", "N", "Y uno de cada diez, a su papá o a su mamá… ya muertos.", 0.5),
 ("p07", "N", "¿No la viste? Vuelve al punto rojo.", 0.6),
]}
KEY = {"ves", "video", "ojos", "tápate", "izquierdo", "cruz", "acércate", "muñeca", "desaparece", "hueco", "cerebro", "tapa", "espejo", "luz", "diez", "minutos", "mitad", "monstruo", "papá", "mamá", "muertos"}
ENDCARD = {1: ("¿LA VISTE?", "", "", "")}
# Los @ siguen a remo/src/stories/tres_pruebas.tsx.
CUES = {
 "p01": [("@1.20", "r:latido#1.4", 0.45), ("@3.20", "r:latido#1.4", 0.45)],
 "p02": [("@5.60", "r:latido#1.4", 0.55), ("@7.20", "r:latido#1.4", 0.6)],
 "p02a": [("@8.72", "r:riser_corte", 0.6)],
 # la imagen se va (10,67 s) y aparece el fantasma en el ojo: golpe grave + respiración
 "p03": [("@10.72", "r:caida_bajo#1.4", 0.42), ("@11.60", "aliento", 0.5), ("@13.35", "aliento", 0.5)],
 # letreros (tapa / cruz / acércate), el hueco del ojo (18,7 y 19,3 s) y la curita (20,5 s)
 "p04": [("@13.55", "r:swoosh", 0.4), ("@14.15", "r:pop", 0.45), ("@15.54", "r:pop", 0.45), ("@16.84", "r:pop", 0.45), ("@18.75", "r:swoosh", 0.4), ("@19.36", "r:golpe_seco", 0.6), ("@20.52", "r:bloop", 0.45)],
 # la cara del espejo se deforma (23,6–25,2 s); aparecen los 50 (25,25 s) y se vuelven monstruos (26,06 s)
 "p05": [("@21.45", "r:gotas#2", 0.4), ("@23.70", "r:terrifying-creature-breath-2234#1.5", 0.75), ("@25.30", "r:swoosh", 0.4)] + [(f"@{26.15 + 0.14 * i:.2f}", "r:pop", 0.28) for i in range(7)] + [("@27.25", "r:golpe_seco", 0.6)],
 "p06": [(f"@{28.45 + 0.15 * i:.2f}", "r:pop", 0.35) for i in range(5)] + [("@30.68", "r:reloj_campanada#2.2", 0.5)],
 "p07": [("@31.76", "r:swoosh", 0.4), ("@32.86", "r:pop", 0.4), ("@33.60", "r:latido#1.4", 0.5)],
}
MUSIC = {1: [("p01", "amb:tic_tac"), ("p03", None), ("p05", "amb:cueva"), ("p06", None), ("p07", "amb:tic_tac")]}
SILENCE = {1: [("p03", "@13.10", 2.2)]}
FUENTES = """
- Prueba 1, postimagen negativa: al mirar fijo una imagen, las neuronas de la retina se adaptan; al pasar a una superficie clara se ve el «fantasma» en colores contrarios (Scientific American, «The Neuroscience of
  Yorick's Ghost and Other Afterimages»). No todo el mundo la ve igual de fuerte: por eso el final dice «¿no la viste? vuelve».
- Prueba 2, punto ciego: donde sale el nervio óptico no hay receptores y el cerebro rellena el hueco con lo de alrededor (Wikipedia «Blind spot (vision)», PBS NOVA «Blind spot demonstration», McGill «The Brain from Top to Bottom»).
  Está ~15° hacia la sien: ojo DERECHO → objeto a la DERECHA de la cruz. En un celular (pantalla ~7 cm) la separación dibujada da unos 20 cm de distancia. La muñeca nunca se borra en el video.
- Prueba 3, Giovanni Caputo, «Strange-face-in-the-mirror illusion», Perception 2010 (zenodo.org/records/896651): 50 personas, 10 min frente al espejo con poca luz. 48 % vio seres fantásticos y monstruosos («casi la mitad» = 24 de 50);
  18 % vio la cara de su papá o mamá con rasgos cambiados, de los cuales 8 % estaban vivos y 10 % muertos (= 5 de 50, «uno de cada diez»); 66 % vio deformaciones enormes de su propia cara.
"""
