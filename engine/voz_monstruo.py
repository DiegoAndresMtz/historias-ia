"""Voz del Contador nuevo: la toma de siempre más lenta y grave, con una octava abajo, un susurro pegado a la voz y un eco corto. python3 engine/voz_monstruo.py <entrada.wav> <salida.wav> [K]"""
import sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfiltfilt
def monstruo(x, sr, K=.80):
    lento = lambda x, q: np.interp(np.arange(0, len(x) - 1, q), np.arange(len(x)), x); g = lento(x, K); h = lento(x, K / 2); M = 1024; o = np.zeros(len(g) + 4 * M); w = np.hanning(2 * M)
    for i in range(0, len(g) - M, M): j = max(0, min(len(h) - 2 * M, 2 * i)); o[i:i + 2 * M] += h[j:j + 2 * M] * w
    o = o[:len(g)]; env = np.convolve(np.abs(g), np.ones(700) / 700, "same"); r = np.random.default_rng(3).normal(0, 1, len(g)); r = sosfiltfilt(butter(2, [1500, 6500], "band", fs=sr, output="sos"), r) * env * 2.2
    m = g + .42 * o + .34 * r; d = int(.021 * sr); m[d:] += .22 * g[:-d]; m = np.tanh(m / np.abs(m).max() * 1.6); return m * .8 / np.abs(m).max()
if __name__ == "__main__": x, sr = sf.read(sys.argv[1]); x = x if x.ndim == 1 else x.mean(1); sf.write(sys.argv[2], monstruo(x.astype(float), sr, float(sys.argv[3]) if len(sys.argv) > 3 else .8), sr)
