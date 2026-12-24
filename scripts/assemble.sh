#!/usr/bin/env bash
# GitHub Actions-এ ২৮টি সেগমেন্ট (নিঃশব্দ ভিডিও) কনক্যাট করে,
# একক shiuli.mp3 অডিও মাক্স করে পূর্ণ MP4 বানায়।
set -euo pipefail

# সেগমেন্টের ক্রম (bounds.json-এর সাথে মিল) — একই ক্রমে জোড়া লাগবে
SEGS="00 01 02 03 04a 04b 05 06 07 08a 08b 09 10 11 12 13a 13b 14 15 16 17 18 19 20 21 22a 22b 22c"

# ffmpeg নিশ্চিত (ubuntu runner-এ প্রাক-ইনস্টল নাও থাকতে পারে)
if ! command -v ffmpeg >/dev/null 2>&1; then
  sudo apt-get update -y && sudo apt-get install -y ffmpeg
fi

LIST="concat_list.txt"
rm -f "$LIST" segs_concat.mp4

for s in $SEGS; do
  f=$(find "segs/seg-$s" -maxdepth 1 -name '*.mp4' 2>/dev/null | head -n1)
  if [ -z "$f" ]; then
    echo "::error::MISSING segment seg-$s"
    exit 1
  fi
  echo "file '$PWD/$f'" >> "$LIST"
  echo "ok seg-$s -> $f"
done

# ভিডিও কনক্যাট (সব সেগমেন্ট একই কোডেক/রেজ/ফ্রেমরেট)
ffmpeg -f concat -safe 0 -i "$LIST" -c copy segs_concat.mp4

# একক অডিও ট্র্যাক মাক্স করে (নিখুঁত সিঙ্ক: একটিমাত্র mp3, শুরু থেকে)
if [ ! -f public/shiuli.mp3 ]; then
  echo "::error::public/shiuli.mp3 not found in repo"
  exit 1
fi
ffmpeg -y -i segs_concat.mp4 -i public/shiuli.mp3 \
  -c:v copy -c:a aac -b:a 192k -movflags +faststart -shortest \
  Shiuli_Full_Video.mp4

echo "::notice::Shiuli_Full_Video.mp4 built"
ls -lh Shiuli_Full_Video.mp4
