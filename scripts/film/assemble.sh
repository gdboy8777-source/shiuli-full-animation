#!/usr/bin/env bash
# usage: scripts/film/assemble.sh <shardDir>   (env SHARDS = plan JSON)
set -euo pipefail
dir=$1; mkdir -p out/qa
want=$(echo "$SHARDS" | jq length)
have=$(ls "$dir"/shard-*.mp4 | wc -l)
[ "$want" = "$have" ] || { echo "expected $want shards, got $have"; exit 1; }
: > out/list.txt
for id in $(echo "$SHARDS" | jq -r '.[].id'); do
  f="$dir/shard-$id.mp4"
  exp=$(echo "$SHARDS" | jq -r ".[] | select(.id==\"$id\") | .to - .from + 1")
  got=$(ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=nb_read_packets -of csv=p=0 "$f")
  [ "$exp" = "$got" ] || { echo "shard $id: $got frames, expected $exp"; exit 1; }
  echo "file '$PWD/$f'" >> out/list.txt
done
ffmpeg -v error -f concat -safe 0 -i out/list.txt -i public/shiuli.mp3 -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -movflags +faststart out/Shiuli_Full_Video.mp4
frames=$(ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=nb_read_packets -of csv=p=0 out/Shiuli_Full_Video.mp4)
[ "$frames" = "29925" ] || { echo "total frames $frames != 29925"; exit 1; }
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,duration -show_entries format=duration,size -of compact out/Shiuli_Full_Video.mp4 | tee out/qa/probe.txt
# QA frames taken from the FINAL muxed file
for s in 2 18 120 150 238 320 430 530 555 568 615 710 780 825 880 910 923 950 985; do
  ffmpeg -v error -ss "$s" -i out/Shiuli_Full_Video.mp4 -frames:v 1 -vf scale=960:540 -q:v 3 "out/qa/t$(printf '%05d' $((s*10))).jpg"
done
