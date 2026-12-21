import puppeteer from "puppeteer-core";
const b = await puppeteer.launch({executablePath:"/usr/bin/google-chrome",headless:"new",args:["--no-sandbox","--hide-scrollbars"]});
const p = await b.newPage();
await p.setViewport({width:1440,height:900});
await p.goto("http://127.0.0.1:3000/",{waitUntil:"networkidle0"});
const r = await p.evaluate(()=>{
  const g=s=>{const e=document.querySelector(s); if(!e) return null; const r=e.getBoundingClientRect(); const cs=getComputedStyle(e); return {x:Math.round(r.x),y:Math.round(r.y+scrollY),w:Math.round(r.width),h:Math.round(r.height),fs:cs.fontSize};};
  const img=document.querySelector(".hero-portrait img");
  return {vw:innerWidth,vh:innerHeight,hero:g(".hero"),word:g(".hero-word"),portrait:g(".hero-portrait"),img:g(".hero-portrait img"),h1:g(".hero h1"),dates:g(".hero-dates"),nat:img?{w:img.naturalWidth,h:img.naturalHeight}:null};
});
console.log(JSON.stringify(r,null,1));
await b.close();
