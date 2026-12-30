import { master } from "./master";
import layouts from "./data/templates.json";
import patterns from "./data/backgrounds.json";
import decals from "./data/stickers.json";
import typefaces from "./data/fonts.json";
import surfaces from "./data/paper.json";
export type Template = (typeof layouts.items)[number];
export type Options = {
  background?: string;
  stickers?: string[];
  stickerItems?: { key: string; id: string; x: number; y: number; scale: number }[];
  font?: string;
  paper?: string;
  size?: number;
  color?: string;
  align?: CanvasTextAlign;
};
type Entry = {
  id: string;
  name: string;
  category: string;
  active: boolean;
  order: number;
};
const pathOK = (p: string) =>
  /^\/assets\/[\w./-]+\.(svg|png|webp|woff2)$/.test(p) && !p.includes("..");
export function registry<T extends Entry>(
  data: { version: number; items: T[] },
  valid: (entry: T) => boolean,
) {
  const ids = new Set<string>();
  if (data.version !== 1) throw Error("Unsupported registry version");
  return data.items
    .filter((x) => {
      if (
        !x.active ||
        !x.name ||
        !x.category ||
        !Number.isFinite(x.order) ||
        !x.id ||
        ids.has(x.id) ||
        !valid(x)
      )
        return false;
      ids.add(x.id);
      return true;
    })
    .sort((a, b) => a.order - b.order);
}
export const backgrounds = registry(
  patterns,
  (x) => !!x.base && pathOK(x.path) && pathOK(x.thumbnail),
);
export const stickers = registry(
  decals,
  (x) =>
    x.width > 0 &&
    x.height > 0 &&
    x.scale > 0 &&
    !!x.styles?.length &&
    pathOK(x.path) &&
    pathOK(x.thumbnail),
);
export const papers = registry(
  surfaces,
  (x) =>
    !!x.shape &&
    !!x.color &&
    [x.asset, x.decoration].every((p) => !p || pathOK(p)),
);
export const fonts = registry(
  typefaces,
  (x) => !!x.faces?.length && x.faces.every((a) => pathOK(a.path) && !!a.range),
);
export const templates = registry(
  layouts,
  (x) =>
    x.count === x.slots?.length &&
    !!x.paper?.font &&
    !!x.safe?.lock &&
    !!x.safe.home &&
    !!x.anchors?.length &&
    Array.isArray(x.stickers) &&
    x.slots.every(
      (s) =>
        s.w > 0 && s.h > 0 && Number.isFinite(s.x + s.y + s.z + s.rotation),
    ),
);
export function compatible(n: number) {
  if (n >= 5) return templates.filter((t) => t.count === n);
  // Retain the original compact two-column arrangements for smaller uploads.
  return templates
    .filter(
      (t) =>
        t.count === 5 &&
        !t.decoration &&
        ["Editorial", "Mosaic", "Scrapbook"].includes(t.category),
    )
    .map((t) => {
      const slots = t.slots.slice(0, n).map((s, i) => {
        const side = i % 2,
          row = Math.floor(i / 2),
          grid = t.category === "Mosaic";
        const count = Math.ceil((n - (grid ? 0 : side)) / 2);
        const split =
          grid || t.category === "Scrapbook" ? 0.5 : n === 3 ? 0.44 : 0.54;
        const first = grid ? 0.5 : side ? 0.4 : 0.6;
        const gap = t.category === "Scrapbook" ? 0.035 : 0.009;
        return {
          ...s,
          x: (side ? split : 0) + gap,
          y: (row ? first : 0) + gap,
          w:
            (grid && n % 2 && i === n - 1 ? 1 : side ? 1 - split : split) -
            gap * 2,
          h: (count === 1 ? 1 : row ? 1 - first : first) - gap * 2,
        };
      });
      return { ...t, slots, count: n };
    });
}
export function available(t: Template) {
  return stickers.filter(
    (x) => x.styles.includes("*") || x.styles.includes(t.category),
  );
}
export function chosen(t: Template, o: Options) {
  const allowed = available(t);
  return (o.stickerItems?.map((item) => item.id) ?? o.stickers ?? t.stickers)
    .filter((id) => allowed.some((s) => s.id === id))
}
const images = new Map<string, Promise<HTMLImageElement | null>>();
function load(path: string) {
  if (!images.has(path)) {
    const img = new Image();
    img.src = path;
    images.set(
      path,
      img
        .decode()
        .then(() => img)
        .catch(() => null),
    );
  }
  return images.get(path)!;
}
const loading = new Map<string, Promise<string>>();
export function loadFont(id: string) {
  const f = fonts.find((x) => x.id === id);
  if (!f) return Promise.resolve("serif");
  if (!loading.has(id)) {
    loading.set(
      id,
      Promise.all(
        f.faces.map(async (a) => {
          const face = new FontFace(f.name, "url(" + a.path + ")", {
            unicodeRange: a.range,
          });
          document.fonts.add(await face.load());
        }),
      )
        .then(() => '"' + f.name + '"')
        .catch(() => "serif"),
    );
  }
  return loading.get(id)!;
}
export async function prepare(t: Template, o: Options, text: boolean, photos: HTMLCanvasElement[]) {
  const bg = o.background ?? t.background;
  const pattern = backgrounds.find((x) => x.id === bg);
  const surface = papers.find((x) => x.id === (o.paper ?? t.paper.id));
  const selected = chosen(t, o).map((id) => stickers.find((x) => x.id === id)!);
  const [tile, icons, family, paper, decoration] = await Promise.all([
    pattern ? load(pattern.path) : null,
    Promise.all(selected.map((s) => load(s.path))),
    text ? loadFont(o.font ?? t.paper.font) : "serif",
    text && surface?.asset ? load(surface.asset) : null,
    text && surface?.decoration ? load(surface.decoration) : null,
    t.decoration === "calendar"
      ? document.fonts.load('700 32px "Caveat Variable"', "January 2027").catch(() => [])
      : null,
  ]);
  return {
    artwork: await master(t, photos, text),
    base: pattern?.base ?? (/^#[a-f0-9]{6}$/i.test(bg) ? bg : "#FEF3DB"),
    surface,
    tile,
    icons,
    selected,
    family,
    paper,
    decoration,
  };
}
