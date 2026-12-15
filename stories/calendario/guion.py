# «La puerta 17» — TERROR CORTO (1g, 3.ª franja 9:30 p. m.), para el 17-dic (la puerta es la del día en que sale el video).
# Formato narrativo NUEVO en la cuenta: CALENDARIO DE ADVIENTO contado en primera persona por una mujer, puerta por puerta, con giro de escala.
# Por qué ahora: es 17 de diciembre y las series de calendarios de adviento están pegando esta semana (una hizo 3,2 M de vistas en la puerta 1, virlo.ai, 14-dic-2026);
# el cliffhanger es el gancho con mejor tasa de la semana (35,1 %). Historia, personajes y criatura ORIGINALES.
# Mariana (pelo corto rojizo, pecas, saco mostaza con copos), la señora del 1 hecha chocolate, «el niño» (solo se ven dedos gigantes y un ojo).
# Paleta nueva: cartón navideño vinotinto, verde pino y dorado. Susto nuevo: SIN grito ni cara con glitch — la pared del cuarto se abre como una puertica de cartón
# y entran dos dedos del tamaño de ella; remate con voz de niño. Bucle: la última imagen es la misma del cuadro 0.
# Voces: M Mariana (narra), H niño gigante.
STYLE = "3d"
PERFIL = "adviento_noche"
TITLE = ("La puerta 17", "")
PARTS = {
1: [
 ("k01", "M", "Me llegó un calendario de adviento idéntico a mi edificio.", 0.25),
 ("k02", "M", "En la puerta uno había una señora de chocolate. Me la comí.", 0.25),
 ("k03", "M", "Al otro día, el apartamento uno estaba vacío. Nadie se acordaba de la señora.", 0.25),
 ("k04", "M", "Pero yo no podía parar. Cada noche, una puerta. Cada mañana, un vecino menos.", 0.3),
 ("k05", "M", "Hoy es diecisiete. Y yo vivo en el diecisiete.", 0.4),
 ("k06", "M", "Así que esta no la abrí.", 1.0),
 ("k07", "M", "La abrieron desde afuera.", 1.1),
 ("k08", "H", "¡Mamá! ¡Este se mueve!", 1.5),
],
}
KEY = {"calendario", "adviento", "idéntico", "edificio", "uno", "chocolate", "comí", "vacío", "nadie", "parar", "noche", "puerta", "vecino", "menos", "diecisiete",
       "abrí", "abrieron", "afuera", "mamá", "mueve"}
ENDCARD = {1: ("¿TÚ LA ABRIRÍAS?", "", "", "COMENTA SÍ O NO")}
# k04: cada puerta que se abre (2 a 16) = clic de interruptor de la ventana que se apaga; mismos tiempos que tOpen() en calendario.tsx
_A, _B = 12.983, 17.426
_OP = [_A + (_B - _A) * (i / 14) ** 0.8 for i in range(15)]
CUES = {
 # cuadro 0: la puertica 17 ya abierta; se aleja (1,10 s); el edificio de verdad (2,09 s)
 "k01": [("@0.12", "carton", 0.5), ("@1.10", "r:swoosh", 0.5), ("@2.10", "cascabel", 0.35)],
 # se abre la puerta 1 (4,40 s) y el mordisco (6,99 s)
 "k02": [("@4.45", "carton", 0.8), ("@7.05", "mordida", 1.0)],
 # la puerta del apartamento vacío; murmullo del portero
 "k03": [("@8.68", "r:puerta_chirrido", 0.8), ("@10.50", "r:susurros", 0.3)],
 "k04": [(f"@{x + 0.14:.2f}", "r:light-switch-sound-2579", 0.55) for x in _OP] + [(f"@{x:.2f}", "carton", 0.22) for x in _OP[::3]],
 "k05": [("@17.70", "r:latido", 0.6), ("@19.10", "r:latido", 0.7)],
 # silencio; la línea punteada que aparece en la pared suena a cartón que cede
 "k06": [("@23.15", "carton", 0.45)],
 # la pared se despega (23,99 s), golpe de la pared abierta, los dedos entran (25,05 s), respiración enorme
 "k07": [("@24.10", "carton_grande", 1.0), ("@24.75", "r:golpe_piso", 0.9), ("@25.10", "r:caida_bajo", 0.6), ("@25.60", "r:terrifying-creature-breath-2234", 0.5)],
 "k08": [("@27.10", "raton", 0.25), ("@28.35", "carton", 0.4)],
}
MUSIC = {1: []}
SILENCE = {1: [("k07", "La", 0.8)]}
FUENTES = "Historia de ficción original (no hay datos reales que verificar)."
