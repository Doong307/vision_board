# Manifestopia asset guide

The five JSON files in `src/data/` use schema version 1. Place local assets under `public/assets/` and register root-relative URLs beginning with `/assets/`. Serve at the domain root. Use SVG, PNG or WebP for artwork and WOFF2 for fonts. Keep SVGs self-contained without scripts, remote references or external fonts.

Copy a similar entry in the relevant `items` array. Give it a unique stable `id`, a display `name`, a collection in `category`, numeric `order` and `active: true`. Set `active` to false to hide it. To replace artwork, preserve the ID and update both the path and thumbnail. Update template defaults before removing an entry or its files. The loader skips inactive entries and invalid paths. Missing images fall back to a base color or are omitted. Missing fonts use serif. Keep at least one enabled template per count.

## Templates

The six shipped styles for five and six photos use the Figma SVG exports in `Manifestopia/master`. The adapter in `src/master.ts` identifies unnamed photo rectangles by size and fill, and the outlined quote by its path prefix. Check these selectors when replacing an export. The SVG includes its own margins, frames and decorative stickers. The slot and paper geometry below applies to compact layouts and templates without SVG artwork. The 36 sticker files come from the unpacked Manifestopia-Sticker-Library manifest.

- Duplicate a pair in `templates.json` for five and six photos. Use one unique category per pair. The category is the picker label. The name includes the photo count. Thumbnails are live canvas renders of the current images. The original three styles also have compact variants for two to four uploads.
- The reference canvas is 1080 × 2400. The two numbers in each safe zone specify top and bottom fractions of total height. The remaining area holds the composition. Normalize paper coordinates to that area. With text present, photos end one percent above the paper. Without text they fill the safe area.
- Enter slots in upload order. Use fractions of the photo area for x, y, w and h, clockwise degrees for rotation, and ascending z for paint order. Paper uses 100. Stickers start at 200. Masks include rect and torn. Frames include plain, polaroid and taped. Decoration accepts an empty string, journal or calendar.
- Choose a background ID or six-digit hex. Set paper ID, font ID, size in master pixels, color, alignment and padding as a fraction of paper width. Add sticker IDs in placement order. Each anchor contains center x, center y, rotation, maximum side as a fraction of width and optional z. The number of anchors limits selections.
- Add device tuples in `src/devices.ts` with display name, pixel width and pixel height. Prefix names with Android or iPhone for the existing groups. The first entry is the default.

## Artwork and type

- **Backgrounds** use seamless SVG tiles. Edit fill and stroke colors in the SVG and update base and accent metadata. Base is the fallback. Intrinsic pixel dimensions set repeat size in master coordinates. Use season for an optional collection tag.
- **Stickers** use transparent artwork. Supply path, thumbnail, intrinsic width and height, scale multiplier, season and styles. Use ["*"] for all styles or list template categories. The original manifest maps source paths to IDs. Runtime copies live at `public/assets/stickers/<id>.svg`.
- **Paper** supports torn, sticky, lined, grid, ticket, tape, plain and scallop shapes. Set color and optional asset and decoration URLs. Use an empty string for omitted artwork. The asset fills the surface and the decoration occupies its upper left. Keep lettering out of both files.
- **Fonts** use regular 400 normal Fontsource files and their LICENSE. Copy Latin, Latin Extended and Vietnamese WOFF2 subsets and corresponding unicode-range strings from the family’s 400.css into faces. Use the correct family name. Verify the complete Vietnamese alphabet and combining marks before release.

## Verification

Run `npm run build`. With `npm run dev` on localhost port 5173, run `npm test` in another terminal using Node 24 and Chrome. The tests register temporary entries in browser memory and remove them afterwards. Update expected library counts in tests when expanding the collection. Check long Vietnamese lines, blank text, lock and home modes, and the downloaded image on physical iOS and Android devices before launch.

For mobile emulation, use `MOBILE=1 npm test` for Chrome on a Pixel profile or `BROWSER=webkit npm test` with Playwright WebKit installed for an iPhone profile. Both disable native sharing so the downloaded bytes can be inspected. To change safe insets on a specific preset, add its name to deviceInsets in src/devices.ts with lock and home pairs using the same fractions as a template.

## Styleguide V2

The V2 additions are original SVG artwork. The three new repeat tiles are `pink-stripe`, `blue-stripe` and `cherry-ribbon`. The transparent `cherry-bow` sticker uses a pearl contour. The 3:2 overlay `public/assets/frames/postcard.svg` has a transparent opening and is demonstrated in the design system only.

The UI symbols in `src/components/icons.tsx` are adapted from [Iconfolk](https://iconfolk.com/). Each comment identifies the source slug. The down chevron rotates the right chevron. Plus, close and loading are locally drawn SVG controls. Keep functional symbols out of the exportable asset catalog and follow the [Iconfolk license](https://iconfolk.com/license/).
