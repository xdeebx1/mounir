import puppeteer from "puppeteer-core";
import fs from "node:fs";

const OUT = "/downloads/shots";
fs.mkdirSync(OUT, { recursive: true });
const BASE = "http://127.0.0.1:3000";

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--font-render-hinting=none", "--hide-scrollbars"],
});

async function shoot(label, width, height, dpr) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: dpr });
  const routes = [
    { path: "/", name: "home" },
    { path: "/sources", name: "sources" },
    { path: "/album/shbabik", name: "album-stub" },
  ];
  for (const r of routes) {
    await page.goto(BASE + r.path, { waitUntil: "networkidle0", timeout: 60000 });
    await page.evaluate(() => document.fonts.ready);
    await new Promise((res) => setTimeout(res, 700));
    await page.screenshot({ path: `${OUT}/${label}-${r.name}-full.png`, fullPage: true });
    const dims = await page.evaluate(() => ({
      h: document.documentElement.scrollHeight,
      w: document.documentElement.scrollWidth,
      sw: window.innerWidth,
    }));
    console.log(label, r.name, JSON.stringify(dims));
    if (r.path === "/") {
      for (const id of ["top", "songs", "life", "albums", "stage", "road", "words"]) {
        const el = await page.$("#" + id);
        if (!el) continue;
        const box = await el.boundingBox();
        if (!box) continue;
        await page.screenshot({
          path: `${OUT}/${label}-${id}.png`,
          captureBeyondViewport: true,
          clip: {
            x: 0,
            y: Math.round(box.y),
            width: Math.round(Math.min(box.width, width)),
            height: Math.round(Math.min(box.height, 4000)),
          },
        });
      }
      const f = await page.$("footer");
      if (f) {
        const b = await f.boundingBox();
        if (b) {
          await page.screenshot({
            path: `${OUT}/${label}-footer.png`,
            captureBeyondViewport: true,
            clip: { x: 0, y: Math.round(b.y), width: width, height: Math.round(b.height) },
          });
        }
      }
    }
  }
  await page.close();
}

await shoot("desk", 1440, 900, 1);
await shoot("phone", 390, 844, 2);
await browser.close();
console.log("done");
