#!/bin/bash
# Render a vertical Short from a slice of the timeline: short.sh COMPOSITION START_FRAME END_FRAME
# COMPOSITION is S1, S2 or S3 (see src/Root.tsx).
# Output: $OUT/<COMPOSITION>_<START>.mp4
set -e
APP="$(cd "$(dirname "$0")/.." && pwd)"
OUT="${OUT:-$PWD/out}"
mkdir -p "$OUT"
cd "$APP"
npx remotion render src/index.ts "$1" "$OUT/$1_$2.mp4" \
  --frames="$2-$3" --concurrency=1 --crf=20 --gl=swiftshader --log=error
echo "done $1 $2-$3 -> $OUT/$1_$2.mp4"
