import puppeteer from "puppeteer-core";
const b=await puppeteer.launch({executablePath:"/usr/bin/google-chrome",headless:"new",args:["--no-sandbox","--hide-scrollbars"]});
const p=await b.newPage(); await p.setViewport({width:1440,height:900});
await p.goto("http://127.0.0.1:3000/",{waitUntil:"networkidle0"});
await p.evaluate(()=>{const s=document.createElement("style");s.textContent=".hero-word{color:#ff0000 !important}";document.head.appendChild(s);});
await new Promise(r=>setTimeout(r,300));
await p.screenshot({path:"/downloads/shots/probe-red.png",clip:{x:700,y:430,width:520,height:240}});
await b.close();
