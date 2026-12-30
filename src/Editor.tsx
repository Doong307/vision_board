import { Wordmark } from "@/components/Wordmark";
import { useEffect, useMemo, useRef, useState } from "react";

import {
  CircleHelp,
  ImagePlus,
  ShieldCheck,
  Check,
  ChevronDown,
  ChevronRight,
  Smartphone,
  Download,
  Maximize2,
  LockKeyhole,
  LayoutGrid,
  RotateCcw,
  X,
  Flashlight,
  Camera,
  Plus,
} from "./components/icons";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { paint, readPhoto } from "./render";
import { sizes, deviceInsets } from "./devices";
import { compatible, prepare, type Options } from "./library";
import { Customize, Thumbnail } from "./Customize";

import "./editor.css";

type Photo = HTMLCanvasElement;
const sample = Promise.all(
  [0, 1, 2, 3, 4, 5].map((i) => readPhoto("/" + i + ".webp")),
);
export default function App() {
  const [demo, setDemo] = useState<Photo[]>([]),
    [photos, setPhotos] = useState<Photo[]>([]);
  const [style, setStyle] = useState("Editorial"),
    [lock, setLock] = useState(true);
  const [quotes, setQuotes] = useState(["", "", ""]),
    [panel, setPanel] = useState("Bố cục");
  const [options, change] = useState<Options>({});
  const writing = panel === "Chữ";

  const [modal, open] = useState(""),
    [busy, loading] = useState(false),
    [error, warn] = useState("");
  const [preset, setPreset] = useState(0),
    [custom, setCustom] = useState([1080, 2400]);
  const [w, h] = preset === -1 ? custom : (sizes[preset].slice(1) as number[]);
  const [draft, edit] = useState(["1080", "2400"]);
  const [a, b] = draft.map(Number);
  const valid =
    Number.isInteger(a) &&
    Number.isInteger(b) &&
    a >= 320 &&
    b > a &&
    b <= 4096 &&
    b <= a * 3 &&
    a * b <= 5000000;
  const canvas = useRef<HTMLCanvasElement>(null),
    picker = useRef<HTMLInputElement>(null);
  const [output, setOutput] = useState<{ file: File; url: string } | null>(
    null,
  );
  const [failed, fail] = useState(false),
    [retry, again] = useState(0);
  const ready = photos.length >= 2,
    images = ready ? photos : demo;
  const choices = useMemo(
    () => compatible(images.length || 6),
    [images.length],
  );
  const template = choices.find((t) => t.category === style) ?? choices[0];

  useEffect(() => {
    sample
      .then(setDemo)
      .catch(() => warn("Ảnh mẫu chưa hiện lên. Bạn cứ chọn ảnh của mình nhé."));
  }, []);
  useEffect(() => {
    let active = true,
      url = "";
    setOutput(null);
    fail(false);
    let exportTimer: number | undefined;
    const timer = setTimeout(async () => {
      try {
        if (!template) throw Error();
        const safe = deviceInsets[sizes[preset]?.[0]];
        const layout = safe ? { ...template, safe } : template;
        const assets = await prepare(
          template,
          options,
          quotes.some((q) => q.trim()),
          images,
        );
        if (!active) return;
        const preview = canvas.current!;
        preview.width = Math.min(540, w);
        preview.height = Math.round((preview.width * h) / w);
        paint(preview, images, layout, lock, quotes, options, assets, h / w);
        if (ready)
          exportTimer = window.setTimeout(() => {
            try {
              const c = document.createElement("canvas");
              c.width = w;
              c.height = h;
              paint(c, images, layout, lock, quotes, options, assets);
              c.toBlob((blob) => {
                c.width = c.height = 0;
                if (!active) return;
                if (!blob) {
                  fail(true);
                  return;
                }
                url = URL.createObjectURL(blob);
                setOutput({
                  file: new File([blob], "manifestopia.png", {
                    type: "image/png",
                  }),
                  url,
                });
              }, "image/png");
            } catch {
              fail(true);
            }
          }, 180);
      } catch {
        if (active) fail(true);
      }
    }, 60);
    return () => {
      active = false;
      clearTimeout(timer);
      clearTimeout(exportTimer);
      if (url) URL.revokeObjectURL(url);
    };
  }, [images, template, options, preset, lock, quotes, w, h, ready, retry]);

  async function add(files: File[]) {
    if (!files.length || busy) return;
    loading(true);
    warn("");
    const next = [...photos],
      messages = new Set<string>();
    for (const file of files) {
      if (next.length === 6) {
        messages.add("Đủ 6 ảnh rồi! Muốn đổi ảnh, bạn gỡ bớt một tấm nhé.");
        break;
      }
      const heic = /hei[cf]/i.test(file.type) || /\.hei[cf]$/i.test(file.name);
      try {
        if (
          !heic &&
          !/^image\/(jpeg|png|webp)$/i.test(file.type) &&
          !/\.(jpe?g|png|webp)$/i.test(file.name)
        )
          throw Error();
        next.push(await readPhoto(file));
      } catch {
        messages.add(
          heic
            ? "Máy bạn chưa đọc được ảnh HEIC/HEIF. Thử đổi sang JPG nhé."
            : "Mình đã bỏ qua ảnh không mở được. Bạn thử ảnh JPG, PNG hoặc WebP nhé.",
        );
      }
    }
    setPhotos(next);
    warn([...messages].join(" "));
    loading(false);
  }
  function download() {
    if (!output) return;
    const link = document.createElement("a");
    link.download = output.file.name;
    link.href = output.url;
    link.click();
  }
  async function save() {
    if (!output) return;
    const files = [output.file];
    try {
      if (
        navigator.maxTouchPoints > 0 &&
        window.isSecureContext &&
        navigator.canShare?.({ files })
      )
        await navigator.share({ files });
      else download();
    } catch (e) {
      if (e instanceof Error && e.name === "AbortError") return;
      download();
    }
    open("Lưu hình nền");
  }
  function reset() {
    setPhotos([]);
    setStyle("Editorial");
    setPreset(0);
    setLock(true);
    setQuotes(["", "", ""]);
    setPanel("Bố cục");
    change({});
    warn("");
    open("");
  }
  const mode = (
    <ToggleGroup
      className="mode"
      value={[lock ? "lock" : "home"]}
      onValueChange={(v) => {
        if (v.length) setLock(v[0] === "lock");
      }}
      aria-label="Loại màn hình"
    >
      <ToggleGroupItem value="lock">
        <LockKeyhole />
        Màn hình khóa
      </ToggleGroupItem>
      <ToggleGroupItem value="home">
        <LayoutGrid />
        Màn hình chính
      </ToggleGroupItem>
    </ToggleGroup>
  );
  const preview = (
    <section className="studio pattern-pink-stripe">
      {mode}
      <div className="stage">
        <svg
          className="doodle"
          viewBox="0 0 400 440"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path fill="var(--color-yellow)" d="M58 128Q58 104 42 103Q60 102 63 79Q62 101 79 103Q61 104 58 128ZM35 137q0-11-8-12 9 0 10-12 0 11 8 12-9 1-10 12Z" />
          <path d="M330 338C308 290 337 294 337 317C356 281 376 310 330 338M340 344l19-8M339 351l13-3" />
        </svg>
        <div
          className="phone"
          style={{
            aspectRatio: w + "/" + h,
            width: "min(68%, calc(var(--height) * " + w / h + "))",
          }}
        >
          <canvas ref={canvas} />
          <i />
          {lock ? (
            <>
              <div className="clock">09:41</div>
              <div className="tools">
                <Flashlight />
                <Camera />
              </div>
            </>
          ) : (
            <div className="dock">
              {["☎", "✉", "◉", "♫"].map((x) => (
                <span key={x}>{x}</span>
              ))}
            </div>
          )}
          <b />
        </div>
      </div>
      <div className="under">
        <Button
          variant="outline"
          onClick={() => {
            edit([String(w), String(h)]);
            open("Chọn điện thoại");
          }}
        >
          <Smartphone />
          {preset === -1 ? `Tùy chỉnh · ${w} × ${h} px` : sizes[preset][0]}
          <ChevronDown />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Phóng to"
          onClick={() => open("Xem trước")}
        >
          <Maximize2 />
        </Button>
      </div>
      <small>
        {ready
          ? "Đây là bản xem thử. Điện thoại có thể cắt bớt viền ảnh."
          : "Ảnh mẫu · Thử ghép ảnh của bạn nhé!"}
      </small>
    </section>
  );
  return (
    <>
      <header>
        <div>
          <Wordmark />
          <Button variant="ghost" onClick={() => open("Hướng dẫn")}>
            <CircleHelp />
            Hướng dẫn
          </Button>
        </div>
      </header>
      <main data-editing={photos.length > 0}>
        <section className="editor">
          <div className="intro">
            <h1>
              Tạo{" "}
              <em>
                vision board
                <svg viewBox="0 0 180 12" aria-hidden="true">
                  <path d="M1 9Q77 -6 176 5L179 9Q96 4 6 12Z" />
                </svg>
              </em>
            </h1>
            <p>Ghép những bức ảnh bạn yêu thích rồi lưu làm hình nền điện thoại.</p>
          </div>
          <div
            className="upload"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              void add(Array.from(e.dataTransfer.files));
            }}
          >
            <input
              ref={picker}
              type="file"
              multiple
              hidden
              accept="image/jpeg,image/png,image/webp,image/heic,image/heif,.heic,.heif"
              onChange={(e) => {
                void add(Array.from(e.target.files || []));
                e.target.value = "";
              }}
            />
            {photos.length ? (
              <>
                <div className="flex items-center justify-between">
                  <h2>Ảnh của bạn ({photos.length}/6)</h2>
                  <Button
                    disabled={busy}
                    variant="ghost"
                    onClick={() => open("Tạo mới")}
                  >
                    <RotateCcw />
                    Tạo mới
                  </Button>
                </div>
                <div className="strip">
                  {photos.map((img, i) => (
                    <div key={i}>
                      <canvas
                        ref={(el) => {
                          if (el) {
                            el.width = img.width * 0.12 || 1;
                            el.height = img.height * 0.12 || 1;
                            el.getContext("2d")!.drawImage(
                              img,
                              0,
                              0,
                              el.width,
                              el.height,
                            );
                          }
                        }}
                      />
                      <Button
                        disabled={busy}
                        aria-label={"Xóa ảnh " + (i + 1)}
                        size="icon-xs"
                        onClick={() => {
                          setPhotos(photos.filter((x) => x !== img));
                          warn("");
                        }}
                      >
                        <X />
                      </Button>
                    </div>
                  ))}
                  {photos.length < 6 && (
                    <Button
                      disabled={busy}
                      variant="outline"
                      aria-label="Thêm ảnh"
                      onClick={() => picker.current?.click()}
                    >
                      <Plus />
                    </Button>
                  )}
                </div>
                {!ready && <p>Thêm 1 tấm nữa là ghép được rồi!</p>}
              </>
            ) : (
              <div className="drop">
                <Button
                  size="lg"
                  disabled={busy}
                  onClick={() => picker.current?.click()}
                >
                  <ImagePlus data-icon="inline-start" />
                  Chọn ảnh
                </Button>
                <p>
                  Chọn 2–6 ảnh <span>·</span> JPG, PNG, WebP
                </p>
              </div>
            )}
            {busy && <p role="status">Đang mở ảnh của bạn…</p>}
            {error && <p role="alert">{error}</p>}
          </div>
          <section className="templates">
            <ToggleGroup
              className="mode tabs"
              aria-label="Tùy chỉnh"
              value={[panel]}
              onValueChange={(v) => {
                if (v.length) setPanel(v[0]);
              }}
            >
              {["Bố cục", "Nền", "Nhãn dán", "Chữ"].map((x) => (
                <ToggleGroupItem value={x} key={x}>
                  {x}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
            {panel === "Bố cục" && (
              <ToggleGroup
                className="choices"
                aria-label="Bố cục"
                value={[template?.category]}
                onValueChange={(v) => {
                  if (v.length) setStyle(v[0]);
                }}
              >
                {choices.map((t) => (
                  <ToggleGroupItem key={t.id} value={t.category} title={t.name}>
                    <div>
                      <Thumbnail images={images} t={t} />
                      {template === t && <Check />}
                    </div>
                    {t.category}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            )}
            {writing && (
              <div className="words">
                <h2>
                  Lời nhắn gửi mình <small>Tùy chọn</small>
                </h2>
                <FieldGroup>
                  {quotes.map((q, i) => (
                    <Field key={i} orientation="horizontal">
                      <Input
                        aria-label={"Câu " + (i + 1)}
                        placeholder={
                          [
                            "Mình cứ đi theo nhịp của mình",
                            "Dành thời gian cho điều mình mê",
                            "Hẹn mình ở Paris nhé!",
                          ][i]
                        }
                        value={q}
                        maxLength={96}
                        onChange={(e) =>
                          setQuotes(
                            quotes.map((x, j) =>
                              i === j ? e.target.value : x,
                            ),
                          )
                        }
                      />
                      <small>{q.length}/96</small>
                    </Field>
                  ))}
                </FieldGroup>
              </div>
            )}
            {template && panel !== "Bố cục" && (
              <Customize
                panel={panel}
                t={template}
                o={options}
                change={change}
              />
            )}
            {Object.keys(options).length > 0 && (
              <Button variant="ghost" onClick={() => change({})}>
                <RotateCcw />
                Dùng lại kiểu mặc định
              </Button>
            )}
          </section>
          <div className="actions">
            {failed && <span role="alert">Mình chưa ghép được ảnh. </span>}
            <Button
              size="lg"
              disabled={!failed && (!ready || !output || busy)}
              onClick={failed ? () => again(retry + 1) : save}
            >
              <Download />
              {failed
                ? "Thử lại"
                : ready && !output
                  ? "Đang ghép ảnh…"
                  : "Lưu hình nền"}
            </Button>
            <Button
              variant="link"
              aria-label="Quyền riêng tư"
              onClick={() => open("Quyền riêng tư")}
            >
              <ShieldCheck />
              <span>Ảnh chỉ được ghép trên máy bạn</span>
            </Button>
          </div>
        </section>
        {preview}
      </main>
      <Dialog
        open={!!modal}
        onOpenChange={(v) => {
          if (!v) open("");
        }}
      >
        <DialogContent className="max-h-[94dvh] overflow-auto">
          <DialogHeader>
            <DialogTitle>{modal}</DialogTitle>
            <DialogDescription className="sr-only">
              Manifestopia
            </DialogDescription>
          </DialogHeader>
          {modal === "Chọn điện thoại" && (
            <>
              {["iPhone", "Android"].map((group) => (
                <section key={group}>
                  <h2>{group}</h2>
                  {sizes.map(
                    ([name], i) =>
                      (name.startsWith("iPhone") ? "iPhone" : "Android") === group && (
                        <Button
                          className="w-full justify-between"
                          variant={preset === i ? "secondary" : "ghost"}
                          key={name}
                          onClick={() => {
                            setPreset(i);
                            open("");
                          }}
                        >
                          {name}
                          {preset === i && <Check />}
                        </Button>
                      ),
                  )}
                </section>
              ))}
              <h2>Tùy chỉnh</h2>
              <FieldGroup className="flex-row">
                {["Rộng", "Cao"].map((label, i) => (
                  <Field key={label}>
                    <FieldLabel>
                      {label} (px)
                      <Input
                        type="number"
                        value={draft[i]}
                        onChange={(e) =>
                          edit(
                            draft.map((x, j) => (i === j ? e.target.value : x)),
                          )
                        }
                      />
                    </FieldLabel>
                  </Field>
                ))}
              </FieldGroup>
              <small>
                Chọn ảnh dọc rộng ít nhất 320 px nhé. Chiều cao không quá 4096 px
                và không quá 3 lần chiều rộng. Giới hạn là 5 triệu pixel.
              </small>
              <Button
                disabled={!valid}
                onClick={() => {
                  setCustom([a, b]);
                  setPreset(-1);
                  open("");
                }}
              >
                Áp dụng
              </Button>
            </>
          )}
          {modal === "Tạo mới" && (
            <>
              <p>Làm lại từ đầu nhé? Bạn sẽ mất ảnh, lời nhắn và mọi chỉnh sửa trên bảng này. Ảnh gốc trên máy vẫn còn.</p>
              <Button onClick={reset}>Xóa và tạo mới</Button>
            </>
          )}
          {modal === "Xem trước" && (
            <canvas
              className="mx-auto max-h-[76dvh] max-w-full object-contain"
              ref={(el) => {
                const c = canvas.current;
                if (el && c) {
                  el.width = c.width;
                  el.height = c.height;
                  el.getContext("2d")!.drawImage(c, 0, 0);
                }
              }}
            />
          )}
          {modal === "Quyền riêng tư" && (
            <>
              <p>
                Mình ghép ảnh ngay trên máy bạn. Ảnh và lời nhắn chỉ nằm trong bộ
                nhớ của trang và không gửi lên máy chủ. Nhớ lưu hình nền trước khi
                tải lại trang nhé, vì lúc đó bản đang làm sẽ mất.
              </p>
              <p>
                Khi chia sẻ, bạn chọn ứng dụng nhận ảnh. Dịch vụ lưu trữ web có
                thể ghi lại địa chỉ IP, thời gian truy cập và trình duyệt của bạn.
              </p>
            </>
          )}
          {modal === "Hướng dẫn" && (
            <>
              <p>1. Chọn 2–6 tấm ảnh bạn thích. Với 5–6 tấm, bạn có nhiều bố cục nhất.</p>
              <p>
                2. Chọn bố cục hợp gu rồi vào mục Chữ để nhắn mình vài lời nếu thích.
                Chọn dòng điện thoại ngay dưới bản xem thử.
              </p>
              <p>
                3. Nhấn Lưu hình nền để lưu vision board dưới dạng PNG. Đồng hồ và biểu tượng chỉ hiện
                khi xem thử. Điện thoại có thể phóng to hoặc cắt bớt ảnh.
              </p>
              <a
                href="https://github.com/Doong307/vision_board/issues/new"
                target="_blank"
                rel="noreferrer"
              >
                Góp ý trên GitHub (nhớ giữ ảnh riêng tư cho mình nhé){" "}
                <ChevronRight className="inline size-4" />
              </a>
            </>
          )}
          {modal === "Lưu hình nền" && output && (
            <>
              <p>
                Hình nền của bạn sẵn sàng rồi!
              </p>
              <p>
                <strong>iPhone</strong> · Chọn Lưu hình ảnh hoặc lưu từ Tệp vào
                Ảnh, rồi vào Cài đặt → Hình nền.
              </p>
              <p>
                <strong>Android</strong> · Mở ảnh trong Thư viện → Đặt làm hình nền.
              </p>
              <p>
                Nếu chưa lưu được, bạn thử mở trang bằng Safari hoặc Chrome
                rồi chọn lại ảnh nhé.
              </p>
              <Button onClick={download}>Tải lại PNG</Button>
              <a target="_blank" rel="noreferrer" href={output.url}>
                Mở ảnh để nhấn giữ và lưu
              </a>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
