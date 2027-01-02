"""Cuadros de una historia 2D (o 3D con --gl) → video. Reanudable: un archivo por tramo. --fotos 1.2,3.4 saca solo esos cuadros en JPG.
Uso: python3 engine/titeres_render.py <lab.ts> <carpeta> <dur> [--ancho 1080] [--fps 30] [--tramo 5] [--obreros 2] [--solo a-b,…] [--audio x.m4a --salida y.mp4]"""
import argparse, base64, http.server, json, os, subprocess, sys, threading, time, multiprocessing as mp
AQ = os.path.dirname(os.path.abspath(__file__)); R = AQ + "/../remo"
FF = lambda w, fps: ["ffmpeg", "-v", "error", "-y", "-f", "image2pipe", "-framerate", str(fps), "-c:v", "mjpeg", "-i", "-", "-vf", "scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p", "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-g", str(fps * 2), "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709"]
def obrero(q, a, js, puerto):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.environ.get("CHROME", "/usr/bin/google-chrome"), args=["--no-proxy-server", "--disable-background-networking", "--disable-component-update"] + (["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] if a.gl else [])); pg = b.new_page(viewport={"width": 540, "height": 960}); pg.on("pageerror", lambda e: print("ERR", str(e)[:600], flush=True)); pg.goto(f"http://127.0.0.1:{puerto}/", wait_until="commit"); pg.wait_for_function("window.listo", timeout=int(os.environ.get("ESPERA","300000")))
        while True:
            try: i, f0, f1 = q.get(timeout=2)
            except Exception: break
            s = f"{a.carpeta}/t{i:04d}.mp4"; t0 = time.time(); ff = subprocess.Popen(FF(a.ancho, a.fps) + [s[:-4] + ".tmp.mp4"], stdin=subprocess.PIPE)
            for f in range(f0, f1): ff.stdin.write(base64.b64decode(pg.evaluate(f"cuadro({f / a.fps:.5f},.94)").split(",")[1]))
            ff.stdin.close(); assert ff.wait() == 0; os.replace(s[:-4] + ".tmp.mp4", s); print(f"{i} {f0}-{f1} {(time.time() - t0) / (f1 - f0):.2f}s/c", flush=True)
        b.close()
if __name__ == "__main__":
    P = argparse.ArgumentParser(); P.add_argument("lab"); P.add_argument("carpeta"); P.add_argument("dur", type=float); [P.add_argument("--" + k, type=t, default=d) for k, t, d in (("ancho", int, 1080), ("fps", int, 30), ("tramo", float, 5), ("obreros", int, 2), ("solo", str, ""), ("audio", str, ""), ("salida", str, ""), ("maxseg", float, 1e9))]; P.add_argument("--gl", action="store_true"); P.add_argument("--fotos", default=""); a = P.parse_args(); a.carpeta = os.path.abspath(a.carpeta); os.makedirs(a.carpeta, exist_ok=True)
    js = f"{a.carpeta}/app.js"; r = subprocess.run([R + "/node_modules/.bin/esbuild", os.path.abspath(a.lab), "--bundle", "--outfile=" + js, "--format=iife", f"--banner:js=window.ANCHO={a.ancho};"], capture_output=True, text=True, cwd=R); assert r.returncode == 0, r.stderr[-2000:]
    app = open(js, "rb").read(); fuentes = R + "/public"
    class H(http.server.BaseHTTPRequestHandler):
        def log_message(s, *x): pass
        def do_GET(s):
            if s.path == "/": d, t = b"<style>body{margin:0}</style><canvas id=c></canvas><script src=/app.js></script>", "text/html"
            elif s.path == "/app.js": d, t = app, "text/javascript"
            elif os.path.isfile(fuentes + s.path) and ".." not in s.path: d, t = open(fuentes + s.path, "rb").read(), "application/octet-stream"
            else: s.send_response(404); s.end_headers(); return
            s.send_response(200); s.send_header("Content-Type", t + ";charset=utf-8"); s.send_header("Content-Length", str(len(d))); s.end_headers(); s.wfile.write(d)
    sv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), H); threading.Thread(target=sv.serve_forever, daemon=True).start()
    if a.fotos:
        from playwright.sync_api import sync_playwright
        with sync_playwright() as p:
            b = p.chromium.launch(executable_path=os.environ.get("CHROME", "/usr/bin/google-chrome"), args=["--no-proxy-server", "--disable-background-networking"] + (["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] if a.gl else [])); pg = b.new_page(viewport={"width": 540, "height": 960}); pg.on("pageerror", lambda e: print("ERR", str(e)[:900], flush=True)); pg.on("console", lambda e: print("LOG", e.text[:6000], flush=True) if e.type in ("error", "log") else None); pg.goto(f"http://127.0.0.1:{sv.server_port}/", wait_until="commit"); pg.wait_for_function("window.listo", timeout=int(os.environ.get("ESPERA","300000")))
            for i, x in enumerate(a.fotos.split("|" if "|" in a.fotos else ",")): t0 = time.time(); open(f"{a.carpeta}/f{i:02d}.jpg", "wb").write(base64.b64decode(pg.evaluate(f"cuadro({x if x.replace('.', '', 1).isdigit() else json.dumps(x)},.92)").split(",")[1])); print(x, f"{time.time() - t0:.1f}s", flush=True)
            b.close(); sys.exit(0)
    N = round(a.dur * a.fps); T = round(a.tramo * a.fps); L = [(i, f, min(N, f + T)) for i, f in enumerate(range(0, N, T))]
    if a.solo:
        z = [tuple(map(float, x.split("-"))) for x in a.solo.split(",")]
        for i, f0, f1 in L:
            if any(f0 / a.fps < b and f1 / a.fps > c for c, b in z) and os.path.exists(f"{a.carpeta}/t{i:04d}.mp4"): os.remove(f"{a.carpeta}/t{i:04d}.mp4")
    q = mp.Queue(); F = [l for l in L if not os.path.exists(f"{a.carpeta}/t{l[0]:04d}.mp4")]; [q.put(l) for l in F]; print("faltan", len(F), "de", len(L), flush=True); W = [mp.Process(target=obrero, args=(q, a, js, sv.server_port)) for _ in range(min(a.obreros, len(F)))]; [w.start() for w in W]; [w.join() for w in W]
    F = [l for l in L if not os.path.exists(f"{a.carpeta}/t{l[0]:04d}.mp4")]; assert not F, F
    if a.salida: open(a.carpeta + "/l.txt", "w").write("".join(f"file 't{i:04d}.mp4'\n" for i, *_ in L)); subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", a.carpeta + "/l.txt"] + (["-i", a.audio, "-map", "0:v", "-map", "1:a", "-c:a", "copy"] if a.audio else []) + ["-c:v", "copy", "-movflags", "+faststart", a.salida], check=True); print("OK", a.salida)
