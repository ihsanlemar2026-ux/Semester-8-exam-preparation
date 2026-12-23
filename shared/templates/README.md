# Adding a New Hakim Jan Faryadi Song

Each song lives in its own folder under `songs/<song-slug>/` (lowercase kebab-case, e.g., `songs/my-new-song/`).

## Recommended Folder Layout

```text
songs/<song-slug>/
├── audio/
│   ├── raw/                  # Original unedited recording
│   └── enhanced/             # Cleaned & mastered audio (.mp3 tracked, .wav gitignored)
├── lyrics/                   # Raw transcript + timed subtitles (.json, .lrc, .srt, .vtt)
├── thumbnail/                # YouTube thumbnail image & prompt notes
├── exports/                  # Rendered videos (gitignored)
└── visuals/                  # Remotion project for this song
    ├── package.json
    ├── remotion.config.ts
    ├── tsconfig.json
    ├── src/
    └── public/                 # Populated automatically by scripts/sync-song-assets.sh (gitignored)
        ├── audio/song.mp3      # Copied from audio/enhanced/*.mp3
        ├── fonts/              # Copied from shared/fonts/core/
        └── images/             # Copied from shared/branding/logo-badge.png & shared/images/
```

## Quick Start Checklist

1. Duplicate `songs/ka-jahan-rapasi-ghwari/visuals/` into `songs/<song-slug>/visuals/` (excluding `node_modules/` and `public/`).
2. Drop raw audio into `songs/<song-slug>/audio/raw/` and enhanced MP3 into `songs/<song-slug>/audio/enhanced/`.
3. Update the `sync` script inside `songs/<song-slug>/visuals/package.json` to use `<song-slug>`, then run `bash scripts/sync-song-assets.sh <song-slug>` to populate `visuals/public/`.
4. Update `visuals/src/data/lyrics.json`, `visuals/src/data/audioEnvelope.json`, the song title in `LyricStage.tsx`, and the Composition `id` in `Root.tsx`.
5. Keep the logo badge (`images/logo.png` ← `shared/branding/logo-badge.png`) at **`top: 38`, `right: 52`, `width: 232`, `height: 158`** for identical branding across all songs.
6. Run `npm install && npm run typecheck` inside `songs/<song-slug>/visuals/`, then render locally or via GitHub Actions (`.github/workflows/render-video.yml`) by entering your `song` folder slug and `composition_id`.
