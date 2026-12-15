# «Los zombis existen» — DATOS DE MIEDO (1g, 2.ª franja 7:00 p. m.), para el 17-dic. 3 datos, el más fuerte de último.
# Por qué ahora: los videos de «zombis de verdad» (caracol zombi, parásitos que controlan mentes) llevan todo el año rotando en TikTok, y el gancho de
# curiosidad/misterio (34,8 %) y la frase que sorprende (33,6 %) son de los que más pegan esta semana (virlo.ai, 14-dic-2026).
# Segundo 0 = el caracol con los ojos que laten. Bucle: «¿a ti te gustan los gatos?» obliga a repensar la primera frase («puede estar en tu cabeza»).
STYLE = "3d"
PERFIL = "bosque_bichos"   # bosque húmedo de noche con insectos
TITLE = ("Los zombis existen", "")
PARTS = {
1: [
 ("z01", "N", "Los zombis existen. Y el último de esta lista puede estar en tu cabeza.", 0.25),
 ("z02", "N", "Tres: a este caracol se le mete un gusano en los ojos y los hace latir, para que un pájaro se lo coma.", 0.25),
 ("z03", "N", "Dos: esta avispa le inyecta veneno en el cerebro a una cucaracha, se la lleva de la antena, y su cría se la come viva.", 0.25),
 ("z04", "N", "Uno: un parásito del gato. Le quita al ratón el miedo, y el ratón camina directo hacia él.", 0.3),
 ("z05", "N", "En Colombia, un estudio nacional encontró su rastro en casi la mitad de la gente.", 0.4),
 ("z06", "N", "Ahora dime: ¿a ti te gustan los gatos?", 1.3),
],
}
KEY = {"zombis", "existen", "último", "cabeza", "tres", "caracol", "gusano", "ojos", "latir", "pájaro", "dos", "avispa", "veneno", "cerebro", "cucaracha",
       "antena", "viva", "uno", "parásito", "gato", "miedo", "ratón", "directo", "colombia", "mitad", "gustan", "gatos"}
ENDCARD = {1: ("¿TE GUSTAN LOS GATOS?", "", "", "COMENTA SÍ O NO")}
# Los @ siguen a remo/src/stories/zombis_reales.tsx (lo que se VE).
CUES = {
 # cuadro 0: los ojos laten; corte a la cabeza (1,69 s)
 "z01": [("@0.10", "viscoso", 0.9), ("@1.72", "r:suspenso_golpe", 0.5), ("@3.00", "r:latido", 0.6)],
 # zoom a los ojos con el gusano; el pájaro baja (9,05 s), pica (9,91 s) y se va
 "z02": [("@6.40", "viscoso", 0.9), ("@8.10", "viscoso", 0.6), ("@9.10", "r:palomas", 0.6), ("@9.91", "r:golpe_seco", 0.9), ("@10.15", "r:palomas", 0.5)],
 # llega la avispa, pica (12,31 s), se la lleva (14,21 s), la madriguera (15,72 s) y la cría come
 "z03": [("@10.70", "avispa", 0.8), ("@12.31", "r:golpe_seco", 0.7), ("@12.40", "r:burbujas", 0.35), ("@13.30", "avispa", 0.35), ("@14.25", "patitas", 0.6), ("@15.75", "r:caida_maleza", 0.45),
         ("@16.35", "crujido", 0.6), ("@17.00", "crujido", 0.6)],
 # el gato ronronea, el ratón chilla, pierde el miedo (20,06 s), camina; el gato ataca (22,4 s)
 "z04": [("@18.40", "ronroneo", 0.7), ("@19.95", "raton", 0.6), ("@20.15", "r:sci_whoosh", 0.35), ("@21.00", "patitas", 0.35), ("@22.40", "r:leopardo", 0.9), ("@22.60", "raton", 0.6)],
 # se van prendiendo las cabezas
 "z05": [(f"@{25.6 + i * 0.13:.2f}", "r:micro_bip", 0.22) for i in range(9)] + [("@26.80", "r:latido", 0.5)],
 "z06": [("@28.15", "ronroneo", 0.9), ("@30.15", "viscoso", 0.5), ("@30.30", "ronroneo", 0.9)],
}
MUSIC = {1: []}
FUENTES = """
- #3 Leucochloridium paradoxum: el saco del gusano ocupa el tentáculo del ojo del caracol, late 60–80 veces por minuto, parece una oruga y empuja al caracol
  a sitios iluminados para que un pájaro se lo coma (Live Science, «Green-banded broodsac… disco zombie snails»; National Geographic, 2-dic-2013).
- #2 Avispa esmeralda (Ampulex compressa): inyecta veneno en los ganglios (el «cerebro») de la cucaracha, la guía de la antena «como a un caballo con riendas»,
  le pega un huevo y la larva se la come viva (Scientific American, «How a Wasp Turns Cockroaches into Zombies»).
- #1 Toxoplasma gondii: ratones y ratas infectados pierden el rechazo al olor de los gatos; casi un tercio de la humanidad lo tiene, se queda dormido en
  el cerebro y los músculos, y solo una minoría tiene síntomas (UChicago Medicine). En pantalla va «en personas casi nunca da síntomas».
- Colombia: estudio nacional de salud, anticuerpos en 47,1 % (4.304 de 9.139) (revisión en Parasites & Vectors 2014, 7:427). Es un estudio viejo → se dice «un estudio nacional».
"""
