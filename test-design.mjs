import { chromium } from "playwright";
import assert from "node:assert/strict";

const origin = process.env.TEST_ORIGIN ?? "http://localhost:5173";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.setDefaultTimeout(5000);
  for (const route of ["/design-system", "/"]) {
    await page.goto(origin + route);
    await page.locator("h1").waitFor();
    const logo = page.getByAltText("Manifestopia");
    await logo.evaluate(img => img.decode());
    assert.equal(await logo.evaluate(img => img.naturalWidth), 2172);
    assert.match(await page.locator("body").evaluate(el => getComputedStyle(el).fontFamily), /Plus Jakarta Sans/);
    const script = page.locator(route === "/" ? ".intro em" : ".display");
    assert.deepEqual(await script.evaluate(el => {
      const style = getComputedStyle(el);
      return [style.fontFamily.includes("Imperial Script"), style.fontWeight, style.fontStyle];
    }), [true, "400", "normal"]);
    for (const width of [320, 360, 820, 1280]) {
      await page.setViewportSize({ width, height: 920 });
      await page.evaluate(() => document.fonts.ready);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      console.log(route, width, {overflow});
      if (process.env.DESIGN_SCREENSHOTS && width !== 320) {
        await page.screenshot({path: "/private/tmp/" + (route === "/" ? "editor" : "guide") + width + ".png",fullPage:true});
      }
      assert.equal(overflow, 0);
    }
    if (route === "/") continue;
    const contrasts = await page.evaluate(() => {
      const theme = getComputedStyle(document.documentElement);
      function luminance(name) {
        const hex = theme.getPropertyValue("--color-" + name).trim();
        const [r,g,b] = hex.slice(1).match(/../g).map(pair => {
          const c = parseInt(pair,16) / 255;
          return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126*r + 0.7152*g + 0.0722*b;
      }
      return [
        ["ink","canvas"], ["text-secondary","canvas"], ["primary","canvas"],
        ["on-primary","primary"], ["on-secondary","secondary"],
        ["navy","selected-bg"], ["error","surface"], ["success","surface"],
      ].map(([fg,bg]) => {
        const a = luminance(fg), b = luminance(bg);
        return [fg, bg, (Math.max(a,b)+0.05)/(Math.min(a,b)+0.05)];
      });
    });
    for (const [fg,bg,ratio] of contrasts) assert.ok(ratio >= 4.5, fg + "/" + bg + " " + ratio);

    const fonts = await page.evaluate(async () =>
      Promise.all(['400 44px "Imperial Script"', '700 32px "Plus Jakarta Sans Variable"', '500 14px "Plus Jakarta Sans Variable"'].map(async font =>
        (await document.fonts.load(font, "Ước mơ của mình · Tự do và yêu thương · Điều mình mong muốn")).length)));
    assert.ok(fonts.every(n => n >= 2));
    await page.getByText("#B52D43", {exact:true}).waitFor();
    const input = page.getByLabel("Lời nhắn");
    const preview = page.getByRole("button", {name:"Xem trước"});
    await input.fill("");
    assert.ok(await preview.isDisabled());
    await input.fill("Tự do và yêu thương");
    await page.getByText("Nơ", {exact:true}).click();
    await preview.focus();
    await page.keyboard.press("Enter");
    await page.getByRole("dialog").getByText("Tự do và yêu thương").waitFor();
    await page.keyboard.press("Escape");
    await page.getByRole("dialog").waitFor({state:"hidden"});
    await page.getByText("Đặt lại").click();
    assert.equal(await input.inputValue(),"Ước mơ của mình");
  }
} finally {
  await browser.close();
}
