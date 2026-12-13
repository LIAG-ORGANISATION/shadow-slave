#!/usr/bin/env bash
# Run from the repository root with the approved portrait PNG directory.
set -euo pipefail
input=${1:?Usage: render.sh PNG_DIRECTORY [Sunny Nephis Cassie Effie Kai]}
shift
if (( $# == 0 )); then set -- Sunny Nephis Cassie Effie Kai; fi
work=$(mktemp -d)
trap 'rm -f "$work"/{atmosphere,still.webp,loop.mp4}; rmdir "$work"' EXIT
g++ -std=c++17 -O3 -ffast-math scripts/portraits/atmosphere.cpp -o "$work/atmosphere"
for name in "$@"; do
  case "$name" in Sunny|Nephis|Cassie|Effie|Kai) ;; *) exit 1 ;; esac
  source_png="$input/$name.png"
  # Preserve the taller original for Nephis. Both streams use the same framing.
  size=896x1120
  if [[ $name == Nephis ]]; then size=896x1226; fi
  ffmpeg -y -loglevel error -i "$source_png" -quality 93 "$work/still.webp"
  ffmpeg -loglevel error -i "$source_png" -vf "scale=$size:flags=lanczos" -f rawvideo -pix_fmt rgb24 - |
    "$work/atmosphere" "$name" "${size#*x}" |
    ffmpeg -nostdin -loglevel error -y -f rawvideo -pixel_format rgb24 -video_size "$size" -framerate 24 -i - \
      -vf 'scale=out_color_matrix=bt709,format=yuv420p' -c:v libx264 -threads 3 -crf 17 -preset fast -g 84 \
      -colorspace bt709 -color_trc bt709 -color_primaries bt709 -movflags +faststart "$work/loop.mp4"
  mv "$work/still.webp" "docs/media/tableau-$name.webp"
  mv "$work/loop.mp4" "docs/media/tableau-$name.mp4"
  ls -lh docs/media/tableau-"$name".*
done
