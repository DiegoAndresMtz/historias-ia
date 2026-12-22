# «3 animales chiquitos de Colombia que nunca debes tocar» — DATOS DE MIEDO (1g, 2.ª franja 7:00 p. m.), para el jueves 24-dic.
# Por qué: los datos en lista sin nada que hacer fueron lo peor de la semana (océano 24 %, bichos 25 %); los que suben terminan en TI
# (prohibidos 38 %: «¿a cuál entrarías?», zombis 32 %: «¿te gustan los gatos?»). Aquí el #1 no está en la selva: puede estar detrás del cuadro de tu cuarto.
# En vacaciones de diciembre media Colombia se va a fincas y tierra caliente: oruga y rana son de allá; la araña de rincón, de las casas.
# Estilo NUEVO: lámina de cuaderno de naturalista (papel crema, tinta sepia, un color fuerte por animal); las escenas de la casa en azul de noche.
# Sin screamer: la pata que asoma detrás del cuadro está desde el cuadro 0 y el final vuelve a ella.
STYLE = "3d"
PERFIL = "bichos_chiquitos"
SNR_VOZ = 15
TITLE = ("3 animales chiquitos que nunca debes tocar", "")
PARTS = {
1: [
 ("n01", "N", "No toques ninguno de estos tres. Y el último puede estar en tu casa.", 0.3),
 ("n02", "N", "Tres: una oruga que parece un peluche.", 0.2),
 ("n03", "N", "Sus pelitos tienen un veneno que no deja coagular la sangre.", 0.35),
 ("n04", "N", "Dos: una rana dorada del tamaño de tu dedo, en la selva del Cauca.", 0.2),
 ("n05", "N", "Tiene veneno para matar a diez hombres.", 0.35),
 ("n06", "N", "Uno: una araña café, chiquita, que sale de noche.", 0.2),
 ("n07", "N", "Su mordida puede matar la piel. Y vive en casas de Colombia: en los rincones, detrás de los cuadros.", 0.4),
 ("n08", "N", "¿Ya miraste detrás del cuadro de tu cuarto? Comenta si te atreves.", 1.2),
]}
KEY = {"toques", "tres", "último", "casa", "oruga", "peluche", "pelitos", "veneno", "coagular", "sangre", "dos", "rana", "dorada", "dedo", "cauca",
       "diez", "hombres", "uno", "araña", "noche", "mordida", "piel", "casas", "colombia", "rincones", "cuadros", "cuadro", "cuarto"}
ENDCARD = {1: ("¿YA MIRASTE DETRÁS DEL CUADRO?", "", "", "")}
# Diseño de sonido: los @ siguen a remo/src/stories/no_toques.tsx (lo que se VE). Los sintetizados nuevos traen 0,1 s de entrada: su @ es el golpe exacto.
# Los 10 hombres se apagan en lerp(matar, hombres + 0,5, i/9) = 16,01 … 17,16 s.
_APAGA = [round(16.01 + (17.16 - 16.01) * i / 9, 2) for i in range(10)]
CUES = {
 # cuadro 0: las patas detrás del cuadro tiemblan en «último» (2,38–2,98 s) y se recogen un poco (2,98 s)
 "n01": [("@0.25", "patitas_corta", 0.45), ("@2.40", "patitas_corta", 0.8), ("@3.00", "roce_cuadro", 0.35)],
 # sello #3 (4,30 s), la pluma escribe el nombre (4,95 s), la oruga camina, el dedo se acerca (5,77 s) y el letrero (6,27 s)
 "n02": [("@4.30", "sello", 0.9), ("@4.95", "pluma", 0.5), ("@5.20", "pelitos", 0.25), ("@5.80", "r:swoosh", 0.22), ("@6.30", "r:pop", 0.3)],
 # la lupa (6,78 s), las cerdas se erizan (7,15 s), gotitas de veneno (8,4 / 9,6 s), pluma (8,27 s), tubo y cronómetro (8,83 s), letrero (9,43 s)
 "n03": [("@6.78", "r:swoosh", 0.25), ("@7.15", "pelitos", 0.75), ("@8.27", "pluma", 0.35), ("@8.40", "gotitas", 0.55), ("@8.90", "r:tic_tac#1.9", 0.35),
         ("@9.45", "r:golpe_seco", 0.35), ("@9.60", "gotitas", 0.45), ("@9.70", "r:burbujas#0.5", 0.15)],
 # sello #2 (10,79 s), la rana aparece (11,58 s) y croa (12,1 s), el dedo y la regla (12,72 s), letreros (13,17 / 14,24 s), croa otra vez (14,55 s)
 "n04": [("@10.79", "sello", 0.9), ("@11.60", "r:pop", 0.3), ("@11.75", "pluma", 0.3), ("@12.10", "croar", 0.85), ("@12.75", "r:swoosh", 0.2),
         ("@13.20", "r:pop", 0.28), ("@14.27", "r:pop", 0.28), ("@14.55", "croar", 0.8)],
 # «una sola rana» (14,83 s) y los 10 hombres que se apagan uno por uno
 "n05": [("@14.86", "r:pop", 0.3)] + [(f"@{x}", "r:golpe_seco", 0.22) for x in _APAGA],
 # sello #1 (17,35 s), la araña cruza la hoja (17,94–19,64 s), se hace de noche (19,6 s), letrero (19,7 s)
 "n06": [("@17.35", "sello", 0.9), ("@17.95", "patitas_arana", 0.85), ("@18.25", "pluma", 0.3), ("@19.60", "r:light-switch-sound-2579", 0.5), ("@19.72", "r:pop", 0.25)],
 # la mancha crece (21,31 s) con latido; letrero (21,41 s); en el cuarto la araña sube por el rincón (22,16–25,75 s) y se mete detrás del cuadro (25,65 s)
 "n07": [("@21.30", "r:latido#1.6", 0.4), ("@21.45", "r:pop", 0.22), ("@22.20", "patitas_larga", 0.7), ("@22.45", "r:pop", 0.25), ("@24.32", "r:pop", 0.25), ("@25.68", "roce_cuadro", 0.7)],
 # las patas vuelven a asomar (26,45 s), el cuadro se separa de la pared (27,3 s), tiemblan en «Comenta» (28,77 s), letrero (28,97 s)
 "n08": [("@26.50", "patitas_corta", 0.6), ("@27.35", "roce_cuadro", 0.8), ("@28.80", "patitas_corta", 0.75), ("@29.00", "r:pop", 0.25)],
}
MUSIC = {1: [("n01", None), ("n02", "amb:selva"), ("n06", None)]}
FUENTES = """
- Oruga Lonomia: sus cerdas inyectan un veneno que produce «una alteración en los tiempos de coagulación asociada a una coagulopatía de consumo» con síndrome hemorrágico
  (revisión de tema en Redalyc, redalyc.org/journal/2310/231074790008, caso de Puerto Gaitán, Meta). Casos en Colombia: Casanare (2001), Santander (2021) y
  La Jagua de Ibirico, Cesar (2018, «primer caso reportado en la costa norte», Rev. Cuidarte UNAL, revistas.unal.edu.co/index.php/care/article/view/105797).
- Rana dorada (Phyllobates terribilis): vive en un pedacito de selva de la costa pacífica de Colombia (Cauca); «un solo ejemplar de cinco centímetros tiene veneno
  suficiente para matar a diez hombres adultos» (National Geographic, «Golden Poison Frog»); ≈1 mg de batracotoxina, de 10 a 20 personas (Wikipedia, Phyllobates terribilis).
  «Del tamaño de tu dedo»: mide unos 2,5–5 cm (National Geographic).
- Araña de rincón (Loxosceles): en Colombia hay L. rufipes, L. rufescens y L. laeta; vive dentro y fuera de las casas, de hábito nocturno, veneno dermonecrótico
  (la piel se necrosa: escara que se cae a las 3–6 semanas) (Iatreia, U. de Antioquia, revistas.udea.edu.co/index.php/iatreia/article/view/325457).
  Se esconde en rincones, lugares oscuros y secos, «detrás de muebles, cuadros o lavaplatos», en zapatos y ropa guardada (24horas.cl, con la UDLA y el Minsal de Chile).
  No se afirma que mate personas: se dice que «puede matar la piel» (necrosis).
"""
