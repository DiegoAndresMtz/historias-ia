"""Mete silencios entre frases de una narración ya alineada (para que respiren el suspenso y los efectos).
Uso desde python: pausas("stories/<slug>", {línea: segundos}, cola) → build/p1/voz.wav y timeline.json nuevos (parte de *_orig)."""
import json, os, sys, shutil, numpy as np, soundfile as sf
def pausas(d, P, cola=2.0):
    b = f"{d}/build/p1/"
    for f in ("voz.wav", "timeline.json"):
        if not os.path.exists(b + "orig_" + f): shutil.copy(b + f, b + "orig_" + f)
    v, sr = sf.read(b + "orig_voz.wav"); T = json.load(open(b + "orig_timeline.json")); L = T["lines"]; e = np.convolve(np.abs(v), np.ones(int(.02 * sr)) / int(.02 * sr), "same"); out = []; p = 0; off = 0.0; cor = []
    for i, l in enumerate(L):
        for w in l["words"]: w[1] = round(w[1] + off, 3); w[2] = round(w[2] + off, 3)
        l["start"] = l["words"][0][1]; l["end"] = l["words"][-1][2]
        if i in P and i + 1 < len(L): a, z = int((l["end"] - off - .03) * sr), int(L[i + 1]["words"][0][1] * sr); q = a + int(np.argmin(e[a:z])) if z > a + 10 else z; x = v[p:q].copy(); k = min(len(x), int(.012 * sr)); x[-k:] *= np.linspace(1, 0, k); out += [x, np.zeros(int(P[i] * sr))]; p = q; off += P[i]
    x = v[p:].copy(); k = int(.02 * sr); x[-k:] *= np.linspace(1, 0, k); out += [x, np.zeros(int(cola * sr))]; o = np.concatenate(out); sf.write(b + "voz.wav", o, sr); hp = sr // 30; am = np.array([np.sqrt(np.mean(o[i * hp:(i + 1) * hp] ** 2)) for i in range(len(o) // hp)]); am = np.clip(am / np.percentile(am[am > .01], 90), 0, 1)
    T["END"] = round(len(o) / sr, 2); T["amp"] = [round(float(x), 3) for x in am]; json.dump(T, open(b + "timeline.json", "w"), ensure_ascii=False); return T
