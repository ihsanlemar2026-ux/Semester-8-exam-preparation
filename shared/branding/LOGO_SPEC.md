# Hakim Jan Faryadi (HJF) — Official Logo Standard

All songs in this repository share the same standardized logo files from `shared/branding/` so the branding looks **identical in size, sharpness, padding, and alignment** across every video and YouTube upload.

## Files in `shared/branding/`

| File | Dimensions | Mode | Purpose |
| :--- | :--- | :--- | :--- |
| `logo-badge.png` | `464 × 316 px` (`@2x` Retina) | RGBA | **Primary Remotion video corner badge.** Pure `#FFFFFF` rounded card (`16 px` visual radius) with subtle antique-gold hairline border (`#C48A30`). Rendered at **`232 × 158 px`** in 1080p video. |
| `logo-white-bg.png` | `1200 × 800 px` | RGB (`#FFFFFF`) | **Flat white-background master.** Zero border or shadow — ideal for YouTube thumbnails, posters, flyers, and video editors. |
| `logo-white-bg-square.png` | `1024 × 1024 px` | RGB (`#FFFFFF`) | **Square white-background master.** Ideal for YouTube channel profile picture, avatar, or social media icons. |
| `logo-transparent.png` | `1536 × 1024 px` | RGBA | **Original transparent source artwork.** Keep untouched for future exports. |

## Standard Placement in Remotion (1920 × 1080)

Every song composition should place `logo-badge.png` at the exact same position and size:

- **Corner:** Top-right
- **Position:** `top: 38px`, `right: 52px`
- **Rendered Size:** `width: 232px`, `height: 158px` (exact `0.5×` of the `464 × 316` Retina asset)
- **Motion:** Completely **static** (no breathing, scaling, or pulsing)
- **Shadow (CSS wrapper):**
  ```css
  box-shadow: 0 12px 34px rgba(0, 0, 0, 0.42), 0 0 22px rgba(196, 138, 48, 0.14);
  border-radius: 16px;
  ```

## Brand Palette

- Deep Midnight Navy: `#04111E` / `#061828`
- Antique Gold: `#C48A30`
- Bright Gold: `#E8BA67`
- Soft Gold: `#FFE6AD`
- Ivory Text: `#F7F2E7`
- Pure White (Logo Backing): `#FFFFFF`
