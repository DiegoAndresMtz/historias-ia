# «Hablar y no contestar» — TERROR CORTO (1g, 3.ª franja 9:30 p. m.), para el martes 22-dic.
# Formato narrativo NUEVO en la cuenta: NOTAS DE VOZ. La onda del audio ES el escenario: las barras son la carretera y ahí se ve lo que pasa.
# Por qué ahora: son los días de los aguinaldos (los juegos colombianos del 16 al 24); lo mejor en terror esta semana es la familia en diciembre con una voz querida (GPS del papá: 43 % en TikTok y 1.846 vistas en Instagram; novena 41 %).
# «Hablar y no contestar» es un juego tradicional: «el que conteste, pierde» (CNN en Español, 16-dic-2022). Historia original. Sin lista de reglas, sin imitador, sin grito.
# Personajes: Paula (narra; corte recto con capul, saco amarillo limón) y Nico, su hermano (gorra hacia atrás, morral). El alto que camina detrás se ve solo en la onda.
# Giro: ella le habla al cuarto vacío del hermano enterrado… y le llega otra nota: «Contestaste. Perdiste.» En esa onda la que va caminando es ELLA, con el alto detrás.
STYLE = "3d"
PERFIL = "nota_de_voz"
TITLE = ("Hablar y no contestar", "")
NIVELAR = {"E": 0.15, "F": 0.17}
PARTS = {
1: [
 ("h01", "M", "Mi hermano me mandó tres notas de voz pidiendo ayuda. No le contesté.", 0.35),
 ("h02", "M", "Estábamos jugando a los aguinaldos: hablar y no contestar. El que conteste, pierde.", 0.35),
 ("h03", "E", "Pau, viene alguien detrás de mí. Contéstame.", 0.35),
 ("h04", "M", "Qué buen actor, pensé.", 0.35),
 ("h05", "E", "¡Ya no estoy jugando! ¡Contéstame!", 0.4),
 ("h06", "M", "En la tercera ya no habla.", 2.6),
 ("h07", "M", "Lo enterramos ayer. Esta noche entré a su cuarto y le dije: Nico, perdóname.", 3.0),
 ("h08", "F", "Contestaste. Perdiste.", 2.0),
]}
KEY = {"tres", "notas", "voz", "ayuda", "no", "contesté", "aguinaldos", "hablar", "contestar", "conteste", "pierde", "alguien", "detrás", "contéstame", "actor", "jugando", "tercera", "habla", "enterramos", "cuarto", "nico", "perdóname"}
ENDCARD = {1: ("¿TÚ HABRÍAS CONTESTADO?", "", "", "")}
# Los @ siguen a remo/src/stories/aguinaldo.tsx (lo que se VE).
CUES = {
 # cuadro 0: él corre por la onda; caen las tres notas (1,27 / 1,57 / 1,87 s)
 "h01": [("@0.10", "pasos_huye", 0.8), ("@1.35", "r:pop", 0.45), ("@1.65", "r:pop", 0.45), ("@1.95", "r:pop", 0.45)],
 "h02": [("@4.60", "cascabel", 0.35), ("@9.10", "cascabel", 0.25)],
 # nota 1: pasos en la trocha; al alto se le prenden los ojos (10,96 s)
 "h03": [("@9.85", "grabando", 0.6), ("@10.25", "pasos_grava", 0.55), ("@11.02", "r:caida_bajo#1.0", 0.28)],
 "h04": [("@12.75", "cascabel", 0.35)],
 # nota 2: corre
 "h05": [("@14.72", "grabando", 0.5), ("@14.85", "pasos_corre", 0.75), ("@15.30", "r:terror_largo#1.6", 0.4)],
 # nota 3: solo los pasos del otro, despacio, hasta que llega; un aliento; y el celular cae (21,1 s)
 "h06": [("@17.10", "grabando", 0.5), ("@17.35", "pasos_lentos", 0.9), ("@20.45", "aliento", 0.9), ("@21.15", "r:golpe_seco", 0.8)],
 "h07": [("@21.75", "r:puerta_chirrido#1.6", 0.4), ("@26.95", "r:swipe", 0.35), ("@27.58", "grabando", 0.9), ("@27.95", "r:latido#1.3", 0.6)],
 # nota nueva: los pasos son de ella (29,3 s)
 "h08": [("@28.95", "r:notif_app", 0.8), ("@29.35", "pasos_huye", 0.35), ("@30.50", "r:suspenso_golpe", 0.6), ("@32.10", "r:caida_bajo#1.2", 0.12), ("@32.45", "aliento", 0.5)],
}
MUSIC = {1: [("h03", "amb:viento+noche"), ("h04", None), ("h05", "amb:viento+noche"), ("h07", None)]}
SILENCE = {1: [("h07", "@27.55", 0.5)]}
FUENTES = "Historia de ficción original. El juego «hablar y no contestar» de los aguinaldos sí existe (CNN en Español, 16-dic-2022, «Aguinaldos: los juegos navideños de Colombia»)."
