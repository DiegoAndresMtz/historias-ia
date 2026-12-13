#!/usr/bin/env bash
# Descarga los sonidos grabados (Mixkit = licencia gratis para usar en videos; cc0_ = dominio público) desde el repo público
# GFXER/sfx-library, solo los archivos de la lista, y los deja en $SFX_REAL (por defecto /home/claude/assets/sfx_real) como WAV mono 24 kHz.
# No se suben al repo: la licencia de Mixkit no permite redistribuir los sonidos sueltos (sí usarlos dentro de los videos).
# Uso en el guion: CUES ("palabra", "r:<nombre>", ganancia) y MUSIC ("escena", "amb:<nombre>+<nombre>").
set -e
OUT=${SFX_REAL:-/home/claude/assets/sfx_real}; mkdir -p "$OUT"
LIST="ambience/mixkit__horror-ambience-2482 ambience/mixkit__creepy-tomb-ambience-2500 ambience/mixkit__night-crickets-near-the-swamp-1782
ambience/mixkit__summer-night-crickets-loop-1789 ambience/mixkit__monsters-scream-1958 ambience/mixkit__intense-rain-in-a-calm-night-1252
ambience/mixkit__thunder-rumble-and-light-rain-2401 impacts/mixkit__deep-heartbeat-impact-498 impacts/mixkit__cinematic-heartbeat-ambience-497
impacts/mixkit__horror-impact-773 impacts/mixkit__scary-slam-3130 impacts/mixkit__terrifying-creature-breath-2234 impacts/mixkit__hard-horror-hit-drum-565
impacts/mixkit__soft-horror-hit-drum-564 impacts/mixkit__deep-dark-horror-drum-557 impacts/mixkit__cinematic-horror-trailer-long-sweep-561
impacts/mixkit__terror-sweep-of-darkness-2630 impacts/mixkit__knocking-sub-bass-2300 impacts/mixkit__cinematic-orchestra-horror-chaos-640
impacts/mixkit__cinematic-suspense-ambience-2510 impacts/cc0_impact-wood-light risers/mixkit__horror-synth-tension-648 risers/mixkit__dark-cinematic-room-tone-3081
stingers/mixkit__horror-movie-transition-2906 whooshes_swells/mixkit__ghostly-whoosh-passing-2623 whooshes_swells/mixkit__cinematic-suspense-swell-786
sub_drops/mixkit__human-single-heart-beat-490 sub_drops/mixkit__suspense-mystery-bass-685 glitch/mixkit__monster-glitch-growl-1024
glitch/mixkit__horror-radio-signal-transmission-2564 paper_foley/mixkit__light-switch-sound-2579 impacts/mixkit__car-door-close-3129"
# + catálogo por contenido (engine/sonidos.py): "clave ruta" → $OUT/<clave>.wav
CAT=$(python3 "$(dirname "$0")/sonidos.py" --list)
src() { case "$1" in *.mp3) echo "skills/sfx-library/sounds/$1";; *) echo "skills/sfx-library/sounds/$1.flac";; esac; }
need=0; for x in $LIST; do b=$(basename $x); b=${b#mixkit__}; [ -f "$OUT/$b.wav" ] || need=1; done
while read k p; do [ -f "$OUT/$k.wav" ] || need=1; done <<< "$CAT"
[ $need = 0 ] && { echo "sonidos reales ya están en $OUT"; exit 0; }
T=$(mktemp -d); git clone -q --depth 1 --filter=blob:none --no-checkout https://github.com/GFXER/sfx-library "$T/s"
P=""; for x in $LIST; do P="$P $(src $x)"; done
while read k p; do P="$P $(src "$p")"; done <<< "$CAT"
git -C "$T/s" checkout HEAD -- $P
for x in $LIST; do b=$(basename $x); b=${b#mixkit__}; ffmpeg -nostdin -v error -y -i "$T/s/$(src $x)" -ar 24000 -ac 1 "$OUT/$b.wav"; done
# el catálogo nuevo se guarda a 44,1 kHz (ambientes y golpes con brillo; el motor mezcla a 44,1 kHz)
while read k p; do ffmpeg -nostdin -v error -y -i "$T/s/$(src "$p")" -ar 44100 -ac 1 "$OUT/$k.wav"; done <<< "$CAT"
rm -rf "$T"; echo "sonidos reales listos en $OUT ($(ls "$OUT" | wc -l))"
