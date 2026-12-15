#!/bin/bash
# Build a 16:9 long-form compilation from vertical Mr Fine shorts.
# Usage: pipeline/compilation.sh out.mp4 shorts/mrfine_epA.mp4 shorts/mrfine_epB.mp4 ...
set -e; OUT=$1; shift; T=$(mktemp -d); : > $T/list.txt
for f in "$@"; do b=$(basename $f .mp4)
ffmpeg -y -v error -i $f -filter_complex "[0:v]fps=30,crop=1440:1300:0:580,split[a][b];[a]scale=240:136,boxblur=8:2,eq=brightness=-0.15,scale=1920:1080[bg];[b]scale=1196:1080:flags=lanczos[fg];[bg][fg]overlay=(W-w)/2:0,format=yuv420p,setsar=1[v]" -map "[v]" -map 0:a -c:v libx264 -preset veryfast -crf 20 -r 30 -c:a aac -ar 48000 -ac 2 -b:a 192k $T/$b.mp4
echo "file '$T/$b.mp4'" >> $T/list.txt; done
ffmpeg -y -v error -f concat -safe 0 -i $T/list.txt -c copy -movflags +faststart $OUT
# print chapters
t=0; for f in "$@"; do printf "%d:%02d %s\n" $((${t%.*}/60)) $((${t%.*}%60)) $(basename $f .mp4); d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); t=$(python3 -c "print($t+$d)"); done
