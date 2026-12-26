# «3 cosas de Avengers: Doomsday que casi nadie sabe» — DATOS CURIOSOS de TENDENCIA (Diego 26-dic: «Doomsday avengers» + «datos curiosos, cosas que retengan»).
# Extra del sábado 26-dic, 4:00 p. m. Cuenta regresiva 3→1 con el gancho abierto desde el segundo 0 («la última empezó hace casi veinte años»).
# SIN personajes, logos, pósters ni escenas de la película (derechos de autor): pantalla de cine, guion tachado, calendario, perchero y una cita en texto.
# NOTA: gancho 5 · curiosidad 5 · escalada 4 · giro 5 · detalles 4 · volver a ver 4 = 27/30
STYLE = "3d"
PERFIL = "cine"
SNR_VOZ = 15
TITLE = ("3 cosas de Avengers: Doomsday que casi nadie sabe", "")
PARTS = {
1: [
 ("c01", "N", "Tres cosas de Avengers: Doomsday que casi nadie sabe… y la última empezó hace casi veinte años.", 0.35),
 ("c02", "N", "Número tres: no se iba a llamar así. Era «La dinastía de Kang»… y la cambiaron entera.", 0.4),
 ("c03", "N", "Número dos: iba a salir en mayo. La movieron a diciembre, el mismo día que Dune… y aun así hizo casi mil millones en tres días.", 0.4),
 ("c04", "N", "Y el número uno: el villano lo hace el mismo actor que fue Iron Man durante once años.", 0.35),
 ("c05", "N", "Y Jon Favreau, el director, contó que ya le habían hablado de ese villano… antes de grabar Iron Man.", 0.4),
 ("c06", "N", "O sea: ese villano lleva casi veinte años esperando su turno.", 1.3),
]}
KEY = {"avengers", "doomsday", "nadie", "sabe", "veinte", "años", "tres", "dinastía", "kang", "cambiaron", "dos", "mayo", "diciembre", "dune", "mil", "millones", "uno", "villano", "actor", "iron", "man", "once", "favreau", "director", "turno"}
ENDCARD = {1: ("", "", "", "")}
CUES = {
 "c01": [("+0.00", "r:multitud_habla", 0.3), ("última", "r:suspenso_golpe", 0.6)],
 "c02": [("tres:", "pop", 0.45), ("Kang»…", "r:golpe_seco", 0.5), ("cambiaron", "r:swoosh", 0.5)],
 "c03": [("dos:", "pop", 0.45), ("diciembre,", "r:swoosh", 0.5), ("Dune…", "r:aterriza", 0.55), ("mil", "r:acierto", 0.6)],
 "c04": [("uno:", "pop", 0.5), ("villano", "r:suspenso_golpe", 0.8), ("once", "r:aterriza", 0.5)],
 "c05": [("Favreau,", "r:swoosh", 0.4), ("villano…", "r:caida_bajo", 0.6), ("grabar", "r:suspenso_golpe", 0.7)],
 "c06": [("veinte", "r:tic_tac", 0.5), ("turno.", "r:terror_largo", 0.5)],
}
SILENCE = {}
MUSIC = {}
FUENTES = """
- #3: en la Comic-Con de San Diego 2024 Marvel anunció que «Avengers: The Kang Dynasty» se rehízo como «Avengers: Doomsday» (Collider/IMDb, mayo 2025).
- #2: iba a estrenarse el 1 de mayo de 2026 y se movió al 18 de diciembre de 2026, el mismo día que «Dune» (El Imparcial, 2025). Taquilla del primer fin de semana:
  975 millones de dólares en el mundo (EFE/Emol, 21-dic-2026).
- #1: Robert Downey Jr. fue Iron Man de 2008 (Iron Man) a 2019 (Endgame) y en Doomsday es el villano Doctor Doom (Comic-Con 2024). Jon Favreau, director de Iron Man,
  dijo en 2023: «Recuerdo que ya habíamos hablado con Robert para hacer algo con él en relación con Doctor Doom, mucho antes de que llegara Iron Man» (eCartelera).
  2008 → 2026 = 18 años («casi veinte»).
- Pronunciación: Avengers/Doomsday/Iron Man/Favreau/Dune van con PRON de engine/tts.py.
"""
