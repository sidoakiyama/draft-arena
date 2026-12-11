import {chromium} from 'playwright';
import fs from 'node:fs/promises';
const browser=await chromium.launch({headless:true});
await fs.mkdir('ui-results',{recursive:true});
const failures=[];
for (const width of [320,375,390,430,768,1280]) {
 const page=await browser.newPage({viewport:{width,height:width<600?844:900},deviceScaleFactor:1});
 page.on('pageerror',e=>failures.push(width+': '+e.message));
 await page.goto('http://127.0.0.1:4173/?test=1');
 await page.evaluate(()=>document.fonts.ready);
 const snap=async name=>{await page.screenshot({path:'ui-results/'+width+'-'+name+'.png',fullPage:true});const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);if(overflow)failures.push(width+' '+name+' horizontal overflow');};
 await snap('home');
 await page.evaluate(()=>go17('deck'));await snap('deck');
 await page.evaluate(()=>go17('lab'));await snap('lab');
 await page.evaluate(()=>openPicker36(0,0));await snap('picker');
 await page.evaluate(()=>go17('home'));await page.evaluate(()=>begin('fair-local'));await snap('draft');
 await page.evaluate(()=>{while(s.phase==='draft')pick(0)});await snap('ready');
 await page.evaluate(()=>start());await page.waitForTimeout(900);await snap('battle');
 await page.close();
}
await browser.close();console.log(JSON.stringify(failures));if(failures.length)process.exitCode=1;
