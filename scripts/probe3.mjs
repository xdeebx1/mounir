import puppeteer from "puppeteer-core";
const b=await puppeteer.launch({executablePath:"/usr/bin/google-chrome",headless:"new",args:["--no-sandbox","--hide-scrollbars"]});
const p=await b.newPage(); await p.setViewport({width:1440,height:900});
await p.goto("http://127.0.0.1:3000/",{waitUntil:"networkidle0"});
const info=await p.evaluate(()=>{
  const els=[...document.querySelectorAll(".hero-word")];
  return {count:els.length, rects:els.map(e=>{const r=e.getBoundingClientRect();return {x:Math.round(r.x),w:Math.round(r.width),text:e.textContent,ff:getComputedStyle(e).fontFamily,ls:getComputedStyle(e).letterSpacing,ws:getComputedStyle(e).whiteSpace};})};
});
console.log(JSON.stringify(info));
await p.screenshot({path:"/downloads/shots/probe-outline.png",clip:{x:0,y:380,width:1440,height:420}});
await b.close();
