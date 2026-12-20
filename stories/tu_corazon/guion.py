# «Pon dos dedos en tu cuello» — DATOS DE MIEDO que se SIENTEN (1g, 2.ª franja 7:00 p. m.), para el martes 22-dic.
# Por qué ahora: faltan dos días para el 24 y la noche del 24 es el pico de infartos del estudio sueco. Los datos en lista son lo que menos retiene (24–25 %); cuando hay algo personal o que hacer suben (zombis 32 %, prohibidos 37 %).
# Formato nuevo: el que mira tiene los dedos en el cuello TODO el video y al final cuenta sus latidos (6 s × 10) y comenta el número. Sin screamer. Bucle: «¿cuánto te dio?» → dos dedos en el cuello.
STYLE = "3d"
PERFIL = "pulso_papel"
SNR_VOZ = 15
TITLE = ("Pon dos dedos en tu cuello", "")
PARTS = {
1: [
 ("c01", "N", "Pon dos dedos en tu cuello. Eso que late puede seguir latiendo fuera de ti.", 0.35),
 ("c02", "N", "Uno: hace su propia electricidad. En Taiwán trasplantaron uno que nunca dejó de latir.", 0.35),
 ("c03", "N", "Dos: si alguien más oye esta historia, su corazón sube y baja con el tuyo.", 0.35),
 ("c04", "N", "Y tres: la noche del año con más infartos es el veinticuatro de diciembre, a las diez. Lo midieron en Suecia.", 0.3),
 ("c05", "N", "Faltan dos días.", 0.4),
 ("c06", "N", "Ahora cuenta tus latidos seis segundos, y ponle un cero.", 7.2),
 ("c07", "N", "¿Cuánto te dio?", 0.9),
]}
KEY = {"dos", "dedos", "cuello", "late", "latiendo", "fuera", "electricidad", "nunca", "latir", "historia", "corazón", "tiempo", "tuyo", "más", "infartos", "noche", "veinticuatro", "diciembre", "diez", "faltan", "días", "latidos", "seis", "cero"}
ENDCARD = {1: ("¿CUÁNTO TE DIO?", "", "", "")}
# Los @ siguen a remo/src/stories/tu_corazon.tsx (lo que se VE). Cada latido dibujado suena: 72 por minuto (lat(t + 0,05)) y 96 por minuto la noche del 24.
L72 = lambda a, b: [round(0.017 + 60 / 72 * n, 3) for n in range(60) if a <= 0.017 + 60 / 72 * n < b]
L96 = lambda a, b: [round(0.05 + 60 / 96 * n, 3) for n in range(80) if a <= 0.05 + 60 / 96 * n < b]
LUB = "r:human-single-heart-beat-490"
CUES = {
 # el pulso en el cuello; el corazón sale del pecho (3,5 s)
 "c01": [(f"@{x + 0.05:.2f}", LUB, 0.6) for x in L72(0.3, 4.8)] + [("@3.55", "papel_capa", 0.7)],
 # chispas (6,1–6,9 s); la vitrina (7,13 s)
 "c02": [(f"@{x + 0.05:.2f}", LUB, 0.6) for x in L72(4.9, 10.3)] + [("@5.00", "papel_capa", 0.7), ("@6.20", "chispa", 0.5), ("@6.75", "chispa", 0.6), ("@7.20", "papel_capa", 0.8), ("@7.60", "r:burbujas#1.4", 0.25)],
 # los dos desconocidos: bus y cama; las dos líneas se juntan (12,8–13,9 s)
 "c03": [("@10.45", "papel_capa", 0.7)] + [(f"@{x + 0.05:.2f}", LUB, 0.45) for x in L72(12.9, 14.9)] + [("@13.95", "r:bloop", 0.35)],
 # el reloj corre hasta las diez (19,88 s)
 "c04": [("@15.05", "papel_capa", 0.7), ("@15.45", "r:tic_tac#3.8", 0.4)] + [(f"@{x + 0.05:.2f}", LUB, 0.55) for x in L96(18.0, 21.6)] + [("@19.90", "r:reloj_campanada#1.8", 0.45), ("@20.25", "r:pop", 0.35)],
 # se arrancan dos hojas del calendario (22,5 y 22,8 s)
 "c05": [("@21.80", "papel_capa", 0.6), ("@22.62", "hoja_album", 0.7), ("@22.94", "hoja_album", 0.7)],
 # los seis segundos van SIN latidos (para no contagiar el ritmo): solo el inicio y el final
 "c06": [(f"@{x + 0.05:.2f}", LUB, 0.45) for x in L72(23.8, 27.0)] + [("@27.45", "r:pop", 0.6), ("@33.52", "r:reloj_campanada#1.2", 0.3)],
 "c07": [(f"@{x + 0.05:.2f}", LUB, 0.6) for x in L72(34.2, 36.4)],
}
MUSIC = {1: [("c03", "amb:trafico"), ("c04", None)]}
FUENTES = """
- El corazón se marca el ritmo solo (células marcapasos y su propia red de neuronas) y puede seguir latiendo fuera del cuerpo si se guarda en condiciones exactas (IFLScience sobre Ampatzis et al., Karolinska).
- Taiwán: Hospital Universitario Nacional (NTUH), trasplante con el corazón latiendo todo el tiempo: «continued beating after procurement and never stopped», doctor Chen Yih-sharng (Fox News / CyberGuy, 29-abr-2025).
- Corazones sincronizados: Pérez et al., «Conscious processing of narrative stimuli synchronizes heart rate between individuals», Cell Reports, sept-2021 (EurekAlert 927995): pasa aunque cada uno oiga la historia solo, y solo si pone ATENCIÓN.
- Suecia: 283.014 infartos, 1998–2013, registro SWEDEHEART; Nochebuena +37 %, con el pico hacia las 10 p. m.; más en mayores de 75, diabéticos y personas con enfermedad coronaria (Mohammad et al., BMJ 2018, PMC6289164).
- 6 segundos × 10 = latidos por minuto (aproximado). En pantalla: «¿Dolor en el pecho? No esperes: a urgencias».
"""
