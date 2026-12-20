# «¿Cuántos globos de helio se necesitan para hacerte volar?» — PREGUNTA GANCHO (1g, 1.ª franja 12:30), para el martes 22-dic.
# Por qué ahora: el 11-dic-2026 la youtuber Michelle Khare voló en California una casa colgada de 609 globos (como la de «Up») y el video es noticia viral esta semana (La Nación, Citytv, Telemundo, TV Azteca).
# Además lo que más retiene en la cuenta es «¿cuántos…?» con número para adivinar sobre TU cuerpo (hormigas: 48 % en TikTok). Se copia la FÓRMULA, no un video ajeno. Sin sustos.
# Giro: subir es fácil; el cura de los globos (Brasil, 2008) subió casi 6.000 m con un GPS que no sabía usar. Bucle: «¿cuántos para bajar?» → cuadro 0.
STYLE = "3d"
PERFIL = "cielo_globos"
SNR_VOZ = 15
TITLE = ("¿Cuántos globos para hacerte volar?", "")
PARTS = {
1: [
 ("g01", "N", "¿Cuántos globos de helio se necesitan para hacerte volar?", 0.35),
 ("g02", "N", "Uno levanta diez gramos: dos monedas.", 0.25),
 ("g03", "N", "Cien, apenas un kilo de arroz.", 0.25),
 ("g04", "N", "Si pesas setenta kilos, necesitas siete mil.", 0.4),
 ("g05", "N", "Este mes, en California, volaron una casa con seiscientos nueve. Pero eran gigantes.", 0.35),
 ("g06", "N", "Y en Brasil, un cura se amarró a mil. Subió casi seis mil metros.", 0.3),
 ("g07", "N", "Llevaba GPS. Pero no sabía usarlo. Apareció en el mar, meses después.", 0.45),
 ("g08", "N", "Siete mil para subir. ¿Y para bajar?", 1.3),
]}
KEY = {"cuántos", "globos", "helio", "volar", "uno", "diez", "gramos", "monedas", "cien", "kilo", "arroz", "setenta", "siete", "mil", "california", "casa", "seiscientos", "nueve", "gigantes", "cura", "seis", "metros", "gps", "no", "mar", "subir", "bajar"}
ENDCARD = {1: ("¿CUÁNTOS DIJISTE?", "", "", "")}
# Los @ siguen a remo/src/stories/globos.tsx (lo que se VE).
POPS = [28.95, 29.07, 29.12, 29.17, 29.22, 29.3, 29.41, 29.54, 29.6, 29.65, 29.74]   # segundo exacto en que revienta cada globo
CUES = {
 # caucho de los globos que se rozan y el tenis que se cae
 "g01": [("@0.25", "globo_roce", 0.45), ("@1.10", "r:swoosh", 0.35), ("@2.60", "globo_roce1", 0.4)],
 # dos monedas caen en la canastica (5,41 y 5,72 s)
 "g02": [("@3.70", "helio", 0.45), ("@5.52", "moneda1", 0.8), ("@5.83", "moneda1", 0.85)],
 # cien globos y la bolsa de arroz (7,38 s)
 "g03": [("@6.20", "helio", 0.4), ("@6.75", "globo_roce", 0.4), ("@7.48", "arroz", 0.9)],
 # la cuenta sube a 7.000 (10,2 → 11,2 s) y despega
 "g04": [("@8.50", "r:pop", 0.35), ("@10.30", "contador", 0.7), ("@10.40", "globo_roce", 0.4), ("@11.25", "r:swoosh", 0.6), ("@11.45", "globo_roce", 0.45)],
 # la casa y el globo gigante que se infla (15,65 s)
 "g05": [("@11.85", "r:swoosh", 0.4), ("@12.60", "viga_corta", 0.35), ("@14.65", "r:pop", 0.45), ("@15.78", "helio", 0.8), ("@16.20", "globo_roce", 0.5)],
 # sube el altímetro (19,5 s)
 "g06": [("@17.20", "r:swoosh", 0.4), ("@19.60", "r:swoosh", 0.45), ("@19.70", "contador", 0.45), ("@20.60", "contador", 0.35)],
 # GPS sin señal, error, y el mar (23,6 s)
 "g07": [("@21.30", "r:micro_bip", 0.35), ("@22.71", "r:error", 0.4), ("@23.65", "r:olas#2.8", 0.6)],
 # llega el gavilán, pica el primer globo (28,48 s) y revientan los demás
 "g08": [("@26.25", "r:swoosh", 0.35), ("@26.70", "r:palomas#1.3", 0.45), ("@27.65", "r:pop", 0.4), ("@28.58", "globo_pum", 1.5)] + [(f"@{p}", "globo_pum", 0.85 + 0.15 * (i % 4)) for i, p in enumerate(POPS)] + [("@29.10", "caida_corta", 0.4)],
}
MUSIC = {1: [("g06", "amb:viento2"), ("g08", None)]}
FUENTES = """
- Un globo de fiesta de 11 pulgadas (28 cm) con helio levanta ~10 g de carga útil, «lo que pesan dos monedas de cinco centavos»; para 199 libras (90 kg) harían falta ~9.000 (Omni Calculator, «How many helium balloons to lift you?»).
  CÁLCULO PROPIO con esa cifra: 100 globos = 1 kg; 70 kg ÷ 10 g = 7.000. (HowStuffWorks usa 14 g por globo sin contar el peso del globo ni la cuerda: daría ~5.000.)
- Moneda nueva de 200 pesos: 4,61 g (Banco de la República) → dos = 9,2 g.
- Casa de «Up»: 11-dic-2026, Michelle Khare, 609 globos, despegó del lago Skinner (California), más de 8 horas, 132 km, hasta 3.726 m (La Nación 14-dic-2026; stupiddope.com; earlygame.com).
  «Gigantes» = CÁLCULO PROPIO: los globos debían cargar más de 2.600 kg → más de 4 kg cada uno, unas 400 veces un globo de fiesta.
- Adelir Antônio de Carli, 20-abr-2008, Paranaguá (Brasil): 1.000 globos, ~5.800 m; por teléfono pidió ayuda para operar el GPS; sus restos aparecieron en el mar el 4-jul-2008 y el ADN lo confirmó el 29-jul (Wikipedia con prensa brasileña; LADbible 13-sep-2024).
  1.000 globos de fiesta de 10 g solo levantan 10 kg: los suyos tenían que ser más grandes (en pantalla: «MÁS GRANDES»).
"""
