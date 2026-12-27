"""Voz: Kokoro (gratis, local) con pronunciación latina (es-419).
Uso: python3 engine/tts.py stories/<historia> <parte>
Salida: stories/<historia>/build/p<parte>/voz.wav + timeline.json
"""
import sys, os, json, re, subprocess, importlib.util
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

MODELS = os.environ.get("KOKORO_DIR", "/home/claude/models")
story, part = sys.argv[1].rstrip("/"), int(sys.argv[2])
spec = importlib.util.spec_from_file_location("guion", f"{story}/guion.py"); G = importlib.util.module_from_spec(spec); spec.loader.exec_module(G)
LINES = G.PARTS[part]
OUT = f"{story}/build/p{part}"; os.makedirs(OUT, exist_ok=True)

k = Kokoro(f"{MODELS}/kokoro.onnx", f"{MODELS}/voices.bin")
V = k.get_voice_style
# Voz «C · Narrador de suspenso»: latina, más grave, pausas dramáticas
VOICES = {
    "N": (0.7 * V("em_alex") + 0.3 * V("em_santa"), 0.95, 0.95),   # (estilo, velocidad, tono)
    "G": (0.85 * V("em_alex") + 0.15 * V("am_michael"), 0.97, 0.98),
    "M": (V("ef_dora"), 0.92, 0.99),
    "P": (V("em_santa"), 0.9, 0.97),
    "K": (V("ef_dora"), 1.0, 1.28),
    "V": (V("ef_dora"), 0.85, 0.9),                                   # abuela                                   # niño/niña
    "X": (0.6 * V("em_santa") + 0.4 * V("am_onyx"), 0.82, 0.86),     # voz ronca (payaso)
    "L": (V("ef_dora"), 0.8, 0.9),                                    # lamento de espanto (La Llorona)
    "Y": (0.8 * V("em_alex") + 0.2 * V("am_michael"), 0.97, 1.03),   # «tú» (protagonista joven)
    "A": (V("em_santa"), 0.8, 0.86),                                  # abuelo imitado por la cosa, detrás de la puerta
    "B": (V("ef_dora"), 0.86, 0.95),                                  # mamá imitada por la cosa (mismo efecto que A)
    "J": (V("ef_dora"), 0.8, 1.2),                                    # el duende: voz de niño con la segunda voz grave (efecto A)
    "R": (0.5 * V("em_alex") + 0.5 * V("em_santa"), 1.0, 0.97),       # soldado por radio (efecto radio)
    "T": (V("em_santa"), 0.92, 0.95),                                 # el ingeniero en un casete viejo
    "Z": (0.8 * V("em_alex") + 0.2 * V("am_michael"), 0.9, 1.0),      # tu voz imitada por la cosa, por la radio
    "W": (0.85 * V("em_alex") + 0.15 * V("am_michael"), 0.9, 1.02),     # Wilmer imitado por la Patasola (detrás de la puerta, efecto A)
    "H": (V("ef_dora"), 0.98, 1.2),                                   # niño gigante (afuera del calendario): niño + eco enorme y un cuerpo grave debajo
    "Q": (0.85 * V("em_santa") + 0.15 * V("em_alex"), 0.88, 0.93),    # don Álvaro por el parlante del GPS (cálido, filtro de parlante chiquito)
    "S": (0.85 * V("em_santa") + 0.15 * V("em_alex"), 0.8, 0.9),      # don Álvaro sentado al lado: sin filtro, cerquita
    "E": (0.9 * V("em_alex") + 0.1 * V("am_michael"), 1.0, 1.06),    # Nico en una nota de voz (micrófono de celular, afuera, con viento)
    "F": (0.9 * V("em_alex") + 0.1 * V("am_michael"), 0.8, 1.0),     # Nico en la última nota: pegado al micrófono, despacio
    "U": (V("em_santa"), 0.98, 0.95),                                 # don Aurelio, el mayordomo (voz normal, agitada)
    "CO": (0.8 * V("em_santa") + 0.2 * V("em_alex"), 0.88, 0.90),    # D. B. Cooper: grave, tranquilo, sin apuro
}
# efectos extra por voz: L = sollozo tembloroso + eco de río + una segunda voz fantasma una octava abajo
EXTRA = {"L": ("asplit[a][b];[b]rubberband=pitch=0.5:formant=shifted,lowpass=f=1800,volume=0.55[g];[a][g]amix=inputs=2:normalize=0,"
               "vibrato=f=5.5:d=0.3,tremolo=f=6:d=0.45,highpass=f=90,"
               "aecho=0.8:0.75:110|230|420|700:0.5|0.38|0.26|0.16"),
         # A = voz que no es del todo humana: se oye a través de la puerta, con una segunda voz grave que va un pelo atrasada
         "A": ("asplit[a][b];[b]rubberband=pitch=0.55:formant=shifted,adelay=45,volume=0.85[g];[a][g]amix=inputs=2:normalize=0,"
               "lowpass=f=2100,highpass=f=90,vibrato=f=3:d=0.18,tremolo=f=9:d=0.25,aecho=0.7:0.6:35|80|160:0.4|0.25|0.15")}
EXTRA["B"] = EXTRA["A"]; EXTRA["J"] = EXTRA["A"]
# R = voz por radio de onda corta (banda angosta, saturada); T = casete viejo (más opaco, con «wow»);
# Z = tu propia voz, imitada por la cosa y saliendo por la radio (efecto A + radio)
RADIO = "highpass=f=420,lowpass=f=2700,acrusher=bits=7:mix=0.3,volume=1.8,aecho=0.6:0.3:18:0.25"
EXTRA["R"] = RADIO
EXTRA["T"] = "highpass=f=170,lowpass=f=3600,vibrato=f=0.7:d=0.05,tremolo=f=4:d=0.08,volume=1.3"
EXTRA["Z"] = EXTRA["A"] + "," + RADIO
EXTRA["W"] = EXTRA["A"]
EXTRA["H"] = ("asplit[a][b];[b]rubberband=pitch=0.5:formant=shifted,lowpass=f=900,volume=0.6[g];[a][g]amix=inputs=2:normalize=0,"
              "aecho=0.8:0.6:90|210|380:0.35|0.25|0.16")
# Q = parlante de celular (banda media, un poco saturado); S = al oído, dentro del carro (graves cerca y un rebote cortico de cabina)
EXTRA["Q"] = "highpass=f=380,lowpass=f=3800,equalizer=f=1500:t=q:w=1.2:g=4,acrusher=bits=9:mix=0.18,volume=1.35,aecho=0.5:0.25:14:0.2"
EXTRA["S"] = "equalizer=f=160:t=q:w=1:g=5,equalizer=f=3200:t=q:w=1:g=2,aecho=0.6:0.3:22|41:0.22|0.12"
# E = nota de voz grabada en la calle (celular, banda angosta); F = la misma voz, sin aire, pegada al micrófono y con un hilo grave debajo
EXTRA["E"] = "highpass=f=330,lowpass=f=4200,equalizer=f=1800:t=q:w=1.2:g=4,acrusher=bits=9:mix=0.15,volume=1.4"
EXTRA["F"] = ("asplit[a][b];[b]rubberband=pitch=0.6:formant=shifted,lowpass=f=1200,adelay=30,volume=0.4[g];[a][g]amix=inputs=2:normalize=0,"
              "highpass=f=140,lowpass=f=5200,aecho=0.6:0.35:24|60:0.25|0.14")
# ==== 23-dic emisora_abuela ====
# C = la abuela llamando a la emisora (teléfono fijo que sale al aire por un radio de pilas: banda angosta, un poco rota);
# D = el locutor de la emisora del pueblo (cálido, rápido, radio AM); O = la voz de Esteban saliendo por el radio (mismo filtro, sin efecto de monstruo)
VOICES.update({"C": (V("ef_dora"), 0.84, 0.88), "D": (0.6 * V("em_santa") + 0.4 * V("em_alex"), 1.06, 0.96), "O": (0.8 * V("em_alex") + 0.2 * V("am_michael"), 0.95, 1.03)})
AM = "highpass=f=300,lowpass=f=3200,equalizer=f=1200:t=q:w=1.3:g=4,acrusher=bits=8:mix=0.2,volume=1.6,aecho=0.5:0.3:16:0.18"
EXTRA["C"] = "highpass=f=380,lowpass=f=2600,equalizer=f=1000:t=q:w=1.2:g=5,acrusher=bits=7:mix=0.28,tremolo=f=5:d=0.06,volume=1.8,aecho=0.5:0.3:16:0.18"
EXTRA["D"] = AM
EXTRA["O"] = AM
# ==== fin emisora_abuela ====
def chain(pitch):
    return (f"rubberband=pitch={pitch}:formant=preserved,highpass=f=55,equalizer=f=120:t=q:w=1.2:g=3,"
            "equalizer=f=2800:t=q:w=1:g=1.5,equalizer=f=7000:t=q:w=1:g=-2,"
            "acompressor=threshold=-22dB:ratio=3:attack=4:release=120:makeup=3")

# Pronunciación (Diego 26-dic: «la voz dice las palabras mal dichas»): la voz lee en español, así que las palabras en inglés y los nombres
# propios se le pasan escritos como se dicen. El subtítulo sigue mostrando la palabra bien escrita. Cada guion puede agregar más con PRON = {...}.
PRON = {"Avengers": "Avényers", "Doomsday": "Dúmsdei", "Endgame": "Éndgueim", "Iron Man": "Áiron Man", "Spider-Man": "Spáiderman",
        "Marvel": "Márvel", "Jon Favreau": "Yon Fávro", "Favreau": "Fávro", "Dune": "Diun", "Secret Wars": "Sícret Uors", "Disney": "Dísni",
        "Rotten Tomatoes": "Rótten Tomeitos", "TikTok": "Tiktok", "YouTube": "Yutub", "WhatsApp": "Guatsap", "Instagram": "Ínstagram",
        "iPhone": "Áifon", "Netflix": "Nétflix", "Hollywood": "Jólibud", "Black Friday": "Blak Fráidei", "Wi-Fi": "Uaifai", "wifi": "uaifai",
        "Google": "Gúgol", "Facebook": "Féisbuk", "Robert Downey": "Róbert Dáuni", "Downey": "Dáuni", "Chris Evans": "Cris Évans",
        "show": "chou", "online": "onláin", "selfie": "sélfi", "streaming": "estríming", "spoiler": "espóiler", "trailer": "tréiler"}
PRON.update(getattr(G, "PRON", {}))
def say(text):
    for a in sorted(PRON, key=len, reverse=True):
        text = re.sub(rf"(?<![\wáéíóúñ]){re.escape(a)}(?![\wáéíóúñ])", PRON[a], text)
    return text

SR = 44100; t = 0.35; segs = []; TL = []
for sc, v, text, pause in LINES:
    st, sp, pitch = VOICES[v]
    if len(text) < 32 and not text.startswith("¿"): sp *= 0.9      # frases cortas = más dramáticas
    sp *= getattr(G, "VEL", 1.0)                                    # VEL en el guion: todo el narrador un poco más rápido (para quedar en 20–35 s)
    NA = getattr(G, "NARRADOR", None) if v == "N" else None         # voz escogida por Diego (engine/voces.py)
    if NA: import voces; a, sr0 = voces.decir(NA, say(text), getattr(G, "VEL", 1.0), getattr(G, "CIFRAS", {}))
    else: a, sr0 = k.create(say(text), voice=st, speed=sp, lang="es-419")
    sf.write(f"/tmp/_l_{os.getpid()}.wav", a, sr0)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"/tmp/_l_{os.getpid()}.wav", "-af", voces.cadena(NA) if NA else chain(pitch) + ("," + EXTRA[v] if v in EXTRA else ""), "-ar", str(SR), "-ac", "1", f"/tmp/_l2_{os.getpid()}.wav"], check=True)
    a, _ = sf.read(f"/tmp/_l2_{os.getpid()}.wav")
    idx = np.where(np.abs(a) > 0.01)[0]; a = a[max(0, idx[0] - 400):idx[-1] + 5000]
    if getattr(G, "NIVELAR", False):      # todas las líneas al mismo volumen (voces con filtro de parlante salían muy bajitas)
        r = np.sqrt(np.mean(a[np.abs(a) > 0.02] ** 2)) + 1e-9; a = a * ((G.NIVELAR.get(v, 0.16) if isinstance(G.NIVELAR, dict) else 0.16) / r); a = np.where(np.abs(a) > 0.7, np.sign(a) * (0.7 + 0.25 * np.tanh((np.abs(a) - 0.7) / 0.25)), a)
    dd = len(a) / SR; spk = dd - 0.12
    words = text.split()
    w = [len(re.sub(r"[^\wáéíóúñü]", "", say(x), flags=re.I)) + 1.5 + (4 if re.search(r"[.?:]$", x) else (2.5 if re.search(r"[,;]$", x) else 0)) + (3 if x.endswith("...") else 0) for x in words]
    tot = sum(w); acc = t; wt = []
    for x, ww in zip(words, w):
        du = spk * ww / tot; wt.append([x, round(acc, 3), round(acc + du, 3)]); acc += du
    if NA:                                                          # las comas y los puntos se pegan al silencio real de la voz
        h = int(SR * .01); e = np.array([np.sqrt(np.mean(a[i:i + h] ** 2)) for i in range(0, len(a) - h, h)]); q = e < max(.012, np.percentile(e, 90) * .10); S_ = []; i = 0
        while i < len(q):
            j = i
            while j < len(q) and q[j]: j += 1
            if j - i >= 6 and i > 5 and j < len(q) - 12: S_.append((t + i * .01, t + j * .01))
            i = max(j, i + 1)
        fin_ = t + (len(q) - next((n_ for n_, z in enumerate(q[::-1]) if not z), 0)) * .01; an = [(0, t, t)]
        for i_, x in enumerate(words[:-1]):
            if re.search(r"[.,;:?!]$", x) and S_:
                c_ = min(S_, key=lambda z: abs(z[0] - wt[i_][2])); 
                if abs(c_[0] - wt[i_][2]) < .55 and c_[0] > an[-1][2]: an.append((i_ + 1, c_[0], c_[1]))
        an.append((len(words), fin_, fin_))
        for (i0, _, b0), (i1, a1, _) in zip(an, an[1:]):
            W_ = [w[z] - (2.5 if re.search(r"[.,;:?!]$", words[z]) else 0) for z in range(i0, i1)]; W_ = [max(1.5, z) for z in W_]; acc = b0
            for z, ww in zip(range(i0, i1), W_): du = (a1 - b0) * ww / sum(W_); wt[z] = [words[z], round(acc, 3), round(acc + du, 3)]; acc += du
    TL.append({"scene": sc, "voice": v, "start": round(t, 3), "end": round(t + dd, 3), "words": wt, "text": text})
    segs.append((t, a)); t += dd + pause
END = round(t + 0.3, 2)
out = np.zeros(int(END * SR) + SR)
for s, a in segs: i0 = int(s * SR); out[i0:i0 + len(a)] += a
out = out[:int(END * SR)]; out /= np.abs(out).max() / 0.9
sf.write(f"{OUT}/voz.wav", (out * 32767).astype(np.int16), SR, subtype="PCM_16")
# envolvente por cuadro (30 fps) para mover la boca
hop = SR // 30; n = len(out) // hop
amp = np.array([np.sqrt(np.mean(out[i * hop:(i + 1) * hop] ** 2)) for i in range(n)])
amp = np.clip(amp / (np.percentile(amp[amp > 0.01], 90) + 1e-6), 0, 1)
json.dump({"END": END, "lines": TL, "amp": [round(float(x), 3) for x in amp]}, open(f"{OUT}/timeline.json", "w"), ensure_ascii=False)
print(part, "END", END)
