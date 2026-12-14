# «¿Quién gana: un hipopótamo o un cocodrilo?» — formato PREGUNTA GANCHO (1g, 1.ª franja 12:30), para el 16-dic.
# Por qué ahora: en TikTok esta semana los ganchos de COMPARACIÓN (32 %) y de POLÉMICA (el que más sube, 26 → 29 %) son de los que más
# pegan (virlo.ai, semana al 14-dic-2026), y los «¿quién gana?» de animales siguen vivos desde «100 hombres vs. 1 gorila» (nuestro mejor video: 29 %).
# Gancho colombiano: Minambiente busca zoológicos para los ~260 hipopótamos del Magdalena Medio (nov-2026).
# Se copia la FÓRMULA (pregunta → datos que van y vienen → choque → giro local → «comenta»), no un video de otro creador. Sin sustos.
# 20–35 s, segundo 0 = los dos frente a frente + la pregunta en grande. Bucle: «¿qué dijiste al principio?».
STYLE = "3d"
PERFIL = "rio_pelea"     # río con aves + agua; chapuzones, bramido y golpes reales sincronizados con la animación (@ = segundos)
SNR_VOZ = 15
TITLE = ("¿Quién gana: un hipopótamo o un cocodrilo?", "")

PARTS = {
1: [
 ("h01", "N", "¿Quién gana: un hipopótamo o un cocodrilo? Escoge ya.", 0.25),
 ("h02", "N", "El cocodrilo muerde con más del doble de fuerza.", 0.25),
 ("h03", "N", "Pero el hipopótamo pesa hasta cuatro toneladas y media, seis veces más. Y tiene colmillos de medio metro.", 0.25),
 ("h04", "N", "Por eso el cocodrilo casi nunca ataca a un adulto: el hipopótamo lo saca de su territorio.", 0.3),
 ("h05", "N", "Y en Colombia ya hay unos doscientos sesenta sueltos. En diez años podrían ser mil doscientos.", 0.3),
 ("h06", "N", "¿Acertaste? Comenta qué escogiste al principio.", 1.2),
],
}
KEY = {"hipopótamo", "cocodrilo", "doble", "fuerza", "cuatro", "toneladas", "seis", "colmillos", "medio", "metro", "nunca", "territorio",
       "colombia", "doscientos", "sesenta", "mil", "acertaste", "comenta", "escoge"}
ENDCARD = {1: ("¿QUIÉN GANA?", "", "", "COMENTA · SÍGUEME")}
# CUES por palabra (lo que se NOMBRA) y por tiempo absoluto @ (lo que se VE). Los @ se ajustan a remo/src/stories/hipo_cocodrilo.tsx.
CUES = {
 # cuadro 0: los dos frente a frente con la boca abierta
 "h01": [("hipopótamo", "r:bramido", 0.6), ("cocodrilo", "r:serpiente", 0.45), ("ya", "r:aterriza", 0.6)],
 # la mandíbula del cocodrilo se cierra (CRAC) con salpicón
 "h02": [("@4.40", "r:golpe_seco", 0.9), ("@4.42", "r:salpicon", 0.6)],
 # la balanza golpea el piso; el hipopótamo abre la boca
 "h03": [("@9.25", "r:golpe_seco", 0.8), ("@9.27", "r:aterriza", 0.6), ("colmillos", "r:bramido", 0.7)],
 # choque: el cocodrilo sale del agua y sisea → el hipopótamo carga bramando → golpe → el cocodrilo cae al río y se va nadando
 "h04": [("@14.22", "r:salpicon", 0.8), ("@14.40", "r:serpiente", 0.6), ("@16.42", "r:bramido", 0.8), ("@16.90", "r:golpe_cuerpo", 1.0),
         ("@16.92", "r:golpe_seco", 0.7), ("@17.76", "r:chapuzon", 0.9), ("@18.15", "r:pez_salpica", 0.4)],
 # Colombia: aparecen cabezas de hipopótamo en el agua y el letrero
 "h05": [("@19.80", "r:pez_salpica", 0.5), ("@19.85", "r:swoosh", 0.4), ("@22.70", "r:pez_salpica", 0.45), ("@23.30", "r:salpicon2", 0.4), ("@23.82", "r:aterriza", 0.6)],
 "h06": [("Acertaste", "r:pop", 0.5)],
}
MUSIC = {1: []}
FUENTES = """
- Mordida: hipopótamo ~1.800 psi; cocodrilo del Nilo ~5.000 psi (estimado) y cocodrilo de agua salada 3.700 psi (medido) → «más del doble»
  (BBC Science Focus, «Top 10: Which animals have the strongest bite?»).
- Peso del hipopótamo: «hasta 4,5 toneladas»; colmillos de hasta 20 pulgadas (~50 cm) (National Geographic, Hippopotamus).
  Cocodrilo del Nilo grande: 500–1.300 lb (≈ 230–590 kg) según Field & Stream; los machos más grandes ~700–750 kg → «unas seis veces más».
- Los cocodrilos rara vez enfrentan a un hipopótamo adulto; se comen crías o animales muertos; el hipopótamo los persigue y los echa de su territorio
  (Field & Stream, «Hippo vs Crocodile: A Showdown Between Heavyweights»).
- Colombia: «unos 260 hipopótamos»; Minambiente proyecta «más de 1.200 en menos de una década» si no hay control (Cambio, 24-nov-2026,
  «Se buscan zoológicos: Minambiente convoca a 13 instituciones para reubicar hipopótamos invasores»).
"""
