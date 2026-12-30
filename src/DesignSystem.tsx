import { Wordmark } from "@/components/Wordmark";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { FieldGroup, Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Check, Maximize2, RotateCcw, ImagePlus, Download, LockKeyhole, LayoutGrid, Smartphone } from "@/components/icons";

const colors = [
  "primary", "pink", "pink-soft", "blue", "blue-soft", "navy", "green", "yellow",
  "canvas", "surface", "ink", "text-secondary", "border", "rose-dark", "pearl", "error",
];
const patterns = {
  "Sọc hồng": "pattern-pink-stripe",
  "Sọc xanh": "pattern-blue-stripe",
  "Nơ": "pattern-ribbon",
};
const initial = "Ước mơ của tớ";

function Palette() {
  const [message, setMessage] = useState("");
  const theme = getComputedStyle(document.documentElement);
  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setMessage("Đã sao chép " + value);
    } catch {
      setMessage("Mã màu để sao chép thủ công là " + value);
    }
  }
  return (
    <section id="colors" className="grid gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2>Bảng màu</h2>
        <small role="status">{message || "Chọn màu để sao chép mã HEX"}</small>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
        {colors.map(name => {
          const value = theme.getPropertyValue("--color-" + name).trim();
          return (
            <Button variant="ghost" key={name} className="h-auto flex-col items-stretch gap-1 rounded-md p-1" onClick={() => copy(value)}>
              <span style={{ background: value }} className="mb-1 h-20 rounded-sm border" />
              <span className="text-left text-xs">{name}</span>
              <small className="text-left font-mono">{value}</small>
            </Button>
          );
        })}
      </div>
    </section>
  );
}

function Playground() {
  const [title, setTitle] = useState(initial);
  const [pattern, select] = useState<keyof typeof patterns>("Sọc xanh");
  const invalid = !title.trim();
  const sample = (
    <div className={patterns[pattern]}>
      <div className="grid min-h-48 place-items-center px-6 py-10">
        <p className="quote max-w-full rounded-lg bg-card px-6 py-4 text-center wrap-anywhere text-navy shadow-paper">{title.trim() || "…"}</p>
      </div>
    </div>
  );
  return (
    <section id="components" className="grid gap-5">
      <h2>Thành phần giao diện</h2>
      <div className="grid items-start gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Thiệp điều ước</CardTitle>
            <CardDescription>Thử nhập lời nhắn và chọn nền cho thiệp.</CardDescription>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              <Field data-invalid={invalid || undefined}>
                <FieldLabel htmlFor="wish">Lời nhắn</FieldLabel>
                <Input id="wish" value={title} maxLength={60} aria-invalid={invalid} aria-describedby={invalid ? "wish-error" : undefined} onChange={e => setTitle(e.target.value)} />
                {invalid && <FieldError id="wish-error">Nhập lời nhắn để xem trước.</FieldError>}
              </Field>
              <Field>
                <FieldLabel id="pattern-label">Họa tiết</FieldLabel>
                <ToggleGroup aria-labelledby="pattern-label" value={[pattern]} onValueChange={v => {
                  if (v.length) select(v[0] as keyof typeof patterns);
                }}>
                  {Object.keys(patterns).map(name => <ToggleGroupItem key={name} value={name}>{name}</ToggleGroupItem>)}
                </ToggleGroup>
              </Field>
            </FieldGroup>
          </CardContent>
          <CardFooter className="flex-wrap gap-2">
            <Dialog>
              <DialogTrigger render={<Button disabled={invalid} />}>
                <Maximize2 data-icon="inline-start" />Xem trước
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Thiệp điều ước</DialogTitle>
                  <DialogDescription>{pattern}</DialogDescription>
                </DialogHeader>
                {sample}
              </DialogContent>
            </Dialog>
            <Button variant="secondary" onClick={() => {setTitle(initial); select("Sọc xanh");}}>
              <RotateCcw data-icon="inline-start" />Đặt lại
            </Button>
          </CardFooter>
        </Card>
        <Card>
          <CardHeader><CardTitle>Bản xem trước</CardTitle></CardHeader>
          <CardContent>{sample}</CardContent>
          <CardFooter className="flex-wrap gap-3">
            <Button variant="outline" disabled><Spinner data-icon="inline-start" />Đang tải</Button>
            <Button variant="ghost" render={<a href="/" />}>Mở trình chỉnh sửa</Button>
          </CardFooter>
        </Card>
      </div>
    </section>
  );
}

export default function DesignSystem() {
  return (
    <main className="mx-auto grid w-[92%] max-w-6xl gap-12 pb-16">
      <nav className="flex flex-wrap items-center justify-between gap-4 pt-3 text-sm font-medium">
        <a href="/"><Wordmark /></a>
        <div className="flex flex-wrap gap-5">
          <a href="#colors">Màu sắc</a><a href="#type">Kiểu chữ</a><a href="#components">Thành phần</a>
        </div>
      </nav>
      <header className="pattern-pink-stripe grid place-items-center rounded-lg border px-4 py-10">
        <div className="relative rounded-lg border bg-card px-6 py-8 text-center shadow-paper sm:px-16">
          <img src="/assets/retro-coquette/assets/stickers/little-joys/cherry-bow.png" alt="" className="absolute -top-11 left-1/2 size-20 -translate-x-1/2 -rotate-6" />
          <h1 className="display text-primary">Design System</h1>
          <p className="mt-2 font-medium text-navy">Strawberry &amp; Blueberry · V2.2</p>
        </div>
      </header>
      <Palette />
      <section id="type" className="grid gap-5">
        <h2>Kiểu chữ</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader><CardTitle>Great Vibes</CardTitle><CardDescription>Chữ trang trí và trích dẫn · 400</CardDescription></CardHeader>
            <CardContent className="grid gap-3">
              <p className="script-title">Ước mơ của tớ</p>
              <p className="quote text-primary">Tự do và yêu thương</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Plus Jakarta Sans</CardTitle><CardDescription>Tiêu đề · 600–700 / Nội dung · 400 / Nhãn · 500–600</CardDescription></CardHeader>
            <CardContent className="grid gap-3">
              <p className="text-xl font-bold">Điều tớ mong muốn</p>
              <p className="font-semibold">Chọn ảnh cho bảng ước mơ</p>
              <small>Chọn 2–6 ảnh · JPG, PNG, WebP</small>
            </CardContent>
          </Card>
        </div>
      </section>
      <Playground />
      <section className="grid gap-5">
        <h2>Họa tiết và khung ảnh</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {Object.entries(patterns).map(([name, className], i) => (
            <figure key={name} className="grid gap-2">
              <div className={className}>
                <div className="relative mx-auto my-8 aspect-3/2 w-2/3 -rotate-3 shadow-paper">
                  <img className="size-full object-cover" src={`/${i}.webp`} alt="" />
                  <img className="absolute inset-0 size-full" src="/assets/frames/postcard.svg" alt="" />
                </div>
              </div>
              <figcaption className="text-sm font-medium">{name} · Postcard</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="grid gap-5">
        <h2>Khoảng cách và bo góc</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex items-end justify-between gap-1">
            {[1, 2, 3, 4, 6, 8, 12, 16].map(step => (
              <div key={step} className="grid justify-items-center gap-2">
                <span className="w-5 rounded-t-sm bg-navy" style={{height: `var(--space-${step})`}} />
                <small>{step * 4}px</small>
              </div>
            ))}
          </div>
          <div className="flex justify-between gap-2">
            {["sm", "md", "lg", "pill"].map(radius => (
              <div className="grid flex-1 gap-2 text-center" key={radius}>
                <span className="h-16 border border-navy bg-blue-soft" style={{borderRadius: `var(--radius-${radius})`}} />
                <small>{radius}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-4">
        <h2>Biểu tượng Iconfolk</h2>
        {[16,20,24].map(size => (
          <div key={size} className="flex flex-wrap items-center gap-4">
            <small>{size} px</small>
            {[ImagePlus,Download,LockKeyhole,LayoutGrid,Smartphone,Maximize2,Check].map((Icon,i) => <Icon key={i} width={size} height={size} />)}
          </div>
        ))}
      </section>
    </main>
  );
}
