import {chromium} from 'playwright';
const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto('http://127.0.0.1:3000/',{waitUntil:'networkidle'}); await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{const s=document.querySelector('.hero-word span');const c=s.getBoundingClientRect();const w=s.closest('.hero-word').getBoundingClientRect();
return {span:{x:+c.x.toFixed(1),y:+c.y.toFixed(1),w:+c.width.toFixed(1),h:+c.height.toFixed(1)},cont:{y:+w.y.toFixed(1),h:+w.height.toFixed(1)},fs:getComputedStyle(s).fontSize,ls:getComputedStyle(s).letterSpacing}});
console.log(JSON.stringify(r)); await b.close();
