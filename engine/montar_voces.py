"""Junta varias tomas de ElevenLabs en la pista de una parte, con sus pausas, y saca los tiempos de cada palabra.
Uso: python3 engine/montar_voces.py stories/<parte>
Lee guion.txt («PERSONAJE: texto») y pausas.json: {"audios": "../creeme_audio/build", "voz": {"YO": "yo1", …}, "nivel": {"24": 1.5}, "inicio": .12, "fin": 3, "<línea>": pausa antes de esa línea}.
Una línea sin pausa propia conserva la pausa natural de la toma si la anterior es de la misma voz. Las tomas largas llegan sin tiempos y se alinean con alinear.py."""
import json, os, re, subprocess, sys, unicodedata, numpy as np, soundfile as sf
D = os.path.abspath(sys.argv[1]); C = json.load(open(D + "/pausas.json")); A = os.path.normpath(D + "/" + C["audios"]) + "/"; R = os.path.dirname(os.path.dirname(D)); SR = 44100; slug = os.path.basename(D)
J = json.load(open(A + "voces.json")); n = lambda s: re.sub(r"[^a-z0-9]", "", "".join(c for c in unicodedata.normalize("NFD", s.lower()) if not unicodedata.combining(c)))
L = [l.strip().split(": ", 1) for l in open(D + "/guion.txt") if ": " in l]; V = {}; W = {}; VL = C.get("voz_linea", {}); L = [(q, t, VL.get(str(i), C["voz"].get(q))) for i, (q, t) in enumerate(L)]   # "voz_linea": {"6": "brunoN"} cambia la toma de una sola línea
for k in sorted(set(k for _, _, k in L)):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", A + k + ".mp3", "-ac", "1", "-ar", str(SR), A + k + ".wav"], check=True); x = sf.read(A + k + ".wav")[0]; V[k] = x * .13 / np.sqrt(np.mean(x[np.abs(x) > .02] ** 2)); d = len(x) / SR
    m = min(J["media"], key=lambda m: abs(m["duration_secs"] - d)); P = []; dentro = False
    if "words" in m:
        for w in m["words"]:
            t = w["text"].strip()
            if t.startswith("["): dentro = True
            if not dentro and t: P.append([t, w["start"], w["end"]])
            if t.endswith("]"): dentro = False
    else:
        a = A + "al_" + k; os.makedirs(a + "/v", exist_ok=True); open(a + "/guion.txt", "w").write("\n".join(t for q, t, k_ in L if k_ == k)); subprocess.run(["cp", A + k + ".mp3", a + "/v/v.mp3"], check=True)
        r = subprocess.run([sys.executable, R + "/engine/alinear.py", a, "v/v.mp3"], capture_output=True, text=True); assert r.returncode == 0, r.stderr[-800:]; print(k, r.stdout.split("\n")[0]); P = [w for l in json.load(open(a + "/v/timeline.json"))["lines"] for w in l["words"]]
    j = 0                                                               # palabras que el alineador dejó pegadas en el mismo instante: se reparten por largo y pausas
    while j < len(P):
        z = j
        while z + 1 < len(P) and P[z + 1][1] - P[j][1] < .03: z += 1
        if z > j:
            a_ = P[j][1]; b_ = P[z + 1][1] if z + 1 < len(P) else max(P[z][2], a_ + .4 * (z - j + 1)); q_ = [len(n(w[0])) + 1.5 + (5 if w[0][-1] in '.:?!' else 2 if w[0][-1] == ',' else 0) for w in P[j:z + 1]]; c_ = a_
            for w, h_ in zip(P[j:z + 1], q_): w[1] = round(c_, 3); d_ = (b_ - a_) * h_ / sum(q_); w[2] = round(c_ + d_ * (len(n(w[0])) + 1.2) / h_, 3); c_ += d_
        j = z + 1
    W[k] = P
i = {}
for k in W:                                                             # dónde empieza esta parte dentro de la toma
    p = [n(x) for q, t, k_ in L if k_ == k for x in t.split()][:6]; z = [n(x[0]) for x in W[k]]; i[k] = next(j for j in range(len(z)) if z[j:j + len(p)] == p)
LN = []
for q, tx, k in L:
    ws = []
    for p in tx.split(): w = W[k][i[k]]; assert n(w[0]) == n(p), (q, p, w); ws.append([p, w[1], w[2]]); i[k] += 1
    LN.append(dict(v=q, k=k, w=ws, text=tx))
env = {k: np.array([np.sqrt(np.mean(x[a:a + 220] ** 2)) for a in range(0, len(x), 220)]) for k, x in V.items()}
def borde(k, t, d):                                                     # corre el corte hasta el silencio más cercano
    e = env[k]; a = int(t * SR / 220); r = range(a, min(len(e), a + int(d * SR / 220))) if d > 0 else range(a, max(0, a + int(d * SR / 220)), -1)
    for j in r:
        if e[j] < .006: return j * 220 / SR
    return t + d
out = np.zeros(int(260 * SR)); t = C["inicio"]; TL = []; j = 0; niv = C.get("nivel", {})
while j < len(LN):
    z = j
    while z + 1 < len(LN) and LN[z + 1]["k"] == LN[j]["k"] and str(z + 1) not in C: z += 1
    q = LN[j]["k"]; a = LN[j]["w"][0][1]; b = LN[z]["w"][-1][2]; pa = max(0, borde(q, a, -.18) - .02); pb = borde(q, b - .02, .35) + .05; x = V[q][int(pa * SR):int(pb * SR)].copy(); k = 300; x[:k] *= np.linspace(0, 1, k); x[-k * 3:] *= np.linspace(1, 0, k * 3)
    s = int(t * SR); out[s:s + len(x)] += x; of = t - pa
    for l in LN[j:z + 1]: ws = [[p, round(c + of, 3), round(d + of, 3)] for p, c, d in l["w"]]; TL.append(dict(scene=f"l{len(TL):02d}", voice=C.get("alias", {}).get(l["v"], l["v"]), start=ws[0][1], end=ws[-1][2], words=ws, text=l["text"]))
    t += len(x) / SR + C.get(str(z + 1), .30); j = z + 1
END = round(TL[-1]["end"] + C["fin"], 2); out = out[:int(END * SR)]; hp = SR // 30
for c, l in enumerate(TL):                                              # cada línea al mismo nivel (o al que pida pausas.json), con techo suave
    p_, q_ = int((l["start"] - .05) * SR), int((l["end"] + .08) * SR); y = out[max(0, p_):q_]; r = np.sqrt(np.mean(y[np.abs(y) > .015] ** 2)); g = np.clip(.125 / r, .7, 1.9) * niv.get(str(c), 1); e = np.ones(len(y)) * g; f = min(len(y) // 3, int(.05 * SR)); e[:f] = np.linspace(1, g, f); e[-f:] = np.linspace(g, 1, f); y = y * e; out[max(0, p_):q_] = np.where(np.abs(y) > .55, np.sign(y) * (.55 + .4 * np.tanh((np.abs(y) - .55) / .4)), y)
am = np.array([np.sqrt(np.mean(out[i_ * hp:(i_ + 1) * hp] ** 2)) for i_ in range(len(out) // hp)]); am = np.clip(am / np.percentile(am[am > .01], 90), 0, 1)
T = dict(END=END, lines=TL, amp=[round(float(v_), 3) for v_ in am]); os.makedirs(D + "/build/p1", exist_ok=True); json.dump(T, open(D + "/build/p1/timeline.json", "w"), ensure_ascii=False); json.dump(T, open(f"{R}/remo/src/data/{slug}_p1.json", "w"), ensure_ascii=False); sf.write(D + "/build/p1/voz.wav", out, SR)
for c, l in enumerate(TL): print(f"{c:02d} {l['voice'][:5]:5s} " + " ".join(f"{w[0]}@{w[1]:.2f}" for w in l["words"]) + f" |{l['end']:.2f}")
print("END", END)
