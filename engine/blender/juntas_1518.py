"""Las juntas entre adoquines quedan negras porque los vértices del suelo están debajo de las piedras: se les presta la luz de las piedras vecinas. Uso: python3 juntas_1518.py calle"""
import sys, os, json, numpy as np
from scipy.spatial import cKDTree
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../remo/public/sets3d/"); n = sys.argv[1]; J = json.load(open(R + n + ".json")); b = bytearray(open(R + n + ".bin", "rb").read())
g = next(g for g in J["grupos"] if g["n"] == "base"); f = lambda p, k: np.frombuffer(b, np.float32, p[1], p[0]).reshape(-1, k); P = f(g["pos"], 3); N = f(g["nor"], 3); suelo = (P[:, 1] < .045) & (N[:, 1] > .8)
for c in J["capas"]:
    L = f(g["luz"][c], 3); lum = L.mean(1); osc = suelo & (lum < np.median(lum[suelo]) * .55); cl = suelo & ~osc; T = cKDTree(P[cl]); d, i = T.query(P[osc], k=10); L[osc] = np.maximum(L[osc], L[cl][i].mean(1) * .42); print(c, "vértices arreglados", int(osc.sum()))
open(R + n + ".bin", "wb").write(b)
