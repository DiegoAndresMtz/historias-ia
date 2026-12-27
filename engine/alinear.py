"""Alinea una narración ya grabada (por ejemplo de ElevenLabs) con su guion, palabra por palabra.
Uso: python3 engine/alinear.py stories/<slug> build/p1/voz_eleven.mp3   → build/p1/voz.wav + build/p1/timeline.json (mismo formato que engine/tts.py)
El guion (guion.txt) va una frase por línea; línea vacía = cambio de escena. Modelo: NeMo fast-conformer CTC español (sherpa-onnx)."""
import sys, re, json, os, subprocess, difflib, numpy as np, soundfile as sf, sherpa_onnx as so
D = sys.argv[1].rstrip("/"); F = f"{D}/{sys.argv[2]}"; O = os.path.dirname(F); M = "/home/claude/models/asr/es-ctc/sherpa-onnx-nemo-fast-conformer-ctc-es-1424"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", F, "-ac", "1", "-ar", "44100", f"{O}/voz.wav"], check=True); subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", F, "-ac", "1", "-ar", "16000", "/tmp/_al.wav"], check=True)
a, sr = sf.read("/tmp/_al.wav", dtype="float32"); R = so.OfflineRecognizer.from_nemo_ctc(model=M + "/model.onnx", tokens=M + "/tokens.txt", num_threads=2)
h = 160; e = np.array([np.sqrt(np.mean(a[i:i + h] ** 2)) for i in range(0, len(a) - h, h)]); pal = []; t = 0.0; T = len(a) / sr
while t < T - .3:
    f = min(T, t + 18)
    if f < T: k = np.arange(int((t + 10) * 100), min(len(e), int((t + 18) * 100))); s = np.convolve(e, np.ones(25) / 25, "same")[k]; f = (k[np.argmin(s)]) / 100
    st = R.create_stream(); st.accept_waveform(sr, np.concatenate([a[int(t * sr):int(f * sr)], np.zeros(4800, "f")])); R.decode_stream(st); r = st.result
    for tk, ts in zip(r.tokens, r.timestamps):
        if tk.startswith(("▁", " ")) or not pal: pal.append([tk.lstrip("▁ "), t + ts, t + ts])
        else: pal[-1][0] += tk; pal[-1][2] = t + ts
    t = f
n = lambda s: re.sub(r"[^a-z0-9]", "", s.lower().translate(str.maketrans("áéíóúñü", "aeiounu")))
L = []; esc = 1; W = []
for l in open(f"{D}/guion.txt").read().split("\n"):
    if not l.strip(): esc += 1; continue
    L.append((f"s{esc:02d}", l.strip())); W += [(len(L) - 1, w) for w in l.split()]
A = [n(w) for _, w in W]; Bp = [n(p[0]) for p in pal]; ini = [None] * len(A)
sm = difflib.SequenceMatcher(None, A, Bp, False)
for tg, i, j, k, l in sm.get_opcodes():
    if tg == "equal":
        for q in range(j - i): ini[i + q] = pal[k + q][1]
    elif tg == "replace":
        for q in range(j - i): ini[i + q] = pal[min(l - 1, k + int(q * (l - k) / (j - i)))][1]
print("palabras", len(A), "iguales", sum(b.size for b in sm.get_matching_blocks()), "distintas", [(" ".join(A[i:j]), " ".join(Bp[k:l])) for tg, i, j, k, l in sm.get_opcodes() if tg != "equal"])
for i in range(len(ini)):
    if ini[i] is None: p = next((ini[q] for q in range(i - 1, -1, -1) if ini[q] is not None), 0); s = next((ini[q] for q in range(i + 1, len(ini)) if ini[q] is not None), T); ini[i] = p + (s - p) / 2
habla = lambda x: e[min(len(e) - 1, int(x * 100))] > .012
def fin(i):                                                              # la palabra termina donde empieza la otra o donde empieza el silencio
    s = ini[i + 1] if i + 1 < len(ini) else T - .05; x = max(ini[i] + .10, min(s, ini[i] + .08 + .055 * len(A[i])))
    while x < s - .02 and habla(x): x += .01
    return min(x, s)
TL = [{"scene": sc, "voice": "N", "start": 0, "end": 0, "words": [], "text": tx} for sc, tx in L]
for i, (li, w) in enumerate(W): TL[li]["words"].append([w, round(ini[i], 3), round(fin(i), 3)])
for l in TL: l["start"], l["end"] = l["words"][0][1], l["words"][-1][2]
v = sf.read(f"{O}/voz.wav")[0]; hp = 44100 // 30; am = np.array([np.sqrt(np.mean(v[i * hp:(i + 1) * hp] ** 2)) for i in range(len(v) // hp)]); am = np.clip(am / np.percentile(am[am > .01], 90), 0, 1)
json.dump({"END": round(T, 2), "lines": TL, "amp": [round(float(x), 3) for x in am]}, open(f"{O}/timeline.json", "w"), ensure_ascii=False)
for i, l in enumerate(TL): print(f"L{i:02d} {l['scene']} {l['start']:.2f}-{l['end']:.2f}", " ".join(f"{w[0]}@{w[1]:.2f}" for w in l["words"]))
