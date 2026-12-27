#!/usr/bin/env bash
# Prepara una sesión nueva: librerías, voz (Kokoro) y fuentes.
set -e
cd "$(dirname "$0")"
pip install -q --break-system-packages -r requirements.txt
command -v ffmpeg >/dev/null || (apt-get update -qq && apt-get install -y -qq ffmpeg)
# ffmpeg necesita rubberband (tono de la voz)
ffmpeg -hide_banner -filters 2>/dev/null | grep -q rubberband || echo "AVISO: ffmpeg sin rubberband"
M="${KOKORO_DIR:-/home/claude/models}"; mkdir -p "$M"
R=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
[ -s "$M/kokoro.onnx" ] || curl -sL -o "$M/kokoro.onnx" "$R/kokoro-v1.0.onnx"
[ -s "$M/voices.bin" ]  || curl -sL -o "$M/voices.bin"  "$R/voices-v1.0.bin"
# Voz del canal (la «3» que escogió Diego): Supertonic 3 + reconocedor Whisper para comprobar cada frase (engine/voces.py)
S=https://github.com/k2-fsa/sherpa-onnx/releases/download
[ -d "$M/voces/supertonic3" ] || (mkdir -p "$M/voces" && curl -sL $S/tts-models/sherpa-onnx-supertonic-3-tts-int8-2026-05-11.tar.bz2 | tar xj -C "$M/voces" && mv "$M/voces/sherpa-onnx-supertonic-3-tts-int8-2026-05-11" "$M/voces/supertonic3")
[ -d "$M/asr/sherpa-onnx-whisper-small" ] || (mkdir -p "$M/asr" && curl -sL $S/asr-models/sherpa-onnx-whisper-small.tar.bz2 | tar xj -C "$M/asr")
# Reconocedor en español que usan engine/alinear.py y engine/oir.py
[ -d "$M/asr/es-ctc/sherpa-onnx-nemo-fast-conformer-ctc-es-1424" ] || (mkdir -p "$M/asr/es-ctc" && curl -sL $S/asr-models/sherpa-onnx-nemo-fast-conformer-ctc-es-1424.tar.bz2 | tar xj -C "$M/asr/es-ctc")
# Los dos estilos guardados (ESTILOS.md) se dibujan con Chrome manejado por Playwright
command -v google-chrome >/dev/null || python3 -m playwright install chromium || echo "AVISO: falta Chrome (o define CHROME=/ruta/al/navegador)"
# Fuentes (Montserrat para textos, Crimson Text para letra a mano)
if ! fc-list | grep -qi montserrat; then
  F=/usr/local/share/fonts/hv; mkdir -p $F; G=https://raw.githubusercontent.com/google/fonts/main/ofl
  curl -sL -o "$F/Montserrat.ttf" "$G/montserrat/Montserrat%5Bwght%5D.ttf"
  curl -sL -o "$F/CrimsonText-Italic.ttf" "$G/crimsontext/CrimsonText-Italic.ttf"
  fc-cache -f >/dev/null
fi
# Letra de niña (Gochi Hand, OFL) para cartas y dibujos en crayola (remo/src/carta.tsx)
if ! fc-list | grep -qi "gochi"; then
  F=/usr/local/share/fonts/hv; mkdir -p $F; curl -sL -o "$F/GochiHand.ttf" https://raw.githubusercontent.com/google/fonts/main/ofl/gochihand/GochiHand-Regular.ttf; fc-cache -f >/dev/null
fi
echo "Listo: librerías, voz y fuentes instaladas."
# Motor de animación Remotion (personajes Open Peeps, CC0)
if [ -f remo/package.json ]; then (cd remo && npm ci --silent --no-audit --no-fund) && echo "Remotion listo"; fi
# Motor 3D: animaciones de captura de movimiento de Ready Player Me (licencia: uso libre con avatares RPM, NO se redistribuyen → se bajan aquí, no van al repo)
if [ -d remo/public ] && [ ! -f remo/public/anims/M_Walk_001.glb ]; then
  T=$(mktemp -d); git clone -q --depth 1 https://github.com/readyplayerme/animation-library "$T/a" && mkdir -p remo/public/anims && \
  find "$T/a/masculine" -name '*.glb' -exec cp {} remo/public/anims/ \; && rm -rf "$T" && echo "animaciones 3D listas"
fi
# Sonidos grabados reales (Mixkit / CC0) para los efectos «r:» y ambientes «amb:» del guion
bash engine/get_sfx.sh || echo "AVISO: no se pudieron bajar los sonidos reales"
# Blender como módulo de Python (tomas 3D de los datos curiosos: engine/blender/*.py). Cycles en CPU; EEVEE no sirve sin GPU.
python3 -c "import bpy" 2>/dev/null || pip install --break-system-packages -q bpy || echo "AVISO: no se pudo instalar Blender (bpy)"
# Texturas reales de la Tierra para las tomas 3D (three.js, examples/textures/planets)
mkdir -p /home/claude/assets/tex && for f in earth_atmos_2048.jpg earth_lights_2048.png earth_clouds_1024.png earth_normal_2048.jpg; do
  [ -f /home/claude/assets/tex/$f ] || curl -sfL -o /home/claude/assets/tex/$f https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/$f; done
