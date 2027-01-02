"""Línea de tiempo provisional de una parte que aún no tiene voz grabada, al ritmo real de la voz de Fernando (unos 15 caracteres por segundo).
Uso: python3 engine/tiempos_sin_voz.py stories/<parte>
Lee guion.txt y pausas.json ({"inicio": .1, "fin": 2, "ritmo": 15, "<línea>": pausa antes de esa línea}). Cuando lleguen las voces, montar_voces.py usa las MISMAS pausas y escribe el mismo archivo: las tomas van pegadas a las palabras y se acomodan solas."""
import json, math, os, re, sys
D = os.path.abspath(sys.argv[1]); C = json.load(open(D + "/pausas.json")); R = os.path.dirname(os.path.dirname(D)); slug = os.path.basename(D); rit = C.get("ritmo", 15.0)
L = [l.strip().split(": ", 1) for l in open(D + "/guion.txt") if ": " in l]; t = C.get("inicio", .1); TL = []
for i, (q, tx) in enumerate(L):
    if i: t += C.get(str(i), .42)
    ws = []; rr = C.get("ritmos", {}).get(str(i), rit)
    for p in tx.split():
        d = (len(re.sub(r"\W", "", p)) + 1.0) / rit * 1.0 * rit / rr; d = max(d, .13); ws.append([p, round(t, 3), round(t + d * .96, 3)]); t += d
        if p[-1] in ".:?!…": t += .27
        elif p[-1] in ",;": t += .13
    t = ws[-1][2]; TL.append(dict(scene=f"l{i:02d}", voice=q, start=ws[0][1], end=ws[-1][2], words=ws, text=tx))
END = round(TL[-1]["end"] + C.get("fin", 2), 2); am = [0.0] * int(END * 30 + 2)
for l in TL:
    for w in l["words"]:
        for f in range(int(w[1] * 30), int(w[2] * 30) + 1): am[f] = round(.75 + .25 * math.sin(f * 2.1), 3)
T = dict(END=END, lines=TL, amp=am); os.makedirs(D + "/build/p1", exist_ok=True)
for f in (D + "/build/p1/timeline.json", f"{R}/remo/src/data/{slug}_p1.json"): json.dump(T, open(f, "w"), ensure_ascii=False)
for c, l in enumerate(TL): print(f"{c:02d} {l['start']:6.2f}-{l['end']:6.2f} {l['voice'][:5]:5s} {l['text'][:70]}")
print("END", END)
