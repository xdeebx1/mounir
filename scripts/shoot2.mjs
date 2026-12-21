import puppeteer from "puppeteer-core";
import fs from "node:fs";

const OUT = "/downloads/shots";
const BASE = "http://127.0.0.1:3000";
const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--hide-scrollbars"],
});

const SECTIONS = ["top", "songs", "life", "albums", "stage", "road", "words"];

for (const [label, width, height, dpr] of [["desk", 1440, 900, 1], ["phone", 390, 844, 2]]) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: dpr });
  for (const route of ["/", "/sources", "/album/shbabik"]) {
    const name = route === "/" ? "home" : route === "/sources" ? "sources" : "album";
    await page.goto(BASE + route, { waitUntil: "networkidle0", timeout: 60000 });
    await page.evaluate(() => document.fonts.ready);
    await new Promise((r) => setTimeout(r, 600));
    await page.screenshot({ path: `${OUT}/${label}-${name}-full.png`, fullPage: true });
    if (route === "/") {
      const boxes = await page.evaluate((ids) => {
        const out = {};
        for (const id of ids) {
          const el = document.getElementById(id);
          if (!el) continue;
          const r = el.getBoundingClientRect();
          out[id] = { x: 0, y: Math.round(r.y + window.scrollY), w: Math.round(r.width), h: Math.round(r.height) };
        }
        const f = document.querySelector("footer");
        if (f) {
          const r = f.getBoundingClientRect();
          out.footer = { x: 0, y: Math.round(r.y + window.scrollY), w: Math.round(r.width), h: Math.round(r.height) };
        }
        return out;
      }, SECTIONS);
      fs.writeFileSync(`${OUT}/${label}-boxes.json`, JSON.stringify(boxes));
      console.log(label, JSON.stringify(boxes));
    }
  }
  await page.close();
}
await browser.close();
console.log("done");
