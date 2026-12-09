#!/bin/bash
# usage: chunk.sh START END
cd /downloads/iot3/remotion_iot
mkdir -p /downloads/iot3/frames
npx remotion render src/index.ts Main /downloads/iot3/frames --sequence --image-format=png \
  --frames=$1-$2 --concurrency=1 --log=error >/dev/null 2>&1
echo "$2" > /downloads/iot3/progress.txt
ls /downloads/iot3/frames | wc -l
