import puppeteer from "puppeteer-core";
import fs from "node:fs";

const OUT = "/downloads/shots";
const BASE = "http://127.0.0.1:3000";
fs.mkdirSync(`${OUT}/full`, { recursive: true });
fs.mkdirSync(`${OUT}/view`, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--hide-scrollbars"],
});

const SECTIONS = ["top", "songs", "life", "albums", "stage", "road", "words"];

for (const [label, width, height, dpr] of [
  ["desk", 1440, 900, 1],
  ["phone", 390, 844, 2],
]) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: dpr });

  // home + section crops
  await page.goto(BASE + "/", { waitUntil: "networkidle0", timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(async () => {
    // force a full repaint so no stale layer survives into the capture
    const h = document.documentElement;
    h.style.opacity = "0.999";
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    h.style.opacity = "";
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  });
  await new Promise((r) => setTimeout(r, 700));
  await page.screenshot({ path: `${OUT}/full/${label}-home-full.png`, fullPage: true });
  await page.screenshot({ path: `${OUT}/view/${label}-hero.png` });

  const boxes = await page.evaluate((ids) => {
    const out = {};
    for (const id of ids) {
      const el = document.getElementById(id);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      out[id] = {
        x: 0,
        y: Math.round(r.y + window.scrollY),
        w: Math.round(r.width),
        h: Math.round(r.height),
      };
    }
    const f = document.querySelector("footer");
    if (f) {
      const r = f.getBoundingClientRect();
      out.footer = { x: 0, y: Math.round(r.y + window.scrollY), w: Math.round(r.width), h: Math.round(r.height) };
    }
    return out;
  }, SECTIONS);
  fs.writeFileSync(`${OUT}/${label}-boxes.json`, JSON.stringify(boxes, null, 1));

  for (const id of [...SECTIONS, "footer"]) {
    const b = boxes[id];
    if (!b) continue;
    const name = id === "top" ? "hero" : id;
    await page.screenshot({
      path: `${OUT}/full/${label}-${name}.png`,
      clip: { x: 0, y: b.y, width: width, height: Math.min(b.h, 2400) },
      captureBeyondViewport: true,
    });
  }

  // album page
  await page.goto(BASE + "/album/3", { waitUntil: "networkidle0", timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(async () => {
    // force a full repaint so no stale layer survives into the capture
    const h = document.documentElement;
    h.style.opacity = "0.999";
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    h.style.opacity = "";
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  });
  await new Promise((r) => setTimeout(r, 500));
  await page.screenshot({ path: `${OUT}/full/${label}-album-full.png`, fullPage: true });
  await page.screenshot({ path: `${OUT}/view/${label}-album-head.png` });
  const tb = await page.evaluate(() => {
    const head = document.getElementById("tracks");
    const list = document.querySelector(".trks");
    const a = head.getBoundingClientRect();
    const b = list.getBoundingClientRect();
    return { y: Math.round(a.y + window.scrollY), h: Math.round(b.y + b.height - a.y) };
  });
  await page.screenshot({
    path: `${OUT}/full/${label}-album-tracks.png`,
    clip: { x: 0, y: tb.y - 10, width, height: Math.min(tb.h + 20, 2200) },
    captureBeyondViewport: true,
  });

  // albums index
  await page.goto(BASE + "/album", { waitUntil: "networkidle0", timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(async () => {
    // force a full repaint so no stale layer survives into the capture
    const h = document.documentElement;
    h.style.opacity = "0.999";
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    h.style.opacity = "";
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  });
  await page.screenshot({ path: `${OUT}/full/${label}-albumindex-full.png`, fullPage: true });

  // sources
  await page.goto(BASE + "/sources", { waitUntil: "networkidle0", timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(async () => {
    // force a full repaint so no stale layer survives into the capture
    const h = document.documentElement;
    h.style.opacity = "0.999";
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    h.style.opacity = "";
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  });
  await page.screenshot({ path: `${OUT}/full/${label}-sources-full.png`, fullPage: true });

  await page.close();
}
await browser.close();
console.log("done");
