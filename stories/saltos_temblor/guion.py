# «¿Cuántas personas tienen que saltar al mismo tiempo para hacer temblar la tierra?» — PREGUNTA GANCHO (1g, 1.ª franja 11:00), para el domingo 20-dic.
# Por qué ahora: la pregunta con número para adivinar es lo que más retiene en la cuenta (hormigas 42 % en TikTok y 60 % en Instagram, gorila 29 %); y este año los «sismos» por goles fueron noticia
# en el Mundial (final España–Argentina captada por sismógrafos, gol de Quiñones en Ciudad de México). Se copia la FÓRMULA (pregunta → adivina → respuesta absurda → giro local), no un video ajeno. Sin sustos.
# Giro: cincuenta millones no alcanzan… pero unas decenas de hinchas sí vaciaron cinco edificios en Bogotá. Bucle: «¿cuántas dijiste?» con la imagen del cuadro 0.
STYLE = "3d"
PERFIL = "multitud_salta"
SNR_VOZ = 15
TITLE = ("¿Cuántas personas hacen temblar la tierra?", "")
PARTS = {
1: [
 ("s01", "N", "¿Cuántas personas tienen que saltar al mismo tiempo para hacer temblar la tierra? Di un número.", 0.3),
 ("s02", "N", "En un festival en Inglaterra saltaron cincuenta mil. El sismógrafo marcó cero coma seis. Eso no lo siente nadie.", 0.3),
 ("s03", "N", "¿Y si saltamos todos los colombianos? Más de cincuenta millones… daría apenas dos coma seis.", 0.35),
 ("s04", "N", "Para uno de magnitud ocho no alcanza ni el planeta entero.", 0.35),
 ("s05", "N", "Pero en Bogotá, en dos mil veinticuatro, bastaron unas decenas de hinchas saltando. Y evacuaron cinco edificios.", 0.4),
 ("s06", "N", "¿Cuántas dijiste? Comenta tu número.", 1.0),
]}
KEY = {"cuántas", "personas", "saltar", "temblar", "tierra", "número", "cincuenta", "mil", "cero", "seis", "nadie", "todos", "colombianos", "millones", "dos", "ocho", "planeta", "entero", "bogotá", "decenas", "hinchas", "evacuaron", "cinco", "edificios"}
ENDCARD = {1: ("¿CUÁNTAS DIJISTE?", "", "", "COMENTA TU NÚMERO")}
# Todos los saltos de remo/src/salto.tsx caen al tiempo: 0,36 s + 0,72 s · k. Aquí suena cada caída que se VE (los sintetizados entran 0,1 s antes).
def _caidas(a, b, son, g): return [(f"@{0.46 + 0.72 * k:.2f}", son, g) for k in range(60) if a <= 0.36 + 0.72 * k < b]
CUES = {
 "s01": _caidas(0, 5.3, "salto_masa", 0.6) + [("@4.55", "r:pop", 0.5)],
 # festival (5,36–8,84 s) → el papel del sismógrafo (8,84 s) → el perro sigue dormido (10,9 s)
 "s02": _caidas(5.3, 8.8, "salto_masa", 0.72) + [("@7.85", "r:pop", 0.5), ("@8.95", "aguja", 0.7), ("@9.93", "r:golpe_seco", 0.5), ("@10.95", "r:swoosh", 0.4), ("@11.35", "ronquido", 0.4)],
 # Colombia salta (12,57–16,39 s) → el tinto tiembla en cada caída
 "s03": _caidas(12.5, 16.3, "salto_masa", 0.68) + [("@15.45", "r:pop", 0.5), ("@17.02", "taza", 0.6), ("@17.25", "r:golpe_seco", 0.5), ("@17.74", "taza", 0.6), ("@18.40", "taza", 0.5)],
 # la barra sube hasta 4 (20,07 s) y no alcanza (21,1 s)
 "s04": _caidas(18.9, 22.1, "salto_lejos", 0.7) + [("@20.10", "r:sci_whoosh", 0.5), ("@21.12", "r:error", 0.5)],
 # entran los hinchas con el bombo (24,9 s), se mecen los edificios y sale la gente (27,57 s); números 1–5 desde 28,12 s
 "s05": _caidas(25.0, 29.4, "bombo", 0.9) + _caidas(25.0, 29.4, "salto_masa", 0.5) + [("@24.75", "r:swoosh", 0.5), ("@27.55", "temblor", 0.9), ("@27.70", "r:gente_grita#1.6", 0.45)] + [(f"@{28.20 + 0.16 * i:.2f}", "r:pop", 0.45) for i in range(5)],
 "s06": _caidas(29.5, 33.2, "salto_masa", 0.6) + [("@30.40", "r:pop", 0.5), ("@32.10", "r:ovacion#1.3", 0.4)],
}
MUSIC = {1: [("s01", "amb:multitud_grita"), ("s03", None), ("s04", "amb:espacio_drone"), ("s05", "amb:ciudad"), ("s06", "amb:multitud_grita")]}
FUENTES = """
- 50.000 personas saltando al tiempo en el festival de Reading (Inglaterra), experimento del programa de la BBC de Greg Foot: 0,6 en la escala de Richter, medido a ~1 km; para un 8 haría falta muchísima más gente
  que la que vive en el planeta (good.is «What would happen if every person on Earth jumped at once»; bigthink.com «What if everyone on Earth jumped at the same time?»).
- «Eso no lo siente nadie»: los sismos de magnitud menor que ~2,5 normalmente no se sienten, pero los registran los sismógrafos (USGS, Earthquake Magnitude, Energy Release, and Shaking Intensity).
- ≈2,6 para Colombia y ≈4 para todo el planeta son CÁLCULO PROPIO a partir de la medición anterior (energía ∝ 10^(1,5·M), suponiendo que todos saltan juntos en el mismo sitio): 0,6 + log10(53 millones/50.000)/1,5 = 2,6;
  0,6 + log10(8.000 millones/50.000)/1,5 = 4,1. Por eso en pantalla llevan «≈». Población de Colombia: más de 53 millones (proyección DANE 2026).
- Bogotá: noche del martes 23-jul-2024, Ciudad Salitre. Decenas de hinchas de Atlético Nacional saltaban a la salida del edificio donde se hospedaba el equipo; al menos cinco edificios evacuados creyendo que era un sismo;
  los Bomberos vieron que solo ese sector lo reportaba (El Tiempo y El Heraldo, 24/25-jul-2024).
"""
