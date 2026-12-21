import puppeteer from "puppeteer-core";
const b=await puppeteer.launch({executablePath:"/usr/bin/google-chrome",headless:"new",args:["--no-sandbox","--autoplay-policy=no-user-gesture-required"]});
const p=await b.newPage(); await p.setViewport({width:1440,height:900});
for (const slug of ["30","29"]) {
  await p.goto(`http://127.0.0.1:3000/album/${slug}`,{waitUntil:"networkidle0",timeout:60000});
  await new Promise(r=>setTimeout(r,500));
  const btn=await p.$(".trk-play"); if(btn) await btn.click();
  await new Promise(r=>setTimeout(r,5000));
  const s=await p.evaluate(()=>{
    const vp=document.querySelector(".vp");
    const a=document.querySelector("audio");
    return {cls:vp.className, title:document.querySelector(".vp-title").textContent, t:a?a.currentTime:-1, dur:a?a.duration:-1, err:a&&a.error?a.error.code:null, src:a?a.currentSrc.slice(-40):null};
  });
  console.log(slug, JSON.stringify(s));
}
await b.close();
