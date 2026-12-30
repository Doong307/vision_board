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
  TemplateGrid,
  PaintBucket,
  Star,
  Note,
  Call,
  Mail,
  Globe,
  Music,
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
  ["sample-travel.jpg", "sample-flowers.jpg", "sample-food.jpg", "sample-mountains.jpg", "sample-home.jpg", "sample-driving.jpg"].map((name) => readPhoto("/" + name)),
);
export default function App() {
  const [demo, setDemo] = useState<Photo[]>([]),
    [photos, setPhotos] = useState<Photo[]>([]);
  const [style, setStyle] = useState("Editorial"),
    [lock, setLock] = useState(true);
  const [quotes, setQuotes] = useState(["", "", "", ""]),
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
  const [replaceIndex, setReplaceIndex] = useState<number | null>(null);
  const [slotMenuIndex, setSlotMenuIndex] = useState<number | null>(null);
  const stickerDrag = useRef<string | null>(null);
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
      .catch(() => warn("Ảnh mẫu chưa hiện lên. Cậu chọn ảnh của cậu nhé."));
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

  async function add(files: File[], targetIndex: number | null = null) {
    if (!files.length || busy) return;
    loading(true);
    warn("");
    const next = [...photos],
      messages = new Set<string>();
    for (const file of files) {
      if (targetIndex !== null && next[targetIndex]) {
        try {
          const heic = /hei[cf]/i.test(file.type) || /\.hei[cf]$/i.test(file.name);
          if (!heic && !/^image\/(jpeg|png|webp)$/i.test(file.type) && !/\.(jpe?g|png|webp)$/i.test(file.name)) throw Error();
          next[targetIndex] = await readPhoto(file);
          targetIndex = null;
          continue;
        } catch {
          messages.add("Tớ chưa mở được ảnh này. Cậu thử ảnh JPG, PNG hoặc WebP nhé.");
          targetIndex = null;
          continue;
        }
      }
      if (next.length === 6) {
        messages.add("Đủ 6 ảnh rồi! Muốn đổi ảnh, cậu xóa bớt một tấm nhé.");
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
            ? "Máy cậu chưa mở được ảnh HEIC/HEIF. Cậu thử đổi sang JPG nhé."
            : "Tớ bỏ qua ảnh chưa mở được. Cậu thử ảnh JPG, PNG hoặc WebP nhé.",
        );
      }
    }
    setPhotos(next);
    warn([...messages].join(" "));
    loading(false);
  }
  function movePhoto(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= photos.length) return;
    const next = [...photos];
    [next[index], next[target]] = [next[target], next[index]];
    setPhotos(next);
  }
  function choosePhoto(index?: number) {
    setReplaceIndex(index ?? null);
    picker.current?.click();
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
    setQuotes(["", "", "", ""]);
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
          <canvas ref={canvas}
            role="img"
            aria-label={ready ? "Bản xem thử vision board với ảnh cậu đã chọn" : "Bản xem thử với ảnh mẫu"}
            onPointerDown={(e) => {
              const items = options.stickerItems;
              if (!items?.length || panel !== "Nhãn dán") return;
              const rect = e.currentTarget.getBoundingClientRect();
              const x = (e.clientX - rect.left) / rect.width;
              const y = (e.clientY - rect.top) / rect.height;
              const hit = [...items].reverse().find((item) => Math.abs(item.x - x) < 0.14 && Math.abs(item.y - y) < 0.14);
              if (!hit) return;
              stickerDrag.current = hit.key;
              e.currentTarget.setPointerCapture(e.pointerId);
              e.preventDefault();
            }}
            onPointerMove={(e) => {
              if (!stickerDrag.current || !canvas.current) return;
              const rect = canvas.current.getBoundingClientRect();
              const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
              const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
              change({ ...options, stickerItems: options.stickerItems?.map((item) => item.key === stickerDrag.current ? { ...item, x, y } : item) });
            }}
            onPointerUp={() => { stickerDrag.current = null; }}
            style={{ touchAction: "none", cursor: panel === "Nhãn dán" ? "grab" : undefined }} />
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
              <span><Call /></span>
              <span><Mail /></span>
              <span><Globe /></span>
              <span><Music /></span>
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
          ? "Đây là bản xem thử. Điện thoại có thể cắt bớt viền ảnh nhé."
          : "Ảnh mẫu · Cậu thử ghép ảnh của cậu nhé!"}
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
      <a className="skip-link" href="#main-content">Đến nội dung chính</a>
      <main id="main-content" data-editing={photos.length > 0}>
        <section className="editor">
          <div className="intro">
            <div className="intro-sparkles" aria-hidden="true">
              <span>✦</span><span>✧</span><span>✦</span>
            </div>
            <h1>
              Manifest điều cậu mơ. {" "}
              <em>Vision board của riêng cậu.</em>
            </h1>
            <p>Gom những điều cậu muốn hướng tới thành hình nền để mỗi ngày đều nhớ về chúng.</p>
          </div>
          <div
            className="upload"
            aria-busy={busy}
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
                void add(Array.from(e.target.files || []), replaceIndex);
                setReplaceIndex(null);
                e.target.value = "";
              }}
            />
            <div className="upload-heading">
              <div>
                <h2>Ảnh của cậu ({photos.length}/6)</h2>
                <p>Chạm ô để thêm hoặc chọn lại ảnh · Giữ thứ tự như trên board</p>
              </div>
              {photos.length > 0 && <Button disabled={busy} variant="ghost" onClick={() => open("Tạo mới")}><RotateCcw /> Tạo mới</Button>}
            </div>
            <div className="strip" aria-label="Sắp xếp ảnh cho vision board">
              {Array.from({ length: 6 }, (_, i) => {
                const img = photos[i];
                return (
                  <div className={img ? "photo-slot filled" : "photo-slot"} key={i}>
                    <Button className="slot-image" disabled={busy} variant="ghost" aria-label={img ? `Ảnh ${i + 1}, mở thao tác` : `Thêm ảnh ${i + 1}`} onClick={() => img ? (setSlotMenuIndex(i), open(`Ảnh ${i + 1}`)) : choosePhoto(i)}>
                      {img ? <canvas ref={(el) => { if (el) { el.width = 96; el.height = 96; el.getContext("2d")?.drawImage(img, 0, 0, 96, 96); } }} /> : <Plus />}
                    </Button>
                  </div>
                );
              })}
            </div>
            <Button className="choose-photos" size="lg" disabled={busy} onClick={() => choosePhoto()}>
              <ImagePlus /> {photos.length ? "Thêm ảnh" : "Chọn ảnh"}
            </Button>
            {!ready && photos.length > 0 && <p>Thêm {2 - photos.length} ảnh nữa là tớ ghép được rồi!</p>}
            {busy && <p role="status">Tớ đang mở ảnh của cậu…</p>}
            {error && <p role="alert">{error}</p>}
          </div>
          <section className="templates">
            <div className="action-intro">
              <span className="action-intro-sparkle" aria-hidden="true">✦</span>
              <div><h2>Chỉnh board của cậu</h2><p>Chạm một mục để bắt đầu</p></div>
            </div>
            <ToggleGroup
              className="mode tabs"
              aria-label="Tùy chỉnh"
              value={[panel]}
              onValueChange={(v) => {
                if (v.length) setPanel(v[0]);
              }}
            >
              {[
                { label: "Bố cục", Icon: TemplateGrid },
                { label: "Nền", Icon: PaintBucket },
                { label: "Nhãn dán", Icon: Star },
                { label: "Chữ", Icon: Note },
              ].map(({ label, Icon }) => (
                <ToggleGroupItem value={label} key={label}>
                  <Icon className="size-[18px]" />
                  {label}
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
                  Lời nhắn gửi cậu <small>Tùy chọn</small>
                </h2>
                <FieldGroup>
                  {quotes.map((q, i) => (
                    <Field key={i} orientation="horizontal">
                      <Input
                        aria-label={"Câu " + (i + 1)}
                        placeholder={
                          [
                            "Chậm cũng được, miễn là cậu đừng dừng lại",
                            "Mọi nỗ lực rồi sẽ được đền đáp",
                            "You can do it!",
                            "Mình thu hút những điều tốt đẹp đến với mình",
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
            {failed && <span role="alert">Tớ chưa ghép được ảnh. </span>}
            <Button
              size="lg"
              disabled={!failed && (!ready || !output || busy)}
              onClick={failed ? () => again(retry + 1) : save}
            >
              <Download />
              {failed
                ? "Thử lại"
                : ready && !output
                  ? "Tớ đang ghép ảnh…"
                  : "Lưu hình nền"}
            </Button>
            <Button
              variant="link"
              aria-label="Quyền riêng tư"
              onClick={() => open("Quyền riêng tư")}
            >
              <ShieldCheck />
              <span>Ảnh chỉ được ghép trên máy cậu</span>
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
          {modal.startsWith("Ảnh ") && slotMenuIndex !== null && photos[slotMenuIndex] && (
            <div className="slot-sheet-actions">
              <Button className="w-full justify-start" onClick={() => { choosePhoto(slotMenuIndex); open(""); }}><ImagePlus /> Chọn lại ảnh này</Button>
              <Button className="w-full justify-start" disabled={slotMenuIndex === 0} onClick={() => { movePhoto(slotMenuIndex, -1); open(""); }}><ChevronRight className="point-left" /> Đưa sang trái</Button>
              <Button className="w-full justify-start" disabled={slotMenuIndex === photos.length - 1} onClick={() => { movePhoto(slotMenuIndex, 1); open(""); }}><ChevronRight /> Đưa sang phải</Button>
              <Button className="w-full justify-start" variant="destructive" onClick={() => { setPhotos(photos.filter((_, index) => index !== slotMenuIndex)); setSlotMenuIndex(null); warn(""); open(""); }}><X /> Xóa ảnh</Button>
            </div>
          )}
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
                Cậu chọn ảnh dọc rộng ít nhất 320 px nhé. Chiều cao không quá 4096 px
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
              <p>Bắt đầu một bảng mới nhé? Ảnh, lời nhắn và các chỉnh sửa trong bảng hiện tại sẽ bị xóa. Ảnh gốc trên máy cậu vẫn còn.</p>
              <Button onClick={reset}>Xóa bảng hiện tại</Button>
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
                Tớ ghép ảnh ngay trên máy cậu. Ảnh và lời nhắn chỉ nằm trong bộ
                nhớ của trang và không gửi lên máy chủ. Nhớ lưu hình nền trước khi
                tải lại trang nhé, vì lúc đó bản đang làm sẽ mất.
              </p>
              <p>
                Khi chia sẻ, cậu chọn ứng dụng nhận ảnh. Dịch vụ lưu trữ web có
                thể ghi lại địa chỉ IP, thời gian truy cập và trình duyệt của cậu.
              </p>
            </>
          )}
          {modal === "Hướng dẫn" && (
            <>
              <p>1. Chọn 2–6 tấm ảnh cậu thích. Với 5–6 tấm, cậu sẽ có nhiều bố cục nhất.</p>
              <p>
                2. Chọn bố cục hợp gu rồi vào mục Chữ để gửi cậu vài lời nếu thích.
                Cậu có thể chọn dòng điện thoại ngay dưới bản xem thử.
              </p>
              <p>
                3. Nhấn Lưu hình nền để lưu vision board dưới dạng PNG. Đồng hồ và biểu tượng chỉ hiện
                khi xem thử. Điện thoại có thể phóng to hoặc cắt bớt ảnh nhé.
              </p>
              <a
                href="https://github.com/Doong307/vision_board/issues/new"
                target="_blank"
                rel="noreferrer"
              >
                Góp ý trên GitHub (nhớ giữ ảnh riêng tư của cậu nhé){" "}
                <ChevronRight className="inline size-4" />
              </a>
            </>
          )}
          {modal === "Lưu hình nền" && output && (
            <>
              <p>
                Vision board của cậu sẵn sàng rồi ✨
              </p>
              <p>
                <strong>iPhone</strong> · Cậu chọn Lưu hình ảnh hoặc lưu từ Tệp vào
                Ảnh, rồi vào Cài đặt → Hình nền.
              </p>
              <p>
                <strong>Android</strong> · Cậu mở ảnh trong Thư viện → Đặt làm hình nền.
              </p>
              <p>
                Nếu chưa lưu được, cậu thử mở trang bằng Safari hoặc Chrome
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
