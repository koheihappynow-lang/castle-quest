#!/bin/bash
# 無料GPUの 上限が もどるのを まって、1じかん ごとに つづきを つくる（できた ものは とばす）。さいだい 4日
cd "$(dirname "$0")"
for i in $(seq 1 96); do
  echo "--- try $i $(date '+%m/%d %H:%M')"
  bash run-bipeds.sh 2>&1 | grep -E "===|saved|ERR|skip"
  n=$(ls out/bipeds/*.glb 2>/dev/null | wc -l)
  echo "have $n/10"
  [ "$n" -ge 10 ] && { echo FINISHED; exit 0; }
  sleep 3600
done
