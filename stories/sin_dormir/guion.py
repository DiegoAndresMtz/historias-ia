# «¿Cuántos días aguantarías sin dormir?» — PREGUNTA GANCHO (1g, 1.ª franja 12:30), para el miércoles 23-dic.
# Por qué: lo que más retiene en la cuenta es «¿cuántos…?» con número para adivinar sobre TI (hormigas 48 %, hueco 44 %, en TikTok);
# las preguntas «¿cuánto aguantarías…?» siguen siendo de lo más compartido (100 hombres vs. gorila) y en diciembre nadie duerme (novenas, parrandas, 24 y 31).
# Giro: el que más aguantó sin dormir (Randy Gardner, 11 días) años después ya no podía dormir. Bucle: «¿cuántos días dijiste tú?» → cuadro 0.
# El video pone UN microsueño de verdad: la pantalla se apaga un segundo, como le pasa al cerebro. Sin sustos.
STYLE = "3d"
PERFIL = "desvelo_noche"
SNR_VOZ = 15
TITLE = ("¿Cuántos días aguantarías sin dormir?", "")
PARTS = {
1: [
 ("s01", "N", "¿Cuántos días aguantarías sin dormir? Di un número.", 0.35),
 ("s02", "N", "Con diecisiete horas despierto, tu cerebro va como con tragos.", 0.25),
 ("s03", "N", "Con veinticuatro, como borracho.", 0.3),
 ("s04", "N", "Luego llegan los microsueños: te duermes unos segundos y ni cuenta te das.", 0.9),
 ("s05", "N", "Un muchacho de diecisiete años, Randy Gardner, aguantó once días.", 0.3),
 ("s06", "N", "Al final veía cosas que no existían y olvidaba qué estaba haciendo.", 0.35),
 ("s07", "N", "Unas ratas sin dormir murieron entre los once y los treinta y dos días.", 0.4),
 ("s08", "N", "¿Y Randy? Años después, ya no podía dormir. ¿Cuántos días dijiste tú?", 1.3),
]}
KEY = {"cuántos", "días", "dormir", "número", "diecisiete", "horas", "tragos", "veinticuatro", "borracho", "microsueños", "segundos", "randy", "once", "existían", "olvidaba", "ratas", "treinta", "dos", "podía", "tú"}
ENDCARD = {1: ("¿CUÁNTOS DÍAS DIJISTE?", "", "", "")}
# Los @ siguen a remo/src/stories/sin_dormir.tsx (lo que se VE).
CUES = {
 # cuadro 0: el letrero aparece
 "s01": [("@0.15", "r:pop", 0.4), ("@1.0", "r:tic_tac#1.8", 0.3)],
 # el reloj sube 0→17 (3,43–4,41 s), letrero del alcohol (4,83 s), dos copitas que llegan y chocan (6,66 s)
 "s02": [("@3.45", "contador", 0.55), ("@4.85", "r:pop", 0.35), ("@6.25", "r:swoosh", 0.3), ("@6.68", "copa", 0.9)],
 # otras dos copitas (7,24 s), reloj 17→24, letrero 0,10 % (8,01 s), cabecea
 "s03": [("@7.10", "r:swoosh", 0.25), ("@7.26", "copa", 0.7), ("@7.36", "contador", 0.45), ("@8.03", "r:pop", 0.4)],
 # bostezo (11,36 s); la pantalla se apaga 12,33–12,95 s (silencio) y vuelve de golpe con el letrero
 "s04": [("@10.0", "r:tic_tac#2.0", 0.25), ("@11.40", "aliento", 0.6), ("@12.97", "r:swoosh", 0.45), ("@13.02", "r:pop", 0.5), ("@13.32", "r:pop", 0.3)],
 # el recorte del periódico (14,8 s), 17 años (15,9 s), el calendario pasa del 1 al 11 (17,8–18,6 s), letrero 1964 (18,1 s)
 "s05": [("@14.80", "r:swipe", 0.4), ("@15.90", "r:pop", 0.3), ("@17.80", "hojas", 0.75), ("@18.14", "r:pop", 0.35)],
 # peces y ojos que no existen (19,0 s); la resta aparece línea por línea; el «?» (22,93 s)
 "s06": [("@19.10", "r:burbujas#0.8", 0.22), ("@19.70", "r:pop", 0.25), ("@21.30", "r:pop", 0.3)] + [(f"@{21.38 + i * 0.267:.2f}", "r:pop", 0.2) for i in range(1, 6)] + [("@22.93", "r:error", 0.45)],
 # la rata en la plataforma chilla, se acuesta (24,9 s); el calendario (25,7 s) pasa de 11 a 32 (26,26 s)
 "s07": [("@23.45", "chillido", 0.4), ("@24.95", "r:golpe_seco", 0.18), ("@25.70", "r:pop", 0.3), ("@26.26", "hojas_corta", 0.6), ("@26.62", "r:pop", 0.35)],
 # 3:00 a. m.: el tic tac en el cuarto oscuro; vuelve la cara del cuadro 0 (30,69 s)
 "s08": [("@27.95", "r:tic_tac#2.6", 0.45), ("@28.75", "r:pop", 0.3), ("@30.08", "r:pop", 0.35), ("@30.70", "r:swoosh", 0.4), ("@30.80", "r:pop", 0.4)],
}
SILENCE = {1: [("s04", "y", 0.6)]}
MUSIC = {}
FUENTES = """
- 17 horas despierto ≈ 0,05 % de alcohol en la sangre; 24 horas ≈ 0,10 % (CDC/NIOSH, «Long work hours… impairment»; basado en Dawson y Reid, Nature 388:235, 1997).
- Microsueños: «lapsos momentáneos de sueño que duran unos pocos segundos» (definición de Guinness citada por NPR, 28-ene-2024).
- Randy Gardner, 17 años, dic-1963 a ene-1964: 11 días y 25 minutos (264,4 h). Al final, mal humor, memoria corta, paranoia y alucinaciones; en el día 11 se quedó en 65 restando de 7 en 7 desde 100 y dijo que había olvidado lo que hacía (Wikipedia, «Randy Gardner sleep deprivation experiment»).
  Guinness dejó de aceptar intentos en 1997 por seguridad (misma fuente). Años después tuvo insomnio: se acostaba 5–6 horas y dormía de a 15 minutos (NPR, 28-ene-2024).
- Ratas privadas totalmente de sueño: murieron o se sacrificaron cuando la muerte parecía inminente entre los 11 y los 32 días (Rechtschaffen y cols., Sleep 1989, PubMed 2928622).
"""
