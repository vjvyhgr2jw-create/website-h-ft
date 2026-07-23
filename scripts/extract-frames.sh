#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
VIDEO="$ROOT_DIR/hero.mp4"
FRAMES_DIR="$ROOT_DIR/frames"

echo "== ffprobe =="
ffprobe -v error -show_entries format=duration -show_entries stream=r_frame_rate,nb_frames -of default=noprint_wrappers=0 "$VIDEO"

rm -rf "$FRAMES_DIR"
mkdir -p "$FRAMES_DIR"

ffmpeg -y -i "$VIDEO" -vf "fps=24,scale=1920:-1" -q:v 3 "$FRAMES_DIR/frame_%04d.jpg"

FRAME_COUNT=$(ls "$FRAMES_DIR" | wc -l | tr -d ' ')
echo "FRAME_COUNT=$FRAME_COUNT"

rm -rf "$ROOT_DIR/public/frames"
mkdir -p "$ROOT_DIR/public/frames"
cp "$FRAMES_DIR"/*.jpg "$ROOT_DIR/public/frames/"
cp "$VIDEO" "$ROOT_DIR/public/hero.mp4"

echo "NEXT_PUBLIC_FRAME_COUNT=$FRAME_COUNT" > "$ROOT_DIR/.env.local"

echo "Done. FRAME_COUNT=$FRAME_COUNT"
