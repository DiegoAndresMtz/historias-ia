# «Pausa el video: ese es tu trabajo esta noche» — DATOS DE MIEDO (1g, 2.ª franja 7:00 p. m.), para el viernes 25-dic.
# Por qué: los datos que más retuvieron fueron los que se JUEGAN («uno es mentira» 46 % y 5 comentarios; prohibidos con «¿a cuál entrarías?» 38 %);
# lo peor fue esperar quieto (pruebas 29 %) y la lista pasiva (océano 24 %, bichos 25 %). Fórmula viral «pausa el video y mira qué te salió»
# (stop-the-video): el que mira escoge su carta y, para ver las otras, vuelve al principio (bucle real).
# 3 trabajos REALES de miedo, el más fuerte de último: #3 probadora de la comida de Hitler, #2 buzo de las aguas negras de CDMX, #1 la granja de cuerpos de Tennessee.
# Sin screamer, nada gráfico (cuerpos siempre tapados con lonas; nunca se dibuja a Hitler).
STYLE = "3d"
PERFIL = "oficina_empleo"
SNR_VOZ = 15
SNR_FX = 5
TITLE = ("Pausa el video: ese es tu trabajo", "")
PARTS = {
1: [
 ("t01", "N", "¡Pausa el video ya! La carta que te salga es tu trabajo esta noche.", 0.45),
 ("t02", "N", "¿El plato? Pruebas la comida de Hitler, por si tiene veneno.", 0.4),
 ("t03", "N", "¿El casco? Buceas en las aguas negras de Ciudad de México. No ves nada… y a veces tocas un cuerpo.", 0.45),
 ("t04", "N", "¿La libreta? Trabajas en una granja de Tennessee donde dejan cuerpos al aire libre, para ver cómo se pudren.", 0.35),
 ("t05", "N", "Y cada año, hasta cincuenta personas donan su cuerpo para terminar ahí.", 0.5),
 ("t06", "N", "¿Cuál te salió? ¿No te gustó? Vuelve al principio y pausa otra vez.", 1.2),
]}
KEY = {"pausa", "video", "carta", "trabajo", "noche", "plato", "comida", "hitler", "veneno", "casco", "aguas", "negras", "méxico", "nada", "cuerpo",
       "libreta", "granja", "tennessee", "cuerpos", "pudren", "año", "cincuenta", "personas", "donan", "ahí"}
ENDCARD = {1: ("¿CUÁL TE SALIÓ?", "", "", "")}
# Los @ siguen a remo/src/stories/trabajos_pausa.tsx (lo que se VE). Acciones y su segundo:
# 0,0 cuadro 0: fichas barajando (entra una cada 0,25 s hasta 4,2) · 4,45 la ficha chiquita cae arriba · 4,6 reloj de la pared · 5,63 sube el tenedor · 6,36 letrero 15 MUCHACHAS
# 7,44 letrero ¿TENDRÁ VENENO? + calavera en el plato · 7,55 traga · 8,17 ficha del casco · 8,6 válvula del casco · 9,3 burbujas · 11,86 se apaga la lámpara (letrero 10 CM)
# 13,0 aparece la mano en lo turbio · 13,68 la toca (sacudón) · 14,42 ficha de la libreta · 14,6 moscas · 16,35 letrero GRANJA · 17,9 zoom a las lonas · 19,86 la investigadora escribe
# 20,36 letrero CRÍMENES · 21,6 CADA AÑO · 22,04–23,6 caen 50 formularios · 23,37 DONAN · 23,68–24,03 cae el formulario de arriba y se firma · 25,05 sello LA GRANJA
# 25,85 ¿CUÁL TE SALIÓ? + baraja (una cada 0,25 s desde 26,0) · 27,81 VUELVE AL PRINCIPIO · 29,40 la baraja arranca igual que en el cuadro 0 (bucle)
CUES = {
 "t01": [("@0.25", "barajar_largo", 0.3)],
 "t02": [("@4.45", "carta_cae", 0.45), ("@4.60", "r:tic_tac#3.2", 0.22), ("@5.63", "tenedor", 0.55), ("@6.36", "r:pop", 0.3), ("@7.44", "r:pop", 0.3),
         ("@7.48", "r:latido#1.2", 0.5), ("@7.56", "trago", 0.75)],
 "t03": [("@8.17", "carta_cae", 0.45), ("@8.60", "casco", 0.6), ("@9.30", "r:burbujas#2.0", 0.45), ("@11.86", "r:light-switch-sound-2579", 0.4),
         ("@11.88", "r:pop", 0.25), ("@13.00", "r:caida_bajo#0.8", 0.3), ("@13.68", "r:latido#1.6", 0.6)],
 "t04": [("@14.42", "carta_cae", 0.45), ("@14.60", "moscas_larga", 0.3), ("@16.35", "r:pop", 0.3), ("@17.85", "moscas", 0.55), ("@19.86", "pluma", 0.55),
         ("@20.36", "r:pop", 0.3)],
 "t05": [("@21.60", "r:pop", 0.3), ("@22.06", "carta_cae", 0.5), ("@22.10", "contador", 0.3), ("@22.40", "carta_cae", 0.4), ("@22.75", "carta_cae", 0.35),
         ("@23.37", "r:pop", 0.3), ("@24.00", "carta_cae", 0.6), ("@24.02", "pluma", 0.45), ("@25.05", "sello", 0.85)],
 "t06": [("@25.85", "r:pop", 0.3), ("@26.00", "barajar_medio", 0.3), ("@27.81", "r:swoosh", 0.35), ("@29.40", "r:pop_luz", 0.35), ("@29.40", "barajar_corto", 0.45)],
}
SILENCE = {}
MUSIC = {1: [("t01", None), ("t03", "amb:bajo_agua"), ("t04", "amb:insectos+aves_bosque"), ("t05", None)]}
FUENTES = """
- Margot Wölk (1917–2014): una de 15 mujeres jóvenes que probaban la comida de Hitler en la Guarida del Lobo (Rastenburg, hoy Kętrzyn, Polonia), durante unos dos años y medio,
  por miedo a que lo envenenaran; comían verduras con arroz o pasta. Lo contó a los 95 años (2012–2013). CBS News / AP: https://www.cbsnews.com/news/hitlers-food-taster-tells-of-poisoning-fears
  ; Smithsonian: https://www.smithsonianmag.com/smart-news/meet-the-woman-who-taste-tested-hitlers-dinner-44682990/ ; https://en.wikipedia.org/wiki/Margot_W%C3%B6lk
- Julio César Cu Cámara: buzo de aguas negras del Sistema de Aguas de la Ciudad de México desde 1983 (38 años en 2021); pierde la visibilidad a unos 10 cm, «allá abajo mis ojos son mis manos»;
  entre lo que encuentra: animales muertos y cuerpos humanos; ha ayudado a la policía a recuperar cuerpos. Mexico News Daily (jul-2021): https://mexiconewsdaily.com/news/at-62-mexico-citys-sewer-diver-continues-to-keep-the-system-working
  ; Chilango: https://www.chilango.com/noticias/buzo-de-aguas-negras-julio-cesar-cu-camara-sacmex/
- Anthropology Research Facility («Body Farm») de la Universidad de Tennessee, Knoxville: creada por William M. Bass (primer cuerpo en 1981), cercada con alambre de púas detrás del
  centro médico; los cuerpos donados se dejan al aire libre para estudiar la descomposición y estimar la hora de la muerte en investigaciones criminales (el FBI entrena allí);
  «thirty to fifty bodies are donated each year» → «hasta cincuenta personas cada año». https://en.wikipedia.org/wiki/University_of_Tennessee_Anthropological_Research_Facility
  ; programa de donación: https://fac.utk.edu/
"""
