#!/bin/bash
# Render a frame range as a PNG sequence (for resuming a long render): chunk.sh START_FRAME END_FRAME
# Output: $OUT/frames/*.png, and the last finished frame in $OUT/progress.txt
set -e
APP="$(cd "$(dirname "$0")/.." && pwd)"
OUT="${OUT:-$PWD/out}"
mkdir -p "$OUT/frames"
cd "$APP"
npx remotion render src/index.ts Main "$OUT/frames" --sequence --image-format=png \
  --frames="$1-$2" --concurrency=1 --log=error
echo "$2" > "$OUT/progress.txt"
ls "$OUT/frames" | wc -l
