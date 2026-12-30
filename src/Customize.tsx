import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  backgrounds,
  available,
  chosen,
  fonts,
  papers,
  loadFont,
  prepare,
  type Options,
  type Template,
} from "./library";
import { paint } from "./render";

export function Thumbnail({
  images,
  t,
}: {
  images: HTMLCanvasElement[];
  t: Template;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let active = true;
    prepare(t, {}, false, images).then((a) => {
      if (active && ref.current)
        paint(ref.current, images, t, false, [], {}, a, 1.5, true);
    });
    return () => {
      active = false;
    };
  }, [images, t]);
  return <canvas ref={ref} width="180" height="270" />;
}
function groups<
  T extends { category: string; id: string; name: string; thumbnail?: string },
>(
  items: T[],
  value: string[],
  pick: (id: string) => void,
  font = false,
  full = false,
) {
  return [...new Set(items.map((x) => x.category))].map((cat) => (
    <section key={cat}>
      <small>{cat}</small>
      <div className="flex flex-wrap gap-2">
        {items
          .filter((x) => x.category === cat)
          .map((x) => (
            <Button
              key={x.id}
              variant="outline"
              aria-label={x.name}
              aria-pressed={value.includes(x.id)}
              disabled={full && !value.includes(x.id)}
              title={x.name}
              onClick={() => pick(x.id)}
              className={x.thumbnail ? "size-13 p-1" : ""}
            >
              {x.thumbnail ? (
                <img
                  className="size-full rounded-md"
                  src={x.thumbnail}
                  alt=""
                />
              ) : (
                <span
                  style={
                    font ? { fontFamily: x.name, fontSize: 17 } : undefined
                  }
                >
                  {x.name}
                </span>
              )}
            </Button>
          ))}
      </div>
    </section>
  ));
}
export function Customize({
  t,
  o,
  change,
  panel,
}: {
  t: Template;
  o: Options;
  change: (v: Options) => void;
  panel: string;
}) {
  const ids = chosen(t, o),
    bg = o.background ?? t.background;
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (panel === "Chữ")
      void Promise.all(fonts.map((x) => loadFont(x.id))).then(() =>
        setLoaded(true),
      );
  }, [panel]);
  return (
    <div className="library">
      {panel === "Nền" && (
        <>
          <label>
            Màu trơn{" "}
            <input
              type="color"
              value={
                bg.startsWith("#")
                  ? bg
                  : (backgrounds.find((b) => b.id === bg)?.base ?? "#ffffff")
              }
              onChange={(e) => change({ ...o, background: e.target.value })}
            />
          </label>
          {groups(backgrounds, [bg], (background) =>
            change({ ...o, background }),
          )}
        </>
      )}
      {panel === "Nhãn dán" && (
        <>
          <p>
            Chạm để thêm hoặc gỡ · {ids.length}/{t.anchors.length}
          </p>
          {groups(
            available(t),
            ids,
            (id) =>
              change({
                ...o,
                stickers: ids.includes(id)
                  ? ids.filter((x) => x !== id)
                  : [...ids, id],
              }),
            false,
            ids.length >= t.anchors.length,
          )}
        </>
      )}
      {panel === "Chữ" && (
        <>
          <div className="flex flex-wrap gap-3 items-center">
            <input
              aria-label="Màu chữ"
              type="color"
              value={o.color ?? t.paper.color}
              onChange={(e) => change({ ...o, color: e.target.value })}
            />
            <input
              aria-label="Cỡ chữ"
              type="range"
              min="26"
              max="96"
              value={o.size ?? t.paper.size}
              onChange={(e) => change({ ...o, size: +e.target.value })}
            />
            <ToggleGroup
              aria-label="Căn chữ"
              value={[o.align ?? t.paper.align]}
              onValueChange={(v) => {
                if (v.length) change({ ...o, align: v[0] as CanvasTextAlign });
              }}
            >
              {["left", "center", "right"].map((x, i) => (
                <ToggleGroupItem key={x} value={x}>
                  {["Trái", "Giữa", "Phải"][i]}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
          {groups(papers, [o.paper ?? t.paper.id], (paper) =>
            change({ ...o, paper }),
          )}
          {groups(
            fonts,
            [o.font ?? t.paper.font],
            (font) => change({ ...o, font }),
            loaded,
          )}
        </>
      )}
    </div>
  );
}
