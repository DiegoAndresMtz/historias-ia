# «La cámara del taxi» — HISTORIA DE TERROR corta (1g, 3.ª franja 9:30 p. m.), para el 16-dic.
# Formato narrativo NUEVO en la cuenta: grabación de CÁMARA DE CABINA (dashcam interior en visión nocturna, REC y hora) + «avistamiento escondido»:
# lo que da miedo estuvo en el fondo desde el primer cuadro y el final te manda a volver al primer segundo (bucle). Fórmula de los videos de
# cámaras de carro / «figura en un solo cuadro» que más rotan en TikTok terror 2026 (theirishchannel.com, «Scariest TikToks of 2026»);
# los ganchos de suspenso/cliffhanger son los de mejor retención esta semana (virlo.ai, 35 %).
# Historia, personajes y criatura ORIGINALES: don Hernando (taxista de bigote, gorra y chaqueta café), Daniela (muchacha de chaqueta de jean y moño),
# «el que se subió primero» (flaco, altísimo, cuello doblado contra el techo, sin cara, solo dos ojos que brillan con el infrarrojo).
# Paleta nueva: verde-gris de visión nocturna + rojo del REC. Susto nuevo: SIN grito ni primer plano con glitch — algo que siempre estuvo ahí,
# el retrovisor vacío y la cámara que sí lo grabó; silencio antes del remate.
# Voces: N narrador, P don Hernando, M Daniela (susurro).
STYLE = "3d"
PERFIL = "taxi_noche"
TITLE = ("La cámara del taxi", "")

PARTS = {
1: [
 ("t01", "N", "Esta es la cámara de un taxi en Bogotá. Mira la silla de atrás.", 0.3),
 ("t02", "N", "Dos y cuarenta y siete de la mañana. Se sube una muchacha sola.", 0.25),
 ("t03", "N", "Al celular le llega la app: viaje para dos pasajeros.", 0.25),
 ("t04", "P", "¿Dos? Si usted viene sola.", 0.25),
 ("t05", "M", "No. Él se subió primero.", 0.4),
 ("t06", "N", "Don Hernando mira por el retrovisor. No hay nadie.", 0.6),
 ("t07", "N", "Pero la cámara sí lo grabó. Vuelve al primer segundo, y comenta en cuál lo viste.", 1.4),
],
}
KEY = {"cámara", "taxi", "bogotá", "silla", "atrás", "dos", "cuarenta", "siete", "sola", "app", "pasajeros", "primero", "retrovisor", "nadie",
       "grabó", "primer", "segundo", "comenta"}
ENDCARD = {1: ("¿EN QUÉ SEGUNDO LO VISTE?", "", "", "COMENTA · SÍGUEME")}
CUES = {
 "t01": [("atrás", "r:latido", 0.4)],
 # se abre la puerta de atrás y Daniela se sube (6,55 s), la puerta se cierra
 "t02": [("@6.50", "r:puerta_carro", 0.6)],
 # aparece la tarjeta «2 PASAJEROS» en el celular
 "t03": [("@9.60", "r:notif_app", 0.7)],
 "t05": [("primero", "r:susurros", 0.35)],
 "t06": [("nadie", "r:suspenso_golpe", 0.6)],
 # realce de la imagen: se ve la cosa entera (después de 0,8 s de silencio); rebobinado al segundo 0; el círculo rojo
 "t07": [("@20.35", "r:revela", 0.5), ("@20.85", "r:latido", 0.9), ("@21.25", "r:vhs_inicio", 0.6), ("@22.20", "r:estatica", 0.25)],
}
MUSIC = {1: []}
SILENCE = {1: [("t07", "grabó", 0.8)]}
FUENTES = "Historia de ficción original (no hay datos reales que verificar)."
