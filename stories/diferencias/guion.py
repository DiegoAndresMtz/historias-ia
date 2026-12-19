# «Encuentra las cuatro diferencias» — TERROR CORTO (1g, 3.ª franja 9:30 p. m.), para el lunes 21-dic.
# Formato narrativo NUEVO en la cuenta: UN PASATIEMPO de revista («encuentra las diferencias»). El que mira juega mientras le cuentan la historia.
# Por qué ahora: en la última semana lo más visto fue la casa en diciembre con algo que no cuadra (novena 41 % en TikTok; calendario de adviento 2.010 vistas en Instagram, récord de la cuenta) y el taxi («¿lo viste?»)
# mostró que buscar algo escondido hace quedarse. Historia original. Sin reglas, sin imitadores, sin grito.
# Personajes: Julián (pelo largo con moña, audífonos, buzo naranja; narra él) y «el de la cortina» (cara plana, ojitos de punto, dedos larguísimos).
# Giro: el dibujo no avisaba que alguien iba a ENTRAR: mostraba cómo salir. Quinta diferencia escondida desde el cuadro 0: los pies descalzos debajo de la cortina del dibujo de arriba. Bucle: «mira otra vez el de arriba».
STYLE = "3d"
PERFIL = "sala_juego"
TITLE = ("Encuentra las 4 diferencias", "")
PARTS = {
1: [
 ("g01", "Y", "Encuentra las cuatro diferencias. Te doy tres segundos.", 1.0),
 ("g02", "Y", "Es la sala de mi casa. El del sofá soy yo.", 0.3),
 ("g03", "Y", "Uno: el reloj. Arriba, nueve y doce. Abajo, nueve y quince.", 0.3),
 ("g04", "Y", "Dos: la puerta está abierta.", 0.3),
 ("g05", "Y", "Tres: hay alguien detrás del árbol.", 0.4),
 ("g06", "Y", "Y cuatro: yo ya no estoy.", 0.5),
 ("g07", "Y", "Miré el reloj de verdad: nueve y catorce. Le eché llave a la puerta.", 0.6),
 ("g08", "Y", "Tarde entendí. La puerta no estaba abierta porque él entró, sino porque yo alcancé a salir.", 0.5),
 ("g09", "Y", "Mira otra vez el de arriba. Él ya estaba adentro.", 2.1),
]}
KEY = {"cuatro", "diferencias", "tres", "segundos", "casa", "yo", "reloj", "doce", "quince", "puerta", "abierta", "alguien", "detrás", "árbol", "no", "estoy", "catorce", "llave", "entró", "salir", "arriba", "adentro"}
ENDCARD = {1: ("¿VISTE LA QUINTA?", "", "", "")}
# Los @ siguen a remo/src/stories/diferencias.tsx (lo que se VE).
CUES = {
 # cuenta 3-2-1 (2,75 / 3,28 / 3,81 s)
 "g01": [("@2.80", "r:pop", 0.5), ("@3.33", "r:pop", 0.5), ("@3.86", "r:pop", 0.5)],
 "g02": [("@4.45", "r:swoosh", 0.4), ("@6.40", "r:swoosh", 0.35)],
 # el lápiz rojo encierra cada diferencia
 "g03": [("@7.50", "r:swipe", 0.35), ("@8.49", "marcador", 0.8), ("@9.97", "r:swoosh", 0.35), ("@10.47", "marcador", 0.8)],
 "g04": [("@11.70", "r:swipe", 0.35), ("@12.73", "marcador", 0.8), ("@13.15", "r:puerta_chirrido#1.3", 0.5)],
 # se acerca despacio a la cara (15,24 s)
 "g05": [("@14.00", "r:swipe", 0.35), ("@15.27", "marcador", 0.8), ("@15.60", "r:terror_largo#2.2", 0.5)],
 "g06": [("@16.55", "r:swipe", 0.35), ("@17.68", "marcador", 0.8)],
 # el reloj de verdad y la llave (22,24 s)
 "g07": [("@18.95", "r:caida_bajo#1.0", 0.28), ("@19.60", "r:latido#1.5", 0.5), ("@22.28", "r:cerradura", 1.0)],
 # flecha (26,87 s), equis (27,25 s), él sale corriendo (27,9 s)
 "g08": [("@23.70", "hoja_album", 0.6), ("@26.97", "marcador", 0.7), ("@27.35", "r:golpe_seco", 0.6), ("@28.05", "correteo_corto", 0.7)],
 # los pies (31,36 s); la cortina de verdad se corre (33,73 s); vuelve la hoja (35,1 s)
 "g09": [("@29.95", "r:swoosh", 0.35), ("@31.40", "r:latido#1.5", 0.6), ("@32.30", "marcador", 0.6), ("@33.35", "r:caida_bajo#1.0", 0.28), ("@33.80", "cortina", 1.1), ("@34.20", "aliento", 0.8), ("@35.15", "hoja_album", 0.7)],
}
MUSIC = {1: [("g01", "amb:tic_tac"), ("g02", None), ("g07", "amb:tic_tac"), ("g08", None)]}
SILENCE = {1: [("g09", "@33.75", 0.5)]}
FUENTES = "Historia de ficción original (no hay datos reales que verificar)."
