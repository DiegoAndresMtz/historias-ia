"""Junta las tres voces de ElevenLabs (Fernando = YO y GAEL, Isaak = NICO, Graciela = VERA) en una sola pista con sus pausas, y saca los tiempos de cada palabra.
Uso: python3 stories/nunca_me_des_la_mano/montar_voz.py  (lee build/voces.json, que es la respuesta de creative_get_flow_run_status)"""
import json, os, re, subprocess, unicodedata, numpy as np, soundfile as sf
D = os.path.dirname(os.path.abspath(__file__)); B = D + "/build/"; R = D + "/../../"; SR = 44100
J = json.load(open(B + "voces.json")); url = {g["generation_id"]: g["fallback_download_url"] for g in J["generation_links"]}; Q = {"Fernando": "YO", "Isaak": "NICO", "Graciela": "VERA"}; V = {}; W = {}
for m in J["media"]:
    k = next(v for q, v in Q.items() if q in m["voice"]["name"]); f = B + {"YO": "yo", "NICO": "nico", "VERA": "vera"}[k] + ".mp3"
    if not os.path.exists(f): subprocess.run(["curl", "-sS", "--fail", "-o", f, url[m["generation_id"]]], check=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f, "-ac", "1", "-ar", str(SR), f[:-3] + "wav"], check=True); x = sf.read(f[:-3] + "wav")[0]; r = np.sqrt(np.mean(x[np.abs(x) > .02] ** 2)); V[k] = x * .13 / r
    if "words" not in m:                                                # las tomas largas vienen sin tiempos: se alinean con engine/alinear.py (build/al)
        W[k] = [w for l in json.load(open(B + "al/a/timeline.json"))["lines"] for w in l["words"]]; continue
    P = []; dentro = False                                              # quita las indicaciones entre corchetes
    for w in m["words"]:
        t = w["text"].strip()
        if t.startswith("["): dentro = True
        if not dentro and t: P.append([t, w["start"], w["end"]])
        if t.endswith("]"): dentro = False
    W[k] = P
n = lambda s: re.sub(r"[^a-z0-9]", "", "".join(c for c in unicodedata.normalize("NFD", s.lower()) if not unicodedata.combining(c)))
L = [l.strip().split(": ", 1) for l in open(D + "/guion.txt") if ": " in l]; i = {k: 0 for k in V}; LN = []; FU = lambda q: "YO" if q == "GAEL" else q
for q, tx in L:
    ws = []
    for p in tx.split():
        f = FU(q); w = W[f][i[f]]; assert n(w[0]) == n(p), (q, p, w); ws.append([p, w[1], w[2]]); i[f] += 1
    LN.append(dict(v=q, w=ws, text=tx))
# pausa ANTES de cada línea que no va pegada a la anterior (segundos). Las demás conservan la pausa natural de la toma.
PAUSA = json.load(open(D + "/pausas.json")); env = {k: np.array([np.sqrt(np.mean(x[a:a + 220] ** 2)) for a in range(0, len(x), 220)]) for k, x in V.items()}
def borde(k, t, d):                                                     # corre el corte hasta el silencio más cercano
    e = env[k]; a = int(t * SR / 220); r = range(a, min(len(e), a + int(d * SR / 220))) if d > 0 else range(a, max(0, a + int(d * SR / 220)), -1)
    for j in r:
        if e[j] < .006: return j * 220 / SR
    return t + d
out = np.zeros(int(260 * SR)); t = PAUSA["inicio"]; TL = []; j = 0
while j < len(LN):
    z = j                                                               # bloque de líneas seguidas de la misma voz sin pausa propia
    while z + 1 < len(LN) and LN[z + 1]["v"] == LN[j]["v"] and str(z + 1) not in PAUSA: z += 1
    q = FU(LN[j]["v"]); a = LN[j]["w"][0][1]; b = LN[z]["w"][-1][2]; pa = max(0, borde(q, a, -.18) - .02); pb = borde(q, b - .02, .35) + .05; x = V[q][int(pa * SR):int(pb * SR)].copy(); k = 300; x[:k] *= np.linspace(0, 1, k); x[-k * 3:] *= np.linspace(1, 0, k * 3)
    s = int(t * SR); out[s:s + len(x)] += x; of = t - pa
    for l in LN[j:z + 1]: ws = [[p, round(c + of, 3), round(d + of, 3)] for p, c, d in l["w"]]; TL.append(dict(scene=f"l{len(TL):02d}", voice=l["v"], start=ws[0][1], end=ws[-1][2], words=ws, text=l["text"]))
    t += len(x) / SR + PAUSA.get(str(z + 1), .30); j = z + 1
END = round(TL[-1]["end"] + PAUSA["fin"], 2); out = out[:int(END * SR)]; hp = SR // 30; am = np.array([np.sqrt(np.mean(out[i_ * hp:(i_ + 1) * hp] ** 2)) for i_ in range(len(out) // hp)]); am = np.clip(am / np.percentile(am[am > .01], 90), 0, 1)
for a_, b_, g_ in ((TL[17]["start"], TL[17]["end"], 1.45), (TL[24]["words"][2][1], TL[24]["end"], 1.7)):   # los susurros de Nico, un poco más arriba
    p_, q_ = int((a_ - .06) * SR), int((b_ + .10) * SR); e_ = np.ones(q_ - p_) * g_; r_ = int(.05 * SR); e_[:r_] = np.linspace(1, g_, r_); e_[-r_:] = np.linspace(g_, 1, r_); y_ = out[p_:q_] * e_; out[p_:q_] = np.where(np.abs(y_) > .55, np.sign(y_) * (.55 + .4 * np.tanh((np.abs(y_) - .55) / .4)), y_)
T = dict(END=END, lines=TL, amp=[round(float(v_), 3) for v_ in am]); json.dump(T, open(B + "p1/timeline.json", "w"), ensure_ascii=False); json.dump(T, open(R + "remo/src/data/nunca_me_des_la_mano_p1.json", "w"), ensure_ascii=False); sf.write(B + "p1/voz.wav", out, SR)
for c, l in enumerate(TL): print(f"{c:02d} {l['voice'][:4]:4s} {l['start']:7.2f} {l['end']:7.2f}  {l['text'][:90]}")
print("END", END)
