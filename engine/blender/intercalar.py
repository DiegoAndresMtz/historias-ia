# Rellena los cuadros pares de una toma de Blender renderizada con --paso2 (solo impares), escena por escena, con interpolación de movimiento (ffmpeg minterpolate).
# Uso: python3 engine/blender/intercalar.py <slug>     (lee remo/src/data/<slug>_p1.json y remo/public/<slug>3d/fNNNN.jpg)
import json, os, sys, subprocess, tempfile, shutil, glob
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
slug = sys.argv[1]; D = f"{ROOT}/remo/public/{slug}3d"
TL = json.load(open(f"{ROOT}/remo/src/data/{slug}_p1.json")); lines = TL['lines']; NF = int(round(TL['END'] * 30))
cuts = [1] + [int(round((l['start'] - 0.4) * 30)) + 1 for l in lines[1:]] + [NF + 1]
for a, b in zip(cuts[:-1], cuts[1:]):
    odd = [f for f in range(a, b) if f % 2 == 1 and os.path.exists(f"{D}/f{f:04d}.jpg")]
    if len(odd) < 2: continue
    tmp = tempfile.mkdtemp()
    for i, f in enumerate(odd): os.symlink(f"{D}/f{f:04d}.jpg", f"{tmp}/i{i:04d}.jpg")
    subprocess.run(["ffmpeg", "-v", "error", "-nostdin", "-y", "-framerate", "15", "-i", f"{tmp}/i%04d.jpg",
                    "-vf", "minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1", "-q:v", "2", f"{tmp}/o%04d.jpg"], check=True)
    outs = sorted(glob.glob(f"{tmp}/o*.jpg"))
    # o0001 = primer impar (odd[0]); cada cuadro de salida avanza 1/30 s
    for j, o in enumerate(outs):
        f = odd[0] + j
        if f >= b: break
        if f % 2 == 0: shutil.copy(o, f"{D}/f{f:04d}.jpg")
    for f in range(a, b):                       # bordes sin pareja: copia el vecino
        if not os.path.exists(f"{D}/f{f:04d}.jpg"):
            src = f + 1 if os.path.exists(f"{D}/f{f+1:04d}.jpg") else f - 1
            if os.path.exists(f"{D}/f{src:04d}.jpg"): shutil.copy(f"{D}/f{src:04d}.jpg", f"{D}/f{f:04d}.jpg")
    shutil.rmtree(tmp)
    print("escena", a, b - 1, "listo")
missing = [f for f in range(1, NF + 1) if not os.path.exists(f"{D}/f{f:04d}.jpg")]
print("faltan", len(missing), missing[:10])
