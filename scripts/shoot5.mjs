import puppeteer from "puppeteer-core";
import fs from "node:fs";
const OUT="/downloads/shots/pass"; fs.mkdirSync(OUT,{recursive:true});
const b=await puppeteer.launch({executablePath:"/usr/bin/google-chrome",headless:"new",args:["--no-sandbox","--hide-scrollbars","--autoplay-policy=no-user-gesture-required"]});
for (const [label,w,h,dpr] of [["desk",1440,900,1],["phone",390,844,2]]) {
  const p=await b.newPage(); await p.setViewport({width:w,height:h,deviceScaleFactor:dpr});
  await p.goto("http://127.0.0.1:3000/",{waitUntil:"networkidle0",timeout:60000});
  await p.evaluate(()=>document.fonts.ready); await new Promise(r=>setTimeout(r,900));
  await p.screenshot({path:`${OUT}/${label}-hero.png`});
  for (const id of ["life","songs"]) {
    const box=await p.evaluate((i)=>{const e=document.getElementById(i); if(!e) return null; const r=e.getBoundingClientRect(); return {y:Math.round(r.y+scrollY),h:Math.round(r.height)};},id);
    if (box) await p.screenshot({path:`${OUT}/${label}-${id}.png`,clip:{x:0,y:box.y,width:w,height:Math.min(box.h,2400)},captureBeyondViewport:true});
  }
  await p.goto("http://127.0.0.1:3000/sources",{waitUntil:"networkidle0",timeout:60000});
  await p.evaluate(()=>document.fonts.ready); await new Promise(r=>setTimeout(r,600));
  await p.screenshot({path:`${OUT}/${label}-sources.png`,fullPage:true});
  await p.goto("http://127.0.0.1:3000/album/3",{waitUntil:"networkidle0",timeout:60000});
  await p.evaluate(()=>document.fonts.ready); await new Promise(r=>setTimeout(r,600));
  const btn=await p.$(".trk-play"); if(btn) await btn.click();
  await new Promise(r=>setTimeout(r,4500));
  const st=await p.evaluate(()=>{const a=document.querySelector("audio");const vp=document.querySelector(".vp");return {cls:vp.className,title:document.querySelector(".vp-title").textContent,t:a?a.currentTime:-1,playButtons:document.querySelectorAll(".trk-play").length,silent:document.querySelectorAll(".trk-none").length};});
  console.log(label, JSON.stringify(st));
  await p.screenshot({path:`${OUT}/${label}-album.png`,fullPage:true});
  await p.goto("http://127.0.0.1:3000/album",{waitUntil:"networkidle0",timeout:60000});
  await p.evaluate(()=>document.fonts.ready); await new Promise(r=>setTimeout(r,600));
  await p.screenshot({path:`${OUT}/${label}-albumindex.png`,fullPage:true});
  await p.close();
}
await b.close(); console.log("done");
