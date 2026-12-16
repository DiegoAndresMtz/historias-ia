# «¿Qué pasaría si Papá Noel usara renos de verdad?» — PREGUNTA GANCHO (1g, 1.ª franja 12:30), para el 18-dic.
# Por qué ahora: lo navideño manda esta semana en TikTok («Elf on the Shelf» es el formato n.º 1: 21,4 M, 19,8 M y 10,7 M de vistas en tres videos, virlo.ai, 15-dic-2026)
# y en Colombia cada diciembre vuelve la pelea «¿Papá Noel o el Niño Dios?». Fórmula: pregunta absurda → la cuenta de verdad → giro local → escoge bando.
# Distinto al «¿cuántos…?» de ayer: esta es «¿qué pasaría si…?». Segundo 0 = trineo en llamas. Bucle: termina preguntando por Papá Noel y vuelve al trineo.
STYLE = "3d"
PERFIL = "trineo_navidad"
SNR_VOZ = 15
TITLE = ("¿Y si Papá Noel usara renos de verdad?", "")
PARTS = {
1: [
 ("s01", "N", "¿Qué pasaría si Papá Noel usara renos de verdad? Se prenderían en llamas.", 0.25),
 ("s02", "N", "Un reno corre a ochenta por hora. Para visitar cada casa en una noche, necesita mil kilómetros por segundo.", 0.2),
 ("s03", "N", "De Bogotá a Cartagena en menos de un segundo. A esa velocidad, el aire quema.", 0.25),
 ("s04", "N", "¿Y los regalos? A un kilo por niño, harían falta quince millones de renos. En el mundo no hay ni la mitad.", 0.25),
 ("s05", "N", "Por eso en Colombia los trae el Niño Dios.", 0.35),
 ("s06", "N", "¿Y en tu casa quién? ¿Papá Noel o el Niño Dios?", 1.0),
],
}
KEY = {"papá", "noel", "renos", "llamas", "ochenta", "mil", "kilómetros", "segundo", "bogotá", "cartagena", "aire", "quema", "regalos", "kilo", "niño", "quince", "millones",
       "mitad", "colombia", "dios"}
ENDCARD = {1: ("¿PAPÁ NOEL O EL NIÑO DIOS?", "", "", "COMENTA")}
# Los @ siguen a remo/src/stories/santa_renos.tsx (lo que se VE).
CUES = {
 # cuadro 0: trineo en llamas, cascos en el aire y cascabeles; relincho
 "s01": [("@0.15", "llamas", 0.9), ("@0.15", "galope", 0.5), ("@0.35", "cascabel", 0.5), ("@2.10", "r:caballo#1.5", 0.5), ("@3.20", "llamas", 1.0), ("@2.30", "galope", 0.4)],
 # galopa en la nieve; a los 8,94 s sale disparado
 "s02": [("@4.60", "galope", 0.8), ("@5.80", "r:pop", 0.4), ("@6.30", "galope", 0.7), ("@7.80", "galope", 0.6), ("@8.95", "r:golpe_silbido", 0.7), ("@9.00", "r:cohete#2.2", 0.45), ("@9.50", "r:aterriza", 0.8), ("@9.70", "llamas", 0.6)],
 # Bogotá → Cartagena (12,25 s); vuelve el fuego (14,11 s)
 "s03": [("@12.00", "zumba", 1.0), ("@14.15", "llamas", 1.0), ("@15.27", "r:explosion#1.8", 0.35)],
 # dos regalos; llega la manada (18,77 s); la mitad no existe (20,7 s)
 "s04": [("@16.60", "r:bloop", 0.5), ("@17.48", "r:bloop", 0.5), ("@18.60", "galope", 0.7), ("@19.50", "r:aterriza", 0.8), ("@20.85", "r:error", 0.5), ("@21.60", "r:abucheo#1.8", 0.25)],
 # aparecen los regalos uno por uno
 "s05": [("@22.45", "r:revela", 0.5)] + [(f"@{24.46 + i * 0.09:.2f}", "r:pop", 0.4) for i in range(5)] + [("@24.75", "cascabel", 0.6), ("@24.95", "r:acierto", 0.45)],
 "s06": [("@26.75", "r:pop", 0.5), ("@26.80", "llamas_corta", 0.25), ("@27.15", "r:pop", 0.5), ("@28.50", "cascabel", 0.35)],
}
MUSIC = {1: []}
FUENTES = """
- Reno: hasta 80 km/h (BBC Discover Wildlife, «How far do reindeer migrate»).
- Velocidad: con 31 horas de Nochebuena (husos horarios) la cuenta clásica da 650 millas/s = 1.046 km/s (cálculo de 1990 reproducido en eng.uwaterloo.ca/~comp03a);
  otra cuenta da 1.344 km/s (Tes Magazine, «'Tis the season to kill Santa (with science)»). Se dice «mil kilómetros por segundo». Las dos concluyen que se vaporizarían por el aire.
- Bogotá–Cartagena: ~650 km en línea recta → 0,65 s.
- Renos: 2.300 millones de menores de 18 años (US Census Bureau 2024, worldpopulationclock.net) × 1 kg ÷ 136 kg (300 libras por reno, misma cuenta clásica) = 16,9 millones → «quince millones» es el redondeo hacia abajo
  (con 2.050 millones de niños ya da 15). Renos que existen: 2,4 millones (UICN, vía Mongabay nov-2025) a 7 millones contando domésticos (A-Z Animals) → «ni la mitad».
- Colombia: los regalos los trae tradicionalmente el Niño Dios (El Tiempo, «¿Papá Noel o Niño Dios?»; colombia.com).
"""
