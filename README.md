# Hakim Jan Faryadi (HJF) Songs Studio

Dedicated workspace for restoring classic Hakim Jan Faryadi songs, designing synchronized Pashto lyric videos with **Remotion**, and preparing YouTube releases (audio masters, thumbnails, and metadata).

## Repository Structure

```text
.
├── .github/workflows/
│   └── render-video.yml        # Parallel Remotion render workflow (works for any song)
├── shared/                     # Common reusable assets for ALL songs
│   ├── branding/
│   │   ├── logo-badge.png      # Standardized 464×316 (@2x) white-bg corner badge (232×158 in 1080p)
│   │   ├── logo-white-bg.png   # Flat 1200×800 pure white-bg master (thumbnails/posters)
│   │   ├── logo-white-bg-square.png # 1024×1024 square white-bg master (YouTube profile/avatar)
│   │   ├── logo-transparent.png # Original transparent source logo
│   │   └── LOGO_SPEC.md        # Exact dimensions, placement & brand palette
│   ├── fonts/
│   │   ├── core/               # Curated web-ready Bahij fonts used by Remotion
│   │   └── library/            # Full 73-font Bahij + NASTALI archive
│   ├── images/
│   │   ├── singer.png          # HJF cutout portrait (1254×1254 RGBA)
│   │   ├── instruments.png     # Harmonium + Tabla cutout (1261×557 RGBA)
│   │   ├── instruments-source.png # Original uncropped instrument photo
│   │   ├── bg_twilight.png     # 1920×1080 twilight mountain backdrop
│   │   ├── bg_twilight_blurred.png # Pre-blurred backdrop for fast rendering
│   │   └── grain.png           # Tileable film grain texture
│   └── templates/
│       └── README.md           # Guide for adding a new song
└── songs/                      # Dedicated folder for EACH song
    └── ka-jahan-rapasi-ghwari/
        ├── audio/
        │   ├── raw/            # Original unedited recording
        │   └── enhanced/       # Cleaned & mastered audio (.mp3 tracked, .wav gitignored)
        ├── lyrics/             # Raw lyric.txt + timed subtitles (.json, .lrc, .srt, .vtt)
        ├── thumbnail/          # YouTube thumbnail concepts & prompt
        ├── exports/            # Final rendered videos (gitignored)
        └── visuals/            # Remotion lyric-video project
```

## Shared Assets & Logo Standard

Every song pulls its shared assets from `shared/` (and its own enhanced MP3 from `audio/enhanced/`) into `visuals/public/` via `scripts/sync-song-assets.sh` — **zero duplicate binaries stored in Git**, and 100% compatible with Remotion's asset server and GitHub Actions. Updating a file in `shared/` automatically updates every song on its next sync/render.

- **Sync a song's assets:** `bash scripts/sync-song-assets.sh <song-slug>` (also runs automatically inside `npm run studio` and `npm run render:*`)
- **Standard Video Logo:** `shared/branding/logo-badge.png` rendered at `top: 38px`, `right: 52px`, `232 × 158 px` (static, pure `#FFFFFF` background with subtle `#C48A30` hairline border).
- See [LOGO_SPEC.md](shared/branding/LOGO_SPEC.md) for full details.

## Adding a New Song

See [shared/templates/README.md](shared/templates/README.md) for the step-by-step checklist.

## Rendering Videos

### Local preview / render
```bash
cd songs/ka-jahan-rapasi-ghwari/visuals
npm run studio
npm run render:preview1m
```

### Parallel GitHub Actions render (720p / 1080p)
Run the **Render HJF Song Video** workflow from GitHub Actions and provide:
- `song`: folder slug under `songs/` (default: `ka-jahan-rapasi-ghwari`)
- `composition_id`: Remotion composition ID (default: `KaJahanRapasiGhwari`)
- `quality`: `1080p` or `720p`
