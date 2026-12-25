# «¿Verdad o mito?» — DATOS DE MIEDO (1g, 2.ª franja domingo 7:00 p. m.), para el domingo 27-dic.
# Por qué: el mejor «datos» de la cuenta fue el JUEGO donde el que mira escoge («uno es mentira» 46 %); el peor, la lista pasiva
# (monstruos de Navidad en teatro de sombras, 17,7 %). Aquí el que mira contesta cada dato en ~1 s (cuenta 3-2-1, nada de esperas largas),
# el más fuerte va de último y el cierre pide cuántas acertó (bucle al cuadro 0). Estilo nuevo: PIZARRA DE COLEGIO con tiza.
STYLE = "3d"
PERFIL = "salon_tiza"
SNR_VOZ = 15
TITLE = ("¿Verdad o mito?", "")
PARTS = {
1: [
 ("v01", "N", "¿Verdad o mito? Tienes un segundo para cada uno.", 0.3),
 ("v02", "N", "Uno: el pelo y las uñas siguen creciendo después de muerto.", 1.0),
 ("v03", "N", "Mito. Es la piel, que se seca y se encoge.", 0.3),
 ("v04", "N", "Dos: hoy hay más gente viva que muerta en toda la historia.", 1.0),
 ("v05", "N", "Mito. Por cada persona viva hay unos catorce muertos.", 0.3),
 ("v06", "N", "Y tres: te puedes morir de un susto.", 1.0),
 ("v07", "N", "Verdad. El susto suelta tanta adrenalina que el corazón puede perder el ritmo.", 0.35),
 ("v08", "N", "¿Cuántas acertaste? Comenta: cero, una, dos o tres.", 1.3),
]}
KEY = {"verdad", "mito", "segundo", "pelo", "uñas", "creciendo", "muerto", "piel", "seca", "encoge", "viva", "muerta", "historia",
       "persona", "catorce", "muertos", "morir", "susto", "adrenalina", "corazón", "ritmo", "acertaste", "cero", "una", "dos", "tres"}
ENDCARD = {1: ("¿CUÁNTAS ACERTASTE?", "", "", "")}
# Los @ siguen a remo/src/stories/verdad_mito.tsx (lo que se VE). Los sintetizados suenan 0,1 s antes del @ y los grabados (r:) 0,05 s antes,
# por eso cada @ va corrido +0,1 / +0,05 sobre el segundo de la acción. Acciones y su segundo:
# 0,0 pizarra con el muerto y «¿VERDAD O MITO?» (entrada del perfil: golpe_seco = tiza contra el tablero) · 1,69 se escribe «¡1 SEG!» · 1,94 subrayado
# 3,13 el borrador barre la pizarra · 3,48 se dibuja otra vez el ataúd · 3,66–5,6 se escribe el dato 1 · 5,08–6,67 crecen el pelo y las uñas · 5,18 flecha
# 6,85 / 7,16 / 7,47 cuenta 3-2-1 · 7,80 sello ¡MITO! (golpe + círculo) · 8,15 zoom a la mano · 8,45 se dibuja el dedo · 8,98 «LA PIEL SE SECA»
# 9,13–10,11 la piel se arruga y se encoge · 9,46 «…Y SE ENCOGE» · 9,56 flechas · 9,96 «la uña solo se ve más larga»
# 10,17 borrador · 10,57 se escribe el dato 2 · 11,37 se dibuja la persona viva · 11,68 VIVOS · 12,09 ¿MUERTOS? · 13,67 cuenta 3-2-1 · 14,62 sello ¡MITO!
# 15,04–17,26 aparecen los 14 muertos uno por uno (cada 0,159 s) con susurros · 17,51 el vivo voltea a mirarlos y se asusta
# 17,79 borrador · 18,19 se dibuja la muchacha · 18,53 se escribe el dato 3 · 19,03–20,6 se dibuja la cosa alta detrás · 20,28 cuenta 3-2-1
# 21,23 sello ¡VERDAD! · 21,90 ¡BU!: la mano se estira, ella salta (sacudón) · 22,59 corte al corazón: latidos que se aceleran 72→190 (22,59 23,27 23,79 24,23 24,61 24,95)
# 22,74 «ADRENALINA» · 22,79–23,1 flechas · 25,12 pierde el ritmo: latidos desordenados y la línea se enloquece · 25,70 vuelve el cuadro 0
# 25,95 «¿CUÁNTAS ACERTASTE?» · 27,55 / 27,90 / 28,20 / 28,51 se encierran el 0, 1, 2 y 3
CUES = {
 "v01": [("@1.79", "tiza_corta", 0.45), ("@2.04", "tiza_corta", 0.3)],
 "v02": [("@3.23", "borrador", 0.6), ("@3.58", "tiza_larga", 0.4), ("@3.76", "tiza_golpe", 0.5), ("@5.10", "tiza", 0.3),
         ("@5.15", "pelitos", 0.45), ("@5.28", "tiza_corta", 0.35), ("@7.02", "tic_cuenta", 1.0)],
 "v03": [("@7.90", "tiza_sello", 1.0), ("@7.86", "r:error", 0.3), ("@8.20", "r:swoosh", 0.3), ("@8.55", "tiza_corta", 0.4),
         ("@9.08", "tiza", 0.35), ("@9.23", "crujido", 0.45), ("@9.56", "tiza_corta", 0.35), ("@9.66", "tiza_corta", 0.3), ("@10.06", "tiza", 0.3)],
 "v04": [("@10.27", "borrador", 0.6), ("@10.67", "tiza_golpe", 0.5), ("@10.85", "tiza_larga", 0.4), ("@11.47", "tiza", 0.35),
         ("@11.78", "tiza_corta", 0.3), ("@12.19", "tiza_corta", 0.3), ("@13.84", "tic_cuenta", 1.0)],
 "v05": [("@14.72", "tiza_sello", 1.0), ("@14.67", "r:error", 0.3), ("@15.14", "tiza_puntos", 0.6), ("@15.09", "r:susurros#2.6", 0.3),
         ("@17.61", "aliento", 0.5), ("@17.56", "r:golpe_seco", 0.35)],
 "v06": [("@17.89", "borrador", 0.6), ("@18.29", "tiza", 0.35), ("@18.63", "tiza_larga", 0.35), ("@19.13", "tiza_larga", 0.3),
         ("@19.60", "aliento", 0.35), ("@20.45", "tic_cuenta", 1.0)],
 "v07": [("@21.33", "tiza_sello", 1.0), ("@21.28", "r:acierto", 0.35), ("@21.90", "r:swoosh", 0.35), ("@21.95", "r:golpe_seco", 1.0),
         ("@22.64", "r:latido#0.45", 0.7), ("@23.32", "r:latido#0.45", 0.75), ("@23.84", "r:latido#0.45", 0.8), ("@24.28", "r:latido#0.45", 0.85),
         ("@24.66", "r:latido#0.45", 0.9), ("@25.00", "r:latido#0.45", 0.9),
         ("@25.25", "latido_uno", 0.5), ("@25.38", "latido_uno", 0.4), ("@25.46", "latido_uno", 0.45), ("@25.63", "latido_uno", 0.35), ("@25.71", "latido_uno", 0.4),
         ("@22.84", "tiza", 0.35), ("@22.89", "tiza_corta", 0.3)],
 "v08": [("@25.75", "r:swoosh", 0.3), ("@26.05", "tiza", 0.35), ("@27.65", "tiza_golpe", 0.5), ("@28.00", "tiza_golpe", 0.5), ("@28.30", "tiza_golpe", 0.5),
         ("@28.61", "tiza_golpe", 0.55), ("@28.66", "r:pop", 0.3)],
}
SILENCE = {}
MUSIC = {}
FUENTES = """
- Pelo y uñas después de la muerte = MITO: Vreeman RC, Carroll AE, «Medical myths», BMJ 2007;335:1288. El cuerpo se deshidrata, la piel alrededor
  del pelo y de las uñas se retrae y por eso PARECEN más largos (efecto óptico); el crecimiento real necesita regulación hormonal que se acaba con la muerte.
  https://pmc.ncbi.nlm.nih.gov/articles/PMC2151163/
- Más vivos que muertos = MITO: Population Reference Bureau, «How Many People Have Ever Lived on Earth?» (2022): ≈117.020 millones de personas
  han nacido; 7.963 millones vivos a mediados de 2022 (6,8 %) → ≈109.000 millones de muertos ≈ 13,7 por cada vivo («unos catorce»).
  https://www.prb.org/articles/how-many-people-have-ever-lived-on-earth/
- Morir de un susto = VERDAD: Scientific American, «Can You Really Be Scared to Death?» (Martin Samuels, neurólogo, Harvard): «Absolutely, no question about it».
  La adrenalina en grandes cantidades es tóxica para el corazón: abre los canales de calcio, el músculo no se relaja y aparecen ritmos anormales
  (fibrilación ventricular). https://www.scientificamerican.com/article/scared-to-death-heart-attack/
"""
