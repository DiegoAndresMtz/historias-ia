# «Nadie me sacó en el amigo secreto» — TERROR CORTO (1g, 3.ª franja 9:30 p. m.), para el jueves 24-dic (Nochebuena).
# Formato narrativo NUEVO en la cuenta: CHAT DE GRUPO FAMILIAR (la pantalla ES el chat de una app de mensajes inventada, sin marca).
# Por qué: el amigo secreto con «dulce compañía» es el juego de diciembre en Colombia y el 24 a las 12 se abren los regalos;
# en terror lo que más retuvo esta semana fue la familia en diciembre con una voz querida (GPS 43 %, carta al Niño Dios 43 % y la más comentada).
# Historia original. Sin reglas, sin «uno de más», sin grito ni glitch. Susto NUEVO: la última foto del chat la tomaron desde donde está el que mira
# (es la misma imagen del cuadro 0) y solo se ven unos dedos larguísimos en el borde de la foto.
# Personajes nuevos: Sara (narra; pelo negro largo con mechón morado, saco de reno, aretes de bolitas rojas) y la mamá (avatar «Mamá 🌸», crespa, gafas rojas).
# Bucle: la última frase «¿Tú voltearías?» deja la foto del cuadro 0 en pantalla.
STYLE = "3d"
PERFIL = "chat_nochebuena"
SNR_VOZ = 15
TITLE = ("Nadie me sacó en el amigo secreto", "")
PARTS = {
1: [
 ("a01", "M", "En el amigo secreto de mi familia nadie me sacó. Pero todos los días me llegó un regalo.", 0.25),
 ("a02", "M", "El primero: un bombón en la puerta, con una nota: «Te estoy mirando».", 0.3),
 ("a03", "M", "El segundo: las llaves que perdí en marzo.", 0.3),
 ("a04", "M", "El tercero: una foto mía dormida, tomada desde la ventana.", 0.4),
 ("a05", "M", "Pregunté en el grupo. Mi mamá: «Mija, éramos ocho. A usted se nos olvidó».", 0.4),
 ("a06", "M", "Hoy es veinticuatro, y en el grupo entró un número nuevo.", 0.4),
 ("a07", "M", "Mandó una foto. Soy yo, ahora, mirando el celular… desde atrás.", 0.8),
 ("a08", "M", "Abajo dice: «Te estoy mirando». ¿Tú voltearías?", 1.3),
]}
KEY = {"amigo", "secreto", "nadie", "sacó", "regalo", "bombón", "puerta", "nota", "mirando", "llaves", "marzo", "foto", "dormida", "ventana",
       "mamá", "ocho", "olvidó", "grupo", "veinticuatro", "número", "nuevo", "yo", "ahora", "atrás", "voltearías"}
ENDCARD = {1: ("¿TÚ VOLTEARÍAS?", "", "", "")}
# Los @ siguen a remo/src/stories/amigo_secreto.tsx (lo que se VE). La entrada del perfil (notificación) suena en el cuadro 0: llegó la foto.
CUES = {
 # cuadro 0: el letrero cambia a «…pero me llega un regalo diario»; pólvora lejana de la Nochebuena
 "a01": [("@3.05", "r:pop", 0.3), ("@4.40", "r:pirotecnia#1.4", 0.14)],
 # DÍA 1: el bombón cae en el tapete, la tarjeta sube y la letra se escribe sola
 "a02": [("@5.52", "r:pop", 0.3), ("@6.74", "r:golpe_seco", 0.35), ("@7.95", "paper", 0.6), ("@8.52", "marcador", 0.5)],
 # DÍA 2: el llavero cae y tintinea; letrero de marzo
 "a03": [("@9.67", "r:pop", 0.3), ("@10.95", "llaves", 0.9), ("@11.83", "r:pop", 0.3)],
 # DÍA 3: la foto impresa entra deslizándose; zoom a la mano en el vidrio
 "a04": [("@12.53", "r:pop", 0.3), ("@13.50", "r:swoosh", 0.3), ("@13.86", "paper", 0.4), ("@15.40", "r:caida_bajo#0.8", 0.2)],
 # chat: escribo la pregunta y la envío; la mamá escribe… y contesta
 "a05": [("@16.45", "tecleo", 0.4), ("@17.13", "envia", 0.5), ("@18.19", "r:notif_app", 0.45)],
 # hoy 24: aviso del día; entra el número nuevo (8 → 9)
 "a06": [("@21.46", "r:pop", 0.25), ("@21.90", "r:pirotecnia#1.4", 0.14), ("@23.34", "r:notif_app", 0.55), ("@23.38", "r:caida_bajo#0.8", 0.2)],
 # llega la foto; silencio; zoom al borde: los dedos
 "a07": [("@25.28", "r:notif_app", 0.5), ("@25.32", "r:obturador", 0.55), ("@27.78", "r:terror_largo#2.0", 0.3), ("@27.80", "r:latido#1.6", 0.7)],
 # se escribe «Te estoy mirando» debajo de la foto; vuelve al encuadre del cuadro 0
 "a08": [("@30.03", "tecleo", 0.45), ("@31.05", "r:swoosh", 0.3), ("@31.10", "r:caida_bajo#1.2", 0.25)],
}
MUSIC = {}
SILENCE = {1: [("a07", "atrás", 1.3)]}
FUENTES = """
- Historia de ficción. El «amigo secreto» con «dulce compañía» (detalles diarios y regalo final) es un juego tradicional de diciembre en Colombia; en Nochebuena los regalos se abren a las 12.
- No usa datos reales ni personas reales.
"""
