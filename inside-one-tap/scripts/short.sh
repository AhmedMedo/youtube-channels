#!/bin/bash
# usage: short.sh ID START END
cd /downloads/iot4/remotion_iot
npx remotion render src/index.ts $1 /downloads/iot4/segs/$1_$2.mp4 --frames=$2-$3 --concurrency=1 --crf=20 --gl=swiftshader --log=error >/dev/null 2>&1
echo done $1 $2 $3
