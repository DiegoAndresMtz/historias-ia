# «El trend de los ojos» — TERROR CORTO (1g, 3.ª franja 9:30 p. m.), para el miércoles 23-dic.
# Fórmula de la semana: el «eye trend acting challenge» de TikTok (desde el 24-nov-2026; 80,7 M de vistas, pico el 14-dic): con solo los ojos se mandan
# tres mensajes —«ayúdame», «qué lindo», «qué fastidio»— y el otro tiene que adivinar (Virlo, 20-dic-2026). Se copia el FORMATO del trend, no un video.
# Formato narrativo NUEVO en la cuenta: «el video del trend» (lo que se ve ES el video grabado, con su barra de progreso; la historia vive en lo que el video sigue mostrando).
# Susto NUEVO: sin grito, sin glitch, sin cara que salta. El video dura más de lo que grabaron y en el cuarto mensaje los ojos dejan de mirar al hermano y miran a la cámara (al que ve).
# Personajes nuevos: Emiliano (narra; solo se ven su mano y su cuarto) y Luciana (flequillo recto, pinzas de mariposa, buzo verde oliva, argollas, lunar); la mamá (delantal mostaza).
# Bucle: el cuadro 0 son los ojos de «ayúdame» mirando a la cámara, igual que el final.
STYLE = "3d"
PERFIL = "trend_cuarto"
SNR_VOZ = 15
TITLE = ("El trend de los ojos", "")
PARTS = {
1: [
 ("o01", "Y", "Mi hermana me hizo el trend de los ojos: tres mensajes sin hablar, y yo adivinaba.", 0.3),
 ("o02", "Y", "Uno: ayúdame.", 0.8),
 ("o03", "Y", "Dos: qué lindo.", 0.8),
 ("o04", "Y", "Tres: qué fastidio.", 0.6),
 ("o05", "Y", "Acerté los tres y lo subimos.", 0.4),
 ("o06", "Y", "Hoy mi mamá lo vio y se puso pálida.", 0.3),
 ("o07", "Y", "Luciana está desde el viernes en la finca de mi tía. Sin señal.", 0.5),
 ("o08", "Y", "Entonces, ¿con quién grabé esto?", 0.9),
 ("o09", "Y", "Y el video no se acaba en el tres. Hay un cuarto mensaje.", 0.6),
 ("o10", "Y", "Es el uno otra vez. Pero ya no me mira a mí.", 1.6),
]}
KEY = {"hermana", "trend", "ojos", "tres", "mensajes", "hablar", "uno", "ayúdame", "dos", "lindo", "fastidio", "acerté", "subimos", "mamá", "pálida", "luciana", "viernes", "finca", "señal", "quién", "grabé", "video", "cuarto", "mensaje", "otra", "vez", "mí"}
ENDCARD = {1: ("¿A QUIÉN MIRA?", "", "", "")}
# Los @ siguen a remo/src/stories/trend_ojos.tsx (lo que se VE). El aro de luz se prende en el cuadro 0 (entrada del perfil).
CUES = {
 # corte a la preparación (trípode y aro) y las tres fichas del trend
 "o01": [("@1.50", "r:swipe", 0.3), ("@2.89", "r:pop", 0.3), ("@3.14", "r:pop", 0.3), ("@3.39", "r:pop", 0.3)],
 # empieza el video del trend: un tic por cada mensaje que cambia
 "o02": [("@5.18", "tic_ojo", 0.6)],
 "o03": [("@7.28", "tic_ojo", 0.6)],
 # vuelta de ojos con un resoplido
 "o04": [("@9.33", "tic_ojo", 0.6), ("@10.30", "aliento", 0.3)],
 # toca publicar, se sube, cuentan los corazones
 "o05": [("@11.60", "tic_ojo", 0.5), ("@13.10", "sube_video", 0.7), ("@13.25", "contador", 0.3)],
 # el celular de la mamá vibra; se pone pálida y el pocillo tiembla en el plato
 "o06": [("@14.16", "vibra", 0.8), ("@15.96", "taza", 0.7)],
 # el chat: llega la foto, y el ícono de sin señal
 "o07": [("@16.60", "r:swipe", 0.3), ("@16.80", "r:pop", 0.25), ("@19.90", "tic_ojo", 0.5), ("@19.92", "r:caida_bajo#0.8", 0.18)],
 # pausa; el video congelado parpadea (en silencio)
 "o08": [("@20.96", "tic_ojo", 0.6)],
 # play: el video sigue; aparece «MENSAJE 4» solo
 "o09": [("@23.90", "tic_ojo", 0.6), ("@26.57", "tecleo", 0.4)],
 # se escribe «AYÚDAME»; la mirada pasa del hermano a la cámara; latido grave al final
 "o10": [("@28.61", "tecleo", 0.5), ("@29.50", "r:terror_largo#2.2", 0.28), ("@31.00", "r:latido#1.6", 0.8), ("@31.03", "r:caida_bajo#1.2", 0.25)],
}
MUSIC = {}
SILENCE = {1: [("o08", "@23.52", 0.9)]}
