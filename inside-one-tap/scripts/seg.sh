#!/bin/bash
# usage: seg.sh START END
cd /downloads/iot4/remotion_iot
npx remotion render src/index.ts Main /downloads/iot4/segs/seg_$1.mp4 --frames=$1-$2 --concurrency=1 --crf=20 --gl=swiftshader --log=error >/dev/null 2>&1
echo "$2" > /downloads/iot4/progress.txt
ls /downloads/iot4/segs | wc -l
