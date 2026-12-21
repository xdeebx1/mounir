import puppeteer from "puppeteer-core";
import fs from "node:fs";
const b=await puppeteer.launch({executablePath:"/usr/bin/google-chrome",headless:"new",args:["--no-sandbox","--hide-scrollbars"]});
const p=await b.newPage(); await p.setViewport({width:1440,height:900});
const states={
 base:"",
 noveil:".hero-veil{display:none !important}",
 noportrait:".hero-portrait{display:none !important}",
 noshadow:".hero-portrait img{filter:none !important}",
 nomask:".hero-portrait{-webkit-mask-image:none !important;mask-image:none !important}",
};
fs.mkdirSync("/downloads/shots/bisect",{recursive:true});
for (const [name,css] of Object.entries(states)) {
  await p.goto("http://127.0.0.1:3000/",{waitUntil:"networkidle0",timeout:60000});
  await p.evaluate(()=>document.fonts.ready);
  if (css) await p.evaluate((c)=>{const s=document.createElement("style");s.textContent=c;document.head.appendChild(s);},css);
  await new Promise(r=>setTimeout(r,700));
  await p.screenshot({path:`/downloads/shots/bisect/${name}.png`,clip:{x:800,y:150,width:520,height:260}});
}
await b.close(); console.log("shots done");
