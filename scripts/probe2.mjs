import puppeteer from "puppeteer-core";
const b=await puppeteer.launch({executablePath:"/usr/bin/google-chrome",headless:"new",args:["--no-sandbox","--hide-scrollbars"]});
const p=await b.newPage(); await p.setViewport({width:1440,height:900});
await p.goto("http://127.0.0.1:3000/",{waitUntil:"networkidle0"});
await p.evaluate(()=>{document.querySelector(".hero-word").style.visibility="hidden";});
await p.screenshot({path:"/downloads/shots/probe-noword.png",clip:{x:700,y:430,width:500,height:220}});
const has = await p.evaluate(async ()=>{
  const img=document.querySelector(".hero-bg");
  return getComputedStyle(img).backgroundImage;
});
console.log(has); await b.close();
