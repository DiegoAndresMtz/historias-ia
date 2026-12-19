# «¿Cuántos mosquitos se necesitan para dejarte sin una gota de sangre?» — PREGUNTA GANCHO (1g, 1.ª franja 12:30), para el lunes 21-dic.
# Por qué ahora: lo que más retiene en la cuenta es «¿cuántos…?» con número para adivinar sobre TU cuerpo (hormigas: 48 % en TikTok y 60 % en Instagram); en TikTok los ganchos de curiosidad (34,8 %) ganan
# a la pregunta pelada (27,7 %) (virlo.ai, semana del 7-dic-2026) → aquí van los dos juntos. Se copia la FÓRMULA (número → intentos que no alcanzan → cuenta → giro), no un video ajeno. Sin sustos.
# Giro: un millón doscientos mil para vaciarte… pero para matarte basta uno. Bucle: «¿cuántos dijiste?» → cuadro 0.
STYLE = "3d"
PERFIL = "noche_mosquitos"
SNR_VOZ = 15
TITLE = ("¿Cuántos mosquitos para dejarte sin sangre?", "")
PARTS = {
1: [
 ("m01", "N", "¿Cuántos mosquitos se necesitan para dejarte sin una gota de sangre?", 0.35),
 ("m02", "N", "Mil te sacan apenas una cucharadita.", 0.25),
 ("m03", "N", "Cien mil, una bolsa de donar sangre.", 0.25),
 ("m04", "N", "Para vaciarte del todo: un millón doscientos mil.", 0.35),
 ("m05", "N", "¿Imposible? En el Ártico unos investigadores se dejaron picar. Contaron nueve mil picaduras por minuto.", 0.25),
 ("m06", "N", "A ese ritmo, en dos horas pierdes la mitad de la sangre.", 0.35),
 ("m07", "N", "Pero para matarte no hace falta un millón. El mosquito es el animal que más gente mata en el mundo. Y le basta una picadura.", 0.4),
 ("m08", "N", "La respuesta era uno. ¿Cuántos dijiste?", 1.0),
]}
KEY = {"cuántos", "mosquitos", "gota", "sangre", "mil", "cucharadita", "cien", "bolsa", "vaciarte", "todo", "millón", "doscientos", "ártico", "picar", "nueve", "picaduras", "minuto", "dos", "horas", "mitad", "matarte", "animal", "mata", "mundo", "una", "picadura", "uno"}
ENDCARD = {1: ("¿CUÁNTOS DIJISTE?", "", "", "")}
# Los @ siguen a remo/src/stories/mosquitos.tsx (lo que se VE).
CUES = {
 # el zumbido en la oreja y la barriga que se llena
 "m01": [("@0.10", "mosco_cerca", 0.55), ("@0.90", "chupa", 0.6), ("@2.60", "chupa", 0.55)],
 # cinco gotas caen en la cuchara
 "m02": [("@4.35", "r:swoosh", 0.4), ("@4.45", "mosco_corto", 0.4)] + [(f"@{5.31 + 0.2 * i:.2f}", "goteo", 0.7) for i in range(5)] + [("@6.02", "r:pop", 0.4)],
 # la bolsa se llena
 "m03": [("@7.00", "r:swoosh", 0.4), ("@7.05", "enjambre", 0.45), ("@7.20", "r:burbujas#1.7", 0.45), ("@8.45", "r:pop", 0.45)],
 # el cuerpo se vacía, sube la cuenta y queda en blanco (12,1 s)
 "m04": [("@9.35", "enjambre", 0.7), ("@9.60", "chupa", 0.5), ("@10.96", "contador", 0.7), ("@12.10", "r:caida_bajo#1.0", 0.32)],
 # Ártico: viento, la nube llega, contador de picaduras (17,06 s)
 "m05": [("@12.60", "r:swoosh", 0.4), ("@13.95", "r:pop", 0.4), ("@14.20", "enjambre_largo", 0.6), ("@17.16", "contador", 0.75), ("@18.05", "r:golpe_seco", 0.5)],
 "m06": [("@19.20", "r:swoosh", 0.4), ("@19.40", "chupa", 0.5), ("@20.90", "chupa", 0.5), ("@21.45", "r:golpe_seco", 0.7)],
 # se va la nube y queda UNO; cae sobre el mundo (25,64 s); la palmada (29,92 s) y se escapa
 "m07": [("@22.80", "enjambre", 0.6), ("@24.00", "mosco", 0.55), ("@25.30", "r:swoosh", 0.5), ("@25.70", "r:golpe_piso", 0.9), ("@26.95", "r:pop", 0.45), ("@28.45", "chupa", 0.5), ("@28.62", "r:pop", 0.4), ("@28.78", "r:pop", 0.4),
         ("@29.96", "r:cachetada", 1.1), ("@30.12", "mosco_corto", 0.6)],
 "m08": [("@31.32", "r:aterriza", 0.9), ("@31.74", "r:pop", 0.5), ("@32.45", "mosco", 0.45)],
}
MUSIC = {1: [("m05", "amb:viento"), ("m06", "amb:tic_tac"), ("m07", None)]}
FUENTES = """
- 1.200.000 mosquitos, una picada cada uno, para vaciar a un humano promedio; «investigadores canadienses que se descubrieron brazos, piernas y torso reportaron hasta 9.000 picaduras por minuto… a ese ritmo se puede
  perder la mitad de la sangre en dos horas» (Discover Magazine, «20 Things You Didn't Know About… Mosquitoes», datos 6 y 7).
- CÁLCULO PROPIO con esa cifra: 5 litros ÷ 1.200.000 = 4,2 microlitros por picada → 1.000 = 4 ml (una cucharadita son 5 ml) y 100.000 = 420 ml (una bolsa de donación trae ~450 ml).
  Cada picada saca entre 1 y 10 microlitros (Appalachian Mountain Club, outdoors.org «How many mosquito bites would kill you?»), por eso es un promedio.
- El mosquito es el animal más mortal del mundo: mata a más gente que cualquier otra criatura; solo la malaria causó ~610.000 muertes (CDC, «Fighting the World's Deadliest Animal»). «Le basta una picadura» = si está infectado.
- Colombia 2024: más de 301.000 casos de dengue ya en noviembre, según el Instituto Nacional de Salud (Vanguardia, 10-dic-2024).
"""
