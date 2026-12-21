import puppeteer from "puppeteer-core";
const b=await puppeteer.launch({executablePath:"/usr/bin/google-chrome",headless:"new",args:["--no-sandbox"]});
const p=await b.newPage(); await p.setViewport({width:1440,height:900});
await p.goto("http://127.0.0.1:3000/",{waitUntil:"networkidle0"});
const out=await p.evaluate(()=>{
  const els=document.elementsFromPoint(940,540).map(e=>({t:e.tagName,c:e.className&&String(e.className).slice(0,40),bg:getComputedStyle(e).backgroundImage.slice(0,60),col:getComputedStyle(e).color}));
  const w=document.querySelector(".hero-word").getBoundingClientRect();
  return {els, word:{x:Math.round(w.x),y:Math.round(w.y),w:Math.round(w.width),h:Math.round(w.height)}};
});
console.log(JSON.stringify(out,null,1)); await b.close();
