# «El aviso del muñeco de año viejo» — TERROR CORTO (1g, 3.ª franja 9:30 p. m.), para el sábado 26-dic.
# Formato narrativo NUEVO en la cuenta: AVISOS CLASIFICADOS del periódico del pueblo (uno por año, encerrados con esfero azul), primera persona (Marcela, voz M).
# Por qué: el 26 empiezan a venderse los muñecos de año viejo en las esquinas (se rellenan de aserrín y papel, se visten con ropa vieja y se queman el 31 a la medianoche).
# Fórmula: el patrón que se repite cada año (como «En este pueblo…», 40 %) + el nombre propio que aparece al final + la familia en diciembre.
# Historia original. Sin reglas, sin cara en primer plano, sin glitch, sin grito. Susto NUEVO: un objeto que respira (el pecho del muñeco sube y baja) tras un silencio.
# Bucle: el cuadro 0 ya es el muñeco sentado en la esquina con la chaqueta roja; el final vuelve a esa imagen.
STYLE = "3d"
PERFIL = "esquina_ano_viejo"
SNR_VOZ = 15
TITLE = ("El aviso del muñeco de año viejo", "")
PARTS = {
1: [
 ("a01", "M", "Cada diciembre, el periódico del pueblo trae el mismo aviso.", 0.25),
 ("a02", "M", "«Vendo muñeco de año viejo. Con la ropa de don Julio.»", 0.3),
 ("a03", "M", "A don Julio nadie lo volvió a ver.", 0.3),
 ("a04", "M", "El año pasado: «con la ropa de doña Ofelia». Tampoco volvió.", 0.35),
 ("a05", "M", "Hoy dice: «con la ropa de Marcela».", 0.3),
 ("a06", "M", "Yo soy Marcela. Y me falta mi chaqueta roja.", 0.3),
 ("a07", "M", "El muñeco ya está en la esquina. Con mi chaqueta.", 1.1),
 ("a08", "M", "Y está respirando.", 0.8),
 ("a09", "M", "El treinta y uno lo queman. ¿Lo comprarías para salvarme?", 1.3),
]}
KEY = {"diciembre", "periódico", "pueblo", "aviso", "muñeco", "año", "viejo", "ropa", "julio", "nadie", "ofelia", "volvió", "hoy", "marcela",
       "chaqueta", "roja", "esquina", "respirando", "treinta", "uno", "queman", "comprarías", "salvarme"}
ENDCARD = {1: ("¿LO COMPRARÍAS?", "", "", "")}
# Los @ siguen a remo/src/stories/ano_viejo.tsx (lo que se VE). Acciones y su segundo:
# 0,0 el muñeco con mi chaqueta en la esquina, el pecho apenas se mueve (entra la campana de la iglesia del perfil) · 1,18 corte a la página de LA CAMPANA (el periódico se abre)
# 3,76 zoom al aviso de 2024 · 5,76–6,66 el esfero azul encierra «con la ropa de don Julio» · 7,34 la silla vacía con el sombrero y la ceniza que humea · 8,6 perro lejos
# 9,78 página de 2025 · 10,99 el esfero encierra a doña Ofelia · 12,52 la silla vacía con las gafas y la ceniza · 13,67 mis manos agarran el periódico de hoy
# 14,61 el esfero encierra «Marcela» · 15,27 las manos empiezan a temblar · 15,92 mi pieza · 17,98 zoom al gancho vacío del armario (FALTA)
# 19,03 la esquina de noche, la cámara se acerca al muñeco · 20,6 la silla plástica cruje · 22,2–23,3 silencio · 22,95 el pecho se infla (respira por el relleno)
# 24,0 suelta el aire y cae aserrín del cuello y los puños · 25,14 vuelve el cuadro 0 · 25,44 EL 31 LO QUEMAN (pólvora lejos) · 25,24 otro respiro · 27,11 ¿LO COMPRARÍAS?
CUES = {
 "a01": [("@1.15", "periodico", 0.6)],
 "a02": [("@5.76", "esfero", 0.6)],
 "a03": [("@7.40", "r:fogata#1.6", 0.3), ("@8.60", "r:perro#0.9", 0.25)],
 "a04": [("@9.75", "periodico", 0.45), ("@10.99", "esfero", 0.6), ("@12.55", "r:fogata#1.2", 0.25)],
 "a05": [("@13.65", "periodico", 0.6), ("@14.61", "esfero", 0.65), ("@15.30", "r:latido#1.6", 0.45)],
 "a06": [("@17.98", "r:caida_bajo#0.8", 0.3)],
 "a07": [("@20.60", "silla_cruje", 0.55), ("@21.50", "r:latido#1.8", 0.5)],
 "a08": [("@22.95", "respira_uno", 0.9), ("@24.00", "aserrin", 0.7), ("@24.05", "silla_cruje", 0.3)],
 "a09": [("@25.24", "respira_uno", 0.45), ("@25.50", "r:pirotecnia#1.3", 0.3), ("@27.11", "r:pop", 0.3), ("@28.40", "r:terror_largo#2.0", 0.25)],
}
SILENCE = {1: [("a08", "Y", 1.1)]}
MUSIC = {}
FUENTES = """
- Historia de ficción. El pueblo, el periódico y las personas son inventados.
- Costumbre real: en Colombia el muñeco de año viejo se rellena de aserrín, papel o trapos, se viste con ropa vieja y se quema el 31 de diciembre a la medianoche para despedir el año.
"""
