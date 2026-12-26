# «El búnker a mitad de precio» — TERROR CORTO (1g, 3.ª franja 9:30 p. m.), sábado 26-dic. Reemplaza al del año viejo (Diego 26-dic: sin Colombia + tendencias).
# TENDENCIA: «doomsday» (Avengers: Doomsday es el estreno del mes y el meme «Doomsday movie interview» está subiendo en TikTok) → tema propio:
# un búnker para el fin del mundo. Nada de la película (ni personajes ni logos): solo la idea del fin del mundo.
# Formato narrativo NUEVO en la cuenta: TOUR del búnker cuarto por cuarto (como un video de bienes raíces) + cámara de seguridad al final.
# Bucle: el cuadro 0 es la cámara del pasillo con las seis sombras detrás de mí; en cada cuarto hay una sombra escondida al fondo (para volver a verlo).
# Español neutro, sin país. Historia original.
# NOTA: gancho 5 · curiosidad 5 · escalada 4 · giro 4 · detalles 5 · volver a ver 5 = 28/30
STYLE = "3d"
PERFIL = "bunker"
SNR_VOZ = 15
TITLE = ("El búnker a mitad de precio", "")
PARTS = {
1: [
 ("b01", "N", "Compré un búnker para el fin del mundo a mitad de precio. Te muestro por qué.", 0.3),
 ("b02", "N", "La puerta es de acero, de cuarenta centímetros… y solo se abre desde adentro.", 0.3),
 ("b03", "N", "La despensa tiene comida para diez años. Y ya falta la mitad.", 0.35),
 ("b04", "N", "Hay seis camas. Y seis cepillos de dientes… todavía mojados.", 0.4),
 ("b05", "N", "Le escribí al vendedor: ¿dónde están los dueños de antes?", 0.3),
 ("b06", "N", "Me contestó: «Nunca salieron. Por eso te lo vendí barato».", 0.6),
 ("b07", "N", "Y en la cámara del pasillo, detrás de mí… hay seis personas paradas.", 1.4),
]}
KEY = {"búnker", "fin", "mundo", "mitad", "precio", "puerta", "acero", "adentro", "despensa", "diez", "años", "seis", "camas", "cepillos",
       "mojados", "vendedor", "dueños", "nunca", "salieron", "barato", "cámara", "pasillo", "detrás", "personas", "paradas"}
ENDCARD = {1: ("", "", "", "")}
CUES = {
 "b01": [("+0.00", "r:estatica", 0.5), ("+1.55", "r:suspenso_golpe", 0.6)],
 "b02": [("+0.30", "r:cerradura", 0.8), ("adentro", "r:portazo", 0.9)],
 "b03": [("+0.40", "r:golpe_seco", 0.35), ("mitad", "r:caida_bajo", 0.7)],
 "b04": [("+0.20", "r:puerta_chirrido", 0.35), ("mojados", "r:gotas", 0.8)],
 "b05": [("+0.30", "pop", 0.35), ("+2.00", "pop", 0.4)],
 "b06": [("+0.05", "r:latido", 0.6), ("salieron", "r:suspenso_golpe", 0.9), ("barato", "r:caida_bajo", 0.5)],
 "b07": [("+0.00", "r:estatica", 0.55), ("seis", "r:terror_largo", 0.95)],
}
SILENCE = {1: [("b07", "seis", 0.9)]}
MUSIC = {}
FUENTES = """
- Historia de ficción. El búnker, el vendedor y las personas son inventados.
- Tendencia: «Avengers: Doomsday» se estrenó el 18-dic-2026 con el segundo mejor estreno de la historia (975 millones de dólares); en virlo.ai el meme
  «Doomsday movie interview» es el trend nuevo con más creadores de la semana del 21-dic. No se usa nada de la película.
"""
