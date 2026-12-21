# «3 monstruos de Navidad de verdad» — DATOS DE MIEDO (1g, 2.ª franja 7:00 p. m.), para el miércoles 23-dic (víspera del 24).
# Por qué: los datos que más retuvieron en la semana fueron los que piden escoger (prohibidos 38 %: «¿a cuál entrarías?») y el remate personal;
# en diciembre los monstruos navideños (Krampus, gato de Navidad, Perchta) vuelven a circular cada año. El #1 toca al que mira: en Colombia se estrena el 24.
# Estilo NUEVO en la cuenta: TEATRO DE SOMBRAS (siluetas negras recortadas detrás de una pantalla de papel iluminada por velas). Sin screamer.
STYLE = "3d"
PERFIL = "teatro_sombras"
SNR_VOZ = 15
TITLE = ("3 monstruos de Navidad de verdad", "")
PARTS = {
1: [
 ("d01", "N", "Tres monstruos de Navidad de verdad. El uno te busca a ti.", 0.35),
 ("d02", "N", "Tres: en Gales, una calavera de caballo te toca la puerta.", 0.25),
 ("d03", "N", "Para que no entre, tienes que ganarle cantando versos. Casi siempre gana ella.", 0.4),
 ("d04", "N", "Dos: en los Alpes, Frau Perchta revisa que la casa esté limpia.", 0.25),
 ("d05", "N", "Si no, te abre la barriga y te la llena de paja y piedras.", 0.45),
 ("d06", "N", "Uno: en Islandia, un gato más alto que las casas mira por las ventanas.", 0.25),
 ("d07", "N", "Al que no estrenó ropa, le come la cena… y después se lo come a él.", 0.45),
 ("d08", "N", "Aquí también estrenamos el veinticuatro. ¿Ya tienes qué estrenar?", 1.3),
]}
KEY = {"tres", "monstruos", "navidad", "verdad", "uno", "ti", "gales", "calavera", "caballo", "puerta", "versos", "ella", "dos", "alpes", "perchta", "limpia", "barriga", "paja", "piedras", "islandia", "gato", "casas", "ventanas", "estrenó", "ropa", "cena", "él", "veinticuatro", "estrenar"}
ENDCARD = {1: ("¿YA TIENES QUÉ ESTRENAR?", "", "", "")}
# Los @ siguen a remo/src/stories/monstruos_navidad.tsx (lo que se VE). Los sintetizados nuevos (mandibula, toc_toc, escoba, paja, piedritas,
# ronroneo_grande, zarpazo, costura, tijera) ya traen 0,1 s de entrada: su @ es el segundo exacto del golpe en pantalla.
JAWS = [5.5, 8.47, 10.42, 11.98]                     # la mandíbula se cierra de golpe (JAWS del .tsx)
# las piedritas tocan el piso entre 19,98 y 20,45 s (el sintetizado reparte 9 golpes en 0,5 s)
CUES = {
 # cuadro 0: el gato gigante ronronea detrás de los techos
 "d01": [("@0.20", "ronroneo_grande", 0.55)],
 # #3 recortado en papel; la Mari Lwyd entra caminando con cascabeles, cierra la mandíbula y toca dos veces con el hocico (6,5 y 6,8 s)
 "d02": [("@3.85", "papel_capa", 0.5), ("@5.00", "cascabel", 0.3), ("@5.05", "pasos_lentos", 0.3), (f"@{JAWS[0]}", "mandibula", 1.0), ("@6.50", "toc_toc", 1.0)],
 # duelo de versos: mandíbula a 8,47 / 10,42 / 11,98; la puerta se abre (11,56 s)
 "d03": [(f"@{JAWS[1]}", "mandibula", 0.95), ("@9.95", "cascabel", 0.3), (f"@{JAWS[2]}", "mandibula", 0.95), ("@11.62", "r:puerta_chirrido#1.2", 0.7), (f"@{JAWS[3]}", "mandibula", 1.0)],
 # #2 en papel; Perchta entra arrastrando los pies (14,1 s) y barre tres veces (15,1 / 15,55 / 16,0 s)
 "d04": [("@12.70", "papel_capa", 0.5), ("@14.25", "pasos_lentos", 0.25), ("@15.10", "escoba", 0.7), ("@15.55", "escoba", 0.65), ("@16.00", "escoba", 0.7)],
 # tijeretazos, la costura se abre (17,4 s), sale la paja (18,94 s) y caen las piedritas
 "d05": [("@17.05", "tijera", 0.6), ("@17.42", "costura", 0.9), ("@18.94", "paja", 0.8), ("@19.98", "piedritas", 0.85)],
 # #1 en papel; el gato sube detrás de las casas (21,56 → 22,7 s) y se corre hacia la ventana (23,63 s)
 "d06": [("@20.20", "papel_capa", 0.5), ("@21.60", "ronroneo_grande", 0.85), ("@23.70", "r:swoosh", 0.25)],
 # ronronea mirando; zarpazo a la cena (26,79 s); la ventana se apaga (28,16 s)
 "d07": [("@25.00", "ronroneo_grande", 0.5), ("@26.79", "zarpazo", 1.0), ("@28.25", "soplo", 0.8), ("@28.30", "r:golpe_seco", 0.35)],
 # se prenden los ojos en la ventana de atrás (32,12 s)
 "d08": [("@32.15", "ronroneo_grande", 0.7)],
}
MUSIC = {}
FUENTES = """
- Mari Lwyd (Gales): calavera de caballo de verdad, adornada con cintas y ojos de vidrio, con la mandíbula en un resorte que se cierra con un golpe; va de casa en casa entre Navidad y Reyes (y Hen Galan, 13-ene).
  En la puerta se hace el «pwnco», un duelo de versos improvisados cantados; el grupo de la Mari casi siempre gana o lo dejan ganar, porque dejarla entrar trae suerte (Amgueddfa Cymru – Museo de Gales, «Winter Folklore and Tradition: The Mari Lwyd»).
- Frau Perchta (Alpes: Austria y Baviera): castiga al que no tiene la casa limpia ni el lino hilado para la Noche de Reyes (Perchtentag, 5–6 ene): «puede abrirte la barriga, sacarte las tripas y rellenarte de paja, piedras y pedazos de vidrio» (Atlas Obscura, «Fearsome Frau Perchta…»).
- Jólakötturinn, el gato de Navidad (Islandia): más alto que las casas, ronda en Navidad y mira por las ventanas qué recibieron los niños; al que no recibió ropa nueva le come la cena y después se lo come (Smithsonian Magazine, «Each Christmas, Iceland's Yule Cat Takes Fashion Policing to the Extreme»; relatos escritos desde el siglo XIX).
- Estrenar ropa el 24 de diciembre es costumbre en Colombia (no se afirma ninguna relación con la leyenda islandesa).
"""
