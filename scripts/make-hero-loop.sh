#!/usr/bin/env bash
# 千葉ページTOPの短い映像を軽くする。使い方: scripts/make-hero-loop.sh 元の動画 [開始秒]
# 出力: public/chiba/hero.webm, hero.mp4, hero.jpg（目安：8秒で合計1MB前後）
set -euo pipefail
src="$1"; start="${2:-0}"; out="public/chiba"; mkdir -p "$out"
vf="scale=1280:-2,fps=24"
ffmpeg -y -ss "$start" -t 8 -i "$src" -an -vf "$vf" -c:v libvpx-vp9 -crf 42 -b:v 0 -row-mt 1 "$out/hero.webm"
ffmpeg -y -ss "$start" -t 8 -i "$src" -an -vf "$vf" -c:v libx264 -crf 30 -preset slow -pix_fmt yuv420p -movflags +faststart "$out/hero.mp4"
ffmpeg -y -ss "$start" -i "$src" -frames:v 1 -vf "scale=1280:-2" -q:v 5 "$out/hero.jpg"
ls -la "$out"/hero.*
