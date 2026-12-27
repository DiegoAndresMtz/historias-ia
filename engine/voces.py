"""Voces del narrador que Diego escogió de las muestras del 27-dic (la voz 3). Todas gratis y sin conexión.
En el guion: NARRADOR = "3"  (el número es el de los videos de muestra). Cada frase se genera hasta que un reconocedor de voz la entiende palabra por palabra.
Supertonic 3 (modelo OpenRAIL-M, uso comercial permitido) · Kokoro (Apache 2.0) · Piper es_MX-claude (Apache 2.0)."""
import os, re, glob, json, unicodedata, numpy as np
import scipy.signal as ss, sherpa_onnx as so
M = os.environ.get("KOKORO_DIR", "/home/claude/models"); D = f"{M}/voces/supertonic3"; A = f"{M}/asr/sherpa-onnx-whisper-small"
# número: (motor, mezcla de estilos, velocidad, realce de graves en dB). Supertonic: 0-4 mujeres F1-F5, 5-9 hombres M1-M5
VOCES = {"2": ("super", {6: 1}, 1.12, 2), "3": ("super", {5: 1}, 1.15, 0), "4": ("super", {1: 1}, 1.06, 0), "5": ("super", {5: .6, 6: .4}, 1.14, 2), "6": ("super", {5: .5, 1: .5}, 1.12, 0), "7": ("super", {5: .5, 7: .5}, 1.10, 0),
         "8": ("super", {9: 1}, 1.12, 1.5), "9": ("kokoro", {"em_alex": .6, "am_fenrir": .4}, 1.10, 0), "10": ("piper", {}, 1.12, 0), "11": ("kokoro", {"ef_dora": .7, "af_bella": .3}, 1.10, 0)}
_c = {}
def cadena(n): g = VOCES[n][3]; return "highpass=f=70," + (f"equalizer=f=120:t=q:w=1:g={g}," if g else "") + "equalizer=f=3400:t=q:w=1:g=2.5,acompressor=threshold=-20dB:ratio=3:attack=4:release=90:makeup=3"
def _super(mz):
    k = "s" + json.dumps(mz)
    if k not in _c:
        b = open(D + "/voice.bin", "rb").read(); f = np.frombuffer(b[48:], np.float32); X = f[:128000].reshape(10, 50, 256); Y = f[128000:].reshape(10, 8, 16); p = f"/tmp/voz_{os.getpid()}.bin"
        open(p, "wb").write(b[:48] + np.stack([sum(q * X[i] for i, q in mz.items())] * 10).astype("f").tobytes() + np.stack([sum(q * Y[i] for i, q in mz.items())] * 10).astype("f").tobytes())
        s = so.OfflineTtsSupertonicModelConfig(duration_predictor=D + "/duration_predictor.int8.onnx", text_encoder=D + "/text_encoder.int8.onnx", vector_estimator=D + "/vector_estimator.int8.onnx", vocoder=D + "/vocoder.int8.onnx", tts_json=D + "/tts.json", unicode_indexer=D + "/unicode_indexer.bin", voice_style=p)
        _c[k] = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=s, num_threads=2)))
    return _c[k]
def _piper(x, sp):
    import onnxruntime as ort, phonemizer; from kokoro_onnx.tokenizer import Tokenizer
    d = glob.glob(f"{M}/voces/piper-es_MX-claude-high/*.onnx")[0]
    if "p" not in _c: Tokenizer(); _c["p"] = (ort.InferenceSession(d), json.load(open(d + ".json")))
    S, c = _c["p"]; ids = [1]
    for ch in unicodedata.normalize("NFD", phonemizer.phonemize(x, "es-419", preserve_punctuation=True, with_stress=True).strip()): ids += [0] + c["phoneme_id_map"].get(ch, []) if ch in c["phoneme_id_map"] else []
    ids += [0, 2]; return S.run(None, {"input": np.array([ids], np.int64), "input_lengths": np.array([len(ids)], np.int64), "scales": np.array([.667, 1 / sp, .8], np.float32)})[0].squeeze(), c["audio"]["sample_rate"]
def _gen(n, x, vel):
    mo, mz, sp, _ = VOCES[n]; sp *= vel
    if mo == "super": T = _super(mz); g = so.GenerationConfig(); g.sid = 0; g.num_steps = 16; g.speed = sp; g.extra = {"lang": "es"}; return np.array(T.generate(x, g).samples, "f"), T.sample_rate
    if mo == "piper": return _piper(x, sp)
    from kokoro_onnx import Kokoro; K = _c.setdefault("k", None) or Kokoro(f"{M}/kokoro.onnx", f"{M}/voices.bin"); _c["k"] = K; return K.create(x, voice=sum(q * K.get_voice_style(i) for i, q in mz.items()), speed=sp, lang="es-419")
def oir(a, sr):                                                          # lo que entiende un oyente automático
    if "a" not in _c: _c["a"] = so.OfflineRecognizer.from_whisper(encoder=A + "/small-encoder.int8.onnx", decoder=A + "/small-decoder.int8.onnx", tokens=A + "/small-tokens.txt", language="es", task="transcribe", num_threads=2) if os.path.exists(A + "/small-tokens.txt") else None
    if _c["a"] is None: return None
    b = ss.resample_poly(np.asarray(a, "f"), 16000, sr).astype("f"); s = _c["a"].create_stream(); s.accept_waveform(16000, np.concatenate([np.zeros(3200, "f"), b, np.zeros(8000, "f")])); _c["a"].decode_stream(s); return s.result.text.strip()
def _n(s, num): 
    for a, b in num.items(): s = s.replace(a, b)
    s = re.sub("porque", "por que", s.lower().translate(str.maketrans("áéíóúñü", "aeiounu"))); s = re.sub(r"\bestr", "str", s); return re.sub(r"[^a-z]", "", s)
def decir(n, x, vel=1.0, num={}, tomas=12):
    """num = {'1518': 'mil quinientos dieciocho'}: cifras que el reconocedor escribe con números."""
    prim = None
    for k in range(tomas):
        a, sr = _gen(n, x, vel); y = oir(a, sr); prim = prim or (a, sr, y)
        if y is None or _n(y, num) == _n(x, num): print(f"  toma {k + 1}: {x}"); return a, sr
        if VOCES[n][0] == "kokoro": break
    print(f"  OJO (se entendió otra cosa en {k + 1} tomas): {x} → {prim[2]}"); return prim[0], prim[1]
