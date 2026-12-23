# «¿Cuánto pesa tu cabeza cuando miras el celular?» — PREGUNTA GANCHO (1g, 1.ª franja 12:30), para el viernes 25-dic (Navidad).
# Por qué: lo que más retiene en la cuenta es «¿cuántos…?» con número para adivinar sobre TU cuerpo (mosquitos 52 %, hormigas 48 %);
# y el que mira está justo así: con la cabeza agachada mirando el celular (el 25 la familia entera está en la sala, cada uno en su pantalla).
# Escalera para adivinar (0° → 15° → 30° → 45° → 60°, el peso sube en la báscula) y giro: a 60° el cuello carga más que un niño de 8 años
# (aparece el primito sentado en la nuca), y en Colombia lo cargamos más de 4 horas al día. Bucle: la última frase vuelve al cuadro 0.
# Sin sustos, sin tambores de terror.
STYLE = "3d"
PERFIL = "sala_navidad"
SNR_VOZ = 15
TITLE = ("¿Cuánto pesa tu cabeza cuando miras el celular?", "")
PARTS = {
1: [
 ("c01", "N", "¿Cuánto pesa tu cabeza cuando miras el celular? Di un número.", 0.35),
 ("c02", "N", "Derecha, unos cinco kilos.", 0.25),
 ("c03", "N", "Según un cirujano de columna, si la agachas un poquito, tu cuello ya carga doce.", 0.25),
 ("c04", "N", "Un poco más: dieciocho.", 0.2),
 ("c05", "N", "Más: veintidós.", 0.25),
 ("c06", "N", "Y así, como la tienes ahora: veintisiete kilos. Más de lo que pesa un niño de ocho años.", 0.4),
 ("c07", "N", "Y en Colombia lo cargamos más de cuatro horas al día.", 0.4),
 ("c08", "N", "Mira cómo tienes la cabeza ahora mismo. ¿Cuántos kilos dijiste tú?", 1.3),
]}
KEY = {"cuánto", "pesa", "cabeza", "celular", "número", "cinco", "kilos", "doce", "dieciocho", "veintidós", "veintisiete", "niño", "ocho", "años",
       "colombia", "cuatro", "horas", "día", "ahora", "mismo", "cuántos", "tú", "cuello"}
ENDCARD = {1: ("¿CUÁNTOS KILOS DIJISTE?", "", "", "")}
# Los @ siguen a remo/src/stories/cabeza_celular.tsx (lo que se VE). Acciones y su segundo:
# 0,0 Kevin con el primito en la nuca (cuadro 0; entra el sonido del perfil: notificación) · 3,21 letrero DI UN NÚMERO
# 4,2 corte: cabeza derecha y la aguja sube a 5 · 5,18 letrero · 6,46 letrero del estudio · 8,53–10,85 la cabeza se agacha a 15° (cuello que truena, aguja) · 10,65 letrero
# 11,67–12,75 baja a 30° · 12,45 letrero · 13,49–14,32 baja a 45° · 14,02 letrero · 15,03–17,07 baja a 60° · 16,87 letrero 27 KG
# 18,71–19,16 el primito cae sentado en la nuca (golpe + sacudón) · 19,06 letrero · 20,82 corte al sofá de la familia · 21,01 letrero · 21,63–21,99 cuatro letreros 27 KG
# 22,2–23,2 el reloj se llena · 22,84 letrero · 23,96 corte y zoom a la cabeza · 24,16 y 25,71 letreros · 26,55 vuelve al cuadro 0 con la pregunta
CUES = {
 "c01": [("@0.30", "vibra", 0.3), ("@3.21", "r:pop", 0.35)],
 "c02": [("@4.22", "r:swoosh", 0.25), ("@4.28", "bascula", 0.6), ("@5.18", "r:pop", 0.35)],
 "c03": [("@6.46", "r:pop", 0.3), ("@8.57", "crujido_cuello", 0.6), ("@8.62", "bascula", 0.55), ("@10.65", "r:pop", 0.35)],
 "c04": [("@11.70", "crujido_cuello", 0.6), ("@11.74", "bascula", 0.55), ("@12.45", "r:pop", 0.35)],
 "c05": [("@13.52", "crujido_cuello", 0.65), ("@13.56", "bascula", 0.55), ("@14.02", "r:pop", 0.35)],
 "c06": [("@15.08", "crujido_cuello", 0.7), ("@15.12", "bascula", 0.6), ("@16.87", "r:pop", 0.4), ("@18.73", "r:swoosh", 0.3), ("@19.14", "pesa_fuerte", 0.75),
         ("@19.16", "r:golpe_seco", 0.5), ("@19.06", "r:pop", 0.3)],
 "c07": [("@20.78", "r:swoosh", 0.25), ("@21.01", "r:pop", 0.3), ("@21.63", "r:pop", 0.2), ("@21.75", "r:pop", 0.2), ("@21.87", "r:pop", 0.2), ("@21.99", "r:pop", 0.2),
         ("@22.30", "contador", 0.45), ("@22.84", "r:pop", 0.35)],
 "c08": [("@23.98", "r:swoosh", 0.25), ("@24.16", "r:pop", 0.3), ("@25.71", "r:pop", 0.3), ("@26.49", "r:swoosh", 0.3), ("@26.57", "r:pop_luz", 0.45), ("@26.77", "vibra", 0.25)],
}
SILENCE = {}
MUSIC = {}
FUENTES = """
- Peso de la cabeza según la inclinación: Kenneth K. Hansraj (cirujano de columna, New York Spine Surgery & Rehabilitation Medicine),
  «Assessment of stresses in the cervical spine caused by posture and position of the head», Surgical Technology International 25 (2014): 277-279.
  Cabeza derecha 10–12 lb (≈ 4,5–5,4 kg); 15° = 27 lb (≈ 12 kg); 30° = 40 lb (≈ 18 kg); 45° = 49 lb (≈ 22 kg); 60° = 60 lb (≈ 27 kg).
  Es un modelo de computador (fuerza sobre la columna cervical). NPR, 20-nov-2014: https://www.npr.org/sections/thetwo-way/2014/11/20/365473750/keep-your-head-up-text-neck-can-take-a-toll-on-the-spine
- Niño de 8 años: mediana de peso OMS (referencia de crecimiento 5–10 años, 2007) ≈ 25,4 kg niños / 25,0 kg niñas a los 8 años → 27 kg es más.
  https://www.who.int/toolkits/growth-reference-data-for-5to19-years/indicators/weight-for-age-5to10-years
- Colombia: «los colombianos pasan un promedio de 4 horas y 29 minutos al día conectados a sus dispositivos móviles» (We Are Social / Meltwater, Digital 2024; Noticias RCN, 8-may-2024):
  https://www.noticiasrcn.com/tendencias/los-paises-que-mas-usan-el-celular-a-nivel-mundial-colombia-sorprende-692006
"""
