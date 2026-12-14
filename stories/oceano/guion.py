# «5 datos del océano que no te van a dejar dormir» — formato DATOS DE MIEDO (1g, 2.ª franja 7:00 p. m.), para el 15-dic.
# Por qué ahora: los «creepy facts» (datos inquietantes) están entre los formatos de terror con más alcance en TikTok (hooked.so, dic-2026)
# y el miedo al mar profundo (#thalassophobia / #deepsea) es de los nichos que más se comparten; el calamar colosal grabado vivo en 2025 sigue rotando.
# Cuenta regresiva 5→1, el más fuerte al final, una animación distinta por dato. Sin screamer: el remate es un «pasa mientras duermes».
# Voces: N narrador. Paleta azul profundo / cian bioluminiscente (kit nuevo remo/src/deep.tsx).
STYLE = "3d"
PERFIL = "oceano"
SNR_VOZ = 17   # el ambiente bajo el agua tapa más la voz
SNR_FX = 7     # ballenas y burbujas son largas: más abajo de la voz
TITLE = ("5 datos del océano que no te van a dejar dormir", "")

PARTS = {
1: [
 ("o01", "N", "Tres datos del océano que no te van a dejar dormir. Y el número uno pasa todas las noches.", 0.2),
 ("o03", "N", "Número tres: a casi once kilómetros de profundidad, la presión es más de mil veces la de arriba. Ahí cabe el Everest.", 0.3),
 ("o05", "N", "Número dos: el calamar colosal tiene ojos más grandes que un balón. Y lo grabaron vivo por primera vez apenas en dos mil veinticinco.", 0.3),
 ("o06", "N", "Y el número uno: cada noche, miles de millones de criaturas suben desde las profundidades...", 0.1),
 ("o07", "N", "y al amanecer vuelven a la oscuridad: la migración más grande del planeta, mientras tú duermes.", 0.4),
 ("o08", "N", "¿Cuál te dio más miedo? Comenta el número.", 1.0),
],
}
KEY = {"cinco", "cuatro", "tres", "dos", "uno", "noches", "cuarta", "oscuridad", "once", "kilómetros", "mil", "everest", "tiburón", "cuatrocientos",
       "colombia", "calamar", "colosal", "ojos", "balón", "vivo", "miles", "millones", "criaturas", "superficie", "amanecer", "migración", "duermes", "comenta", "número"}
ENDCARD = {1: ("¿CUÁL TE DIO MÁS MIEDO?", "", "", "COMENTA EL NÚMERO · SÍGUEME")}
CUES = {
 "o01": [("océano", "r:zambullida", 0.8), ("noches", "r:ballena", 0.7)],
 "o03": [("tres", "r:burbujas", 0.6), ("presión", "r:transmisor_agua", 0.6), ("Everest", "r:suspenso_golpe", 0.8)],
 "o05": [("dos", "r:burbujas", 0.6), ("ojos", "r:suspenso_golpe", 0.9), ("vivo", "sonar", 0.5)],
 "o06": [("uno", "r:zambullida", 0.7), ("criaturas", "r:ballena", 0.7)],
 "o07": [("oscuridad", "r:caida_bajo", 0.6), ("duermes", "r:ballena2", 0.6)],
}
MUSIC = {1: [("o01", None), ("o06", "amb:burbujas")]}
SILENCE = {1: [("o05", "ojos", 0.7)]}
FUENTES = """
- 5: 27,3 % del fondo marino mapeado en alta resolución (Seabed 2030 / Nippon Foundation-GEBCO, jun-2025) → «una cuarta parte».
- 4: Challenger Deep ≈ 10.935 m (NOAA, vía Live Science); presión > 1.000 veces la atmosférica a nivel del mar (Guinness, vía Live Science);
     unos 2.100 m más hondo que la altura del Everest (Live Science).
- 3: tiburón de Groenlandia, edad por radiocarbono del cristalino: el mayor estimado en 392 ± 120 años (Nielsen et al., Science 2016,
     PubMed 27516602) → aun en el mínimo (272 años en 2016) nació antes de 1810.
- 2: ojo del calamar colosal ≈ 27 cm, el más grande del reino animal (Te Papa); un balón de fútbol mide ~22 cm; grabado vivo por primera vez
     en su hábitat el 9-mar-2025 (Schmidt Ocean Institute, islas Sandwich del Sur; NBC News). Descubierto en 1925.
- 1: migración vertical diaria: «la migración más grande de la Tierra», miles de millones de animales suben de noche y bajan antes del amanecer
     (NOAA Ocean Explorer, «What is the largest migration on Earth?»).
"""
