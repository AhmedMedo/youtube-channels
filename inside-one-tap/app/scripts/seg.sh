#!/bin/bash
# Render part of the long video: seg.sh START_FRAME END_FRAME
# Output: $OUT/seg_<START>.mp4   (OUT defaults to ./out in the directory you call it from)
set -e
APP="$(cd "$(dirname "$0")/.." && pwd)"
OUT="${OUT:-$PWD/out}"
mkdir -p "$OUT"
cd "$APP"
npx remotion render src/index.ts Main "$OUT/seg_$1.mp4" \
  --frames="$1-$2" --concurrency=1 --crf=20 --gl=swiftshader --log=error
echo "$2" > "$OUT/progress.txt"
echo "done $1-$2 -> $OUT/seg_$1.mp4"
