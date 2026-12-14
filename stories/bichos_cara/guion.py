# «3 cosas que viven en tu cama y en tu cara mientras duermes» — formato DATOS DE MIEDO (1g, 2.ª franja 7:00 p. m.), para el 16-dic.
# Por qué ahora: esta semana los ganchos de AFIRMACIÓN IMPACTANTE (33,6 %) y de CURIOSIDAD (34,8 %) son de los que más retienen en TikTok
# (virlo.ai, semana al 14-dic-2026); los «creepy facts» del cuerpo (#creepyfact) son de los datos que más se comparten.
# Cuenta regresiva 3→1, el más fuerte de último (Demodex), una animación distinta por dato (almohada al microscopio, cuerpo lleno de bacterias,
# corte de un poro). Sin screamer: el remate es «y ahora mismo siguen ahí», que conecta con la primera frase (bucle).
# Paleta nueva: azul noche del cuarto + verde/ámbar de microscopio (kit nuevo remo/src/micro.tsx). Personaje nuevo: Valentina dormida (trenza, piyama lila).
STYLE = "3d"
PERFIL = "cuarto_micro"
SNR_VOZ = 15
TITLE = ("3 cosas que viven en tu cama y en tu cara", "")

PARTS = {
1: [
 ("d01", "N", "Esta noche, algo va a caminar por tu cara mientras duermes.", 0.25),
 ("d02", "N", "Número tres: sueltas tanta piel muerta al día que alimentas a un millón de ácaros en tu cama.", 0.25),
 ("d03", "N", "Número dos: tienes casi tantas bacterias como células humanas.", 0.3),
 ("d04", "N", "Y el número uno: en los poros de tu cara viven bichos de ocho patas. Casi todos los adultos los tenemos.", 0.2),
 ("d05", "N", "De día se esconden. De noche salen a aparearse... sobre tu cara.", 0.35),
 ("d06", "N", "Y ahora mismo, siguen ahí. ¿Cuál te dio más asco? Comenta el número.", 1.2),
],
}
KEY = {"noche", "cara", "duermes", "tres", "piel", "muerta", "millón", "ácaros", "dos", "bacterias", "células", "uno", "poros", "ocho", "patas",
       "adultos", "día", "esconden", "aparearse", "ahora", "mismo", "ahí", "asco", "comenta", "número"}
ENDCARD = {1: ("¿CUÁL TE DIO MÁS ASCO?", "", "", "COMENTA EL NÚMERO · SÍGUEME")}
CUES = {
 "d01": [("cara", "r:micro_bip", 0.5)],
 # #3: zoom de la almohada al microscopio; aparecen más ácaros
 "d02": [("tres", "r:micro_bip", 0.6), ("@5.25", "r:sci_whoosh", 0.7), ("@7.55", "r:micro_bip", 0.5)],
 # #2: el cuerpo se llena de bacterias
 "d03": [("dos", "r:micro_bip", 0.6), ("@11.0", "r:burbujas", 0.5)],
 # #1: zoom de la mejilla al corte del poro
 "d04": [("uno", "r:micro_bip", 0.6), ("@14.55", "r:sci_whoosh", 0.8), ("patas", "r:latido", 0.6)],
 # de noche se oscurece y salen; vuelta a la cara dormida
 "d05": [("noche", "r:suspenso_golpe", 0.4), ("aparearse", "r:latido", 0.7), ("@23.20", "r:sci_whoosh", 0.6)],
 # abre los ojos
 "d06": [("ahí", "r:suspenso_golpe", 0.6)],
}
MUSIC = {1: []}
SILENCE = {1: [("d05", "sobre", 0.6)]}
FUENTES = """
- 3: una persona suelta ~1,5 g de escamas de piel al día, «suficiente para alimentar a un millón de ácaros»; viven en colchones, almohadas, cobijas
  (American Lung Association, «Allergic to what?»).
- 2: ~38 billones de bacterias frente a ~30 billones de células humanas en un adulto de referencia (Sender, Fuchs y Milo, PLOS Biology 2016,
  «Revised Estimates for the Number of Human and Bacteria Cells in the Body») → «casi tantas».
- 1: ácaros Demodex (≈ 0,3 mm, ocho patas) viven en los folículos de la cara, incluidas las pestañas; los lleva «casi todo ser humano»;
  de noche se vuelven activos y salen a buscar pareja sobre la piel (Universidad de Reading / Bangor, Molecular Biology and Evolution, jun-2022,
  «Secret lives of skin mites in our faces»).
"""
