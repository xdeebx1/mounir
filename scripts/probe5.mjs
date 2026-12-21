import puppeteer from "puppeteer-core";
const b=await puppeteer.launch({executablePath:"/usr/bin/google-chrome",headless:"new",args:["--no-sandbox","--hide-scrollbars"]});
const p=await b.newPage(); await p.setViewport({width:1440,height:900});
await p.goto("http://127.0.0.1:3000/",{waitUntil:"networkidle0"});
await p.evaluate(()=>{document.querySelector(".hero-portrait").style.display="none";});
await new Promise(r=>setTimeout(r,500));
await p.screenshot({path:"/downloads/shots/probe-noportrait.png",clip:{x:800,y:450,width:400,height:200}});
await b.close();
