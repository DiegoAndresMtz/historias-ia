# «¿Cuántas horas puede estar el recalentado afuera de la nevera?» — PREGUNTA GANCHO (1g, 1.ª franja sábado 11:00 a. m.), para el sábado 26-dic.
# Por qué: lo que más retiene en la cuenta es «¿cuántos/cuánto…?» con número para adivinar sobre algo TUYO y de HOY (mosquitos 52 %, hormigas 48 %, globos 37 %);
# el 26 de diciembre media Colombia está comiendo recalentado (lechona, tamal, natilla) que quedó en la mesa toda la noche.
# Escalera para adivinar (22:00 → 00:00 → 06:00, el contador de bacterias se duplica cada 20 min) y giro: recalentarlo no lo salva (toxina que el calor no destruye).
# Bucle: la última frase vuelve a la pregunta del cuadro 0. Sin sustos ni tambores de terror.
STYLE = "3d"
PERFIL = "cocina_recalentado"
SNR_VOZ = 15
TITLE = ("¿Cuántas horas puede estar el recalentado afuera de la nevera?", "")
PARTS = {
1: [
 ("r01", "N", "¿Cuántas horas puede estar el recalentado afuera de la nevera? Di un número.", 0.35),
 ("r02", "N", "El de anoche quedó en la mesa desde las diez.", 0.25),
 ("r03", "N", "Si le cae una sola bacteria, puede duplicarse cada veinte minutos.", 0.25),
 ("r04", "N", "A las doce ya son sesenta y cuatro.", 0.25),
 ("r05", "N", "A las seis de la mañana: más de dieciséis millones.", 0.35),
 ("r06", "N", "Y recalentarlo no lo salva: algunas dejan un veneno que el calor no mata.", 0.35),
 ("r07", "N", "La respuesta: dos horas. En tierra caliente, una.", 0.35),
 ("r08", "N", "¿A qué hora guardaste el tuyo? ¿Cuántas horas dijiste?", 1.3),
]}
KEY = {"cuántas", "horas", "recalentado", "nevera", "número", "anoche", "mesa", "diez", "bacteria", "duplicarse", "veinte", "minutos",
       "doce", "sesenta", "cuatro", "seis", "mañana", "dieciséis", "millones", "veneno", "calor", "dos", "tierra", "caliente", "una", "guardaste", "tuyo", "dijiste"}
ENDCARD = {1: ("¿CUÁNTAS HORAS DIJISTE?", "", "", "")}
# Los @ siguen a remo/src/stories/recalentado.tsx (lo que se VE). Acciones y su segundo:
# 0,0 la lechona tapada de bacterias (entrada del perfil: pop_luz; las bacterias bullen) · 3,40 letrero DI UN NÚMERO
# 4,47 corte a anoche · 5,09 letrero ANOCHE · 6,06 se apaga la luz del comedor (interruptor) · 6,81 letrero 10:00 P. M. con el reloj
# 7,32 corte y zoom a la lechona · 7,96–8,51 cae UNA bacteria y aterriza · 9,68–10,13 se parte en dos · 9,58 letrero ×2 · 10,82–11,27 se parten en cuatro
# 11,45 corte: el reloj corre de 10 a 12 y salen bacterias · 12,10 letrero 12:00 → 64
# 13,97 el reloj corre hasta las 6 y la lechona se llena · 14,58 letrero 6:00 · 16,52 llega a 16 millones (sacudón) + letrero
# 17,18 corte a la cocina · 17,60 el tío prende el microondas (bip + zumbido hasta 21,54) · 18,71 las bacterias mueren · 19,98 aparece la nube morada · 21,55 ding
# 21,92 corte a la respuesta · 22,87–23,37 el reloj pinta 2 horas · 23,64 sale el sol de tierra caliente · 25,08 corte: se abre la nevera (25,23)
# 26,98 vuelve al cuadro 0 con la pregunta
CUES = {
 "r01": [("@0.30", "plip_muchos", 0.3), ("@3.40", "r:pop", 0.35)],
 "r02": [("@4.47", "r:swoosh", 0.25), ("@5.09", "r:pop", 0.3), ("@6.06", "r:light-switch-sound-2579", 0.55), ("@6.81", "r:pop", 0.3), ("@6.95", "r:tic_tac#1.2", 0.3)],
 "r03": [("@7.32", "r:swoosh", 0.25), ("@7.96", "r:swoosh", 0.2), ("@8.50", "plip", 0.7), ("@9.58", "r:pop", 0.3), ("@9.90", "plip", 0.75), ("@11.04", "plip", 0.7), ("@11.10", "plip", 0.6)],
 "r04": [("@11.45", "reloj_avanza", 0.5), ("@11.50", "plip_muchos", 0.45), ("@12.10", "r:pop", 0.3)],
 "r05": [("@13.97", "reloj_largo", 0.45), ("@14.00", "plip_largo", 0.5), ("@14.58", "r:pop", 0.3), ("@16.42", "r:pop", 0.35), ("@16.52", "r:golpe_seco", 0.5)],
 "r06": [("@17.18", "r:swoosh", 0.25), ("@17.55", "r:micro_bip", 0.4), ("@17.62", "micro_largo", 0.5), ("@18.61", "r:pop", 0.3), ("@18.71", "r:error", 0.3),
         ("@19.98", "viscoso", 0.4), ("@20.03", "r:pop", 0.3), ("@21.55", "micro_ding", 0.5)],
 "r07": [("@21.92", "r:swoosh", 0.25), ("@22.12", "r:pop", 0.3), ("@22.97", "r:acierto", 0.4), ("@23.64", "ventilador", 0.35), ("@23.74", "r:pop", 0.3)],
 "r08": [("@25.08", "r:swoosh", 0.25), ("@25.25", "nevera", 0.6), ("@25.28", "r:pop", 0.3), ("@25.95", "r:pop", 0.3),
         ("@26.98", "r:swoosh", 0.3), ("@27.05", "r:pop_luz", 0.45), ("@27.10", "plip_muchos", 0.35)],
}
SILENCE = {}
MUSIC = {}
FUENTES = """
- Zona de peligro y regla de las 2 horas: USDA FSIS, «La "Zona de Peligro" (40 °F – 140 °F)»: las bacterias crecen más rápido entre 4,4 °C y 60 °C
  y pueden duplicarse «en apenas 20 minutos»; «nunca deje los alimentos fuera del refrigerador por más de 2 horas»;
  «si la temperatura es superior a 90 °F (32 °C), no deben dejarse afuera más de 1 hora». https://www.fsis.usda.gov/es/node/3295
- Cuenta: de las 10 p. m. a las 12 = 2 h = 6 duplicaciones → 2^6 = 64; a las 6 a. m. = 8 h = 24 duplicaciones → 2^24 = 16.777.216 (si empieza con UNA bacteria y se duplica cada 20 min, el caso más rápido).
- Recalentar no lo salva: la toxina de Staphylococcus aureus «es muy resistente al calor»; cocinar mata la bacteria pero no destruye la toxina
  (University of Nebraska–Lincoln, Food Safety: https://food.unl.edu/staphylococcus-aureus; FDA Bad Bug Book).
- Recalentado: costumbre colombiana de comer el 25–26 de diciembre lo que sobró de la cena (lechona, tamal, natilla). Cultura, sin cifra.
"""
