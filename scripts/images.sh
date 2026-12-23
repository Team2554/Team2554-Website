#!/usr/bin/env bash
# Usage: scripts/images.sh  (macOS; rebuilds the missing or stale AVIF/resized variants under public/)
set -euo pipefail
cd "$(dirname "$0")/../public"

stale() { [[ ! -f "$2" || "$1" -nt "$2" ]]; }
avif() { ! stale "$1" "$3" || sips -s format avif -s formatOptions "$2" "$1" --out "$3" >/dev/null; }
resize() { ! stale "$1" "$3" || sips --resampleWidth "$2" "${@:4}" "$1" --out "$3" >/dev/null; }

mkdir -p photos
for w in 480 960; do resize og-image.jpg $w photos/team-$w.jpg -s format jpeg -s formatOptions 60; done
for w in 480 960; do resize og-image.jpg $w photos/team-$w.avif -s format avif -s formatOptions 45; done
avif og-image.jpg 45 photos/team-1440.avif

for f in gallery/*.jpg; do
  [[ $f == *-480.jpg ]] && continue
  b=${f%.jpg}
  resize "$f" 480 "$b-480.jpg" -s format jpeg -s formatOptions 60
  avif "$f" 45 "$b-960.avif"
  resize "$f" 480 "$b-480.avif" -s format avif -s formatOptions 45
done

for f in exec_images/*.jpg; do avif "$f" 45 "${f%.jpg}.avif"; done

resize wordmark-1509.png 800 wordmark-800.avif -s format avif -s formatOptions 70
# 1484 gives an even 1484x230: sips tiles AVIFs this wide, and a tiled AVIF with an odd side renders blank
resize wordmark-1509.png 1484 wordmark-1484.avif -s format avif -s formatOptions 70
