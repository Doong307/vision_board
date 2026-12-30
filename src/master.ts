import type { Template } from "./library";

const files = import.meta.glob<string>("../Manifestopia/master/*/*.svg", {
  eager: true, query: "?raw", import: "default",
});

// The exports have outlined text and unnamed photo rectangles.
const styles: Record<string, [string, string, number]> = {
  editorial: ["editorial", "M278.726 1442", 1420],
  mosaic: ["mosaic", "M277.275 1559", 1542],
  scrapbook: ["scrapbook", "M316.946 1539", 1520],
  calendar: ["memory-calendar", "M259.735 1658", 1640],
  journal: ["journal-spread", "M216.886 1557", 1535],
  diary: ["photo-diary", "M196.996 1583", 1560],
};
const encoded = new WeakMap<HTMLCanvasElement, string>();
const cache = new WeakMap<HTMLCanvasElement[], Map<string, Promise<HTMLImageElement>>>();

export function master(t: Template, photos: HTMLCanvasElement[], text: boolean) {
  const style = styles[t.id.split("-")[0]];
  if (!style || t.count < 5 || photos.length < t.count) return null;
  const [folder, quote, center] = style;
  const raw = files[`../Manifestopia/master/${folder}/${t.count}-photos.svg`];
  if (!raw) return null;
  const key = t.id + text;
  const entries = cache.get(photos) ?? new Map<string, Promise<HTMLImageElement>>();
  cache.set(photos, entries);
  if (!entries.has(key)) {
    entries.set(key, compose(raw, photos.slice(0, t.count), text ? quote : ""));
  }
  return entries.get(key)!.then(image => ({ image, center }));
}

async function compose(raw: string, photos: HTMLCanvasElement[], quote: string) {
  const svg = new DOMParser().parseFromString(raw, "image/svg+xml").documentElement;
  svg.querySelector("rect")!.remove();
  if (quote) svg.querySelector(`path[d^="${quote}"]`)?.remove();
  const slots = Array.from(svg.querySelectorAll("rect")).filter(r =>
    Number(r.getAttribute("width")) > 145 && Number(r.getAttribute("height")) > 120 &&
    /^#[9A-D]/.test(r.getAttribute("fill") ?? "") &&
    Number(r.getAttribute("height")) < 1500
  );
  if (slots.length !== photos.length) throw Error("Unexpected SVG photo count");
  slots.forEach((rect, i) => {
    const canvas = photos[i];
    if (!encoded.has(canvas)) encoded.set(canvas, canvas.toDataURL("image/jpeg", 0.96));
    const ns = "http://www.w3.org/2000/svg";
    const group = document.createElementNS(ns, "g");
    const clip = document.createElementNS(ns, "clipPath");
    const image = document.createElementNS(ns, "image");
    clip.id = "photo" + i;
    group.setAttribute("transform", rect.getAttribute("transform") ?? "");
    rect.removeAttribute("transform");
    for (const attr of ["x", "y", "width", "height"])
      image.setAttribute(attr, rect.getAttribute(attr) ?? "0");
    image.setAttribute("preserveAspectRatio", "xMidYMid slice");
    image.setAttribute("clip-path", "url(#" + clip.id + ")");
    image.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", encoded.get(canvas)!);
    rect.replaceWith(group);
    clip.append(rect);
    group.append(clip, image);
  });
  const result = new Image();
  const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], {type:"image/svg+xml"}));
  try {
    result.src = url;
    await result.decode();
    return result;
  } finally {
    URL.revokeObjectURL(url);
  }
}
