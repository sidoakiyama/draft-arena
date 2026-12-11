import {chromium} from 'playwright';
import fs from 'node:fs/promises';
const browser=await chromium.launch({headless:true});
await fs.mkdir('ui-results',{recursive:true});
const failures=[], metrics=[];
for (const width of [320,375,390,430,768,1280]) {
 const page=await browser.newPage({viewport:{width,height:width<600?844:900},deviceScaleFactor:1});
 page.on('pageerror',e=>failures.push(width+': '+e.message));
 await page.goto('http://127.0.0.1:4173/?test=1',{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>typeof begin==='function'&&document.querySelector('.lobby26'));
 await page.evaluate(()=>document.fonts.ready);
 const snap=async name=>{await page.screenshot({path:'ui-results/'+width+'-'+name+'.png',fullPage:true,timeout:15000});const m=await page.evaluate(()=>{const vw=innerWidth;return {scrollWidth:document.documentElement.scrollWidth,scrollHeight:document.documentElement.scrollHeight,width:vw,height:innerHeight,primaryBottom:document.querySelector('.draft-select27,.asc-ready33>.play-button18,.battle26')?.getBoundingClientRect().bottom??null,oversized:[...document.querySelectorAll('button,section,main,article,select')].filter(e=>{let r=e.getBoundingClientRect();return r.width>0&&(r.right>vw+1||r.left<-1)}).slice(0,12).map(e=>({tag:e.tagName,class:e.className,text:e.textContent.slice(0,50)}))}});metrics.push({width,name,...m});if(m.scrollWidth>width+1)failures.push({width,name,overflow:m});};
 await snap('home');await page.locator('.mode-select26').click();await snap('mode');await page.locator('.mode-title37 button').click();
 await page.evaluate(()=>go17('deck'));await snap('deck');
 await page.evaluate(()=>go17('lab'));await snap('lab');
 await page.evaluate(()=>openPicker36(0,0));await snap('picker');
 await page.evaluate(()=>go17('home'));await page.evaluate(()=>begin('fair-local'));await snap('draft');await page.locator('.draft-pick27').first().click();await snap('inspect');await page.locator('.draft-pick27').first().click();
 await page.evaluate(()=>{while(s.phase==='draft')pick(0)});await snap('ready');
 await page.evaluate(()=>start());await page.waitForTimeout(900);await snap('battle');
 await page.close();
}
await browser.close();await fs.writeFile('ui-results/report.json',JSON.stringify({failures,metrics},null,2));console.log(JSON.stringify(failures));if(failures.length)process.exitCode=1;
