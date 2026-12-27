"""Revisa la mezcla: voz frente al fondo por tramos y qué entiende el reconocedor. Uso: python3 engine/oir.py stories/<slug>"""
import sys, json, re, subprocess, unicodedata, difflib, soundfile as sf, numpy as np
from scipy.signal import butter, sosfiltfilt
d = sys.argv[1]; b = d + "/build/p1/"; v, sr = sf.read(b + "voz.wav"); m = sf.read(b + "mix.wav")[0]; n = min(len(v), len(m)); v, m = v[:n], m[:n]; s = butter(4, [250, 4000], "band", fs=sr, output="sos"); k = np.dot(m, v) / np.dot(v, v); fo = m - k * v; H = int(.1 * sr); M = n // H; r = lambda x: np.sqrt(np.mean(x[:M * H].reshape(M, H) ** 2, 1)) + 1e-6; rv, rb = r(sosfiltfilt(s, v * k)), r(sosfiltfilt(s, fo)); ok = rv > np.percentile(rv, 95) * .3; D = 20 * np.log10(rv / rb); o = []
for a in range(0, M, 80):
    q = ok[a:a + 80]
    if q.any(): o.append(f"{a // 10}s {np.median(D[a:a + 80][q]):.0f}/{np.percentile(D[a:a + 80][q], 10):.0f}")
print("dB voz-fondo mediana/peor:", " ".join(o))
import sherpa_onnx as so; A = "/home/claude/models/asr/es-ctc/sherpa-onnx-nemo-fast-conformer-ctc-es-1424"; subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", b + "mix.wav", "-ar", "16000", "-ac", "1", "/tmp/_oir.wav"], check=True); x, q = sf.read("/tmp/_oir.wav", dtype="float32"); R = so.OfflineRecognizer.from_nemo_ctc(model=A + "/model.onnx", tokens=A + "/tokens.txt", num_threads=2); T = json.load(open(b + "timeline.json"))["lines"]; nm = lambda z: re.sub(r"[^a-z0-9ñ ]", "", "".join(c for c in unicodedata.normalize("NFD", z.lower()) if not unicodedata.combining(c)))
g = [T[i:i + 4] for i in range(0, len(T), 4)]; tot = mal = 0
for h in g:
    S = R.create_stream(); S.accept_waveform(q, x[max(0, int((h[0]["start"] - .15) * q)):int((h[-1]["end"] + .2) * q)]); R.decode_stream(S); a = nm(" ".join(l["text"] for l in h)).split(); c = nm(S.result.text).split(); e = [(" ".join(a[i:j]), " ".join(c[p:w])) for t, i, j, p, w in difflib.SequenceMatcher(None, a, c, False).get_opcodes() if t != "equal"]; tot += len(a); mal += sum(len(z[0].split()) for z in e); print(f"{h[0]['start']:.0f}s", e) if e else None
print("palabras", tot, "distintas", mal)
