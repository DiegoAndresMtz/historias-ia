"""Voz de la parte 2: acelera la toma de Fernando 1,10× (para no pasar de 3 minutos), la alinea, mete las pausas y pega al final la voz de ella."""
import json, os, subprocess, sys, numpy as np, soundfile as sf
D = os.path.dirname(os.path.abspath(__file__)); R = D + "/../.."; B = D + "/build/p1/"; sys.path.insert(0, R + "/engine"); from pausas import pausas
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", B + "voz_eleven.mp3", "-af", "rubberband=tempo=1.10:transients=smooth:formant=preserved", "-ar", "44100", B + "voz_rapida.wav"], check=True)
A = D + "/build/al"; os.makedirs(A + "/v", exist_ok=True); open(A + "/guion.txt", "w").write(open(D + "/guion.txt").read().rsplit("«No te muevas»", 1)[0]); os.replace(B + "voz_rapida.wav", A + "/v/voz_rapida.wav"); [os.remove(B + f) for f in ("orig_voz.wav", "orig_timeline.json") if os.path.exists(B + f)]; print(subprocess.run([sys.executable, R + "/engine/alinear.py", A, "v/voz_rapida.wav"], capture_output=True, text=True).stdout[:300]); [os.replace(A + "/v/" + f, B + f) for f in ("voz.wav", "timeline.json")]
T = pausas(D, {3: .15, 5: .30, 10: .20, 14: .15, 15: .35, 18: .25, 22: .10, 23: .30, 28: .25, 31: .35, 32: .75, 34: .30, 38: .55, 40: .25, 44: .35, 45: .20, 47: .20, 49: .35}, .55)
v, sr = sf.read(B + "voz.wav"); subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", D + "/build/ella1.mp3", "-ac", "1", "-ar", str(sr), B + "ella.wav"], check=True); e = sf.read(B + "ella.wav")[0]; e = e[int(.10 * sr):]; e = e * (.10 / np.sqrt(np.mean(e[np.abs(e) > .01] ** 2)))
t0 = len(v) / sr; o = np.concatenate([v, np.clip(e, -.9, .9), np.zeros(int(1.55 * sr))]); sf.write(B + "voz.wav", o, sr); ws = [["«No", .06, .22], ["te", .30, .40], ["muevas».", .54, 1.35]]
T["lines"].append(dict(scene="s13", start=round(t0 + .06, 3), end=round(t0 + 1.35, 3), words=[[w, round(t0 + a, 3), round(t0 + b, 3)] for w, a, b in ws], text="«No te muevas».")); T["END"] = round(len(o) / sr, 2)
hp = sr // 30; am = np.array([np.sqrt(np.mean(o[i * hp:(i + 1) * hp] ** 2)) for i in range(len(o) // hp)]); T["amp"] = [round(float(x), 3) for x in np.clip(am / np.percentile(am[am > .01], 90), 0, 1)]
for f in (B + "timeline.json", R + "/remo/src/data/nadie_se_mueve_2_p1.json"): json.dump(T, open(f, "w"), ensure_ascii=False)
print("END", T["END"]); [print(i, l["start"], l["end"], l["text"][:46]) for i, l in enumerate(T["lines"])]
