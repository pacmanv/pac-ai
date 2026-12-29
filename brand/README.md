# PacOS brand

`pacos/` holds the two supplied logo images. They are the source for everything the site uses:

| File | Made from it |
| --- | --- |
| `pacos/pacos-wordmark.webp` | `src/assets/brand/pacos-unlit-*` (the lettering cut out, lights off), `pacos-lime-*` (only the lit parts) and `pacos-shadow`; also `public/og-image.png` |
| Logo build clip approved by Pac on 2026-12-29 (kept outside the repo, 13 MB) | `src/assets/brand/pacos-build.webm` and `.mp4`: background removed, colour in the top two thirds, transparency in the bottom third |
| `pacos/pacos-p-mark.jpeg` | `src/assets/brand/mark.webp` (the single P mark, cut out, for the header); the favicons and the iPhone icon |

The cut-outs were traced by hand along the lettering's edges and enlarged 2x with ESRGAN. Nothing was redrawn.
Colours and usage rules are in `DESIGN.md`.

---

# Retired: Pac AI logo

Everything below belongs to the previous identity and is kept for reference only.

A frosted-glass tile holding a bold **P** with a lime AI spark in its bowl, plus the
"Pac **AI**" wordmark (Inter Bold + Instrument Serif Italic, the site's typefaces, converted
to outlines so no fonts are needed).

| File | Use |
| --- | --- |
| `pac-ai-mark.svg` | The glass tile on its own: avatars, app icon, social profile |
| `pac-ai-logo-dark.svg` | Tile + wordmark for dark backgrounds |
| `pac-ai-logo-light.svg` | Tile + wordmark for light backgrounds |
| `favicon.svg` | Simplified tile (no blur effects) that stays crisp at 16 px |
| `pac-ai-logo.html` | Live glassmorphism version: real frosted glass over a drifting backdrop |
| `png/` | Ready-made PNGs: mark 512/1024, lockups, favicons 32/48, iPhone icon 180, social share image 1200×630 |

## Colours

| | Hex |
| --- | --- |
| Background | `#050608` |
| Ink | `#eeede8` |
| Lime (accent, the spark and "AI") | `#c8ff3d` |
| Violet | `#8b6cff` |
| Teal | `#22c3b5` |
| Violet for "AI" on light backgrounds | `#5b44d6` |

## Notes

- Leave clear space around the logo of at least half the tile's width.
- Below about 32 px, use `favicon.svg` rather than the glass mark.
- The live HTML version supports `?state=hover`, `?t=2` (freeze animations at 2 s) and
  `?reduced=1` (solid fallback). Visitors who turn off transparency or motion get a solid
  tile with no animation.
