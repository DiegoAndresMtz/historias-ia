"""Comprueba, sin abrir el navegador, que cada w(línea, 'palabra', n) de una parte exista en su voz. Uso: python3 engine/revisa_palabras.py remo/src/bloques/<parte>.ts remo/src/data/<parte>_p1.json"""
import sys, re, json, unicodedata
n = lambda s: re.sub(r"[^a-z0-9]", "", "".join(c for c in unicodedata.normalize("NFD", s.lower()) if not unicodedata.combining(c))); t = open(sys.argv[1]).read(); L = json.load(open(sys.argv[2]))["lines"]; mal = 0
for m in re.finditer(r"\bw\((\d+), '([^']+)'(?:, (\d+))?\)", t):
    i, x, k = int(m[1]), m[2], int(m[3] or 0); r = [w for w in L[i]["words"] if n(w[0]) == n(x)] if i < len(L) else []
    if len(r) <= k: mal += 1; print("línea", t[:m.start()].count("\n") + 1, m[0], "→", L[i]["text"][:70] if i < len(L) else "sin línea")
print("faltan", mal)
