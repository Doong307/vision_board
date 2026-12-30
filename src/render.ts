export async function readPhoto(source: File | string) {
  const url = typeof source === "string" ? source : URL.createObjectURL(source);
  const img = new Image();
  try {
    img.src = url;
    await img.decode();
    const ratio = Math.min(
      1,
      1800 / Math.max(img.naturalWidth, img.naturalHeight),
    );
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(img.naturalWidth * ratio));
    c.height = Math.max(1, Math.round(img.naturalHeight * ratio));
    const ctx = c.getContext("2d");
    if (!ctx) throw Error();
    ctx.drawImage(img, 0, 0, c.width, c.height);
    return c;
  } finally {
    img.removeAttribute("src");
    if (typeof source !== "string") URL.revokeObjectURL(url);
  }
}
import { prepare, type Template, type Options } from "./library";
type Assets = Awaited<ReturnType<typeof prepare>>;
type Context = CanvasRenderingContext2D;

function edge(ctx: Context, w: number, h: number, shape: string) {
  ctx.beginPath();
  if (shape === "scallop") {
    const step = w / 18;
    ctx.moveTo(0, 16);
    for (let i = 0; i < 18; i++)
      ctx.quadraticCurveTo((i + 0.5) * step, -14, (i + 1) * step, 16);
    ctx.lineTo(w, h - 16);
    for (let i = 18; i > 0; i--)
      ctx.quadraticCurveTo((i - 0.5) * step, h + 14, (i - 1) * step, h - 16);
    ctx.closePath();
  } else if (shape === "tape") {
    ctx.moveTo(0, 12);
    ctx.lineTo(w, 12);
    for (let i = 1; i <= 12; i++)
      ctx.lineTo(w - (i % 2) * 15, 12 + ((h - 24) * i) / 12);
    ctx.lineTo(0, h - 12);
    for (let i = 1; i <= 12; i++)
      ctx.lineTo((i % 2) * 15, h - 12 - ((h - 24) * i) / 12);
    ctx.closePath();
  } else if (shape === "torn") {
    const step = 15;
    for (let x = 0; x <= w; x += step)
      ctx.lineTo(x, Math.abs(Math.sin(x * 47)) * 12);
    ctx.lineTo(w, 0);
    for (let x = w; x >= 0; x -= step)
      ctx.lineTo(x, h - Math.abs(Math.sin(x * 73)) * 12);
    ctx.lineTo(0, h);
    ctx.closePath();
  } else if (shape === "ticket") {
    ctx.moveTo(0, 0);
    ctx.lineTo(w, 0);
    ctx.arc(w, h / 2, 22, -Math.PI / 2, Math.PI / 2, true);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.arc(0, h / 2, 22, Math.PI / 2, -Math.PI / 2, true);
    ctx.closePath();
  } else ctx.rect(0, 0, w, h);
}
function rules(ctx: Context, w: number, h: number, grid: boolean) {
  ctx.fillStyle = "#7099b82b";
  for (let i = 42; i < h; i += 42) ctx.fillRect(0, i, w, 2);
  if (grid) for (let i = 42; i < w; i += 42) ctx.fillRect(i, 0, 2, h);
}
function write(
  ctx: Context,
  quotes: string[],
  p: Template["paper"],
  o: Options,
  a: Assets,
  w: number,
  h: number,
) {
  if (!a.artwork || o.paper) {
    const shape = a.surface?.shape ?? "plain";
    edge(ctx, w, h, shape);
    ctx.fillStyle = a.surface?.color ?? "#fffdf8";
    ctx.fill();
    ctx.clip();
    if (shape === "lined" || shape === "grid") rules(ctx, w, h, shape === "grid");
    if (shape === "sticky") {
      ctx.fillStyle = "#f3b64b55";
      ctx.fillRect(0, 0, w, 20);
    }
    if (a.paper) ctx.drawImage(a.paper, 0, 0, w, h);
    if (a.decoration) ctx.drawImage(a.decoration, 0, 0, 55, 55);
  }
  const pad = w * p.padding,
    max = w - 2 * pad;
  let size = o.size ?? p.size,
    lines: string[] = [],
    rise = 0,
    fall = 0;
  do {
    ctx.font = size + "px " + a.family + ", serif";
    lines = [];
    for (const q of quotes) {
      let line = "";
      for (const word of q.normalize().split(/\s+/)) {
        if (line && ctx.measureText(line + " " + word).width > max) {
          lines.push(line);
          line = "";
        }
        if (line) line += " ";
        for (const ch of word) {
          if (line && ctx.measureText(line + ch).width > max) {
            lines.push(line);
            line = "";
          }
          line += ch;
        }
      }
      if (line) lines.push(line);
    }
    const metrics = ctx.measureText(lines.join(" ") + " Ắự");
    rise = Math.max(size * 0.85, metrics.actualBoundingBoxAscent);
    fall = Math.max(size * 0.25, metrics.actualBoundingBoxDescent);
    if ((rise + fall + size * 0.18) * lines.length < h * 0.86) break;
    size *= 0.94;
  } while (size > 1);
  ctx.textAlign = o.align ?? (p.align as CanvasTextAlign);
  ctx.fillStyle = o.color ?? p.color;
  const x =
    ctx.textAlign === "left"
      ? pad
      : ctx.textAlign === "right"
        ? w - pad
        : w / 2;
  lines.forEach((line, i) =>
    ctx.fillText(
      line,
      x,
      h / 2 +
        (rise - fall) / 2 +
        (i - (lines.length - 1) / 2) * (rise + fall + size * 0.18),
    ),
  );
}

// Rasterize each SVG tile once. Repeating SVG image patterns can stall WebKit.
const tiles = new WeakMap<HTMLImageElement, HTMLCanvasElement>();
function patternTile(image: HTMLImageElement) {
  let tile = tiles.get(image);
  if (!tile) {
    tile = document.createElement("canvas");
    tile.width = image.naturalWidth;
    tile.height = image.naturalHeight;
    tile.getContext("2d")!.drawImage(image, 0, 0);
    tiles.set(image, tile);
  }
  return tile;
}
export function paint(
  c: HTMLCanvasElement,
  photos: HTMLCanvasElement[],
  t: Template,
  lock: boolean,
  quotes: string[],
  o: Options,
  a: Assets,
  ratio = c.height / c.width,
  thumb = false,
) {
  const ctx = c.getContext("2d")!,
    w = t.canvas[0],
    h = w * ratio;
  ctx.save();
  ctx.scale(c.width / w, c.height / h);
  ctx.fillStyle = a.base;
  ctx.fillRect(0, 0, w, h);
  if (a.tile) {
    const tile = ctx.createPattern(patternTile(a.tile), "repeat");
    if (tile) {
      ctx.fillStyle = tile;
      ctx.fillRect(0, 0, w, h);
    }
  }
  const [top, bottom] = thumb ? [0, 0] : lock ? t.safe.lock : t.safe.home;
  ctx.translate(0, top * h);
  const area = h * (1 - top - bottom),
    p = t.paper;
  const lines = quotes.map((q) => q.trim()).filter(Boolean);
  const height = area * (lines.length ? p.y - 0.01 : 1);
  if (a.artwork) {
    // The SVG already includes space for the clock and bottom controls.
    ctx.save();
    const start = thumb ? 0 : lock ? 528 : 240;
    const end = thumb ? 2400 : lock ? 2220 : 2040;
    const scale = (end - start) / 1692;
    ctx.translate(0, (start - 528 * scale) * h / 2400 - top * h);
    ctx.scale(1, scale * h / 2400);
    ctx.drawImage(a.artwork.image, 0, 0);
    if (lines.length) {
      const width = o.paper ? 864 : 720;
      const high = o.paper ? 216 : 152;
      ctx.translate((w - width) / 2, a.artwork.center - high / 2);
      write(ctx, lines, p, o, a, width, high);
    }
    ctx.restore();
  } else if (t.decoration === "calendar" || t.decoration === "journal") {
    ctx.fillStyle = "#fffdf6";
    ctx.fillRect(35, 12, w - 70, height - 24);
    if (t.decoration === "calendar") {
      ctx.fillStyle = "#B51F35";
      ctx.textAlign = "center";
      ctx.font = "700 " + Math.min(112, height * 0.076) + 'px "Caveat Variable", cursive';
      ctx.fillText("January  2027", w / 2, height * 0.13);
      for (const x of [145, w - 145]) {
        ctx.beginPath();
        ctx.arc(x, height * 0.075, 22, 0, 7);
        ctx.fill();
      }
    } else {
      ctx.save();
      ctx.translate(35, 12);
      rules(ctx, w - 70, height - 24, false);
      ctx.restore();
      ctx.fillStyle = "#d9cbb9";
      ctx.fillRect(w / 2 - 4, 12, 8, height - 24);
      for (let y = 45; y < height - 35; y += 58)
        ctx.fillRect(w / 2 - 24, y, 48, 9);
    }
  }
  const jobs = (a.artwork ? [] : t.slots).map((s, i) => ({
    z: s.z,
    draw: () => {
      const img = photos[i];
      if (!img) return;
      const width = w * s.w,
        high = height * s.h;
      ctx.save();
      ctx.translate(w * s.x + width / 2, height * s.y + high / 2);
      ctx.rotate((s.rotation * Math.PI) / 180);
      ctx.translate(-width / 2, -high / 2);
      const gap = s.frame === "plain" ? 0 : Math.min(16, high * 0.09);
      if (gap) {
        ctx.fillStyle = "#54332a30";
        ctx.fillRect(5, 9, width, high);
        ctx.fillStyle = "white";
        ctx.fillRect(0, 0, width, high);
      }
      const dw = width - gap * 2,
        dh = high - gap * 4,
        scale = Math.max(dw / img.width, dh / img.height);
      ctx.save();
      ctx.translate(gap, gap);
      edge(ctx, dw, dh, s.mask);
      ctx.clip();
      ctx.drawImage(
        img,
        (img.width - dw / scale) / 2,
        (img.height - dh / scale) / 2,
        dw / scale,
        dh / scale,
        0,
        0,
        dw,
        dh,
      );
      ctx.restore();
      if (s.frame === "taped") {
        ctx.fillStyle = i % 2 ? "#ffdf9edd" : "#ffb8c8df";
        ctx.fillRect(width * 0.31, -18, width * 0.38, 42);
      }
      ctx.restore();
    },
  }));
  if (!a.artwork && lines.length)
    jobs.push({
      z: 100,
      draw: () => {
        ctx.save();
        ctx.translate(w * p.x, area * p.y);
        write(ctx, lines, p, o, a, w * p.w, area * p.h);
        ctx.restore();
      },
    });
  a.icons.forEach((img, i) => {
    if (!img) return;
    const item = o.stickerItems?.[i];
    const [ax, ay, r, k, z = 200 + i] = t.anchors[i % t.anchors.length],
      icon = a.selected[i];
    const scale =
      (Math.min(k * w, height * 0.23) * icon.scale * (item?.scale ?? 1)) /
      Math.max(icon.width, icon.height);
    const dw = icon.width * scale,
      dh = icon.height * scale;
    jobs.push({
      z,
      draw: () => {
        ctx.save();
        ctx.translate(w * (item?.x ?? ax), height * (item?.y ?? ay));
        ctx.rotate((r * Math.PI) / 180);
        ctx.drawImage(img, -dw / 2, -dh / 2, dw, dh);
        ctx.restore();
      },
    });
  });
  jobs.sort((a, b) => a.z - b.z).forEach((job) => job.draw());
  ctx.restore();
}
