# «¿Lanzas o no?» — DATOS DE MIEDO (1g, 2.ª franja 7:00 p. m.), lunes 28-dic-2026.
# TENDENCIA: «doomsday» (Avengers: Doomsday + el Reloj del Juicio Final, que en enero de 2026 quedó en 85 segundos para la medianoche, el récord).
#   Tema propio: tres veces que el mundo casi se acaba por una falsa alarma. Nada de la película.
# DATOS de la semana: los «datos» suben cuando son un JUEGO donde el que mira decide («uno es mentira» 46 %); la lista pasiva es lo peor (monstruos 18 %).
#   → JUEGO NUEVO: «tú tienes el botón» (3 s para decidir desde el cuadro 0; el #1 es la misma pantalla del principio).
# Fórmula copiada (no la historia): cuenta regresiva con el más fuerte al final y prometido desde el gancho (countdown tension).
# 10 ganchos probados: 1) Tres veces el mundo casi se acaba. 2) Esta pantalla dice que vienen cinco misiles: tienes 3 s, ¿lanzas o no? 3) El Reloj del Juicio Final
#   está a 85 segundos. 4) Un solo hombre dijo no y por eso existes. 5) El fin del mundo casi empieza por un cohete que estudiaba auroras. 6) ¿Tú habrías apretado el botón?
#   7) Tres falsas alarmas que casi acaban con todo. 8) El maletín nuclear se abrió una vez. 9) Lo que viste en el cielo hoy casi empezó una guerra. 10) Doomsday real.
#   ELEGIDO: 2 (te pone a decidir, imagen —la pantalla—, algo en juego y la respuesta queda para el final).
# NOTA: gancho 5 · curiosidad 5 · escalada 4 · giro 5 · detalles 5 · volver a ver 4 = 28/30
STYLE = "3d"
PERFIL = "boton_rojo"
SNR_VOZ = 15
TITLE = ("Tienes 3 segundos: ¿lanzas o no?", "")
VEL = 1.1
PARTS = {
1: [
 ("d01", "N", "Esta pantalla dice que vienen cinco misiles. Tienes tres segundos: ¿lanzas o no?", 0.45),
 ("d02", "N", "Tres: Rusia, año noventa y cinco. Un misil sale de Noruega.", 0.2),
 ("d03", "N", "Le llevan el maletín nuclear al presidente. Era un cohete que estudiaba auroras.", 0.35),
 ("d04", "N", "Dos: un submarino cerca de Cuba oye explosiones y prepara su torpedo nuclear.", 0.2),
 ("d05", "N", "Hacen falta tres sí. Vasili dice no. Eran bombas de práctica.", 0.4),
 ("d06", "N", "Uno: esta pantalla, cerca de Moscú, en el ochenta y tres.", 0.2),
 ("d07", "N", "Stanislav no avisa: cinco misiles eran pocos para una guerra. Era el Sol en unas nubes.", 0.4),
 ("d08", "N", "Y tú, hace tres segundos, ibas a lanzar.", 1.0),
]}
KEY = {"pantalla", "cinco", "misiles", "tres", "segundos", "lanzas", "noventa", "radar", "misil", "noruega", "maletín", "nuclear", "presidente", "cohete", "auroras",
       "dos", "submarino", "cuba", "explosiones", "torpedo", "vasili", "no", "práctica", "uno", "moscú", "stanislav", "alarma", "guerra", "sol", "nubes", "lanzar"}
ENDCARD = {1: ("", "", "", "")}
# Diseño de sonido escena por escena (los "+s" siguen a remo/src/stories/boton_rojo.tsx). Perfil SUAVE: sin tambores de terror.
CUES = {
 # cuadro 0: alarma (entrada), pings del radar, pitidos de los misiles; cuenta 3-2-1
 "d01": [("+0.30", "sonar", 0.4), ("+1.00", "monitor", 0.3), ("Tienes", "r:cuenta_regresiva#2.6", 0.5), ("lanzas", "pop", 0.3)],
 # el cohete sale de Noruega y el radar lo ve
 "d02": [("+0.00", "r:swoosh", 0.3), ("misil", "r:cohete#1.6", 0.5), ("Noruega", "sonar", 0.45)],
 # el maletín se abre (cerrojos) y corte a la aurora
 "d03": [("maletín", "r:cerradura", 0.8), ("presidente", "monitor", 0.3), ("cohete", "r:swoosh", 0.3), ("auroras", "r:revela", 0.35)],
 # bajo el agua: las cargas caen y revientan (4 explosiones sordas), el torpedo se prende
 "d04": [("+0.00", "sonar", 0.35)] + [(f"+{x:.2f}", "r:golpe_piso#1.0", 0.45 - 0.05 * i) for i, x in enumerate([2.03, 2.63, 3.23, 4.13])] + [("torpedo", "monitor", 0.35), ("prepara", "r:caida_bajo#1.0", 0.3)],
 # los tres votos (sellos) y el NO; las cargas eran de práctica
 "d05": [("tres", "sello", 0.6), ("sí", "sello", 0.6), ("no", "r:error", 0.45), ("Eran", "r:golpe_piso#1.0", 0.3), ("práctica", "pop", 0.35)],
 # búnker del 83: la alarma otra vez
 "d06": [("+0.00", "r:alarma#1.4", 0.3), ("+0.40", "monitor", 0.3), ("Moscú", "pop", 0.3)],
 # 5 contra cientos (los puntos se multiplican) y el reflejo del Sol en las nubes
 "d07": [("+0.10", "pop", 0.3), ("pocos", "contador", 0.4), ("Sol", "r:revela", 0.4), ("nubes", "r:swoosh", 0.3)],
 # el dedo baja y aprieta el botón
 "d08": [("+0.20", "r:swoosh", 0.3), ("lanzar", "r:golpe_seco", 0.7), ("lanzar", "r:alarma#1.0", 0.3)],
}
MUSIC = {1: [("d01", None), ("d04", "amb:bajo_agua"), ("d06", None)]}
FUENTES = """
- #3, 25-ene-1995: el radar ruso de Olenegorsk confundió un cohete científico noruego-estadounidense Black Brant XII (lanzado desde Andøya para estudiar
  auroras boreales) con un misil Trident; le llevaron el maletín nuclear (Cheget) a Yeltsin, que lo activó por primera vez; de los 10 minutos para decidir se
  gastaron 8. Noruega había avisado, pero el aviso no llegó a los militares (Wikipedia «Norwegian rocket incident»; Smithsonian; NTI).
- #2, 27-oct-1962: el submarino soviético B-59, cerca de Cuba, recibió cargas de profundidad DE PRÁCTICA de destructores de EE. UU.; el capitán Savitsky
  ordenó preparar el torpedo nuclear (10 kilotones); hacían falta tres oficiales de acuerdo y Vasili Arkhipov fue el único que se opuso (Wikipedia «Soviet
  submarine B-59»; National Geographic; National Security Archive).
- #1, 26-sep-1983: en el búnker Serpukhov-15, cerca de Moscú, el sistema Oko marcó un misil y luego cuatro más (cinco); Stanislav Petrov lo reportó como
  falsa alarma porque un ataque real tendría cientos de misiles; era la luz del Sol reflejada en nubes altas (Wikipedia «1983 Soviet nuclear false alarm incident»; APS News).
- Reloj del Juicio Final: 85 segundos para la medianoche desde el 27-ene-2026 (Bulletin of the Atomic Scientists).
- Tendencia: «Avengers: Doomsday» (estreno 18-dic-2026). No se usa nada de la película.
"""
