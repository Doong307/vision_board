# Manifestopia — Visual Style Guide

**Version:** 2.2  
**Creative direction:** Retro Coquette × Vintage Stationery  
**Product:** Manifestopia / Self in Bloom project — creative vision board and manifestation web app  
**Last updated:** 2026-12-29

This document is the visual source of truth for Codex. It replaces the previous Retro Joy / Indie Creative visual direction. Use the existing product architecture, components, behaviors, and theme system. Do not change product functionality, data models, navigation, or user content merely to apply a visual refresh.

## 1. Brand direction

Manifestopia should feel like opening a vintage stationery box filled with ribbons, pastel paper, beautiful little keepsakes, and personal aspirations. It is an expressive, romantic, optimistic creative space, not a corporate dashboard, wedding invitation app, or children's toy.

**Brand personality:** warm, feminine, playful, romantic, nostalgic, thoughtfully imperfect, encouraging.

**Core principle:** Maximalist in creative expression. Minimalist in interaction.

### Signature visual language

- Pink and powder blue are the two defining color families, supported by cherry red, vanilla cream, navy, and forest green.
- Hand-drawn ribbon bows are the signature motif. Use bows with natural asymmetry, loose tails, and gentle curves.
- Vintage pink vertical stripes are the primary recognizable pattern; scattered tiny bows are the complementary signature pattern.
- Scalloped edges, ribbon frames, charming postcard borders, tiny botanical motifs, paper grain, and soft editorial typography support the style.
- The user-created vision board should carry the most expressive imagery. Functional UI remains clear, calm, and accessible.

Avoid modern corporate SaaS aesthetics, neon, glossy 3D, glassmorphism, unnecessarily elaborate gradients, oversized generic iconography, excessive decorations on controls, and exact copies of reference artwork.

## 2. Color system — Strawberry & Blueberry

### Foundation and core palette

| Token | Name | HEX | Primary purpose |
|---|---|---|---|
| `canvas` | Vanilla Cream | `#FFF4E5` | Default editor shell, paper-like surfaces |
| `ink` | Ink | `#292923` | Default text, icons, dark graphic outlines |
| `pink` | Strawberry Pink | `#E99AAE` | Signature pink stripe, decorative surfaces |
| `red` / `primary` | Cherry Red | `#B52D43` | Primary CTA, ribbon artwork, active accents |
| `blue` | Powder Blue | `#B4C8DE` | Secondary controls, blue pattern family |
| `navy` | Vintage Navy | `#334B65` | Blue-family text and dark accents |
| `green` | Forest Green | `#426044` | Botanical details, positive accents |

The new art direction proposes Vanilla Cream `#FFF4E5` as the neutral foundation in place of the legacy `#FEF3DB`. Keep Ink `#292923` from the previous style guide. The exact color values are implementation defaults from the latest proposed palette; they may be adjusted if the product owner requests a different final swatch. Imperial Script and Plus Jakarta Sans are the confirmed brand/UI font pairing.

### Supporting colors and UI semantic tokens

| Token | Name | HEX | Purpose |
|---|---|---|---|
| `surface` | Paper White | `#FFFBF5` | Panels, cards, input backgrounds |
| `pink-soft` | Ballet Blush | `#F8DCE2` | Soft backgrounds, pink paper |
| `blue-soft` | Porcelain Blue | `#E4ECF4` | Soft backgrounds, blue paper |
| `pearl` | Pearl | `#FFFAF2` | Die-cut sticker outlines |
| `rose-dark` | Raspberry Ink | `#853044` | Dark text over light pink |
| `muted` | Warm Gray | `#71665E` | Secondary text, metadata |
| `border` | Paper Border | `#D7C6BB` | Subtle panel separation |
| `yellow` | Butter Yellow | `#E9CB79` | Tiny stars, highlights, retro objects |
| `error` | Dark Cherry | `#9B263A` | Error text and borders |
| `success` | Forest Green | `#426044` | Success text and indicators |

### Color application

- Pink and blue should be visible together across the brand; red is a high-emphasis accent rather than a competing dominant surface.
- Suggested brand composition: 50% vanilla/white, 25% pink, 15% powder blue, 10% dark and decorative accents. This is a flexible art-direction ratio, not a rigid screen formula.
- The editor should use predominantly neutral surfaces; pink/blue appear on small active states, section headers, button accents, and resource previews.
- Use Ink on light backgrounds and cream on solid Cherry Red or Vintage Navy. Use Ink or Navy for text on Powder Blue.
- Do not use pale pink or powder blue as text colors against cream for core information. Do not assume a decorative combination meets accessibility requirements.
- Error, success, disabled, selected, and focus states require distinct text/icons/shape cues, not color alone.
- Avoid multiple competing saturated accents in the same functional area.

### Color families for creative assets

| Collection | Pairing | Use |
|---|---|---|
| Strawberry Ribbon | Pink + Cherry Red + cream | Signature patterns, bows, decorative frames |
| Blueberry Postcard | Powder Blue + Navy + cream | Secondary backgrounds, stationery, cards |
| Ballet Garden | Blush + green + cherry | Florals and botanical stickers |
| Sunday Picnic | Pink + cream + butter yellow | Gingham, playful accents |
| Keepsake Ink | Ink + pink + cream | Vinyl, film cameras, handwritten motifs |

## 3. Typography — Imperial Script × Plus Jakarta Sans (confirmed)

**Expressive display and accent typography: Imperial Script.**  
**Functional headings, body and UI: Plus Jakarta Sans.**

The pairing replaces Fraunces and Be Vietnam Pro as the default brand/UI system. The contrast between formal cursive and modern geometric sans-serif is central to the Elegant Coquette identity.

| Role | Family | Weight | Recommended desktop size / line height |
|---|---|---:|---|
| Wordmark | Existing approved artwork; Imperial Script if an alternate text-only mark is explicitly requested | 400 | As appropriate |
| Hero / romantic display | Imperial Script | 400 | 56–80px / 1.25–1.4 |
| Expressive subtitle / short title | Imperial Script | 400 | 32–48px / 1.3–1.45 |
| Affirmation / editorial accent | Imperial Script | 400 | 28–36px / 1.4 |
| Functional H1 | Plus Jakarta Sans | 700 | 32–40px / 1.25 |
| Functional H2 | Plus Jakarta Sans | 600–700 | 24–28px / 1.3 |
| Functional H3 | Plus Jakarta Sans | 600 | 18–22px / 1.35 |
| Body | Plus Jakarta Sans | 400 | 16px / 1.6 |
| UI action / label | Plus Jakarta Sans | 500–600 | 14px / 1.4 |
| Dense editor controls | Plus Jakarta Sans | 400–600 | 13–14px / 1.4 |
| Caption | Plus Jakarta Sans | 400–500 | 12–13px / 1.45 |

Font references:
- Imperial Script: https://fonts.google.com/specimen/Imperial+Script
- Plus Jakarta Sans: https://fonts.google.com/specimen/Plus+Jakarta+Sans

Rules:
- Use Imperial Script selectively for romantic headlines, short decorative phrases, affirmations, or original expressive typography in creative assets. It is a formal calligraphic script, not a UI body typeface.
- Imperial Script uses its real Regular 400 weight. Do not synthesize bold, add artificial italics, heavily tighten tracking, or apply all caps to connected script text. Allow generous line height and inline padding for swashes and Vietnamese marks; verify there is no clipping.
- Plus Jakarta Sans is the default for functional headings, navigation, forms, controls, labels, body text, metadata, tooltips, and editor panels. Maintain information hierarchy with weight and size.
- Avoid placing important instructions, long paragraphs, or functional labels in Imperial Script. Use a sans-serif title even in brand-oriented screens when a heading needs to be read quickly.
- Confirm Vietnamese diacritics, weights, and glyph coverage in the actual loaded files. Test “Ước mơ của mình”, “Tự do và yêu thương”, and “Điều mình mong muốn”, including uppercase where appropriate.
- Load real font files using the existing project's approved, optimized font-loading mechanism. Use the Vietnamese subset where fonts are subsetted; preserve fallbacks. Do not require new remote font requests if local approved font files are available.
- Use responsive type sizes; suggested mobile romantic display 40–52px and functional H1 28–32px. Test long Vietnamese titles, ascenders/descenders, line spacing, and text overflow on narrow layouts.
- Preserve any fonts previously chosen by users on saved vision boards. Legacy fonts may remain in the creative editor's optional font library, but are no longer default UI fonts.

## 4. Design tokens (CSS reference)

Map these values into the existing project theme system. Do not create a competing theme layer or scatter hard-coded colors through components. If using Tailwind or design tokens, map names into the project's convention.

```css
:root {
  /* Typography */
  --font-display: "Imperial Script", "Brush Script MT", cursive;
  --font-heading: "Plus Jakarta Sans", system-ui, sans-serif;
  --font-body: "Plus Jakarta Sans", system-ui, sans-serif;
  --font-handwritten: var(--font-display);

  /* Foundation */
  --color-canvas: #FFF4E5;
  --color-surface: #FFFBF5;
  --color-ink: #292923;
  --color-text-primary: var(--color-ink);
  --color-text-secondary: #71665E;
  --color-border: #D7C6BB;

  /* Brand */
  --color-pink: #E99AAE;
  --color-pink-soft: #F8DCE2;
  --color-primary: #B52D43;
  --color-on-primary: #FFF4E5;
  --color-primary-hover: #9B263A;
  --color-blue: #B4C8DE;
  --color-blue-soft: #E4ECF4;
  --color-secondary: var(--color-blue);
  --color-on-secondary: var(--color-ink);
  --color-navy: #334B65;
  --color-green: #426044;
  --color-yellow: #E9CB79;
  --color-rose-dark: #853044;
  --color-pearl: #FFFAF2;

  /* Semantic UI */
  --color-error: #9B263A;
  --color-success: #426044;
  --color-focus: #334B65;
  --color-selected-bg: var(--color-blue-soft);
  --color-selected-border: var(--color-navy);

  /* Layout / shape */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;
  --space-16: 64px;
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-pill: 999px;
  --border-default: 1px solid var(--color-border);
  --shadow-paper: 0 3px 10px rgba(51, 75, 101, 0.08);
  --shadow-popover: 0 8px 24px rgba(41, 41, 35, 0.12);

  /* Motion */
  --duration-fast: 150ms;
  --duration-default: 200ms;
  --duration-slow: 250ms;
}
```

### Signature digital stripe

For a simple lightweight UI background, CSS stripes are acceptable. Use an original custom seamless asset for a more tactile printed-paper background when required. Do not reproduce the exact proportions or layout of a reference.

```css
.pattern-pink-stripe {
  background-color: var(--color-pink-soft);
  background-image: repeating-linear-gradient(
    90deg,
    var(--color-pink) 0 18px,
    var(--color-pink-soft) 18px 36px
  );
}

.pattern-blue-stripe {
  background-color: var(--color-blue-soft);
  background-image: repeating-linear-gradient(
    90deg,
    var(--color-blue) 0 12px,
    var(--color-blue-soft) 12px 24px
  );
}
```

These are starting stripe widths, not fixed asset specifications. Adjust scale for a cover, small card, or editorial background. Provide opaque neutral surfaces behind functional text.

## 5. UI component styling

| Component | Style and behavior |
|---|---|
| Primary button | Cherry Red fill, cream text, Plus Jakarta Sans 600, 12px or pill radius; clearly labeled, visible hover/focus/disabled states |
| Secondary button | Powder Blue fill, Ink or Navy text; alternative neutral surface with thin outline for lower-emphasis actions |
| Tertiary action | Text or simple icon button; Ink/Navy; subtle hover surface |
| Icon button | Iconfolk outline icon with organic rounded lines; use the icon system below, accessible name, clear selected and focus states |
| Navigation | Plus Jakarta Sans, clear labels; active state marked with subtle blue or blush surface plus dark text; avoid decorative clutter |
| Board card | Neutral paper base, 12–16px radius, subtle border; prominent board preview, clear title and actions |
| Template preview card | Expressive artwork and patterned preview; regular functional card boundary; decorative scallop may appear within preview |
| Input / select | Neutral paper fill, readable label, 8–12px radius, visible boundary and focus ring |
| Toolbar | Compact neutral surface; group related controls, prioritize canvas area, preserve shortcuts and gestures |
| Resource drawer | Neutral background; sticker/element preview grids; clear categories, search if available, and selection feedback |
| Modal / popover | Warm neutral paper and restrained shadow; clear title/actions; no busy pattern behind controls |
| Empty state | Small original bow, stationery, or postcard illustration where useful; brief instruction and relevant CTA |
| Decorative panel | Optional scalloped or wavy border, bow at one chosen location, generous inner whitespace; not the default for every card |

Functional touch targets and spacing should be appropriate for mobile. Maintain visible keyboard focus, keyboard navigation, semantic names, interaction states, text contrast, and reduced-motion support. Aim for WCAG AA in functional UI (4.5:1 for normal text, 3:1 for large text and relevant non-text controls). Check actual rendered combinations.

Decorative illustration, texture, and motion must never interfere with interaction. Avoid filler badges, unnecessary taglines, ornamental numbering, or redundant headings.

### 5.1 Icon system — Iconfolk Draw (confirmed)

Use **Iconfolk** as the single primary icon family for the functional UI. Select existing icons from the Iconfolk library, and use **Iconfolk Draw** to create original matching icons when the library does not contain the required symbol.

- Browse the library: https://iconfolk.com/
- Draw custom icons: https://iconfolk.com/draw/
- Review the source license: https://iconfolk.com/license/

| Property | Specification |
|---|---|
| Visual style | Organic, rounded outline; gentle hand-drawn appearance, recognizable silhouettes |
| UI grid | Normalize displayed icons to 24 × 24 CSS px by default; 16–20px for dense controls and 32px for larger navigation or empty states |
| Stroke | Target visually consistent 1.75–2px at 24px; preserve proportions when adapting the source SVG viewBox |
| Stroke cap / join | Round |
| Default color | Ink, `#292923` |
| Active / selected color | Cherry Red, `#B52D43`, or Navy on a blue selected surface |
| Fill | None unless a specific semantic icon requires a filled element |
| Format | Local SVG; use the source SVG viewBox, normalize optical sizing and use `currentColor` where practical |

Prioritize a consistent visual family for back, close, add, text, photo, sticker, background, layers, undo/redo, download, crop, rotate, delete, zoom, settings, and navigation. Avoid mixing Lucide, Sketchyicons, or unrelated icon libraries for visible controls. Existing icon components may be retained as wrappers around the new SVG assets; do not blindly change imports until a suitable Iconfolk equivalent is verified. Never guess an npm package name or claim a React API that is not supplied by Iconfolk.

Treat icons as functional symbols, not as illustrations or stickers. Use accessible names for icon-only controls, a visible focus state, and adequate touch target area. Check icons against the actual UI at 16, 20 and 24px before accepting them.

**Asset and license policy:** Iconfolk library icons can be used in commercial app interfaces without attribution, subject to its license. Do not redistribute or sell them as standalone assets, icon fonts, user-downloadable sticker packs, or stock icon collections, or register them as a trademark/logo. Use independently created original artwork for sellable or exportable creative sticker assets. Icons drawn by the team via Iconfolk Draw may be used in the project; distinguish those original drawings from downloaded library icons in the asset metadata. Recheck the applicable license when acquiring assets.

## 6. Background and pattern library

### Primary signature patterns

| ID | Pattern | Visual direction |
|---|---|---|
| `pink-candy-stripe` | Pink Candy Stripe | Regular or subtly hand-painted vertical stripes, Strawberry Pink + Ballet Blush / cream; primary brand background |
| `pink-ribbon-repeat` | Strawberry Ribbon | Small original outlined cherry or darker pink bows scattered across blush; slightly staggered, airy spacing |
| `blue-ribbon-repeat` | Blueberry Ribbon | Fine navy/powder-blue hand-drawn bows on pale blue; companion pattern |

### Supporting pattern library

| ID | Pattern | Visual direction |
|---|---|---|
| `blue-french-stripe` | Blue French Stripe | Light powder-blue and cream linen-inspired pinstripes, alternate stripe widths |
| `ballet-gingham` | Ballet Gingham | Strawberry-pink and cream soft overlapping checks |
| `petite-floral` | Petite Floral | Tiny original roses, cherries or botanical sprigs, red and forest green on vanilla |
| `blue-scallop` | Blue Scallop | Delicate alternating arcs or scalloped lattice on pale blue |
| `pearl-dots` | Pearl Dots | Sparse tiny pink or navy dots on vanilla |
| `postcard-paper` | Postcard Paper | Cream paper texture with restrained line-border variants |

### Pattern deployment

- Use Pink Candy Stripe and Ribbon Repeat most consistently across branding, landing accents, template covers, and available board backgrounds.
- Do not turn the entire editor toolbar or settings pages into patterned surfaces. A neutral shell frames the user's own board.
- Patterns must tile cleanly at their intended scale; compare edges and corners at 2×2 repetition.
- Create original variations rather than tracing the supplied wallpaper, matching exact reference dimensions, or including source watermarks.
- Supply repeat tiles as original image assets (PNG/WebP); use CSS for simple geometric stripe variations if appropriate. Prefer optimized local assets and avoid external hotlinks.
- Background choices should remain optional and editable; selecting a new theme must not overwrite an existing user's saved background or board.

## 7. Sticker and illustration art direction

**Medium:** vintage stationery illustration, matte gouache, gentle ink drawing, hand-painted paper cutouts. The work should feel tangible and collectible.

**Form:** organic curves, slight asymmetry, loose hand-drawn strokes, soft imperfect edges, deliberate negative space, charming proportions. Use flat color and restrained shading. A small amount of paper grain is acceptable, but avoid noisy or busy textures.

### Core sticker collections

| Collection | Example original items |
|---|---|
| Ribbons & Bows (signature) | Bow with flowing tails, tiny thin loop bow, double-loop bow, satin bow, gingham bow, curly ribbon, tied gift ribbon |
| Little Joys | Cherries, strawberries, roses, daisies, miniature bouquets, hearts, coffee, tea, books, candles, perfume |
| Vintage Keepsakes | Vinyl records, record player, cassette, film camera, vintage phone, enamel-pin motifs, tickets, stamps, sunglasses, retro travel bag |
| Celestial & Symbols | Sun, moon, stars, sparkles, clouds, little hearts, clover |
| Stationery & Collage | Postcards, envelope, paper clip, pushpin, washi tape, memo pad, tags, paper scraps, labels, postage marks |
| Words & Affirmations | Short original affirmations such as “Bloom at your own pace”, “Make room for joy”, “Trust the timing”, “Little steps, big dreams” |
| Optional characters | Original cats, dogs or small animals with ribbon accessories; only when coherent with the stationery visual identity |

Prioritize bows, hearts, cherries, vintage objects, stars, and collage accessories that work naturally when layered on user photographs. Include both compact and elongated silhouettes and small filler elements. Avoid combining too many unrelated objects into a single sticker.

### Sticker output requirements

- Each sticker is an independent transparent PNG or WebP asset with a clean alpha channel, generous and consistent outer padding, and an irregular creamy die-cut border.
- Default sticker border: Pearl `#FFFAF2`; add a subtle dark/pink/blue outline where pale artwork would disappear on a light board. The stroke should follow the contour, not form a white rectangle.
- Use the core palette with black-like Ink details for visual definition; preserve pink/blue as defining colors without forcing both into each sticker.
- Suggested master artwork: at least 768px on the longest side for ordinary stickers; deliver optimized display previews separately when needed. Use appropriate larger source sizes for detailed frames.
- Ensure cropped edges, background artifacts, unintended text, watermarks, and alpha halos are absent. Check stickers on cream, pink, blue, and dark surfaces.
- Asset dimensions, aspect ratio, and transparent padding should remain stable in the editor. Preserve the existing drag, scale, rotate, layer, and export behavior.
- Do not include references, artwork from third-party shops, or watermarked previews in the production asset library. All new decorative artwork must be original or properly licensed. Do not trace, crop, or reconstruct distinctive illustrations from the reference images.

## 8. Decorative frames and photo treatments

The frame library is a major part of the new art direction. Create unique, hand-drawn frames from general coquette motifs, not replicas of any reference frame set.

| Frame | Visual direction |
|---|---|
| Ribbon Portrait | Simple hand-painted bow at a corner or top and a flowing ribbon border |
| Scalloped Note | Soft scalloped outline with a few small decorative dots |
| Oval Keepsake | Oval paper frame with scalloped or fine-line border and optional little bow |
| Postcard | Rectangular cream stationery edge, delicate corner ornaments |
| Wavy Paper | Gentle organic outline, subtle cherry or navy line |
| Ribbon Corners | Four understated ribbon tails or loops around a rectangular opening |
| Heart Accent | Minimal frame with small hearts and an understated bow accent |

Frames should have a genuinely transparent center if implemented as image overlays. Leave enough inner space for photographs or text. Keep the outer decorative stroke within the asset, not clipped. Test different aspect ratios. Do not permanently crop, recolor, or apply frames to the user's original photo. Provide a reversible decoration layer if existing editor capabilities permit it; do not invent a new product feature without scope approval.

## 9. Photography and collage

Prefer warm analog-inspired photographs with natural light and gently muted colors. Themes include personal growth, travel, gardens, flowers, architecture, coffee, reading, friendships, home, small rituals, personal milestones.

Optional creative treatments: Polaroid-style frames, washi tape, torn-paper corners, postcard edges, vintage stamps, and ribbon details. Treat these as user-selectable elements rather than a mandatory filter. Preserve image clarity and original file integrity.

## 10. Screen-level direction

| Screen / area | Visual direction | Decoration |
|---|---|---|
| Landing / entry | Imperial Script romantic headline paired with Plus Jakarta Sans, pink signature stripes or ribbon accent, original stationery visuals, clear CTA | High |
| Dashboard / my boards | Vanilla or paper white base, blue/pink accents, expressive user board covers | Medium |
| Vision board editor | Cream-neutral working chrome, readable toolbar and panels, ample canvas | Low |
| Template gallery | Curated vintage stationery covers, pink + blue collections, varied original frames | High |
| Background picker | Clear swatches and pattern thumbnails; literal pattern preview; selected state | Medium |
| Sticker picker | Transparent sticker previews, discoverable categories, original ribbon/stationery collection | Medium |
| Reflection / journaling | Warm paper, optional stationery accents and short Imperial Script quotes | Medium |
| Settings / account | Straightforward neutral form UI; no busy background | Low |

Only apply screen-level guidance to screens that exist. Do not add new pages or duplicate flows solely for visual styling.

## 11. Brand asset system

Suggested naming and local asset layout (adapt to the project's current architecture):

```text
assets/
  icons/
    iconfolk/
  patterns/
    pink-candy-stripe.webp
    pink-ribbon-repeat.webp
    blue-ribbon-repeat.webp
    blue-french-stripe.webp
    ballet-gingham.webp
    petite-floral.webp
    blue-scallop.webp
  stickers/
    ribbons/
    little-joys/
    vintage-keepsakes/
    celestial/
    stationery/
    affirmations/
  frames/
    ribbon-portrait.png
    scalloped-note.png
    oval-keepsake.png
    postcard.png
  illustrations/
```

Names are stable IDs where feasible; use lowercase kebab-case. Keep metadata (ID, category, title, dimensions, local asset URL, license/source where applicable) compatible with the existing asset catalogue. The paths above are recommendations, not instructions to duplicate real project folders. Existing boards must continue to resolve previously used asset IDs.

Continue using Manifestopia as the product name unless the owner explicitly changes it. Self in Bloom is the wider project context. Preserve an approved logo; if updating the wordmark typography is in scope, consider Imperial Script 400 for a text-only alternate treatment or a separately approved original wordmark rather than borrowing a reference logo.

## 12. Brand voice

Warm, natural, encouraging, non-judgmental, and occasionally playful. Speak about intention, self-reflection, and creating space for dreams without claiming visualization guarantees success.

Examples of optional copy:
- “Make room for your dreams.”
- “Create my board”
- “Explore templates”
- “Bloom at your own pace.”

Use existing product language and locale. Keep functional labels concise and avoid unnecessary motivational copy inside the editor.

## 13. Migration and implementation instructions for Codex

1. Inspect the current app structure, theme tokens, font loading, component library, current asset catalogue, and board serialization/export implementation.
2. Update shared typography and semantic color tokens first. Replace legacy brand and UI defaults (including Fraunces / Be Vietnam Pro and any older Bricolage Grotesque / Manrope overrides) with Imperial Script for expressive display and Plus Jakarta Sans for functional headings and body. Remove legacy theme overrides only when safe. Preserve data and content fonts that users explicitly selected.
3. Apply tokens consistently to existing UI components. Adopt Iconfolk SVGs for functional icons; create matching original custom symbols in Iconfolk Draw if needed. Preserve layout and functionality; refactor only where needed.
4. Implement pink stripes and original ribbon-repeat patterns using the approved asset workflow. Keep functional chrome neutral and use branded decoration intentionally.
5. Add or update original individual stickers and frames. Keep stable IDs and compatibility with existing saved boards. Never use screenshots of the visual references as shipping assets.
6. Verify responsiveness, keyboard interaction, contrast, canvas editing, resource selection, and board export. Check the visual refresh does not regress existing features.
7. Report changed files, tests run, remaining caveats, and any design decisions that required deviation.

### Non-negotiable checklist

- [ ] Imperial Script 400 is used for short expressive display text, while Plus Jakarta Sans is used for functional headings, labels, controls, and body.
- [ ] Calligraphic swashes and Vietnamese tone marks have adequate spacing and do not clip.
- [ ] Functional icons follow the Iconfolk Draw outline style; icon sizing, accessible names, focus, and licensing are verified.
- [ ] Vietnamese text displays correctly with loaded fonts and fallbacks.
- [ ] Pink + powder blue define the creative identity; Cherry Red is the primary action accent.
- [ ] Bows and pink vertical stripes are the two most recognizable brand patterns.
- [ ] Functional editor, toolbars, forms, and navigation remain calm and readable.
- [ ] Backgrounds and patterns are original, usable, seamless where intended, and not taken from reference artwork.
- [ ] Stickers are individual transparent assets with cream die-cut contours, not flattened sticker sheets.
- [ ] Photo-frame overlays have transparent centers and do not damage users' source images.
- [ ] Board editing workflow, drag/scale/rotate/layering, saved content, and export remain compatible with current behavior.
- [ ] Hover, focus, selected, loading, disabled, empty, and error states work where relevant.
- [ ] At mobile and desktop sizes, text does not clip and controls do not overlap.
- [ ] Contrast and keyboard/focus indicators are verified; visual decoration never conveys essential information on its own.
- [ ] No third-party reference art is copied, traced, or shipped without authorization.
- [ ] No redundant text, decorative badges, inert controls, or unwanted new features.
- [ ] Existing approved logo and user-selected content styling are not silently replaced.

## 14. Usage in Codex

Place this file at the project root or in a stable documentation directory, e.g. `docs/manifestopia-styleguide-v2.md`. Reference it in the project's `AGENTS.md` or provide it directly with the UI restyle task.

Suggested instruction:

> Follow manifestopia-styleguide-v2.md as the current visual source of truth. Restyle the existing application as Retro Coquette × Vintage Stationery using Imperial Script + Plus Jakarta Sans, pink and powder blue, original bows, pink candy stripes, and Iconfolk Draw outline icons. Use existing architecture and theme tokens. Preserve functionality, accessibility, user content, and board export. Generate or create only original or licensed pattern, frame, and sticker assets. Keep the editor chrome minimal and let the user's vision board carry the creative expression. Verify the rendered UI before completing the task.

### Decision status

**Confirmed by the product owner:** retro coquette direction inspired by supplied references; pink and blue retro as dominant colors; bows and pink stripes as signature patterns; sticker and background direction derived from the references without copying artwork; Imperial Script + Plus Jakarta Sans as the core font pairing; Iconfolk Draw as the functional icon system.

**Recommended implementation defaults:** exact HEX values, new vanilla foundation, type sizes/weights, component micro-details, color distribution, additional supporting patterns, asset collections and names. Refine these defaults only for verified accessibility, existing implementation constraints, or explicit owner feedback.

This guide defines the visual system, not a completed set of artwork or a completed implementation.
