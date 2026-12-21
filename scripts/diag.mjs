import puppeteer from "puppeteer-core";

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--hide-scrollbars"],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto("http://127.0.0.1:3000/", { waitUntil: "networkidle0" });
await page.evaluate(() => document.fonts.ready);
await new Promise((r) => setTimeout(r, 500));

const info = await page.evaluate(() => {
  const pick = (sel, n = 1) => {
    const els = [...document.querySelectorAll(sel)].slice(0, n);
    return els.map((el) => {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      return {
        sel,
        x: Math.round(r.x), y: Math.round(r.y + window.scrollY),
        w: Math.round(r.width), h: Math.round(r.height),
        display: cs.display, justify: cs.justifySelf, align: cs.alignItems,
        cols: cs.gridTemplateColumns, pad: cs.paddingLeft + "/" + cs.paddingRight,
        ta: cs.textAlign, dir: cs.direction,
      };
    });
  };
  return {
    html: { scrollW: document.documentElement.scrollWidth, clientW: document.documentElement.clientWidth, dir: getComputedStyle(document.documentElement).direction },
    h1: pick(".hero h1"),
    heroInner: pick(".hero-inner"),
    wrap0: pick(".section .wrap", 2),
    headblock: pick(".headblock"),
    eyebrow: pick(".eyebrow", 2),
    h2: pick("h2", 1),
    songlist: pick(".songlist"),
    songrow: pick(".songrow", 2),
    card: pick(".card", 1),
  };
});
console.log(JSON.stringify(info, null, 1));
await browser.close();
