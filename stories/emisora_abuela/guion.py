# «Mi abuela llamó a la emisora» — TERROR CORTO (1g, 3.ª franja 9:30 p. m. + YouTube), para el viernes 25-dic (Navidad).
# Formato narrativo NUEVO en la cuenta: LLAMADA A LA EMISORA DEL PUEBLO (programa de saludos de Navidad al aire, línea abierta, madrugada del 25).
# Por qué: lo que más retiene en historias es la familia en diciembre con la voz de un ser querido (GPS del papá 43 %, carta al Niño Dios 43 %);
# los saludos de Navidad por la emisora local son costumbre de los pueblos de Colombia.
# Historia original. Sin reglas, sin cara en primer plano, sin glitch, sin grito. Susto NUEVO: una voz que no cuadra (la MÍA sale por el radio sin que yo hable)
# + la puerta del cuarto de atrás que se abre sola y solo se ven las pantuflas de la abuela en el umbral. Remate: suena el teléfono de la cocina.
# Bucle: el cuadro 0 ya tiene la puerta del fondo entreabierta y las pantuflas en la sombra; el final vuelve a esa misma imagen.
STYLE = "3d"
PERFIL = "emisora_madrugada"
SNR_VOZ = 15
NIVELAR = {"C": 0.2, "D": 0.19, "O": 0.19, "Y": 0.17}
TITLE = ("Mi abuela llamó a la emisora", "")
PARTS = {
1: [
 ("e01", "Y", "Mi abuela murió en marzo. Y hoy llamó a la emisora del pueblo.", 0.2),
 ("e02", "D", "¡Feliz Navidad, Ecos del Valle! ¿Quién nos llama?", 0.2),
 ("e03", "C", "Eloísa, mijo. Para saludar a mi nieto, Esteban.", 0.3),
 ("e04", "Y", "Mi mamá soltó la taza. Era su voz.", 0.25),
 ("e05", "D", "¿Y desde dónde nos llama, doña Eloísa?", 0.2),
 ("e06", "C", "Del cuarto de atrás, mijo. Estoy con él.", 0.25),
 ("e07", "Y", "En ese cuarto no hay teléfono. Y yo estoy en la cocina.", 0.2),
 ("e08", "D", "¡Que salude el nieto, pues!", 0.8),
 ("e09", "O", "Feliz Navidad, abuela.", 0.4),
 ("e10", "Y", "Yo no he dicho nada. Y la puerta de atrás se está abriendo.", 0.45),
 ("e11", "Y", "Ahora suena el teléfono de la cocina. ¿Contestarías?", 0.9),
]}
KEY = {"abuela", "murió", "marzo", "veinticinco", "emisora", "pueblo", "navidad", "llama", "eloísa", "nieto", "esteban", "taza", "voz",
       "dónde", "casa", "cuarto", "atrás", "él", "teléfono", "cocina", "salude", "nada", "puerta", "abriendo"}
ENDCARD = {1: ("¿TÚ CONTESTARÍAS?", "", "", "")}
# Los @ siguen a remo/src/stories/emisora_abuela.tsx (lo que se VE). Acciones y su segundo:
# 0,0 radio prendido con estática (entrada del perfil) · 2,71 la perilla busca la emisora y la aguja llega a 88.7 · 3,91 corte a la cabina: AL AIRE, el fader sube
# 6,74 corte al radio de cerca: entra la llamada (chasquido de línea) · 10,92 la taza se le resbala · 11,34 se revienta contra la baldosa (sacudón) · 12,8 vuelve la cabina
# 15,0 corte al pasillo: la puerta de atrás, cerrada · 17,03 «estoy con él» · 17,8 Esteban junto al teléfono de la pared · 21,48 cabina · 23,5 la cabina se apaga: silencio
# 23,74 sale MI voz por el radio · 27,31 la puerta de atrás se abre sola (1,8 s) · 28,57 aparecen las pantuflas en el umbral · 29,67 una avanza · 30,1 timbra el teléfono de la cocina (dos timbrazos)
CUES = {
 "e01": [("@2.72", "dial", 0.55)],
 "e02": [("@3.93", "r:estatica#0.35", 0.25), ("@4.30", "radio_cola_larga", 0.25)],
 "e03": [("@6.80", "r:estatica#0.5", 0.35), ("@7.14", "radio_cola_larga", 0.3)],
 "e04": [("@11.10", "taza_cae", 1.0), ("@11.34", "r:caida_bajo#0.8", 0.25), ("@12.00", "r:latido#1.6", 0.45)],
 "e05": [("@12.82", "r:estatica#0.35", 0.22), ("@13.16", "radio_cola", 0.25)],
 "e06": [("@15.45", "radio_cola_larga", 0.3), ("@17.03", "r:latido#1.6", 0.55)],
 "e08": [("@21.90", "radio_cola", 0.25)],
 "e09": [("@23.70", "r:estatica#0.4", 0.4), ("@23.74", "radio_cola", 0.3), ("@24.90", "r:latido#2.0", 0.75)],
 "e10": [("@27.35", "r:puerta_chirrido#2.6", 1.0), ("@28.70", "pantuflas", 0.85), ("@28.80", "r:terror_largo#2.2", 0.3)],
 "e11": [("@30.10", "timbre_fijo", 0.75), ("@34.10", "timbre_uno", 0.4)],
}
SILENCE = {1: [("e09", "Feliz", 1.2)]}
MUSIC = {}
FUENTES = """
- Historia de ficción. La emisora «Ecos del Valle 88.7» es inventada. Los saludos de Navidad por la emisora local (línea abierta) son costumbre de los pueblos de Colombia.
- No usa datos reales ni personas reales.
"""
