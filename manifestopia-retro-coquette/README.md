# Manifestopia — Retro Coquette / Vintage Stationery

Asset collection v1.0.0, designed for Manifestopia / Self in Bloom.

## Inventory

- 16 standalone die-cut stickers (transparent PNG, 768 × 768 px).
- 8 original seamless background tiles (lossless WebP, 512 × 512 px).
- 8 ready-to-use vertical backgrounds (WebP, 1080 × 1920 px).
- 4 decorative photo-frame overlays (transparent PNG, 900 × 1200 px).
- 4 preview images and machine-readable asset-catalog.json.

The sticker art was generated as an original gouache-style sheet, then individually cropped and resampled to a standardized 768px canvas. Native sticker crop sizes are recorded in the catalogue (roughly 200–320 px on the longer side); 768px files are not native high-resolution drawings. Use the supplied stickers at typical vision-board sizes, and request higher-resolution originals for large-format print work. Patterns and frames are independently drawn digital artwork rendered at the stated dimensions. They intentionally have a cleaner, lighter style than the painted stickers.

## Directory layout

- assets/stickers/: individual transparent stickers grouped by theme.
- assets/patterns/: repeatable square WebP tiles.
- assets/backgrounds/: portrait wallpapers.
- assets/frames/: original overlays; the inner area is transparent.
- previews/: visual overview, including the original uncut sticker sheet; preview only.
- asset-catalog.json: stable identifiers, paths, categories, sizes, alpha/repeat flags and provenance.

## Integration notes for Codex

Copy the asset folders into the existing app's public/static assets directory or other established asset pipeline. Adapt the local paths using the existing application architecture. Do not replace saved board models or identifiers and do not insert preview sheets as individual stickers. Use the catalogue's stable IDs for new assets; preserve existing IDs when migrating older boards.

Use sticker PNGs and frames as independent draggable/rotatable/scalable canvas objects. Render frame overlays above the photo without flattening or modifying the source photo. Set background tiles to repeat and expose the portrait variants as optional wallpaper assets; do not stretch repeat tiles arbitrarily to fill the whole board. Preserve the original image aspect ratio. Test preview, editing, saving, and board export.

No third-party reference artwork or Iconfolk library files are bundled. Artwork is newly generated or independently drawn for this collection; the source and method for each item are recorded in the catalogue. Review your platform and applicable commercial-use terms before redistributing the collection as a standalone product.
