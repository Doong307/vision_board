import { chromium, webkit, devices } from "playwright";
import assert from "node:assert/strict";
import sharp from "sharp";
import { sizes } from "./src/devices.ts";
const origin = process.env.TEST_ORIGIN ?? "http://localhost:5173";
const safari = process.env.BROWSER === "webkit";
const browser = safari
  ? await webkit.launch()
  : await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage(
    safari
      ? devices["iPhone 13"]
      : process.env.MOBILE
        ? devices["Pixel 7"]
        : undefined,
  );
  page.setDefaultTimeout(20000);
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "canShare", { value: () => false }),
  );
  page.on("pageerror", console.error);
  await page.goto(origin, { waitUntil: "networkidle" });
  const button = (name) => page.getByText(name, { exact: true });
  const shot = async (width) => {
    await page.setViewportSize({ width, height: 820 });
    await page.waitForTimeout(300);
    await sharp(await page.screenshot())
      .resize({ width: Math.min(width, 850) })
      .toFile("/tmp/manifestopia-" + (safari ? "webkit" : "") + width + ".png");
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
  };
  await shot(1280);
  await shot(360);
  assert(await button("Lưu hình nền").isDisabled());
  const network = [];
  page.on("request", (r) => {
    if (r.url().startsWith("http")) network.push(r.url());
  });
  const files = Array.from({ length: 6 }, (_, i) => "public/" + i + ".webp");
  const upload = (paths) => page.locator("[type=file]").setInputFiles(paths);
  const save = async (w, h) => {
    await button("Lưu hình nền")
      .waitFor()
      .catch(async (error) => {
        console.log(await page.locator("body").innerText({ timeout: 2000 }));
        throw error;
      });
    if (safari) {
      // Mobile WebKit can open the file instead of emitting a download event.
      await button("Lưu hình nền").click();
      const info = await page
        .locator('[role=dialog] a[href^="blob:"]')
        .evaluate(async (link) => {
          const blob = await (await fetch(link.href)).blob();
          const image = new Image();
          image.src = link.href;
          await image.decode();
          return [blob.type, image.naturalWidth, image.naturalHeight];
        });
      assert.deepEqual(info, ["image/png", w, h]);
    } else {
      const [download] = await Promise.all([
        page.waitForEvent("download"),
        button("Lưu hình nền").click(),
      ]);
      const meta = await sharp(await download.path()).metadata();
      assert.deepEqual([meta.format, meta.width, meta.height], ["png", w, h]);
    }
    await page.locator("[role=dialog]").waitFor();
    await page.keyboard.press("Escape");
    await page.locator("[role=dialog]").waitFor({ state: "hidden" });
  };
  await upload(files.slice(0, 2));
  for (let n = 2; n <= 6; n++) {
    if (n > 2) await upload([files[n - 1]]);
    for (const name of [
      "Editorial",
      "Mosaic",
      "Scrapbook",
      ...(n >= 5 ? ["Calendar", "Journal", "Diary"] : []),
    ]) {
      console.log(n, name);
      await button(name).click();
      await save(1080, 2400);
    }
  }
  await button("Nền").click();
  assert.equal(await page.locator(".library img").count(), 28);
  await page.getByLabel("Nơ trên giấy kem").click();
  await save(1080, 2400);
  await page.getByLabel("Mint Gingham").click();
  await button("Nhãn dán").click();
  assert.equal(await page.locator(".library img").count(), 37);
  await page.getByLabel("Nơ anh đào").waitFor();
  const rainbow = page.getByLabel("Rainbow");
  for (const pressed of ["true", "false"]) {
    await rainbow.click();
    assert.equal(await rainbow.getAttribute("aria-pressed"), pressed);
  }
  await shot(390);
  await button("Chữ").click();
  await page.setViewportSize({ width: 320, height: 820 });
  const firstQuote = page.getByLabel("Câu 1");
  assert(
    await firstQuote.evaluate(
      (input) => input.clientWidth >= input.parentElement.clientWidth * 0.75,
    ),
    "The character counter must leave room for the note on narrow screens",
  );
  const samples = [
    "Tôi đang trở thành phiên bản tốt đẹp nhất của chính mình.",
    "2027 — Một năm rực rỡ, tự do và hạnh phúc.",
    "Ắ Ằ Ẳ Ẵ Ặ Ấ Ầ Ẩ Ẫ Ậ Ế Ề Ể Ễ Ệ Ố Ồ Ổ Ỗ Ộ Ớ Ờ Ở Ỡ Ợ Ứ Ừ Ử Ữ Ự Đ",
  ];
  for (const [i, q] of samples.entries())
    await page.getByLabel("Câu " + (i + 1)).fill(q);
  await button("Mali").click();
  await button("Bố cục").click();
  await button("Journal").click();
  await button("Chữ").click();
  assert.equal(await page.getByLabel("Câu 1").inputValue(), samples[0]);
  await shot(430);
  await save(1080, 2400);
  await button("Dùng lại kiểu mặc định").click();
  await button("Màn hình chính").click();
  await button("Chữ").click();
  await page.getByLabel("Câu 1").fill("Tôi yêu cuộc sống mỗi ngày");
  for (const [name, w, h] of sizes) {
    console.log(name);
    await page.locator(".under button").first().click();
    await page
      .locator("[role=dialog] button")
      .filter({ hasText: new RegExp("^" + name.replaceAll("+", "\\+") + "$") })
      .first()
      .click();
    assert.equal(await page.locator(".under button").first().innerText(), name);
    await save(w, h);
  }
  await page.locator(".under button").first().click();
  const fields = page.locator("input[type=number]");
  await fields.first().fill("4000");
  assert(await button("Áp dụng").isDisabled());
  await fields.first().fill("720");
  await fields.last().fill("1600");
  await button("Áp dụng").click();
  await save(720, 1600);
  await button("Tạo mới").click();
  await button("Xóa và tạo mới").click();
  assert(await button("Lưu hình nền").isDisabled());
  const invalid = {
    name: "error.heic",
    mimeType: "image/heic",
    buffer: Buffer.from("broken"),
  };
  await upload([
    invalid,
    ...(await Promise.all(
      [...files, files[0]].map(async (name) => ({
        name: name.slice(7),
        mimeType: "image/webp",
        buffer: await (await import("node:fs/promises")).readFile(name),
      })),
    )),
  ]);
  const message = await page.locator("[role=alert]").innerText();
  assert(message.includes("HEIC") && message.includes("6 ảnh"));
  await save(1080, 2400);
  assert(
    network.every(
      (url) => url.startsWith(origin + "/") && /\.(woff2|svg)$/.test(url),
    ),
  );
  await page.evaluate(async (samples) => {
    const lib = await import("/src/library.ts");
    const { paint, readPhoto } = await import("/src/render.ts");
    const photos = await Promise.all(
      Array.from({ length: 6 }, (_, i) => readPhoto("/" + i + ".webp")),
    );
    const c = document.createElement("canvas");
    c.width = 540;
    c.height = 1200;
    for (const font of lib.fonts) {
      const t = lib.compatible(6)[0],
        o = { font: font.id };
      const a = await lib.prepare(t, o, true, photos);
      if (a.family === "serif") throw Error(font.name);
      paint(c, photos, t, true, samples, o, a);
    }
    const keys = ["templates", "fonts", "papers", "backgrounds", "stickers"];
    for (const key of keys) {
      const x = {
        ...lib[key][0],
        id: "temporary",
        name: "Temporary",
        category: "Temporary",
      };
      lib[key].push(...lib.registry({ version: 1, items: [x] }, () => true));
    }
    const devices = await import("/src/devices.ts");
    devices.sizes.push(["Android QA", 720, 1440]);
    try {
      const t = lib.compatible(5).find((t) => t.id === "temporary");
      const o = {
        background: "temporary",
        stickers: ["temporary"],
        font: "temporary",
        paper: "temporary",
      };
      const a = await lib.prepare(t, o, true, photos);
      if (
        !a.tile ||
        !a.icons[0] ||
        a.family === "serif" ||
        a.surface.id !== "temporary"
      )
        throw Error("Registry extension failed");
      const [, w, h] = devices.sizes.at(-1);
      c.width = w;
      c.height = h;
      paint(c, photos, t, true, samples, o, a);
      if (!c.toDataURL().startsWith("data:image/png"))
        throw Error("Temporary export");
    } finally {
      for (const key of keys) lib[key].pop();
      devices.sizes.pop();
    }
  }, samples);
  console.log("PNG and asset checks passed");
} finally {
  await browser.close();
}
