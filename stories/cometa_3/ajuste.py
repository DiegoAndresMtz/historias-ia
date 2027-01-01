"""Cambio del final pedido por Diego el 1-ene-2027: Leo ya no mira a Darío en el último segundo; Darío se mata.
Calla la línea 15 («Lo miré en el último segundo. Quedó colgando…») en la voz y en los subtítulos, sin mover el resto de los tiempos.
Uso (después de montar_voces.py): python3 stories/cometa_3/ajuste.py"""
import json, os, soundfile as sf, numpy as np
A = os.path.dirname(os.path.abspath(__file__)); R = A + "/../.."
for p in (A + "/build/p1/timeline.json", R + "/remo/src/data/cometa_3_p1.json"):
    d = json.load(open(p)); l = d["lines"][15]; a, b = l["start"], l["end"]
    if l["words"]: l["words"] = []; l["text"] = ""; json.dump(d, open(p, "w"), ensure_ascii=False)
v, sr = sf.read(A + "/build/p1/voz.wav"); i, j = int((a - .09) * sr), int((b + .25) * sr); v[i:j] = 0; k = int(.02 * sr); v[i - k:i] *= np.linspace(1, 0, k); sf.write(A + "/build/p1/voz.wav", v, sr)
hp = sr // 30; d["amp"][int((a - .09) * 30):int((b + .25) * 30)] = [0] * (int((b + .25) * 30) - int((a - .09) * 30))
json.dump(d, open(R + "/remo/src/data/cometa_3_p1.json", "w"), ensure_ascii=False); json.dump(d, open(A + "/build/p1/timeline.json", "w"), ensure_ascii=False); print("línea 15 en silencio", a, b)
