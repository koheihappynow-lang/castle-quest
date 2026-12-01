#!/bin/bash
# 5匹 × おとな・あかちゃん を 3D に（1つずつ）
cd "$(dirname "$0")"
mkdir -p out/bipeds
for id in velociraptor spinosaurus iguanodon parasaurolophus fukuiraptor; do
  for k in adult baby; do
    o="out/bipeds/$id-$k.glb"
    [ -s "$o" ] && { echo "skip $o"; continue; }
    echo "=== $id-$k"
    timeout 900 node gen2.mjs "C:/Users/works/Documents/castle-quest/assets/dino/$id-$k-side.png" "$o" 100000 1024 0
  done
done
echo ALLDONE
