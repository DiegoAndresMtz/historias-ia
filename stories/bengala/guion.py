# «¿A cuántos grados quema una chispita de Navidad?» — PREGUNTA GANCHO (1g, 1.ª franja 12:30), para el jueves 24-dic (Nochebuena).
# Por qué: lo que más retiene en la cuenta es «¿cuántos…?» con número para adivinar sobre algo que TÚ tienes en la mano (hormigas 48 %, mosquitos 47,5 %);
# y esta semana la pólvora es noticia diaria en Colombia (boletines del INS: más de 570 lesionados en diciembre, casi 200 niños). El 24 es noche de chispitas.
# Escalera de temperaturas para adivinar (agua → horno → lata que se derrite → chispita) y giro: uno de cada tres quemados solo estaba mirando.
# Bucle: la última frase («¿cuántos grados dijiste tú?») vuelve a la mano del niño del cuadro 0. Sin sustos, nada gráfico.
STYLE = "3d"
PERFIL = "polvora_noche"
SNR_VOZ = 15
TITLE = ("¿A cuántos grados quema una chispita?", "")
PARTS = {
1: [
 ("b01", "N", "¿A cuántos grados quema una chispita de Navidad? Di un número.", 0.35),
 ("b02", "N", "El agua hierve a cien.", 0.25),
 ("b03", "N", "Un horno de cocina llega a doscientos cincuenta.", 0.25),
 ("b04", "N", "El aluminio de una lata se derrite a seiscientos sesenta.", 0.3),
 ("b05", "N", "¿Y la chispita? Unos mil grados.", 0.5),
 ("b06", "N", "Este diciembre ya van quinientos setenta y dos quemados en Colombia. Ciento ochenta y ocho son niños.", 0.35),
 ("b07", "N", "Y uno de cada tres ni la estaba prendiendo: solo estaba mirando.", 0.45),
 ("b08", "N", "Esta noche, mira bien quién la tiene en la mano. ¿Cuántos grados dijiste tú?", 1.3),
]}
KEY = {"cuántos", "grados", "chispita", "número", "agua", "cien", "horno", "doscientos", "cincuenta", "aluminio", "lata", "derrite", "seiscientos", "sesenta",
       "mil", "quinientos", "setenta", "dos", "quemados", "colombia", "ciento", "ochenta", "ocho", "niños", "tres", "mirando", "noche", "mano", "tú"}
ENDCARD = {1: ("¿CUÁNTOS GRADOS DIJISTE?", "", "", "")}
# Los @ siguen a remo/src/stories/bengala.tsx (lo que se VE). Acciones y su segundo:
# 0,0 chispita prendida en la mano (cuadro 0) · 2,94 letrero DI UN NÚMERO · 3,67 corte al termómetro · 4,4 la olla hierve · 4,55–5,38 sube a 100 · 5,28 letrero AGUA
# 5,6 el horno se calienta (puerta + aire caliente) · 7,40–8,25 sube a 250 · 8,2 letrero · 8,6 se prende el fuego bajo la lata · 10,5–12,2 la lata se arruga y se derrite
# 11,02–11,97 sube a 660 · 11,87 letrero · 12,3 aparece la chispita y crece · 13,65–14,16 el termómetro se pasa · 14,16 el vidrio revienta por arriba (sacudón) · 14,2 letrero
# 16,2–17,8 el mapa se llena de 572 puntos · 19,0–20,8 se ponen amarillos 188 · 21,73/21,85/21,97 salen los números 1-2-3 · 22,3 el 3 se ilumina · 23,14 y 24,0 letreros
# 24,6 una chispa cae junto al niño y lo ilumina · 25,5 vuelve la chispita en la mano · 25,7 y 26,95 letreros · 28,45 la pregunta final (bucle al cuadro 0)
CUES = {
 "b01": [("@0.05", "bengala", 0.5), ("@2.94", "r:pop", 0.35)],
 "b02": [("@3.70", "r:swoosh", 0.3), ("@4.40", "hervor", 0.7), ("@4.55", "termo_sube", 0.55), ("@5.28", "r:pop", 0.35)],
 "b03": [("@5.62", "horno", 0.7), ("@7.40", "termo_sube", 0.55), ("@8.22", "r:pop", 0.35)],
 "b04": [("@8.60", "r:fogata#3.4", 0.4), ("@10.50", "lata", 0.8), ("@11.02", "termo_sube", 0.55), ("@11.87", "r:pop", 0.35)],
 "b05": [("@12.30", "prende", 0.7), ("@12.70", "bengala", 0.45), ("@13.65", "termo_sube", 0.6), ("@14.16", "vidrio", 0.9), ("@14.18", "r:aterriza", 0.5), ("@14.22", "r:pop", 0.3)],
 "b06": [("@14.80", "r:swoosh", 0.3), ("@16.20", "contador", 0.55), ("@16.22", "r:pop", 0.3), ("@19.04", "contador", 0.5), ("@19.06", "r:pop", 0.35)],
 "b07": [("@21.73", "r:pop", 0.3), ("@21.85", "r:pop", 0.3), ("@21.97", "r:pop", 0.35), ("@22.28", "r:swoosh", 0.3), ("@22.30", "r:pop", 0.3), ("@23.14", "r:pop", 0.3),
         ("@23.99", "r:pop", 0.3), ("@24.30", "r:pirotecnia#1.4", 0.35), ("@24.62", "prende", 0.55)],
 "b08": [("@25.50", "bengala", 0.45), ("@25.70", "r:pop", 0.3), ("@26.95", "r:pop", 0.3), ("@28.45", "r:pop_luz", 0.45), ("@28.55", "bengala", 0.45)],
}
SILENCE = {}
MUSIC = {}
FUENTES = """
- Luces de bengala («chispitas»): «Sparklers burn at temperatures of about 2,000 degrees Fahrenheit — hot enough to melt some metals» (U.S. CPSC, cpsc.gov/node/65701) ≈ 1.093 °C.
  Vanderbilt University Medical Center (VUMC News, 22-jun-2026): «Sparklers burn at temperatures ranging from 1,200 to 3,000 degrees Fahrenheit».
- Agua: hierve a 100 °C a nivel del mar. Horno de cocina doméstico: hasta ≈250 °C. Aluminio: se funde a 660 °C (660,3 °C).
- Colombia, temporada 2026: 572 lesionados por pólvora, 188 menores de edad (Instituto Nacional de Salud, boletín 19 de vigilancia intensificada, corte 17-dic-2026;
  El Colombiano, 18-dic-2026). 33,2 % eran espectadores o transeúntes («uno de cada tres»); 57,3 % la estaban manipulando. Tote 28,7 %, luces de bengala 7,9 %.
"""
