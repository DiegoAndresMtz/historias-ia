# «Las reseñas de la finca» — TERROR CORTO (1g, 3.ª franja 9:30 p. m.), para el domingo 27-dic.
# Formato narrativo NUEVO en la cuenta: RESEÑAS DE UNA APP DE ALQUILER (app inventada «VERANEO», sin marca real), una por año, con estrellas que bajan.
# Por qué: entre Navidad y Año Nuevo media Colombia alquila finca en tierra caliente con piscina; el patrón que se repite cada año
# (como «En este pueblo…» y los clasificados) + el nombre propio al final. El trend que más retuvo (ojos, 61 %) pide que el que mira BUSQUE algo:
# la cosa que nada está en el fondo de la piscina desde el cuadro 0.
# Historia original. Sin reglas, sin cara en primer plano, sin glitch, sin grito. Susto NUEVO: algo que se mueve en el fondo sin avisar
# + un detalle mal en ti mismo (las gotas que caen en la pantalla son de tu pelo: el que no volvió eres tú).
# Bucle: el cuadro 0 ya es la reseña nueva con mi nombre, una estrella y gotas sobre la pantalla; el final vuelve ahí.
STYLE = "3d"
PERFIL = "finca_piscina"
SNR_VOZ = 15
TITLE = ("Las reseñas de la finca", "")
PARTS = {
1: [
 ("f01", "N", "Alquilamos una finca para fin de año y nadie leyó las reseñas.", 0.3),
 ("f02", "N", "Cinco estrellas: «La piscina es hermosa».", 0.3),
 ("f03", "N", "Cuatro: «De noche alguien nada en la piscina. No es de los nuestros».", 0.35),
 ("f04", "N", "Dos: «Que los niños no se metan después de las doce».", 0.35),
 ("f05", "N", "Y la del año pasado, una: «Éramos seis. Volvimos cinco».", 0.45),
 ("f06", "N", "Ahorita, mientras leo, llega una nueva.", 0.3),
 ("f07", "N", "Una estrella. Tiene mi nombre. Fecha: primero de enero.", 0.35),
 ("f08", "N", "Dice: «El agua estaba tibia».", 1.1),
 ("f09", "N", "Y en la pantalla me empiezan a caer gotas… de mi pelo.", 0.6),
 ("f10", "N", "¿Tú te meterías a la piscina?", 1.2),
]}
KEY = {"finca", "reseñas", "cinco", "estrellas", "piscina", "hermosa", "noche", "nada", "nuestros", "niños", "doce", "seis", "cinco»", "volvimos",
       "nueva", "estrella", "nombre", "primero", "enero", "agua", "tibia", "pantalla", "gotas", "pelo", "meterías"}
ENDCARD = {1: ("¿TE METERÍAS?", "", "", "")}
# Los @ siguen a remo/src/stories/resenas_finca.tsx (lo que se VE). Acciones y su segundo:
# 0,0 cuadro 0: la cosa nada bajo el agua turquesa arriba, el celular mojado abajo (entrada del perfil: chapoteo de agua) · el agua de la piscina y el filtro suenan todo el video
# 1,45 corte a la finca de noche (kiosko con la familia) · 3,19 el celular sube con la app (scroll)
# 4,23 scroll a la reseña de 2022 · 6,92 scroll a la de 2023 · 7,81 corte a la piscina: 8,04–10,95 la cosa cruza bajo el agua (chapoteo lejos en 9,4 y 10,6)
# 11,02 scroll a 2024 · 11,62 corte a los flotadores · 13,67 el flotador naranja se hunde (gluglú + chapoteo)
# 14,20 scroll a 2025 · 16,0 zoom a las fotos · 17,22 brilla el puesto vacío de la foto de salida · 17,77 corte a la silla vacía con las huellas mojadas
# 19,50 baja la notificación · 20,4 la cosa vuelve a pasar en el fondo · 20,58 scroll a la reseña nueva · 21,06 salta la estrella · 21,95 resalta mi nombre · 22,45 resalta la fecha
# 24,68 el texto se escribe solo · 26,43–27,39 silencio · 27,91–30,8 caen las gotas en la pantalla (una lente por gota) · 29,92 se apaga el brillo: el reflejo con el pelo mojado y los dedos arrugados
# 30,91 vuelve el cuadro 0 con la cosa nadando · 31,0 ¿TE METERÍAS?
CUES = {
 "f01": [("@0.02", "agua_piscina", 0.3), ("@0.70", "r:pez_salpica", 0.2), ("@3.19", "scroll_app", 0.45)],
 "f02": [("@4.25", "scroll_app", 0.5)],
 "f03": [("@6.92", "scroll_app", 0.5), ("@8.05", "r:caida_bajo#0.8", 0.18), ("@9.40", "r:pez_salpica", 0.3), ("@10.60", "r:salpicon", 0.15)],
 "f04": [("@11.02", "scroll_app", 0.5), ("@13.60", "r:pez_salpica", 0.3), ("@13.67", "gluglu", 0.6)],
 "f05": [("@14.20", "scroll_app", 0.5), ("@17.22", "r:latido#1.4", 0.4), ("@17.80", "r:gotas#1.5", 0.35)],
 "f06": [("@19.50", "r:notif_app", 0.6), ("@20.40", "r:pez_salpica", 0.15)],
 "f07": [("@20.58", "scroll_app", 0.45), ("@21.06", "r:pop", 0.3), ("@21.95", "r:latido#1.1", 0.4), ("@22.45", "r:latido#1.1", 0.45)],
 "f08": [("@24.68", "tecleo", 0.45)],
 "f09": [("@27.91", "gotas_vidrio", 0.8), ("@29.95", "r:caida_bajo#1.0", 0.3), ("@30.05", "r:terror_largo#2.0", 0.22)],
 "f10": [("@30.95", "r:pez_salpica", 0.35)],
}
SILENCE = {1: [("f09", "Y", 1.0)]}
MUSIC = {}
FUENTES = """
- Historia de ficción. La finca, la app «VERANEO» y las personas son inventadas.
- Costumbre real: en Colombia muchas familias alquilan finca con piscina en tierra caliente para pasar el fin de año.
"""
