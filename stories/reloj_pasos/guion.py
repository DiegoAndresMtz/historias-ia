# «Meta de pasos cumplida» — TERROR CORTO (1g, 3.ª franja 9:30 p. m.), lunes 28-dic-2026. Va también a YouTube (rota: el 27 fue pregunta).
# Formato narrativo NUEVO en la cuenta: NOTIFICACIONES DEL RELOJ INTELIGENTE + mapa de pasos de la app (vista desde arriba del apartamento).
# DATOS de la semana: la historia en chat de texto fue la peor (amigo secreto 19,5 %: mucho que leer) y la del trend de los ojos la mejor (60 %: imagen clara y
#   algo que buscar) → aquí casi no hay texto que leer: una cifra grande por golpe y un mapa que se entiende de un vistazo; el cuadro 0 ya tiene el detalle del final.
# Fórmula copiada (no la historia): «two-sentence horror» estirado a 3 golpes: lo normal → lo imposible → la imagen que da la vuelta a todo en la última línea.
# 10 ganchos probados: 1) Mi reloj dice que anoche caminé cuatro mil pasos y no me levanté. 2) Anoche caminé dos kilómetros dormido. 3) Esta es la correa de mi reloj:
#   así la encontré. 4) A las 3:12 mi reloj me felicitó. 5) La app dice que dormí ocho horas y caminé cuatro mil pasos. 6) Mi reloj me cuenta el corazón… de alguien más.
#   7) Dejé el reloj en la mesita y siguió caminando. 8) Alguien da vueltas alrededor de mi cama todas las noches. 9) Encerré mi reloj con llave. 10) ¡Meta cumplida!… dormido.
#   ELEGIDO: 4 + 10 (hora concreta, objeto que todos tienen, lo normal que no cuadra).
# Personajes/escenario/paleta NUEVOS: apartamento de un cuarto en violeta ciruela con la luz verde lima del reloj; el «flaco» solo se ve como una muñeca/dedos
#   larguísimos y grises (sin cara, sin grito). Susto nuevo: un detalle mal (la correa cerrada en el último agujero) + dedos que se retiran en el fondo.
# NOTA: gancho 5 · curiosidad 5 · escalada 5 · giro 4 · detalles 5 · volver a ver 4 = 28/30
STYLE = "3d"
PERFIL = "reloj_noche"
SNR_VOZ = 15
TITLE = ("Meta de pasos cumplida", "")
PARTS = {
1: [
 ("r01", "N", "A las tres y doce de la mañana, mi reloj vibró: «¡Meta de pasos cumplida!».", 0.35),
 ("r02", "N", "Yo estaba dormido. Y vivo solo.", 0.4),
 ("r03", "N", "La app marcaba cuatro mil pasos, todos en círculos alrededor de mi cama.", 0.45),
 ("r04", "N", "La noche siguiente me lo quité y lo dejé en la mesita.", 0.25),
 ("r05", "N", "Tres y doce otra vez: nueve mil pasos… y el ritmo del corazón, en cero.", 0.5),
 ("r06", "N", "Anoche lo encerré en un cajón con llave. Amaneció en la mesita, junto a mi cara.", 0.45),
 ("r07", "N", "Con la correa cerrada en el último agujero, como para una muñeca mucho más flaca que la mía.", 1.2),
]}
KEY = {"tres", "doce", "mañana", "reloj", "vibró", "meta", "pasos", "cumplida", "dormido", "solo", "cuatro", "mil", "círculos", "cama", "mesita", "nueve",
       "corazón", "cero", "cajón", "llave", "amaneció", "cara", "correa", "último", "agujero", "muñeca", "flaca"}
ENDCARD = {1: ("", "", "", "")}
# Diseño de sonido escena por escena ("+s" sigue a remo/src/stories/reloj_pasos.tsx). Sin grito: el susto es el detalle de la correa y los dedos.
CUES = {
 # cuadro 0: notificación (entrada); los dedos se esconden detrás de la mesita; corte al brazo: el reloj vibra
 "r01": [("+0.30", "r:ghostly-whoosh-passing-2623", 0.22), ("vibró", "vibra", 0.8), ("Meta", "r:notif_app", 0.55)],
 # el apartamento desde arriba: solo
 "r02": [("solo", "r:caida_bajo#1.0", 0.35)],
 # el mapa: los pasos dan vueltas a la cama
 "r03": [("cuatro", "pasos_lentos", 0.5), ("círculos", "contador", 0.3), ("cama", "r:suspenso_golpe", 0.4)],
 # me lo quito y lo pongo en la mesita; se apaga la lámpara
 "r04": [("quité", "r:swoosh", 0.25), ("mesita", "r:golpe_seco", 0.5), ("mesita", "r:light-switch-sound-2579", 0.4)],
 # 3:12: se prende solo, cuenta pasos, el corazón en cero
 "r05": [("doce", "vibra", 0.8), ("nueve", "pasos_lentos", 0.55), ("corazón", "flatline", 0.45), ("cero", "r:terror_largo", 0.45)],
 # cajón con llave; amanece junto a mi cara (respiración que no es mía)
 "r06": [("cajón", "r:golpe_seco", 0.5), ("llave", "r:cerradura", 0.8), ("Amaneció", "r:caida_bajo#1.0", 0.4), ("cara", "r:terrifying-creature-breath-2234#1.6", 0.25)],
 # la correa: último agujero; los dedos salen y se esconden
 "r07": [("último", "r:suspenso_golpe", 0.5), ("flaca", "r:ghostly-whoosh-passing-2623", 0.4), ("flaca", "r:terror_largo", 0.6)],
}
SILENCE = {1: [("r07", "flaca", 0.6)]}
MUSIC = {}
FUENTES = """
- Historia de ficción. El reloj, la app y el apartamento son inventados (sin marcas). Sin país.
"""
