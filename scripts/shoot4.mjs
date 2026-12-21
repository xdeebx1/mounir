import puppeteer from "puppeteer-core";
import fs from "node:fs";
const OUT="/downloads/shots"; fs.mkdirSync(`${OUT}/play`,{recursive:true});
const b=await puppeteer.launch({executablePath:"/usr/bin/google-chrome",headless:"new",args:["--no-sandbox","--hide-scrollbars","--autoplay-policy=no-user-gesture-required"]});
for (const [label,w,h,dpr] of [["desk",1440,900,1],["phone",390,844,2]]) {
  const p=await b.newPage(); await p.setViewport({width:w,height:h,deviceScaleFactor:dpr});
  await p.goto("http://127.0.0.1:3000/",{waitUntil:"networkidle0",timeout:60000});
  await p.evaluate(()=>document.fonts.ready);
  await new Promise(r=>setTimeout(r,800));
  await p.screenshot({path:`${OUT}/play/${label}-hero.png`});
  await p.goto("http://127.0.0.1:3000/album/3",{waitUntil:"networkidle0",timeout:60000});
  await p.evaluate(()=>document.fonts.ready);
  await new Promise(r=>setTimeout(r,600));
  const btn=await p.$(".trk-play");
  if(btn){ await btn.click(); }
  await new Promise(r=>setTimeout(r,4000));
  const state=await p.evaluate(()=>{
    const vp=document.querySelector(".vp");
    return {cls:vp?vp.className:null, title:(document.querySelector(".vp-title")||{}).textContent, sub:(document.querySelector(".vp-sub")||{}).textContent};
  });
  console.log(label, JSON.stringify(state));
  await p.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));
  await new Promise(r=>setTimeout(r,800));
  await p.screenshot({path:`${OUT}/play/${label}-album-playing.png`});
  await p.screenshot({path:`${OUT}/play/${label}-album-full.png`,fullPage:true});
  await p.close();
}
await b.close(); console.log("done");
