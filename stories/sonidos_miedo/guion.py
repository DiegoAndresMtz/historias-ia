# «3 sonidos que no deberías oír de noche» — DATOS DE MIEDO (1g, 2.ª franja 7:00 p. m.), para el sábado 19-dic.
# Por qué ahora: el silbato de la muerte azteca sigue siendo tema recurrente en TikTok (búsquedas propias en tiktok.com/discover, con videos de 2026) y el gancho de curiosidad es el #1 de la semana
# (virlo.ai, 16-dic-2026). Novedad en la cuenta: el DATO SE OYE (el sonido es el protagonista); «súbele al volumen» hace que la persona participe desde el segundo 0.
# Los tres sonidos son RECREACIONES hechas en engine/sfx.py (en pantalla dice «sonido recreado»): no se usan las grabaciones de otros.
# Bucle: «si todavía oyes el zumbido, ya no es el video» → volver a ponerlo para comprobar.
STYLE = "3d"
PERFIL = "sonidos_raros"
SNR_VOZ = 15
TITLE = ("3 sonidos que no deberías oír de noche", "")
PARTS = {
1: [
 ("s01", "N", "Súbele al volumen. El tercer sonido pone en alerta a tu cerebro.", 0.3),
 ("s02", "N", "Uno: el Bloop. Mil novecientos noventa y siete. Lo oyeron a más de tres mil kilómetros.", 1.5),
 ("s03", "N", "Era la Antártida, rompiéndose.", 0.6),
 ("s04", "N", "Dos: el zumbido. Dos de cada cien personas lo oyen de noche. Nadie sabe de dónde sale.", 1.0),
 ("s05", "N", "Tres: el silbato de la muerte. Lo hallaron en las manos de un sacrificado azteca. Las réplicas suenan así.", 2.5),
 ("s06", "N", "Y si todavía oyes el zumbido, ya no es el video.", 1.6),
],
}
KEY = {"súbele", "volumen", "tercer", "cerebro", "alerta", "bloop", "tres", "mil", "kilómetros", "antártida", "rompiéndose", "zumbido", "dos", "cien", "noche", "nadie", "silbato", "muerte", "manos", "sacrificado", "azteca", "así", "video"}
ENDCARD = {1: ("¿LO OYES?", "", "", "")}
# Los @ siguen a remo/src/stories/sonidos_miedo.tsx. Los tres sonidos suenan SOLOS, en la pausa del narrador (9,8 s · 14,6–20 s · 26,1 s).
CUES = {
 "s01": [("@0.10", "silbato_corto", 0.8), ("@0.75", "r:bloop", 0.3), ("@1.60", "r:golpe_seco", 0.5)],
 "s02": [("@4.50", "r:golpe_seco", 0.7), ("@5.10", "r:golpe_seco", 0.45), ("@9.85", "bloop_mar", 0.62)],
 # la plataforma se parte (12,27 s) y cae al agua
 "s03": [("@12.37", "hielo", 1.0), ("@13.05", "r:chapuzon", 0.7)],
 "s04": [("@13.90", "r:golpe_seco", 0.7), ("@14.65", "zumbido", 0.5), ("@15.20", "r:pop", 0.5)],
 # la tumba (21,97 s), las manos de hueso (22,9 s) y el silbato (26,1 s)
 "s05": [("@20.15", "r:golpe_seco", 0.8), ("@22.00", "r:caida_grava", 0.5), ("@22.95", "r:hueso", 0.5), ("@26.22", "silbato", 1.5)],
 # el zumbido vuelve y se corta en seco cuando dice «ya» (30,42 s)
 "s06": [("@28.57", "zumbido_fin", 0.6)],
}
MUSIC = {1: [("s01", None), ("s02", "amb:bajo_agua"), ("s03", "amb:olas+viento"), ("s04", None)]}
SILENCE = {1: [("s05", "@26.15", 0.35), ("s06", "@33.60", 3.1)]}
FUENTES = """
- Bloop: 1997, hidrófonos separados más de 3.219 km en el Pacífico; fue un «icequake»: un iceberg que se parte de un glaciar de la Antártida (NOAA, oceanservice.noaa.gov/facts/bloop.html).
- El zumbido («the Hum»): lo oye un 2–4 % de la gente, «sobre todo de noche»; la fuente: «nadie sabe» (EarthSky, earthsky.org/human-world/the-hum-scientific-update-unsolved-mysteries).
  Un estudio alemán de 2026 sospecha que en muchos casos es un acúfeno de baja frecuencia; no está cerrado.
- Silbato de la muerte: hallado en Tlatelolco (Ciudad de México) en las manos del esqueleto de un hombre sacrificado, templo de Ehécatl (history.com/articles/aztec-death-whistle-mystery-theories;
  allthatsinteresting.com/aztec-death-whistle). El grito famoso es de réplicas modernas, más duras que las originales (Wikipedia, «Aztec death whistle») → por eso dice «las réplicas suenan así».
- Cerebro: a los oyentes les pareció aterrador y activó regiones afectivas del cerebro y respuesta de urgencia (Frühholz et al., Communications Psychology, nov-2024; U. de Zúrich; Live Science).
"""
