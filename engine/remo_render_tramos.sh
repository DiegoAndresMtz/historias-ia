#!/usr/bin/env bash
# Render por tramos para las historias 3D de cabezas redondas (si se corta, vuelve a correrlo: retoma lo que falta).
# Uso: engine/remo_render_tramos.sh <slug> <parte> <salida.mp4> [cuadros por tramo]
set -e
ID="$(echo $1 | tr '_' '-')-p$2"; O=$(realpath -m "$3"); K=${4:-110}; R=$(cd "$(dirname "$0")/.." && pwd); T=$R/stories/$1/build/tramos_p$2; mkdir -p "$T" "$(dirname "$O")"
N=$(python3 -c "import json,math;print(math.ceil(json.load(open('$R/remo/src/data/$1_p$2.json'))['END']*30))"); cd "$R/remo"; : > "$T/lista.txt"
CH=$(command -v google-chrome || command -v chromium || true)
for ((a=0;a<N;a+=K)); do b=$((a+K-1)); [ $b -ge $N ] && b=$((N-1)); f="$T/$(printf %05d $a).mp4"; echo "file '$f'" >> "$T/lista.txt"; [ -s "$f" ] && continue
  npx remotion render src/index.ts "$ID" "$T/tmp.mp4" --frames=$a-$b --muted ${CH:+--browser-executable=$CH} --gl=swangle --concurrency=1 --codec=h264 --crf=19 --x264-preset=veryfast --image-format=jpeg --jpeg-quality=95 --timeout=300000 --log=error; mv "$T/tmp.mp4" "$f"; echo "tramo $a-$b listo $(date +%T)"; done
# une, pasa a rango y matriz de color estándar (bt709) y baja el peso para GitHub y Buffer
ffmpeg -v error -y -f concat -safe 0 -i "$T/lista.txt" -i "public/$1_p$2.m4a" -map 0:v -map 1:a -vf "scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p,setparams=colorspace=bt709:color_primaries=bt709:color_trc=bt709" -c:v libx264 -preset medium -crf 19 -maxrate 11M -bufsize 20M -c:a copy -shortest -movflags +faststart "$O"; ls -la "$O"
