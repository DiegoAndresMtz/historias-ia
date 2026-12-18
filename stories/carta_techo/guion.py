# «Baja a mi hermanito del techo» — TERROR CORTO (1g, 3.ª franja 9:30 p. m.), para el domingo 20-dic.
# Formato narrativo NUEVO en la cuenta: UNA CARTA AL NIÑO DIOS en crayola; los dibujos de la niña se mueven. Estamos en plena novena (16–24-dic) y las cartas.
# Por qué ahora: lo que más retiene en historias es familia colombiana en diciembre + algo que no cuadra (novena 41 %, 1.330 vistas en Instagram); en TikTok siguen las búsquedas de «dibujos de niños que dan miedo»
# y de cartas a Santa que salen mal. Historia original (no es la de la carta a Satán ni ninguna otra). Sin reglas, sin imitadores, sin grito.
# Personajes: Abril (colitas, vestido rosado; narra ella), Mateo (el hermanito pegado al techo), la mamá (saco verde). Giro: la posdata la escribe desde el techo; a ella se le cae la crayola y la mamá mira para arriba.
# Bucle: la mamá empieza a leer «Querido Niño Dios…» → primera frase del video.
STYLE = "3d"
PERFIL = "carta_nino"
NIVELAR = {"K": 0.16, "M": 0.13}
TITLE = ("Baja a mi hermanito del techo", "")
PARTS = {
1: [
 ("c01", "K", "Querido Niño Dios: este año no quiero juguetes. Quiero que bajes a mi hermanito del techo.", 0.4),
 ("c02", "K", "Mi mamá dice que Mateo se fue para el cielo. Pero no llegó. Se quedó pegado encima de mi cama.", 0.45),
 ("c03", "K", "De noche me habla pasito. Dice que tiene frío. Y que allá arriba cabe otro.", 0.5),
 ("c04", "K", "Ayer estiró la mano… y me tocó el pelo.", 0.7),
 ("c05", "K", "Posdata: ya no lo bajes. Anoche me alcanzó.", 0.7),
 ("c06", "K", "Desde aquí arriba se ve a mi mamá leyendo esta carta.", 0.6),
 ("c07", "M", "Querido Niño Dios…", 2.6),
]}
KEY = {"niño", "dios", "bajes", "hermanito", "techo", "cielo", "llegó", "pegado", "cama", "pasito", "frío", "cabe", "otro", "mano", "tocó", "pelo", "alcanzó", "arriba", "mamá", "carta"}
ENDCARD = {1: ("¿TÚ MIRARÍAS PARA ARRIBA?", "", "", "")}
# Los @ siguen a remo/src/stories/carta_techo.tsx.
CUES = {
 "c01": [("@0.15", "crayon_corto", 0.6), ("@1.60", "crayon", 0.45), ("@3.60", "viga", 0.48)],
 # sube (7,05 s), pega contra el techo (8,57 s)
 "c02": [("@7.15", "r:swoosh", 0.4), ("@8.62", "r:golpe_seco", 1.0), ("@8.80", "viga_corta", 0.7), ("@9.70", "viga", 0.5)],
 "c03": [("@11.15", "aliento", 0.45), ("@12.65", "aliento", 0.36), ("@12.95", "crayon", 0.5), ("@15.10", "crayon_corto", 0.5), ("@15.42", "crayon_corto", 0.6)],
 # el brazo baja (16,55 s) y toca el pelo (17,63 s)
 "c04": [("@16.10", "viga", 0.5), ("@16.70", "r:swipe", 0.4), ("@17.68", "r:suspenso_golpe", 0.8)],
 # escribe la posdata (19,0 y 20,1 s); la jala (21,14 s) y pega en el techo (21,46 s)
 "c05": [("@19.10", "crayon", 0.6), ("@20.20", "crayon_corto", 0.6), ("@21.20", "r:swoosh", 0.6), ("@21.50", "r:golpe_seco", 1.0), ("@21.75", "viga", 0.48)],
 "c06": [("@22.45", "aliento", 0.36), ("@24.20", "viga_corta", 0.4)],
 # se suelta la crayola (27,93 s), cae en la carta (28,48 s) y la mamá mira para arriba (28,88 s)
 "c07": [("@28.58", "crayon_cae", 1.1), ("@29.05", "r:suspenso_golpe#1.7", 0.9), ("@29.10", "r:terror_largo#1.7", 1.2)],
}
MUSIC = {1: [("c01", None), ("c06", "amb:tic_tac"), ("c07", None)]}
SILENCE = {1: [("c07", "@29.00", 1.1)]}
FUENTES = "Historia de ficción original (no hay datos reales que verificar)."
