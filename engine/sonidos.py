"""Catálogo de sonidos grabados reales y PERFILES de sonido por tipo de contenido.

Todos vienen del repo público GFXER/sfx-library (Mixkit, CC0, Lumoir y el pack gratis de haz): se descargan con
engine/get_sfx.sh a $SFX_REAL/<clave>.wav y NO se suben al repo (las licencias permiten usarlos dentro del video, no redistribuirlos sueltos).

Regla (Diego, 13-dic): «cada sonido de video acorde al contenido». Nada de música sintetizada de fondo:
cada guion declara PERFIL = "<perfil>" (abajo) y el motor pone la cama de ambiente real de ese lugar, el golpe de entrada y
las transiciones del perfil. En CUES se usan las claves del catálogo con "r:<clave>" para cada cosa que se VE en pantalla
(un golpe cuando alguien golpea, una ballena cuando aparece la ballena, una puerta cuando se abre la puerta…).
"""
import sys

CAT = {
    # ---------- camas de ambiente (se repiten en bucle bajo la voz) ----------
    "selva": "ambience/mixkit__jungle-rain-and-birds-2392",
    "selva_dia": "ambience/haz_Forest_Ambience_3.mp3",
    "aves_bosque": "ambience/mixkit__birds-in-forest-loop-1239",
    "pantano": "ambience/mixkit__insects-birds-and-frogs-in-the-swamp-ambience-40",
    "insectos": "ambience/mixkit__crickets-and-insects-in-the-wild-ambience-39",
    "estadio": "ambience/mixkit__sports-crowd-ambience-background-450",
    "multitud_grita": "ambience/mixkit__crowd-yelling-at-stadium-2110",
    "multitud_habla": "ambience/mixkit__big-crowd-talking-loop-364",
    "espacio_drone": "glitch/mixkit__spaceship-creepy-drone-2752",
    "nave_viaje": "glitch/mixkit__sci-fi-spaceship-traveling-in-cosmos-2692",
    "nave_hum": "impacts/mixkit__space-ship-hum-2136",
    "bajo_agua": "ambience/haz_Underwater_Ambience_1.mp3",
    "bajo_agua2": "ambience/haz_Underwater_Ambience_2.mp3",
    "mar_lejano": "ambience/mixkit__distant-sea-humming-ambiance-1191",
    "olas": "ambience/haz_Ocean_Waves_Ambience_1.mp3",
    "playa": "ambience/haz_Ocean_Beach_Ambience_1.mp3",
    "noche_casa": "ambience/haz_House_Night_Ambience.mp3",
    "noche": "ambience/haz_Night_Ambience.mp3",
    "perros_lejos": "ambience/haz_Atmos_Dogs_Barking_Distant",
    "viento": "ambience/lumoir_wind_03",
    "viento2": "ambience/lumoir_wind_05",
    "lluvia_viento": "misc/haz_Rain_and_Wind",
    "lluvia_suave": "ambience/mixkit__light-rain-loop-1253",
    "tormenta": "ambience/mixkit__thunderstorm-and-rain-loop-2402",
    "cueva": "ambience/mixkit__damp-cavern-ambience-2499",
    "fogata": "ambience/mixkit__campfire-burning-crackles-1329",
    "ciudad": "ambience/mixkit__urban-city-sounds-and-light-car-traffic-369",
    "ciudad_alto": "ambience/haz_Rooftop_City_Ambience.mp3",
    "trafico": "ambience/haz_Atmos_Street_Traffic_Heavy",
    "centro_comercial": "ambience/mixkit__shopping-mall-ambience-crowd-434",
    "metro": "ambience/haz_Atmos_Subway_Station_Ambient",
    "tunel": "ambience/haz_Atmos_Tunnel_Echo_Ambient",
    "gente_casa": "ambience/mixkit__people-indoors-ambience-2981",
    "fiesta": "ambience/mixkit__restaurant-party-crowd-loop-355",
    "susurros": "ambience/mixkit__male-crowd-whispering-voices-455",
    "sirenas": "ambience/haz_Atmos_Sirens_Emergency",
    "finca": "ambience/mixkit__farm-animals-in-the-morning-7",
    "cuarto": "ambience/mixkit__cinematic-room-tone-loop-3199",
    "oficina": "ambience/cc0_ambience-office-hvac-45s",
    "rio": "ambience/haz_River_Forest.mp3",
    # ---------- golpes y peleas ----------
    "punetazo": "impacts/mixkit__boxing-punch-2051",
    "punetazo2": "impacts/mixkit__short-punch-in-the-face-2165",
    "golpe_cuerpo": "impacts/mixkit__strong-punches-to-the-body-2198",
    "golpe_rapido": "impacts/mixkit__body-punch-quick-hit-2153",
    "golpe_silbido": "impacts/mixkit__punch-with-a-hard-whistle-2050",
    "manotazo": "impacts/mixkit__air-whistle-punch-2048",
    "cachetada": "impacts/mixkit__short-slap-or-clap-2167",
    "caida_arena": "impacts/mixkit__body-impact-falling-into-the-sand-2498",
    "caida_grava": "impacts/mixkit__falling-hit-on-gravel-756",
    "caida_maleza": "impacts/mixkit__falling-on-undergrowth-390",
    "golpe_seco": "impacts/cc0_dry-thud",
    "golpe_piso": "impacts/mixkit__underground-explosion-impact-echo-1686",
    "hueso": "impacts/mixkit__bone-breaking-with-echo-2937",
    "ovacion": "ambience/mixkit__huge-crowd-cheering-victory-462",
    "abucheo": "ambience/mixkit__crowd-disappointment-long-boo-463",
    "gente_grita": "ambience/mixkit__male-crowd-cheering-short-459",
    # ---------- animales ----------
    "rugido": "animals/haz_Bear_Growl_Roar.mp3",
    "tigre": "animals/haz_Tiger_Roar_Growl.mp3",
    "leopardo": "animals/haz_Leopard_Growl_Roar.mp3",
    "mono": "animals/haz_Monkey_Colobus_Scream.mp3",
    "ballena": "animals/haz_Sea_Creature_Whale_Call_1.mp3",
    "ballena2": "animals/haz_Sea_Creature_Whale_Call_2.mp3",
    "lobo": "animals/haz_Wolf_Howl_Bay_1.mp3",
    "lobo2": "animals/haz_Wolf_Howl_Bay_3.mp3",
    "perro": "animals/haz_Dog_Bark_Loud_1.mp3",
    "perro2": "animals/haz_Dog_Bark_Loud_4.mp3",
    "perro_llora": "animals/haz_Dog_Whimper_Sad_2.mp3",
    "caballo": "animals/haz_Horse_Neigh_Whinny_1.mp3",
    "serpiente": "animals/haz_Snake_Rattlesnake_Hiss.mp3",
    "palomas": "misc/haz_Pigeons_Flying_Away_sound_effect_Royalty_Free.mp3",
    # ---------- agua / océano ----------
    "burbujas": "ambience/haz_Water_Boil_Bubbles.mp3",
    "zambullida": "ambience/haz_Underwater_Splash_1.mp3",
    "chapuzon": "ambience/haz_Splash_1.mp3",
    "transmisor_agua": "glitch/mixkit__underwater-transmitter-hum-2135",
    "gotas": "ambience/haz_Water_Drips_1.mp3",
    # ---------- espacio / ciencia ----------
    "radio_astronauta": "glitch/mixkit__astronaut-radio-communication-from-space-2549",
    "respirador": "glitch/mixkit__an-artificial-respirator-2229",
    "sci_whoosh": "whooshes_swells/lumoir_whoosh_sci-fi_01",
    "sci_swell": "whooshes_swells/mixkit__short-sci-fi-swell-2669",
    "sci_paso": "whooshes_swells/mixkit__sci-fi-tube-swoosh-912",
    "impacto_espacio": "impacts/mixkit__space-impact-774",
    "tambor_scifi": "impacts/mixkit__blockbuster-trailer-sci-fi-deep-drum-552",
    "cohete": "glitch/mixkit__space-rocket-full-power-turbine-1720",
    "alarma": "glitch/mixkit__digital-clock-digital-alarm-buzzer-992",
    "cuenta_regresiva": "glitch/mixkit__clock-countdown-bleeps-916",
    # ---------- casa / pueblo / miedo ----------
    "puerta_chirrido": "paper_foley/haz_Door_Squeak_Reverb",
    "portazo": "paper_foley/haz_Basemend_Door_Slam",
    "cerradura": "paper_foley/haz_Door_Lock_1",
    "latido": "misc/haz_Heartbeat",
    "trueno": "misc/haz_thunder.mp3",
    "trueno_golpe": "impacts/mixkit__cinematic-thunder-hit-1280",
    "reloj_campanada": "glitch/mixkit__classic-melodic-clock-strike-1058",
    "tic_tac": "risers/mixkit__tick-tock-clock-close-up-1059",
    "estatica": "glitch/mixkit__radio-static-fx-2561",
    "radio_terror": "glitch/mixkit__terror-radio-frequency-2566",
    "tono_telefono": "glitch/mixkit__telephone-dial-tone-1352",
    "pirotecnia": "misc/haz_Fireworks.mp3",
    "explosion": "impacts/mixkit__masive-explosion-in-battle-2777",
    "suspenso_golpe": "impacts/mixkit__blockbuster-suspense-movie-impact-2915",
    "terror_largo": "impacts/mixkit__terror-movie-long-impact-2905",
    "redoble": "impacts/mixkit__tension-and-suspense-drum-roll-577",
    "redoble2": "impacts/mixkit__atmospheric-prelude-drum-roll-569",
    # ---------- formato explicador (preguntas, datos) ----------
    "swoosh": "whooshes_swells/mixkit__quick-air-woosh-2605",
    "swipe": "whooshes_swells/swipe__Swipe_2",
    "pop_luz": "whooshes_swells/mixkit__explainer-video-pops-whoosh-light-pop-3005",
    "pop": "pops/pop__Pop",
    "bloop": "pops/synth__bloop_up_1",
    "aterriza": "impacts/synth__soft_landing_thump",
    "revela": "risers/mi_riser_reveal_quiet.mp3",
    "riser_corte": "risers/synth__charge_riser_2s_ends_on_cut",
    "error": "sub_drops/mixkit__wrong-answer-bass-buzzer-948",
    "acierto": "sparkle_playful/pop-win__Pop_Win_1",
    "caida_bajo": "impacts/bass-drop__bass-drop-01",
    # ---------- río / pelea de animales de agua (16-dic: hipopótamo vs. cocodrilo) ----------
    "rio_flujo": "ambience/haz_River_Run_Flow.mp3",
    "rio_aves": "ambience/mixkit__sounds-of-the-river-and-birds-2453",
    "salpicon": "ambience/haz_Water_Splash_Throw_1.mp3",
    "salpicon2": "ambience/haz_Water_Splash_Throw_2.mp3",
    "pez_salpica": "ambience/haz_Fish_Water_Splash_1.mp3",
    "estela": "ambience/haz_Wake_Splash_Boat.mp3",
    "bramido": "animals/haz_Cow_Moo_Deep_2.mp3",          # bramido grave (lo más cercano a un hipopótamo en el repo)
    # ---------- taxi de noche / cámara de cabina (16-dic) ----------
    "lluvia_pavimento": "ambience/mixkit__light-rain-on-pavement-1251",
    "carros_pasan": "ambience/haz_Atmos_Traffic_Cars_Passing",
    "puerta_carro": "impacts/mixkit__car-door-close-3129",
    "notif_app": "clicks/dream-notification__Dream_Notification_1",
    "vhs_inicio": "glitch/Downloads_loose__vhs-startup-glitch-sound.mp3",
    "obturador": "clicks/shutter-click__Camera_Focus_And_Shutter_Click",
    # ---------- cuarto de noche / microscopio (16-dic: bichos en tu cara) ----------
    "micro_bip": "clicks/mixkit__water-sci-fi-bleep-902",
}

# Perfil = cama(s) de ambiente + sonido de entrada (gancho) + transición entre escenas + paleta sugerida para CUES.
# "camas": lista de (clave, ganancia relativa). "trans": None = sin transición entre escenas (historias: el ambiente manda).
PERFILES = {
    "selva_pelea": {"camas": [("selva", 1.0), ("estadio", 0.45)], "entrada": "rugido", "trans": "swoosh",
                    "paleta": "punetazo golpe_cuerpo manotazo golpe_silbido caida_arena golpe_piso rugido mono ovacion gente_grita abucheo"},
    "selva": {"camas": [("selva", 1.0)], "entrada": "mono", "trans": None, "paleta": "rugido tigre leopardo serpiente mono palomas caida_maleza"},
    "espacio": {"camas": [("nave_viaje", 1.0), ("espacio_drone", 0.5)], "entrada": "sci_swell", "trans": "sci_paso",
                "paleta": "radio_astronauta respirador sci_whoosh impacto_espacio tambor_scifi cohete alarma latido"},
    "oceano": {"camas": [("bajo_agua", 1.0), ("mar_lejano", 0.5)], "entrada": "zambullida", "trans": "burbujas",
               "paleta": "ballena ballena2 burbujas transmisor_agua zambullida chapuzon caida_bajo suspenso_golpe"},
    "playa": {"camas": [("olas", 1.0)], "entrada": "chapuzon", "trans": None, "paleta": "chapuzon palomas gente_grita"},
    "pueblo_noche": {"camas": [("noche", 1.0), ("perros_lejos", 0.35)], "entrada": "reloj_campanada", "trans": None,
                     "paleta": "puerta_chirrido portazo cerradura perro perro_llora lobo latido pirotecnia susurros trueno"},
    "casa_noche": {"camas": [("noche_casa", 1.0)], "entrada": "suspenso_golpe", "trans": None,
                   "paleta": "puerta_chirrido portazo cerradura latido tic_tac tono_telefono estatica susurros"},
    "finca": {"camas": [("pantano", 1.0)], "entrada": "perro", "trans": None, "paleta": "perro perro_llora caballo lobo puerta_chirrido latido"},
    "lluvia": {"camas": [("lluvia_viento", 1.0)], "entrada": "trueno_golpe", "trans": None, "paleta": "trueno trueno_golpe portazo latido"},
    "tormenta": {"camas": [("tormenta", 1.0)], "entrada": "trueno_golpe", "trans": None, "paleta": "trueno trueno_golpe portazo latido"},
    "cueva": {"camas": [("cueva", 1.0), ("viento", 0.4)], "entrada": "suspenso_golpe", "trans": None, "paleta": "gotas latido hueso terror_largo"},
    "ciudad": {"camas": [("ciudad", 1.0)], "entrada": "swoosh", "trans": None, "paleta": "sirenas trafico multitud_habla"},
    "centro_comercial": {"camas": [("centro_comercial", 1.0)], "entrada": "suspenso_golpe", "trans": None, "paleta": "gente_grita alarma portazo"},
    "metro": {"camas": [("metro", 1.0)], "entrada": "suspenso_golpe", "trans": None, "paleta": "gente_grita alarma tunel"},
    "estadio": {"camas": [("estadio", 1.0)], "entrada": "ovacion", "trans": "swoosh", "paleta": "ovacion abucheo gente_grita"},
    "fiesta": {"camas": [("fiesta", 1.0)], "entrada": "pirotecnia", "trans": None, "paleta": "pirotecnia gente_grita"},
    "rio_pelea": {"camas": [("rio_aves", 1.0), ("rio_flujo", 0.4)], "entrada": "chapuzon", "trans": "swoosh",
                  "paleta": "chapuzon salpicon salpicon2 pez_salpica estela bramido golpe_cuerpo golpe_seco aterriza caida_bajo"},
    "taxi_noche": {"camas": [("lluvia_pavimento", 1.0), ("carros_pasan", 0.45)], "entrada": "vhs_inicio", "trans": None,
                   "paleta": "puerta_carro notif_app tic_tac latido susurros obturador estatica"},
    "cuarto_micro": {"camas": [("noche_casa", 1.0), ("cuarto", 0.5)], "entrada": "sci_swell", "trans": "sci_paso",
                     "paleta": "sci_whoosh micro_bip obturador latido tic_tac burbujas"},
    "parque_hormigas": {"camas": [("aves_bosque", 1.0), ("selva_dia", 0.5)], "entrada": "revela", "trans": "swoosh",
                        "paleta": "pop bloop aterriza golpe_seco revela ovacion palomas error acierto (+ patitas, crujido sintetizados)"},
    "bosque_bichos": {"camas": [("insectos", 1.0), ("cuarto", 0.5)], "entrada": "sci_swell", "trans": None,
                      "paleta": "burbujas golpe_seco palomas latido sci_whoosh caida_maleza (+ viscoso, avispa, patitas, raton, ronroneo sintetizados)"},
    "adviento_noche": {"camas": [("noche_casa", 1.0), ("viento", 0.35)], "entrada": "reloj_campanada", "trans": None,
                       "paleta": "puerta_chirrido cerradura portazo latido tic_tac golpe_piso caida_bajo (+ carton, mordida, cascabel sintetizados)"},
    "trineo_navidad": {"camas": [("viento", 1.0), ("noche", 0.35)], "entrada": "sci_whoosh", "trans": "swoosh",
                       "paleta": "caballo explosion cohete golpe_piso aterriza bloop error acierto pop (+ cascabel, llamas, cascos_aire sintetizados)"},
    "lugar_prohibido": {"camas": [("cueva", 1.0), ("cuarto", 0.5)], "entrada": "suspenso_golpe", "trans": None,
                        "paleta": "serpiente olas manotazo golpe_seco alarma puerta_chirrido gotas latido (+ geiger, flecha sintetizados)"},
    "trocha_noche": {"camas": [("noche", 1.0), ("viento", 0.6)], "entrada": "notif_app", "trans": None,
                     "paleta": "perros_lejos latido cerradura puerta_carro (+ motor_trocha, gps_ding, piedras, freno, cinturon, perilla sintetizados)"},
    "caida_tierra": {"camas": [("viento", 1.0), ("tunel", 0.5)], "entrada": "sci_whoosh", "trans": "swoosh",
                     "paleta": "aterriza chapuzon salpicon burbujas error acierto pop (+ caida_larga, magma, claxon, vapor sintetizados)"},
    "sonidos_raros": {"camas": [("cuarto", 1.0)], "entrada": "pop_luz", "trans": None,
                      "paleta": "bajo_agua olas gotas golpe_piso latido (+ bloop_mar, hielo, zumbido, silbato sintetizados)"},
    "album_noche": {"camas": [("noche_casa", 1.0), ("cuarto", 0.5)], "entrada": "obturador", "trans": None,
                    "paleta": "obturador tic_tac latido puerta_chirrido (+ hoja_album, flash_carga, marcador sintetizados)"},
    "multitud_salta": {"camas": [("multitud_habla", 1.0), ("estadio", 0.5)], "entrada": "gente_grita", "trans": None,
                       "paleta": "ovacion gente_grita error pop swoosh ciudad (+ salto_masa, salto_lejos, bombo, temblor, taza, aguja, ronquido sintetizados)"},
    "prueba_ojos": {"camas": [("cuarto", 1.0), ("noche_casa", 0.4)], "entrada": "sci_swell", "trans": None,
                    "paleta": "tic_tac latido riser_corte gotas golpe_seco pop bloop reloj_campanada (+ aliento sintetizado)"},
    "carta_nino": {"camas": [("noche_casa", 1.0), ("cuarto", 0.5)], "entrada": "puerta_chirrido", "trans": None,
                   "paleta": "golpe_seco swoosh latido tic_tac terror_largo (+ crayon, crayon_cae, viga, aliento sintetizados)"},
    "noche_mosquitos": {"camas": [("pantano", 1.0), ("insectos", 0.5)], "entrada": "swoosh", "trans": None,
                        "paleta": "cachetada burbujas tic_tac golpe_piso caida_bajo pop viento (+ mosco, mosco_cerca, enjambre, chupa, goteo, contador sintetizados)"},
    "concurso_mentira": {"camas": [("cuarto", 1.0), ("oficina", 0.5)], "entrada": "pop_luz", "trans": None,
                         "paleta": "finca bajo_agua viento redoble error acierto micro_bip pop golpe_seco puerta_chirrido (+ correteo, losa, goteo, contador, viscoso, aguja sintetizados)"},
    "sala_juego": {"camas": [("noche_casa", 1.0), ("cuarto", 0.5)], "entrada": "swipe", "trans": None,
                   "paleta": "tic_tac cerradura puerta_chirrido latido caida_bajo terror_largo pop (+ marcador, hoja_album, cortina, correteo, aliento sintetizados)"},
    "cielo_globos": {"camas": [("viento", 1.0), ("ciudad_alto", 0.4)], "entrada": "swoosh", "trans": None,
                     "paleta": "pop swoosh aterriza olas radio_astronauta estatica caida_bajo (+ globo_roce, helio, moneda, arroz, contador sintetizados)"},
    "pulso_papel": {"camas": [("cuarto", 1.0), ("noche_casa", 0.35)], "entrada": "latido", "trans": None,
                    "paleta": "latido tic_tac reloj_campanada pop swipe metro (+ chispa, papel_capa, contador sintetizados)"},
    "nota_de_voz": {"camas": [("noche_casa", 1.0), ("cuarto", 0.5)], "entrada": "notif_app", "trans": None,
                    "paleta": "viento noche notif_app latido terror_largo estatica (+ pasos_grava, pasos_corre, grabando, aliento sintetizados)"},
    # 21-dic (para el 23-dic)
    "desvelo_noche": {"camas": [("noche", 1.0), ("cuarto", 0.4)], "entrada": "tic_tac", "trans": None,
                      "paleta": "tic_tac reloj_campanada alarma pop swoosh error acierto light-switch-sound-2579 (+ contador, bostezo, rata, calendario sintetizados)"},
    "teatro_sombras": {"camas": [("fogata", 1.0), ("viento", 0.45)], "entrada": "suspenso_golpe", "trans": None,
                       "paleta": "puerta_chirrido portazo caballo tic_tac golpe_seco viento latido (+ mandibula, toc_toc, escoba, paja, piedritas, ronroneo_grande, zarpazo sintetizados)"},
    "trend_cuarto": {"camas": [("cuarto", 1.0), ("noche_casa", 0.45)], "entrada": "light-switch-sound-2579", "trans": None,
                     "paleta": "notif_app swipe obturador latido terror_largo caida_bajo (+ sube_video, tic_ojo, vibra, escalofrio sintetizados)"},
    "polvora_noche": {"camas": [("noche", 1.0), ("gente_casa", 0.4), ("pirotecnia", 0.16)], "entrada": "pop_luz", "trans": None,
                      "paleta": "pirotecnia explosion burbujas pop swoosh error acierto latido gente_casa (+ bengala, prende, hervor, horno, lata, termo_sube, vidrio, contador sintetizados)"},
    "bichos_chiquitos": {"camas": [("noche_casa", 1.0), ("cuarto", 0.45)], "entrada": "suspenso_golpe", "trans": None,
                         "paleta": "selva (capa en la oruga y la rana) gotas latido tic_tac golpe_seco swoosh pop (+ patitas_arana, croar, gotitas, roce_cuadro, pelitos sintetizados)"},
    "chat_nochebuena": {"camas": [("noche_casa", 1.0), ("gente_casa", 0.3)], "entrada": "notif_app", "trans": None,
                        "paleta": "notif_app obturador latido terror_largo caida_bajo pirotecnia#1.2 golpe_seco (+ llaves, envia, tecleo, vibra, marcador, papel sintetizados)"},
    # ==== 23-dic cabeza_celular ====
    "sala_navidad": {"camas": [("gente_casa", 1.0), ("cuarto", 0.4)], "entrada": "notif_app", "trans": None,
                     "paleta": "notif_app pop swoosh golpe_seco acierto error (+ bascula, pesa, crujido_cuello, vibra, contador sintetizados)"},
    # ==== fin cabeza_celular ====
    # ==== 23-dic trabajos_pausa ====
    "oficina_empleo": {"camas": [("oficina", 1.0), ("cuarto", 0.5)], "entrada": "swipe", "trans": None,
                       "paleta": "swipe pop bajo_agua burbujas insectos aves_bosque golpe_seco tic_tac latido (capas amb: en el drenaje y la granja) (+ barajar, carta_cae, tenedor, trago, casco, moscas, sello, pluma, contador sintetizados)"},
    # ==== fin trabajos_pausa ====
    # ==== 23-dic emisora_abuela ====
    "emisora_madrugada": {"camas": [("finca", 0.55), ("noche", 0.6), ("cuarto", 0.45)], "entrada": "estatica", "trans": None,
                          "paleta": "estatica tono_telefono puerta_chirrido latido terror_largo caida_bajo golpe_seco (+ dial, radio_cola, taza_cae, pantuflas, timbre_fijo, timbre_uno sintetizados)"},
    # ==== fin emisora_abuela ====
# ==== 24-dic recalentado ====
    "cocina_recalentado": {"camas": [("noche_casa", 0.8), ("cuarto", 0.6), ("gente_casa", 0.18)], "entrada": "pop_luz", "trans": None,
                           "paleta": "pop swoosh tic_tac golpe_seco acierto error obturador (+ plip, plip_muchos, reloj_avanza, micro_hum, micro_ding, nevera, ventilador, contador sintetizados)"},
    # ==== fin recalentado ====
# ==== 24-dic regalos_peligro ====
    "regalos_abiertos": {"camas": [("noche_casa", 1.0), ("gente_casa", 0.25)], "entrada": "swipe", "trans": None,
                         "paleta": "swipe pop latido#1.6 terror_largo (muy bajo, solo en el #1) golpe_seco acierto (+ papel_rasga, gluglu, squish, clac, siseo_pila, bip_juguete, carton, contador sintetizados)"},
    # ==== fin regalos_peligro ====
# ==== 24-dic ano_viejo ====
    "esquina_ano_viejo": {"camas": [("noche", 1.0), ("perros_lejos", 0.3), ("viento", 0.35), ("pirotecnia", 0.06)], "entrada": "reloj_campanada", "trans": None,
                          "paleta": "perro perros_lejos pirotecnia#1.2 latido terror_largo caida_bajo golpe_seco (+ periodico, esfero, silla_cruje, aserrin, respira_relleno sintetizados)"},
    # ==== fin ano_viejo ====
    # --- abejas ---
    "enjambre_abejas": {"camas": [("aves_bosque", 1.0), ("insectos", 0.5), ("viento", 0.3)], "entrada": "swoosh", "trans": None,
                        "paleta": "pop swoosh chapuzon salpicon rio_flujo perro golpe_seco acierto error (+ abeja, abejas_nube, picadura, picaduras, glub, pasos_corre, contador sintetizados)"},
    # --- fin abejas ---
    # --- verdad_mito ---
    "salon_tiza": {"camas": [("cuarto", 1.0), ("lluvia_suave", 0.3)], "entrada": "golpe_seco", "trans": None,
                   "paleta": "golpe_seco tic_tac latido#2.5 pop swoosh acierto error (+ tiza, tiza_corta, tiza_larga, tiza_golpe, tiza_sello, borrador, tic_cuenta, tiza_puntos sintetizados)"},
    # --- fin verdad_mito ---
    # --- resenas_finca ---
    "finca_piscina": {"camas": [("summer-night-crickets-loop-1789", 1.0), ("pantano", 0.4)], "entrada": "pez_salpica", "trans": None,
                      "paleta": "pez_salpica salpicon chapuzon notif_app pop latido terror_largo caida_bajo gotas (+ agua_piscina, scroll_app, gota_vidrio, gluglu, tecleo sintetizados)"},
    # --- fin resenas_finca ---
    "cine": {"camas": [("multitud_habla", 0.6), ("cuarto", 0.6)], "entrada": "pop_luz", "trans": "swoosh",
             "paleta": "ovacion abucheo aterriza acierto error tic_tac pop swoosh caida_bajo"},
    "bunker": {"camas": [("nave_hum", 1.0), ("gotas", 0.25)], "entrada": "suspenso_golpe", "trans": None,
               "paleta": "estatica cerradura portazo gotas latido suspenso_golpe terror_largo caida_bajo pop"},
    # --- 26-dic (para el 28-dic) ---
    "sol_apagado": {"camas": [("cuarto", 1.0), ("ciudad_alto", 0.25)], "entrada": "light-switch-sound-2579", "trans": None,
                    "paleta": "light-switch-sound-2579 aves_bosque (capa de día) viento (capa del frío) swoosh revela pop caida_bajo tic_tac (+ reloj_avanza, hielo, termo_sube, contador sintetizados)"},
    "boton_rojo": {"camas": [("oficina", 1.0), ("nave_hum", 0.35)], "entrada": "alarma", "trans": None,
                   "paleta": "alarma cuenta_regresiva cohete#1.5 cerradura bajo_agua (capa del submarino) viento (capa de la aurora) explosion#1.2 golpe_piso pop aterriza tic_tac (+ sonar, monitor, sello, contador sintetizados)"},
    "reloj_noche": {"camas": [("noche_casa", 1.0), ("cuarto", 0.5)], "entrada": "notif_app", "trans": None,
                    "paleta": "notif_app cerradura latido terror_largo caida_bajo golpe_seco puerta_chirrido (+ vibra, pasos_lentos, flatline, monitor, llaves sintetizados)"},
    # --- fin 26-dic ---
    "datos": {"camas": [("cuarto", 1.0)], "entrada": "pop_luz", "trans": "swoosh", "paleta": "pop bloop aterriza revela riser_corte error acierto redoble"},
}

def keys_for(perfil):
    p = PERFILES[perfil]; return [c for c, _ in p["camas"]] + [p["entrada"]] + ([p["trans"]] if p["trans"] else [])

if __name__ == "__main__":
    if sys.argv[1:] == ["--list"]:          # para get_sfx.sh: "clave ruta" por línea
        for k, v in CAT.items(): print(k, v)
    elif sys.argv[1:] == ["--perfiles"]:
        for k, p in PERFILES.items(): print(f"{k}: camas={p['camas']} entrada={p['entrada']} trans={p['trans']}\n   paleta: {p['paleta']}")
