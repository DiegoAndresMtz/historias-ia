# «3 lugares donde está prohibido entrar» — DATOS DE MIEDO (1g, 2.ª franja 7:00 p. m.), para el 18-dic. 3 datos, el más fuerte de último.
# Por qué ahora: los ganchos de aviso de peligro («no entres / esto te puede pasar») son de los que más multiplican vistas en dic-2026 (tryvolume.app: ~92 veces lo habitual de la cuenta, 1–14 dic)
# y el cierre «¿a cuál entrarías por un millón de dólares?» convierte los datos en pregunta (nuestro formato con mejor retención).
# Segundo 0 = víboras encima del letrero. Bucle: «¿a cuál entrarías: 3, 2 o 1?» obliga a volver a ver los tres.
STYLE = "3d"
PERFIL = "lugar_prohibido"
TITLE = ("3 lugares donde está prohibido entrar", "")
PARTS = {
1: [
 ("p01", "N", "Tres lugares donde está prohibido entrar. En el último, cinco minutos te matan.", 0.25),
 ("p02", "N", "Tres: esta isla de Brasil. Hasta cuatro mil víboras, con un veneno que derrite la carne.", 0.25),
 ("p03", "N", "Dos: Sentinel del Norte. La tribu que vive ahí no quiere visitas. En dos mil dieciocho, un hombre insistió. Sigue allá.", 0.3),
 ("p04", "N", "Uno: el sótano de Chernóbil. Esta masa es el reactor derretido. En el ochenta y seis, cinco minutos al lado, y te quedaban dos días de vida.", 0.3),
 ("p05", "N", "Todavía está ahí abajo.", 0.35),
 ("p06", "N", "Por un millón de dólares, ¿a cuál entrarías?", 1.5),
],
}
KEY = {"tres", "prohibido", "entrar", "último", "cinco", "minutos", "matan", "brasil", "cuatro", "mil", "víboras", "veneno", "derrite", "carne", "dos", "sentinel", "tribu",
       "insistió", "sigue", "allá", "uno", "sótano", "chernóbil", "reactor", "días", "vida", "todavía", "abajo", "millón", "dólares", "cuál"}
ENDCARD = {1: ("¿A CUÁL ENTRARÍAS?", "", "", "3, 2 O 1")}
# Los @ siguen a remo/src/stories/prohibidos.tsx (lo que se VE).
CUES = {
 # cuadro 0: la víbora ataca; la puerta de acero se abre (2,7 s) y el contador Geiger
 "p01": [("@0.06", "r:serpiente", 1.0), ("@1.30", "r:serpiente", 0.6), ("@2.75", "r:puerta_chirrido#2.2", 0.8), ("@2.95", "geiger", 0.7), ("@4.62", "r:golpe_seco", 0.8)],
 # llegan las víboras (7 s); cae la gota (9,1 s) y la carne hierve
 "p02": [("@7.00", "r:serpiente", 0.9), ("@7.55", "r:serpiente", 0.7), ("@8.15", "r:serpiente", 0.6), ("@9.15", "r:pez_salpica", 0.5), ("@9.25", "r:burbujas#1.5", 0.7), ("@9.30", "llamas_corta", 0.3)],
 # tres flechas al kayak (caen a 13,60 · 13,88 · 14,10) y dos en la playa (16,48 · 16,70); los pasos
 "p03": [("@13.15", "flecha", 0.8), ("@13.43", "flecha", 0.8), ("@13.65", "flecha", 0.9), ("@15.60", "steps", 0.5), ("@16.03", "flecha", 1.0), ("@16.25", "flecha", 0.9), ("@17.05", "r:latido#1.0", 0.7)],
 # la masa; Geiger que se acelera mientras corre el reloj (22,9 s → 24,9 s)
 "p04": [("@17.50", "r:suspenso_golpe", 0.5), ("@17.90", "geiger", 0.5), ("@19.90", "geiger", 0.5), ("@21.00", "geiger_largo", 0.8), ("@24.95", "r:caida_bajo", 0.8), ("@25.30", "r:latido#1.6", 0.5)],
 "p05": [("@26.75", "r:golpe_piso", 0.4), ("@27.20", "geiger", 0.8)],
 # el maletín y las puertas que se van encendiendo
 "p06": [("@28.95", "r:cerradura", 0.5)] + [(f"@{29.87 + i * 0.42:.2f}", "r:pop", 0.3) for i in range(8)] + [("@31.70", "geiger", 0.4)],
}
MUSIC = {1: [("p01", None), ("p02", "amb:olas"), ("p03", "amb:olas+insectos"), ("p04", None)]}
FUENTES = """
- #3 Ilha da Queimada Grande (Brasil): entre 2.000 y 4.000 víboras «punta de lanza dorada»; solo entran la Marina de Brasil e investigadores con permiso; 43 hectáreas (Live Science);
  veneno que puede «derretir» la carne (Smithsonian Magazine, «This Terrifying Brazilian Island Has the Highest Concentration of Venomous Snakes»).
- #2 Isla Sentinel del Norte (India): los sentineleses rechazan visitas y están protegidos por la ley india; John Allen Chau murió en nov-2018 tras ignorar las advertencias
  (NPR, 21-nov-2018; HowStuffWorks). Su cuerpo no fue recuperado → «sigue allá». Se trata con respeto: no se dibuja a la gente de la isla.
- #1 «La Pata de Elefante» (Chernóbil, sótano del reactor 4): casi 10.000 roentgens por hora en 1986, «300 segundos y te quedan dos días de vida»; sigue dentro del sarcófago
  (Nautilus, «Chernobyl's Hot Mess»; Mental Floss). Hoy haría falta cerca de una hora (Mental Floss) → por eso el guion dice «en 1986».
"""
