#!/bin/bash
# 毎朝のキューを gen3.mjs で順に作る。上限エラーで止める
cd "$(dirname "$0")"
Q="spinosaurus-baby iguanodon-baby parasaurolophus-adult parasaurolophus-baby fukuiraptor-adult fukuiraptor-baby triceratops-adult triceratops-baby stegosaurus-adult stegosaurus-baby brachiosaurus-adult brachiosaurus-baby ankylosaurus-adult ankylosaurus-baby pteranodon-adult pteranodon-baby"
for n in $Q; do
  seed=0; [ "$n" = triceratops-baby ] && seed=7   # seed 0 は 足が 5本に なった（2026-12-13）
  src="C:/Users/works/Documents/castle-quest/assets/dino/$n-side.png"
  [ -f out/$n.glb ] && continue
  [ -f "$src" ] || { echo "NOIMG $n"; continue; }
  for try in 1 2 3; do
    o=$(timeout 590 node gen3.mjs "$src" out/$n.glb 100000 1024 $seed 2>&1 | grep -v -i bearer | tail -3)
    echo "== $n try$try: $(echo "$o" | tail -1 | cut -c1-250)"
    [ -f out/$n.glb ] && break
    if echo "$o" | grep -qiE "quota|runs limit|maximum allowed"; then echo STOP_QUOTA; exit 0; fi
    sleep 600
  done
done
echo ALLDONE
