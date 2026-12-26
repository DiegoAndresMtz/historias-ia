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
 ("v01", "N", "Si aciertas las tres, eres más rápido que casi todos. Tienes un segundo.", 0.3),
 ("v02", "N", "Uno: el pelo y las uñas siguen creciendo cuando ya estás muerto.", 1.0),
 ("v03", "N", "Mito. La piel se seca, se encoge… y por eso parecen más largos.", 0.3),
 ("v04", "N", "Dos: hoy hay más gente viva que muerta en toda la historia.", 1.0),
 ("v05", "N", "Mito. Por cada persona viva hay unos catorce muertos.", 0.3),
 ("v06", "N", "Y tres: te puedes morir de un susto.", 1.0),
 ("v07", "N", "Verdad. Un susto suelta tanta adrenalina que el corazón puede perder el ritmo… y pararse.", 0.35),
 ("v08", "N", "¿Cuántas acertaste? Si fueron tres, vuélvelo a ver: seguro hiciste trampa.", 1.3),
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
 "v01": [("+1.44", "tiza_corta", 0.45), ("+1.69", "tiza_corta", 0.3)],
 "v02": [("+0.00", "borrador", 0.6), ("+0.05", "tiza_larga", 0.4), ("+0.23", "tiza_golpe", 0.5), ("+1.57", "tiza", 0.3),
         ("+1.62", "pelitos", 0.45), ("+1.75", "tiza_corta", 0.35), ("+3.49", "tic_cuenta", 1.0)],
 "v03": [("+0.10", "tiza_sello", 1.0), ("+0.06", "r:error", 0.3), ("+0.40", "r:swoosh", 0.3), ("+0.75", "tiza_corta", 0.4),
         ("+1.28", "tiza", 0.35), ("+1.43", "crujido", 0.45), ("+1.76", "tiza_corta", 0.35), ("+1.86", "tiza_corta", 0.3), ("+2.26", "tiza", 0.3)],
 "v04": [("+0.00", "borrador", 0.6), ("+0.10", "tiza_golpe", 0.5), ("+0.28", "tiza_larga", 0.4), ("+0.90", "tiza", 0.35),
         ("+1.21", "tiza_corta", 0.3), ("+1.62", "tiza_corta", 0.3), ("+3.27", "tic_cuenta", 1.0)],
 "v05": [("+0.10", "tiza_sello", 1.0), ("+0.05", "r:error", 0.3), ("+0.52", "tiza_puntos", 0.6), ("+0.47", "r:susurros#2.6", 0.3),
         ("+2.99", "aliento", 0.5), ("+2.94", "r:golpe_seco", 0.35)],
 "v06": [("+0.00", "borrador", 0.6), ("+0.10", "tiza", 0.35), ("+0.44", "tiza_larga", 0.35), ("+0.94", "tiza_larga", 0.3),
         ("+1.41", "aliento", 0.35), ("+2.26", "tic_cuenta", 1.0)],
 "v07": [("+0.10", "tiza_sello", 1.0), ("+0.05", "r:acierto", 0.35), ("+0.67", "r:swoosh", 0.35), ("+0.72", "r:golpe_seco", 1.0),
         ("+1.41", "r:latido#0.45", 0.7), ("+2.09", "r:latido#0.45", 0.75), ("+2.61", "r:latido#0.45", 0.8), ("+3.05", "r:latido#0.45", 0.85),
         ("+3.43", "r:latido#0.45", 0.9), ("+3.77", "r:latido#0.45", 0.9),
         ("+4.02", "latido_uno", 0.5), ("+4.15", "latido_uno", 0.4), ("+4.23", "latido_uno", 0.45), ("+4.40", "latido_uno", 0.35), ("+4.48", "latido_uno", 0.4),
         ("+1.61", "tiza", 0.35), ("+1.66", "tiza_corta", 0.3)],
 "v08": [("+0.00", "r:swoosh", 0.3), ("+0.00", "tiza", 0.35), ("+1.55", "tiza_golpe", 0.5), ("+1.90", "tiza_golpe", 0.5), ("+2.20", "tiza_golpe", 0.5),
         ("+2.51", "tiza_golpe", 0.55), ("+2.56", "r:pop", 0.3)],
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
