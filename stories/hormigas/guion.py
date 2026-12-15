# «¿Cuántas hormigas se necesitan para levantarte?» — PREGUNTA GANCHO (1g, 1.ª franja 12:30), para el 17-dic.
# Por qué ahora: nuestro mejor video (29 % de retención) fue un «¿cuántos…?» con número para comentar (gorila). Esta semana en TikTok los ganchos de
# curiosidad (34,8 %) y comparación (32,4 %) siguen por encima de la pregunta pelada (27,7 %) → aquí van los tres juntos (virlo.ai, semana del 14-dic-2026).
# Se copia la FÓRMULA (¿cuántos…? → intentos que fallan → la cuenta → giro → tu número), no un video de otro creador. Sin sustos.
# Segundo 0 = un man acostado en el aire cargado por miles de hormigas. Bucle: «¿cuántas dijiste?» → vuelve a la pregunta.
STYLE = "3d"
PERFIL = "parque_hormigas"   # parque de día con pájaros e insectos
SNR_VOZ = 15
TITLE = ("¿Cuántas hormigas para levantarte?", "")
PARTS = {
1: [
 ("a01", "N", "¿Cuántas hormigas se necesitan para levantarte? Mil no pueden. Diez mil, tampoco.", 0.25),
 ("a02", "N", "Hay una que pesa cinco miligramos y carga cien veces su peso: medio gramo.", 0.25),
 ("a03", "N", "Si pesas setenta kilos, en pura fuerza bastan ciento cuarenta mil. Y al aire.", 0.35),
 ("a04", "N", "¿De dónde salen tantas? En el planeta hay dos millones y medio de hormigas por cada persona.", 0.25),
 ("a05", "N", "Por suerte, en Santander nos las comemos primero.", 0.3),
 ("a06", "N", "¿Tú cuántas dijiste? Comenta tu número.", 1.1),
],
}
KEY = {"cuántas", "hormigas", "mil", "diez", "cinco", "miligramos", "cien", "veces", "medio", "gramo", "setenta", "kilos", "fuerza", "ciento", "cuarenta",
       "aire", "dos", "millones", "persona", "santander", "comemos", "número", "comenta"}
ENDCARD = {1: ("¿CUÁNTAS DIJISTE?", "", "", "COMENTA TU NÚMERO")}
# Los @ siguen a remo/src/stories/hormigas.tsx (lo que se VE); las palabras, lo que se NOMBRA.
CUES = {
 "a01": [("@0.30", "patitas", 0.5), ("@2.70", "r:swipe", 0.5), ("@3.15", "r:error", 0.45), ("@3.60", "patitas", 0.5), ("@4.25", "r:error", 0.55)],
 # la pesa cae sobre la hormiga (7,40 s)
 "a02": [("@7.05", "r:swoosh", 0.5), ("@7.40", "r:golpe_seco", 0.9), ("@7.42", "r:aterriza", 0.7), ("medio", "r:bloop", 0.5)],
 # llegan corriendo, la cuenta sube y ¡al aire! (14,09 s)
 "a03": [("@9.70", "patitas", 0.6), ("@11.20", "patitas", 0.7), ("@12.60", "patitas", 0.8), ("@12.10", "r:redoble", 0.35), ("@14.09", "r:aterriza", 1.0), ("@14.12", "r:swoosh", 0.7), ("@14.35", "r:ovacion", 0.45)],
 # planeta; aparece la montaña (18,98 s)
 "a04": [("@15.00", "patitas", 0.5), ("@16.60", "patitas", 0.5), ("@18.98", "r:aterriza", 0.8), ("@19.05", "patitas", 0.7)],
 # mordisco a la culona (22,45 s) y la hormiga que sale corriendo
 "a05": [("@22.48", "crujido", 1.0), ("@22.75", "patitas", 0.6), ("@23.15", "crujido", 0.6)],
 "a06": [("@23.90", "r:pop", 0.5), ("@24.60", "patitas", 0.5), ("número", "r:ovacion", 0.3)],
}
MUSIC = {1: []}
FUENTES = """
- Hormiga tejedora asiática (Oecophylla): carga 500 mg, «unas 100 veces su peso corporal» → pesa ~5 mg (BBC Science Focus «How strong are ants?»;
  foto premiada de Thomas Endlein, U. de Cambridge, cam.ac.uk/node/24594, popsci.com 2010).
- Cuenta propia: 70 kg ÷ 0,5 g = 140.000 hormigas (solo fuerza; en la práctica habría que acomodarlas debajo → por eso dice «en pura fuerza»).
- ~20.000 billones de hormigas en la Tierra, unos 2,5 millones por persona; pesan más que todas las aves y mamíferos silvestres juntos
  (Schultheiss et al., PNAS 2022; NPR, 21-sep-2022).
- Hormigas culonas de Santander: se comen «tostadas y con sal» (Radio Nacional de Colombia, radionacional.co).
"""
