#!/usr/bin/env bash
set -euo pipefail

# Syncs shared branding, fonts, and images from shared/ (and the song's enhanced MP3)
# into songs/<song>/visuals/public/ as real files so Remotion serves them reliably
# without duplicating assets inside Git.

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SONG="${1:-}"

if [ -z "$SONG" ]; then
  echo "Usage: bash scripts/sync-song-assets.sh <song-slug>" >&2
  echo "Available songs:" >&2
  ls -1 "$REPO_ROOT/songs" >&2
  exit 1
fi

SONG_DIR="$REPO_ROOT/songs/$SONG"
PUBLIC_DIR="$SONG_DIR/visuals/public"

if [ ! -d "$SONG_DIR/visuals" ]; then
  echo "Error: Song visuals directory not found: $SONG_DIR/visuals" >&2
  exit 1
fi

# Remove any stale symlinks before creating real directories/files
for sub in fonts images audio; do
  if [ -L "$PUBLIC_DIR/$sub" ]; then
    rm "$PUBLIC_DIR/$sub"
  fi
done
mkdir -p "$PUBLIC_DIR/fonts" "$PUBLIC_DIR/images" "$PUBLIC_DIR/audio"

# 1. Core web-ready Bahij fonts
rm -f "$PUBLIC_DIR"/fonts/*.ttf
cp -f "$REPO_ROOT"/shared/fonts/core/*.ttf "$PUBLIC_DIR/fonts/"

# 2. Standardized white-background video corner badge + shared images
rm -f "$PUBLIC_DIR"/images/*.png "$PUBLIC_DIR"/images/*.jpg "$PUBLIC_DIR"/images/*.jpeg
cp -f "$REPO_ROOT/shared/branding/logo-badge.png" "$PUBLIC_DIR/images/logo.png"
for img in singer.png instruments.png bg_twilight.png bg_twilight_blurred.png grain.png; do
  if [ -f "$REPO_ROOT/shared/images/$img" ]; then
    cp -f "$REPO_ROOT/shared/images/$img" "$PUBLIC_DIR/images/$img"
  fi
done

# 2b. Optional song-specific thumbnail base artwork
THUMB_SRC="$(find "$SONG_DIR/thumbnail" -maxdepth 1 -type f \( -name 'base_artwork.jpg' -o -name 'base_artwork.jpeg' -o -name 'base_artwork.png' \) | sort | head -n 1 || true)"
if [ -n "$THUMB_SRC" ]; then
  cp -f "$THUMB_SRC" "$PUBLIC_DIR/images/thumbnail_bg.jpg"
fi

# 3. Song's enhanced MP3 (first match in songs/<song>/audio/enhanced/*.mp3)
MP3_SOURCE="$(find "$SONG_DIR/audio/enhanced" -maxdepth 1 -type f -name '*.mp3' | sort | head -n 1 || true)"
if [ -n "$MP3_SOURCE" ]; then
  rm -f "$PUBLIC_DIR/audio/song.mp3"
  cp -f "$MP3_SOURCE" "$PUBLIC_DIR/audio/song.mp3"
else
  echo "Warning: No enhanced MP3 found in $SONG_DIR/audio/enhanced/" >&2
fi

echo "Synced shared assets and audio into songs/$SONG/visuals/public/"
