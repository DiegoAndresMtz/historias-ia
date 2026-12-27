#!/usr/bin/env bash
# Render reanudable por tramos de 60 cuadros con candado: lanza DOS a la vez (uno adelante, otro atras), uno por núcleo.
# Si se mueren: borra las carpetas c_* de build/tramos_pN y vuelve a lanzarlos. No mezclar con remo_render_tramos.sh (usa otro tamaño).
# obrero.sh <slug> <parte> <adelante|atras> : renderiza tramos que falten, con candado por tramo
ID="$(echo $1 | tr '_' '-')-p$2"; R="$(cd "$(dirname "$0")/.." && pwd)"; T=$R/stories/$1/build/tramos_p$2; mkdir -p $T; K=60
N=$(python3 -c "import json,math;print(math.ceil(json.load(open('$R/remo/src/data/$1_p$2.json'))['END']*30))"); cd $R/remo; CH=$(command -v google-chrome)
L=$(seq 0 $K $((N-1))); [ "$3" = atras ] && L=$(echo "$L" | tac)
for a in $L; do f=$T/$(printf %05d $a).mp4; [ -s $f ] && continue; mkdir $T/c_$a 2>/dev/null || continue; b=$((a+K-1)); [ $b -ge $N ] && b=$((N-1)); t0=$(date +%s)
  npx remotion render src/index.ts "$ID" "$T/tmp_$a.mp4" --frames=$a-$b --muted --browser-executable=$CH --gl=swangle --concurrency=1 --codec=h264 --crf=19 --x264-preset=veryfast --image-format=jpeg --jpeg-quality=95 --timeout=300000 --log=error && mv $T/tmp_$a.mp4 $f; rmdir $T/c_$a; echo "$a-$b $(( $(date +%s)-t0 ))s"; done; echo fin
