#!/bin/bash
# TRELLIS.2 の GLB（10万面）を iPad 向けに かるく する：約3万面・テクスチャ1024・webp
# 使い方: bash shrink.sh 入力.glb 出力.glb
set -e
cd "$(dirname "$0")"
T=$(mktemp -d)
npx --no-install gltf-transform weld "$1" "$T/w.glb"
npx --no-install gltf-transform simplify "$T/w.glb" "$T/s.glb" --ratio 0.32 --error 0.001
npx --no-install gltf-transform resize "$T/s.glb" "$T/r.glb" --width 1024 --height 1024
npx --no-install gltf-transform webp "$T/r.glb" "$2"
rm -rf "$T"
ls -la "$2"
