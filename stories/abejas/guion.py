# «¿Cuántas picaduras de abeja aguanta tu cuerpo?» — PREGUNTA GANCHO (1g, 1.ª franja domingo 11:00 a. m.), para el domingo 27-dic.
# Por qué: lo que más retiene en la cuenta es «¿cuántos…?» con número sobre TU cuerpo y un enjambre de bichos (mosquitos 52 %, hormigas 48 %).
# Escalera para adivinar (1 → 15 → 500 → 1.100 → 2.443) con contador que sube, giro real (el récord se tiró al río: las abejas esperaron y un cocodrilo
# se comió a su perro) y consejo útil. Bucle: la última frase vuelve a la pregunta del cuadro 0. Sin sustos ni tambores de terror.
STYLE = "3d"
PERFIL = "enjambre_abejas"
SNR_VOZ = 15
TITLE = ("¿Cuántas picaduras de abeja aguanta tu cuerpo?", "")
PARTS = {
1: [
 ("a01", "N", "A este señor le contaron las picaduras una por una… ¿cuántas aguantarías tú?", 0.3),
 ("a02", "N", "Una sola ya duele; con quince te tienen que llevar a urgencias.", 0.2),
 ("a03", "N", "Quinientas pueden matar a un niño.", 0.25),
 ("a04", "N", "Y un adulto aguanta unas mil cien.", 0.3),
 ("a05", "N", "Pero en el sesenta y dos, en Zimbabue, a este hombre le contaron dos mil cuatrocientas cuarenta y tres. Y vivió.", 0.35),
 ("a06", "N", "Lo peor no fueron las abejas: se tiró a un río, lo esperaron arriba… y un cocodrilo se comió a su perro.", 0.35),
 ("a07", "N", "Por eso, si te persiguen, nunca te metas al agua: corre. Te siguen más de cuatrocientos metros.", 0.3),
 ("a08", "N", "Ahora sí: ¿cuántas aguantarías tú?", 1.3),
]}
KEY = {"cuántas", "picaduras", "abeja", "aguanta", "cuerpo", "número", "una", "duele", "quince", "urgencias", "quinientas", "matar", "niño", "adulto", "mil", "cien",
       "sesenta", "dos", "zimbabue", "cuatrocientas", "cuarenta", "tres", "vivió", "río", "esperaron", "afuera", "cocodrilo", "perro", "agua", "corre",
       "cuatrocientos", "metros", "dijiste"}
ENDCARD = {1: ("¿CUÁNTAS DIJISTE?", "", "", "")}
# Los @ siguen a remo/src/stories/abejas.tsx (lo que se VE). Acciones y su segundo:
# 0,0 Duván cubierto de abejas (zumbido del enjambre) · 2,72 letrero DI UN NÚMERO
# 3,90 llega una abeja volando · 4,38 PICA (sacudón, contador en 1) · 5,08 letrero 15 = URGENCIAS · 5,13 entra el enjambre y el contador sube a 15 · 5,96 cruz de urgencias
# 7,00 la silueta del niño se llena de puntos (contador 15→500) · 8,04 se pone gris · 8,45 letrero PUEDEN MATAR A UN NIÑO
# 9,56 la del adulto se llena (500→1.100) · 10,89 letrero ADULTO · 12,39 letrero 1962 · ZIMBABUE · 15,29–17,12 el contador vuela a 2.443 y los puntos se salen
# 16,77 letrero EL RÉCORD · 17,07 golpe y sacudón · 17,44 sello VIVIÓ
# 19,08 ¡CHAPUZÓN! en el río · 19,68 sacan la cabeza (salpicón) · 20,19 letrero TE ESPERAN AFUERA (el enjambre encima del agua) · 21,53 la estela del cocodrilo
# 22,13 letrero …Y UN COCODRILO · 22,60 el perro chilla · 22,91 el perro se hunde (salpicón + burbujas)
# 26,04 ✗ sobre el charco + letrero NO TE METAS AL AGUA · 26,51 ¡CORRE! (pasos sobre tierra, el enjambre detrás) · 28,15 letrero +400 m · 29,48 vuelve al cuadro 0
CUES = {
 "a01": [("+0.00", "abejas_larga", 0.55), ("+2.37", "r:pop", 0.35)],
 "a02": [("+0.00", "abeja", 0.6), ("+0.11", "picadura", 0.9), ("+0.16", "r:golpe_seco", 0.4), ("+0.18", "r:pop", 0.3), ("+0.86", "r:pop", 0.3),
         ("+0.88", "abejas_corta", 0.45), ("+0.91", "picaduras", 0.55), ("+0.91", "contador", 0.35), ("+1.74", "r:pop", 0.35), ("+1.74", "r:sirenas#1.0", 0.22)],
 "a03": [("+0.00", "picaduras_largo", 0.5), ("+0.00", "contador", 0.35), ("+0.94", "r:error", 0.3), ("+1.35", "r:pop", 0.3)],
 "a04": [("+0.08", "picaduras", 0.45), ("+0.08", "contador", 0.35), ("+1.41", "r:pop", 0.3)],
 "a05": [("+0.00", "r:swoosh", 0.25), ("+0.00", "abejas_nube", 0.35), ("+0.49", "r:pop", 0.3), ("+3.39", "picaduras_largo", 0.55), ("+3.39", "contador", 0.4),
         ("+4.87", "r:pop", 0.3), ("+5.17", "r:golpe_seco", 0.55), ("+5.54", "r:acierto", 0.45)],
 "a06": [("+0.19", "abejas_larga", 0.45), ("+0.57", "r:chapuzon", 1.0), ("+1.17", "r:salpicon2", 0.4), ("+1.68", "r:pop", 0.3), ("+3.02", "r:estela", 0.4),
         ("+3.62", "r:pop", 0.3), ("+4.09", "r:perro_llora#0.8", 0.35), ("+4.40", "r:salpicon", 0.7), ("+4.49", "glub", 0.7)],
 "a07": [("+0.00", "r:swoosh", 0.25), ("+1.50", "r:error", 0.3), ("+1.50", "r:pop", 0.3), ("+1.76", "abejas_nube", 0.4), ("+1.97", "r:pop", 0.35), ("+1.97", "pasos_corre", 0.6),
         ("+3.61", "r:pop", 0.35)],
 "a08": [("+0.00", "r:swoosh", 0.3), ("+0.00", "abejas_larga", 0.5), ("+0.00", "r:pop_luz", 0.4)],
}
SILENCE = {}
MUSIC = {}
FUENTES = """
- USDA ARS, Carl Hayden Bee Research Center, «Bee Stings 101»: «although 500 stings can kill a child, the average adult could withstand more than 1100 stings»;
  «The average person can safely tolerate 10 stings per pound of body weight». https://www.ars.usda.gov/pacific-west-area/tucson-az/carl-hayden-bee-research-center/docs/bee-safety/bee-stings-101/
- University of Arizona, Africanized Honey Bee Information Sheet 18: con más de 15 picaduras (o síntomas más allá del dolor local) buscar atención médica de inmediato;
  las abejas africanizadas «have been known to follow people for more than a quarter mile» (≈ 400 m); «DO NOT JUMP INTO WATER! The bees will wait for you to come up for air»;
  correr lo más rápido posible y seguir corriendo. https://cales.arizona.edu/pubs/insects/ahb/inf18.html
- Guinness World Records, «Most bee stings survived»: Johannes Relleke, 2.443 picaduras retiradas y contadas, mina de estaño de Kamativi, río Gwaii, distrito de Wankie,
  Zimbabue (entonces Rodesia), 28 de enero de 1962. https://www.guinnessworldrecords.com/world-records/most-bee-stings-removed/
- Guinness World Records (2024), «Tragic tale of man whose dog was eaten by crocodile during record-breaking bee attack»: corrieron y se tiraron al río Gwaii;
  mientras trataba de salvar al perro de las abejas, un cocodrilo se comió al perro. https://www.guinnessworldrecords.com/news/2024/1/tragic-tale-of-man-whose-dog-was-eaten-by-crocodile-during-record-breaking-bee-at-763375
"""
