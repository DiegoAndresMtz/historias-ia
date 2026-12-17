# «El señor de las fotos de Navidad» — TERROR CORTO (1g, 3.ª franja 9:30 p. m.), para el sábado 19-dic.
# Formato narrativo NUEVO en la cuenta: UN ÁLBUM DE FOTOS, foto por foto (1998 → 2006 → 2015 → anoche), cada una con el color de su época.
# Por qué ahora: en la semana el video que más gustó en las tres redes fue la novena (421 vistas y 40 me gusta en TikTok, 1.323 vistas en Instagram): familia colombiana en diciembre + algo que no cuadra.
# Además en TikTok siguen pegando las fotos familiares viejas («ancestor photo prank», «ghost family portrait»). Historia original. Sin reglas, sin imitadores, sin grito.
# Personajes: Camila (crespos y gafas redondas; narra ella), papá, mamá, abuela, su hermano menor, y «el señor» (traje negro, peinado de lado, siempre la misma sonrisa).
# Remate nuevo: «¿quién tomó la foto?» → el reflejo en la bola del árbol → se oye cargar un flash en el cuarto → la última foto es de ella, de espaldas, mirando este álbum.
# Bucle: la última foto se pone en el álbum → «en todas las fotos… sale el mismo señor».
STYLE = "3d"
PERFIL = "album_noche"
TITLE = ("El señor de las fotos de Navidad", "")
PARTS = {
1: [
 ("f01", "M", "En todas las fotos de Navidad de mi familia sale el mismo señor. Y nadie sabe quién es.", 0.35),
 ("f02", "M", "Mil novecientos noventa y ocho: afuera, en la ventana.", 0.4),
 ("f03", "M", "Dos mil seis: en la puerta.", 0.4),
 ("f04", "M", "Dos mil quince: detrás de mí. Todos miran la cámara. Él me mira a mí.", 0.5),
 ("f05", "M", "En la de anoche ya no está.", 0.5),
 ("f06", "M", "Pero nos conté. Y salimos todos.", 0.45),
 ("f07", "M", "Entonces, ¿quién tomó la foto?", 4.9),
],
}
KEY = {"fotos", "navidad", "familia", "mismo", "señor", "nadie", "ventana", "puerta", "detrás", "mira", "mí", "anoche", "conté", "todos", "quién", "foto"}
ENDCARD = {1: ("¿QUIÉN LA TOMÓ?", "", "", "")}
# Los @ siguen a remo/src/stories/foto_familiar.tsx (lo que se VE).
CUES = {
 # caen las otras dos fotos (0,75 y 1,40 s) y se acerca a la cara (3,97 s)
 "f01": [("@0.85", "hoja_album", 0.7), ("@1.50", "hoja_album", 0.7), ("@4.05", "r:latido#1.5", 0.6)],
 # cada foto entra con su clic de cámara; el marcador la encierra
 "f02": [("@5.65", "r:obturador", 0.6), ("@8.57", "marcador", 0.8)],
 "f03": [("@9.32", "r:obturador", 0.6), ("@10.93", "marcador", 0.8)],
 # los ojos de la foto se mueven (14,99 s)
 "f04": [("@11.60", "r:obturador", 0.6), ("@15.00", "r:caida_bajo#1.2", 0.8)],
 "f05": [("@16.00", "r:swipe", 0.4), ("@17.08", "r:swipe", 0.4), ("@17.70", "r:swipe", 0.4)],
 "f06": [("@19.05", "r:pop", 0.45), ("@19.25", "r:pop", 0.45), ("@19.45", "r:pop", 0.45), ("@19.65", "r:pop", 0.45), ("@19.85", "r:pop", 0.45)],
 # la bola (22,74 s) → a oscuras carga un flash (24,3 s) → ¡flash! (25,6 s)
 "f07": [("@22.80", "r:suspenso_golpe", 0.9), ("@24.35", "flash_carga", 0.3), ("@25.71", "flash_pum", 1.4), ("@26.40", "r:latido#1.8", 0.6)],
}
MUSIC = {1: [("f01", "amb:tic_tac"), ("f07", None)]}
SILENCE = {1: [("f07", "@25.55", 1.2)]}
FUENTES = "Historia de ficción original (no hay datos reales que verificar)."
