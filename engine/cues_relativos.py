"""Pasa los CUES "@segundo" de un guion a "+segundos desde el inicio de su escena", usando la línea de tiempo actual.
Así se puede reescribir el texto del guion sin que los sonidos queden corridos. Uso: python3 engine/cues_relativos.py <slug>"""
import json, re, sys
slug = sys.argv[1]
tl = json.load(open(f"remo/src/data/{slug}_p1.json"))
start = {l["scene"]: l["start"] for l in tl["lines"]}
p = f"stories/{slug}/guion.py"; src = open(p).read()
m = re.search(r'^CUES = \{.*?^\}\n', src, re.S | re.M)
block = m.group(0); out = []; sc = None
for line in block.split("\n"):
    k = re.match(r'\s*"([a-z]+\d+)":', line)
    if k: sc = k.group(1)
    def rel(mm):
        v = float(mm.group(1)) - start[sc]; return f'"+{max(0, v):.2f}"'
    if sc in start: line = re.sub(r'"@([0-9.]+)"', rel, line)
    out.append(line)
open(p, "w").write(src[:m.start()] + "\n".join(out) + src[m.end():])
print("listo", slug, len(re.findall(r'"\+', "\n".join(out))), "cues relativos")
