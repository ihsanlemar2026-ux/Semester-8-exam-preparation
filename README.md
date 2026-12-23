# Hakim Jan Faryadi (HJF) Songs

Workspace for restoring old Hakim Jan Faryadi songs, creating Remotion background visuals, and editing lyric subtitles.

## Structure

- `audio/raw/` — Original unedited song recordings
- `audio/enhanced/` — Cleaned, noise-reduced, and mastered audio outputs
- `lyrics/` — Lyric transcripts and timed subtitle files (`.srt`, `.vtt`, `.lrc`, `.ass`)
- `visuals/` — Remotion project and background visual compositions
- `exports/` — Final rendered videos (ignored by git)

## Previous Files

All previous Semester 8 exam preparation files (including files that were untracked on `main`) are preserved on the `backup-semester-8-exam-prep` branch.

## Next Steps

- Initialize Remotion inside `visuals/` (e.g. `npx create-video@latest`)
- Install `ffmpeg` (if needed for audio cleanup/enhancement and video muxing)
- Drop raw songs into `audio/raw/` and lyric subtitle files into `lyrics/`
